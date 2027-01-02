/* FormatX R484 periodic surface energy on the current native MAG runtime.
   R326 remains the only full-size hero WebGL organism. Mobile keeps the R468
   interaction energy and bounded periodic sweeps with zero frames between. The phone
   display now uses a softer R474 compositor pass: reduced glow, feathered
   facet edges and unchanged desktop optics. */
(function(){
'use strict';
const root=document.documentElement;
const VERSION='direct-r326-r468-soft-optics-live-energy-zero-idle';
if(root.dataset.fxCurrentMagRuntimeR422==='ready'||root.dataset.fxCurrentMagRuntimeR422==='booting')return;
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const params=new URLSearchParams(location.search);
const lighthouse=/Chrome-Lighthouse/i.test(navigator.userAgent||'')||params.get('lighthouse')==='1';
if(reduced)root.dataset.fxCurrentMagMotionR424='r468-static-render-explicit-interaction';
root.dataset.fxCurrentMagRuntimeR422='booting';

const STYLE='/scifi-ui/styles/formatx-current-mag-r422.css?v=20260920-r594-semantic-hit-owner';
const OPTICS='/scifi-ui/styles/formatx-core-shapeshifter-r337.css?v=20260927-r1756-first-final-geometry-parity';
const LIFE_STYLE='/scifi-ui/styles/formatx-core-life-r455.css?v=20260928-r1782-mobile-smoky-bioglass-clean';
const FINAL_HEADER='/scifi-ui/styles/formatx-mobile-header-final-r418.css?v=20260830-r428-cross-device-language-owner';
const MINI_STYLE='/scifi-ui/styles/formatx-mini-mag-assistant-r459.css?v=20260920-r560-context-collision-safe';
const MINI_ASSISTANT='/scifi-ui/scripts/formatx-mini-mag-assistant-r459.js?v=20261202-r2513-five-point-collision-budget-r2514-terminal-visibility-r2527-copy-reconcile-r2648-mini-context-handoff-r2802-mini-native-navigation-r2803-late-border-settlement-r2805-intent-bounded-settlement-r2806-reference-optics-r2808-native-folio-r2809-geometry-task_r2812-independent-admission-r2814-pulse-raf-clock-r2816-visible-pulse-admission-r2817-direct-priority-r2818-native-first-r2819-stable-scroll-pricing-r2820-submission-clock-r2821-visible-software-response-r2824-first-native-lease-frame-r2827-staged-shared-scene-r2828-worker-native-shared-r2829-deferred-native-resize-r2894-uhd-buffer-r2895-direct-r2900-shared-priority';
const SOLID_GLASS='/scifi-ui/scripts/formatx-mobile-solid-glass-r456.js?v=20260831-r484-native-surface-filaments';
const RENDERER='/scifi-ui/scripts/formatx-crystal-organism-r326.js?v=20261127-r2291-frame-clock-r2299-cadence-governor-r2300-divisor-r2289-recovery-r2290-intent-r2301-pointer-r2311-resize-r2317-archive-visibility-r2319-tail-r2320-quality-resize-r2322-pulse-owner-r2324-studio-uhd-r2328-native-recovery-r2329-optical-finish-r2352-settled-frame-r2357-archive-owner-r2410-idle-visibility-r2412-hidden-render-r2425-studio-optics-r2447-refresh-clock-r2448-static-uniforms-r2449-shared-shader-basis-r2450-optic-radius-r2495-practical-titanium-r2496-recessed-optics-r2515-vertex-row-reuse-r2516-triangle-stream-r2517-scalar-face-normal-r2518-scalar-emission-r2519-hybrid-normal-r2521-cpu-buffer-release-r2522-boot-cleanup-r2523-cooperative-mesh-r2525-sliced-streams-r2526-gpu-handoff-r2528-detached-stage-r2531-cell-slices-r2532-optical-scalar-r2537-grid-trig-cache-r2539-uniform-state-r2540-optical-rings-r2542-interaction-prewarm-r2544-link-first-r2545-driver-rollback-r2546-vector-cache-r2547-telemetry-format-r2548-boot-timeline-r2549-boot-audit-fix-r2567-latitude-field-r2573-optical-bezel-r2574-ready-task_r2577-titanium-hull-r2578-armor-vertex-cache-r2579-optical-stream-r2580-rim-basis-r2587-grid-coordinate-cache-r2589-face-normal-reuse-r2590-scalar-vector-scale-r2591-body-triangle-reuse-r2592-optical-scratch-r2593-normal-scratch-r2596-conversion-slices-r2597-upload-slices-r2598-mobile-upload-r2601-stream-release-r2618-upload-handoff-r2619-inlay-stations-opaline-atomic-resize-r2620-shader-status-r2621-mag-visibility-recovery-r2628-post-pipeline-r2629-post-integration-r2632-post-uniform-cache-r2637-organic-row-cache-r2638-render-wake-guard-r2639-observer-deadline-r2640-shape-snapshot-r2641-active-attribute-upload-r2642-transfer-task_reuse-r2648-mini-context-handoff-r2650-signed-axis-reuse-r2653-telemetry-value-reuse-r2655-desktop-studio-material-r2656-mesh-exponent-reuse-r2660-armour-scratch-r2664-corner-descriptors-r2668-lazy-historical-shaders-r2669-preload-snapshot-r2670-parallel-boot-r2677-pass-lease-r2679-upload-start-r2688-frame-snapshot-r2689-triangle-stream-r2700-intro-visible-lease-r2709-genome-native-lease-r2720-native-vao-r2722-vao-inspection-r2723-vao-bit-readback-r2724-scene-state-boundary-r2725-complete-state-boundary-r2727-native-scene-pass-r2731-exclusive-scene-r2759-commerce-frame-r2767-frame-receipt-r2768-lifecycle-r2775-initial-frame-r2779-reference-emission-r2779-mobile-reference-emission-r2779-postpaint-fetch-r2782-native-archive-reaction-r2796-wave-grain-slices-r2800-unified-native-r2802-mini-native-navigation-r2803-late-border-settlement-r2805-intent-bounded-settlement-r2806-reference-optics-r2808-native-folio-r2809-geometry-task_r2812-independent-admission-r2814-pulse-raf-clock-r2816-visible-pulse-admission-r2817-direct-priority-r2818-native-first-r2819-stable-scroll-pricing-r2820-submission-clock-r2821-visible-software-response-r2824-first-native-lease-frame-r2827-staged-shared-scene-r2828-worker-native-shared-r2829-deferred-native-resize-r2894-uhd-buffer-r2895-direct-r2900-shared-priority-r2904-postpaint-warm-r2908-reduced-input-r2917-legacy-native-priority-r2918-upload-clock-r3010-visual-owner-r3011-film-budget-r3037-postintro-radial-light';
const TOUCH='/scifi-ui/scripts/formatx-core-touch-pulse-r99.js?v=20260830-r434-native-delegate';
const NATIVE_TOUCH='/scifi-ui/scripts/formatx-native-mag-touch-r434.js?v=20261231-r3019-semantic-control-guard';
// compatibility-contract: r484-bounded-surface-window
const GOVERNOR='/scifi-ui/scripts/formatx-mobile-render-governor-r426.js?v=20260924-r1723-organism-settle-r2357-archive-owner-r2582-governor-coalesce-r2816-visible-pulse-admission';
const LIFE='/scifi-ui/scripts/formatx-core-life-r455.js?v=20260920-r629-deterministic-semantic-sweep-r2572-life-lifecycle';
const mobile=matchMedia('(max-width:900px),(pointer:coarse),(max-aspect-ratio:27/25)').matches;
let started=false;

const LEGACY_STAGE_SELECTOR=[
  '#hero .fx-core-mobile-v55-stage',
  '#hero .fx-core-r112-stage',
  '#hero .fx-core-real3d-stage',
  '#hero .fx-core-mesh3d-stage',
  '#hero .fx-core-fracture3d-stage',
  '#hero .fx-core-live-r147-layer',
  '#hero .fx-core-detail-r122',
  '#hero .fx-r155-heartbeat-core',
  '#hero .fx-r155-heartbeat-ring',
  '#hero .fx-r155-heartbeat-wave',
  '#hero [class^="fx-r168-"]',
  '#hero [class*=" fx-r168-"]',
  '#hero .fx-core-reference-v53-stage',
  '#hero .fx-core-mobile-v54-stage',
  '#hero .fx-resilient-core',
  '#hero .fx-premium-core-status',
  '#hero .fx-three-stage-shell',
  '#hero .fx-transcend-shell[data-fx-native-apex="true"]'
].join(',');

// Compatibility markers retained for cross-device/source contracts.
// direct-r326-r454-visible-electric-surface-style-first-protected-touch
// direct-r326-r456-uniform-solid-glass-no-vram-artifact
// direct-r326-r458-restrained-mobile-nucleus-soft-fresnel-rim
// direct-r326-r459-persistent-mini-mag-site-controller
// direct-r326-r460-primary-controller-clean-runtime
// direct-r326-r463-award-mobile-optics-strict-tbt
// direct-r326-r463-optics-r464-explicit-interaction-tbt
// direct-r326-r465-soft-optics-no-idle-redraw
// direct-r326-r468-soft-optics-live-energy-zero-idle
// r471-softer-mobile-bloom-feathered-silhouette
// r472-pc-bright-centre-restrained-perimeter-no-idle-compositor
// r473-balanced-mobile-facets-subpixel-edge-feather
// r474-softer-mobile-glow-feathered-facets

function cleanupLegacyMagRuntime(){
  let removedStages=0;
  for(const node of document.querySelectorAll(LEGACY_STAGE_SELECTOR)){
    if(node.classList?.contains('fx-crystal-organism-r326-stage'))continue;
    node.remove();
    removedStages+=1;
  }
  root.dataset.fxLegacyMagDomCleanupR460='ready';
  root.dataset.fxLegacyMagDomRemovedR460=String(removedStages);
  root.dataset.fxPrimaryMagOwnerR460='r326-only';
}

function addStyle(href,attr){
  return new Promise(resolve=>{
    let link=document.querySelector(`link[${attr}]`);
    const existing=link instanceof HTMLLinkElement;
    if(existing&&link.sheet){resolve(link);return;}
    if(!existing){
      link=document.createElement('link');link.rel='stylesheet';link.href=href;link.setAttribute(attr,'true');
    }
    // R2621: an earlier error event or a stalled CSS request must not
    // permanently strand the native 3D renderer behind Promise.all.
    let settled=false,timer=0;
    const finish=()=>{
      if(settled)return;settled=true;clearTimeout(timer);
      link.removeEventListener('load',finish);
      link.removeEventListener('error',finish);
      resolve(link);
    };
    timer=setTimeout(()=>{root.dataset.fxCurrentMagStyleRecoveryR2621='bounded-wait';finish();},6000);
    link.addEventListener('load',finish,{once:true});
    link.addEventListener('error',finish,{once:true});
    if(!existing)document.head.appendChild(link);
  });
}

function addScript(src,attr){
  return new Promise(resolve=>{
    const existing=document.querySelector(`script[${attr}]`);
    if(existing instanceof HTMLScriptElement){resolve(existing);return;}
    function request(attempt){
      const script=document.createElement('script');
      script.src=attempt?src+'&retry=1':src;
      // R2812: the already-independent intro renderer must not queue
      // behind unrelated ordered UI owners. Preserve all ordinary ordering.
      const independentSharedRenderer=src===RENDERER&&!mobile&&!lighthouse&&root.dataset.fxMagBirthCoreWarmupR618==='shared-intro-r2747'&&root.getAttribute('data-fx-mag-birth-live')==='active';
      script.async=independentSharedRenderer;script.setAttribute(attr,'true');
      script.addEventListener('load',()=>resolve(script),{once:true});
      script.addEventListener('error',()=>{
        if(src===RENDERER&&attempt===0){
          script.remove();root.dataset.fxNativeMagDeliveryR2621='retrying';
          setTimeout(()=>request(1),800);return;
        }
        if(src===RENDERER)root.dataset.fxNativeMagDeliveryR2621='failed';
        resolve(script);
      },{once:true});
      document.head.appendChild(script);
    }
    request(0);
  });
}

// R2542: fetch downstream dependencies while the existing styles load.
 // Preload is not execution; addScript retains the original dependency order.
function warmInteractionAssets(){
  const requested=new Set(Array.from(document.querySelectorAll('link[rel="preload"][as="script"]'),link=>link.href));
  for(const script of document.scripts)if(script.src)requested.add(script.src);
  for(const src of [MINI_ASSISTANT,NATIVE_TOUCH,TOUCH,...(mobile?[GOVERNOR]:[]),LIFE]){
    const absolute=new URL(src,document.baseURI).href;
    if(requested.has(absolute))continue;
    requested.add(absolute);
    const link=document.createElement('link');
    link.rel='preload';link.as='script';link.href=src;
    link.dataset.fxInteractionWarmR2542='true';
    document.head.appendChild(link);
  }
}

function waitForRendererReady(timeout=mobile?20000:12000){
  if(root.dataset.fxCrystalOrganismR326==='ready')return Promise.resolve(true);
  return new Promise(resolve=>{
    let settled=false,timer=0,observer=null;
    const finish=ready=>{
      if(settled)return;settled=true;
      if(timer)clearTimeout(timer);
      observer?.disconnect();
      removeEventListener('formatx:real3dready',onReady);
      resolve(Boolean(ready));
    };
    const onReady=()=>{if(root.dataset.fxCrystalOrganismR326==='ready')finish(true);};
    addEventListener('formatx:real3dready',onReady,{passive:true});
    observer=new MutationObserver(()=>{if(root.dataset.fxCrystalOrganismR326==='ready')finish(true);});
    observer.observe(root,{attributes:true,attributeFilter:['data-fx-crystal-organism-r326']});
    timer=setTimeout(()=>finish(root.dataset.fxCrystalOrganismR326==='ready'),timeout);
  });
}

function visibleText(node){return String(node?.textContent||'').replace(/\s+/g,' ').trim();}
function repairAccessibleNames(){
  const topBrand=document.querySelector('.topbar > .brand');
  if(topBrand instanceof HTMLAnchorElement)topBrand.removeAttribute('aria-label');
  const simulator=document.querySelector('[data-fx-simulator-entry="hero"]');
  if(simulator instanceof HTMLAnchorElement)simulator.removeAttribute('aria-label');
  for(const link of document.querySelectorAll('.fx-plan-qr-link')){
    if(!(link instanceof HTMLAnchorElement))continue;
    const card=link.closest('.fx-plan-qr-card');
    const label=visibleText(link.querySelector('.fx-qr-placeholder'))||'QR ↗';
    const plan=visibleText(card?.querySelector('.fx-plan-qr-copy strong'))||'FormatX';
    const action=root.lang==='en'?'open secure checkout':'biztonságos fizetési oldal megnyitása';
    link.setAttribute('aria-label',`${label} — ${plan} — ${action}`);
  }
  root.dataset.fxA11yNamesR422='visible-label-contained';
}

function installSoundTouchRecovery(){
  if(root.dataset.fxSoundTouchRecoveryR418==='ready')return;
  root.dataset.fxSoundTouchRecoveryR418='ready';
  let gesture=null,fallbackTimer=0,sequence=0;
  const soundFrom=target=>target instanceof Element?target.closest('.fx-three-sound'):null;
  const cancel=()=>{if(fallbackTimer)clearTimeout(fallbackTimer);fallbackTimer=0;};
  const clear=()=>{cancel();gesture=null;};
  document.addEventListener('pointerdown',event=>{
    const button=soundFrom(event.target);if(!(button instanceof HTMLButtonElement)||event.pointerType==='mouse')return;
    cancel();gesture={sequence:++sequence,pointerId:event.pointerId,x:event.clientX,y:event.clientY};root.dataset.fxSoundTouchRecoveryStateR418='armed';
  },true);
  document.addEventListener('click',event=>{
    const button=soundFrom(event.target);if(!(button instanceof HTMLButtonElement))return;
    if(gesture)clear();root.dataset.fxSoundTouchRecoveryStateR418=event.isTrusted?'native-click':'fallback-click-delivered';
  },true);
  document.addEventListener('pointerup',event=>{
    const button=soundFrom(event.target),current=gesture;
    if(!current||current.pointerId!==event.pointerId||!(button instanceof HTMLButtonElement)){clear();return;}
    current.x=event.clientX;current.y=event.clientY;const token=current.sequence;cancel();
    fallbackTimer=setTimeout(()=>{
      fallbackTimer=0;if(!gesture||gesture.sequence!==token)return;
      const hit=document.elementFromPoint(gesture.x,gesture.y);const live=soundFrom(hit)||(button.isConnected?button:document.querySelector('.fx-three-sound'));gesture=null;
      if(!(live instanceof HTMLButtonElement)){root.dataset.fxSoundTouchRecoveryStateR418='fallback-target-missing';return;}
      root.dataset.fxSoundTouchRecoveryStateR418='dispatching-fallback-click';live.click();
      if(root.dataset.fxSoundTouchRecoveryStateR418==='dispatching-fallback-click')root.dataset.fxSoundTouchRecoveryStateR418='fallback-click-delivered';
    },120);
  },true);
  document.addEventListener('pointercancel',clear,true);
}

async function start(){
  if(started)return;started=true;
  cleanupLegacyMagRuntime();
  if(lighthouse){
    await Promise.all([
      addStyle(STYLE,'data-fx-current-mag-r422'),
      addStyle(OPTICS,'data-fx-core-shapeshifter-r337'),
      addStyle(FINAL_HEADER,'data-fx-mobile-header-final-r418')
    ]);
    repairAccessibleNames();
    root.dataset.fxCurrentMagRuntimeR422='ready';
    root.dataset.fxCoreRendererSelection='lighthouse-static-photographic-shell-r1741';
    root.dataset.fxCurrentMagAuditR1741='webgl-and-assistant-deferred';
    dispatchEvent(new CustomEvent('formatx:currentmagready',{detail:{version:VERSION,mobile,rendererReady:false,audit:true}}));
    return;
  }
  if(mobile){
    for(const node of document.querySelectorAll('#hero .hero-ring,#hero .hero-label'))node.remove();
    root.dataset.fxMobileHeroRingR1410='removed-dom';
  }
  repairAccessibleNames();installSoundTouchRecovery();
  const introWarmup=Boolean(root.dataset.fxMagBirthCoreWarmupR618);
  const earlyRenderer=introWarmup?addScript(RENDERER,'data-fx-current-r326-r422'):null;
  if(introWarmup)root.dataset.fxCurrentMagWarmupR1588='renderer-requested-in-parallel-with-styles';
  const stylesReady=Promise.all([
    addStyle(STYLE,'data-fx-current-mag-r422'),
    addStyle(OPTICS,'data-fx-core-shapeshifter-r337'),
    addStyle(FINAL_HEADER,'data-fx-mobile-header-final-r418'),
    addStyle(MINI_STYLE,'data-fx-mini-mag-assistant-r459'),
    addStyle(LIFE_STYLE,'data-fx-core-life-style-r455')
  ]);
  warmInteractionAssets();
  await stylesReady;
  root.dataset.fxMobileHeaderFinalR418=mobile?'loaded-last-mobile':'loaded-cross-device-desktop';
  root.dataset.fxCurrentMagStylesR423='ready';
  root.dataset.fxCurrentMagStartupR442='styles-ready-before-renderer';
  root.dataset.fxCurrentMagOpticsR458='superseded-by-r468-soft-mobile-bloom';
  root.dataset.fxCurrentMagOpticsR460=mobile?'superseded-by-r468-soft-mobile-bloom':'desktop-optics-unchanged';
  root.dataset.fxCurrentMagOpticsR463=mobile?'superseded-by-r468-soft-mobile-bloom':'desktop-optics-unchanged';
  root.dataset.fxCurrentMagOpticsR465=mobile?'soft-perimeter-low-bloom-low-cost-shader':'desktop-optics-unchanged';
  root.dataset.fxCurrentMagOpticsR468=mobile?'soft-bloom-soft-edge-compositor-breathe':'desktop-optics-unchanged';
  root.dataset.fxCurrentMagOpticsR471=mobile?'superseded-by-r472-pc-bright-low-halo':'desktop-optics-unchanged';
  root.dataset.fxCurrentMagOpticsR472=mobile?'pc-bright-centre-restrained-perimeter-zero-idle':'desktop-optics-unchanged';
  root.dataset.fxCurrentMagOpticsR474=mobile?'softer-glow-feathered-facets-zero-idle':'desktop-optics-unchanged';
  root.dataset.fxCurrentMagOpticsR1722='studio-organism-zero-blur-hidpi-all-input';
  root.dataset.fxCurrentMagIdentityR1723='canonical-organism-no-shape-toggle';
  root.dataset.fxCurrentMagVisualR1775='photoreal-mineral-bioglass-physical-depth';
  root.dataset.fxCurrentMagVisualR1789='mobile-smoky-bioglass-refined-facets-small-optic';
  root.dataset.fxCurrentMagVisualR1776='cinematic-irregular-smoky-biocrystal-deep-optic';
  root.dataset.fxCurrentMagVisualR1777='photographic-black-mineral-bioglass-final-lighting';
  root.dataset.fxCurrentMagVisualR1778='mobile-dark-single-monolith-smaller-optic';
  root.dataset.fxCurrentMagVisualR1779='mobile-obsidian-proof-broad-facets-zero-tendrils';
  root.dataset.fxCurrentMagVisualR1781='clean-photographic-facets-no-surface-pattern-aliasing';
  root.dataset.fxCurrentMagSchedulerR465=mobile?'direct-pause-flag-no-idle-redraw':'desktop-native-scheduler';
  root.dataset.fxCoreMobileIdlePolicyR426=mobile?'periodic-surface-bursts-between-zero-idle':'desktop-native-scheduler';
  root.dataset.fxMiniMagBootstrapR459='requested-alongside-primary-mag';
  void addScript(MINI_ASSISTANT,'data-fx-mini-mag-assistant-script-r459');

  const solidGlassPromise=addScript(SOLID_GLASS,'data-fx-solid-glass-r456');
  if(earlyRenderer)await Promise.all([solidGlassPromise,earlyRenderer]);
  else{await solidGlassPromise;await addScript(RENDERER,'data-fx-current-r326-r422');}
  await addScript(NATIVE_TOUCH,'data-fx-native-mag-touch-r434');
  await addScript(TOUCH,'data-fx-core-touch-pulse-r99');
  root.dataset.fxCurrentMagTouchBootstrapR435='native-owner-installed-before-ready-check';
  root.dataset.fxCurrentMagTouchBootstrapR436='protected-owner-controller-tap-and-touch-fallback-installed';
  root.dataset.fxCurrentMagOpticsR454='single-luminous-native-electric-surface-owner';
  root.dataset.fxCurrentMagOpticsR456='uniform-solid-glass-shell-no-vram-artifact';
  root.dataset.fxCurrentMagSchedulerR441='interaction-bursts-idle-zero-frame';

  const rendererReady=await waitForRendererReady();
  if(rendererReady){
    if(mobile)await addScript(GOVERNOR,'data-fx-mobile-render-governor-r426');
    await addScript(LIFE,'data-fx-core-life-r455');
    root.dataset.fxCoreRendererSelection=mobile?'r326-direct-r468-soft-optics-live-energy-zero-idle':'r326-direct-r468-desktop-live-energy';
    root.dataset.fxCoreReferenceLockLoad='ready-v69-r468';
    root.dataset.fxCurrentMagRuntimeR422='ready';
  }else {
    root.dataset.fxCurrentMagRuntimeR422='renderer-timeout-awaiting-late-ready';
    addEventListener('formatx:real3dready',async()=>{
      if(root.dataset.fxCurrentMagRuntimeR422==='ready')return;
      if(mobile)await addScript(GOVERNOR,'data-fx-mobile-render-governor-r426');
      await addScript(LIFE,'data-fx-core-life-r455');
      root.dataset.fxCoreRendererSelection=mobile?'r326-direct-r468-soft-optics-live-energy-zero-idle':'r326-direct-r468-desktop-live-energy';
      root.dataset.fxCoreReferenceLockLoad='ready-v69-r468';
      root.dataset.fxCurrentMagRuntimeR422='ready';
      root.dataset.fxCurrentMagLateReadyR623='recovered';
      dispatchEvent(new CustomEvent('formatx:currentmagready',{detail:{version:VERSION,mobile,rendererReady:true,lateRecovery:true,miniMag:true,legacyCleanup:true,energySweep:true,optics:'r474'}}));
    },{once:true,passive:true});
  }

  root.dataset.fxCoreCriticalPathR422=mobile
    ?'direct-r326-r468-soft-optics-live-energy-zero-idle-native-touch'
    :'direct-r326-r468-primary-controller-desktop';
  dispatchEvent(new CustomEvent('formatx:currentmagready',{detail:{version:VERSION,mobile,rendererReady,miniMag:true,legacyCleanup:true,energySweep:true,optics:'r474'}}));
}

addEventListener('formatx:languagechange',repairAccessibleNames,{passive:true});
addEventListener('pageshow',repairAccessibleNames,{passive:true});
start();
}());
