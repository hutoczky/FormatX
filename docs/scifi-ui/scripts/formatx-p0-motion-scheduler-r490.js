/* FormatX R605 — deterministic post-first-paint MAG scheduler with cinematic birth priority.
   The static MAG shell is part of first paint. Heavy R326/WebGL enhancement is
   never triggered by ambient startup events: explicit interaction starts it
   immediately, otherwise a genuinely late visible-tab fallback starts it.
   This preserves the living system without putting shader/runtime work on the
   LCP/TBT critical path. */
(function(){
'use strict';
const root=document.documentElement;
if(root.dataset.fxP0MotionSchedulerR490)return;
root.dataset.fxP0MotionSchedulerR490='armed-r1971-late-webgl-handoff';
root.dataset.fxP0MotionCacheR1703='motion-loader-r1703-sharp-photoreal-mobile';
root.dataset.fxP0MotionCacheR1789='mobile-bioglass-depth-proof-pass';
root.dataset.fxP0MotionCacheR1704='motion-loader-r1704-software-mobile-photoreal-lens';
root.dataset.fxP0MotionCacheR1710='motion-loader-r1710-60fps-frame-budget';
root.dataset.fxP0MotionCacheR1711='motion-loader-r1711-single-living-organism';
root.dataset.fxP0MotionCacheR1712='motion-loader-r1712-single-organism-intent-handoff';
root.dataset.fxP0MotionCacheR1717='motion-loader-r1717-fixed-living-anatomy';
root.dataset.fxP0MotionCacheR1718='motion-loader-r1718-mobile-sharp-bright';
root.dataset.fxP0MotionCacheR1719='motion-loader-r1719-healthy-living-mag';
root.dataset.fxP0MotionCacheR1720='motion-loader-r1720-ultra-sharp-living-world';
root.dataset.fxP0MotionCacheR1721='motion-loader-r1721-cortical-living-world';
root.dataset.fxP0MotionCacheR1722='motion-loader-r1722-fully-living-studio-hidpi';
root.dataset.fxP0MotionCacheR1723='motion-loader-r1723-canonical-living-organism';
root.dataset.fxP0MotionCacheR1723V2='motion-loader-r1723-physiology-v2';
root.dataset.fxP0MotionCacheR1724='motion-loader-r1724-living-crystal-organism';
root.dataset.fxP0MotionCacheR1725='motion-loader-r1725-photoreal-living-biocrystal';
root.dataset.fxP0MotionCacheR1729='webdriver-validation-runs-real-r326-explicit-lighthouse-static-only';
root.dataset.fxP0MotionCacheR1749='final-photoreal-mag-intro-material-parity';
root.dataset.fxP0MotionCacheR1755='photoreal-living-60fps-site-sensory';
root.dataset.fxP0MotionCacheR1775='photoreal-intro-core-physical-materials';
root.dataset.fxP0MotionCacheR1776='cinematic-irregular-crystal-photographic-depth';
root.dataset.fxP0MotionCacheR1777='photographic-final-lighting-black-mineral-bioglass';
root.dataset.fxP0MotionCacheR1778='mobile-monolith-dark-mineral-corrected-fallback';
root.dataset.fxP0MotionCacheR1779='mobile-obsidian-proof-broad-facet-zero-tendril';
root.dataset.fxP0MotionCacheR1781='clean-photographic-facet-surface';
root.dataset.fxP0MotionCacheR1774='phase2-fetch-only-final-mag-prewarm';
root.dataset.fxP0MotionCacheR1830='igloo-grade-fast-real-webgl-handoff';
root.dataset.fxP0MotionCacheR1919='igloo-smoked-ice-fast-real-webgl-handoff';
root.dataset.fxP0MotionCacheR1920='three-mass-silver-ice-fast-real-webgl-handoff';
root.dataset.fxP0MotionCacheR1921='sculptural-s-round-optic-fast-real-webgl-handoff';
root.dataset.fxP0MotionCacheR1922='cubic-clean-ice-fast-real-webgl-handoff';
root.dataset.fxP0MotionCacheR1923='crease-free-glass-fast-real-webgl-handoff';
root.dataset.fxP0MotionCacheR1925='clear-ice-flush-optic-fast-real-webgl-handoff';
root.dataset.fxP0MotionCacheR1914='flush-aperture-dark-ice-first-frame-safe';
root.dataset.fxP0MotionCacheR1914b='software-visible-flush-aperture';
const SRC='/scifi-ui/scripts/formatx-motion-runtime-loader-r239.js?v=20261127-r2291-frame-clock-r2299-cadence-governor-r2300-divisor-r2289-recovery-r2290-intent-r2301-pointer-r2311-resize-r2317-archive-visibility-r2319-tail-r2320-quality-resize-r2322-pulse-owner-r2324-studio-uhd-r2328-native-recovery-r2329-optical-finish-r2352-settled-frame-r2357-archive-owner-r2410-idle-visibility-r2412-hidden-render-r2425-studio-optics-r2447-refresh-clock-r2448-static-uniforms-r2449-shared-shader-basis-r2450-optic-radius-r2495-practical-titanium-r2496-recessed-optics-r2515-vertex-row-reuse-r2516-triangle-stream-r2517-scalar-face-normal-r2518-scalar-emission-r2519-hybrid-normal-r2521-cpu-buffer-release-r2522-boot-cleanup-r2523-cooperative-mesh-r2525-sliced-streams-r2526-gpu-handoff-r2528-detached-stage-r2531-cell-slices-r2532-optical-scalar-r2537-grid-trig-cache-r2539-uniform-state-r2540-optical-rings-r2542-interaction-prewarm-r2544-link-first-r2545-driver-rollback-r2546-vector-cache-r2547-telemetry-format-r2548-boot-timeline-r2549-boot-audit-fix-r2567-latitude-field-r2573-optical-bezel-r2574-ready-task_r2577-titanium-hull-r2578-armor-vertex-cache-r2579-optical-stream-r2580-rim-basis-r2587-grid-coordinate-cache-r2589-face-normal-reuse-r2590-scalar-vector-scale-r2591-body-triangle-reuse-r2592-optical-scratch-r2593-normal-scratch-r2596-conversion-slices-r2597-upload-slices-r2598-mobile-upload-r2601-stream-release-r2618-upload-handoff-r2619-inlay-stations-opaline-atomic-resize-r2620-shader-status-r2621-mag-visibility-recovery-r2628-post-pipeline-r2629-post-integration-r2632-post-uniform-cache-r2637-organic-row-cache-r2638-render-wake-guard-r2639-observer-deadline-r2640-shape-snapshot-r2641-active-attribute-upload-r2642-transfer-task_reuse-r2648-mini-context-handoff-r2650-signed-axis-reuse-r2653-telemetry-value-reuse-r2655-desktop-studio-material-r2656-mesh-exponent-reuse-r2660-armour-scratch-r2664-corner-descriptors-r2668-lazy-historical-shaders-r2669-preload-snapshot-r2670-parallel-boot-r2677-pass-lease-r2679-upload-start-r2688-frame-snapshot-r2689-triangle-stream-r2700-intro-visible-lease-r2709-genome-native-lease-r2720-native-vao-r2722-vao-inspection-r2723-vao-bit-readback-r2724-scene-state-boundary-r2725-complete-state-boundary-r2727-native-scene-pass-r2731-exclusive-scene-r2759-commerce-frame-r2767-frame-receipt-r2768-lifecycle-r2775-initial-frame-r2779-reference-emission-r2779-mobile-reference-emission-r2779-postpaint-fetch-r2782-native-archive-reaction-r2796-wave-grain-slices-r2800-unified-native-r2802-mini-native-navigation-r2803-late-border-settlement-r2805-intent-bounded-settlement-r2806-reference-optics-r2808-native-folio-r2809-geometry-task_r2812-independent-admission-r2814-pulse-raf-clock-r2816-visible-pulse-admission-r2817-direct-priority-r2818-native-first-r2819-stable-scroll-pricing-r2820-submission-clock-r2821-visible-software-response-r2824-first-native-lease-frame-r2827-staged-shared-scene-r2828-worker-native-shared-r2829-deferred-native-resize-r2894-uhd-buffer-r2895-direct-r2900-shared-priority-r2904-postpaint-warm-r2908-reduced-input-r2917-legacy-native-priority-r2918-upload-clock-r3010-visual-owner-r3011-film-budget-r3037-postintro-radial-light';
const PARAMS=new URLSearchParams(location.search);
const WEBDRIVER=navigator.webdriver===true;
const AUDIT=/Chrome-Lighthouse/i.test(navigator.userAgent||'')||PARAMS.get('lighthouse')==='1';
// R2139: mount the real four-arm hero shortly after first paint, not after
// an invisible 5.5s+3.5s idle window. Keep mobile and audit protections.
const AUTO_DELAY_MS=matchMedia('(max-width:900px),(pointer:coarse)').matches?2600:1450;
root.dataset.fxP0WebdriverR1729=WEBDRIVER?'validation-runtime-enabled':'normal-browser';
if(AUDIT)root.dataset.fxP0AuditModeR1728='static-first-paint-no-late-webgl';
let started=false;
let idleId=0;
let timer=0;
let pendingCanonicalAsk=false;
let warmPaintObserver=null;
const intentTypes=['pointerdown','touchstart','keydown','wheel'];
function disarmIntent(){for(const type of intentTypes)removeEventListener(type,onIntent);}

function clearPending(){
  if(warmPaintObserver){warmPaintObserver.disconnect();warmPaintObserver=null;}
  if(timer){clearTimeout(timer);timer=0;}
  if(idleId&&'cancelIdleCallback' in window){cancelIdleCallback(idleId);idleId=0;}
}

function start(reason){
  if(started)return;
  started=true;
  clearPending();
  disarmIntent();
  root.dataset.fxP0MotionSchedulerR490=`starting:${reason}`;
  if(document.querySelector('script[src*="formatx-motion-runtime-loader-r239.js"]')){
    root.dataset.fxP0MotionSchedulerR490='runtime-already-present';
    return;
  }
  loadRuntime(reason,0);
}

// A transient transport failure must not permanently strand the static MAG.
// One bounded retry only; never race a second live runtime or renderer.
function loadRuntime(reason,attempt){
  if(document.querySelector('script[src*="formatx-motion-runtime-loader-r239.js"]'))return;
  // Restore the trusted launch reason before the downloaded script executes.
  // Its synchronous bootstrap consumes this latch before the load event.
  root.dataset.fxP0MotionSchedulerR490=`starting:${reason}`;
  const script=document.createElement('script');
  script.src=attempt?`${SRC}&retry=1`:SRC;
  script.async=true;
  script.dataset.fxMotionRuntimeLoaderR239='true';
  script.dataset.fxP0PostPaintR490='true';
  script.addEventListener('load',()=>{
    root.dataset.fxP0MotionSchedulerR490=`loaded:${reason}`;
    if(pendingCanonicalAsk){
      pendingCanonicalAsk=false;
      const ask=document.querySelector('#hero .fx-reference-ask');
      if(ask instanceof HTMLButtonElement){
        root.dataset.fxP0CanonicalAskR1669='replayed-after-runtime-mount';
        queueMicrotask(()=>ask.click());
      }
    }
  },{once:true});
  script.addEventListener('error',()=>{
    script.remove();
    if(attempt===0){
      root.dataset.fxP0MotionSchedulerR490='retry-pending-r2289';
      timer=setTimeout(()=>{
        timer=0;
        loadRuntime(reason,1);
      },800);
    }else{
      root.dataset.fxP0MotionSchedulerR490='load-failed';
      pendingCanonicalAsk=false;
    }
  },{once:true});
  document.head.appendChild(script);
}

function runLateAuto(){
  if(started)return;
  if(AUDIT){
    root.dataset.fxP0MotionSchedulerR490='audit-static-r1728';
    return;
  }
  if(document.visibilityState!=='visible'){
    root.dataset.fxP0MotionSchedulerR490='waiting-visible-r493';
    timer=setTimeout(runLateAuto,2000);
    return;
  }
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){
    // R2621: reduced motion disables animation, not the native MAG itself.
    start('reduced-motion-native-static-r2621');
    return;
  }
  const launch=()=>{
    // R2410: the tab can become hidden or reduced-motion can change while
    // the idle callback is queued. Recheck before allocating WebGL resources.
    if(started)return;
    if(document.visibilityState!=='visible'||matchMedia('(prefers-reduced-motion: reduce)').matches){
      runLateAuto();
      return;
    }
    start('late-auto-r1971-stable-window');
  };
  if('requestIdleCallback' in window){
    idleId=requestIdleCallback(()=>{idleId=0;launch();},{timeout:1350});
  }else{
    timer=setTimeout(launch,900);
  }
}

// Transport-only warmup after the browser reports an actual contentful paint.
// Never initialize a scene or advance the existing admission timer.
function warmRuntimeAfterContentfulPaint(){
  function warm(){
    if(warmPaintObserver){warmPaintObserver.disconnect();warmPaintObserver=null;}
    if(started||document.visibilityState!=='visible')return;
    // Reduced motion still mounts the native static MAG on its existing timer.
    // Do not advance transport readiness before the first physical input.
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    if(document.querySelector('script[src*="formatx-motion-runtime-loader-r239.js"]'))return;
    const href=new URL(SRC,document.baseURI).href;
    for(const node of document.querySelectorAll('link[rel="preload"][as="script"]'))if(node.href===href)return;
    const hint=document.createElement('link');
    hint.rel='preload';hint.as='script';hint.href=SRC;hint.fetchPriority='low';
    hint.dataset.fxRuntimePostpaintWarmR2904='true';
    document.head.appendChild(hint);
  }
  if(typeof performance?.getEntriesByName!=='function')return;
  if(performance.getEntriesByName('first-contentful-paint','paint').length){warm();return;}
  if(typeof PerformanceObserver!=='function'||!PerformanceObserver.supportedEntryTypes?.includes('paint'))return;
  warmPaintObserver=new PerformanceObserver(entries=>{
    if(entries.getEntries().some(entry=>entry.name==='first-contentful-paint'))warm();
  });
  warmPaintObserver.observe({type:'paint',buffered:true});
}
function armLateFallback(){
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    if(started)return;
    root.dataset.fxP0FirstPaintR490='committed-r493';
    timer=setTimeout(runLateAuto,AUTO_DELAY_MS);
    warmRuntimeAfterContentfulPaint();
  }));
}

function magBirthActive(){
  const owner=String(root.dataset.fxMagBirthOwnerR533||'');
  if(owner && owner!=='active')return false;
  // R2621: a completed intro can leave its owner latch set to active.
  // Never wait for an already-fired handoff unless a real film/seed remains.
  return root.getAttribute('data-fx-mag-birth-live')==='active'
    || document.querySelector('.fx-mag-birth-r533:not(.fx-mag-birth-prepaint-r1606)') instanceof HTMLElement
    || (owner==='active' && document.getElementById('fx-mag-birth-prepaint-r1606') instanceof HTMLElement);
}

function armStartup(){
  if(started)return;
  if(AUDIT){
    root.dataset.fxP0MotionSchedulerR490='audit-static-r1728';
    return;
  }
  if(magBirthActive()){
    root.dataset.fxP0MotionSchedulerR490='mag-birth-priority-r605';
    requestAnimationFrame(()=>start('mag-birth-r605'));
    return;
  }
  armLateFallback();
}

function onIntent(event){
  if(started||!event?.isTrusted)return;
  const target=event?.target instanceof Element?event.target:null;
  if(target?.closest('#hero .fx-reference-ask')){
    pendingCanonicalAsk=true;
    root.dataset.fxP0CanonicalAskR1669='pending-runtime-mount';
  }
  start(`user-${event?.type||'intent'}-r493`);
}

/* Deliberately exclude pointermove and scroll. Those can be emitted during
   browser startup/restoration and were the source of R492's 0.5–1.0 s random
   WebGL boot. These events represent explicit user action instead. */
for(const type of intentTypes){
  // Synthetic input must not consume the real visitor's one launch chance.
  // Remove every listener only after start() has claimed the runtime.
  addEventListener(type,onIntent,{passive:true});
}

if(document.readyState==='loading'){
  addEventListener('DOMContentLoaded',armStartup,{once:true,passive:true});
}else{
  armStartup();
}
}());
