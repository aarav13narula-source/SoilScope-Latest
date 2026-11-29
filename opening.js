let _bootDone=false;
let _bootTimer;
let _bootFailsafe;
const _bootStarted=performance.now();
const _bootMinimum=window.matchMedia('(prefers-reduced-motion: reduce)').matches?120:3500;

function setBootMessage(message){
  const el=document.getElementById('boot-sub');
  if(el) el.textContent=message;
}

function hideBootLoader(force=false){
  if(_bootDone) return;
  const remaining=_bootMinimum-(performance.now()-_bootStarted);
  if(!force && remaining>0){
    clearTimeout(_bootTimer);
    _bootTimer=setTimeout(()=>hideBootLoader(true),remaining);
    return;
  }
  _bootDone=true;
  clearTimeout(_bootTimer);
  clearTimeout(_bootFailsafe);
  const loader=document.getElementById('boot-loader');
  const restoreFocus=loader?.contains(document.activeElement);
  document.getElementById('boot-phase-ready')?.classList.add('done');
  loader?.classList.add('hidden');
  loader?.setAttribute('aria-hidden','true');
  loader?.removeAttribute('aria-modal');
  if(loader) loader.inert=true;
  document.querySelectorAll('[data-boot-inert]').forEach(el=>{el.inert=false;el.removeAttribute('data-boot-inert');});
  if(restoreFocus){
    const target=document.getElementById('app').style.display==='block'
      ?document.getElementById('workspace-main'):document.querySelector('.login-logo h1');
    target?.setAttribute('tabindex','-1');
    target?.focus({preventScroll:true});
  }
}

function showOfflineLoader(){
  if(_bootDone) return;
  document.getElementById('boot-loader')?.classList.add('is-offline');
  setBootMessage('Opening the workspace. Live services need a connection.');
}

function bootRetry(){
  if(navigator.onLine){
    document.getElementById('boot-loader')?.classList.remove('is-offline');
    setBootMessage('Connection available. Opening workspace…');
    hideBootLoader(true);
  } else {
    setBootMessage('Still offline. You can skip the intro and view saved content.');
  }
}

(function startOpeningSequence(){
  document.querySelectorAll('#login-page, #app, #onboarding-page, #upgrade-fab, .skip-link').forEach(el=>{
    el.inert=true;el.setAttribute('data-boot-inert','');
  });
  const particles=document.getElementById('boot-particles');
  for(let i=0;i<12;i++){
    const particle=document.createElement('span');
    particle.style.setProperty('--x',(8+(i*31)%85)+'%');
    particle.style.setProperty('--y',(10+(i*19)%70)+'%');
    particle.style.setProperty('--delay',(-i*.37)+'s');
    particle.style.setProperty('--duration',(3+i%4*.45)+'s');
    particles?.appendChild(particle);
  }
  const ready=()=>{
    document.getElementById('boot-phase-interface')?.classList.add('done');
    if(navigator.onLine) setBootMessage('Preparing your workspace…');
    const localLogo=document.querySelector('.boot-wordmark img');
    const finish=()=>{
      document.getElementById('boot-phase-assets')?.classList.add('done');
      if(navigator.onLine) setBootMessage('Your workspace is ready.');
      hideBootLoader();
    };
    if(!localLogo||localLogo.complete) finish();
    else {localLogo.addEventListener('load',finish,{once:true});localLogo.addEventListener('error',finish,{once:true});}
  };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',ready,{once:true});
  else ready();
  if(!navigator.onLine) showOfflineLoader();
  // Includes offline startup and failed external libraries: the opening never locks the app.
  _bootFailsafe=setTimeout(()=>hideBootLoader(true),6500);
})();
window.addEventListener('offline',()=>{
  showOfflineLoader();
  if(_bootDone&&typeof showToast==='function') showToast('You are offline. Live services will reconnect when your connection returns.');
});
window.addEventListener('online',()=>{
  document.getElementById('boot-loader')?.classList.remove('is-offline');
  if(!_bootDone){setBootMessage('Connection available. Opening workspace…');hideBootLoader();}
});
window.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&!_bootDone) hideBootLoader(true);
});

