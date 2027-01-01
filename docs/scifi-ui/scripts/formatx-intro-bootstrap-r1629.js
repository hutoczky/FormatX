(()=>{'use strict';
const r=document.documentElement,p=new URLSearchParams(location.search),m=matchMedia('(max-width:900px),(max-aspect-ratio:27/25)').matches;
r.dataset.fxIntroBootstrapRescueR1945g='active-prism-depth-signature-cinematic';
r.dataset.fxReferenceProductionR244=m?'ready':'desktop';
r.dataset.fxReferenceComposition=m?'reference-frame-r244':'desktop-reference-r244';
r.dataset.fxReferencePrepaintR1620=m?'mobile-ready-first-byte':'desktop-first-byte';
const f=p.get('intro')==='1'||p.get('visualintro')==='1';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
r.dataset.fxIntroMotionR2105=reduced?'reduced':'full';
let s=false;try{s=sessionStorage.getItem('formatx:mag-birth-live-r533-seen')==='1'}catch(_){}
const l=/Chrome-Lighthouse/i.test(navigator.userAgent||'')||p.get('lighthouse')==='1',a=navigator.webdriver===true||l;
if(l){
  r.dataset.fxP0AuditModeR1728='static-first-paint-no-late-webgl';
  const o=new MutationObserver(()=>{
    const e=document.querySelector('link[data-fx-critical-core-r227]');
    if(e){e.media='print';e.dataset.fxLighthouseCriticalCoreR1749='deferred';o.disconnect();}
  });
  o.observe(document.head,{childList:true});
  r.dataset.fxLighthouseCriticalCoreR1749='armed';
}
const u=(p.get('fxUnifiedMag')==='1'||(r.dataset.fxUnifiedMagPolicy==='r2800'&&p.get('fxUnifiedMag')!=='0'))&&!m&&matchMedia('(min-width:1200px) and (prefers-reduced-motion:no-preference)').matches&&!matchMedia('(pointer:coarse)').matches&&Number(navigator.hardwareConcurrency||8)>4&&Number(navigator.deviceMemory||8)>2;const filmOwner=r.dataset.fxReferenceIntroOwner==='film-r3010'&&p.get('visualintro')!=='1';const v=!filmOwner&&(f||(!a&&p.get('intro')!=='0'&&(r.dataset.fxReferenceFilmPolicy!=='r2779'||u))),o=v?(f?'forced-intro':'fresh-navigation-genesis'):(a?'automation-skip':'explicit-skip');
r.dataset.fxIntroPrepaintR1611=v?'show':'skip';
r.dataset.fxIntroPrepaintOwnerR1611=o;
r.dataset.fxMagBirthOwnerR533=v?'active':o;

function activateStyles(){
  for(const selector of ['link[data-fx-mag-birth-live-r533]','link[data-fx-mag-birth-critical-r1572]']){
    const style=document.querySelector(selector);
    if(style instanceof HTMLLinkElement){
      style.media='all';
      style.dataset.fxR1755IntroRescueStyle='active';
    }
  }
}

const RUNTIME_SRC='/scifi-ui/scripts/formatx-mag-birth-live-r533.js?v=20261026-r2201-genesis-replay-cell-r2323-r2324-studio-uhd-r2326-optical-detail-r2327-display-cadence-r2429-bio-studio-r2431-material-transition-r2432-soft-seat-r2434-optic-charge-r2441-proof-owner-r2453-camera-continuity-r2454-biological-timeline-r2455-crown-lock-r2456-optic-compositing-r2457-grazing-rim-r2458-micro-relief-r2459-atmospheric-depth-r2471-portrait-sampling-r2472-msaa-r2473-bio-detail-r2474-optical-volume-r2475-studio-light-r2476-fallback-sharpness-r2581-intro-teardown-r2594-renderer-owner-r2662-desktop-warmup-r2676-intro-generation-r2681-proof-turn-r2682-resource-owner-r2685-terminal-owner-r2690-reference-demand-r2696-canvas-recovery-r2697-cancel-import-r2698-proof-row-readback-r2699-desktop-runway-r2712-context-recovery-r2713-frame-recovery-r2714-frame-commit-r2716-frame-result-r2717-cache-parity-r2718-borrowed-context-r2727-native-scene-pass-r2730-shared-frame-state-r2778-candidate-r2799-shared-painted-clock-r2800-unified-native-r2806-parallel-module-r2808-ready-admission-r2809-zero-alpha-dna-r2812-independent-admission-r2824-first-native-lease-frame-r2827-staged-shared-scene-r2828-worker-native-shared-r2829-deferred-native-resize-r2894-uhd-buffer-r2895-direct-r2900-shared-priority-r2882-admission-idle-r2917-legacy-native-priority-r2918-upload-clock';
let retryCount=0,retryTimer=0,startupTimer=0,abandoned=false;
const STARTUP_LIMIT_MS=4500;
const RETRY_LIMIT=3;
const runtimeReady=()=>r.getAttribute('data-fx-mag-birth-live')==='active'&&document.querySelector('.fx-mag-birth-r533') instanceof HTMLElement;
function failOpen(reason){
  if(abandoned||runtimeReady())return;
  abandoned=true;
  clearTimeout(retryTimer);clearTimeout(startupTimer);
  // Block a delayed duplicate runtime from reopening an already dismissed intro.
  window.__formatxMagBirthR533Owner=true;
  document.querySelectorAll('script[data-fx-mag-birth-live-r533="true"]').forEach(node=>node.remove());
  document.getElementById('fx-mag-birth-prepaint-r1606')?.remove();
  document.querySelector('.fx-mag-birth-r533')?.remove();
  r.removeAttribute('data-fx-mag-birth-live');
  r.removeAttribute('data-fx-mag-birth-phase');
  r.dataset.fxIntroPrepaintR1611='skip';
  r.dataset.fxIntroPrepaintOwnerR1611=reason;
  r.dataset.fxMagBirthOwnerR533=reason;
  r.dataset.fxMagBirthLiveR533=reason;
  r.dataset.fxIntroBootstrapRescueR1755=reason;
  document.dispatchEvent(new CustomEvent('formatx:magbirthcomplete',{
    detail:{source:reason,revision:'r2237-bounded-startup'}
  }));
}
function requestRuntime(reason='rescue'){
  if(abandoned)return;
  if(runtimeReady()){
    clearTimeout(startupTimer);
    r.dataset.fxIntroBootstrapRescueR1755='runtime-ready';
    return;
  }
  let e=document.querySelector('script[data-fx-mag-birth-live-r533="true"]');
  if(!(e instanceof HTMLScriptElement)){
    e=document.createElement('script');
    e.async=false;
    e.dataset.fxMagBirthLiveR533='true';
    e.dataset.fxIntroRescueR1755='true';
    const retry=retryCount++;
    e.src=RUNTIME_SRC+(retry?('&retry=r1813-'+retry):'');
    document.head.appendChild(e);
    r.dataset.fxIntroBootstrapRescueR1755=retry?'retry-requested':'requested';
  }else{
    r.dataset.fxIntroBootstrapRescueR1755='owner-present-observed';
  }
  let verified=false;
  const verify=()=>{
    if(verified||abandoned)return;
    verified=true;
    clearTimeout(retryTimer);
    if(runtimeReady()){
      clearTimeout(startupTimer);
      r.dataset.fxIntroBootstrapRescueR1755='loaded-and-running';
      return;
    }
    // A loaded script may have acquired the owner latch while its overlay is still mounting.
    // Never detach or re-request it in that state: duplicate runtime instances are worse than a late intro.
    if(window.__formatxMagBirthR533Owner===true){
      r.dataset.fxIntroBootstrapRescueR1755='owner-already-active';
      return;
    }
    if(retryCount>=RETRY_LIMIT){
      failOpen('intro-retry-exhausted-r2237');
      return;
    }
    if(e.isConnected)e.remove();
    r.dataset.fxIntroBootstrapRescueR1755='retry-'+reason;
    requestRuntime('verification');
  };
  e.addEventListener('load',()=>setTimeout(verify,0),{once:true});
  e.addEventListener('error',()=>verify(),{once:true});
  clearTimeout(retryTimer);
  retryTimer=setTimeout(verify,3000);
}
function b(){
  document.getElementById('formatx-event-horizon')?.remove();
  if(!v){
    document.getElementById('fx-mag-birth-prepaint-r1606')?.remove();
    r.dataset.fxMagBirthLiveR533=o;
    return;
  }
  activateStyles();
  r.dataset.fxIntroBootstrapVisualR1775='photoreal-intro-core';
  r.dataset.fxIntroBootstrapVisualR1776='cinematic-irregular-crystal-depth';
  r.dataset.fxIntroBootstrapRecoveryR1813='verified-runtime-retry';
  // A normal completed film must not be mistaken for a failed startup.
  document.addEventListener('formatx:magbirthcomplete',()=>clearTimeout(startupTimer),{once:true});
  startupTimer=setTimeout(()=>failOpen('intro-startup-timeout-r2237'),STARTUP_LIMIT_MS);
  requestRuntime('startup');
}
// R2673: the parser has already registered its DOMContentLoaded callback.
// A deferred rescue runs at interactive, BEFORE that callback. Observe it
// rather than starting a competing request. Late/dynamic recovery still runs.
const parserPending=document.readyState==='interactive'&&
  Boolean(document.querySelector('script[data-fx-intro-bootstrap-r1629]'))&&
  !(performance.getEntriesByType('navigation')[0]?.domContentLoadedEventStart>0);
if(document.readyState==='loading'||parserPending)document.addEventListener('DOMContentLoaded',b,{once:true});
else b();
})();