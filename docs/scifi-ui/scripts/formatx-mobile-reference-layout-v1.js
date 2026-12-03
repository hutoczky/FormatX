(function(){
'use strict';
// r458: semantic/control owner only. The render-blocking r418/r426 mobile
// first-paint stylesheet owns geometry; this runtime must not append late
// compatibility CSS that can delay the hero LCP or reflow the page.
const root=document.documentElement;
let legacyMenu=null;
let bootObserver=null;
let resizeRaf=0;
let flowRaf=0;
let lastMobile=null;
const mobileViewport=()=>matchMedia('(max-width:900px)').matches;
const productionFirstPaint=()=>Boolean(document.querySelector('link[data-fx-production-first-paint-r370],link[data-fx-mobile-first-paint-r358]'));
let paused=mobileViewport()?false:root.dataset.fxReferenceMotionPaused==='true';
if(root.dataset.fxMobileReferenceLayout==='booting-r74'||root.dataset.fxMobileReferenceLayout==='ready-v1')return;
root.dataset.fxMobileReferenceLayout='booting-r74';

function promoteRegressionStyle(){
 if(!mobileViewport()||productionFirstPaint())return;
 const style=document.querySelector('link[data-fx-mobile-regression-r310],link[href*="formatx-mobile-regression-r310.css"]');
 if(!(style instanceof HTMLLinkElement)||style.parentElement!==document.head)return;
 if(style!==document.head.lastElementChild)document.head.appendChild(style);
 root.dataset.fxMobileRegressionCascadeR360='final-after-layout';
}
function loadStyles(){
 if(mobileViewport()&&productionFirstPaint()){
  root.dataset.fxMobileReferenceStylePolicyR458='static-first-paint-owner-no-late-css';
  return;
 }
 if(!document.querySelector('link[data-fx-mobile-reference-layout-style]')){const l=document.createElement('link');l.rel='stylesheet';l.href='/scifi-ui/styles/formatx-mobile-reference-layout-v1.css?v=20260816-mobile-only-r177';l.dataset.fxMobileReferenceLayoutStyle='true';document.head.appendChild(l)}
 const existingFlow=document.querySelector('link[data-fx-flow-first-r74]');if(mobileViewport()){if(!existingFlow){const f=document.createElement('link');f.rel='stylesheet';f.href='/scifi-ui/styles/formatx-flow-first-r74.css?v=20260816-mobile-only-r178';f.dataset.fxFlowFirstR74='true';document.head.appendChild(f)}}else existingFlow?.remove();
 if(!document.querySelector('link[data-fx-responsive-text-guard]')){const g=document.createElement('link');g.rel='stylesheet';g.href='/scifi-ui/styles/formatx-responsive-text-guard-r72.css?v=20260813-responsive-text-wrap-r72';g.dataset.fxResponsiveTextGuard='true';document.head.appendChild(g)}
 if(!document.querySelector('link[data-fx-mobile-proof-controls-r204]')){const p=document.createElement('link');p.rel='stylesheet';p.href='/scifi-ui/styles/formatx-mobile-proof-controls-r204.css?v=20260818-r204-proof-controls';p.dataset.fxMobileProofControlsR204='true';document.head.appendChild(p)}
}
function pulse(){window.FormatXCoreMobileV69?.pulse?.()}
function syncMenuState(){const reference=document.querySelector('.fx-reference-menu-button'),nav=document.getElementById('main-nav');if(!(reference instanceof HTMLButtonElement)||!(nav instanceof HTMLElement))return;const open=nav.classList.contains('open');reference.setAttribute('aria-expanded',String(open));reference.classList.toggle('open',open)}
function restoreDesktopMenu(){
 const reference=document.querySelector('.fx-reference-menu-button');
 /* R2524: the canonical control owner owns every desktop header control.
    This legacy responsive bridge must not hide its MAG/menu controls after
    the owner has already published a healthy header. */
 if(document.querySelector('script[data-fx-control-owner-r268]')){root.dataset.fxReferenceHeaderScope='desktop-canonical-owner-r2524';return Boolean(reference instanceof HTMLButtonElement)}
 const original=legacyMenu instanceof HTMLButtonElement?legacyMenu:document.querySelector('#fx-reference-legacy-menu, #menu-toggle.fx-organism-system-toggle, #menu-toggle.menu-toggle, .menu-toggle:not(.fx-reference-menu-button), .fx-organism-system-toggle:not(.fx-reference-menu-button)');
 if(root.dataset.fxReferenceProductionR244==='desktop'){
  if(original instanceof HTMLButtonElement&&!original.classList.contains('fx-reference-menu-button')){legacyMenu=original;original.hidden=true;original.setAttribute('aria-hidden','true');original.setAttribute('tabindex','-1');original.style.setProperty('display','none','important');original.style.setProperty('visibility','hidden','important');original.style.setProperty('pointer-events','none','important')}
  if(reference instanceof HTMLButtonElement){reference.hidden=false;reference.removeAttribute('aria-hidden');reference.removeAttribute('tabindex');reference.style.setProperty('display','grid','important');reference.style.setProperty('visibility','visible','important');reference.style.setProperty('opacity','1','important');reference.style.setProperty('pointer-events','auto','important')}
  root.dataset.fxReferenceHeaderScope='desktop-reference-r244';return Boolean(reference instanceof HTMLButtonElement)
 }
 if(reference instanceof HTMLButtonElement){if(reference.id==='menu-toggle')reference.removeAttribute('id');reference.style.setProperty('display','none','important');reference.style.setProperty('visibility','hidden','important');reference.style.setProperty('opacity','0','important');reference.style.setProperty('pointer-events','none','important')}
 if(original instanceof HTMLButtonElement&&!original.classList.contains('fx-reference-menu-button')){legacyMenu=original;original.id='menu-toggle';original.classList.add('menu-toggle','fx-organism-system-toggle');original.hidden=false;original.removeAttribute('aria-hidden');original.removeAttribute('tabindex');original.setAttribute('aria-controls','main-nav');if(!original.hasAttribute('aria-expanded'))original.setAttribute('aria-expanded','false');original.style.setProperty('display','inline-flex','important');original.style.setProperty('visibility','visible','important');original.style.setProperty('opacity','1','important');original.style.setProperty('pointer-events','auto','important')}
 const mag=document.querySelector('.fx-reference-mag-button');if(mag instanceof HTMLElement){mag.style.setProperty('display','none','important');mag.style.setProperty('visibility','hidden','important');mag.style.setProperty('opacity','0','important');mag.style.setProperty('pointer-events','none','important')}
 root.dataset.fxReferenceHeaderScope='desktop-native-r84';return Boolean(original instanceof HTMLButtonElement)
}
function adoptLegacyMenu(){if(!mobileViewport())return restoreDesktopMenu();const original=document.querySelector('#menu-toggle.fx-organism-system-toggle, #menu-toggle.menu-toggle');if(!(original instanceof HTMLButtonElement)||original.classList.contains('fx-reference-menu-button'))return false;legacyMenu=original;original.id='fx-reference-legacy-menu';original.hidden=true;original.setAttribute('aria-hidden','true');original.setAttribute('tabindex','-1');const reference=document.querySelector('.fx-reference-menu-button');if(reference instanceof HTMLButtonElement){reference.id='menu-toggle';reference.setAttribute('aria-controls','main-nav');reference.dataset.fxReferenceMenuProxy='r244-single-owner';syncMenuState()}return true}
function mountHeaderControls(){if(!mobileViewport())return restoreDesktopMenu();const bar=document.querySelector('.topbar'),mag=document.querySelector('.fx-reference-mag-button'),language=document.querySelector('.fx-language-toggle'),menu=document.querySelector('.fx-reference-menu-button');if(!(bar instanceof HTMLElement)||!(mag instanceof HTMLButtonElement)||!(menu instanceof HTMLButtonElement))return false;menu.dataset.fxReferenceMenuProxy='r244-single-owner';const sequence=language instanceof HTMLButtonElement?[mag,language,menu]:[mag,menu],children=Array.from(bar.children),tail=children.slice(-sequence.length),alreadyMounted=tail.length===sequence.length&&tail.every((node,index)=>node===sequence[index]);if(!alreadyMounted)bar.append(...sequence);return true}
function syncPauseButtons(){document.querySelectorAll('.fx-reference-pause').forEach(button=>{if(button.dataset.fxPauseR461==='true')return;button.dataset.paused=String(paused);button.setAttribute('aria-pressed',String(paused));button.textContent=paused?'▶':'Ⅱ';button.setAttribute('aria-label',root.lang==='en'?(paused?'Resume animation':'Pause animation'):(paused?'Animáció folytatása':'Animáció szüneteltetése'))})}
function setPaused(next){const changed=paused!==Boolean(next);paused=Boolean(next);root.dataset.fxReferenceMotionPaused=String(paused);syncPauseButtons();if(!changed)return;dispatchEvent(new CustomEvent('formatx:referencepause',{detail:{paused}}));if(!paused)pulse()}
function ensureHeader(hero){
 if(!mobileViewport())return restoreDesktopMenu();
 let mag=document.querySelector('.fx-reference-mag-button');if(!(mag instanceof HTMLButtonElement)){mag=document.createElement('button');mag.className='fx-reference-mag-button';mag.type='button';mag.textContent=root.lang==='en'?'CORE':'MAG';mag.setAttribute('aria-label',root.lang==='en'?'Focus the living core':'Az élő mag fókuszálása');mag.addEventListener('click',()=>{hero.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});pulse()});document.body.appendChild(mag)}
 let menu=document.querySelector('.fx-reference-menu-button');if(!(menu instanceof HTMLButtonElement)){menu=document.createElement('button');menu.className='fx-reference-menu-button';menu.type='button';menu.innerHTML='<span></span><span></span>';menu.setAttribute('aria-label',root.lang==='en'?'Menu':'Menü');menu.setAttribute('aria-expanded','false');document.body.appendChild(menu)}
 menu.dataset.fxReferenceMenuProxy='r244-single-owner';
 adoptLegacyMenu();mountHeaderControls();root.dataset.fxReferenceHeaderScope='mobile-reference-r84';return true
}
function proofCopy(){return root.lang==='en'?{heading:'DISCOVER HOW IT WORKS',title:'Proof behind the visual.',body:'FormatX does not ask for blind trust: releases, tests, limitations and the security model are separately and publicly verifiable.'}:{heading:'A MŰKÖDÉS MEGISMERÉSE',title:'Bizonyíték a látvány mögött.',body:'A FormatX nem kér vak bizalmat: a kiadás, a tesztek, a korlátozások és a biztonsági modell külön, nyilvánosan ellenőrizhető.'}}
function bindLiveOs(card){const live=card.querySelector('.fx-reference-liveos');if(!(live instanceof HTMLAnchorElement)||live.dataset.fxR204Bound==='true')return;live.dataset.fxR204Bound='true';live.addEventListener('click',event=>{event.preventDefault();pulse();const launcher=document.querySelector('[data-fx-live-os-launcher]');if(launcher instanceof HTMLButtonElement)launcher.click();else dispatchEvent(new CustomEvent('formatx:open-live-os'))})}
function repairProof(card){const copy=proofCopy();const valid=card.querySelector('.fx-reference-proof-kicker')&&card.querySelector('h2')&&card.querySelector('p')&&card.querySelector('.fx-reference-liveos');if(!valid)card.innerHTML='<span class="fx-reference-proof-kicker">PUBLIC PROOF LAYER</span><h2></h2><p></p><a class="fx-reference-liveos" href="#experience" aria-label="Live OS megnyitása">Live OS</a>';const kicker=card.querySelector('.fx-reference-proof-kicker'),title=card.querySelector('h2'),body=card.querySelector('p'),live=card.querySelector('.fx-reference-liveos');if(kicker&&kicker.textContent!=='PUBLIC PROOF LAYER')kicker.textContent='PUBLIC PROOF LAYER';if(title&&title.textContent!==copy.title)title.textContent=copy.title;if(body&&body.textContent!==copy.body)body.textContent=copy.body;if(live){if(live.textContent!=='Live OS')live.textContent='Live OS';live.setAttribute('href','#experience');live.setAttribute('aria-label',root.lang==='en'?'Open Live OS':'Live OS megnyitása')}bindLiveOs(card)}
function ensureControlZone(hero,space,rail){if(!mobileViewport())return;let zone=hero.querySelector('.fx-reference-controls-r204');if(!zone){zone=document.createElement('div');zone.className='fx-reference-controls-r204';zone.setAttribute('aria-label',root.lang==='en'?'Hero controls':'Hero vezérlők')}const sound=document.querySelector('.fx-three-sound');if(sound instanceof HTMLElement&&sound.parentElement!==zone)zone.prepend(sound);if(rail instanceof HTMLElement&&rail.parentElement!==zone)zone.appendChild(rail);if(zone.parentElement!==space)space.appendChild(zone);root.dataset.fxMobileProofControls='r250-reference-stage-owner'}
function repairMobileFlowOrder(){
 if(!mobileViewport())return false;
 const hero=document.getElementById('hero'),grid=hero?.querySelector(':scope > .hero-grid'),space=grid?.querySelector(':scope > .hero-space'),heroCopy=grid?.querySelector(':scope > .hero-copy'),heading=grid?.querySelector(':scope > .fx-reference-heading'),proof=grid?.querySelector(':scope > .fx-reference-proof');
 if(!(grid instanceof HTMLElement)||!(space instanceof HTMLElement)||!(heroCopy instanceof HTMLElement)||!(heading instanceof HTMLElement)||!(proof instanceof HTMLElement))return false;
 if(space.nextElementSibling!==heroCopy)space.after(heroCopy);
 if(heroCopy.nextElementSibling!==heading)heroCopy.after(heading);
 if(heading.nextElementSibling!==proof)heading.after(proof);
 root.dataset.fxMobileHeroFlowR362='stage-card-heading-proof';
 return true;
}
function scheduleFlowRepair(){
 if(!mobileViewport())return;
 queueMicrotask(()=>{
  repairMobileFlowOrder();
  if(flowRaf)return;
  flowRaf=requestAnimationFrame(()=>{flowRaf=0;repairMobileFlowOrder()});
 });
}
function ensureFlowContent(hero,grid,space){
 const copy=proofCopy();let heading=hero.querySelector('.fx-reference-heading');if(!(heading instanceof HTMLElement)){heading=document.createElement('div');heading.className='fx-reference-heading'}if(heading.textContent!==copy.heading)heading.textContent=copy.heading;if(heading.parentElement!==grid)grid.appendChild(heading);
 let card=hero.querySelector('.fx-reference-proof');if(!(card instanceof HTMLElement)){card=document.createElement('article');card.className='fx-reference-proof'}repairProof(card);if(card.parentElement!==grid)grid.appendChild(card);
 const heroCopy=grid.querySelector(':scope > .hero-copy');if(heroCopy instanceof HTMLElement){if(space.nextElementSibling!==heroCopy)space.after(heroCopy);if(heroCopy.nextElementSibling!==heading)heroCopy.after(heading)}else if(space.nextElementSibling!==heading)space.after(heading);if(heading.nextElementSibling!==card)heading.after(card);
 let rail=hero.querySelector('.fx-reference-rail');if(!(rail instanceof HTMLElement)){rail=document.createElement('div');rail.className='fx-reference-rail';rail.innerHTML='<button class="fx-reference-ask" type="button" aria-label="Kérdezz"><i></i><span>KÉRDEZZ</span></button><button class="fx-reference-pause" type="button" aria-label="Animáció szüneteltetése" data-paused="false">Ⅱ</button>';rail.querySelector('.fx-reference-ask')?.addEventListener('click',()=>{if(window.FormatXOrganismVoice?.open)window.FormatXOrganismVoice.open();else document.querySelector('.fx-organism-thought-trigger')?.click();pulse()})}
 ensureControlZone(hero,space,rail);syncPauseButtons();scheduleFlowRepair()
}
function cleanupDesktopFlow(hero){if(root.dataset.fxReferenceProductionR244==='desktop'){root.dataset.fxReferenceComposition='desktop-reference-r244';return}const zone=hero.querySelector('.fx-reference-controls-r204');const sound=zone?.querySelector('.fx-three-sound');if(sound instanceof HTMLElement)document.body.appendChild(sound);zone?.remove();hero.querySelectorAll('.fx-reference-heading,.fx-reference-proof,.fx-reference-rail').forEach(node=>node.remove());delete root.dataset.fxMobileProofControls;root.dataset.fxReferenceComposition='desktop-native-r177'}
function create(){const hero=document.getElementById('hero'),grid=hero?.querySelector('.hero-grid'),space=hero?.querySelector('.hero-space');if(!(hero instanceof HTMLElement)||!(grid instanceof HTMLElement)||!(space instanceof HTMLElement))return false;ensureHeader(hero);if(mobileViewport())ensureFlowContent(hero,grid,space);else cleanupDesktopFlow(hero);lastMobile=mobileViewport();root.dataset.fxMobileReferenceLayout='ready-v1';if(root.dataset.fxReferenceProductionR244==='ready')root.dataset.fxReferenceComposition='reference-frame-r244';else if(root.dataset.fxReferenceProductionR244==='desktop')root.dataset.fxReferenceComposition='desktop-reference-r244';else root.dataset.fxReferenceComposition=mobileViewport()?'mag-first-normal-flow-r74':'desktop-native-r177';queueMicrotask(promoteRegressionStyle);scheduleFlowRepair();return true}
function boot(){if(create())return;if(bootObserver)return;const target=document.body||document.documentElement;bootObserver=new MutationObserver(()=>{if(create()){bootObserver.disconnect();bootObserver=null}});bootObserver.observe(target,{subtree:true,childList:true});setTimeout(()=>{if(bootObserver){bootObserver.disconnect();bootObserver=null;create()}},5000)}
function scheduleResize(){if(resizeRaf)return;resizeRaf=requestAnimationFrame(()=>{resizeRaf=0;const nowMobile=mobileViewport();if(nowMobile!==lastMobile){loadStyles();create();return}const hero=document.getElementById('hero');if(hero)ensureHeader(hero);scheduleFlowRepair()})}

loadStyles();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
const nav=document.getElementById('main-nav');if(nav)new MutationObserver(syncMenuState).observe(nav,{attributes:true,attributeFilter:['class']});
addEventListener('keydown',event=>{if(event.key==='Escape')queueMicrotask(syncMenuState)});
let lastPausePointerUp=-Infinity;function handlePauseActivation(event){const button=event.target instanceof Element?event.target.closest('.fx-reference-pause'):null;if(!(button instanceof HTMLButtonElement)||button.dataset.fxPauseR461==='true')return;if(event.type==='click'&&performance.now()-lastPausePointerUp<700){event.preventDefault();return}if(event.type==='pointerup'){if(event.button!==0)return;lastPausePointerUp=performance.now()}event.preventDefault();setPaused(!paused)}document.addEventListener('pointerup',handlePauseActivation,true);document.addEventListener('click',handlePauseActivation,true);
addEventListener('resize',scheduleResize,{passive:true});addEventListener('orientationchange',scheduleResize,{passive:true});
for(const eventName of ['formatx:real3dready','formatx:coredetailready','formatx:organisminterfaceready','formatx:mobilelayoutready'])addEventListener(eventName,()=>{if(mobileViewport()){create();scheduleFlowRepair()}},{passive:true});
addEventListener('formatx:languagechange',()=>{const h=document.querySelector('.fx-reference-heading'),c=document.querySelector('.fx-reference-proof'),ask=document.querySelector('.fx-reference-ask span'),mag=document.querySelector('.fx-reference-mag-button'),menu=document.querySelector('.fx-reference-menu-button'),copy=proofCopy();if(h&&h.textContent!==copy.heading)h.textContent=copy.heading;if(c)repairProof(c);if(ask)ask.textContent=root.lang==='en'?'ASK':'KÉRDEZZ';if(mag)mag.textContent=root.lang==='en'?'CORE':'MAG';if(menu)menu.setAttribute('aria-label',root.lang==='en'?'Menu':'Menü');syncPauseButtons();scheduleFlowRepair()});
if(!productionFirstPaint())for(const delay of [180,650])setTimeout(scheduleFlowRepair,delay);
}());
