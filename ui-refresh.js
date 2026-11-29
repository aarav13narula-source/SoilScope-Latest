/* Workspace presentation and opening sequence. Existing data services stay in index.html. */
Object.assign(translations.en, {
  app_subtitle:'Your farm, in focus', farm_analysis:'Your field, in focus',
  story_eyebrow:'A closer look at your land', story_title:'Good farming starts with knowing your land.',
  story_description:'Soil, weather, and crop choices. Bring the details together before your next season.',
  story_soil:'Understand your soil',story_crops:'Plan your crop',
  sign_in_heading:'Welcome to SoilScope',sign_in_description:'Sign in to open your farm workspace.',
  sign_in_note:'Your field location, crop matches, and saved scans stay together in one workspace.',
  workspace_label:'YOUR WORKSPACE',workspace_title:'A clearer view of your farm.',
  workspace_description:'Start with your location. Get to know the conditions, then plan what to grow.',
  choose_field:'Choose your field',view_matches:'View crop matches',
  farm_source_note:'Soil, water, air quality, and vegetation values are regional estimates. Weather and moisture update from Open-Meteo when available.',
  regional_estimate:'Regional estimate',account_identifier:'Email or phone',premium_user:'SoilScope account',
  chat_context_note:'Powered by Sarvam AI. Choose your field for more relevant answers.',chat_prompt_water:'When should I irrigate?',
  chat_prompt_crops:'Which crops suit this soil?',chat_prompt_leaves:'Why are my leaves yellow?',
  ndvi_index:'Estimated NDVI',price_trends:'Seasonal price model',market_share:'Illustrative crop mix',
  ob_welcome_desc:'Find your field, review its conditions, and compare crops for the season ahead.',
  ob_satellite_title:'Explore your field conditions',
  ob_satellite_desc:'Review soil moisture, weather, and vegetation estimates for your selected location. Sources include Open-Meteo; estimates are not field measurements.',
  ob_crops_title:'Find crops that fit',ob_crops_desc:'Compare crops by soil, climate, water needs, and season. Open a match to estimate costs and returns.',
  ob_pest_title:'Check a crop leaf',ob_pest_desc:'Upload a clear leaf photo to check for signs of disease and review suggested next steps.',
  ob_ai_desc:'Ask CropLens, powered by Sarvam AI, about irrigation, soil, pests, or planting. Choose the language you prefer.',
  ob_start_title:'Your workspace is ready',ob_try:'Open my workspace',
  ob_start_desc:'Choose a field on the map to see its conditions and crop matches. You can save the location for later.'
});

const refreshedCopy = {
  hi:{premium_user:'SoilScope खाता',account_identifier:'ईमेल या फ़ोन',regional_estimate:'क्षेत्रीय अनुमान',
    ob_welcome_desc:'अपना खेत चुनें, उसकी परिस्थितियाँ देखें और अगले मौसम के लिए फसलों की तुलना करें।',
    ob_satellite_title:'खेत की परिस्थितियाँ देखें',ob_satellite_desc:'चुनी हुई जगह के लिए नमी, मौसम और वनस्पति के अनुमान देखें। इनमें Open-Meteo के आँकड़े शामिल हैं; ये खेत में लिए गए माप नहीं हैं।',
    ob_crops_title:'अपने खेत के लिए फसल चुनें',ob_crops_desc:'मिट्टी, जलवायु, पानी और मौसम के आधार पर फसलों की तुलना करें। लागत और कमाई का अनुमान भी देखें।',
    ob_pest_title:'फसल के पत्ते की जाँच',ob_pest_desc:'पत्ते की साफ़ तस्वीर डालें, बीमारी के संभावित संकेत और अगले कदम देखें।',
    ob_ai_desc:'Sarvam AI पर चलने वाले CropLens से सिंचाई, मिट्टी, कीट या बुवाई के बारे में पूछें। अपनी पसंद की भाषा चुनें।',
    farm_source_note:'मिट्टी, पानी, हवा की गुणवत्ता और वनस्पति के आँकड़े क्षेत्रीय अनुमान हैं। उपलब्ध होने पर मौसम और नमी Open-Meteo से अपडेट होते हैं।'},
  pa:{premium_user:'SoilScope ਖਾਤਾ',account_identifier:'ਈਮੇਲ ਜਾਂ ਫ਼ੋਨ',regional_estimate:'ਖੇਤਰੀ ਅੰਦਾਜ਼ਾ',
    ob_welcome_desc:'ਆਪਣਾ ਖੇਤ ਚੁਣੋ, ਹਾਲਾਤ ਵੇਖੋ ਅਤੇ ਅਗਲੇ ਸੀਜ਼ਨ ਲਈ ਫ਼ਸਲਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ।',
    ob_satellite_title:'ਖੇਤ ਦੇ ਹਾਲਾਤ ਵੇਖੋ',ob_satellite_desc:'ਚੁਣੀ ਥਾਂ ਲਈ ਨਮੀ, ਮੌਸਮ ਅਤੇ ਬਨਸਪਤੀ ਦੇ ਅੰਦਾਜ਼ੇ ਵੇਖੋ। ਇਹਨਾਂ ਵਿੱਚ Open-Meteo ਦੇ ਅੰਕੜੇ ਸ਼ਾਮਲ ਹਨ; ਇਹ ਖੇਤ ਵਿੱਚ ਲਏ ਮਾਪ ਨਹੀਂ ਹਨ।',
    ob_crops_title:'ਖੇਤ ਲਈ ਢੁਕਵੀਂ ਫ਼ਸਲ',ob_crops_desc:'ਮਿੱਟੀ, ਜਲਵਾਯੂ, ਪਾਣੀ ਅਤੇ ਸੀਜ਼ਨ ਅਨੁਸਾਰ ਫ਼ਸਲਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ। ਲਾਗਤ ਅਤੇ ਕਮਾਈ ਦਾ ਅੰਦਾਜ਼ਾ ਵੀ ਵੇਖੋ।',
    ob_pest_title:'ਫ਼ਸਲ ਦੇ ਪੱਤੇ ਦੀ ਜਾਂਚ',ob_pest_desc:'ਪੱਤੇ ਦੀ ਸਾਫ਼ ਤਸਵੀਰ ਪਾਓ, ਬਿਮਾਰੀ ਦੇ ਸੰਭਾਵੀ ਨਿਸ਼ਾਨ ਅਤੇ ਅਗਲੇ ਕਦਮ ਵੇਖੋ।',
    ob_ai_desc:'Sarvam AI ਨਾਲ ਚੱਲਦੇ CropLens ਤੋਂ ਸਿੰਚਾਈ, ਮਿੱਟੀ, ਕੀੜਿਆਂ ਜਾਂ ਬਿਜਾਈ ਬਾਰੇ ਪੁੱਛੋ। ਆਪਣੀ ਪਸੰਦ ਦੀ ਭਾਸ਼ਾ ਚੁਣੋ।',
    farm_source_note:'ਮਿੱਟੀ, ਪਾਣੀ, ਹਵਾ ਦੀ ਗੁਣਵੱਤਾ ਅਤੇ ਬਨਸਪਤੀ ਦੇ ਅੰਕੜੇ ਖੇਤਰੀ ਅੰਦਾਜ਼ੇ ਹਨ। ਉਪਲਬਧ ਹੋਣ ਉੱਤੇ ਮੌਸਮ ਅਤੇ ਨਮੀ Open-Meteo ਤੋਂ ਅੱਪਡੇਟ ਹੁੰਦੇ ਹਨ।'},
  es:{premium_user:'Cuenta de SoilScope',account_identifier:'Correo o teléfono',regional_estimate:'Estimación regional',
    ob_welcome_desc:'Elige tu parcela, revisa sus condiciones y compara cultivos para la próxima temporada.',
    ob_satellite_title:'Explora las condiciones de tu parcela',ob_satellite_desc:'Revisa estimaciones de humedad, clima y vegetación para tu ubicación. Incluyen datos de Open-Meteo; no son mediciones de campo.',
    ob_crops_title:'Encuentra cultivos adecuados',ob_crops_desc:'Compara cultivos según suelo, clima, agua y temporada. Abre una opción para estimar costes e ingresos.',
    ob_pest_title:'Revisa una hoja',ob_pest_desc:'Sube una foto clara de una hoja para revisar posibles signos de enfermedad y próximos pasos.',
    ob_ai_desc:'Pregunta a CropLens, con Sarvam AI, sobre riego, suelo, plagas o siembra. Elige el idioma que prefieras.'},
  fr:{premium_user:'Compte SoilScope',account_identifier:'E-mail ou téléphone',regional_estimate:'Estimation régionale',
    ob_welcome_desc:'Choisissez votre parcelle, consultez ses conditions et comparez les cultures pour la prochaine saison.',
    ob_satellite_title:'Explorez les conditions de votre parcelle',ob_satellite_desc:'Consultez les estimations d’humidité, de météo et de végétation. Elles incluent Open-Meteo et ne sont pas des mesures de terrain.',
    ob_crops_title:'Trouvez des cultures adaptées',ob_crops_desc:'Comparez les cultures selon le sol, le climat, l’eau et la saison. Consultez une option pour estimer les coûts et les revenus.',
    ob_pest_title:'Examinez une feuille',ob_pest_desc:'Ajoutez une photo nette pour examiner des signes possibles de maladie et les étapes suivantes.',
    ob_ai_desc:'Interrogez CropLens, avec Sarvam AI, sur l’irrigation, le sol, les ravageurs ou les semis. Choisissez votre langue.'}
};
Object.entries(refreshedCopy).forEach(([lang,copy])=>Object.assign(translations[lang],copy));
// Invalidate only changed entries in saved translations, preserving unrelated cache data.
const revisedTranslationKeys=Object.keys(translations.en).filter(key=>
  ['app_subtitle','farm_analysis','premium_user','ndvi_index','price_trends','market_share','recommendations_description','pest_patrol_description','market_trends_description','ai_welcome'].includes(key)
  || /^(story_|sign_in_|workspace_|choose_field|view_matches|farm_source_note|regional_estimate|account_identifier|chat_|ob_)/.test(key));
revisedTranslationKeys.forEach(key=>delete activeTranslations[key]);
Object.values(translCache).forEach(cache=>revisedTranslationKeys.forEach(key=>delete cache[key]));
try{localStorage.setItem('translCache',JSON.stringify(translCache));}catch{}

function focusFarmLocation(){
  if(!document.getElementById('dashboard').classList.contains('active')) navigateToPage('dashboard');
  setTimeout(()=>{
    document.getElementById('farm-map-section').scrollIntoView({behavior:prefersReducedMotion()?'instant':'smooth',block:'start'});
    document.getElementById('location-search-input').focus({preventScroll:true});
  },240);
}

function refreshWorkspace(){
  const location=document.getElementById('workspace-location');
  if(location) location.textContent=currentFarmData?.region
    ?'Map location · '+(currentAddress&&currentAddress!=='Unknown'?currentAddress:currentFarmData.region)
    :'Select a location to begin';
  const date=document.getElementById('workspace-date');
  if(date){
    try{date.textContent=new Intl.DateTimeFormat(currentLanguage||'en',{day:'numeric',month:'long',year:'numeric'}).format(new Date());}
    catch{date.textContent=new Date().toLocaleDateString();}
  }
}

function useCropLensPrompt(button){
  const input=document.getElementById('chat-input');
  input.value=button.textContent.trim();
  input.focus();
}

function clearCropLensChat(){
  if(_cropLensController)_cropLensController.abort('chat-cleared');
  const provider=document.getElementById('chat-provider-label');if(provider)provider.textContent='SARVAM AI';
  const box=document.getElementById('chat-messages');
  box.replaceChildren();
  const welcome=document.createElement('div');
  welcome.className='message ai-message';
  welcome.textContent=t('ai_welcome');
  box.appendChild(welcome);
}

function enhanceWorkspaceControls(){
  document.querySelectorAll('.stat-card,.podium-card,.other-crop-card,.price-card').forEach(el=>{
    el.setAttribute('role','button');el.setAttribute('tabindex','0');
    if(el.classList.contains('price-card')) el.setAttribute('aria-pressed',String(el.classList.contains('active')));
  });
}

function syncNavigationAccessibility(){
  document.querySelectorAll('.sidebar-link,.bnav-item').forEach(el=>{
    if(el.classList.contains('active')) el.setAttribute('aria-current','page');
    else el.removeAttribute('aria-current');
  });
  document.querySelectorAll('.tab-btn').forEach(el=>{
    el.setAttribute('role','tab');el.setAttribute('aria-selected',String(el.classList.contains('active')));
    el.setAttribute('tabindex',el.classList.contains('active')?'0':'-1');
    el.setAttribute('aria-controls',el.dataset.tab+'-tab');
  });
}

function updateChartPresentation(){
  if(typeof Chart==='undefined') return;
  const style=getComputedStyle(document.documentElement);
  const text=style.getPropertyValue('--text-mid').trim();
  const border=style.getPropertyValue('--border').trim();
  Chart.defaults.color=text;
  Chart.defaults.font.family=style.getPropertyValue('--font-body').trim();
  Chart.defaults.font.size=13;
  [soilPieChart,waterBarChart,windChart,satelliteChart,priceTrendChart,marketShareChart].filter(Boolean).forEach(chart=>{
    chart.options.color=text;
    if(chart.options.plugins?.legend?.labels) chart.options.plugins.legend.labels.color=text;
    Object.values(chart.options.scales||{}).forEach(scale=>{
      if(scale.ticks) scale.ticks.color=text;
      if(scale.grid) scale.grid.color=border;
      if(scale.pointLabels) scale.pointLabels.color=text;
    });
    chart.update('none');
  });
}

document.addEventListener('DOMContentLoaded',()=>{
  refreshWorkspace();enhanceWorkspaceControls();syncNavigationAccessibility();
  document.querySelector('.tab-nav')?.setAttribute('role','tablist');
  document.querySelectorAll('.tab-content').forEach(el=>el.setAttribute('role','tabpanel'));
  document.querySelectorAll('button[title]').forEach(el=>{if(!el.hasAttribute('aria-label')) el.setAttribute('aria-label',el.title);});
  document.querySelectorAll('.form-group').forEach(group=>{
    const label=group.querySelector('label');const input=group.querySelector('input[id]');
    if(label&&input) label.htmlFor=input.id;
  });
  const inputLabels={'location-search-input':'Search for a village, city, or farm','chat-input':'Your farming question','admin-search':'Search accounts','login-lang-search':'Search sign-in languages','ob-lang-search':'Search languages','lang-search':'Search workspace languages'};
  Object.entries(inputLabels).forEach(([id,label])=>document.getElementById(id)?.setAttribute('aria-label',label));
  document.getElementById('onboarding-theme-btn')?.setAttribute('aria-label','Change colour theme');
  document.getElementById('onboarding-lang-btn')?.setAttribute('aria-label','Choose language');
  document.getElementById('send-btn')?.setAttribute('aria-label','Send message');
  document.getElementById('toggle-account-password')?.setAttribute('aria-label','Show or hide password');
  document.querySelectorAll('.toggle-password').forEach(el=>el.setAttribute('aria-label','Show or hide password'));
  const userChip=document.querySelector('.user-chip');
  userChip?.setAttribute('role','button');userChip?.setAttribute('tabindex','0');userChip?.setAttribute('aria-label','Open your account');
  userChip?.addEventListener('click',()=>navigateToPage('account'));
  document.addEventListener('keydown',event=>{
    if(event.target.closest('.tab-nav')&&['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){
      const tabs=[...document.querySelectorAll('.tab-btn')];
      const index=tabs.indexOf(event.target);
      if(index<0) return;
      const direction=(document.documentElement.dir==='rtl'?-1:1)*(event.key==='ArrowLeft'?-1:1);
      const next=event.key==='Home'?0:event.key==='End'?tabs.length-1:(index+direction+tabs.length)%tabs.length;
      event.preventDefault();switchTab(tabs[next].dataset.tab);syncNavigationAccessibility();tabs[next].focus();return;
    }
    if(event.key!=='Enter'&&event.key!==' ') return;
    const card=event.target.closest('.stat-card,.podium-card,.other-crop-card,.price-card,.user-chip');
    if(card&&event.target===card){event.preventDefault();card.click();}
  });
  ['crop-rankings','price-cards'].forEach(id=>{
    const el=document.getElementById(id);
    if(el) new MutationObserver(enhanceWorkspaceControls).observe(el,{childList:true,subtree:true});
  });
  document.querySelectorAll('.sidebar-nav,.bottom-nav,.tab-nav').forEach(el=>{
    new MutationObserver(syncNavigationAccessibility).observe(el,{subtree:true,attributes:true,attributeFilter:['class']});
  });
  new MutationObserver(()=>{
    updateChartPresentation();
    const icon=document.documentElement.dataset.theme==='dark'?'fas fa-sun':'fas fa-moon';
    const onboardingIcon=document.querySelector('#onboarding-theme-btn i');
    if(onboardingIcon) onboardingIcon.className=icon;
  }).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  updateChartPresentation();
});
