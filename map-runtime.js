/* Load matching Leaflet CSS and JS together, with a second CDN if the first fails. */
const LEAFLET_CDNS=[
  'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/',
  'https://unpkg.com/leaflet@1.9.4/dist/'
];
let _leafletReady=null;
let _leafletStyleReady=false;

function loadLeafletFrom(base){
  return new Promise((resolve,reject)=>{
    const style=document.createElement('link');
    style.rel='stylesheet';style.href=base+'leaflet.css';style.crossOrigin='anonymous';
    style.integrity='sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
    const script=document.createElement('script');
    script.src=base+'leaflet.js';script.crossOrigin='anonymous';script.async=true;
    script.integrity='sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';
    let css=false,js=typeof L!=='undefined',settled=false;
    const timer=setTimeout(()=>finish(new Error('Map library loading timed out')),8000);
    function finish(error){
      if(settled)return;
      if(!error&&(!css||!js))return;
      settled=true;clearTimeout(timer);
      if(error){style.remove();script.remove();reject(error);}
      else{_leafletStyleReady=true;resolve();}
    }
    style.onload=()=>{css=true;finish();};
    script.onload=()=>{js=typeof L!=='undefined';finish(js?undefined:new Error('Map library is unavailable'));};
    style.onerror=script.onerror=()=>finish(new Error('Map library could not be downloaded'));
    document.head.appendChild(style);
    if(!js)document.head.appendChild(script);
  });
}

function ensureLeaflet(){
  if(typeof L!=='undefined'&&_leafletStyleReady)return Promise.resolve();
  if(_leafletReady)return _leafletReady;
  _leafletReady=(async()=>{
    let lastError;
    for(const base of LEAFLET_CDNS){
      try{await loadLeafletFrom(base);return;}catch(error){lastError=error;}
    }
    throw lastError;
  })().catch(error=>{_leafletReady=null;throw error;});
  return _leafletReady;
}
