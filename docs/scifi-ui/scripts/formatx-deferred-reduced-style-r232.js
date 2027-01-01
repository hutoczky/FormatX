/* FormatX r455/R531 — CSP-safe mobile geometry seed + interaction-gated reduced-motion stylesheet. */
(function(){
'use strict';
const root=document.documentElement;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const stub=document.querySelector('link[data-fx-critical-reduced-r228]');
const FULL_URL='./styles/formatx-critical-reduced-full-r298.css?v=20260822-r299-reduced-only';
const MOBILE_FIRST_PAINT_URL='/scifi-ui/styles/formatx-mobile-first-paint-r358.css?v=20261127-r2294-mobile-title-first-paint-r2313-category-r2353-readable-first-frame-5df44294f4de-r3020-981efdaa35f6';

function seedMobileGeometry(){
  let firstPaint=document.querySelector('link[data-fx-mobile-first-paint-r358]');
  if(!(firstPaint instanceof HTMLLinkElement)){
    firstPaint=document.createElement('link');
    firstPaint.rel='stylesheet';
    // R2347: reuse the parser's exact preloaded asset, including its cache key.
    const preload=document.querySelector('link[rel="preload"][as="style"][href*="formatx-mobile-first-paint-r358.css"]');
    firstPaint.href=preload?.href||MOBILE_FIRST_PAINT_URL;
    firstPaint.media='all';
    firstPaint.fetchPriority='high';
    firstPaint.dataset.fxMobileFirstPaintR358='true';
    firstPaint.addEventListener('load',()=>{
      root.dataset.fxMobileFirstPaintR358='ready';
      root.dataset.fxMobileGeometrySeedR453='ready-external-css-csp-safe';
    },{once:true});
    firstPaint.addEventListener('error',()=>{
      root.dataset.fxMobileFirstPaintR358='load-failed';
      root.dataset.fxMobileGeometrySeedR453='external-css-load-failed';
    },{once:true});
    const critical=document.querySelector('link[data-fx-critical-core-r227]');
    if(critical?.parentNode)critical.parentNode.insertBefore(firstPaint,critical.nextSibling);
    else (document.head||document.documentElement).appendChild(firstPaint);
    root.dataset.fxMobileFirstPaintR358='loading';
  }else{
    root.dataset.fxMobileFirstPaintR358=firstPaint.sheet?'ready':'loading';
    root.dataset.fxMobileGeometrySeedR453=firstPaint.sheet?'ready-external-css-csp-safe':'loading-external-css';
    if(!firstPaint.sheet){
      firstPaint.addEventListener('load',()=>{
        root.dataset.fxMobileFirstPaintR358='ready';
        root.dataset.fxMobileGeometrySeedR453='ready-external-css-csp-safe';
      },{once:true});
      firstPaint.addEventListener('error',()=>{
        root.dataset.fxMobileFirstPaintR358='load-failed';
        root.dataset.fxMobileGeometrySeedR453='external-css-load-failed';
      },{once:true});
    }
  }
}

if(!reduced.matches){
  const mobileDirect=matchMedia('(max-width: 900px), (pointer: coarse), (max-aspect-ratio: 27/25)').matches;
  if(mobileDirect){
    seedMobileGeometry();

    /* R531: this bootstrap owns mobile geometry only. The Event Horizon runtime
       is the sole owner of the short preloader overlay lifecycle, so this early
       path must not hide or release #formatx-event-horizon. */
    root.classList.remove('fx-intro-pending','fx-intro-running','fx-intro-reveal','fx-intro-managed');
    root.classList.add('fx-intro-complete');
    root.dataset.fxIntro='mobile-direct-early-r455';
    root.dataset.fxIntroStrategy='mobile-direct-zero-shift-csp-safe-r455';
  }
  root.dataset.fxReducedStyleR233='not-required-no-full-fetch-r455';
  return;
}

let active=false;
function activate(){
  if(active)return;
  active=true;
  let full=document.querySelector('link[data-fx-critical-reduced-full-r299]');
  if(!(full instanceof HTMLLinkElement)){
    full=document.createElement('link');
    full.rel='stylesheet';
    full.href=FULL_URL;
    full.media='all';
    full.dataset.fxCriticalReducedFullR299='true';
    full.addEventListener('load',()=>{
      root.dataset.fxReducedStyleR233='activated-on-user-intent-r299';
      if(stub instanceof HTMLLinkElement)stub.media='not all';
    },{once:true});
    full.addEventListener('error',()=>{root.dataset.fxReducedStyleR233='full-style-load-failed';},{once:true});
    document.head.appendChild(full);
  }else{
    if(full.sheet){
      root.dataset.fxReducedStyleR233='activated-on-user-intent-r299';
      if(stub instanceof HTMLLinkElement)stub.media='not all';
    }
  }
  for(const [type,opts] of listeners)removeEventListener(type,onReducedIntent,opts);
}

// A dispatched WheelEvent and a scrollTo/restore notification do not
// authorize an expensive reduced stylesheet swap. A real user gesture or
// an actual document deep link does. Keep the existing first-paint style
// while the full reduced stylesheet is fetched and attached.
function onReducedIntent(event){if(event.isTrusted)activate();}
const passive={passive:true};
const listeners=[['wheel',passive],['touchstart',passive],['touchmove',passive],['pointerdown',passive],['keydown',false]];
for(const [type,opts] of listeners)addEventListener(type,onReducedIntent,opts);
if(location.hash&&location.hash!=='#top'&&location.hash!=='#hero')activate();
else root.dataset.fxReducedStyleR233='armed-no-full-fetch-r299';
}());

/* deploy-ready-r455-csp-safe-mobile-geometry-r531-overlay-owner */
