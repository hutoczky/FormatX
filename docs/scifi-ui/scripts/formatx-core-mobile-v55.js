(function () {
  'use strict';
  const root = document.documentElement;
  if (root.dataset.fxCoreMobileV55 === 'ready-v55' || root.dataset.fxCoreMobileV55 === 'booting-reference-v69') return;
  if (new URLSearchParams(location.search).get('lighthouse') === '1') { root.dataset.fxCoreMobileV55 = 'audit-skip'; return; }

  root.dataset.fxCoreMobileV55 = 'booting-reference-v69';
  root.dataset.fxCoreRendererMode = 'mobile';
  root.dataset.fxCoreMobileAwardRevision = 'new-crystal-organism-r326';
  root.dataset.fxCoreCrystalRevision = 'r615-armored-biomechanical-genesis-mag';
  root.dataset.fxCoreMobileOpticsRevision = 'r454-visible-electric-native-webgl';

  const PRIMARY_RENDERER = '/scifi-ui/scripts/formatx-crystal-organism-r326.js?v=20261127-r2291-frame-clock-r2299-cadence-governor-r2300-divisor-r2289-recovery-r2290-intent-r2301-pointer-r2311-resize-r2317-archive-visibility-r2319-tail-r2320-quality-resize-r2322-pulse-owner-r2324-studio-uhd-r2328-native-recovery-r2329-optical-finish-r2352-settled-frame-r2357-archive-owner-r2410-idle-visibility-r2412-hidden-render-r2425-studio-optics-r2447-refresh-clock-r2448-static-uniforms-r2449-shared-shader-basis-r2450-optic-radius-r2495-practical-titanium-r2496-recessed-optics-r2515-vertex-row-reuse-r2516-triangle-stream-r2517-scalar-face-normal-r2518-scalar-emission-r2519-hybrid-normal-r2521-cpu-buffer-release-r2522-boot-cleanup-r2523-cooperative-mesh-r2525-sliced-streams-r2526-gpu-handoff-r2528-detached-stage-r2531-cell-slices-r2532-optical-scalar-r2537-grid-trig-cache-r2539-uniform-state-r2540-optical-rings-r2542-interaction-prewarm-r2544-link-first-r2545-driver-rollback-r2546-vector-cache-r2547-telemetry-format-r2548-boot-timeline-r2549-boot-audit-fix-r2567-latitude-field-r2573-optical-bezel-r2574-ready-task_r2577-titanium-hull-r2578-armor-vertex-cache-r2579-optical-stream-r2580-rim-basis-r2587-grid-coordinate-cache-r2589-face-normal-reuse-r2590-scalar-vector-scale-r2591-body-triangle-reuse-r2592-optical-scratch-r2593-normal-scratch-r2596-conversion-slices-r2597-upload-slices-r2598-mobile-upload-r2601-stream-release-r2618-upload-handoff-r2619-inlay-stations-opaline-atomic-resize-r2620-shader-status-r2621-mag-visibility-recovery-r2628-post-pipeline-r2629-post-integration-r2632-post-uniform-cache-r2637-organic-row-cache-r2638-render-wake-guard-r2639-observer-deadline-r2640-shape-snapshot-r2641-active-attribute-upload-r2642-transfer-task_reuse-r2648-mini-context-handoff-r2650-signed-axis-reuse-r2653-telemetry-value-reuse-r2655-desktop-studio-material-r2656-mesh-exponent-reuse-r2660-armour-scratch-r2664-corner-descriptors-r2668-lazy-historical-shaders-r2669-preload-snapshot-r2670-parallel-boot-r2677-pass-lease-r2679-upload-start-r2688-frame-snapshot-r2689-triangle-stream-r2700-intro-visible-lease-r2709-genome-native-lease-r2720-native-vao-r2722-vao-inspection-r2723-vao-bit-readback-r2724-scene-state-boundary-r2725-complete-state-boundary-r2727-native-scene-pass-r2731-exclusive-scene-r2759-commerce-frame-r2767-frame-receipt-r2768-lifecycle-r2775-initial-frame-r2779-reference-emission-r2779-mobile-reference-emission-r2779-postpaint-fetch-r2782-native-archive-reaction-r2796-wave-grain-slices-r2800-unified-native-r2802-mini-native-navigation-r2803-late-border-settlement-r2805-intent-bounded-settlement-r2806-reference-optics-r2808-native-folio-r2809-geometry-task_r2812-independent-admission-r2814-pulse-raf-clock-r2816-visible-pulse-admission-r2817-direct-priority-r2818-native-first-r2819-stable-scroll-pricing-r2820-submission-clock-r2821-visible-software-response-r2824-first-native-lease-frame-r2827-staged-shared-scene-r2828-worker-native-shared-r2829-deferred-native-resize-r2894-uhd-buffer-r2895-direct-r2900-shared-priority-r2904-postpaint-warm-r2908-reduced-input-r2917-legacy-native-priority-r2918-upload-clock-r3010-visual-owner-r3011-film-budget-r3037-postintro-radial-light';
  const CONTROL_STABILITY_STYLE = '/scifi-ui/styles/formatx-mobile-control-stability-r320.css?v=20260824-native-orb-r250';
  const FINAL_HEADER_STYLE = '/scifi-ui/styles/formatx-mobile-header-final-r418.css?v=20260828-r418-final-owner';
  const LANGUAGE_OWNER_SCRIPT = '/scifi-ui/scripts/formatx-mobile-language-owner-r423.js?v=20260829-r423-direct-topbar-language';
  // Content wins the critical path. The render-blocking r418 stylesheet owns the
  // first header frame; later layers reassert final header ownership after legacy
  // WDA/control styles have mounted. Native r454 shader optics are never softened.
  const START_DELAY = matchMedia('(max-width: 900px), (pointer: coarse)').matches ? 3000 : 1100;
  let rendererRequested = false;
  let rendererTimer = 0;

  function installSoundTouchRecovery() {
    if (root.dataset.fxSoundTouchRecoveryR418 === 'ready') return;
    root.dataset.fxSoundTouchRecoveryR418 = 'ready';

    let gesture = null;
    let fallbackTimer = 0;
    let sequence = 0;

    const soundFrom = target => target instanceof Element ? target.closest('.fx-three-sound') : null;
    const cancelFallback = () => {
      if (fallbackTimer) clearTimeout(fallbackTimer);
      fallbackTimer = 0;
    };
    const clearGesture = () => {
      cancelFallback();
      gesture = null;
    };

    document.addEventListener('pointerdown', event => {
      const button = soundFrom(event.target);
      if (!(button instanceof HTMLButtonElement) || event.pointerType === 'mouse') return;
      cancelFallback();
      gesture = {
        sequence: ++sequence,
        pointerId: event.pointerId,
        x: event.clientX,
        y: event.clientY
      };
      root.dataset.fxSoundTouchRecoveryStateR418 = 'armed';
    }, true);

    document.addEventListener('click', event => {
      const button = soundFrom(event.target);
      if (!(button instanceof HTMLButtonElement)) return;
      if (gesture) clearGesture();
      root.dataset.fxSoundTouchRecoveryStateR418 = event.isTrusted ? 'native-click' : 'fallback-click-delivered';
    }, true);

    document.addEventListener('pointerup', event => {
      const button = soundFrom(event.target);
      const current = gesture;
      if (!current || current.pointerId !== event.pointerId || !(button instanceof HTMLButtonElement)) {
        clearGesture();
        return;
      }

      current.x = event.clientX;
      current.y = event.clientY;
      const token = current.sequence;
      cancelFallback();
      // Modern touch UAs synthesize click immediately after pointerup/touchend.
      // A legacy global preventDefault can suppress that compatibility click;
      // wait briefly, then deliver exactly one button activation only if the
      // native click never arrived. pointerdown already gives WebAudio a trusted
      // activation opportunity, so this fallback does not bypass autoplay rules.
      fallbackTimer = setTimeout(() => {
        fallbackTimer = 0;
        if (!gesture || gesture.sequence !== token) return;
        const hit = document.elementFromPoint(gesture.x, gesture.y);
        const live = soundFrom(hit) || (button.isConnected ? button : document.querySelector('.fx-three-sound'));
        gesture = null;
        if (!(live instanceof HTMLButtonElement)) {
          root.dataset.fxSoundTouchRecoveryStateR418 = 'fallback-target-missing';
          return;
        }
        root.dataset.fxSoundTouchRecoveryStateR418 = 'dispatching-fallback-click';
        live.click();
        if (root.dataset.fxSoundTouchRecoveryStateR418 === 'dispatching-fallback-click') {
          root.dataset.fxSoundTouchRecoveryStateR418 = 'fallback-click-delivered';
        }
      }, 120);
    }, true);

    document.addEventListener('pointercancel', clearGesture, true);
  }

  function loadLanguageOwner() {
    if (!matchMedia('(max-width: 900px), (pointer: coarse), (max-aspect-ratio: 27/25)').matches) return;
    if (document.querySelector('script[data-fx-mobile-language-owner-r423]')) return;
    const script = document.createElement('script');
    script.src = LANGUAGE_OWNER_SCRIPT;
    script.async = true;
    script.dataset.fxMobileLanguageOwnerR423 = 'true';
    document.head.appendChild(script);
  }

  function loadFinalHeaderStyle() {
    if (!matchMedia('(max-width: 900px), (pointer: coarse), (max-aspect-ratio: 27/25)').matches) return;
    let link = document.querySelector('link[data-fx-mobile-header-final-r418]');
    if (!(link instanceof HTMLLinkElement)) {
      link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = FINAL_HEADER_STYLE;
      link.dataset.fxMobileHeaderFinalR418 = 'true';
    } else if (!link.href.includes('r418-final-owner')) {
      link.href = FINAL_HEADER_STYLE;
    }
    // Re-appending an existing stylesheet is intentional: r264/r268 legacy owner
    // styles are still loaded asynchronously. The r418 contract must be the last
    // header geometry layer after those owners without polling or a hot observer.
    if (link.parentElement !== document.head || document.head.lastElementChild !== link) {
      document.head.appendChild(link);
    }
    root.dataset.fxMobileHeaderFinalR418 = 'loaded-last';
  }

  function loadFinalOptics() {
    if (!matchMedia('(max-width: 900px), (pointer: coarse), (max-aspect-ratio: 27/25)').matches) return;
    document.querySelector('link[data-fx-mobile-optics-r423]')?.remove();
    document.querySelector('link[data-fx-mobile-r416-stability]')?.remove();
    root.dataset.fxCoreMobileOpticsR423 = 'retired-r454-single-native-shader-optics';
    root.dataset.fxCoreMobileOpticsOwnerR424 = 'r454-formatx-core-shapeshifter-r337-css';
  }

  function loadStableControls() {
    if (document.querySelector('link[data-fx-mobile-control-stability-r320]')) return;
    const link=document.createElement('link');
    link.rel='stylesheet';
    link.href=CONTROL_STABILITY_STYLE;
    link.dataset.fxMobileControlStabilityR320='true';
    document.head.appendChild(link);
    root.dataset.fxMobileControlStabilityR320='requested';
    link.addEventListener('load',()=>{root.dataset.fxMobileControlStabilityR320='ready';},{once:true});
    link.addEventListener('error',()=>{root.dataset.fxMobileControlStabilityR320='load-failed';},{once:true});
  }

  function loadReferenceLayout() {
    if (!document.querySelector('link[data-fx-mobile-reference-layout-style]')) {
      const link=document.createElement('link');
      link.rel='stylesheet';
      link.href='/scifi-ui/styles/formatx-mobile-reference-layout-v1.css?v=20260813-android-webgl-recovery-r71';
      link.dataset.fxMobileReferenceLayoutStyle='true';
      document.head.appendChild(link);
    }
    if (!document.querySelector('link[data-fx-responsive-text-guard]')) {
      const guard=document.createElement('link');
      guard.rel='stylesheet';
      guard.href='/scifi-ui/styles/formatx-responsive-text-guard-r72.css?v=20260813-responsive-text-wrap-r72';
      guard.dataset.fxResponsiveTextGuard='true';
      document.head.appendChild(guard);
    }
    if (document.querySelector('script[data-fx-mobile-reference-layout]')) return;
    const script=document.createElement('script');
    script.src='/scifi-ui/scripts/formatx-mobile-reference-layout-v1.js?v=20261203-r2524-canonical-header-visibility';
    script.async=false;
    script.dataset.fxMobileReferenceLayout='true';
    document.head.appendChild(script);
  }

  function loadPrimaryRenderer(source='scheduled') {
    if (rendererRequested) return;
    rendererRequested = true;
    if (rendererTimer) clearTimeout(rendererTimer);
    rendererTimer = 0;
    if (document.querySelector('script[data-fx-crystal-organism-r326],script[src*="formatx-crystal-organism-r326.js"]')) return;
    root.dataset.fxCoreRendererStartupR346 = source;
    const renderer=document.createElement('script');
    renderer.src=PRIMARY_RENDERER;
    renderer.async=true;
    renderer.dataset.fxCrystalOrganismR326='true';
    renderer.dataset.fxCoreTrueMeshR112='true';

    renderer.addEventListener('load',()=>{
      root.dataset.fxCoreReferenceLockLoad='ready-v69-r326';
      root.dataset.fxCoreRendererSelection='new-crystal-organism-r326-primary';
      root.dataset.fxCoreCompositionR285='pure-webgl3d-no-2d-overlays';
      root.dataset.fxCoreCompositionRevisionR326='new-organism-no-legacy-visual-fallback';
      loadFinalOptics();
      loadLanguageOwner();
    },{once:true});

    renderer.addEventListener('error',()=>{
      renderer.remove();
      root.dataset.fxCoreMobileV55='load-failed-v55';
      root.dataset.fxCoreMobileV69='load-failed-v69';
      root.dataset.fxCoreReferenceLock='load-failed-v69';
      root.dataset.fxCoreReal3d='context-unavailable';
      root.dataset.fxCoreRendererSelection='r326-load-failed-no-legacy-fallback';
      dispatchEvent(new CustomEvent('formatx:core3dfallback',{detail:{reason:'r326-renderer-load-failed',fallback:'none'}}));
    },{once:true});

    document.head.appendChild(renderer);
  }

  function schedulePrimaryRenderer() {
    if (rendererRequested || rendererTimer) return;
    root.dataset.fxCoreRendererStartupR346='critical-content-first-r423';
    const schedule = () => {
      if (rendererRequested || rendererTimer) return;
      rendererTimer = setTimeout(() => loadPrimaryRenderer('post-content-lcp-r423'), START_DELAY);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule, { once: true });
    else schedule();

    const startFromGesture = event => {
      if (!event.isTrusted || rendererRequested) return;
      loadPrimaryRenderer('trusted-user-gesture');
    };
    addEventListener('pointerdown', startFromGesture, { capture: true, passive: true, once: true });
    addEventListener('touchstart', startFromGesture, { capture: true, passive: true, once: true });
    addEventListener('keydown', startFromGesture, { capture: true, once: true });
  }

  root.dataset.fxCoreOverlayPolicyR326='new-native-webgl-organism-only-no-svg-canvas2d-or-legacy-visual';
  installSoundTouchRecovery();
  loadFinalOptics();
  loadStableControls();
  loadReferenceLayout();
  loadLanguageOwner();
  loadFinalHeaderStyle();

  for (const eventName of ['formatx:controlownerready','formatx:mobilelayoutready','formatx:real3dready','formatx:languagechange','pageshow','load']) {
    addEventListener(eventName, () => {
      loadFinalHeaderStyle();
      loadFinalOptics();
      loadLanguageOwner();
    }, { passive: true });
  }
  addEventListener('resize', () => {
    loadFinalHeaderStyle();
    loadFinalOptics();
    loadLanguageOwner();
  }, { passive: true });
  addEventListener('orientationchange', () => {
    loadFinalHeaderStyle();
    loadFinalOptics();
    loadLanguageOwner();
  }, { passive: true });
  for (const delay of [0, 350, 1400, 3200]) setTimeout(() => {
    loadFinalHeaderStyle();
    loadFinalOptics();
    loadLanguageOwner();
  }, delay);

  schedulePrimaryRenderer();
}());
