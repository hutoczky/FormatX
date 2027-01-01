/* FormatX R528 — canonical header/hero control ownership for the living-core product.
   The manual MAG PAUSE/RESUME control is intentionally retired. Reduced motion
   and background lifecycle suspension remain runtime/accessibility concerns. */
(function(){
'use strict';
const root=document.documentElement;
const REFERENCE_STYLE='/scifi-ui/styles/formatx-native-orb-reference-r250.css?v=20260824-native-orb-r250';
const SHAPESHIFTER_URL='/scifi-ui/scripts/formatx-core-shapeshifter-r337.js?v=20260924-r1723-physiology-v2-r2511-idempotent-sync-r2585-response-handoff-r2595-shape-noop';
if(root.dataset.fxControlOwnerR268==='ready'||root.dataset.fxControlOwnerR268==='booting')return;
root.dataset.fxControlOwnerR268='booting';root.dataset.fxControlOwnerR264='booting';
const mobileQuery=matchMedia('(max-width:900px)');
let menu=null,queued=false,queuedForce=false,bootObserver=null,bootTimer=0,controlObserver=null,controlObserverTarget=null,audioObserver=null,lastMobile=null,applying=false,initialGeometryPending=false;
const language=()=>root.lang==='en'?'en':'hu';
const isMobile=()=>mobileQuery.matches;
function ensureReferenceStyle(){let link=document.querySelector('link[data-fx-native-orb-reference-r250]');if(!(link instanceof HTMLLinkElement)){link=document.createElement('link');link.rel='stylesheet';link.href=REFERENCE_STYLE;link.dataset.fxNativeOrbReferenceR250='true';document.head.appendChild(link);}else if(link.parentElement!==document.head)document.head.appendChild(link);setData(root,'fxNativeOrbReferenceStyleR250','ready-static-order-r340');}
function ensureShapeshifter(){if(root.dataset.fxCoreShapeshifterR337==='ready'||document.querySelector('script[data-fx-core-shapeshifter-r337]'))return;const script=document.createElement('script');script.src=SHAPESHIFTER_URL;script.async=true;script.dataset.fxCoreShapeshifterR337='true';document.head.appendChild(script);}
function stripInline(node){if(node instanceof HTMLElement&&node.hasAttribute('style'))node.removeAttribute('style');}
function retireLegacyMenu(node){
  if(!(node instanceof HTMLElement)||node.classList.contains('fx-reference-menu-button'))return;
  if(node.hasAttribute('id'))node.removeAttribute('id');
  if(node.classList.contains('menu-toggle')||node.classList.contains('fx-organism-system-toggle'))node.classList.remove('menu-toggle','fx-organism-system-toggle');
  if(node.dataset.fxLegacyMenu!=='true')node.dataset.fxLegacyMenu='true';
  if(!node.hidden)node.hidden=true;
  if(node.getAttribute('aria-hidden')!=='true')node.setAttribute('aria-hidden','true');
  if(node.getAttribute('tabindex')!=='-1')node.setAttribute('tabindex','-1');
  for(const name of ['transform','translate'])if(node.style.getPropertyValue(name))node.style.removeProperty(name);
}
function retireLegacyMenus(){for(const legacy of document.querySelectorAll('#fx-reference-legacy-menu,.menu-toggle:not(.fx-reference-menu-button),.fx-organism-system-toggle:not(.fx-reference-menu-button),[data-fx-legacy-menu="true"]'))retireLegacyMenu(legacy);if(root.dataset.fxLegacyMenuRetirementR280!=='contained-no-200vw')root.dataset.fxLegacyMenuRetirementR280='contained-no-200vw';}
// R2658: static NodeList, exact direct-brand priority, no eager array/filter.
function canonicalTopbar(){
  const bars=document.querySelectorAll('.topbar');
  let first=null;
  for(const bar of bars){
    if(!(bar instanceof HTMLElement))continue;
    if(first===null)first=bar;
    if(bar.querySelector(':scope > .brand'))return bar;
  }
  if(first===null)return null;
  for(const bar of bars)if(bar instanceof HTMLElement&&bar.querySelector('.brand'))return bar;
  return first;
}
function retireLegacyTopbars(owner){if(!(owner instanceof HTMLElement))return;if(owner.hidden)owner.hidden=false;if(owner.hasAttribute('aria-hidden'))owner.removeAttribute('aria-hidden');if(owner.style.getPropertyValue('display'))owner.style.removeProperty('display');for(const bar of document.querySelectorAll('.topbar')){if(!(bar instanceof HTMLElement)||bar===owner)continue;const meaningful=Array.from(bar.children).some(child=>{if(!(child instanceof HTMLElement))return true;if(child.hidden||child.getAttribute('aria-hidden')==='true'||child.dataset.fxLegacyMenu==='true')return false;return !child.matches('.fx-reference-mag-button,.fx-language-toggle,.fx-reference-menu-button');});if(meaningful||bar.querySelector('.brand'))continue;if(bar.dataset.fxLegacyTopbarR417!=='retired-empty-owner')bar.dataset.fxLegacyTopbarR417='retired-empty-owner';if(!bar.hidden)bar.hidden=true;if(bar.getAttribute('aria-hidden')!=='true')bar.setAttribute('aria-hidden','true');if(bar.style.getPropertyValue('display')!=='none'||bar.style.getPropertyPriority('display')!=='important')bar.style.setProperty('display','none','important');}const kind=owner.querySelector('.brand')?'branded-owner':'fallback-owner';if(root.dataset.fxCanonicalTopbarR417!==kind)root.dataset.fxCanonicalTopbarR417=kind;}
function closeConflictingPanels(){root.classList.remove('fx-organism-menu-open','fx-page-scrolling');document.body?.classList.remove('fx-organism-panel-open');document.getElementById('main-nav')?.classList.remove('open');const consoleRoot=document.getElementById('fx-organism-console');if(consoleRoot instanceof HTMLElement){consoleRoot.hidden=true;consoleRoot.setAttribute('aria-hidden','true');}for(const panel of document.querySelectorAll('[data-organism-panel]'))if(panel instanceof HTMLElement){panel.hidden=true;panel.setAttribute('aria-hidden','true');}for(const tab of document.querySelectorAll('[data-organism-tab]'))tab.setAttribute('aria-selected','false');}
function liveMenuButton(){const current=document.getElementById('menu-toggle');if(!(current instanceof HTMLButtonElement)||!current.classList.contains('fx-reference-menu-button'))return null;menu=current;return current;}
function setMenuOpen(open){const nav=document.getElementById('main-nav'),current=liveMenuButton();if(!(nav instanceof HTMLElement)||!(current instanceof HTMLButtonElement))return;if(open){closeConflictingPanels();if(document.body&&nav.parentElement!==document.body)document.body.appendChild(nav);nav.scrollTop=0;nav.scrollLeft=0;root.dataset.fxMenuViewportR585='reset-top';}nav.classList.toggle('open',open);nav.hidden=false;nav.removeAttribute('aria-hidden');nav.removeAttribute('inert');current.classList.toggle('open',open);current.setAttribute('aria-expanded',String(open));root.classList.toggle('fx-organism-menu-open',open);dispatchEvent(new CustomEvent('formatx:menustatechange',{detail:{open,source:'control-owner-r268'}}));}
// R2469: unchanged reflected attributes must not invalidate CSS selectors
// or notify observers during repeated canonical control reconciliation.
function setAttr(node,name,value){if(node.getAttribute(name)!==value)node.setAttribute(name,value);}
function setData(node,name,value){if(node.dataset[name]!==value)node.dataset[name]=value;}
function setProp(node,name,value){if(node[name]!==value)node[name]=value;}
function removeAttr(node,name){if(node.hasAttribute(name))node.removeAttribute(name);}
// R2561: DOMTokenList.add can write the reflected class attribute even
// when all tokens already exist. Keep repair semantics and token order.
function addClasses(node,...tokens){
  if(tokens.some(token=>!node.classList.contains(token)))node.classList.add(...tokens);
}
function canonicalMenu(topbar){let current=document.querySelector('.fx-reference-menu-button');if(!(current instanceof HTMLButtonElement)){current=document.createElement('button');current.className='fx-reference-menu-button';setProp(current,'type','button');current.innerHTML='<span></span><span></span>';topbar.appendChild(current);}if(current.dataset.fxControlOwnerR268!=='true'){const clean=current.cloneNode(true);clean.removeAttribute('style');clean.dataset.fxControlOwnerR268='true';clean.dataset.fxControlOwnerR264='true';current.replaceWith(clean);current=clean;}for(const duplicate of Array.from(document.querySelectorAll('#menu-toggle')))if(duplicate!==current)retireLegacyMenu(duplicate);setProp(current,'id','menu-toggle');setProp(current,'type','button');addClasses(current,'fx-reference-menu-button','fx-control-owner-r264');setData(current,'fxR244Bound','true');setData(current,'fxControlMenuBoundR264','capture-owner');setProp(current,'hidden',false);removeAttr(current,'aria-hidden');removeAttr(current,'tabindex');setAttr(current,'aria-controls','main-nav');setAttr(current,'aria-label',language()==='en'?'Menu':'Menü');if(!current.hasAttribute('aria-expanded'))current.setAttribute('aria-expanded','false');stripInline(current);if(current.parentElement!==topbar)topbar.appendChild(current);menu=current;return current;}
function ensureLanguageToggle(topbar){let lang=document.querySelector('.fx-language-toggle');if(!(lang instanceof HTMLButtonElement)){lang=document.createElement('button');setProp(lang,'type','button');lang.className='fx-language-toggle';setData(lang,'fxControlLanguageFallbackR423','true');lang.addEventListener('click',()=>{const next=language()==='en'?'hu':'en';const url=new URL(location.href);url.searchParams.set('lang',next);try{localStorage.setItem('formatx-language',next);}catch(_){}location.assign(url.href);});topbar.appendChild(lang);}addClasses(lang,'fx-control-owner-r264');setProp(lang,'hidden',false);removeAttr(lang,'aria-hidden');removeAttr(lang,'tabindex');stripInline(lang);const current=language();if(lang.textContent!==current.toUpperCase())lang.textContent=current.toUpperCase();setProp(lang,'lang',current);setAttr(lang,'aria-label',current==='en'?'EN – switch to Hungarian':'HU – váltás angol nyelvre');setAttr(lang,'title',current==='en'?'EN – switch to Hungarian':'HU – váltás angol nyelvre');if(lang.parentElement!==topbar)topbar.appendChild(lang);setData(root,'fxReferenceLanguageLayout','r423-direct-topbar-child');return lang;}
// R2585: the visible control must also deliver a physical response while
// the optional compatibility controller is still downloading.
function activateMagResponse(){
  if(typeof window.FormatXCoreShapeR337?.next==='function')return window.FormatXCoreShapeR337.next();
  const core=window.FormatXLivingCore||window.FormatXCoreMobileV69;
  if(typeof core?.physiology!=='function'&&typeof core?.surfacePulse!=='function'&&typeof core?.pulse!=='function')return;
  const previous=Number(root.dataset.fxCoreLivingResponseTokenR1723||0);
  const token=String((Number.isSafeInteger(previous)&&previous>=0?previous:0)+1);
  const source='mag-button-early-living-response-r1723-'+token;
  if(typeof core.physiology==='function')core.physiology('response',source);
  else if(typeof core.surfacePulse==='function'){core.surfacePulse(source);core.requestRender?.(3);}
  else core.pulse();
  root.dataset.fxCoreLivingResponseTokenR1723=token;
  return 'organism';
}
function canonicalHeader(){const topbar=canonicalTopbar();if(!(topbar instanceof HTMLElement))return false;setProp(topbar,'hidden',false);removeAttr(topbar,'aria-hidden');if(topbar.style.getPropertyValue('display'))topbar.style.removeProperty('display');let mag=document.querySelector('.fx-reference-mag-button');if(!(mag instanceof HTMLButtonElement)){mag=document.createElement('button');setProp(mag,'type','button');mag.className='fx-reference-mag-button';topbar.appendChild(mag);}addClasses(mag,'fx-control-owner-r264');const magText=language()==='en'?'CORE':'MAG';if(mag.textContent!==magText)mag.textContent=magText;setAttr(mag,'aria-label',language()==='en'?'Activate a living core response':'Az élő MAG reakciójának aktiválása');setProp(mag,'hidden',false);removeAttr(mag,'aria-hidden');stripInline(mag);if(mag.parentElement!==topbar)topbar.appendChild(mag);if(mag.dataset.fxControlMagBoundR268!=='true'){setData(mag,'fxControlMagBoundR268','true');mag.addEventListener('click',activateMagResponse);}ensureLanguageToggle(topbar);canonicalMenu(topbar);retireLegacyMenus();retireLegacyTopbars(topbar);setData(root,'fxMagControlIdentityR1723','physiology-not-shape-switch');setData(root,'fxReferenceHeaderLayout',isMobile()?'r423-mobile-branded-language-owned':'r264-desktop-three-control');return true;}
function ensureAsk(rail){let ask=rail.querySelector('.fx-reference-ask');if(!(ask instanceof HTMLButtonElement)){ask=document.createElement('button');ask.className='fx-reference-ask';ask.type='button';rail.prepend(ask);}if(!ask.querySelector('i'))ask.prepend(document.createElement('i'));let label=ask.querySelector('span');if(!(label instanceof HTMLElement)){label=document.createElement('span');ask.appendChild(label);}const askText=language()==='en'?'ASK':'KÉRDEZZ';if(label.textContent!==askText)label.textContent=askText;setAttr(ask,'aria-label',language()==='en'?'Ask FormatX':'Kérdezz a FormatX-től');if(ask.dataset.fxControlAskBoundR268!=='true'){const clean=ask.cloneNode(true);clean.dataset.fxControlAskBoundR268='true';ask.replaceWith(clean);ask=clean;ask.addEventListener('click',()=>{closeConflictingPanels();queueMicrotask(()=>{const api=window.FormatXOrganismVoice;if(api){if(root.dataset.fxOrganismDialogueEnabled==='false'&&typeof api.setEnabled==='function'){api.setEnabled(true);setData(root,'fxCanonicalAskReenableR478','api-set-enabled');}if(typeof api.open==='function')api.open();}else document.querySelector('.fx-organism-thought-trigger')?.click();window.FormatXCoreMobileV69?.pulse?.();});});}return ask;}
function removeObsoletePause(scope){for(const pause of scope.querySelectorAll('.fx-reference-pause'))pause.remove();}
function canonicalControls(hero){const grid=hero.querySelector(':scope > .hero-grid'),space=grid?.querySelector(':scope > .hero-space');if(!(grid instanceof HTMLElement)||!(space instanceof HTMLElement))return false;let controls=hero.querySelector('.fx-reference-controls-r204');if(!(controls instanceof HTMLElement)){controls=document.createElement('div');controls.className='fx-reference-controls-r204';}addClasses(controls,'fx-reference-controls-r264');setProp(controls,'hidden',false);removeAttr(controls,'aria-hidden');setAttr(controls,'aria-label',language()==='en'?'Hero controls':'Hero vezérlők');removeObsoletePause(controls);let rail=controls.querySelector(':scope > .fx-reference-rail')||hero.querySelector('.fx-reference-rail');if(!(rail instanceof HTMLElement)){rail=document.createElement('div');rail.className='fx-reference-rail';}addClasses(rail,'fx-reference-rail-r264');removeObsoletePause(rail);const ask=ensureAsk(rail),sound=document.querySelector('.fx-three-sound');if(sound instanceof HTMLButtonElement){setProp(sound,'type','button');addClasses(sound,'fx-control-owner-r264');setProp(sound,'hidden',false);removeAttr(sound,'aria-hidden');removeAttr(sound,'tabindex');if(sound.parentElement!==controls)controls.prepend(sound);}if(rail.parentElement!==controls)controls.appendChild(rail);if(controls.parentElement!==space)space.appendChild(controls);for(const node of [controls,rail,sound,ask,ask.querySelector('span')])stripInline(node);removeAttr(root,'data-fx-reference-motion-paused');setData(root,'fxReferenceControlLayout',isMobile()?'r528-mobile-living-core-two-control':'r528-desktop-living-core-two-control');return sound instanceof HTMLButtonElement;}
// R2529: reject invalid structure before asking the browser for layout.
function visibleControl(node){
  if(!(node instanceof HTMLElement)||node.hidden||node.getAttribute('aria-hidden')==='true')return false;
  const style=getComputedStyle(node);
  if(style.display==='none'||style.visibility==='hidden'||!(Number(style.opacity||1)>.02))return false;
  const rect=node.getBoundingClientRect();
  return rect.width>=40&&rect.height>=40;
}
function healthy(hero,mobile){
  // R2658: stop querying unrelated controls when a structural prerequisite
  // is already invalid; preserve the original visibility and size checks.
  const topbar=canonicalTopbar();
  if(!(topbar instanceof HTMLElement)||!topbar.querySelector('.brand'))return false;
  const mag=topbar.querySelector(':scope > .fx-reference-mag-button');
  if(!(mag instanceof HTMLButtonElement)||mag.parentElement!==topbar)return false;
  const lang=topbar.querySelector(':scope > .fx-language-toggle');
  if(!(lang instanceof HTMLButtonElement)||lang.parentElement!==topbar)return false;
  const currentMenu=document.getElementById('menu-toggle');
  if(!(currentMenu instanceof HTMLButtonElement)||!currentMenu.classList.contains('fx-reference-menu-button')||currentMenu.parentElement!==topbar)return false;
  const controls=hero.querySelector('.fx-reference-controls-r204.fx-reference-controls-r264');
  if(!(controls instanceof HTMLElement))return false;
  const grid=hero.querySelector(':scope > .hero-grid'),space=grid?.querySelector(':scope > .hero-space');
  if(!(controls.parentElement===space&&!controls.querySelector('.fx-reference-pause')))return false;
  const sound=controls.querySelector(':scope > .fx-three-sound'),ask=controls.querySelector('.fx-reference-ask');
  if(!(sound instanceof HTMLButtonElement)||!(ask instanceof HTMLButtonElement))return false;
  if(!visibleControl(mag)||!visibleControl(lang)||!visibleControl(currentMenu))return false;
  // The actual interactive label owner intentionally retires the original
  // rail. Verify the real, bound visible replacements, never that hidden
  // legacy proxy. A ready label that has not mounted still fails health.
  if(root.dataset.fxReferenceInteractiveLabels==='ready'){
    const publicSound=document.getElementById('fx-reference-header-sound'),publicAsk=document.getElementById('fx-reference-ask-label');
    return controls.inert&&publicSound instanceof HTMLButtonElement&&publicAsk instanceof HTMLButtonElement&&visibleControl(publicSound)&&visibleControl(publicAsk);
  }
  return (mobile||visibleControl(sound))&&visibleControl(ask);
}
// R2588: discard only self-generated records after a verified repair.
// External changes after ready notification must remain observable.
function acknowledgeControlRepair(hero){
  bindControlObserver(hero);
  controlObserver?.takeRecords();
}
function bindControlObserver(hero){const controls=hero.querySelector('.fx-reference-controls-r204.fx-reference-controls-r264');if(!(controls instanceof HTMLElement)||controlObserverTarget===controls&&controlObserver)return;controlObserver?.disconnect();controlObserverTarget=controls;controlObserver=new MutationObserver(records=>{if(applying)return;if(records.some(record=>record.type==='childList'))schedule(true);});controlObserver.observe(controls,{childList:true});setData(root,'fxControlStabilityR321','direct-structure-observer-no-feedback');}
// R2509: state-only transitions retain the existing health check; an
// actual owner change still requests the full canonical repair.
function audioControlDecision(previous,next){
  return previous.owner!==next.owner?'owner':previous.state!==next.state?'state':'unchanged';
}
function bindAudioObserver(){
  if(audioObserver)return;
  const snapshot=()=>({owner:root.dataset.fxAudioOwner,state:root.dataset.fxAudioState});
  let previous=snapshot();
  audioObserver=new MutationObserver(()=>{
    const next=snapshot(),decision=audioControlDecision(previous,next);
    previous=next;
    if(decision==='owner')schedule(true);
    else if(decision==='state')schedule(false);
  });
  audioObserver.observe(root,{attributes:true,attributeFilter:['data-fx-audio-owner','data-fx-audio-state']});
  root.dataset.fxAudioControlHandoffR321='state-only-no-level-feedback-r340';
}
let filmGeometryStarted=false;
function reconcile(force=false){queued=false;if(applying)return false;const hero=document.getElementById('hero');if(!(hero instanceof HTMLElement))return false;const mobile=isMobile();if(!force&&root.dataset.fxControlOwnerR268==='ready'&&mobile===lastMobile&&healthy(hero,mobile)){retireLegacyMenus();retireLegacyTopbars(canonicalTopbar());acknowledgeControlRepair(hero);return true;}ensureReferenceStyle();ensureShapeshifter();applying=true;try{const headerReady=canonicalHeader(),controlsReady=canonicalControls(hero);
  // During parsing the film is not mounted yet. Bind the controls now.
  // Measure after the browser lays it out; never mark it ready before then.
  if(headerReady&&controlsReady&&mobile&&root.dataset.fxReferenceIntroOwner==='film-r3010'&&
     !matchMedia('(prefers-reduced-motion:reduce)').matches&&
     root.dataset.fxControlOwnerR268==='booting'&&!filmGeometryStarted&&typeof ResizeObserver==='function'){
    filmGeometryStarted=true;
    initialGeometryPending=true;
    let done=false;
    const finish=()=>{
      if(done)return;
      done=true;
      observer.disconnect();
      clearTimeout(deadline);
      removeEventListener('formatx:reference-film-end',finish);
      initialGeometryPending=false;
      queuedForce=false;
      if(!reconcile(true))schedule(true);
    };
    const observer=new ResizeObserver(finish);
    const deadline=setTimeout(finish,250);
    addEventListener('formatx:reference-film-end',finish,{once:true});
    observer.observe(hero);
    return true;
  }
  if(headerReady&&controlsReady&&healthy(hero,mobile)){lastMobile=mobile;setData(root,'fxControlOwnerR264','ready');setData(root,'fxControlOwnerR268','ready');setData(root,'fxManualMagPauseR528','retired-product-contract');acknowledgeControlRepair(hero);bootObserver?.disconnect();bootObserver=null;if(bootTimer)clearTimeout(bootTimer);bootTimer=0;dispatchEvent(new CustomEvent('formatx:controlownerready',{detail:{mobile,revision:'r528-living-core-no-manual-pause'}}));return true;}return false;}finally{applying=false;}}
function schedule(force=false){queuedForce=queuedForce||force;if(initialGeometryPending||queued)return;queued=true;requestAnimationFrame(()=>{const requestedForce=queuedForce;queuedForce=false;reconcile(requestedForce);});}
function boot(){
  ensureShapeshifter();bindAudioObserver();
  function watchBoot(){if(bootObserver)return;const target=document.body||document.documentElement;bootObserver=new MutationObserver(()=>schedule(true));bootObserver.observe(target,{subtree:true,childList:true});bootTimer=setTimeout(()=>{bootObserver?.disconnect();bootObserver=null;bootTimer=0;reconcile(true);},4000);}
  // The measured synchronous startup layout issue is in the full desktop
  // presentation. Match its viewport rather than the presence of a fine
  // pointer: keyboard-only, touchscreen and remote desktops use the same
  // wide layout. Keep the immediate mobile/reduced-motion bootstrap.
  if(!matchMedia('(min-width:901px) and (prefers-reduced-motion:no-preference)').matches){if(!reconcile(true))watchBoot();return;}
  const hero=document.getElementById('hero');
  if(!(hero instanceof HTMLElement)){if(!reconcile(true))watchBoot();return;}
  // R2862: install and bind the actual controls immediately, then inspect
  // their unchanged real visible geometry after the browser's natural
  // layout. This avoids a synchronous whole-document layout read inside
  // the initial deferred script. No control event or first gesture waits
  // for the geometry verification, and ready is not claimed before it.
  ensureReferenceStyle();
  applying=true;let prepared=false;
  try{const h=canonicalHeader(),c=canonicalControls(hero);prepared=h&&c;}finally{applying=false;}
  if(!prepared){if(!reconcile(true))watchBoot();return;}
  initialGeometryPending=true;
  let observer=null,deadline=0,finished=false;
  const finish=()=>{
    if(finished)return;finished=true;observer?.disconnect();if(deadline)clearTimeout(deadline);
    initialGeometryPending=false;queuedForce=false;
    // The existing reconciler still performs all structural, visibility and
    // 40px size checks and sends the identical verified ready event.
    if(!reconcile(true))watchBoot();
  };
  if(typeof ResizeObserver==='function'){observer=new ResizeObserver(finish);observer.observe(hero);}
  else requestAnimationFrame(()=>setTimeout(finish,0));
  // Bounded recovery if a renderer cannot deliver the natural layout callback.
  deadline=setTimeout(finish,250);
}
let sectionLandingTimer=0,sectionLandingToken=0;
const SECTION_LANDING_DELAYS=[0,90,180,320,520,780,1100];
function landCanonicalSection(section,hash,pass=0,token=sectionLandingToken){if(token!==sectionLandingToken||!(section instanceof HTMLElement)||!section.isConnected)return;root.classList.add('fx-section-navigation-active');root.classList.remove('fx-page-scrolling','fx-seamless-loop-transfer');const bar=canonicalTopbar(),headerHeight=bar instanceof HTMLElement?Math.max(0,bar.getBoundingClientRect().height):0;const rect=section.getBoundingClientRect(),top=Math.max(0,scrollY+rect.top-headerHeight-12);window.scrollTo({top,left:0,behavior:'auto'});root.dataset.fxSectionNavigationR581=hash+'@'+Math.round(top)+'#'+pass;clearTimeout(sectionLandingTimer);const next=pass+1;if(next<SECTION_LANDING_DELAYS.length){sectionLandingTimer=setTimeout(()=>landCanonicalSection(section,hash,next,token),SECTION_LANDING_DELAYS[next]);}else{sectionLandingTimer=0;root.dataset.fxSectionNavigationSettledR581=hash;root.classList.remove('fx-section-navigation-active');dispatchEvent(new CustomEvent('formatx:sectionnavigationsettled',{detail:{hash,revision:'r1724-loop-isolated'}}));}}
function navigateCanonicalTarget(section,hash,source='control-owner-r268'){
  if(!(section instanceof HTMLElement)||!section.isConnected||!hash||hash==='#')return false;
  setMenuOpen(false);root.classList.add('fx-section-navigation-active');root.dataset.fxSectionNavigationIsolationR1724='active';
  delete root.dataset.fxSectionNavigationSettledR581;
  const token=++sectionLandingToken;clearTimeout(sectionLandingTimer);
  try{history.replaceState(history.state,'',location.pathname+location.search+hash);}catch(_){}
  if(source==='mini-mag-r459')dispatchEvent(new CustomEvent('formatx:sectionnavigation',{detail:{hash,source,revision:'r2802-mini-native-navigation-r2803-late-border-settlement-r2805-intent-bounded-settlement-r2806-reference-optics-r2808-native-folio-r2809-geometry-task-r2812-independent-admission-r2814-pulse-raf-clock-r2816-visible-pulse-admission-r2817-direct-priority-r2818-native-first-r2819-stable-scroll-pricing-r2820-submission-clock-r2821-visible-software-response-r2824-first-native-lease-frame-r2827-staged-shared-scene-r2828-worker-native-shared-r2829-deferred-native-resize-r2894-uhd-buffer-r2895-direct-r2900-shared-priority'}}));
  // While the first native folios are being built, keep the home scene
  // at its current position. Never scroll through uncomposed document geometry.
  // The existing navigation token also cancels this wait on fresh input.
  const pricing=source==='control-owner-r268'&&hash==='#pricing'&&
    !matchMedia('(prefers-reduced-motion: reduce)').matches&&
    root.dataset.fxUnifiedMagPolicy==='r2800'&&new URLSearchParams(location.search).get('archive')!=='off';
  const deadline=pricing ? performance.now()+8000 : 0;
  function landWhenReady(){
    if(token!==sectionLandingToken)return;
    const state=root.dataset.fxArchiveExperience;
    if(pricing&&(!state||state==='pending')&&performance.now()<deadline){
      sectionLandingTimer=setTimeout(landWhenReady,50);
      return;
    }
    landCanonicalSection(section,hash,0,token);
  }
  landWhenReady();
  if(source!=='mini-mag-r459')dispatchEvent(new CustomEvent('formatx:sectionnavigation',{detail:{hash,source,revision:'r1724-loop-isolated'}}));
  return true;
}
function navigateCanonicalSection(link,event){
  if(!(link instanceof HTMLAnchorElement)||event.button!==0||event.ctrlKey||event.metaKey||
     event.shiftKey||event.altKey||link.hasAttribute('download')||
     (link.target&&link.target!=='_self')||link.origin!==location.origin)return false;
  const hash=link.hash;if(!hash||hash==='#')return false;let section=null;try{section=document.getElementById(decodeURIComponent(hash.slice(1)));}catch(_){}if(!(section instanceof HTMLElement))return false;event.preventDefault();event.stopImmediatePropagation();return navigateCanonicalTarget(section,hash);}
addEventListener('formatx:mini-mag-navigate-r2802',event=>{
  const id=event.detail?.id;
  if(typeof id!=='string'||!['hero','experience','capabilities','pricing','system','resources'].includes(id))return;
  const section=document.getElementById(id);
  if(navigateCanonicalTarget(section,'#'+id,'mini-mag-r459'))event.preventDefault();
});
function cancelSectionLanding(source){
  const wasActive=root.classList.contains('fx-section-navigation-active')||Boolean(sectionLandingTimer);
  // Ordinary scrolling is not cancellation. Do not invalidate root CSS
  // selectors or bump navigation state for every wheel/touch event.
  if(!wasActive)return;
  sectionLandingToken+=1;
  if(sectionLandingTimer)clearTimeout(sectionLandingTimer);
  sectionLandingTimer=0;
  root.classList.remove('fx-section-navigation-active');
  root.dataset.fxSectionNavigationR581='cancelled-'+source;
  root.dataset.fxSectionNavigationIsolationR1742='released-'+source;
  dispatchEvent(new CustomEvent('formatx:sectionnavigationcancelled',{detail:{source,revision:'r1742-release-loop-guard'}}));
}
addEventListener('wheel',()=>cancelSectionLanding('wheel'),{passive:true});
// Opening the QR panel is a continuation of the same menu landing.
// Only a real drag, not the touch preceding this click, gives control back.
function pricingAction(event){
  return location.hash==='#pricing'&&root.dataset.fxArchiveCinemaChapter==='licensing'&&
    !!event.target?.closest?.('#pricing [data-fx-payment-qr-jump-r2760],#pricing #formatx-plan-qr-dock .fx-plan-qr-link,.fx-mag-scene-hotspot-r2602[data-fx-mag-chapter="licensing"]');
}
addEventListener('touchstart',event=>{
  if(event.touches?.length===1&&pricingAction(event))return;
  cancelSectionLanding('touch');
},{passive:true});
addEventListener('touchmove',()=>cancelSectionLanding('touch'),{passive:true});
addEventListener('keydown',event=>{if(event.key===' '&&pricingAction(event))return;if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' ','Escape'].includes(event.key))cancelSectionLanding('keyboard');},{passive:true});
document.addEventListener('pointerdown',event=>{const current=liveMenuButton(),nav=document.getElementById('main-nav');if(!(current instanceof HTMLButtonElement)||!(nav instanceof HTMLElement)||!nav.classList.contains('open'))return;const target=event.target;if(target instanceof Node&&(current.contains(target)||nav.contains(target)))return;setMenuOpen(false);},true);
document.addEventListener('click',event=>{const target=event.target instanceof Element?event.target:null,menuTarget=target?.closest('#menu-toggle.fx-reference-menu-button');if(menuTarget instanceof HTMLButtonElement){menu=menuTarget;event.preventDefault();event.stopImmediatePropagation();const nav=document.getElementById('main-nav');setMenuOpen(!(nav instanceof HTMLElement&&nav.classList.contains('open')));return;}const navLink=target?.closest('#main-nav a[href^="#"],#main-nav a[href^="/#"]');if(navLink instanceof HTMLAnchorElement&&navigateCanonicalSection(navLink,event))return;const nav=document.getElementById('main-nav');if(nav instanceof HTMLElement&&nav.classList.contains('open')&&target?.closest('#main-nav a[href]'))setMenuOpen(false);},true);
addEventListener('keydown',event=>{if(event.key==='Escape')setMenuOpen(false);});
for(const eventName of ['formatx:languagechange','formatx:real3dready','formatx:coredetailready','formatx:organisminterfaceready','formatx:mobilelayoutready','formatx:referenceinteractivecontrolsready','pageshow'])addEventListener(eventName,()=>schedule(eventName==='formatx:languagechange'),{passive:true});
addEventListener('formatx:immersiveactivate',()=>schedule(true),{passive:true});
// R2468: CSS owns within-breakpoint geometry. Mobile browser toolbar
// resize bursts must not rebuild the canonical header/hero control tree.
let previousViewportMobile=isMobile();
function onViewportChange(){const mobile=isMobile();if(mobile===previousViewportMobile)return;previousViewportMobile=mobile;schedule(true);}
if(typeof mobileQuery.addEventListener==='function')mobileQuery.addEventListener('change',onViewportChange);
else addEventListener('resize',onViewportChange,{passive:true});
addEventListener('orientationchange',()=>schedule(true),{passive:true});
for(const delay of [250,900,2200,5000])setTimeout(()=>{if(root.dataset.fxControlOwnerR268!=='ready')schedule(true);},delay);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
}());
