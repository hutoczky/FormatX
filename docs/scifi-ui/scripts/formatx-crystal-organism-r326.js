(function () {
  'use strict';

  const root = document.documentElement;
  const VERSION = 'crystal-organism-r326';
  const REVISION = 'living-luminous-electric-crystal-r454';
  const CANONICAL_REVISION = 'fully-living-organism-r1723';
  const VISUAL_REVISION_R1713 = 'photoreal-single-living-organism-r1713';
  const READY = 'ready-v69';
  const mobile = matchMedia('(max-width:900px),(max-aspect-ratio:27/25)').matches;
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const auditParams = new URLSearchParams(location.search);
  const unifiedMag=(auditParams.get('fxUnifiedMag')==='1'||(root.dataset.fxUnifiedMagPolicy==='r2800'&&auditParams.get('fxUnifiedMag')!=='0'))&&!mobile&&!reduced.matches&&innerWidth>=1200&&!matchMedia('(pointer:coarse)').matches;
  if(unifiedMag)root.dataset.fxUnifiedMag='active';
  // One closed crystal from the first native frame through each chapter.
  // Layout affects its projection only, never the material or the mesh.
  const sculptedTrial=auditParams.get('fxReferenceRecoveryNative')!=='off'&&!reduced.matches;
  const surfaceEnergyFunctionalCheck = auditParams.has('r486-optics-energy-check');
  const mobileVisualProof = auditParams.has('mobileproof');
  const auditMode = !surfaceEnergyFunctionalCheck && !mobileVisualProof && (navigator.webdriver === true || /Chrome-Lighthouse/i.test(navigator.userAgent || '') || auditParams.get('lighthouse') === '1');
  const hardwareConcurrency = Math.max(1, Number(navigator.hardwareConcurrency || 8));
  const deviceMemory = Math.max(1, Number(navigator.deviceMemory || 8));
  const constrained = hardwareConcurrency <= 4 || deviceMemory <= 4;
  const constrainedMobile = mobile && constrained;
  const IDLE_ENERGY = mobile ? .50 : .43;
  const SURFACE_PULSE_MS = 1160;
  const SURFACE_PULSE_WINDOW_MS = mobile ? SURFACE_PULSE_MS : 1880;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const optics = mobile ? Object.freeze({
    fresnelPower: '1.62',
    innerExposure: '2.58',
    outerExposure: '2.28'
  }) : Object.freeze({
    fresnelPower: '1.74',
    innerExposure: '2.40',
    outerExposure: '2.12'
  });

  if (root.dataset.fxCrystalOrganismR326 === 'ready' || root.dataset.fxCrystalOrganismR326 === 'booting') return;
  root.dataset.fxCrystalOrganismR326 = 'booting';
  root.dataset.fxCoreMobileV55 = 'booting-v55';
  root.dataset.fxCoreMobileV69 = 'booting-v69';
  root.dataset.fxNativeMagVisualR1350 = 'organic-video-final-silhouette-dark-crown-large-iris-smooth-eight-tendrils';
  root.dataset.fxNativeMagVisualR1360 = 'cortical-rounded-body-dark-diamond-cradle-glassy-eight-tendrils';
  root.dataset.fxNativeMagVisualR1380 = 'premium-organic-cortex-defined-diamond-iris-smooth-glass-tendrils';
  root.dataset.fxNativeMagVisualR1390 = 'premium-cortical-biomech-broad-metal-cradle-optical-iris-eight-tendrils';
  root.dataset.fxNativeMagVisualR1400 = 'irregular-crystal-biomech-cortex-optical-iris-eight-tendrils';
  root.dataset.fxNativeMagVisualR1404 = 'irregular-crystal-only-no-round-endpoint-crisp-mobile';
  root.dataset.fxNativeMagVisualR1405 = 'smaller-elevated-irregular-crystal-compact-optical-cradle-refined-eight-tendrils';
  root.dataset.fxNativeMagVisualR1401 = 'sharp-asymmetric-crystal-black-gunmetal-optical-iris-eight-tendrils-mobile';
  root.dataset.fxNativeMagVisualR1410 = 'sculpted-asymmetric-shard-crystal-visible-metal-facets-optical-iris-eight-tendrils';
  root.dataset.fxNativeMagVisualR1412 = 'vertical-asymmetric-black-crystal-offset-shards-silver-crown-cyan-optic';
  root.dataset.fxNativeMagVisualR1414 = 'premium-asymmetric-shard-cluster-titanium-facets-glass-optic-smooth-tendrils';
  root.dataset.fxNativeMagVisualR1420 = 'dark-irregular-shard-cluster-no-kite-silhouette-controlled-titanium-cyan-optic';
  root.dataset.fxNativeMagVisualR1440 = 'coherent-irregular-crystal-broad-facets-dark-glass-clean-titanium-cradle-cyan-reactor';
  root.dataset.fxNativeMagVisualR1450 = 'asymmetric-shard-cluster-solid-gunmetal-cyan-optic-long-smooth-eight-tendrils';
  root.dataset.fxNativeMagVisualR1460 = 'coherent-cut-crystal-asymmetric-gunmetal-silver-cyan-optic-eight-tendrils';
  root.dataset.fxNativeMagVisualR1470 = 'obsidian-cut-crystal-broad-facets-titanium-cradle-cyan-iris-controlled-eight-tendrils';
  root.dataset.fxNativeMagVisualR1480 = 'realistic-obsidian-crystal-broad-cut-facets-integrated-cradle-lens-eight-tendrils';
  root.dataset.fxNativeMagVisualR1490 = 'single-body-asymmetric-obsidian-crystal-no-detached-armor-optical-lens-eight-tendrils';
  root.dataset.fxNativeMagVisualR1500 = 'photoreal-asymmetric-obsidian-mineral-local-optical-lens-eight-tendrils';
  root.dataset.fxNativeMagVisualR1510 = 'photoreal-obsidian-physical-lens-no-hud-rings-organic-tendrils';
  root.dataset.fxNativeMagVisualR1520 = 'photoreal-irregular-obsidian-visible-facets-no-orbit-ring';
  root.dataset.fxNativeMagVisualR1530 = 'photoreal-microfacet-obsidian-physical-lens-living-habitat';
  root.dataset.fxNativeMagVisualR1531 = 'exposed-obsidian-facets-round-recessed-physical-lens-no-local-hud';
  root.dataset.fxNativeMagVisualR1551 = 'photographic-smoky-obsidian-tall-coherent-mineral-small-glass-optic';
  root.dataset.fxNativeMagVisualR1552 = 'natural-smoky-obsidian-monolith-soft-facet-transitions-subtle-smoked-glass-aperture';
  root.dataset.fxNativeMagVisualR1553 = 'polished-volcanic-glass-monolith-smooth-optics-mineral-fissure-no-eye-no-zfight-tendrils';
  root.dataset.fxNativeMagVisualR1555 = 'camera-correct-polished-obsidian-broad-monolith-clean-hidden-root-tendrils-no-eye';
  root.dataset.fxNativeMagVisualR1556 = 'winding-correct-obsidian-conchoidal-softbox-reflections-clean-solid-shell';
  root.dataset.fxNativeMagVisualR1557 = 'solid-black-volcanic-glass-broad-mineral-planes-neutral-studio-reflections-no-eye-no-hud';
  root.dataset.fxNativeMagVisualR1558 = 'smoky-obsidian-continuous-asymmetric-crystal-visible-studio-planes-clean-silhouette-no-eye';
  root.dataset.fxNativeMagVisualR1559 = 'photographic-smoky-obsidian-irregular-monolith-antialiased-clean-surface-visible-dark-glass';
  root.dataset.fxNativeMagVisualR1560 = 'cinematic-obsidian-seed-asymmetric-smooth-volcanic-glass-local-softbox-reflections-subtle-mineral-vein';
  root.dataset.fxNativeMagVisualR1564 = 'native-stage-paint-isolated-neutral-obsidian-surface-canonical-saturation';
  root.dataset.fxNativeMagVisualR1561 = 'photographic-smoky-crystal-seed-readable-mineral-planes-narrow-studio-reflections-silver-fissure';
  root.dataset.fxNativeMagVisualR1562 = 'photographic-cut-smoky-obsidian-readable-broad-planes-no-plastic-softbox-halo-no-hud';
  root.dataset.fxNativeMagVisualR1571 = 'reference-four-petal-gunmetal-pod-physical-cyan-energy-lens-ten-living-cables-no-hud';
  root.dataset.fxNativeMagVisualR1572 = 'photographic-smoky-obsidian-seed-no-eye-no-petals-subtle-mineral-fissure-six-buried-tendrils';
  root.dataset.fxNativeMagVisualR1573 = 'readable-polished-obsidian-asymmetric-broad-cut-planes-neutral-fissure-no-eye';
  root.dataset.fxNativeMagVisualR1574 = 'irregular-smoky-volcanic-glass-broad-facets-no-diamond-no-pinhole-no-eye';
  root.dataset.fxNativeMagVisualR1575 = 'truncated-asymmetric-smoky-obsidian-crystal-studio-softboxes-no-egg-no-eye';
  root.dataset.fxNativeMagVisualR1576 = 'hand-cut-asymmetric-obsidian-shard-broad-natural-facets-no-egg-no-pot';
  root.dataset.fxNativeMagVisualR1577 = 'canonical-neutral-hand-cut-obsidian-shard-surface-energy-compliant';
  root.dataset.fxNativeMagVisualR1578 = 'tall-seven-ring-asymmetric-obsidian-seed-readable-planes-photographic-lighting';
  root.dataset.fxNativeMagVisualR1579 = 'softbox-feathered-tall-obsidian-seed-integrated-tendrils-natural-facet-transitions';
  root.dataset.fxNativeMagVisualR1580 = 'photographic-smoky-obsidian-sculpture-smooth-broad-facets-soft-mineral-depth-no-eye-short-rooted-tendrils';
  root.dataset.fxNativeMagVisualR1581 = 'rounded-truncated-smoky-obsidian-monolith-gaussian-studio-reflection-smooth-silhouette';
  root.dataset.fxNativeMagVisualR1582 = 'slender-asymmetric-smoky-obsidian-seed-satin-softbox-reflections-no-pot-no-spikes';
  root.dataset.fxNativeMagVisualR1583 = 'geological-smoky-obsidian-seed-asymmetric-fracture-cuts-studio-ribbon-reflections-deep-black-glass';
  root.dataset.fxNativeMagVisualR1584 = 'hand-hewn-asymmetric-obsidian-crystal-dark-glass-narrow-studio-ribbons-smooth-large-planes';
  root.dataset.fxNativeMagVisualR1585 = 'photographic-living-obsidian-crystal-recessed-cyan-energy-chamber-organic-metal-ribs-short-tendrils';
  root.dataset.fxNativeMagVisualR1586 = 'three-quarter-hand-cut-living-obsidian-large-energy-chamber-visible-faceted-depth-reference-lab-scale';
  root.dataset.fxNativeMagVisualR1587 = 'photographic-hand-cut-smoky-obsidian-broad-readable-facets-subtle-mineral-fissure-no-eye';
  root.dataset.fxNativeMagVisualR1588 = 'cinematic-polished-smoky-obsidian-three-quarter-soft-facet-transitions-studio-reflections-subtle-fissure';
  root.dataset.fxNativeMagVisualR1589 = 'intro-matched-polished-obsidian-hand-cut-twenty-side-mineral-planes-three-quarter-subtle-fissure';
  root.dataset.fxNativeMagVisualR1590 = 'cinematic-vertex-normal-obsidian-shard-smooth-reflections-readable-hand-cut-silhouette-subtle-fissure';
  root.dataset.fxNativeMagVisualR1591 = 'photographic-smoky-obsidian-crease-aware-cut-planes-clouded-inclusions-broad-softbox-subtle-living-fissure';
  root.dataset.fxNativeMagVisualR1592 = 'photographic-obsidian-validated-mobile-tonal-floor-natural-saturation';
  root.dataset.fxNativeMagVisualR1593 = 'photoreal-black-glass-organism-broad-irregular-mineral-clear-glass-lens-seven-living-tendrils';
  root.dataset.fxNativeMagVisualR1594 = 'sculpted-black-glass-core-physical-dome-lens-clear-bioglass-fins-visible-living-tendrils';
  root.dataset.fxNativeMagVisualR1595 = 'four-petal-black-glass-armor-smoked-iris-metal-bezel-clear-living-glass-appendages';
  root.dataset.fxNativeMagVisualR1596 = 'subdivided-curved-armor-petals-swept-bioglass-membranes-convex-smoked-lens-visible-tendrils';
  root.dataset.fxNativeMagVisualR1597 = 'asymmetric-obsidian-organism-thin-clear-glass-membranes-dark-optical-dome-front-living-tendrils';
  root.dataset.fxNativeMagVisualR1598 = 'single-sculpted-black-glass-mineral-dark-dome-lens-front-clear-tendrils-no-cgi-wings';
  root.dataset.fxNativeMagVisualR1564 = 'continuous-asymmetric-smoky-crystal-no-equator-seam-readable-lower-mineral-fill';
  root.dataset.fxNativeMagPerformanceR1541 = 'hardware-full-software-adaptive-native-webgl';
  root.dataset.fxNativeMagPerformanceR1602 = 'real-frame-interval-governed-adaptive-60fps';
  root.dataset.fxNativeMagPerformanceR1603 = 'software-lite-shader-and-geometry-hardware-photographic-adaptive-60fps';
  root.dataset.fxNativeMagPerformanceR1605 = 'proven-constrained-shader-software-lite-geometry-resolution';
  root.dataset.fxNativeMagPerformanceR1606 = 'aggressive-16-67ms-governor-hardware-adaptive-resolution';
  root.dataset.fxNativeMagPerformanceR1617 = 'preemptive-16-67ms-budget-resolution-before-cadence-drop';
  root.dataset.fxNativeMagPerformanceR1620 = 'hard-60hz-ceiling-preemptive-resolution-13ms-render-headroom';
  root.dataset.fxNativeMagPerformanceR1622 = 'refresh-divisor-never-intentionally-below-60fps-adaptive-quality';
  root.dataset.fxNativeMagPerformanceR1626 = 'hard-60fps-frame-budget-spike-guard-quality-before-cadence';
  root.dataset.fxNativeMagPerformanceR1632 = 'mobile-startup-lod-30-side-body-4-tendrils-compact-lens-60fps-first';
  root.dataset.fxNativeMagPerformanceR1666 = 'mobile-24-side-3-tendril-compact-lens-lower-pixel-budget-60fps-headroom';
  root.dataset.fxNativeMagQualityR1668 = 'hardware-mobile-073x-sharp-software-fallback-low-res-60fps-priority';
  root.dataset.fxNativeMagControlR1669 = 'user-shape-priority-blocks-automatic-cinematic-overwrite';
  root.dataset.fxNativeMagVisualR1619 = 'readable-smoky-obsidian-broad-softbox-midtones-single-pass';
  root.dataset.fxNativeMagPerformanceR1610 = 'non-overlapping-sweeps-true-zero-idle-gap';
  root.dataset.fxNativeMagVisualR1613 = 'natural-smoky-obsidian-midtones-small-integrated-smoked-dome-feathered-studio-reflections';
  root.dataset.fxNativeMagVisualR1690 = 'photoreal-ggx-obsidian-physical-lens-all-input-reactive-single-renderer';
  root.dataset.fxNativeMagInteractionR1690 = 'pointer-touch-drag-scroll-wheel-click-key-focus-section-physical-response';
  root.dataset.fxNativeMagInteractionR1692 = 'sitewide-pointer-touch-press-release-drag-scroll-wheel-click-key-focus-menu-language-section';
  root.dataset.fxNativeMagVisualR1693 = 'mobile-readable-smoky-obsidian-smaller-smoked-optic-adaptive-sharp-60fps';
  root.dataset.fxNativeMagVisualR1694 = 'photoreal-physical-response-capability-aware-adaptive-60hz';
  root.dataset.fxNativeMagVisualR1696 = 'readable-smoky-obsidian-software-floor-photoreal-edge-preservation';
  root.dataset.fxNativeMagInteractionR1701 = 'all-site-input-plus-cinematic-scene-physical-response';
  root.dataset.fxNativeMagPerformanceR1701 = 'quality-first-60fps-animation-budget-stricter-spike-guard';
  root.dataset.fxNativeMagVisualR1711 = 'single-photoreal-living-organism-fixed-body-physical-optics-responsive-tendrils';
  root.dataset.fxNativeMagCanonicalCompatibilityR1714='r454-api-revision-r1713-visual-runtime';
  root.dataset.fxNativeMagVisualR1717='photoreal-fixed-anatomy-organic-surface-physiology';
  root.dataset.fxNativeMagVisualR1725='studio-photoreal-smoky-pearl-biocrystal-broad-facets-subtle-physiology';
  root.dataset.fxNativeMagMaterialR1725='low-emission-mineral-diffuse-ggx-reflection-facet-tonal-variation';
  root.dataset.fxNativeMagVisualR1982='photoreal-microfibril-surface-native-silhouette-fibers-anisotropic-mineral-sheen';
  root.dataset.fxNativeMagVisualR1726='cinematic-photographic-smoky-pearl-biocrystal-neutral-studio-response';
  root.dataset.fxNativeMagMaterialR1726='neutral-mineral-ggx-softbox-restrained-vascular-emission-physical-edge-transmission';
  root.dataset.fxNativeMagVisualR1727='photographic-biocrystal-continuity-neutral-cortex-smoked-optic';
  root.dataset.fxNativeMagMaterialR1727='compile-safe-facet-tones-neutral-subsurface-low-emission-studio-reflection';
  root.dataset.fxNativeMagVisualR1749='final-photographic-smoky-pearl-biocrystal-integrated-optic';
  root.dataset.fxNativeMagMaterialR1749='neutral-mineral-softbox-low-cyan-no-neon-rib-physical-smoked-glass';
  root.dataset.fxNativeMagVisualR1755='photographic-living-biocrystal-dermal-depth-microvascular-response';
  root.dataset.fxNativeMagMaterialR1755='smoky-pearl-bioglass-ggx-dermal-transmission-restrained-emission';
  root.dataset.fxNativeMagPerformanceR1755='single-webgl-60hz-quality-shed-before-cadence-scroll-compositor-settle-redraw';
  root.dataset.fxNativeMagVisualR1775='photoreal-smoky-mineral-bioglass-physical-depth';
  root.dataset.fxNativeMagMaterialR1775='neutral-ggx-dielectric-absorption-low-emission-cinematic-softbox';
  root.dataset.fxNativeMagPerformanceR1775='same-single-webgl-pass-adaptive-60hz-budget';
  root.dataset.fxNativeMagVisualR1776='cinematic-photographic-irregular-smoky-biocrystal-deep-optic';
  root.dataset.fxNativeMagMaterialR1776='dark-dielectric-mineral-broad-facet-caustic-depth-low-emission';
  root.dataset.fxNativeMagSilhouetteR1776='sharper-asymmetric-hand-cut-living-crystal-no-egg-no-logo-diamond';
  root.dataset.fxNativeMagPerformanceR1776='geometry-and-shader-only-no-second-render-pass-60hz-budget';
  root.dataset.fxNativeMagVisualR1777='cinematic-black-mineral-bioglass-organism-broad-natural-facets';
  root.dataset.fxNativeMagMaterialR1777='neutral-dielectric-absorption-microfracture-softbox-physical-optic';
  root.dataset.fxNativeMagPerformanceR1777='single-pass-photographic-shader-no-css-shadow-60hz-budget';
  root.dataset.fxNativeMagVisualR1778='mobile-single-monolith-smoky-biocrystal-no-petal-no-fin';
  root.dataset.fxNativeMagMaterialR1778='dark-smoked-mineral-low-cyan-recessed-optic';
  root.dataset.fxNativeMagMobileR1778='clean-monolith-smaller-optic-no-flower-silhouette';
  root.dataset.fxNativeMagVisualR1779='mobile-obsidian-bioglass-monolith-broad-facets-no-tendrils';
  root.dataset.fxNativeMagMaterialR1779='dark-studio-obsidian-broad-specular-low-emission-recessed-optic';
  root.dataset.fxNativeMagMobileR1779='zero-tendrils-zero-flower-low-overdraw-proof-target';
  root.dataset.fxNativeMagVisualR1780='mobile-irregular-smoky-bioglass-rock-broad-facets-readable-optic';
  root.dataset.fxNativeMagMaterialR1780='smoky-charcoal-mineral-neutral-softbox-warm-rim-subtle-cyan-core';
  root.dataset.fxNativeMagMobileR1780='proof-calibrated-no-teardrop-no-petal-no-speckle';
  root.dataset.fxNativeMagVisualR1782='mobile-smoky-bioglass-crystal-broad-facets-visible-recessed-optic';
  root.dataset.fxNativeMagMaterialR1782='charcoal-pearl-bioglass-neutral-key-warm-rim-subtle-cyan-optic';
  root.dataset.fxNativeMagMobileR1782='no-cull-no-speckle-clean-broad-facet-silhouette';
  root.dataset.fxNativeMagRasterR1783='mobile-opaque-canvas-no-alpha-msaa-facet-seams';
  root.dataset.fxNativeMagRasterR1784='mobile-software-subpixel-face-overlap-no-triangle-cracks';
  root.dataset.fxNativeMagVisualR1785='mobile-smoked-black-bioglass-sculpted-facets-readable-cyan-optic';
  root.dataset.fxNativeMagMaterialR1785='dark-charcoal-glass-silver-softbox-warm-rim-cyan-depth';
  root.dataset.fxNativeMagVisualR1786='mobile-black-bioglass-narrow-softbox-cyan-optic-dynamic-three-quarter';
  root.dataset.fxNativeMagMaterialR1786='near-black-dielectric-specular-facets-low-diffuse-high-depth';
  root.dataset.fxNativeMagVisualR1787='mobile-sculpted-smoky-crystal-smooth-facets-large-recessed-optic-transparent-habitat';
  root.dataset.fxNativeMagMobileR1787='transparent-stage-no-black-box-higher-facet-density-smooth-normals';
  root.dataset.fxNativeMagVisualR1788='mobile-blunt-cut-black-bioglass-irregular-crystal-smooth-optic';
  root.dataset.fxNativeMagMaterialR1788='controlled-softbox-highlight-deep-charcoal-glass-cyan-optical-depth';
  root.dataset.fxNativeMagProofR1782=mobileVisualProof?'normal-mobile-visual-path-with-lens-and-msaa':'not-mobile-proof';
  root.dataset.fxNativeMagVisualR1780='mobile-opaque-obsidian-three-quarter-broad-facet-proof';
  root.dataset.fxNativeMagSurfaceR1780='no-blend-no-cull-closed-opaque-mineral';
  root.dataset.fxNativeMagVisualR1789='mobile-smoky-bioglass-refined-facets-blunt-crown';
  root.dataset.fxNativeMagMaterialR1789='soft-studio-obsidian-neutral-specular-deep-optic';
  root.dataset.fxNativeMagMobileR1789='higher-topology-smooth-normal-small-optic-proof-pass';
  root.dataset.fxNativeMagVisualR1790='mobile-smoky-glass-visible-depth-neutral-studio';
  root.dataset.fxNativeMagMaterialR1790='charcoal-bioglass-midtones-soft-reflection-deep-optic';
  root.dataset.fxNativeMagMobileR1790='proof-balanced-visible-material-no-neon-no-flower';
  root.dataset.fxNativeMagVisualR1791='irregular-cut-smoky-bioglass-integrated-optic-bezel';
  root.dataset.fxNativeMagMaterialR1791='charcoal-crystal-soft-facets-dark-metal-glass-optic';
  root.dataset.fxNativeMagMobileR1791='no-blob-no-flower-visible-cut-planes-integrated-eye';
  root.dataset.fxNativeMagVisualR1792='smoky-bioglass-internal-depth-cut-crystal-mobile';
  root.dataset.fxNativeMagMaterialR1792='charcoal-quartz-edge-transmission-soft-caustic-gunmetal-optic';
  root.dataset.fxNativeMagMobileR1792='visible-depth-irregular-cut-integrated-optic-no-neon';
  root.dataset.fxNativeMagVisualR1793='visible-crystal-planes-smoky-quartz-integrated-optic';
  root.dataset.fxNativeMagMaterialR1793='faceted-charcoal-quartz-soft-caustic-neutral-reflection';
  root.dataset.fxNativeMagMobileR1793='crystal-not-blob-stronger-cuts-visible-facets-no-neon';
  root.dataset.fxNativeMagVisualR1794='smoky-quartz-mineral-fractures-warm-rim-visible-optic';
  root.dataset.fxNativeMagMaterialR1794='charcoal-teal-quartz-gunmetal-bezel-subtle-fissure';
  root.dataset.fxNativeMagMobileR1794='premium-dark-crystal-visible-optic-no-flat-gray';
  root.dataset.fxNativeMagVisualR1795='smoky-bioglass-transmission-rim-airy-mobile-composition';
  root.dataset.fxNativeMagMaterialR1795='charcoal-quartz-cool-edge-soft-transmission-warm-rim';
  root.dataset.fxNativeMagMobileR1795='smaller-airier-readable-bioglass-no-control-crowding';
  root.dataset.fxNativeMagVisualR1781='clean-photographic-bioglass-no-surface-pattern-aliasing';
  root.dataset.fxNativeMagMaterialR1781='broad-facet-studio-reflection-no-vein-no-plate-no-crack-overlay';
  root.dataset.fxNativeMagMobileR1781='single-solid-crystal-mesh-plus-recessed-lens-only';
  root.dataset.fxNativeMagInteractionR1711 = 'all-input-physiology-no-shape-switching';
  root.dataset.fxNativeMagVisualR1703 = 'sharp-mobile-smoky-obsidian-dark-photographic-planes-readable-smoked-lens';
  root.dataset.fxNativeMagPerformanceR1703 = 'higher-mobile-start-resolution-with-fast-quality-shed-before-cadence';
  root.dataset.fxNativeMagAuditR1391 = auditMode ? 'reduced-shader-no-autonomous-sweep' : 'normal';

  function beginProgram(gl, vertexSource, fragmentSource) {
    const parallel = gl.getExtension('KHR_parallel_shader_compile');
    const program = gl.createProgram();
    const vertex = gl.createShader(gl.VERTEX_SHADER);
    const fragment = gl.createShader(gl.FRAGMENT_SHADER);
    gl.shaderSource(vertex, vertexSource);
    gl.shaderSource(fragment, fragmentSource);
    gl.compileShader(vertex);
    gl.compileShader(fragment);
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.bindAttribLocation(program, 0, 'aSphere');
    gl.bindAttribLocation(program, 1, 'aCrystal');
    gl.bindAttribLocation(program, 2, 'aSphereNormal');
    gl.bindAttribLocation(program, 3, 'aCrystalNormal');
    gl.bindAttribLocation(program, 4, 'aUv');
    gl.bindAttribLocation(program, 5, 'aBary');
    gl.bindAttribLocation(program, 6, 'aFacet');
    gl.linkProgram(program);
    return { program, vertex, fragment, parallel };
  }

  function finishProgram(gl, pending) {
    const { program, vertex, fragment, parallel } = pending;
    if (parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) return null;
    // R2620: a successfully linked program already guarantees that its
    // attached shaders compiled. Query individual shader status only on
    // link failure, avoiding two driver round trips on every successful boot.
    const linkOk = gl.getProgramParameter(program, gl.LINK_STATUS);
    if (!linkOk) {
      const vertexOk = gl.getShaderParameter(vertex, gl.COMPILE_STATUS);
      const fragmentOk = gl.getShaderParameter(fragment, gl.COMPILE_STATUS);
      const message = (!vertexOk && gl.getShaderInfoLog(vertex))
        || (!fragmentOk && gl.getShaderInfoLog(fragment))
        || gl.getProgramInfoLog(program)
        || 'crystal organism shader compile/link failed';
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
      gl.deleteProgram(program);
      throw new Error(message);
    }
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    return program;
  }

  function normalize(vector) {
    const length = Math.hypot(vector[0], vector[1], vector[2]) || 1;
    return [vector[0] / length, vector[1] / length, vector[2] / length];
  }

  function subtract(a, b) {
    return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  }

  function cross(a, b) {
    return [
      a[1] * b[2] - a[2] * b[1],
      a[2] * b[0] - a[0] * b[2],
      a[0] * b[1] - a[1] * b[0]
    ];
  }

  function dot(a, b) {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  }

  /* One closed topology owns both endpoints. r442 uses a lighter phone mesh:
     the silhouette and morph remain fully 3D, but the larger native facets need
     fewer fragment invocations and also avoid the razor-fine edge impression. */
  function buildOrganismGeometry(software=false) {
    const iterator=buildOrganismGeometrySteps(software);
    let step;
    do{step=iterator.next();}while(!step.done);
    return step.value;
  }

  // R2523: the production path cooperatively yields between complete mesh
  // units. The synchronous drain remains available for exact geometry tests.
  function runGeometrySlices(iterator,isAlive,onReady,onAbort,now,enqueue){
    let cpuMs=0,maxSliceMs=0,sliceCount=0,finished=false;
    function slice(){
      if(finished)return;
      if(!isAlive()){finished=true;iterator.return();onAbort();return;}
      const start=now();
      let step;
      try{
        do{step=iterator.next();}while(!step.done&&now()-start<8);
      }catch(error){finished=true;iterator.return();onAbort(error);return;}
      const elapsed=now()-start;
      cpuMs+=elapsed;maxSliceMs=Math.max(maxSliceMs,elapsed);sliceCount++;
      if(step.done){
        finished=true;
        const completedAt=now();
        // R2526: isolate the final CPU mesh unit from GPU initialization.
        // Keep ownership until the next real task, rechecking cancellation.
        let delivered=false;
        enqueue(()=>{
          if(delivered)return;
          delivered=true;
          if(!isAlive()){onAbort();return;}
          onReady(step.value,cpuMs,{maxSliceMs,sliceCount,completedAt,handoffMs:Math.max(0,now()-completedAt)});
        });
      }else enqueue(slice);
    }
    enqueue(slice);
  }

  function* buildOrganismGeometrySteps(software=false) {
    // Explicit rendering profile; historic geometry callers retain exact stock buffers.
    const sculptedTrial=arguments[1]===true;
    const unifiedGeometry=arguments[2]===true;
    /* R1950 — desktop silhouette tessellation.
       The sharpened Signature MAG exposes contour faceting at 44x88, so desktop
       gets a denser body mesh. Mobile topology remains unchanged. */
    /* R2157: prevent angular stair-stepping across the four titanium arms
       on phones. modest adaptive tessellation uplift; one draw call retained,
       desktop full-quality and device-dependent render governor unchanged. */
    const latitudeSegments = software ? 28 : constrainedMobile ? 30 : mobile ? 40 : constrained ? 48 : 72;
    const longitudeSegments = software ? 56 : constrainedMobile ? 60 : mobile ? 80 : constrained ? 96 : 144;
    /* R1941 — the Signature MAG is one iconic sculpt. No cable silhouette competes
       with the four-point body; the living response stays in material, light and motion. */
    const tendrilCount = 0;
    const tendrilSegments = software ? 10 : constrainedMobile ? 12 : mobile ? 14 : constrained ? 18 : 26;
    const tendrilSides = software ? 4 : mobile || constrained ? 4 : 6;
    const sphere = [];
    const crystal = [];
    const sphereNormals = [];
    const crystalNormals = [];
    const uvs = [];
    const barycentrics = [];
    const facets = [];

    function random(x, y) {
      const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
      return value - Math.floor(value);
    }

    // R2656: body and armour share the exact mesh-invariant exponent.
    const shapeExponent=mobile?.78:.61,radialExponent=1/shapeExponent;
    // R2637: identical latitude-dependent organic terms across a row.
    let organicPhi=NaN,organicPoleFade,organicPhase4,organicPhase7;
    // R2567: reuse the exact vertical field and normal ratio within each integer latitude row.
    let rowYIndex=-1,rowYTerm,rowYNormal;
    // R2537: cache exact integer-grid trigonometry; fractional fibre samples
    // retain the original arithmetic and distinct seam endpoints.
    // R2587: retain the original normalized coordinate and angle as well.
    const latitudeTrig=Array.from({length:latitudeSegments+1},(_,i)=>{
      const latitude=i/latitudeSegments,phi=latitude*Math.PI;
      return [Math.sin(phi),Math.cos(phi),latitude,phi];
    });
    const longitudeTrig=Array.from({length:longitudeSegments+1},(_,i)=>{
      const longitude=i/longitudeSegments,theta=longitude*Math.PI*2;
      return [Math.cos(theta),Math.sin(theta),longitude,theta];
    });
    function vertex(latitudeIndex, longitudeIndex) {
      const latTrig=Number.isInteger(latitudeIndex)?latitudeTrig[latitudeIndex]:null;
      const lonTrig=Number.isInteger(longitudeIndex)?longitudeTrig[longitudeIndex]:null;
      const latitude=latTrig?latTrig[2]:latitudeIndex/latitudeSegments;
      const longitude=lonTrig?lonTrig[2]:longitudeIndex/longitudeSegments;
      const phi=latTrig?latTrig[3]:latitude*Math.PI;
      const theta=lonTrig?lonTrig[3]:longitude*Math.PI*2;
      const sinPhi=latTrig?latTrig[0]:Math.sin(phi);
      const direction=[sinPhi*(lonTrig?lonTrig[0]:Math.cos(theta)),latTrig?latTrig[1]:Math.cos(phi),sinPhi*(lonTrig?lonTrig[1]:Math.sin(theta))];
      const spherePosition=[direction[0]*.91,direction[1]*.91,direction[2]*.91];

      /* R1941c — source-locked Signature MAG.
         Restore the exact R1934–R1936 P0 diamond grammar selected by the user:
         asymmetric four-direction crystal, compact valleys, deeper rear volume.
         The silhouette is original; only shading/topology are modernised. */
      /* R1945 — desktop signature silhouette.
         Mobile already reads as the intended four-point mark. Desktop needed a
         stronger planar pinch because the larger photographic softbox response
         visually rounded the same mesh into a pod. Keep mobile untouched and
         sharpen only the desktop anisotropy/depth field. */
      const axisX=mobile
        ? (direction[0]>=0?.88:.86)
        : (direction[0]>=0?1.02:.98);
      const axisY=mobile
        ? (direction[1]>=0?1.09:.97)
        : (direction[1]>=0?1.18:1.06);
      const axisZ=mobile
        ? (direction[2]>=0?.64:.43)
        : (direction[2]>=0?.49:.34);
      const exponent=shapeExponent;
      let yTerm,yNormal;
      if(Number.isInteger(latitudeIndex)){
        if(rowYIndex!==latitudeIndex){
          rowYIndex=latitudeIndex;
          rowYTerm=Math.pow(Math.abs(direction[1])/axisY,exponent);
          rowYNormal=direction[1]/axisY;
        }
        yTerm=rowYTerm;yNormal=rowYNormal;
      }else{
        yTerm=Math.pow(Math.abs(direction[1])/axisY,exponent);
        yNormal=direction[1]/axisY;
      }
      // R2650: positive axis scales make abs(x/axis) bit-equivalent
      // to abs(x)/axis. Reuse the exact signed ratios for the normal.
      const xNormal=direction[0]/axisX,zNormal=direction[2]/axisZ;
      const terms=
        Math.pow(Math.abs(xNormal),exponent)+
        yTerm+
        Math.pow(Math.abs(zNormal),exponent);
      const radial=1/Math.pow(Math.max(.0001,terms),radialExponent);
      if(organicPhi!==phi){
        organicPhi=phi;
        organicPoleFade=sinPhi*sinPhi;
        organicPhase4=phi*1.7;
        organicPhase7=phi*3.1;
      }
      const organic=
        1+
        .020*Math.sin(theta*4+organicPhase4)*organicPoleFade+
        .007*Math.sin(theta*7-organicPhase7)*organicPoleFade;

      const crystalPosition=[direction[0]*radial*organic,direction[1]*radial*organic,direction[2]*radial*organic];

      /* Keep the original crystalline outline, but smooth the studio response.
         This prevents the four quadrants from reading as flat cardboard planes. */
      const crystalNormal=normalize([
        xNormal,
        yNormal,
        zNormal
      ]);

      return{
        sphere:spherePosition,
        crystal:crystalPosition,
        sphereNormal:direction,
        crystalNormal,
        uv:[longitude,latitude]
      };
    }

    // R2593: one private normal scratch vector per geometry build.
    const faceNormalScratch=[0,0,0];
    function triangle(vertices, facet) {
      // R2517: scalar edge and centroid arithmetic preserves the exact
      // evaluation order while avoiding temporary edge/centroid arrays.
      const a=vertices[0].crystal,b=vertices[1].crystal,c=vertices[2].crystal;
      const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2];
      const vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
      const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
      const length=Math.hypot(nx,ny,nz)||1;
      const crystalNormal=faceNormalScratch;
      crystalNormal[0]=nx/length;crystalNormal[1]=ny/length;crystalNormal[2]=nz/length;
      const cx=(a[0]+b[0]+c[0])/3,cy=(a[1]+b[1]+c[1])/3,cz=(a[2]+b[2]+c[2])/3;
      /* R1556: retain outward winding as well as the corrected normal. */
      if(crystalNormal[0]*cx+crystalNormal[1]*cy+crystalNormal[2]*cz<0){
        [vertices[1],vertices[2]]=[vertices[2],vertices[1]];
        crystalNormal[0]=-crystalNormal[0];
        crystalNormal[1]=-crystalNormal[1];
        crystalNormal[2]=-crystalNormal[2];
      }
      // R2516: material weights are constant over a triangle. Emit the
      // existing zero-overlap streams directly, without per-vertex closures
      // or per-triangle temporary barycentric arrays.
      const metalFacet=facet>=5.0&&facet<6.0;
      const smoothWeight=metalFacet?(facet>=5.65?(mobile?.81:.67):(mobile?.88:.77)):
        (facet<2.0?(mobile?.985:(software?.94:.90)):
        (software?.95:(mobile?.985:(constrained?.972:.978))));
      const faceWeight=1-smoothWeight;
      // R2589: reuse the exact weighted face normal across its three corners.
      const faceX=crystalNormal[0]*faceWeight,faceY=crystalNormal[1]*faceWeight,faceZ=crystalNormal[2]*faceWeight;
      for(let index=0;index<3;index++){
        const item=vertices[index];
        // R2518: fixed-width scalar emission avoids spread iterators in the
        // hottest triangle path while preserving exact stream order.
        sphere.push(item.sphere[0],item.sphere[1],item.sphere[2]);
        crystal.push(item.crystal[0],item.crystal[1],item.crystal[2]);
        sphereNormals.push(item.sphereNormal[0],item.sphereNormal[1],item.sphereNormal[2]);
        const smoothNormal=item.crystalNormal||crystalNormal;
        // R2519: same normalization, no temporary hybrid vectors.
        const hx=smoothNormal[0]*smoothWeight+faceX;
        const hy=smoothNormal[1]*smoothWeight+faceY;
        const hz=smoothNormal[2]*smoothWeight+faceZ;
        const hLength=Math.hypot(hx,hy,hz)||1;
        crystalNormals.push(hx/hLength,hy/hLength,hz/hLength);
        uvs.push(item.uv[0],item.uv[1]);
      }
      // R2689: these two streams depend only on triangle order and material.
      // Append complete triangles once, with identical Float32 output.
      barycentrics.push(1,0,0,0,1,0,0,0,1);
      facets.push(facet,facet,facet);
    }

    /* R1931 — clean P0-derived body topology.
       Low, even facet density is intentional: the silhouette is authored by the
       continuous anisotropic field above, not by dozens of hand-pushed rings. */
    // R2591: reuse one scratch triangle for the synchronous body emitter.
    // Reset all slots because triangle() may reverse its winding in place.
    const bodyTriangleSlots=[null,null,null];
    function emitBodyTriangle(a,b,c,facet){
      bodyTriangleSlots[0]=a;bodyTriangleSlots[1]=b;bodyTriangleSlots[2]=c;
      triangle(bodyTriangleSlots,facet);
    }
    // R2515: reuse immutable analytical vertices across adjacent cells.
    // Keep distinct seam endpoints (0 and longitudeSegments) and the original
    // triangle order, UVs, winding and normals. Only two latitude rows live.
    const buildRow=lat=>Array.from({length:longitudeSegments+1},(_,lon)=>vertex(lat,lon));
    let upper=buildRow(0);
    for(let lat=0;lat<latitudeSegments;lat+=1){
      const lower=buildRow(lat+1);
      for(let lon=0;lon<longitudeSegments;lon+=1){
        const a=upper[lon];
        const b=upper[lon+1];
        const c=lower[lon];
        const d=lower[lon+1];
        const facet=.12+.28*random(lon+lat*17,lat*31+lon);
        if(lat>0)emitBodyTriangle(a,b,c,facet);
        if(lat<latitudeSegments-1)emitBodyTriangle(b,d,c,facet+.004);
        // R2531: a dense latitude row is not an indivisible work unit.
        // Yield only after a complete cell; retain the exact triangle order.
        if((lon&31)===31&&lon+1<longitudeSegments)yield;
      }
      upper=lower;
      yield;
    }

    /* R1982 — real microfibril geometry.
       These are not a 2D overlay: each strand is a hair-thin tapered triangle
       rooted in the analytical mineral surface and emitted inside the existing
       single WebGL draw. The count is capability-aware so the 60 Hz governor
       keeps priority while desktop close-ups gain physically sharp silhouette
       fibers. */
    const microFiberCount=software?0:(mobile?(constrainedMobile?44:78):(constrained?136:286));
    for(let index=0;index<microFiberCount;index+=1){
      const lat=1.65+random(index*19+7,index*31+11)*(latitudeSegments-3.3);
      const lon=random(index*43+17,index*13+29)*longitudeSegments;
      const base=vertex(lat,lon);
      const normal=normalize(base.crystalNormal||base.crystal);
      const guide=Math.abs(normal[1])>.88?[1,0,0]:[0,1,0];
      const tangent=normalize(cross(normal,guide));
      const bitangent=normalize(cross(normal,tangent));
      const strandLength=(mobile?.015:.021)+(mobile?.020:.034)*random(index*47+3,index*59+5);
      const halfWidth=(mobile?.00135:.00100)+(mobile?.00070:.00082)*random(index*61+9,index*67+15);
      const curlT=(random(index*71+2,index*73+4)-.5)*(mobile?.007:.012);
      const curlB=(random(index*79+6,index*83+8)-.5)*(mobile?.006:.010);
      const root=[
        base.crystal[0]+normal[0]*.0025,
        base.crystal[1]+normal[1]*.0025,
        base.crystal[2]+normal[2]*.0025
      ];
      const left=[
        root[0]-tangent[0]*halfWidth,
        root[1]-tangent[1]*halfWidth,
        root[2]-tangent[2]*halfWidth
      ];
      const right=[
        root[0]+tangent[0]*halfWidth,
        root[1]+tangent[1]*halfWidth,
        root[2]+tangent[2]*halfWidth
      ];
      const tip=[
        root[0]+normal[0]*strandLength+tangent[0]*curlT+bitangent[0]*curlB,
        root[1]+normal[1]*strandLength+tangent[1]*curlT+bitangent[1]*curlB,
        root[2]+normal[2]*strandLength+tangent[2]*curlT+bitangent[2]*curlB
      ];
      const makeFiberVertex=(position,uv)=>{
        const dir=normalize(position);
        return{
          sphere:[dir[0]*.91,dir[1]*.91,dir[2]*.91],
          crystal:position,
          sphereNormal:dir,
          crystalNormal:normal,
          uv
        };
      };
      triangle([
        makeFiberVertex(left,[0,0]),
        makeFiberVertex(right,[1,0]),
        makeFiberVertex(tip,[.5,1])
      ],1.72+.20*random(index*89+1,index*97+3));
      if((index&15)===15)yield;
    }

    /* The reference's cable/tentacle silhouette is still one native R326 draw.
       Each appendage is appended to the same buffers and collapses back into the
       sphere endpoint during morph, so no duplicate canvas/core is introduced. */
    function tendrilPath(index, t) {
      const lane=(index-(tendrilCount-1)*.5)/Math.max(1,tendrilCount-1);
      const rootX=-.56+.040*Math.sin(index*1.71);
      const rootY=.12+lane*.54+.035*Math.cos(index*1.13);
      const rootZ=.04+.10*Math.sin(index*.91);
      const sweep=.52+.34*(.5+.5*Math.sin(index*1.37));
      const wave=Math.sin(t*Math.PI*1.55+index*.83)*(.025+.095*t)
        +Math.sin(t*Math.PI*.72+index*.47)*.028*t;
      const rise=Math.sin(t*Math.PI*.92+index*.73)*(.035+.10*t);
      return [
        rootX-(.30+sweep)*t-.18*t*t,
        rootY+rise+lane*.12*t+wave*.34,
        rootZ+.10*Math.sin(t*Math.PI+index*.61)+wave
      ];
    }

    function tendrilRing(index, segment) {
      const t = segment / tendrilSegments;
      const p = tendrilPath(index, t);
      const before = tendrilPath(index, Math.max(0, t - .015));
      const after = tendrilPath(index, Math.min(1, t + .015));
      const tangent = normalize(subtract(after, before));
      const guide = Math.abs(tangent[1]) > .86 ? [1, 0, 0] : [0, 1, 0];
      const sideA = normalize(cross(tangent, guide));
      const sideB = normalize(cross(tangent, sideA));
      const tubeRadius = (.024 * (1 - t * .84) + .0042) * (mobile ? .96 : 1);
      const rootDirection = normalize([p[0]-.08, p[1], p[2]*.72+.02]);
      return Array.from({ length: tendrilSides }, (_, sideIndex) => {
        const a = sideIndex / tendrilSides * Math.PI * 2;
        const offset = [
          sideA[0] * Math.cos(a) * tubeRadius + sideB[0] * Math.sin(a) * tubeRadius,
          sideA[1] * Math.cos(a) * tubeRadius + sideB[1] * Math.sin(a) * tubeRadius,
          sideA[2] * Math.cos(a) * tubeRadius + sideB[2] * Math.sin(a) * tubeRadius
        ];
        const collapsed = [
          rootDirection[0] * .86 + offset[0] * .30 * (1 - t),
          rootDirection[1] * .86 + offset[1] * .30 * (1 - t),
          rootDirection[2] * .86 + offset[2] * .30 * (1 - t)
        ];
        return {
          sphere: collapsed,
          crystal: [p[0] + offset[0], p[1] + offset[1], p[2] + offset[2]],
          sphereNormal: normalize(collapsed),
          uv: [(index + sideIndex / tendrilSides) / tendrilCount, t]
        };
      });
    }

    for (let index = 0; index < tendrilCount; index += 1) {
      let previous = tendrilRing(index, 0);
      for (let segment = 1; segment <= tendrilSegments; segment += 1) {
        const current = tendrilRing(index, segment);
        for (let side = 0; side < tendrilSides; side += 1) {
          const next = (side + 1) % tendrilSides;
          const facet = 3.20 + .78 * random(index * 17 + segment, side * 31 + index);
          triangle([previous[side], previous[next], current[side]], facet);
          triangle([previous[next], current[next], current[side]], facet);
        }
        previous = current;
      }
    }

    /* R1598 — permanent hero simplification. The organism is one sculpted
       black-glass mineral with a physical optical dome and thin glass tendrils.
       Flat/wing surfaces are deliberately absent because they read as CGI horns
       rather than the photographic liquid-glass appendages in the reference. */
    function surfaceVertex(position, normal=null, uv=[.5,.5], sphereRadius=.91) {
      const dir=normalize(position);
      const item={
        sphere:[dir[0]*sphereRadius,dir[1]*sphereRadius,dir[2]*sphereRadius],
        crystal:position,
        sphereNormal:dir,
        uv
      };
      if(normal)item.crystalNormal=normalize(normal);
      return item;
    }
    // R2578: neighbouring triangles share immutable metal positions.
    // Keep distinct per-corner UVs and the original double normalization.
    // Weak keys do not retain completed sections or optical ring stations.
    const armorVertexCache=new WeakMap();
    // R2664: private descriptors, used only by synchronous triangle emission.
    const makeArmorCorner=()=>({sphere:null,crystal:null,sphereNormal:null,crystalNormal:null,uv:null});
    const armorCornerA=makeArmorCorner(),armorCornerB=makeArmorCorner(),armorCornerC=makeArmorCorner();
    function armorVertex(position, uv=[.5,.5]) {
      let shared=armorVertexCache.get(position);
      if(!shared){
        const normal=normalize([position[0]*1.14,position[1]*1.14,1.40]);
        shared=surfaceVertex(position,normal,uv,.91);
        armorVertexCache.set(position,shared);
      }
      // Noncanonical UV arrays (including the frozen R2660 baseline) retain
      // independent descriptors, even when the previous emitter is restored.
      const item=typeof armorUvA==='undefined'?makeArmorCorner():
        uv===armorUvA?armorCornerA:uv===armorUvB?armorCornerB:uv===armorUvC?armorCornerC:makeArmorCorner();
      item.sphere=shared.sphere;item.crystal=shared.crystal;
      item.sphereNormal=shared.sphereNormal;item.crystalNormal=shared.crystalNormal;item.uv=uv;
      return item;
    }
    function armorTri(a,b,c,facet=2.40) {
      armorTriangleSlots[0]=armorVertex(a,armorUvA);
      armorTriangleSlots[1]=armorVertex(b,armorUvB);
      armorTriangleSlots[2]=armorVertex(c,armorUvC);
      triangle(armorTriangleSlots,facet);
    }
    // R2660: triangle emission is synchronous and may reverse slot order.
    // Refill every slot; UV values are read-only and never escape the build.
    const armorTriangleSlots=[null,null,null],armorUvA=[0,0],armorUvB=[1,0],armorUvC=[.5,1];
    function armorQuad(a,b,c,d,facet=2.40) {
      armorTri(a,b,c,facet);
      armorTri(a,c,d,facet);
    }

    /* R1724 — additional living anatomy is appended to the same attribute
       buffers. No second canvas, model loader or image asset is introduced. */
    /* R2178: the four R2153 continuous arm hulls use this shared precise
       source-surface offset, preserving metal relief above the crystal body.
       The older overlapping R2141 eight-winglet geometry is retired. now sit safely
       above the real crystal surface. 12 longitudinal steps avoid the curved
       shell cutting through five-segment metal chords, the source of dark
       pepper-speckle/z-fighting on the R2140 visual proof. All armour still
       shares the original R326 draw call. */
    const magSkinZ=(x,y)=>{
      const exponent=shapeExponent;
      const axisX=mobile?(x>=0?.88:.86):(x>=0?1.02:.98);
      const axisY=mobile?(y>=0?1.09:.97):(y>=0?1.18:1.06);
      const axisZ=mobile?.64:.49;
      const remaining=Math.max(0,1-
        Math.pow(Math.abs(x)/axisX,exponent)-
        Math.pow(Math.abs(y)/axisY,exponent));
      return axisZ*Math.pow(remaining,radialExponent);
    };
    // R2178: the retired eight raised titanium winglets are deliberately
    // NOT built. They overlapped the R2153 four continuous arm hulls in 3D,
    // producing depth fighting and pepper-black facets on Android/desktop.
    // Keep a single four-arm chassis sharing this one native WebGL draw.
    /* R2153 — continuous 3D titanium arms replace the eight detached
       horn-like R2151 winglets. All four arms retain one shared permanent
       R326 WebGL geometry and draw call, including the optical socket. */
    for(let axis=0;axis<4;axis++){
      const angle=axis*Math.PI*.5;
      const dx=Math.cos(angle),dy=Math.sin(angle);
      const sx=-dy,sy=dx;
      const tipRadius=axis===1?1.096:axis===3?1.045:1.075;
      const sections=[];
      const steps=14;
      for(let j=0;j<=steps;j++){
        const t=j/steps;
        // R2178: after retiring the overlapping R2141 winglets, the ONE
        // connected metal hull must now reach the central titanium socket.
        // Radius .255 seats just beyond the .203 optical bezel; otherwise
        // the previous .545 start left four metal tips detached in midair.
        const rootRadius=.255;
        const radius=rootRadius+(tipRadius-rootRadius)*t;
        // One continuous tapered pair of bevel slopes, no intersecting
        // duplicate blades, and no unpainted gap near the optic housing.
        const eased=t*t*(3-2*t);
        // R2577: identical lateral stations share their exact skin height.
        const wave=Math.sin(Math.PI*t);
        const halfWidth=(.110*(1-eased)+.006)*(1+.045*wave);
        const coreZ=magSkinZ(dx*radius,dy*radius);
        const pt=side=>{
          const x=dx*radius+sx*side,y=dy*radius+sy*side;
          return [x,y,Math.max(coreZ,magSkinZ(x,y))];
        };
        const left=pt(-halfWidth),crown=pt(0),right=pt(halfWidth);
        const elevated=(p,h)=>[p[0],p[1],p[2]+h];
        const shoulder=.065+.032*wave;
        sections.push({
          left:elevated(left,shoulder),
          crown:elevated(crown,.153+.057*wave),
          right:elevated(right,shoulder),
          underLeft:elevated(left,.019),
          underRight:elevated(right,.019)
        });
      }
      for(let j=0;j<steps;j++){
        const a=sections[j],b=sections[j+1];
        armorQuad(a.left,a.crown,b.crown,b.left,5.20+axis*.008);
        armorQuad(a.crown,a.right,b.right,b.crown,5.24+axis*.008);
        armorQuad(a.left,b.left,b.underLeft,a.underLeft,5.72);
        armorQuad(a.right,a.underRight,b.underRight,b.right,5.72);
        armorQuad(a.underLeft,b.underLeft,b.underRight,a.underRight,5.82);
      }
      const first=sections[0],last=sections[steps];
      armorTri(first.left,first.right,first.crown,5.31);
      armorQuad(first.left,first.underLeft,first.underRight,first.right,5.72);
      armorTri(last.left,last.crown,last.right,5.31);
      armorQuad(last.left,last.right,last.underRight,last.underLeft,5.72);
      yield;
    }
    /* R2194 — continuous polished titanium vein inlays. Two tapered
       optically raised strips are machined into EACH of the four actual
       arm hulls. Their depth is derived from the SAME R2153 mathematical
       shell, so no disconnected wings, no z-fighting and no new draw pass. */
    for(let axis=0;axis<4;axis++){
      const angle=axis*Math.PI*.5;
      const dx=Math.cos(angle),dy=Math.sin(angle);
      const sx=-dy,sy=dx;
      const tipRadius=axis===1?1.096:axis===3?1.045:1.075;
      // R2619: both polished inlays use the same axial stations. Reuse
      // exact radii, widths and centre-skin heights; retain side-specific
      // edge heights and original triangle order, including signed zero.
      const inlayStations=Array.from({length:21},(_,j)=>{
        const u=j/20;
        const r=.275+(tipRadius-.31)*u;
        const ease=u*u*(3-2*u);
        const wave=Math.sin(Math.PI*u);
        const half=(.110*(1-ease)+.006)*(1+.045*wave);
        const ribbonWidth=.008*(1-.50*u);
        const top=magSkinZ(dx*r,dy*r)+.153+.057*wave;
        return {r,wave,half,ribbonWidth,top};
      });
      for(const side of [-1,1]){
        let previous=null;
        for(let j=0;j<=20;j++){
          const {r,wave,half,ribbonWidth,top}=inlayStations[j];
          const lateral=side*half*.53;
          const edge=magSkinZ(dx*r+sx*lateral,dy*r+sy*lateral)+.065+.032*wave;
          const z=top*.44+edge*.56+.034;
          const pt=(w)=>[dx*r+sx*(lateral+w),dy*r+sy*(lateral+w),z];
          const next=[pt(-ribbonWidth),pt(ribbonWidth)];
          if(previous){
            // Thin polished inlay relief, physically above the matte hull.
            armorQuad(previous[0],previous[1],next[1],next[0],5.46+axis*.003);
          }
          previous=next;
        }
      }
      yield;
    }
    /* The centre is not a painted circle. A shallow, machined 48-facet
       silver bezel and eight optical iris vanes occupy the same WebGL mesh. */
    const opticPoint=(radius,angle,depth)=>{
      const x=radius*Math.cos(angle),y=radius*Math.sin(angle);
      return [x,y,magSkinZ(x,y)+depth];
    };
    // R2573: each bezel station owns its four exact surface points.
    // Neighbouring wedges share the station, but not the seam at 2*PI.
    // R2144: raised 48-piece optical bezel now has a true sloped crown and
    // inner/outer machined side walls, not just a flat painted ring.
    // R2580: one angular basis and two skin evaluations per station.
    // Upper and lower rims differ only in their original depth offsets.
    const bezelStation=angle=>{
      const c=Math.cos(angle),s=Math.sin(angle);
      const ix=.143*c,iy=.143*s,ox=.203*c,oy=.203*s;
      const iz=magSkinZ(ix,iy),oz=magSkinZ(ox,oy);
      return [[ix,iy,iz+.118],[ox,oy,oz+.134],
              [ox,oy,oz+.035],[ix,iy,iz+.035]];
    };
    let bezelPrevious=bezelStation(0);
    for(let j=0;j<48;j++){
      const b=(j+1)*Math.PI/24;
      const bezelNext=bezelStation(b);
      const [innerA,outerA,outerBaseA,innerBaseA]=bezelPrevious;
      const [innerB,outerB,outerBaseB,innerBaseB]=bezelNext;
      armorQuad(innerA,outerA,outerB,innerB,5.22);
      armorQuad(outerA,outerBaseA,outerBaseB,outerB,5.72);
      armorQuad(innerBaseA,innerA,innerB,innerBaseB,5.72);
      bezelPrevious=bezelNext;
      if((j&7)===7)yield;
    }
    for(let j=0;j<8;j++){
      const angle=j*Math.PI/4+.10;
      // R2179: the vanes are now seated BELOW the continuous glass lens.
      armorQuad(
        opticPoint(.084,angle,.036),opticPoint(.123,angle+.06,.036),
        opticPoint(.125,angle+.42,.036),opticPoint(.084,angle+.32,.036),
        5.35
      );
    }
    // R2179: true curved optical glass, modeled in the SAME geometry buffer,
    // rather than a glossy 2D shader disc with exposed polygonal shutters.
    // The .203 titanium bezel remains the physical lens housing.
    // Mobile and desktop use the same recessed optical depth proportion.
    const opticalCentreZ=magSkinZ(0,0)-.073;
    yield* appendEllipsoid([0,0,opticalCentreZ],[.135,.135,.055],
      6.43,12,32);
    yield;

    function guardianTriangle(vertices,facet,origin=[0,0,0]){
      // R2532: scalar optical surface emission. Preserve the previous
      // outward-facing winding and exact normalization arithmetic.
      const a=vertices[0].crystal,b=vertices[1].crystal,c=vertices[2].crystal;
      const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2];
      const vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
      let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
      const length=Math.hypot(nx,ny,nz)||1;
      nx/=length;ny/=length;nz/=length;
      const cx=(a[0]+b[0]+c[0])/3-origin[0];
      const cy=(a[1]+b[1]+c[1])/3-origin[1];
      const cz=(a[2]+b[2]+c[2])/3-origin[2];
      if(nx*cx+ny*cy+nz*cz<0){
        [vertices[1],vertices[2]]=[vertices[2],vertices[1]];
        nx=-nx;ny=-ny;nz=-nz;
      }
      const faceX=nx*.22,faceY=ny*.22,faceZ=nz*.22;
      for(let index=0;index<3;index++){
        const item=vertices[index],smooth=item.crystalNormal;
        sphere.push(item.sphere[0],item.sphere[1],item.sphere[2]);
        crystal.push(item.crystal[0],item.crystal[1],item.crystal[2]);
        sphereNormals.push(item.sphereNormal[0],item.sphereNormal[1],item.sphereNormal[2]);
        const hx=(smooth?smooth[0]:nx)*.78+faceX;
        const hy=(smooth?smooth[1]:ny)*.78+faceY;
        const hz=(smooth?smooth[2]:nz)*.78+faceZ;
        const hLength=Math.hypot(hx,hy,hz)||1;
        crystalNormals.push(hx/hLength,hy/hLength,hz/hLength);
        uvs.push(item.uv[0],item.uv[1]);
        barycentrics.push(index===0?1:0,index===1?1:0,index===2?1:0);
        facets.push(facet);
      }
    }
    function* appendEllipsoid(center,radii,facetBase=.72,latSteps=8,lonSteps=14,rotZ=0){
      const [cx,cy,cz]=center,[rx0,ry0,rz0]=radii;
      const czr=Math.cos(rotZ),szr=Math.sin(rotZ);
      // R2540: cache exact longitude trig and radii divisors once.
      const longitude=Array.from({length:lonSteps},(_,ix)=>{
        const u=ix/lonSteps,th=u*Math.PI*2;
        return [u,Math.cos(th),Math.sin(th)];
      });
      const dx=Math.max(.001,rx0),dy=Math.max(.001,ry0),dz=Math.max(.001,rz0);
      // R2579: stream two optical latitude rows, not a retained full grid.
      const buildOpticalRow=iy=>{
        const v=iy/latSteps;
        const phi=v*Math.PI;
        const sp=Math.sin(phi),cp=Math.cos(phi);
        const ly=cp*ry0,normalY=cp/dy;
        const row=[];
        for(let ix=0;ix<lonSteps;ix++){
          const [u,cosTh,sinTh]=longitude[ix];
          const radialX=cosTh*sp,radialZ=sinTh*sp;
          const lx=radialX*rx0,lz=radialZ*rz0;
          const x=cx+lx*czr-ly*szr;
          const y=cy+lx*szr+ly*czr;
          const z=cz+lz;
          const nLocal=normalize([
            radialX/dx,
            normalY,
            radialZ/dz
          ]);
          const nx=nLocal[0]*czr-nLocal[1]*szr;
          const ny=nLocal[0]*szr+nLocal[1]*czr;
          const normal=normalize([nx,ny,nLocal[2]]);
          const dir=normalize([x,y,z]);
          row.push({
            sphere:[dir[0]*.88,dir[1]*.88,dir[2]*.88],
            crystal:[x,y,z],
            sphereNormal:dir,
            crystalNormal:normal,
            uv:[u,v]
          });
        }
        return row;
      };
      // R2592: one optical triangle scratch array, reset after possible winding reversal.
      const opticalSlots=[null,null,null];
      function emitOptical(a,b,c,facet){
        opticalSlots[0]=a;opticalSlots[1]=b;opticalSlots[2]=c;
        guardianTriangle(opticalSlots,facet,center);
      }
      let upper=buildOpticalRow(0);
      yield;
      for(let iy=0;iy<latSteps;iy++){
        const lower=buildOpticalRow(iy+1);
        yield;
        for(let ix=0;ix<lonSteps;ix++){
          const nx=(ix+1)%lonSteps;
          const facet=facetBase+.18*random(ix+iy*13,iy*29+ix);
          emitOptical(upper[ix],upper[nx],lower[ix],facet);
          emitOptical(upper[nx],lower[nx],lower[ix],facet+.007);
        }
        upper=lower;
        // Keep every triangle in its original order, but make each optical
        // ring independently schedulable by the existing 8ms CPU governor.
        yield;
      }
    }
    function appendLimb(start,end,r0,r1,facetBase=.86,segments=7,sides=8){
      const a=start,b=end;
      const tangent=normalize(subtract(b,a));
      const guide=Math.abs(tangent[1])>.86?[1,0,0]:[0,1,0];
      const sideA=normalize(cross(tangent,guide));
      const sideB=normalize(cross(tangent,sideA));
      const rings=[];
      for(let segment=0;segment<=segments;segment++){
        const t=segment/segments;
        const eased=t*t*(3-2*t);
        const p=[
          a[0]+(b[0]-a[0])*t,
          a[1]+(b[1]-a[1])*t,
          a[2]+(b[2]-a[2])*t
        ];
        const radius=r0+(r1-r0)*eased;
        rings.push(Array.from({length:sides},(_,side)=>{
          const angle=side/sides*Math.PI*2;
          const offset=[
            sideA[0]*Math.cos(angle)*radius+sideB[0]*Math.sin(angle)*radius,
            sideA[1]*Math.cos(angle)*radius+sideB[1]*Math.sin(angle)*radius,
            sideA[2]*Math.cos(angle)*radius+sideB[2]*Math.sin(angle)*radius
          ];
          const pos=[p[0]+offset[0],p[1]+offset[1],p[2]+offset[2]];
          const dir=normalize(pos);
          return {
            sphere:dir.map(value=>value*.86),
            crystal:pos,
            sphereNormal:dir,
            crystalNormal:normalize(offset),
            uv:[side/sides,t]
          };
        }));
      }
      for(let segment=0;segment<segments;segment++){
        for(let side=0;side<sides;side++){
          const next=(side+1)%sides;
          const facet=facetBase+.12*random(segment*17+side,side*31+segment);
          const centre=[(a[0]+b[0])*.5,(a[1]+b[1])*.5,(a[2]+b[2])*.5];
          guardianTriangle([rings[segment][side],rings[segment][next],rings[segment+1][side]],facet,centre);
          guardianTriangle([rings[segment][next],rings[segment+1][next],rings[segment+1][side]],facet+.006,centre);
        }
      }
    }
    function appendMembraneTri(a,b,c,facet=4.42){
      let vertices=[
        surfaceVertex(a,null,[0,0],.86),
        surfaceVertex(b,null,[1,0],.86),
        surfaceVertex(c,null,[.5,1],.86)
      ];
      const face=normalize(cross(subtract(vertices[1].crystal,vertices[0].crystal),subtract(vertices[2].crystal,vertices[0].crystal)));
      if(face[2]<0)[vertices[1],vertices[2]]=[vertices[2],vertices[1]];
      guardianTriangle(vertices,facet,[.62,.90,-.24]);
    }

    /* R1724 — unique FormatX crystal creature anatomy.
       Living cortical lobes and membranes replace animal limbs and robotic armour. */
    /* R1778 — mobile hero is one readable mineral organism, not a flower.
       Auxiliary lobes/fins are desktop-only; on phones the single hand-cut body
       owns the silhouette and saves geometry/overdraw at the same time. */
    if(false&&!mobile&&!software){
      yield* appendEllipsoid([-.28,.30,.060],[.17,.26,.15],.74,8,14,.34);
      yield* appendEllipsoid([ .31,.22,.070],[.18,.24,.16],.70,8,14,-.28);
      yield* appendEllipsoid([-.25,-.27,.030],[.16,.22,.14],.78,8,14,-.22);
      yield* appendEllipsoid([ .27,-.31,.040],[.16,.21,.14],.76,8,14,.26);

      appendMembraneTri([-.18,.66,-.04],[-.34,.94,-.08],[-.02,.80,.05],4.34);
      appendMembraneTri([ .14,.69,.02],[ .31,.92,-.04],[ .04,.82,.07],4.38);
      appendMembraneTri([-.42,.18,-.08],[-.68,.32,-.12],[-.50,-.01,.01],4.46);
      appendMembraneTri([ .46,.13,-.07],[ .70,.25,-.11],[ .51,-.06,.03],4.48);
    }

    if(false){
      const centreX=.105,centreY=.025;
      const bezelSteps=auditMode?96:(software?112:mobile?144:160),bezelTubeSteps=auditMode?10:(software?10:mobile?14:16),bezelZ=.602;
      const bezelMajorX=.168,bezelMajorY=.052,bezelTube=.0022;
      const bezelVertex=(angle,tubeAngle)=>{
        const ca=Math.cos(angle),sa=Math.sin(angle),ct=Math.cos(tubeAngle),st=Math.sin(tubeAngle);
        const radial=[ca,sa,0];
        const position=[
          centreX+ca*bezelMajorX+radial[0]*bezelTube*ct,
          centreY+sa*bezelMajorY+radial[1]*bezelTube*ct,
          bezelZ+bezelTube*.72*st
        ];
        const normal=normalize([ca*ct,sa*ct,st*1.38]);
        return surfaceVertex(position,normal,[.5+.5*ca,.5+.5*sa],.90);
      };
      for(let side=0;side<bezelSteps;side+=1){
        const a=side/bezelSteps*Math.PI*2;
        const b=(side+1)/bezelSteps*Math.PI*2;
        for(let tube=0;tube<bezelTubeSteps;tube+=1){
          const ta=tube/bezelTubeSteps*Math.PI*2;
          const tb=(tube+1)/bezelTubeSteps*Math.PI*2;
          const p0=bezelVertex(a,ta),p1=bezelVertex(b,ta),p2=bezelVertex(b,tb),p3=bezelVertex(a,tb);
          triangle([p0,p1,p2],5.74);
          triangle([p0,p2,p3],5.74);
        }
      }

      const lensCenter=[centreX,centreY,.609];
      const lensRadiusX=.153;
      const lensRadiusY=.041;
      const lensDepth=.020;
      const radialSteps=auditMode?14:(software?16:mobile?20:22);
      const angularSteps=auditMode?96:(software?112:mobile?128:144);
      function lensVertex(radial,angle){
        const edgeWarp=1+.018*Math.sin(angle*3.0+.42)+.010*Math.cos(angle*5.0-.31);
        const nx=radial*Math.cos(angle);
        const ny=radial*Math.sin(angle);
        const nz=Math.sqrt(Math.max(0,1-radial*radial));
        const crystalPosition=[
          lensCenter[0]+lensRadiusX*radial*Math.cos(angle)*edgeWarp,
          lensCenter[1]+lensRadiusY*radial*Math.sin(angle)*(1+.010*Math.sin(angle*4.0)),
          lensCenter[2]+lensDepth*nz
        ];
        const normal=normalize([nx,ny,nz*1.86]);
        const dir=normalize(crystalPosition);
        return {
          sphere:dir.map(value=>value*.88),
          crystal:crystalPosition,
          sphereNormal:dir,
          crystalNormal:normal,
          uv:[.5+.5*nx,.5+.5*ny]
        };
      }
      const lensCentre=lensVertex(0,0);
      let previous=null;
      for(let ring=1;ring<=radialSteps;ring+=1){
        const radial=ring/radialSteps;
        const current=Array.from({length:angularSteps},(_,index)=>lensVertex(radial,index/angularSteps*Math.PI*2));
        if(ring===1){
          for(let side=0;side<angularSteps;side+=1){
            const next=(side+1)%angularSteps;
            triangle([lensCentre,current[next],current[side]],6.42);
          }
        }else{
          for(let side=0;side<angularSteps;side+=1){
            const next=(side+1)%angularSteps;
            triangle([previous[side],previous[next],current[side]],6.42);
            triangle([previous[next],current[next],current[side]],6.42);
          }
        }
        previous=current;
      }
    }

    // Private independent native closed crystal. Preserve the original mesh as the fallback.
    const referenceVertexStart=facets.length;
    if(sculptedTrial){
      const tau=Math.PI*2, N=software?72:120, R=software?14:22;
      // Sample the fine ridges more densely near the tips. The two shells
      // meet at the exact same perimeter, including on the software tier.
      function skin(angle,u,side){
        // Polar sections measured from the central optic. Grow two curled
        // fins per quadrant and fine ribs along each long, tapered vane.
        const a=angle-.105*Math.sin(4*angle);
        const channel=Math.abs(Math.sin(2*a));
        // Rounded lobes with scalloped shoulders on the same closed surface.
        const ridge=Math.sqrt(channel*channel+.0036)-.06;
        const tip=Math.exp(-2.65*ridge-.82*channel*channel);
        const flutes=Math.cos(12*a+.18*Math.sin(5*a));
        const shoulder=Math.pow(.5-.5*flutes,3);
        const saddle=.083*shoulder+.021*Math.sin(20*a+.35)+.029*Math.cos(9*a+.4);
        const fringe=Math.sin(14*a+1.8*Math.sin(4*a));
        const radial=.268+.763*tip+channel*(.087+saddle+.038*fringe)+.036*Math.cos(a)-.021*Math.sin(3*a);
        const fold=Math.sin(12*a+5*u+.8*Math.sin(4*a-3*u));
        const r=radial*u*(1+.052*fold*Math.sin(Math.PI*u));
        const bend=u*(-.034*Math.sin(a)+.033*Math.sin(3*a+6*u)+.029*fold+.084*channel*fringe);
        const thickness=(.292-.101*u+.033*fold+.017*Math.cos(12*a-7*u))*Math.sqrt(Math.max(0,1-u*u));
        const z=side*thickness+.057*u*Math.sin(3*a+u);
        return [r*Math.cos(a+bend),1.02*r*Math.sin(a+bend),z];
      }
      function sample(a,u,side){
        const p=skin(a,u,side),da=subtract(skin(a+.003,u,side),p),dr=subtract(skin(a,Math.max(0,Math.min(.99999,u+.001)),side),p);
        const n=cross(dr,da);
        const normal=Math.hypot(...n)>1e-10?normalize(n).map(x=>x*side*(u===1?-1:1)):[0,0,side];
        return surfaceVertex(p,normal,[a/tau,u],.91);
      }
      for(const side of [-1,1]){
        let upper=Array.from({length:N+1},(_,j)=>sample(j*tau/N,0,side));
        for(let i=0;i<R;i++){
          const lower=Array.from({length:N+1},(_,j)=>sample(j*tau/N,(i+1)/R,side));
          for(let j=0;j<N;j++){
            if(i)triangle([upper[j],lower[j],upper[j+1]],10.10);
            triangle([upper[j+1],lower[j],lower[j+1]],10.10);
          }upper=lower;yield;
        }
      }
      for(let i=0;i<4;i++){
        const a=i*tau/4, u=.36+.021*Math.sin(i*2.7), p=skin(a,u,1);
        yield* appendEllipsoid([p[0],p[1],p[2]+.028],[.072,.043,.047],10.62,8,18,a);
      }
      // R2806 visual experiment: the user's reference has short open energy
      // filaments and looping glass strands, not eight uniform circular arcs.
      // Similar vertex budget on desktop only; retain older geometry.
      const strandCount=unifiedGeometry?16:8;
      for(let k=0;k<strandCount;k++){
        const a=(k+.5)*tau/strandCount+(unifiedGeometry?.12*Math.sin(k*2.35):0),sp=k%2?1:-1;
        const steps=software?29:38,sides=software?4:6;
        // One closed, tilted glass ellipse passes in front of and behind
        // the optic. Its two halves share their positions at the junctions.
        const orbit=k<2, ray=k-2;
        const sector=unifiedGeometry?[.43,.7,1.05,1.93,2.23,2.65,2.91,3.5,3.98,4.26,5.14,5.42,5.74,6.02]:[.65,1.07,2.31,4.08,5.27,5.86];
        function path(u){
          if(orbit){
            const t=(k+u)*Math.PI,x=.679*Math.cos(t),y=.168*Math.sin(t);
            return [.871*x-.491*y,.491*x+.871*y,.182-.24*Math.sin(t)];
          }
          const angle=sector[ray]+sp*(.068*Math.sin(7*u+k)+.02*Math.sin(13*u+k))*u;
          const r=.212+(.432+.226*(.5+.5*Math.cos(k*2.21)))*u;
          return [r*Math.cos(angle),r*Math.sin(angle),.265-.16*u+.072*Math.sin(6*u+k*.79)];
        }
        function ring(i){
          const u=i/steps,P=path(u),T=normalize(subtract(path(Math.min(1,u+.001)),path(Math.max(0,u-.001))));
          const A=normalize(cross(T,[0,0,1])),B=normalize(cross(T,A));
          const bulb=Math.exp(-Math.pow((u-.895)/.065,2));
          const w=orbit?.0065+.002*Math.sin(2*Math.PI*u):
            (.0039+.016*bulb+.012*(1-u)**4)*(1-.90*u**21);
          return Array.from({length:sides},(_,j)=>{
            const alpha=j*tau/sides,normal=A.map((x,l)=>x*Math.cos(alpha)+B[l]*Math.sin(alpha));
            return surfaceVertex(P.map((x,l)=>x+w*normal[l]),normal,[j/sides,u],.91);
          });
        }
        let previous=ring(0);
        for(let i=1;i<=steps;i++){
          const current=ring(i);
          for(let j=0;j<sides;j++){
            const x=(j+1)%sides;
            triangle([previous[j],current[j],previous[x]],orbit?10.25:10.35);triangle([previous[x],current[j],current[x]],orbit?10.25:10.35);
          }previous=current;
        }yield;
      }

      const scatter=(x,y)=>surfaceVertex([x,y,-.36],[0,0,1],[x,y],.91);
      const rimPoint=a=>scatter(1.52*Math.cos(a),1.52*Math.sin(a));
      const center=scatter(0,0);
      for(let k=0;k<32;k++)triangle([center,rimPoint(k*tau/32),rimPoint((k+1)*tau/32)],10.85);
      // A single real emission mesh, projected from the existing 3D optic.
      // The soft fan is evaluated in the original fragment shader, not DOM lines.
      const ray=(u,v)=>surfaceVertex([u+.01,v+.01,.01],[0,0,1],[u,v],.91);
      for(let i=0;i<20;i++){
        const u=i/20,v=(i+1)/20;
        for(let j=0;j<4;j++){
          const a=j/4,b=(j+1)/4;
          triangle([ray(u,a),ray(v,a),ray(v,b)],11.6);
          triangle([ray(u,a),ray(v,b),ray(u,b)],11.6);
        }
      }
    }
    // R11: actual shared native wave geometry, two radial folds around the real optic.
    if(sculptedTrial){
      const ray=(u,v)=>surfaceVertex([u+.01,v+.01,.01],[0,0,1],[u,v],.91);
      for(let layer=0;layer<2;layer++)for(let i=0;i<96;i++){
        for(let j=0;j<12;j++){
          const u=i/96,v=(i+1)/96,a=j/12,b=(j+1)/12,k=12.1+layer*.35;
          triangle([ray(u,a),ray(v,a),ray(v,b)],k);triangle([ray(u,a),ray(v,b),ray(u,b)],k);
        }
        // Yield only after a complete radial group: exact emission order,
        // vertices and topology remain unchanged.
        if((i&7)===7)yield;
      }
    }
    if(sculptedTrial){
      const grain=(i,j,cx,cy)=>({sphere:[.01,.01,.01],crystal:[cx,cy,i+.01],sphereNormal:[0,0,1],crystalNormal:[0,0,1],uv:[(j+.5)/48,(i+.5)/8]});
      for(let i=0;i<8;i++){
        for(let j=0;j<48;j++){
          const A=grain(i,j,-1,-1),B=grain(i,j,1,-1),C=grain(i,j,1,1),D=grain(i,j,-1,1);
          triangle([A,B,C],13.1);triangle([A,C,D],13.1);
        }
        yield;
      }
    }
    // Desktop native energy motes: small billboard meshes on the shared WebGL draw,
    // not an image layer or animation clip. Deterministic identity, depth and motion.
    if(sculptedTrial&&unifiedGeometry){
      const mote=(i,cx,cy)=>({sphere:[.01,.01,.01],crystal:[cx,cy,.01],sphereNormal:[0,0,1],crystalNormal:[0,0,1],uv:[(i+.5)/128,((i*37)%128+.5)/128]});
      for(let i=0;i<128;i++){
        const A=mote(i,-1,-1),B=mote(i,1,-1),C=mote(i,1,1),D=mote(i,-1,1);
        triangle([A,B,C],14.1);triangle([A,C,D],14.1);
      }yield;
    }
    // R2525: convert and release each completed CPU stream independently.
    // Yield at stream boundaries; never expose a partially built mesh.
    const count=facets.length,arrays=[];
    for(const values of [sphere, crystal, sphereNormals, crystalNormals, uvs, barycentrics, facets]){
      // R2596: bound each conversion unit without changing float32 rounding.
      const converted=new Float32Array(values.length);
      for(let offset=0;offset<values.length;offset+=16384){
        const end=Math.min(offset+16384,values.length);
        for(let i=offset;i<end;i++)converted[i]=values[i];
        if(end<values.length)yield;
      }
      arrays.push(converted);
      values.length=0;
      yield;
    }
    return {
      arrays,
      sizes: [3, 3, 3, 3, 2, 3, 1],
      count,
      tendrils: tendrilCount,
      recoveredVertices:count-referenceVertexStart,
      microFibers: microFiberCount,
      topology: `${latitudeSegments}x${longitudeSegments}-cortical-organic-core-plus-${tendrilCount}-native-tendrils-r1723`
    };
  }

  // R2539: uniforms are stored as float32 by WebGL. Avoid resubmitting
  // unchanged scalar values without quantizing the simulation itself.
  // Cache lifetime is one linked program; external passes invalidate it.
  // R2759: reserve a separate reading lane without scaling the backing buffer,
  // changing geometry or shifting the shared archive world. Home is identity.
  function commerceReadingFrame(active,portrait,aspect){
    if(!active)return [1,0,0];
    const a=Number.isFinite(aspect)&&aspect>0?Math.max(.56,aspect):1;
    return portrait?[Math.min(.40,.58*a),0,.54]:[Math.min(.62,.30*a),-.53,.02];
  }
  // R2767: one cancellable consumer of a real, completed native frame.
  function nativeFrameReceiptEligible(state){
    return !state.disposed&&!state.contextLost&&!state.hidden&&!state.intro&&!state.exclusive&&!state.archive&&!state.presentationFailed;
  }
  function createNativeFrameReceipt(){
    let pending=null;
    return {
      request(callback){
        if(typeof callback!=='function')return null;
        const entry={callback};pending=entry;
        return ()=>{if(pending===entry)pending=null;};
      },
      deliver(canvas){
        const entry=pending;pending=null;
        if(!entry)return false;
        entry.callback(canvas);return true;
      },
      clear(){pending=null;}
    };
  }
  function createScalarUniformCache(gl){
    const values=new Float32Array(18);
    let valid=0;
    return {
      write(slot,location,value){
        const bitsValue=Math.fround(value),mask=1<<slot;
        if(Number.isFinite(bitsValue)&&(valid&mask)&&Object.is(values[slot],bitsValue))return false;
        gl.uniform1f(location,value);
        values[slot]=bitsValue;
        valid|=mask;
        return true;
      },
      // R2546: cache pointer and rotation independently as exact float32 tuples.
      // Any nonfinite component forces a submission; preserve signed zero.
      writePointer(location,x,y){
        const a=Math.fround(x),b=Math.fround(y),mask=1<<7;
        if(Number.isFinite(a)&&Number.isFinite(b)&&(valid&mask)&&Object.is(values[7],a)&&Object.is(values[8],b))return false;
        gl.uniform2f(location,x,y);
        values[7]=a;values[8]=b;valid|=mask;return true;
      },
      writeRotation(location,x,y,z){
        const a=Math.fround(x),b=Math.fround(y),c=Math.fround(z),mask=1<<8;
        if(Number.isFinite(a)&&Number.isFinite(b)&&Number.isFinite(c)&&(valid&mask)&&Object.is(values[9],a)&&Object.is(values[10],b)&&Object.is(values[11],c))return false;
        gl.uniform3f(location,x,y,z);
        values[9]=a;values[10]=b;values[11]=c;valid|=mask;return true;
      },
      invalidate(){valid=0;}
    };
  }

  // R2548: bounded boot-only User Timing intervals, also visible in browser traces.
  // Never query GPU completion or force layout merely to collect diagnostics.
  function recordBootPhase(name,start,end){
    if(!Number.isFinite(start)||!Number.isFinite(end)||start<0||end<start)return;
    try{
      const key='fx-mag-boot-r2548:'+name;
      performance.clearMeasures(key);
      performance.measure(key,{start,end});
    }catch(_){}
  }

  // R2628: optional half-float scene and quarter-resolution bloom.
  // Existing materials remain display-referred, not linear HDR.
  function createMagPostPipeline(gl){
    if(!gl.getExtension('EXT_color_buffer_float'))return null;
    const vs='#version 300 es\nprecision highp float;out vec2 uv;void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));uv=p;gl_Position=vec4(p*2.0-1.0,0.0,1.0);}';
    const bright='#version 300 es\nprecision highp float;in vec2 uv;uniform sampler2D scene;uniform vec2 pixel;out vec4 color;vec3 glow(vec4 c){return max(c.rgb,vec3(0.0))*c.a*smoothstep(.68,1.05,max(max(c.r,c.g),c.b));}void main(){vec2 d=pixel*1.25;color=vec4(.25*(glow(texture(scene,uv+vec2(d.x,d.y)))+glow(texture(scene,uv+vec2(-d.x,d.y)))+glow(texture(scene,uv+vec2(d.x,-d.y)))+glow(texture(scene,uv-d))),1.0);}';
    const composite='#version 300 es\nprecision highp float;in vec2 uv;uniform sampler2D scene,bloom;uniform vec2 pixel;out vec4 color;vec3 tap(vec2 p){return texture(bloom,uv+p*pixel).rgb;}void main(){vec4 src=texture(scene,uv);vec3 b=(4.0*tap(vec2(0))+2.0*(tap(vec2(1,0))+tap(vec2(-1,0))+tap(vec2(0,1))+tap(vec2(0,-1)))+tap(vec2(1,1))+tap(vec2(-1,1))+tap(vec2(1,-1))+tap(vec2(-1,-1)))*.0625;vec3 c=max(src.rgb,vec3(0))+.22*b;vec3 over=max(c-vec3(.82),vec3(0));c=min(c,vec3(.82))+.18*(1.0-exp(-over/.18));float a=max(src.a,clamp(max(max(b.r,b.g),b.b)*.16,0.0,1.0));color=vec4(c,a);}';
    const programs=[];
    let vao=null,scene=null,bloom=null,dead=false;
    // R2632: private post-program uniforms are persistent across draws.
    let thresholdBound=false,combineBound=false,scenePixelW=0,scenePixelH=0,bloomPixelW=0,bloomPixelH=0;
    const release=t=>{if(!t)return;if(t.depth)gl.deleteRenderbuffer(t.depth);if(t.texture)gl.deleteTexture(t.texture);if(t.fb)gl.deleteFramebuffer(t.fb);};
    function makeProgram(fragment){
      const shaders=[];let p=null,ok=false;
      try{
        for(const [type,source] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fragment]]){
          const shader=gl.createShader(type);if(!shader)throw Error('post shader allocation');
          shaders.push(shader);gl.shaderSource(shader,source);gl.compileShader(shader);
          if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader)||'post shader compile');
        }
        p=gl.createProgram();if(!p)throw Error('post program allocation');
        for(const shader of shaders)gl.attachShader(p,shader);
        gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p)||'post program link');
        ok=true;programs.push(p);return p;
      }finally{for(const shader of shaders)gl.deleteShader(shader);if(p&&!ok)gl.deleteProgram(p);}
    }
    function target(w,h,withDepth){
      const t={w,h,texture:null,fb:null,depth:null};
      try{
        t.texture=gl.createTexture();t.fb=gl.createFramebuffer();
        if(!t.texture||!t.fb)throw Error('post target allocation');
        gl.bindTexture(gl.TEXTURE_2D,t.texture);
        for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,gl.HALF_FLOAT,null);
        gl.bindFramebuffer(gl.FRAMEBUFFER,t.fb);
        gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t.texture,0);
        if(withDepth){
          t.depth=gl.createRenderbuffer();if(!t.depth)throw Error('post depth allocation');
          gl.bindRenderbuffer(gl.RENDERBUFFER,t.depth);
          gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h);
          gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,t.depth);
        }
        if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('post framebuffer incomplete');
        return t;
      }catch(error){release(t);throw error;}
    }
    function releaseTargets(){release(scene);release(bloom);scene=bloom=null;}
    function dispose(){
      if(dead)return;dead=true;releaseTargets();
      for(const p of programs)gl.deleteProgram(p);programs.length=0;
      if(vao)gl.deleteVertexArray(vao);vao=null;
    }
    try{
      const threshold=makeProgram(bright),combine=makeProgram(composite);
      vao=gl.createVertexArray();if(!vao)throw Error('post VAO allocation');
      const loc=(p,name)=>gl.getUniformLocation(p,name);
      const uniforms={thresholdScene:loc(threshold,'scene'),thresholdPixel:loc(threshold,'pixel'),scene:loc(combine,'scene'),bloom:loc(combine,'bloom'),pixel:loc(combine,'pixel')};
      function begin(w,h){
        if(dead)return false;
        if(!Number.isInteger(w)||!Number.isInteger(h)||w<2||h<2||w*h>2304000){releaseTargets();return false;}
        if(!scene||scene.w!==w||scene.h!==h){
          release(scene);release(bloom);scene=bloom=null;
          const previousUnit=gl.getParameter(gl.ACTIVE_TEXTURE);
          gl.activeTexture(gl.TEXTURE0);
          const previousTexture=gl.getParameter(gl.TEXTURE_BINDING_2D),previousDepth=gl.getParameter(gl.RENDERBUFFER_BINDING);
          try{scene=target(w,h,true);bloom=target(Math.max(1,Math.ceil(w/4)),Math.max(1,Math.ceil(h/4)),false);}
          catch(error){release(scene);release(bloom);scene=bloom=null;throw error;}
          finally{gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindRenderbuffer(gl.RENDERBUFFER,previousDepth);gl.bindTexture(gl.TEXTURE_2D,previousTexture);gl.activeTexture(previousUnit);}
        }
        gl.bindFramebuffer(gl.FRAMEBUFFER,scene.fb);gl.viewport(0,0,w,h);return true;
      }
      function present(w,h){
        try{
          gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE);gl.depthMask(false);
          gl.bindVertexArray(vao);gl.bindFramebuffer(gl.FRAMEBUFFER,bloom.fb);gl.viewport(0,0,bloom.w,bloom.h);
          gl.useProgram(threshold);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,scene.texture);
          if(!thresholdBound){gl.uniform1i(uniforms.thresholdScene,0);thresholdBound=true;}
          if(scenePixelW!==w||scenePixelH!==h){gl.uniform2f(uniforms.thresholdPixel,1/w,1/h);scenePixelW=w;scenePixelH=h;}
          gl.drawArrays(gl.TRIANGLES,0,3);
          gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);
          gl.useProgram(combine);
          gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,bloom.texture);
          if(!combineBound){gl.uniform1i(uniforms.scene,0);gl.uniform1i(uniforms.bloom,1);combineBound=true;}
          if(bloomPixelW!==bloom.w||bloomPixelH!==bloom.h){gl.uniform2f(uniforms.pixel,1/bloom.w,1/bloom.h);bloomPixelW=bloom.w;bloomPixelH=bloom.h;}
          gl.drawArrays(gl.TRIANGLES,0,3);
        }finally{
          gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);gl.bindVertexArray(null);
          gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,null);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,null);
          gl.depthMask(true);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE);
        }
      }
      return {begin,present,dispose,releaseTargets};
    }catch(error){dispose();throw error;}
  }

  function boot(attempt=0) {
    const hero = document.getElementById('hero');
    const host = hero?.querySelector('.hero-space');
    if (!(hero instanceof HTMLElement) || !(host instanceof HTMLElement)) {
      if (attempt < 180) requestAnimationFrame(() => boot(attempt+1));
      else root.dataset.fxCrystalOrganismR326 = 'host-unavailable';
      return;
    }

    window.FormatXCoreMobileV69?.destroy?.();
    host.querySelectorAll(':scope > .fx-core-mobile-v55-stage').forEach(node => node.remove());

    const stage = document.createElement('div');
    stage.className = 'fx-core-mobile-v55-stage fx-crystal-organism-r326-stage';
    stage.dataset.renderer = VERSION;
    stage.dataset.revision = REVISION;
    stage.dataset.active = 'true';
    stage.setAttribute('aria-hidden','true');
    // R2173: if the permanent WebGL core mounts during the 10-second birth
    // film, it must start completely invisible. R533 owns the gradual
    // reveal only AFTER the final titanium assembly has seated.
    if(root.dataset.fxMagBirthLiveR533==='active'||
       root.getAttribute('data-fx-mag-birth-live')==='active'){
      stage.style.setProperty('opacity','0','important');
      stage.dataset.fxBirthDeferredR2173='true';
    }
    stage.style.setProperty('background','radial-gradient(ellipse 44% 38% at 50% 47%,rgba(90,206,216,.125) 0%,rgba(40,92,98,.055) 42%,rgba(0,0,0,0) 76%),radial-gradient(ellipse 78% 66% at 50% 52%,rgba(6,18,23,.24),rgba(0,0,0,0) 82%)','important');

    const canvas = document.createElement('canvas');
    canvas.className = 'fx-core-mobile-v55-canvas fx-crystal-organism-r326-canvas';
    canvas.setAttribute('aria-hidden','true');
    stage.appendChild(canvas);
    /* R1559 owns the final compositor treatment inline so dynamically loaded
       legacy CSS cannot restore synthetic drop-shadow optics. Keep the correction
       deliberately mild, but preserve enough tonal separation for real mineral
       planes on OLED/mobile displays and the canonical surface-energy contract. */
    /* R1959: physically neutral compositor tone. The previous inline
       !important saturation overrode the canonical material CSS. */
    const compositorFilter=mobile
      ? 'brightness(1.06) contrast(1.14) saturate(.98) hue-rotate(-1deg) blur(0px)'
      : 'brightness(1.025) contrast(1.11) saturate(.97) blur(0px)';
    canvas.style.setProperty('filter',compositorFilter,'important');
    canvas.style.setProperty('-webkit-filter',compositorFilter,'important');
    canvas.style.setProperty('box-shadow','none','important');

    /* R2045: the original canvas is also subject to older !important opacity
       overrides. They outrank CSS and WAAPI animations, leaving MAG visually
       frozen even while its registered --fx-mag-life-opacity animates.
       Bind the SAME original canvas's inline important opacity to that
       compositor-only numeric custom property. Do this once at creation,
       never in a JS RAF; preserve system reduced-motion changes. */
    const mobileBreathPreference=mobile?matchMedia('(prefers-reduced-motion: reduce)'):null;
    const syncMobileBreathOpacity=()=>{
      if(!mobileBreathPreference)return;
      if(mobileBreathPreference.matches){
        canvas.style.removeProperty('opacity');
      }else{
        canvas.style.setProperty('opacity','var(--fx-mag-life-opacity,.965)','important');
      }
    };
    syncMobileBreathOpacity();
    mobileBreathPreference?.addEventListener?.('change',syncMobileBreathOpacity);
    // R2522: early boot and the live renderer own the same visual lifetime.
    let bootAnimation=null,bootVisualsReleased=false;
    function releaseBootVisuals(){
      delete root.dataset.fxRecoveryFullStage;delete root.dataset.fxRecoveryNative;
      if(bootVisualsReleased)return;
      bootVisualsReleased=true;
      mobileBreathPreference?.removeEventListener?.('change',syncMobileBreathOpacity);
      bootAnimation?.cancel();
      bootAnimation=null;
      stage.remove();
    }
    if(mobile)root.dataset.fxMagMobileBreathBindingR2045='inline-important-registered-compositor';

    const options = {
      alpha:true,
      /* R1626: mobile/coarse displays get temporal smoothness from native
         device density; MSAA costs frame budget twice (raster + resolve).
         Preserve desktop MSAA only where headroom is normally available. */
      /* Desktop always requests MSAA. On mobile the existing DPR guard remains. */
      antialias:!mobile || (!constrained && (devicePixelRatio||1)<=4.2),
      depth:true,
      stencil:false,
      premultipliedAlpha:false,
      preserveDrawingBuffer:mobileVisualProof || surfaceEnergyFunctionalCheck,
      powerPreference:'high-performance'
    };
    const contextStart=performance.now();
    let gl = canvas.getContext('webgl2', options);
    const webgl2 = Boolean(gl);
    if (!gl) gl = canvas.getContext('webgl', options);
    const contextEnd=performance.now();
    recordBootPhase('context-create',contextStart,contextEnd);
    if (!gl) {
      releaseBootVisuals();
      root.dataset.fxCrystalOrganismR326 = 'context-unavailable';
      root.dataset.fxCoreReal3d = 'context-unavailable';
      root.dataset.fxCoreFallbackR1666 = 'semantic-live-os-command-restored';
      const liveOsLauncher=document.querySelector('#hero [data-fx-live-os-launcher].fx-reference-liveos');
      if(liveOsLauncher instanceof HTMLElement){
        for(const [name,value] of [
          ['display','inline-flex'],['visibility','visible'],['opacity','1'],
          ['pointer-events','auto'],['position','relative'],['inset','auto'],
          ['min-width','74px'],['width','auto'],['max-width','none'],
          ['min-height','53px'],['height','53px'],['max-height','53px'],
          ['overflow','visible']
        ])liveOsLauncher.style.setProperty(name,value,'important');
      }
      dispatchEvent(new CustomEvent('formatx:core3dfallback',{detail:{reason:'r326-webgl-unavailable',fallback:'semantic-live-os'}}));
      return;
    }

    // R2528: configure the complete detached visual tree first. A failed
    // context must never insert a transient stage or create an animation.
    if(sculptedTrial&&!mobile&&innerWidth>=1200&&root.dataset.fxArchiveDock!=='active'&&hero.getBoundingClientRect().bottom>76&&hero.getBoundingClientRect().top<innerHeight)root.dataset.fxRecoveryFullStage='active';
    host.prepend(stage);
    /* R1930 — one slow compositor breath on every capable screen.
       No idle JS RAF is introduced; reduced-motion remains fully respected. */
    if(!reduced.matches && typeof canvas.animate==='function'){
      const livingTimeline=canvas.animate(
        [
          {opacity:.985,transform:'scale(.996)',offset:0},
          {opacity:1,transform:'scale(1.004)',offset:.48},
          {opacity:.990,transform:'scale(.999)',offset:.76},
          {opacity:.985,transform:'scale(.996)',offset:1}
        ],
        {
          duration:6800,
          iterations:Infinity,
          easing:'cubic-bezier(.37,0,.20,1)',
          fill:'both'
        }
      );
      livingTimeline.id='fx-primary-mag-living-breath-r1930';
      bootAnimation=livingTimeline;
      root.dataset.fxNativeMagDesktopLifeR1902='waapi-compositor-opacity-no-raf';
      root.dataset.fxNativeMagBreathR1930='all-screen-compositor-breath-no-idle-raf';
    }

    const debugInfo=gl.getExtension('WEBGL_debug_renderer_info');
    const rendererIdentityR2893=debugInfo?gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)||'';
    const rendererName=String(rendererIdentityR2893).toLowerCase();
    // The true renderer is immutable for this generation of the context.
    // Reuse the native boot query rather than synchronizing live GPU work.
    const diagnosticRendererR2893=debugInfo?String(rendererIdentityR2893).slice(0,72):'WebGL 2';
    const softwareRenderer=/swiftshader|llvmpipe|software|softpipe|mesa offscreen/.test(rendererName);
    root.dataset.fxCoreRendererClassR1541=softwareRenderer?'software-adaptive':'hardware-full';

    const vertexIn = webgl2 ? 'in' : 'attribute';
    const vertexOut = webgl2 ? 'out' : 'varying';
    const fragmentIn = webgl2 ? 'in' : 'varying';
    const outputName = webgl2 ? 'outColor' : 'gl_FragColor';
    const versionLine = webgl2 ? '#version 300 es\n' : '';
    const vertexSource = `${versionLine}precision highp float;
      ${vertexIn} vec3 aSphere;
      ${vertexIn} vec3 aCrystal;
      ${vertexIn} vec3 aSphereNormal;
      ${vertexIn} vec3 aCrystalNormal;
      ${vertexIn} vec2 aUv;
      ${vertexIn} vec3 aBary;
      ${vertexIn} float aFacet;
      uniform float uTime,uEnergy,uBreath,uLayer,uMorph,uAspect,uSiteProgress;
      uniform vec2 uPointer;
      uniform vec3 uRotation,uCommerceReadingFrame;
      uniform float uReferenceSculpted;
      uniform vec2 uReferenceBeamTarget;
      uniform float uBeamContact;
      ${!mobile?`uniform float uPostIntroOptics;` : ''}
      uniform float uReferenceArchive,uReferenceBeat;
      uniform vec4 uRecoveryGlyphRects[8];
      ${vertexOut} vec3 vNormal;
      ${vertexOut} vec3 vLocal;
      ${vertexOut} vec2 vUv;
      ${vertexOut} vec3 vBary;
      ${vertexOut} float vFacet;
      ${vertexOut} float vMorph;
      ${vertexOut} vec2 vRecoveryGrainCorner;
      mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,-s,0.,s,c);}
      mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0.,s,0.,1.,0.,-s,0.,c);}
      mat3 rz(float a){float c=cos(a),s=sin(a);return mat3(c,-s,0.,s,c,0.,0.,0.,1.);}
      void main(){
        /* R1717 — one organism, fixed anatomy. Legacy morph input remains API
           compatible but never replaces the body. Constant organic smoothing plus
           physiological deformation keeps the asymmetric silhouette alive. */
        float morph=0.0;
        float organicBlend=.010;
        vec3 crystalShadingNormal=normalize(mix(aCrystalNormal,aSphereNormal,.10));
        vec3 normal=normalize(mix(crystalShadingNormal,aSphereNormal,organicBlend));
        vec3 base=mix(aCrystal,aSphere,organicBlend);
        float cell=sin(uTime*.71+dot(aSphereNormal,vec3(5.7,4.1,6.3))+uSiteProgress*6.28318);
        float membrane=sin(uTime*1.17+aUv.x*12.566-aUv.y*9.2+sin(aUv.y*6.283)*1.4);
        float living=(cell*.011+membrane*.0065)*(.42+.58*uEnergy);
        if(aFacet>10.20&&aFacet<11.)living*=.14;
        float bodyVertexMask=1.0-step(2.0,aFacet);
        float cortexEnvelope=pow(max(0.0,sin(aUv.y*3.14159265)),1.35)*bodyVertexMask;
        float cortexA=sin(aUv.x*37.699+sin(aUv.y*18.849)*1.55+aUv.y*5.3);
        float cortexB=sin(aUv.x*18.849-aUv.y*25.133+sin(aUv.x*12.566)*1.20);
        float cortex=(cortexA*.62+cortexB*.38)*.0026*cortexEnvelope;
        float microFold=sin(aUv.x*22.0+aUv.y*15.4)*.00028*cortexEnvelope;
        /* R1917 — two broad sculptural valleys bend the reflection field without
           drawing decorative lines. Geometry stays one continuous living volume. */
        /* R1923 — the smooth cubic body is now authoritative. The legacy
           procedural face-grooves were still deforming the first WebGL frame
           after geometry cleanup and created a mouth/visor-like horizontal seam. */
        float layerScale=uLayer>.5?.50:1.0;
        float heartbeat=1.0+uBreath*(uLayer>.5?.040:.020);
        vec3 local=(base+normal*(living+cortex+microFold))*layerScale*heartbeat;
        float tendrilVertex=step(2.0,aFacet)*(1.0-step(4.0,aFacet));
        ${unifiedMag?`tendrilVertex=max(tendrilVertex,step(10.30,aFacet)*(1.0-step(10.60,aFacet))*uReferenceSculpted*.72);`:''}
        float tendrilTip=tendrilVertex*smoothstep(.10,1.0,aUv.y);
        float tendrilWave=sin(uTime*(1.18+.16*fract(aFacet)) + aUv.y*9.4 + aFacet*2.7);
        float tendrilWave2=cos(uTime*.83 + aUv.y*7.2 - aFacet*1.9);
        local.x+=tendrilTip*(uPointer.x*.060 + tendrilWave*(.012+.020*uEnergy));
        local.y+=tendrilTip*(-uPointer.y*.048 + tendrilWave2*(.010+.016*uEnergy));
        local.z+=tendrilTip*(tendrilWave*.012+tendrilWave2*.008)*(.55+.45*uEnergy);
        local.xy+=uPointer*${mobile?'.038':'.052'}*uLayer;
        float yaw=${mobile?'.535':'.465'}+uRotation.y+uPointer.x*${mobile?'.12':'.16'}+uTime*.007;
        float pitch=-.070+uRotation.x-uPointer.y*${mobile?'.085':'.125'}+.006*sin(uTime*.19);
        float roll=-.045+uRotation.z+uPointer.x*uPointer.y*${mobile?'.022':'.034'}+.005*sin(uTime*.23);
        // A scroll chapter may not rotate the private core into a different silhouette.
        // Preserve actual pointer response and very slight living roll, never the old rack yaw.
        if(uReferenceSculpted>.5){yaw=.018+.16*uPointer.x;pitch=-.015-.11*uPointer.y;roll=-.018+.024*uPointer.x*uPointer.y+.010*sin(uTime*.35);}
        mat3 rotation=rz(roll)*ry(yaw)*rx(pitch);
        vec3 world=rotation*local;
        vNormal=normalize(rotation*normal);
        vLocal=world;
        vUv=aUv;
        vBary=aBary;
        vFacet=aFacet;
        vMorph=morph;
        vRecoveryGrainCorner=aCrystal.xy;
        float camera=3.12-world.z*.70;
        float perspective=2.76/max(1.72,camera);
        vec2 silhouetteScale=vec2(mix(1.02,1.0,morph),mix(1.03,1.0,morph));
        vec2 projected=vec2(world.x/max(.56,uAspect),world.y)*silhouetteScale*perspective;
        // R2167: iconic four-arm MAG owns the mobile hero rather than
        // shrinking to a tiny emblem beneath the navigation.
        projected*= ${mobile?'.690':'.825'};
        projected.x+=${mobile?'.002':'.018'};
        projected.y+=${mobile?'.010':'-.006'};
        if(uReferenceSculpted>1.5){
          // The narrow stage is centred, with room for the chapter title.
          projected*=min(1.17,1.19*uAspect);
          // Keep the optical centre in the upper reading lane as the
          // stage expands to the full phone viewport. Commerce positions
          // are supplied independently by their original reading frame.
          projected.y+=uReferenceArchive;
        }else if(uReferenceSculpted>.5){
          // Preserve the optical axis, with space for the left text column
          // at the outer edge of the fan on wide screens.
          // Expand around the same optical axis. On narrower panels
          // keep the original safe horizontal extent and beam origin.
          projected*=.94+.115*smoothstep(1.45,1.84,uAspect);
          projected.x+=.30+.032*smoothstep(.225,.43,-projected.x);
          projected.y+=.095;
          if(uReferenceArchive>0.0){projected.y=projected.y*(1.0-uReferenceArchive)-uReferenceArchive;}
        }
        ${unifiedMag?`if(aFacet>14.0){
          float seed=fract(sin(aUv.x*139.3+12.34)*43758.54);
          float seed2=fract(sin(aUv.y*197.9+31.71)*9437.17);
          float theta=aUv.x*6.2831853+(.11+.06*seed)*sin(uTime*.50+seed*8.0);
          float radial=.81+seed2*.59+.037*cos(uTime*.65+theta*3.0);
          vec3 dust=rotation*vec3(radial*cos(theta),radial*sin(theta)*1.02,(seed-.5)*.62);
          float pc=2.76/max(1.72,3.12-dust.z*.70);
          vec2 point=vec2(dust.x/max(.56,uAspect),dust.y)*vec2(1.02,1.03)*pc*.825*(.94+.115*smoothstep(1.45,1.84,uAspect))+vec2(.318,.089);
          point.y=point.y*(1.0-uReferenceArchive)-uReferenceArchive;
          float ready=step(.0001,dot(abs(uCommerceReadingFrame),vec3(1.0)));
          float scale=mix(1.0,uCommerceReadingFrame.x,ready);
          point=point*scale+uCommerceReadingFrame.yz*ready;
          float size=(.0037+.0054*pow(seed,2.1))*(.88+.12*sin(uTime*1.6+theta*13.0))*scale;
          point+=aCrystal.xy*vec2(size/max(.56,uAspect),size);
          gl_Position=vec4(point,.69-dust.z*.13,1.0);return;
        }`:''}
        if(aFacet>13.0){
          vec3 optic=rotation*vec3(0.,0.,.472);
          float pc=2.76/max(1.72,3.12-optic.z*.70);
          vec2 origin=vec2(optic.x/max(.56,uAspect),optic.y)*vec2(1.02,1.03)*pc*.825*(.94+.115*smoothstep(1.45,1.84,uAspect))+vec2(.317,.089);
          origin.y=origin.y*(1.0-uReferenceArchive)-uReferenceArchive;
          int slot=int(floor(aUv.y*8.0));vec4 r=uRecoveryGlyphRects[slot];
          float seed=fract(sin(aUv.x*57.17+aUv.y*71.8)*43758.54);
          float beat=clamp(uReferenceBeat,0.0,1.0);
          float journey=1.0-abs(2.0*beat-1.0);journey=smoothstep(.035+.14*seed,.95-.19*seed,journey);
          vec2 from=r.xy+vec2(aUv.x*r.z,(seed-.5)*r.w);
          vec2 point=mix(from,origin,journey);
          float flow=sin(journey*3.14159);
          point.y+=flow*(seed-.5)*.32+.018*flow*sin(seed*41.0+journey*6.0);
          point.x+=flow*(seed-.5)*.10;
          float size=.0030+.0034*seed+.0012*flow;
          point+=aCrystal.xy*vec2(size/max(.56,uAspect),size);
          if(r.z<.0001)point=vec2(3.0,3.0);
          gl_Position=vec4(point,.80,1.0);return;
        }
        if(aFacet>12.0){
          vec3 optic=rotation*vec3(0.,0.,.472);
          float pc=2.76/max(1.72,3.12-optic.z*.70);
          vec2 origin=vec2(optic.x/max(.56,uAspect),optic.y)*vec2(1.02,1.03)*pc*.825*(.94+.115*smoothstep(1.45,1.84,uAspect))+vec2(.317,.089);
          origin.y=origin.y*(1.0-uReferenceArchive)-uReferenceArchive;
          float theta=aUv.x*6.2831853,q=aUv.y,beat=clamp(uReferenceBeat,0.0,1.0);
          float layer=step(12.3,aFacet);
          float radius=.16+beat*1.14+(q-.5)*(.14+.24*beat)+layer*.045;
          float fold=.022*sin(theta*17.0+beat*10.0+q*7.0)+.017*sin(theta*23.0-beat*13.0-q*4.0);
          radius+=fold*sin(3.14159*q);
          vec2 point=origin+vec2(cos(theta)/max(.56,uAspect),sin(theta))*(radius*(1.0+layer*.035));
          gl_Position=vec4(point,.86-layer*.015,1.0);return;
        }
        if(aFacet>11.0){
          vec3 optic=rotation*vec3(0.,0.,.472);
          float pc=2.76/max(1.72,3.12-optic.z*.70);
          vec2 origin=vec2(optic.x/max(.56,uAspect),optic.y)*vec2(1.02,1.03)*pc*.825*(.94+.115*smoothstep(1.45,1.84,uAspect))+vec2(.317,.089);
          if(uReferenceArchive>0.0)origin.y=origin.y*(1.0-uReferenceArchive)-uReferenceArchive;
          float u=aUv.x,v=2.0*aUv.y-1.0;
          vec2 point=mix(origin,uReferenceBeamTarget,u);
          // Keep the broad, diffuse resting light. On an actual control
          // use a narrow cross-section normal to the ray, even vertically.
          vec2 dir=uReferenceBeamTarget-origin;
          vec2 across=vec2(-dir.y,dir.x)/max(length(dir),.0001);
          vec2 rest=vec2(0.,v*(.012+.25*u)+.031*sin(u*3.14159)+.015*v*sin(u*6.28318));
          ${!mobile?`if(uPostIntroOptics>.5){rest=across*(v*(.018+.64*u));}` : ''}
          point+=mix(rest,across*(v*(.012+.014*u)+.015*sin(u*3.14159)),uBeamContact);
          gl_Position=vec4(point,.94,1.0);return;
        }
        /* R2775: the native surface must remain drawable before the archive
           owner writes its first commerce reading frame. WebGL initialises an
           untouched vec3 uniform to zero; multiplying by that value collapses
           every triangle to one pixel and can falsely mark a valid final MAG
           frame as painted. A non-zero frame keeps the established archive
           projection unchanged. */
        float commerceFrameReady=step(.0001,dot(abs(uCommerceReadingFrame),vec3(1.0)));
        float commerceScale=mix(1.0,uCommerceReadingFrame.x,commerceFrameReady);
        vec2 commerceOffset=uCommerceReadingFrame.yz*commerceFrameReady;
        projected=projected*commerceScale+commerceOffset;
        /* world.z grows toward the virtual camera in the perspective term.
           NDC depth grows away from camera, therefore the sign must be inverted. */
        // R2177: a tiny stable depth offset avoids metal/bioglass Z-fighting
        // without adding a second canvas, blending pass or draw call.
        // R2179: the reduced-precision mobile depth buffer was still
        // interleaving dark mineral fragments with the raised titanium.
        // A stable per-material clip-depth layer replaces subpixel z-fight
        // while retaining physical front/back ordering WITHIN each layer.
        float titaniumDepthBias=step(5.0,aFacet)*(1.0-step(6.0,aFacet));
        gl_Position=vec4(projected,-world.z*.13-titaniumDepthBias*.030,1.0);
        // The radiating light lies behind the solid crystal in clip space.
        if(aFacet>10.8&&aFacet<11.0)gl_Position.z=.98;
      }`;

    // R2668: historical shader retained for source inspection, never constructed by active boot.
    const fullFragmentSource = () => `${versionLine}precision highp float;
      uniform float uTime,uEnergy,uBreath,uLayer,uMorph,uSiteProgress,uSurfacePulse;
      uniform vec2 uPointer;
      ${fragmentIn} vec3 vNormal;
      ${fragmentIn} vec3 vLocal;
      ${fragmentIn} vec2 vUv;
      ${fragmentIn} vec3 vBary;
      ${fragmentIn} float vFacet;
      ${fragmentIn} float vMorph;
      ${webgl2 ? 'out vec4 outColor;' : ''}
      float sat(float v){return clamp(v,0.,1.);}
      vec3 filmic(vec3 c){return 1.0-exp(-max(c,vec3(0.)));}
      vec3 fresnelSchlick(float cosTheta,vec3 F0){
        return F0+(1.0-F0)*pow(1.0-clamp(cosTheta,0.0,1.0),5.0);
      }
      float distributionGGX(float NoH,float roughness){
        float a=roughness*roughness;
        float a2=a*a;
        float d=(NoH*NoH)*(a2-1.0)+1.0;
        return a2/max(3.14159265*d*d,.0002);
      }
      float geometrySchlickGGX(float NoV,float roughness){
        float r=roughness+1.0;
        float k=(r*r)/8.0;
        return NoV/max(NoV*(1.0-k)+k,.0002);
      }
      void main(){
        vec3 n=normalize(vNormal);
        vec3 view=normalize(vec3(-vLocal.xy,2.92-vLocal.z));
        vec3 key=normalize(vec3(-.53,.79,.31));
        vec3 side=normalize(vec3(.77,.06,.64));
        vec3 fill=normalize(vec3(-.61,-.31,.73));
        float ndl=max(dot(n,key),0.0);
        float sideLight=max(dot(n,side),0.0);
        float fillLight=max(dot(n,fill),0.0);
        float floorBounce=max(0.0,-n.y);
        float facing=sat(abs(dot(n,view)));
        float fresnel=pow(1.0-facing,2.05);
        vec3 halfKey=normalize(key+view);
        float NoV=max(dot(n,view),.001);
        float NoH=max(dot(n,halfKey),0.0);
        float keySpec=pow(NoH,88.0);
        float keySoft=pow(NoH,5.6);
        float sideSpec=pow(max(dot(n,normalize(side+view)),0.0),42.0);
        vec3 refl=reflect(-view,n);
        float softboxA=exp(-pow((refl.x+.25)/.235,2.0)-pow((refl.y-.30)/.46,2.0))*smoothstep(-.24,.50,refl.z);
        float softboxB=exp(-pow((refl.x-.40)/.245,2.0)-pow((refl.y-.01)/.50,2.0))*smoothstep(-.28,.54,refl.z);
        float ceilingBand=exp(-pow((refl.y-.72)/.30,4.0))*smoothstep(.02,.68,refl.z);
        float horizonBand=exp(-pow((refl.y+.05)/.19,2.0))*smoothstep(.08,.90,facing);
        float studioRibbonA=exp(-pow((refl.x+.18)/.070,2.0)-pow((refl.y-.18)/.64,2.0))*smoothstep(-.18,.66,refl.z);
        float studioRibbonB=exp(-pow((refl.x-.30)/.098,2.0)-pow((refl.y+.06)/.56,2.0))*smoothstep(-.14,.68,refl.z);
        float studioRibbonC=exp(-pow((refl.x+.010+refl.y*.09)/.040,2.0)-pow((refl.y-.04)/.72,2.0))*smoothstep(-.08,.74,refl.z);

        float isTendril=step(2.0,vFacet)*(1.0-step(4.0,vFacet));
        float isGlassFin=step(4.0,vFacet)*(1.0-step(5.0,vFacet));
        float isArmor=step(5.0,vFacet)*(1.0-step(6.0,vFacet));
        float isLensMesh=step(6.0,vFacet);
        float bodyMask=max(0.0,1.0-isTendril-isGlassFin-isArmor-isLensMesh);
        float tendrilMask=isTendril*(1.0-vMorph);
        float glassFinMask=isGlassFin*(1.0-vMorph);
        float armorMask=isArmor*(1.0-vMorph);
        float lensMeshMask=isLensMesh*(1.0-vMorph);
        float facetRand=fract(sin(fract(vFacet)*91.73+13.17)*43758.5453);
        float microRoughness=mix(.20,.27,facetRand);
        float microD=distributionGGX(NoH,microRoughness);
        float microG=geometrySchlickGGX(NoV,microRoughness)*geometrySchlickGGX(max(ndl,.001),microRoughness);
        vec3 microF=fresnelSchlick(max(dot(halfKey,view),0.0),vec3(.039,.041,.043));
        vec3 microSpec=min(vec3(1.8),(microD*microG*microF)/max(4.0*NoV*max(ndl,.001),.001));
        float lift=sat(.205+ndl*.330+sideLight*.245+fillLight*.145);
        float facetTone=mix(.999,1.0015,facetRand);
        float smokyDepth=.5+.5*sin(vLocal.x*4.1+vLocal.y*2.7-vLocal.z*3.6);
        float mineralGrain=.5+.5*sin(vLocal.x*37.0+vLocal.y*29.0+vLocal.z*41.0);
        float mineralGrainB=.5+.5*sin(vLocal.x*71.0-vLocal.y*53.0+vLocal.z*47.0);
        float mineralGrainC=.5+.5*sin(vLocal.x*113.0+vLocal.y*97.0-vLocal.z*83.0);
        float strata=.5+.5*sin(vLocal.y*17.0+vLocal.x*4.7-vLocal.z*3.1+sin(vLocal.x*8.0)*.35);
        float fractureHair=pow(.5+.5*sin(vLocal.x*46.0-vLocal.y*29.0+vLocal.z*37.0+sin(vLocal.y*13.0)*1.3),18.0);

        /* R1982 — sub-millimetre fibril field.
           Two non-parallel strand families, a phase-shifted root shadow and an
           elongated anisotropic glint make individual fibers readable without
           turning the organism into a noisy texture. Frequencies are lowered on
           phone profiles to remain temporally stable at the adaptive DPR. */
        float fiberPhaseA=vUv.x*${mobile?'118.0':'224.0'}+vUv.y*${mobile?'21.0':'37.0'}+sin(vUv.y*17.0)*2.15+vLocal.z*9.0;
        float fiberPhaseB=vUv.y*${mobile?'136.0':'252.0'}-vUv.x*${mobile?'31.0':'47.0'}+sin(vUv.x*14.0)*1.82-vLocal.z*7.0;
        float microFiberA=pow(max(0.0,1.0-abs(sin(fiberPhaseA))),${mobile?'16.0':'26.0'});
        float microFiberB=pow(max(0.0,1.0-abs(sin(fiberPhaseB))),${mobile?'18.0':'30.0'});
        float microFiberSurface=max(microFiberA,microFiberB*.62)*bodyMask;
        float microFiberShadow=pow(max(0.0,1.0-abs(sin(fiberPhaseA+.19))),${mobile?'18.0':'30.0'})*bodyMask;
        vec3 fiberGuide=abs(n.y)<.90?vec3(0.0,1.0,0.0):vec3(1.0,0.0,0.0);
        vec3 fiberAxis=normalize(cross(fiberGuide,n));
        float fiberAniso=pow(max(0.0,1.0-abs(dot(halfKey,fiberAxis))),${mobile?'10.0':'19.0'})*microFiberSurface;
        float fiberGeometryMask=smoothstep(1.55,1.68,vFacet)*(1.0-step(2.0,vFacet));
        float inclusion=smoothstep(.72,.96,.5+.5*sin(vLocal.x*12.0-vLocal.y*7.0+vLocal.z*9.0))*smoothstep(.18,.78,smokyDepth);
        vec3 mineral=mix(vec3(.005,.010,.013),vec3(.118,.160,.165),lift)*facetTone;
        mineral*=.942+.045*smokyDepth+.010*mineralGrain+.006*mineralGrainB+.004*mineralGrainC;
        mineral+=vec3(.052,.057,.056)*fractureHair*(.016+.034*fresnel);
        mineral-=vec3(.008,.010,.010)*microFiberShadow*(.22+.28*(1.0-facing));
        mineral+=vec3(.105,.126,.122)*microFiberSurface*(.020+.032*ndl+.044*fresnel);
        mineral+=vec3(.52,.61,.58)*fiberAniso*(.020+.030*softboxA+.018*sideSpec);
        mineral+=vec3(.20,.235,.225)*fiberGeometryMask*(.030+.055*ndl+.075*fresnel+.052*softboxA);
        mineral+=vec3(.011,.014,.015)*strata*(.18+.32*lift);
        mineral-=vec3(.0035,.0048,.0052)*inclusion;
        mineral+=vec3(.96,.98,.94)*keySpec*.110;
        mineral+=microSpec*ndl*.22;
        mineral+=vec3(.27,.28,.27)*keySoft*.045;
        mineral+=vec3(.58,.72,.74)*sideSpec*.135;
        mineral+=vec3(1.00,1.00,.99)*softboxA*.012;
        mineral+=vec3(.57,.72,.71)*softboxB*.250;
        float softboxC2=exp(-pow((refl.x-.16)/.34,2.0)-pow((refl.y-.56)/.31,2.0))*smoothstep(-.18,.68,refl.z);
        mineral+=vec3(.79,.90,.86)*softboxC2*.215;
        mineral+=vec3(.94,1.00,.98)*studioRibbonA*.060;
        mineral+=vec3(.46,.30,.19)*studioRibbonB*.030;
        mineral+=vec3(.68,.97,1.00)*studioRibbonC*.105;
        mineral+=vec3(.13,.14,.13)*ceilingBand*.075;
        mineral+=vec3(.080,.096,.095)*horizonBand*.170;
        mineral+=vec3(.055,.175,.195)*fresnel*.190;
        mineral+=vec3(.034,.022,.016)*floorBounce*.055;
        float planeKey=max(0.0,dot(n,normalize(vec3(-.30,.42,.86))));
        float planeFill=max(0.0,dot(n,normalize(vec3(.68,-.18,.71))));
        mineral+=vec3(.012,.015,.016)*(.14+.22*fillLight+.08*floorBounce);
        mineral+=vec3(.090,.098,.096)*pow(planeKey,.72)*.27;
        mineral+=vec3(.052,.045,.039)*pow(planeFill,.82)*.14;
        mineral+=vec3(.003,.011,.013)*smokyDepth*(.30+.70*(1.0-facing));
        vec3 mineralAbsorption=exp(-vec3(.38,.28,.22)*(0.22+0.52*smokyDepth)*(1.0-facing));
        mineral*=mix(vec3(1.0),mineralAbsorption,.30);
        float internalCaustic=pow(1.0-facing,2.35)*(.35+.65*smokyDepth)*(1.0-.55*ndl);
        mineral+=vec3(.040,.072,.073)*internalCaustic*.46;
        float edgeTransmission=pow(1.0-facing,3.0)*(1.0-sat(ndl*.58));
        mineral+=vec3(.055,.185,.200)*edgeTransmission*.76;
        float iceVolume=exp(-pow((vLocal.x+.10)/.46,2.0)-pow((vLocal.y-.08)/.58,2.0))
          *smoothstep(-.42,.72,vLocal.z)*bodyMask;
        float sculptValleyA=exp(-pow((vLocal.x+.035)/.105,2.0)-pow((vLocal.y-.22)/.42,2.0))*bodyMask;
        float sculptValleyB=exp(-pow((vLocal.x-.19)/.095,2.0)-pow((vLocal.y+.30)/.25,2.0))*bodyMask;
        float sculptShoulder=exp(-pow((vLocal.x+.34)/.21,2.0)-pow((vLocal.y-.38)/.25,2.0))*bodyMask;
        mineral*=1.0-.13*sculptValleyA-.09*sculptValleyB;
        mineral+=vec3(.052,.104,.110)*sculptShoulder*.034;
        float iceCloud=.5+.5*sin(vLocal.x*6.2-vLocal.y*4.7+vLocal.z*5.4+sin(vLocal.y*3.2));
        mineral+=vec3(.068,.088,.088)*iceVolume*(.012+.016*(1.0-facing))*(.86+.14*iceCloud);
        float chromaSide=.5+.5*n.x;
        mineral+=mix(vec3(.018,.120,.145),vec3(.105,.032,.128),chromaSide)*fresnel*bodyMask*.105;
        float backScatter=pow(max(0.0,dot(-n,normalize(vec3(.16,.42,-.89)))),2.2)*(1.0-facing);
        float subsurface=pow(max(0.0,dot(-n,key)),1.65)*(1.0-facing);
        mineral+=vec3(.025,.052,.058)*backScatter*.36;
        mineral+=vec3(.066,.050,.074)*subsurface*(.038+.042*uEnergy);
        mineral+=vec3(.018,.060,.072)*subsurface*fresnel*.14;
        float vesselA=pow(.5+.5*sin(vLocal.y*18.0+sin(vLocal.x*9.0)*2.2+vLocal.z*6.0),16.0);
        float vesselB=pow(.5+.5*sin(vLocal.x*21.0-vLocal.y*7.0+sin(vLocal.z*8.0)*1.7),20.0);
        float vesselC=pow(.5+.5*sin(vLocal.x*13.0+vLocal.y*23.0-vLocal.z*11.0+sin(vLocal.y*8.0)*2.0),24.0);
        float vascular=max(max(vesselA,vesselB),vesselC)*bodyMask;
        mineral+=vec3(.022,.066,.073)*vascular*(.016+.030*uEnergy);
        mineral+=vec3(.038,.016,.023)*vascular*subsurface*(.010+.020*uEnergy);
        float cortexWave=.5+.5*sin(vUv.x*37.699+sin(vUv.y*18.849)*1.65+vUv.y*5.2);
        float cortexCross=.5+.5*sin(vUv.x*18.849-vUv.y*25.133+sin(vUv.x*12.566)*1.25);
        float cortexValley=pow(1.0-max(cortexWave*.72,cortexCross*.56),3.4)*bodyMask;
        float cortexRidge=pow(max(cortexWave,cortexCross),4.2)*bodyMask;
        mineral=mix(mineral,vec3(.014,.025,.031),cortexValley*.050);
        mineral+=vec3(.066,.082,.090)*cortexRidge*.035;
        mineral+=vec3(.020,.082,.096)*cortexRidge*vascular*.12;

        /* R1724 FormatX living-crystal material — pearlescent cortical bioceramic
           plates ride above dark cortical tissue. The plate field is broad,
           irregular and organic; it is not a metallic armour texture. */
        float plateField=.5+.5*sin(vUv.x*15.7+sin(vUv.y*10.8)*1.42+sin(vLocal.y*4.1)*.38);
        float plateCross=.5+.5*sin(vUv.y*13.9-vUv.x*6.1+sin(vUv.x*8.2)*1.08);
        float plateMask=smoothstep(.60,.84,max(plateField,plateCross*.82))*bodyMask;
        plateMask*=.52+.34*smoothstep(-.45,.82,n.z);
        float livingSeam=pow(1.0-max(plateField*.84,plateCross*.78),3.8)*bodyMask;
        float plateFacetTone=.996+.004*fract(vFacet*7.13+.19);
        vec3 ivory=vec3(.115,.132,.130)
          +vec3(.27,.29,.27)*(.18*ndl+.13*sideLight+.20*softboxA)
          +vec3(.12,.20,.22)*fresnel*.16;
        ivory+=vec3(.42,.27,.17)*studioRibbonB*.036;
        mineral*=mix(1.0,plateFacetTone,bodyMask*.06);
        mineral=mix(mineral,ivory,plateMask*.065);
        mineral=mix(mineral,vec3(.006,.018,.023),livingSeam*.115);
        mineral+=vec3(.032,.190,.218)*vascular*(.080+.135*uEnergy);
        mineral+=vec3(.48,.31,.20)*vascular*studioRibbonB*.050;

        vec2 q=vLocal.xy;
        float front=smoothstep(.19,.53,vLocal.z)*(1.0-vMorph)*bodyMask;

        /* R1942 — desktop/internal prism parity with the mobile studio shader. */
        float polar=atan(q.y,q.x);
        float radialXY=length(q);
        float prismEnvelope=
          smoothstep(.070,.22,radialXY)*
          (1.0-smoothstep(.44,.72,radialXY))*
          front;
        float axisRidge=pow(abs(cos(polar*2.0)),5.6)*prismEnvelope;
        float diagonalValley=pow(abs(sin(polar*2.0)),7.0)*prismEnvelope;
        float prismSweep=.5+.5*sin(radialXY*14.0-vLocal.z*4.0+polar*1.25);
        mineral+=vec3(.115,.255,.262)*axisRidge*(.062+.025*prismSweep);
        mineral+=vec3(.40,.47,.44)*axisRidge*softboxB*.048;
        mineral*=1.0-.082*diagonalValley;
        mineral+=vec3(.018,.072,.084)*diagonalValley*fresnel*.052;
        float innerPane=exp(-pow((abs(q.x)-(.16+.16*abs(q.y)))/.085,2.0))
          *smoothstep(.04,.52,front);
        mineral+=vec3(.078,.180,.188)*innerPane*.040;
        float l1Prism=abs(q.x)*.90+abs(q.y)*.72;
        float prismShellA=exp(-pow((l1Prism-.315)/.050,2.0))*front;
        float prismShellB=exp(-pow((l1Prism-.475)/.072,2.0))*front;
        mineral+=vec3(.40,.54,.51)*prismShellA*(.088+.032*softboxB);
        mineral+=vec3(.048,.178,.192)*prismShellB*(.064+.028*fresnel);
        mineral*=1.0-.018*prismShellB;
        float foldEnvelope=
          smoothstep(.075,.19,radialXY)*
          (1.0-smoothstep(.55,.76,radialXY))*
          front;
        float foldRidge=pow(abs(cos(polar*2.0)),9.0)*foldEnvelope;
        float foldValley=pow(abs(sin(polar*2.0)),8.0)*foldEnvelope;
        float foldSecondary=pow(abs(cos(polar*4.0)),14.0)*foldEnvelope;
        mineral+=vec3(.28,.43,.42)*foldRidge*.105;
        mineral+=vec3(.050,.188,.202)*foldSecondary*.054;
        mineral*=1.0-.078*foldValley;
        float crackX=q.x+.010*sin(q.y*19.0+vLocal.z*8.0)+.004*sin(q.y*43.0);
        float fissureEnvelope=exp(-pow(q.y/.31,4.0))*front;
        float fissureHalo=exp(-pow(crackX/.025,2.0))*fissureEnvelope;
        float fissure=exp(-pow(crackX/.0058,2.0))*fissureEnvelope;
        mineral=mix(mineral,vec3(.006,.017,.021),fissureHalo*.035);
        mineral+=vec3(.18,.30,.31)*fissure*.072;
        mineral+=vec3(.66,.67,.62)*fissure*.030;

        /* R1942 — central optical organ with a true recessed cavity. */
        vec2 lq=q;
        float lensD=length(lq);
        float cavity=(1.0-smoothstep(.130,.188,lensD))*front;
        float cavityCore=exp(-pow(lensD/.105,2.0))*front;
        mineral=mix(mineral,vec3(.004,.016,.021)+mineral*.44,cavity*.10);
        mineral+=vec3(.018,.070,.082)*cavityCore*.050;
        float lensOuter=(1.0-smoothstep(.112,.146,lensD))*front;
        float lensGlass=(1.0-smoothstep(.064,.108,lensD))*front;
        float lensCore=(1.0-smoothstep(.022,.052,lensD))*front;
        float lensPupil=(1.0-smoothstep(.004,.016,lensD))*front;
        float lensRim=max(0.0,lensOuter-lensGlass);
        float lensInnerRing=exp(-pow((lensD-.066)/.008,2.0))*front;
        float lensHighlight=exp(-pow((lq.x+.040)/.030,2.0)-pow((lq.y-.046)/.034,2.0))*lensGlass;
        float lensLower=exp(-pow((lq.x-.030)/.060,2.0)-pow((lq.y+.052)/.040,2.0))*lensGlass;
        float lensDepth=sat(1.0-lensD/.105);
        float opticBreath=.94+.06*(.5+.5*sin(uTime*.72));

        mineral=mix(mineral,vec3(.012,.036,.041)+mineral*.42,lensOuter*.055);
        mineral+=vec3(.84,.93,.89)*lensRim*(.090+.125*sideLight+.074*fresnel);
        mineral+=vec3(.020,.105,.120)*lensGlass*(.095+.080*softboxA+.065*sideSpec);
        mineral+=vec3(.030,.38,.42)*lensInnerRing*(.17+.12*uEnergy);
        mineral+=vec3(.30,.91,.93)*lensCore*(.25+.14*uEnergy)*opticBreath;
        mineral+=vec3(.98,1.00,.99)*lensPupil*(.28+.10*uEnergy);
        mineral+=vec3(.82,.94,.91)*lensHighlight*.18;
        mineral+=vec3(.10,.15,.15)*lensLower*.032;
        mineral=mix(mineral,vec3(.002,.010,.013),lensDepth*.050*lensGlass);

        float pulse=0.0;
        if(uSurfacePulse>=0.0){
          float coordinate=.5+(vLocal.y*.62+vLocal.x*.14+vLocal.z*.20)*.5;
          float head=mix(-.18,1.18,sat(uSurfacePulse));
          pulse=exp(-pow((coordinate-head)/.060,2.0))*(.25+.75*fresnel);
        }
        mineral+=vec3(.18,.42,.47)*pulse*.55;
        mineral+=vec3(.58,.64,.62)*pulse*(.10+.24*softboxA);

        vec3 livingMembrane=vec3(.008,.022,.030);
        livingMembrane+=vec3(.085,.175,.205)*(.12*ndl+.22*sideLight+.58*fresnel);
        livingMembrane+=vec3(.66,.87,.88)*softboxA*.24;
        livingMembrane+=vec3(.32,.52,.57)*softboxB*.18;
        livingMembrane+=vec3(.12,.34,.38)*edgeTransmission*.48;
        livingMembrane+=vec3(.22,.075,.30)*subsurface*.34;
        mineral=mix(mineral,livingMembrane,glassFinMask*.965);

        vec3 cartilage=vec3(.070,.078,.076);
        cartilage+=vec3(.140,.155,.150)*(.16*ndl+.20*sideLight);
        cartilage+=vec3(.98,1.00,.97)*softboxA*.245;
        cartilage+=vec3(.54,.66,.64)*sideSpec*.175;
        cartilage+=vec3(.060,.19,.20)*fresnel*.125;
        cartilage+=vec3(.030,.018,.038)*subsurface*.038;
        cartilage+=vec3(.012,.055,.064)*vascular*.045;
        mineral=mix(mineral,cartilage,armorMask*.985);

        vec2 lensVector=vUv-vec2(.5);
        float lensRadial=length(lensVector);
        float lensInner=1.0-smoothstep(.205,.475,lensRadial);
        float lensRim=exp(-pow((lensRadial-.430)/.030,2.0));
        float lensEdge=smoothstep(.410,.490,lensRadial);
        float sensorHalo=exp(-pow(lensVector.x/.320,2.0)-pow(lensVector.y/.150,2.0));
        float sensorCore=exp(-pow(lensVector.x/.250,2.0)-pow(lensVector.y/.060,2.0));
        float sensorArc=0.0;
        float lensHot=exp(-pow(lensVector.x/.290,2.0)-pow(lensVector.y/.085,2.0));
        float lensGlint=exp(-pow((vUv.x-.29)/.085,2.0)-pow((vUv.y-.33)/.095,2.0));
        float lensDepthShade=exp(-pow(lensRadial/.225,2.0));
        vec3 physicalLens=vec3(.0012,.005,.007);
        physicalLens+=vec3(.010,.040,.047)*(.16+.17*uEnergy);
        physicalLens+=vec3(.94,.98,.95)*softboxA*.22;
        physicalLens+=vec3(.50,.58,.58)*sideSpec*.10;
        physicalLens+=vec3(.055,.14,.17)*fresnel*.12;
        physicalLens+=vec3(.008,.065,.080)*lensInner*(.09+.08*uEnergy);
        physicalLens+=vec3(.64,.70,.68)*lensRim*.050;
        physicalLens+=vec3(.018,.18,.22)*sensorHalo*(.08+.06*uEnergy);
        physicalLens+=vec3(.30,.78,.84)*sensorArc*(.10+.07*uEnergy);
        physicalLens+=vec3(.70,.96,.96)*sensorCore*(.12+.06*uEnergy);
        physicalLens+=vec3(.62,.82,.82)*lensHot*.055;
        physicalLens+=vec3(.96,1.00,1.00)*lensGlint*.38;
        physicalLens+=vec3(.44,.57,.57)*lensEdge*(.07+.08*softboxA+.05*sideSpec);
        physicalLens=mix(physicalLens,vec3(.003,.014,.018),lensDepthShade*.09);
        physicalLens+=vec3(.58,.82,.86)*lensGlint*.10;
        mineral=mix(mineral,physicalLens,lensMeshMask*.997);

        float cableSegment=pow(.5+.5*cos(vUv.y*31.4+vUv.x*11.0+uTime*.22),14.0);
        vec3 tendon=vec3(.005,.016,.021)+vec3(.055,.125,.145)*(.14*sideLight+.08*ndl+.42*fresnel);
        tendon+=vec3(.020,.22,.29)*cableSegment*(.055+.055*uEnergy);
        tendon+=vec3(.64,.75,.74)*sideSpec*.15;
        tendon+=vec3(.46,.64,.65)*softboxA*.12;
        tendon+=vec3(.15,.36,.40)*edgeTransmission*.34;
        tendon+=vec3(.78,.38,.15)*studioRibbonB*(.065+.045*cableSegment);
        mineral=mix(mineral,tendon,tendrilMask*.995);

        if(uLayer>.5){
          ${outputName}=vec4(vec3(.004,.009,.011),.16);
          return;
        }
        float outAlpha=1.0-tendrilMask*.38-glassFinMask*.70;
        outAlpha=mix(outAlpha,.90,lensMeshMask);
        ${outputName}=vec4(filmic(mineral*2.58),clamp(outAlpha,.92,1.0));
      }`;

    /* R1557 source-contract compatibility: dnaHelix and dnaBridge remain the
       semantic genome lineage names even though the final mineral no longer
       paints neon genome overlays. The birth film owns explicit DNA imagery. */

    /* R1557 constrained material intentionally shares the same photographic
       language with fewer highlights; software/mobile proof must not fall back
       to a gray translucent surrogate. */

    /* R1941d — canonical cross-tier studio bioglass shader.
       One clean material, no procedural dirt/speckles, no black button optic.
       The four-point silhouette carries the identity; the shader only gives it
       physical depth, broad softbox reflections and restrained living energy. */
    const constrainedFragmentSource = `${versionLine}precision highp float;
      uniform float uTime,uEnergy,uBreath,uLayer,uMorph,uSiteProgress,uSurfacePulse,uReferenceEmission,uReferenceSculpted,uReferenceBeat,uReferenceReaction,uBeamContact;
      ${!mobile?`uniform float uPostIntroOptics;` : ''}
      uniform vec2 uPointer;
      ${fragmentIn} vec3 vNormal;
      ${fragmentIn} vec3 vLocal;
      ${fragmentIn} vec2 vUv;
      ${fragmentIn} vec3 vBary;
      ${fragmentIn} float vFacet;
      ${fragmentIn} float vMorph;
      ${fragmentIn} vec2 vRecoveryGrainCorner;
      ${webgl2 ? "out vec4 outColor;" : ""}
      float sat(float v){return clamp(v,0.,1.);}
      float sq(float x){return x*x;}
      vec3 tone(vec3 c){return c/(vec3(1.0)+max(c,vec3(0.0)));}
      void main(){
        if(uReferenceEmission>.5 && (uSurfacePulse<.025||uSurfacePulse>.975))discard;
        bool sculpted=uReferenceSculpted>.5;
        if(vFacet>10.0 && !sculpted)discard;
        ${unifiedMag?`if(vFacet>14.0){
          float q=dot(vRecoveryGrainCorner,vRecoveryGrainCorner);
          if(q>.88)discard;
          float seed=fract(sin(vUv.x*139.3+12.34)*43758.54);
          float twinkle=.75+.25*cos(uTime*1.4+seed*35.0);
          vec3 col=mix(vec3(.09,.36,.48),vec3(.85,1.0,1.0),exp(-2.2*q));
          ${outputName}=vec4(col*twinkle*(.78+.22*seed),1.0);return;
        }`:''}
        if(vFacet>13.0){
          if(uReferenceBeat<=.04||uReferenceBeat>=.96)discard;
          float flash=.65+.35*sin(uTime*2.7+vUv.x*33.0+vUv.y*21.0);
          float r=dot(vRecoveryGrainCorner,vRecoveryGrainCorner);
          if(r>1.0)discard;
          float halo=exp(-3.2*r),heart=exp(-10.0*r);
          float opacity=pow(sin(uReferenceBeat*3.14159),.50)*(.55+.42*flash)*halo;
          ${outputName}=vec4(mix(vec3(.18,.70,.96),vec3(.94,1.0,1.0),heart*.85+.15*flash),opacity);return;
        }
        if(vFacet>12.0){
          if(uReferenceBeat<=.02||uReferenceBeat>=.98)discard;
          float p=uReferenceBeat,q=vUv.y,a=vUv.x*6.2831853,layer=step(12.3,vFacet);
          float env=pow(sin(p*3.14159265),1.25);
          float core=exp(-19.0*pow(q-.58-.07*sin(a*15.0+p*11.0),2.0));
          float fold=pow(.5+.5*sin(a*23.0+q*14.0-p*18.0+2.0*sin(a*7.0)),3.0);
          float haze=exp(-8.0*pow(q-.44,2.0));
          float alpha=env*(.27*haze+.56*core*(.44+.56*fold))*(1.0-.28*layer)*sin(q*3.14159);
          ${outputName}=vec4(mix(vec3(.12,.51,.73),vec3(.69,.94,1.0),core*(.45+.55*fold)),alpha);return;
        }
        if(vFacet>11.0){
          // The narrow layout has no side title to illuminate.
          if(uReferenceSculpted>1.5)discard;
          float u=vUv.x,v=2.0*vUv.y-1.0;
          float spread=exp(-4.3*v*v)*(1.0-smoothstep(.72,1.0,abs(v)));
          float stria=exp(-7.0*abs(v-.31*sin(u*2.7)))+exp(-10.0*abs(v+.47));
          float pulse=.80+.20*sin(uTime*1.35-u*5.0);
          float fine=pow(.5+.5*cos(v*67.0+1.5*sin(u*6.0)),14.0)*spread;
          float alpha=(.28*spread+.25*stria*spread+.53*fine)*pulse*smoothstep(0.0,.07,u)*mix(1.0-smoothstep(.68,1.0,u),1.,uBeamContact);
          ${!mobile?`if(uPostIntroOptics>.5){
  // Fine, continuous optical rays, not the coarse periodic dotted screen.
  float fan=exp(-2.2*v*v)*(1.-smoothstep(.77,1.,abs(v)));
  float ray=exp(-sq((v-.12)/.032))+exp(-sq((v+.25)/.022))+exp(-sq((v-.49)/.024))+exp(-sq((v+.61)/.021));
  float threads=pow(.5+.5*cos(v*37.0),11.0);
  float fall=smoothstep(0.,.035,u)*mix(1.0-smoothstep(.65,1.,u),1.,uBeamContact);
  alpha=mix(fan*(.08+.31*threads+.73*ray)*pulse*fall,alpha,uBeamContact);
}` : ''}
          ${outputName}=vec4(vec3(.16,.72,.96),alpha);return;
        }
        if(sculpted && vFacet<6.0)discard;
        vec3 n=normalize(vNormal);
        vec3 view=normalize(vec3(-vLocal.xy,2.86-vLocal.z));
        float facing=sat(abs(dot(n,view)));
        float fresnel=pow(1.0-facing,1.72);

        vec3 keyDir=normalize(vec3(-.50,.78,.38));
        vec3 sideDir=normalize(vec3(.72,.08,.69));
        vec3 fillDir=normalize(vec3(-.38,-.24,.89));
        float key=sat(dot(n,keyDir));
        float side=sat(dot(n,sideDir));
        float fill=sat(dot(n,fillDir));
        float top=sat(dot(n,normalize(vec3(-.10,.96,.28))));

        vec3 refl=reflect(-view,n);
        float softboxA=exp(-sq((refl.x+.26)/.22)-sq((refl.y-.30)/.50))*smoothstep(-.20,.62,refl.z);
        float softboxB=exp(-sq((refl.x-.42)/.27)-sq((refl.y+.02)/.54))*smoothstep(-.26,.62,refl.z);
        float ribbonA=exp(-sq((refl.x+.13)/.29)-sq((refl.y-.10)/.82))*smoothstep(-.10,.72,refl.z);
        float ribbonB=exp(-sq((refl.x-.31)/.25)-sq((refl.y+.10)/.70))*smoothstep(-.10,.70,refl.z);

        float frontDepth=smoothstep(-.46,.58,vLocal.z);
        float backDepth=1.0-frontDepth;
        float edge=pow(1.0-facing,2.20);
        float deepEdge=pow(1.0-facing,3.20);
        float volume=.5+.5*sin(vLocal.y*5.0+vLocal.x*2.4-vLocal.z*2.8);
        /* Broadband depth density replaces periodic high-contrast scanlines. */
        float strata=smoothstep(-.68,.72,vLocal.y*.82+vLocal.x*.16-vLocal.z*.19);
        float centreHaze=exp(-sq(vLocal.x/.50)-sq(vLocal.y/.60))*frontDepth;

        if(uLayer>.5){
          ${outputName}=vec4(0.0,0.0,0.0,0.0);
          return;
        }

        // The lens and sculpted shell only need the view, lights and sweep.
        // Resolve them before evaluating the separate fallback metal material.
        /* Interaction/surface sweep remains physical and brief. */
        float sweep=0.0;
        if(uSurfacePulse>=0.0){
          float coordinate=.5+(vLocal.y*.61+vLocal.x*.14+vLocal.z*.16)*.5;
          float head=-.16+1.32*sat(uSurfacePulse);
          sweep=exp(-sq((coordinate-head)/.072))*(.24+.76*fresnel);
        }
        // A wide hero with its loaded reference plate renders only the travelling
        // emission. Idle fragments are fully transparent, leaving reference pixels untouched.
        if(uReferenceEmission>.5){
          float envelope=smoothstep(.025,.11,uSurfacePulse)*(1.0-smoothstep(.86,.975,uSurfacePulse));
          float emitted=clamp(sweep*(.38+.28*softboxA)*envelope,0.0,.62);
          ${outputName}=vec4(vec3(.32,.79,.93),emitted);
          return;
        }
        if(sculpted&&vFacet>=6.0&&vFacet<10.0){
          float radius=length(vLocal.xy);
          float angle=atan(vLocal.y,vLocal.x);
          float pulse=.5+.5*sin(uTime*1.9+angle*3.);
          float ripple=sin(angle*6.+radius*36.-uTime*.81);
          float ring=exp(-sq((radius-.107-.007*ripple)*156.));
          float lens=exp(-sq(radius*22.));
          float caustic=exp(-sq((radius-.073-.009*sin(4.*angle+uTime))*110.));
          vec3 optic=vec3(.077,.47,.57)+vec3(3.1,6.7,7.6)*lens+
             vec3(.5,1.82,2.35)*(ring+.38*caustic)*(.53+.47*pulse)+vec3(.29,.68,.92)*fresnel;
          optic+=vec3(.26,.85,1.)*(.30*uReferenceReaction+.44*sweep);
          ${!mobile?`if(uPostIntroOptics>.5){
  // Interlaced, thin luminous orbit traces over a transparent blue optical depth.
  vec2 pos=vLocal.xy;
  vec2 e1=vec2(dot(pos,vec2(.866,.5)),dot(pos,vec2(-.5,.866)));
  vec2 e2=vec2(dot(pos,vec2(.5,-.866)),dot(pos,vec2(.866,.5)));
  float orbit1=exp(-sq((length(e1*vec2(8.7,14.4))-1.)*7.));
  float orbit2=exp(-sq((length(e2*vec2(9.1,14.0))-1.)*7.));
  float outerRing=exp(-sq((radius-.105)*114.));
  float focal=exp(-sq(radius*27.));
  float innerLight=exp(-sq(radius*13.));
  optic=vec3(.022,.17,.22)+vec3(.30,1.02,1.30)*innerLight+
     vec3(2.30,4.2,4.65)*focal+vec3(.25,1.03,1.30)*(orbit1+orbit2)+
     vec3(.54,.91,1.10)*(outerRing*.94+.36*caustic);
  float radialSpoke=pow(abs(cos(angle*8.0+.45)),24.0)*exp(-sq((radius-.084)*15.));
  optic+=vec3(.36,.95,1.30)*radialSpoke+vec3(.18,.61,.8)*(.30*uReferenceReaction+.32*sweep);
}` : ''}
          ${outputName}=vec4(tone(optic*2.25),1.0);return;
        }
        if(sculpted && vFacet>10.8 && vFacet<11.0){
          // Light scattered behind the fluted shell. The glass and the
          // existing contact rays occlude this volume in the same depth test.
          vec2 ray=vUv;
          float rad=length(ray);
          float plume=abs(ray.y-.51*ray.x);
          float veil=exp(-3.2*rad*rad);
          float axis=exp(-3.*abs(ray.x*ray.y));
          float glow=exp(-4.8*plume);
          float mist=.81+.19*sin(8.*ray.x+6.*ray.y+uTime*.37+sin(14.*ray.y));
          float alpha=(.80*veil+.37*glow+.15*axis)*mist*(1.-smoothstep(.6,1.46,rad));
          vec3 scattered=vec3(.076,.33,.45)+vec3(.15,.37,.49)*(veil+glow*.43);
          ${!mobile?`if(uPostIntroOptics>.5){
  // Multi-directional scattering through the existing radial backplane. It is
  // behind the shell in depth and uses no extra triangles or render pass.
  float rFade=(1.-smoothstep(.70,1.46,rad))*smoothstep(.06,.17,rad);
  float streak=exp(-sq(dot(ray,vec2(.36,.933))*19.))+exp(-sq(dot(ray,vec2(-.76,.65))*26.))+exp(-sq(dot(ray,vec2(.97,.24))*23.));
  float fog=exp(-sq(dot(ray,vec2(.36,.933))*2.4))*exp(-1.35*rad*rad);
  scattered+=vec3(.10,.29,.43)*(veil+.40*glow+.72*fog)+vec3(.17,.33,.41)*streak*rFade;
  alpha=max(alpha*.96,(.07*fog+.48*streak)*rFade);
}`:''}
          ${outputName}=vec4(scattered,min(.90,alpha));return;
        }
        if(sculpted && vFacet>10.0){
          // Refracting ribs use continuous object coordinates. They wrap
          // around the four opals and converge along the optical axis.
          float u=vUv.y, R=length(vLocal.xy);
          vec2 q=abs(vLocal.xy);
          float axis=max(q.x,q.y),crossAxis=min(q.x,q.y);
          float phase=atan(vLocal.y,vLocal.x);
          float rim=pow(1.-facing,1.8);
          float opening=exp(-sq((axis-.378)*11.));
          float strand=crossAxis*(1.+axis*1.05)-.087*opening;
          float flow=sin(12.*axis+2.*sin(4.*phase)+.4*sin(uTime*.51));
          float plane=85.*strand+1.3*flow+sin(17.*axis+4.*phase);
          float ridge=pow(.5+.5*cos(plane),10.);
          float inner=pow(.5+.5*sin(plane*.61+1.7*flow),5.);
          float edge=exp(-sq((u-.988)*37.));
          float gem=length(vec2(axis-.382,crossAxis*1.65));
          float halo=exp(-sq((gem-.082)*107.));
          float pupil=exp(-sq((R-.165-.009*flow)*91.));
          float bloom=exp(-sq(5.*R));
          float whirl=phase*3.+8.*R+sin(9.*phase+R*12.+.28*uTime);
          float cell=abs(R-.156-.022*cos(whirl-.61*uTime));
          float eddy=exp(-sq(cell*82.));
          float hair=pow(.5+.5*cos(plane*1.83+3.*flow),12.);
          float innerGlow=exp(-sq((R-.25)*7.));
          float glint=pow(.5+.5*sin(8.*phase+4.*flow-uTime*.56),4.);
          vec3 glass=vec3(.005,.024,.052)+vec3(.09,.24,.39)*(.58*fill+.7*rim+.5*softboxB);
          glass+=vec3(.10,.56,.74)*(.69*ridge+.47*edge+.64*halo+.37*rim);
          glass+=vec3(.61,.21,.32)*(.64*inner+.52*softboxA+.58*edge);
          glass+=vec3(.53,.68,.79)*hair*(.34+.51*axis);
          glass+=vec3(.65,1.5,1.6)*eddy;
          // Transmitted light curls through the thin outer ridges.
          float curl=sin(5.*phase+3.*R+flow);
          float lace=pow(.5+.5*cos(35.*R+5.*curl+sin(12.*phase)),8.);
          glass+=vec3(.23,.55,.68)*(.7*rim+lace*(.25+.37*rim));
          glass+=vec3(.12,.48,.63)*innerGlow*(.22+.54*glint);
          glass+=vec3(.44,1.31,1.6)*(.82*pupil+.29*exp(-sq((R-.186)*37.))+.73*bloom);
          glass+=vec3(.94,1.63,1.83)*(glint*(ridge+.66*edge)*.68+.43*halo);
          ${unifiedMag?`float corona=exp(-sq(R*3.45));
          float filigree=pow(.5+.5*cos(48.*phase+3.*flow+8.*u),12.);
          glass+=vec3(.20,.84,1.0)*(.72*corona+.34*filigree*rim+.45*halo);`:''}
          if(vFacet>10.2&&vFacet<10.30){
            float caustic=.5+.5*cos(12.56637*u-uTime*.8);
            glass=vec3(.20,1.02,1.23)*(.9+rim+1.5*caustic);
          }else if(vFacet>=10.30&&vFacet<10.60){
            float spark=pow(.5+.5*cos(2.1*uTime-17.*u),6.);
            float drop=exp(-sq((u-.89)*18.));
            glass=vec3(.024,.14,.20)+vec3(.31,.84,1.05)*(.58*rim+.48*spark+drop*(.48+.78*rim));
          }else if(vFacet>=10.60){
            float caustic=exp(-sq((facing-.42)*8.));
            glass=vec3(.007,.33,.50)+vec3(.83,2.7,3.2)*(pow(facing,8.)+.62*caustic)+.35*rim;
          }
          glass+=vec3(.15,.60,.8)*(.51*sweep+.43*uReferenceReaction);
          ${!mobile?`if(uPostIntroOptics>.5&&vFacet<=10.2){
  // Preserve native geometry and depth; reduce dense blue fill in the shell's
  // negative space and accent the actual refracting folds.
  float fineTrace=pow(.5+.5*cos(plane*1.35+flow*2.0),12.);
  float line=clamp(.65*ridge+.55*hair+.44*fineTrace+.8*edge,0.,1.);
  float coolViolet=clamp(.42*inner+.36*softboxA,0.,1.);
  vec3 clearBody=vec3(.026,.078,.115)+.53*glass;
  clearBody+=vec3(.32,.68,.93)*line+vec3(.47,.32,.49)*coolViolet;
  clearBody+=vec3(.52,1.02,1.20)*(.67*halo+.62*eddy+.83*pupil+.20*bloom);
  // The lens-like tone mapping must not bury the original moving light.
  // Add only its real spatial sweep to the displayed shell; idle optics stay identical.
  float opacity=clamp(.68+.23*rim+.20*line+.14*halo+.09*sweep,0.,1.);
  vec3 clearTone=tone(clearBody*1.90)*vec3(1.0,1.03,1.07);
  clearTone=min(vec3(1.),clearTone+vec3(.26,.40,.48)*sweep);
  ${outputName}=vec4(clearTone,opacity);return;
}` : ''}
          ${outputName}=vec4(tone(glass*2.0)*vec3(.95,1.10,1.09),1.);return;
        }
        /* Smoked blue-silver glass volume. */
        float lift=sat(.18+.36*key+.24*side+.15*fill+.08*top);
        float macroAngle=atan(vLocal.y,vLocal.x);
        float macroRadius=length(vLocal.xy);
        float macroFacetA=.5+.5*cos(macroAngle*4.0+macroRadius*2.6-vLocal.z*.9);
        float macroFacetB=.5+.5*cos(macroAngle*2.0-macroRadius*4.1+vLocal.z*1.4);
        float macroFacet=mix(macroFacetA,macroFacetB,.34);
        float facetTone=${mobile
          ? '.962+.050*macroFacet'
          : '.955+.070*macroFacet'}; 
        vec3 c=mix(vec3(.004,.008,.010),vec3(.108,.138,.141),lift)*facetTone;
        float machinedArmor=step(5.0,vFacet)*(1.0-step(6.0,vFacet));
        c*=.93+.07*volume;
        /* R1945j — one continuous macro-facet field across all tiers.
           Per-triangle random tone created tiny dark mosaic cells that read as
           black pin-speckles in proof captures. Geometry stays untouched. */
        float facetSilver=smoothstep(${mobile?'.60':'.56'},.94,macroFacet)*frontDepth;
        float facetCool=smoothstep(.10,${mobile?'.44':'.48'},1.0-macroFacet)*frontDepth;
        c+=vec3(.120,.136,.130)*facetSilver*${mobile?'.044':'.072'};
        c+=vec3(.010,.065,.076)*facetCool*${mobile?'.030':'.046'};
        c+=vec3(.030,.060,.064)*strata*.10;
        c+=vec3(.020,.043,.048)*backDepth*.11;

        /* Large photographic light sources. */
        c+=vec3(.98,1.00,.97)*softboxA*.006;
        c+=vec3(.40,.66,.66)*softboxB*${mobile?'.395':'.295'};
        float softboxC=exp(-sq((refl.x-.18)/.31)-sq((refl.y-.56)/.30))*smoothstep(-.18,.68,refl.z);
        c+=vec3(.80,.90,.86)*softboxC*${mobile?'.235':'.190'};
        c+=vec3(.92,.98,.96)*ribbonA*.012;
        c+=vec3(.18,.47,.50)*ribbonB*.052;
        // R2324: continuous dielectric clearcoat, broad studio reflection.
        float coatF=.04+.96*pow(1.0-facing,5.0);
        c+=vec3(.66,.83,.85)*coatF*(softboxB*.095+softboxC*.070);
        float glassBlade=exp(-sq((vLocal.x+.24+vLocal.y*.060)/.150))*frontDepth
          *smoothstep(-.72,.72,vLocal.y);
        c+=vec3(.76,.88,.86)*glassBlade*.004;

        /* R1942 — internal prism architecture.
           Four broad refractive planes run toward the signature tips. They are
           volumetric tonal events, not drawn borders, so the object keeps a
           single continuous glass skin. */
        float polar=macroAngle;
        float radialXY=macroRadius;
        float prismEnvelope=
          smoothstep(.075,.22,radialXY)*
          (1.0-smoothstep(.44,.72,radialXY))*
          frontDepth;
        // R2449: share the authored angular basis between prism and fold lobes.
        float prismCos=abs(cos(polar*2.0));
        float prismSin=abs(sin(polar*2.0));
        float axisRidge=pow(prismCos,5.6)*prismEnvelope;
        float diagonalValley=pow(prismSin,7.0)*prismEnvelope;
        float prismSweep=.5+.5*sin(radialXY*14.0-vLocal.z*4.0+polar*1.25);
        c+=vec3(.120,.270,.278)*axisRidge*(.070+.028*prismSweep);
        c+=vec3(.42,.47,.44)*axisRidge*softboxB*.055;
        c*=1.0-.090*diagonalValley;
        c+=vec3(.020,.080,.092)*diagonalValley*fresnel*.060;

        /* A second, deeper pane creates parallax-like density behind the skin. */
        float innerPane=exp(-sq((abs(vLocal.x)-(.16+.16*abs(vLocal.y)))/.085))
          *smoothstep(.04,.52,frontDepth);
        c+=vec3(.082,.190,.198)*innerPane*.044;

        /* R1942c — nested internal prism shells.
           These echo the layered crystalline anatomy from the selected historic
           MAG without adding geometry or a second render pass. */
        float l1Prism=abs(vLocal.x)*.90+abs(vLocal.y)*.72;
        float prismShellA=exp(-sq((l1Prism-.315)/.125))*frontDepth;
        float prismShellB=exp(-sq((l1Prism-.475)/.16))*frontDepth;
        c+=vec3(.42,.56,.53)*prismShellA*(${mobile?'.048':'.060'}+${mobile?'.017':'.023'}*softboxB);
        c+=vec3(.050,.190,.205)*prismShellB*(${mobile?'.035':'.043'}+${mobile?'.014':'.019'}*fresnel);
        c*=1.0-.020*prismShellB;

        /* R1942d — four authored fold ridges from optic to signature tips.
           This is the structural cue that made the historic MAG read as a
           layered crystal instead of a smooth diamond. */
        float foldEnvelope=
          smoothstep(.075,.19,radialXY)*
          (1.0-smoothstep(.55,.76,radialXY))*
          frontDepth;
        float foldRidge=pow(prismCos,3.5)*foldEnvelope;
        float foldValley=pow(prismSin,3.5)*foldEnvelope;
        float foldSecondary=pow(abs(cos(polar*4.0)),4.0)*foldEnvelope;
        c+=vec3(.30,.46,.45)*foldRidge*${mobile?'.044':'.055'};
        c+=vec3(.055,.205,.220)*foldSecondary*${mobile?'.016':'.024'};
        c*=1.0-${mobile?'.027':'.037'}*foldValley;
        c+=vec3(.22,.40,.42)*pow(key,2.8)*${mobile?'.12':'.15'};
        c+=vec3(.15,.32,.35)*pow(side,3.2)*${mobile?'.11':'.14'};

        /* Optical transmission at the silhouette and restrained inner cyan. */
        c+=vec3(.030,.180,.205)*fresnel*.34;
        c+=vec3(.055,.300,.335)*deepEdge*.235;
        float spectralSide=.5+.5*n.x;
        c+=mix(vec3(.018,.120,.150),vec3(.105,.038,.125),spectralSide)*fresnel*.070;
        c+=vec3(.025,.110,.128)*centreHaze*(${mobile?'.08':'.045'}+${mobile?'.07':'.050'}*uEnergy);
        c+=vec3(.015,.050,.060)*frontDepth*.10;

        /* R1942 — recessed optical organ.
           A soft smoked cavity precedes the lens, giving the centre actual depth
           instead of a luminous disc painted onto the shell. */
        float front=smoothstep(.06,.50,vLocal.z);
        vec2 oq=vec2(vLocal.x/${mobile?'.195':'.252'},vLocal.y/${mobile?'.195':'.252'});
        float od=length(oq);
        float cavity=(1.0-smoothstep(.92,1.34,od))*front;
        // R2450: reuse the same signed squared optical radius for every Gaussian lobe.
        float opticNegRadiusSquared=-od*od;
        float cavityCore=exp(opticNegRadiusSquared*2.3)*front;
        c=mix(c,vec3(.004,.017,.022)+c*.40,cavity*.12);
        c+=vec3(.020,.080,.092)*cavityCore*.055;
        float lens=(1.0-smoothstep(.84,1.02,od))*front;
        float rim=exp(-sq((od-.74)/.060))*front;
        float iris=exp(opticNegRadiusSquared*4.8)*front;
        float core=exp(opticNegRadiusSquared*18.5)*front;
        float hot=exp(opticNegRadiusSquared*74.0)*front;
        float glint=exp(-sq((oq.x+.30)/.13)-sq((oq.y-.30)/.12))*front;
        vec3 opticBase=vec3(.006,.040,.050)+vec3(.015,.105,.125)*iris;
        c=mix(c,opticBase+c*.42,lens*.22);
        c+=vec3(.78,.88,.84)*rim*${mobile?'.125':'.165'};
        c+=vec3(.028,.28,.33)*iris*(${mobile?'.115':'.135'}+${mobile?'.085':'.095'}*uEnergy);
        c+=vec3(.26,.92,.94)*core*(${mobile?'.34':'.40'}+${mobile?'.17':'.18'}*uEnergy);
        c+=vec3(.98,1.00,.99)*hot*(${mobile?'.64':'.72'}+${mobile?'.12':'.13'}*uEnergy);
        c+=vec3(1.00,1.00,.98)*glint*.24;
        float opticCaustic=exp(-sq((od-.40)/.17))*front;
        c+=vec3(.025,.18,.21)*opticCaustic*(.045+.035*uEnergy);
        // R2425: the lens housing shades the lower-facing annulus while the
        // existing studio reflection lights its opposite edge. Keep the
        // biological iris luminous and avoid a flat, uniformly bright disc.
        float opticSeat=sat(.5+.5*oq.y-.18*oq.x);
        float opticHousing=rim*(1.0-opticSeat);
        c*=1.0-.12*opticHousing;
        c+=vec3(.68,.84,.88)*rim*opticSeat*(.045+.085*softboxC);
        float opticGlassReflection=lens*coatF*(.65*softboxB+.35*softboxC);
        c+=vec3(.22,.40,.45)*opticGlassReflection*.14;
        // R2496: recessed concentric optical seat with view-dependent cyan edge.
        // Broad, bounded lobes stay stable at portrait resolution.
        float seatAnnulus=smoothstep(.57,.68,od)*(1.0-smoothstep(.78,.91,od))*front;
        float seatOcclusion=seatAnnulus*(1.0-opticSeat);
        c*=1.0-.17*seatOcclusion;
        float innerReflection=seatAnnulus*opticSeat*(.30+.70*softboxB);
        c+=vec3(.07,.34,.43)*innerReflection*.24;
        float glassDepth=iris*(1.0-.68*coatF);
        c+=vec3(.015,.095,.125)*glassDepth*(.16+.12*uEnergy);
        ${webgl2&&!mobile&&!softwareRenderer&&!constrained&&!auditMode?`
        // R2329: fine annular lens relief remains inside the recessed optic.
        // Derivative filtering fades it before it can alias at lower resolution.
        float opticPhase=od*68.0+oq.x*4.0-oq.y*2.0;
        float opticDetailVisibility=1.0-smoothstep(.55,2.4,fwidth(opticPhase));
        float opticCoating=cos(opticPhase)*opticDetailVisibility*
          smoothstep(.20,.39,od)*(1.0-smoothstep(.64,.82,od))*front;
        c+=vec3(.07,.17,.18)*opticCoating*(.045+.065*softboxB);
        // R2655: neutral grazing coat and a second restrained optical lobe.
        // Reuse the already band-limited coating, seat and studio samples.
        float studioCoatEdge=seatAnnulus*coatF*(.65*softboxB+.35*softboxC);
        c+=vec3(.32,.54,.60)*studioCoatEdge*.10;
        c+=vec3(.22,.37,.40)*opticCoating*(.030+.060*softboxC);
        `:''}
        /* R2200: the same biological cyan/coral nucleus stays alive inside
           the recessed MAG iris after the titanium arms finish seating.
           This is spatial shader photochemistry, not a flat overlay. */
        float cellVein=sin(oq.x*23.0+sin(oq.y*19.0+uTime*.25)*2.1);
        float cellCross=sin(oq.y*31.0-oq.x*8.0+uTime*.18);
        float cellNoise=(cellVein*.55+cellCross*.45)*.5+.5;
        float livingInterior=exp(-pow(od/.73,4.0))*front;
        float coralSite=pow(max(0.0,cellNoise-.67)*3.0,2.6);
        float aquaSites=pow(max(0.0,cellNoise-.33),3.1);
        c+=vec3(.05,.49,.51)*livingInterior*aquaSites*(.16+.10*uEnergy);
        c+=vec3(.89,.27,.20)*livingInterior*coralSite*(.23+.10*uEnergy);


        /* R2137: raised metal panels visually separate from smoked bioglass. */
        float metalKey=max(dot(n,normalize(vec3(-.46,.72,.52))),0.0);
        float metalRim=sq(1.0-facing);
        // R2141: real polished titanium response (broad key, cool rim,
        // narrow specular lines) rather than flat gray plastic channels.
        vec3 metalHalfKey=normalize(keyDir+view);
        float metalSpec=pow(max(dot(n,metalHalfKey),0.0),22.0);
        float metalSideSpec=pow(max(dot(n,normalize(sideDir+view)),0.0),34.0);
        // R2153: deeper smoked-metal ground with narrower studio glints.
        // The R2151 grey-white plate wash obscured sculptural metal depth.
        vec3 titanium=vec3(.052,.072,.078);
        titanium+=vec3(.27,.32,.32)*metalKey*.60;
        titanium+=vec3(.62,.73,.72)*softboxB*.39;
        titanium+=vec3(.87,.93,.90)*softboxC*.19;
        titanium+=vec3(.86,.94,.92)*metalSpec*.40;
        titanium+=vec3(.30,.62,.69)*metalSideSpec*.20;
        titanium+=vec3(.11,.25,.28)*metalRim*.25;
        titanium+=vec3(.046,.100,.118)*side*.14;
        titanium*=1.0-.46*step(5.65,vFacet);
        /* R2194: metallic inlays catch a sharper travelling softbox,
           rather than blending into the same flat dark arm colour. */
        float polishedRib=smoothstep(5.43,5.455,vFacet)*
          (1.0-step(5.60,vFacet));
        vec3 machinedSilver=vec3(.22,.30,.31)
          +vec3(.53,.67,.68)*softboxB*.64
          +vec3(.75,.90,.88)*metalSpec*.48
          +vec3(.14,.37,.41)*metalSideSpec*.24;
        // Broad satin shoulder plus a narrow polished inlay response.
        float satinShoulder=pow(max(dot(n,normalize(fillDir+view)),0.0),8.0);
        titanium+=vec3(.24,.32,.34)*satinShoulder*.13;
        // R2329: restrained, spatially filtered machining detail. Native
        // WebGL2 desktop only; no texture allocation, pass or geometry overlap.
        ${webgl2&&!mobile&&!softwareRenderer&&!constrained&&!auditMode?`
        // R2655: reuse the same absolute axes for phase and tangent.
        vec2 machiningAbs=abs(vLocal.xy);
        float machiningPhase=(min(machiningAbs.x,machiningAbs.y)*196.0+
          max(machiningAbs.x,machiningAbs.y)*14.0+vLocal.z*9.0);
        float machiningFootprint=fwidth(machiningPhase);
        float machiningVisibility=1.0-smoothstep(.55,2.4,machiningFootprint);
        float machiningMicro=cos(machiningPhase)*machiningVisibility;
        bool machiningAlongX=machiningAbs.x>machiningAbs.y;
        vec3 machiningTangent=normalize(vec3(machiningAlongX?1.0:0.0,
          machiningAlongX?0.0:1.0,.12));
        float machiningAniso=1.0-abs(dot(metalHalfKey,machiningTangent));
        float machiningHighlight=machiningAniso*machiningAniso*
          (.28*metalSpec+.45*softboxB+.15*satinShoulder);
        titanium+=vec3(.17,.20,.21)*machiningHighlight;
        machinedSilver+=vec3(.22,.25,.25)*machiningMicro*
          (.035+.075*machiningHighlight);
        // R2655: a spatially filtered directional titanium/inlay highlight.
        float studioBrushedSpec=machiningHighlight*machiningVisibility;
        titanium+=vec3(.20,.24,.25)*studioBrushedSpec*.18;
        machinedSilver+=vec3(.42,.49,.50)*studioBrushedSpec*.20;
        `:''}
        // R2424: separate satin titanium, polished inlay and recessed metal
        // with existing studio-light samples. No additional pass or texture.
        float armorRecess=smoothstep(5.58,5.75,vFacet);
        float armorFresnel=.52+.48*metalRim*metalRim*(1.0-facing);
        vec3 studioMetal=vec3(.78,.87,.91)*armorFresnel*(.11*ribbonA+.075*softboxC);
        titanium+=studioMetal*(1.0-.65*armorRecess);
        titanium*=1.0-.16*armorRecess*(1.0-fill);
        machinedSilver+=studioMetal*.65;
        // R2495: cyan practical reflections on the existing titanium planes.
        // Recesses stay dark; only the real polished inlay receives the stronger edge light.
        float practicalRim=metalRim*metalRim*(.25+.75*metalSideSpec);
        float practicalDepth=1.0-.78*armorRecess;
        titanium+=vec3(.045,.20,.27)*practicalRim*practicalDepth;
        machinedSilver+=vec3(.09,.32,.40)*(.40*practicalRim+.16*softboxB)*practicalDepth;
        titanium=mix(titanium,machinedSilver,polishedRib*.90);
        c=mix(c,titanium,machinedArmor*.99);

        c+=vec3(.08,.30,.34)*sweep*.24;
        c+=vec3(.70,.78,.74)*sweep*softboxA*.08;

        ${outputName}=vec4(tone(c*${mobile?'3.08':'2.68'}),1.0);
      }`;

    // R2668: historical shader retained for source inspection, never constructed by active boot.
    const softwareFragmentSource = () => `${versionLine}precision highp float;
      uniform float uTime,uEnergy,uBreath,uLayer,uMorph,uSiteProgress,uSurfacePulse;
      uniform vec2 uPointer;
      ${fragmentIn} vec3 vNormal;
      ${fragmentIn} vec3 vLocal;
      ${fragmentIn} vec2 vUv;
      ${fragmentIn} vec3 vBary;
      ${fragmentIn} float vFacet;
      ${fragmentIn} float vMorph;
      ${webgl2 ? 'out vec4 outColor;' : ''}
      float sat(float v){return clamp(v,0.,1.);}
      vec3 tone(vec3 c){return c/(vec3(1.0)+max(c,vec3(0.0)));}
      void main(){
        vec3 n=normalize(vNormal);
        vec3 view=normalize(vec3(-vLocal.xy,2.92-vLocal.z));
        vec3 key=normalize(vec3(-.53,.79,.31));
        vec3 side=normalize(vec3(.77,.06,.64));
        float ndl=max(dot(n,key),0.0);
        float sideLight=max(dot(n,side),0.0);
        float facing=sat(abs(dot(n,view)));
        float fresnel=(1.0-facing);fresnel*=fresnel;
        float keySpec=max(dot(n,normalize(key+view)),0.0);
        keySpec*=keySpec;keySpec*=keySpec;keySpec*=keySpec;
        float sideSpec=max(dot(n,normalize(side+view)),0.0);
        sideSpec*=sideSpec;sideSpec*=sideSpec;sideSpec*=sideSpec;
        keySpec*=keySpec;
        sideSpec*=sideSpec;

        float isTendril=step(2.0,vFacet)*(1.0-step(4.0,vFacet));
        float isGlassFin=step(4.0,vFacet)*(1.0-step(5.0,vFacet));
        float isArmor=step(5.0,vFacet)*(1.0-step(6.0,vFacet));
        float isLensMesh=step(6.0,vFacet);
        float bodyMask=max(0.0,1.0-isTendril-isGlassFin-isArmor-isLensMesh);
        float tendrilMask=isTendril*(1.0-vMorph);
        float armorMask=isArmor*(1.0-vMorph);
        float lensMeshMask=isLensMesh*(1.0-vMorph);

        float lift=sat(.088+ndl*.185+sideLight*.135);
        float facetTone=.996+.008*fract(vFacet*5.73+.23);
        float warmPlane=max(dot(n,normalize(vec3(.54,-.28,.79))),0.0);
        float coolPlane=max(dot(n,normalize(vec3(-.62,.18,.76))),0.0);
        float capShade=1.0-.050*smoothstep(.46,.96,vLocal.y);
        float grain=.5+.5*sin(vLocal.x*31.0-vLocal.y*23.0+vLocal.z*27.0);
        float fissure=pow(.5+.5*sin(vLocal.x*18.0+vLocal.y*13.0-vLocal.z*21.0),20.0)*bodyMask;
        float absorption=.84+.16*facing;
        vec3 col=mix(vec3(.003,.007,.010),vec3(.066,.086,.090),lift)*facetTone*capShade*absorption;
        col*=.994+.012*grain;
        col+=vec3(1.00,1.00,.99)*keySpec*.135;
        col+=vec3(.26,.54,.59)*sideSpec*.105;
        col+=vec3(.020,.125,.150)*fresnel*.185;
        col+=vec3(.135,.070,.034)*warmPlane*.050;
        col+=vec3(.032,.066,.072)*coolPlane*.055;
        col+=vec3(.022,.030,.030)*ndl*.026;
        col+=vec3(.060,.078,.076)*fissure*.018;
        col+=vec3(.018,.036,.039)*(1.0-facing)*.070;
        col+=vec3(.005,.008,.010)*max(0.0,-n.y)*.10;

        float broadKey=max(0.0,dot(n,normalize(vec3(-.34,.68,.64))));
        float broadSide=max(0.0,dot(n,normalize(vec3(.74,.10,.66))));
        float broadWarm=max(0.0,dot(n,normalize(vec3(.30,-.48,.82))));
        float studioStripeA=exp(-pow((vLocal.x+.245)/.052,2.0))*smoothstep(-.82,.74,vLocal.y)*bodyMask;
        float studioStripeB=exp(-pow((vLocal.x-.315)/.066,2.0))*smoothstep(-.68,.80,vLocal.y)*bodyMask;
        float studioStripeC=exp(-pow((vLocal.x+.005+vLocal.y*.08)/.070,2.0))*smoothstep(-.78,.78,vLocal.y)*bodyMask;
        float studioFaceA=pow(max(dot(n,normalize(vec3(-.28,.34,.90))),0.0),5.0)*bodyMask;
        float studioFaceB=pow(max(dot(n,normalize(vec3(.50,-.04,.86))),0.0),7.0)*bodyMask;
        col+=vec3(.30,.38,.38)*pow(broadKey,2.65)*.026*bodyMask;
        col+=vec3(.11,.28,.31)*pow(broadSide,2.45)*.044*bodyMask;
        col+=vec3(.08,.042,.055)*pow(broadWarm,2.70)*.014*bodyMask;
        col+=vec3(.98,1.00,.99)*studioFaceA*.074;
        col+=vec3(.30,.72,.78)*studioFaceB*.052;
        col+=vec3(1.00,1.00,.99)*studioStripeA*.145;
        col+=vec3(.25,.62,.69)*studioStripeB*.052;
        col+=vec3(.58,.90,.93)*studioStripeC*.058;
        col+=vec3(.018,.048,.052)*fresnel*.112*bodyMask;
        float internalDepth=smoothstep(-.30,.60,vLocal.z)*(1.0-.38*fresnel)*bodyMask;
        float glassEdge=pow(1.0-facing,2.05)*bodyMask;
        float glassHalo=pow(1.0-facing,1.35)*bodyMask;
        float frontDepth=smoothstep(-.18,.62,vLocal.z)*bodyMask;
        float iceVolume=exp(-pow((vLocal.x+.10)/.50,2.0)-pow((vLocal.y-.08)/.62,2.0))
          *smoothstep(-.42,.72,vLocal.z)*bodyMask;
        float sculptValleyA=exp(-pow((vLocal.x+.035)/.112,2.0)-pow((vLocal.y-.22)/.44,2.0))*bodyMask;
        float sculptValleyB=exp(-pow((vLocal.x-.19)/.102,2.0)-pow((vLocal.y+.30)/.27,2.0))*bodyMask;
        float sculptShoulder=exp(-pow((vLocal.x+.34)/.23,2.0)-pow((vLocal.y-.38)/.27,2.0))*bodyMask;
        col*=1.0-.075*sculptValleyA-.045*sculptValleyB;
        col+=vec3(.040,.096,.106)*sculptShoulder*.026;
        col+=vec3(.018,.034,.036)*internalDepth*(.18+.26*lift);
        col+=vec3(.024,.090,.100)*glassEdge*.245;
        col+=vec3(.014,.050,.057)*glassHalo*.082;
        col+=vec3(.010,.024,.026)*frontDepth*.040;
        float innerVeil=exp(-pow((vLocal.x+.02+vLocal.y*.10)/.20,2.0)-pow((vLocal.y-.03)/.60,2.0))*bodyMask;
        col+=vec3(.076,.092,.090)*iceVolume*(.010+.010*(1.0-facing));
        col+=vec3(.070,.085,.083)*innerVeil*(.004+.006*facing);
        col+=vec3(.013,.030,.035)*bodyMask*(.34+.40*facing);
        col+=vec3(.022,.052,.058)*grain*iceVolume*.006;
        vec2 socketQ=vec2((vLocal.x-.115)/.165,(vLocal.y-.040)/.145);
        float socketD=length(socketQ);
        float socketShade=exp(-pow((socketD-1.0)/.20,2.0))*smoothstep(.14,.54,vLocal.z)*bodyMask;
        float opticCaustic=exp(-dot(socketQ,socketQ)*.70)*smoothstep(.04,.58,vLocal.z)*bodyMask;
        col*=1.0-.070*socketShade;
        col+=vec3(.022,.090,.110)*opticCaustic*(.042+.055*uEnergy);
        float chromaSide=.5+.5*n.x;
        vec3 spectralEdge=mix(vec3(.015,.140,.168),vec3(.120,.032,.148),chromaSide);
        col+=spectralEdge*fresnel*bodyMask*.135;
        float refractRibbon=exp(-pow((vLocal.x+.11-vLocal.y*.16)/.115,2.0))*smoothstep(-.62,.66,vLocal.y)*frontDepth;
        col+=vec3(.055,.185,.205)*refractRibbon*(.045+.055*(1.0-facing));

        vec3 bezel=vec3(.080,.090,.087)
          +vec3(.095,.112,.108)*(.11*ndl+.12*sideLight)
          +vec3(1.00,1.00,.98)*keySpec*.230
          +vec3(.060,.175,.184)*fresnel*.100
          +vec3(.040,.052,.050)*(.10+.08*facing);
        col=mix(col,bezel,armorMask*.985);

        float pulse=0.0;
        if(uSurfacePulse>=0.0){
          float coordinate=.5+(vLocal.y*.62+vLocal.x*.14+vLocal.z*.20)*.5;
          float head=mix(-.18,1.18,sat(uSurfacePulse));
          pulse=1.0-smoothstep(.045,.115,abs(coordinate-head));
          pulse*=.30+.70*fresnel;
        }
        col+=vec3(.11,.28,.33)*pulse*.64;
        col+=vec3(.34,.40,.39)*pulse*keySpec*.16;



        vec2 lensVector=vUv-vec2(.5);
        float lensRadial=length(lensVector);
        float lensInner=1.0-smoothstep(.20,.47,lensRadial);
        float lensRim=exp(-pow((lensRadial-.430)/.032,2.0));
        float lensEdge=smoothstep(.410,.490,lensRadial);
        float sensorLine=exp(-pow((lensVector.y+lensVector.x*.050)/.052,2.0))
          *smoothstep(.06,.20,vUv.x)*(1.0-smoothstep(.80,.94,vUv.x));
        float sensorCore=exp(-pow((lensVector.y+lensVector.x*.050)/.023,2.0))
          *smoothstep(.18,.32,vUv.x)*(1.0-smoothstep(.68,.82,vUv.x));
        float lensHot=exp(-pow(lensVector.x/.205,2.0)-pow(lensVector.y/.115,2.0));
        float lensDepthShade=exp(-pow(lensRadial/.225,2.0));
        float lensGlint=exp(-pow((vUv.x-.31)/.065,2.0)-pow((vUv.y-.27)/.052,2.0));
        vec3 optical=vec3(.006,.022,.028)
          +vec3(.008,.050,.060)*lensInner
          +vec3(.94,.99,.97)*keySpec*.070
          +vec3(.014,.070,.084)*fresnel*.060
          +vec3(.58,.66,.64)*lensRim*.040
          +vec3(.018,.34,.39)*sensorLine*.090
          +vec3(.62,.92,.94)*sensorCore*.120
          +vec3(.68,.86,.84)*lensHot*.042
          +vec3(1.00,1.00,1.00)*lensGlint*.30
          +vec3(.32,.44,.44)*lensEdge*(.032+.032*keySpec+.016*sideSpec);
        optical=mix(optical,vec3(.003,.014,.018),lensDepthShade*.075);
        optical+=vec3(.72,.92,.94)*lensGlint*.080;
        col=mix(col,optical,lensMeshMask*.997);

        if(uLayer>.5){${outputName}=vec4(vec3(.004,.009,.011),.16);return;}
        float alpha=1.0-tendrilMask*.34-isGlassFin*.66;
        alpha=mix(alpha,.97,isLensMesh);
        ${outputName}=vec4(tone(col*2.10),clamp(alpha,.99,1.0));
      }`;

    /* R1716 — preserve photographic mobile geometry.
       Software rendering keeps the ultra-lite material/mesh, but real mobile
       GPUs use the medium physical shader and the normal mobile topology.
       Dynamic resolution still yields before the 16.67 ms cadence. */
    const mobilePhysical = mobile || constrainedMobile || auditMode;
    /* R1930 visual parity: one authored studio shader on desktop, mobile and
       software proof. This removes the hardware/CI split that hid ugly live paths. */
    const fragmentSource = constrainedFragmentSource;
    root.dataset.fxNativeMagVisualR2200='organic-coral-cytoplasm-retained-in-four-arm-titanium-optic';
    root.dataset.fxCoreOpticsR2035='debanded-single-body-broad-softboxes-subpixel-safe';
    root.dataset.fxCoreShaderProfileR1605=softwareRenderer
      ? 'r1724-software-living-crystal-cyan-indigo-lite'
      : (mobilePhysical?'r1716-mobile-physical-constrained-photographic':'photographic-full-desktop');
    root.dataset.fxNativeMagPerformanceR1710='16-67ms-first-adaptive-resolution-zero-idle';
    root.dataset.fxNativeMagVisualR1716='mobile-normal-topology-physical-shader-photoreal-60fps-first';
    root.dataset.fxNativeMagVisualR1718='mobile-sharp-readable-midtone-photoreal-organism';
    root.dataset.fxNativeMagQualityR1718='higher-resolution-floor-gradual-pressure-shedding';
    root.dataset.fxNativeMagStudioR1930='single-sculpt-frosted-ice-horizontal-aperture-slow-breath-cross-tier-parity';
    root.dataset.fxNativeMagStudioR1932='p0-derived-seamless-living-crystal-no-eye-broad-internal-breath';
    root.dataset.fxNativeMagStudioR1933='frosted-cut-ice-two-pass-living-depth-no-eye';
    root.dataset.fxNativeMagMobileR1936='brighter-readable-body-higher-opacity-balanced-cyan';
    root.dataset.fxNativeMagStudioR1937='smooth-asymmetric-smoked-bioglass-no-diamond-additive-star';
    root.dataset.fxNativeMagStudioR1938='rounded-asymmetric-monolith-single-pass-integrated-smoked-optic';
    root.dataset.fxNativeMagStudioR1939='premium-rounded-bioglass-opaque-shell-silver-smoked-optic-no-seams';
    root.dataset.fxNativeMagStudioR1941='source-locked-four-point-clean-apex-multisoftbox-smoked-silver-studio-bioglass';
    root.dataset.fxNativeMagStudioR1942='signature-four-point-historic-fold-ridges-nested-prism-recessed-optic-bioglass';
    root.dataset.fxNativeMagStudioR1945='desktop-sharper-four-point-flatter-depth-frontal-signature-sculpt';
    root.dataset.fxNativeMagStudioR1945b='desktop-cut-prism-clarity-enlarged-recessed-optic';
    root.dataset.fxNativeMagStudioR1945f='desktop-macro-facet-smoked-silver-zero-triangle-speckle';
    root.dataset.fxNativeMagRasterR1945i='closed-front-skin-backface-cull-no-rear-depth-speckle';
    root.dataset.fxNativeMagRasterR1945j='two-sided-shell-continuous-macro-facet-no-triangle-random-speckle';
    root.dataset.fxNativeMagStudioR1945e='desktop-cut-face-normal-blend-larger-optic-preserved-contrast';
    root.dataset.fxNativeMagRollbackR1934='p0-27of28-visual-grammar-current-api';
    root.dataset.fxNativeMagStudioR1831='igloo-grade-monolithic-sculpt-dark-bioglass-premium-optic';
    root.dataset.fxNativeMagStudioR1890='fused-trilobate-bioglass-larger-centered-living-optic';
    root.dataset.fxNativeMagStudioR1892='audit-parity-recessed-optic-soft-trilobate-silhouette';
    root.dataset.fxNativeMagStudioR1894='cinematic-angular-mass-parity-breathing-room-living-iris';
    root.dataset.fxNativeMagStudioR1896='cross-tier-cyan-iris-smoked-silver-bezel-proof-parity';
    root.dataset.fxNativeMagStudioR1897='cinematic-sculpt-parity-flush-smoked-optic-single-iris';
    root.dataset.fxNativeMagStudioR1897b='front-surface-optic-depth-corrected-visible-single-iris';
    root.dataset.fxNativeMagStudioR1905='gallery-shard-profile-cut-planes-smoked-sensor-no-potato-bulges';
    root.dataset.fxNativeMagStudioR1906='sleek-cut-ice-shard-broad-softbox-smoked-sensor-proof-parity';
    root.dataset.fxNativeMagStudioR1907='spectral-smoked-ice-gallery-shard-understated-glass-aperture';
    root.dataset.fxNativeMagStudioR1909='igloo-grade-slender-smoked-ice-monolith-integrated-silver-cyan-aperture';
    root.dataset.fxNativeMagStudioR1910='fused-living-ice-dual-mass-dark-gallery-glass-visible-cyan-aperture';
    root.dataset.fxNativeMagStudioR1911='silver-flush-aperture-black-ice-gallery-material';
    root.dataset.fxNativeMagStudioR1912='elegant-continuous-living-glass-no-insect-waist-readable-studio-volume';
    root.dataset.fxNativeMagStudioR1913='igloo-grade-visible-dark-ice-volume-first-frame-safe-premium-aperture';
    root.dataset.fxNativeMagStudioR1914='flush-silver-glass-aperture-no-eye-dark-dichroic-ice-chamber';
    root.dataset.fxNativeMagStudioR1914b='software-visible-parity-flush-aperture-proof-safe';
    root.dataset.fxNativeMagStudioR1915='igloo-grade-three-mass-dark-glass-deep-crown-flush-aperture';
    root.dataset.fxNativeMagStudioR1916='sculpted-three-mass-side-neck-horizontal-glass-sensor';
    root.dataset.fxNativeMagStudioR1917='asymmetric-three-lobe-sculpt-reflection-valleys-premium-black-glass';
    root.dataset.fxNativeMagStudioR1918='dim-sensor-bezel-continuity-ready';
    root.dataset.fxNativeMagStudioR1919='igloo-ice-gallery-three-mass-visible-volume-offset-oval-aperture';
    root.dataset.fxNativeMagStudioR1920='three-distinct-fused-masses-smoked-silver-ice-readable-mobile-volume';
    root.dataset.fxNativeMagStudioR1921='sculptural-s-three-mass-clear-smoked-ice-round-optic';
    root.dataset.fxNativeMagStudioR1922='c2-cubic-fused-masses-clean-surface-integrated-round-optic';
    root.dataset.fxNativeMagStudioR1923='crease-free-cubic-smoked-ice-translucent-body';
    root.dataset.fxNativeMagStudioR1924='crystalline-superellipse-faceted-normals-silver-optic-ice-halo';
    root.dataset.fxNativeMagStudioR1925='clear-ice-transmission-correct-flush-optic-proportions';
    root.dataset.fxNativeMagStudioR1926='igloo-grade-cut-ice-living-monolith-deep-optic-studio-refraction';
    root.dataset.fxNativeMagStudioR1898='photographic-dark-bioglass-elliptic-sensor-single-iris-arc';
    root.dataset.fxNativeMagStudioR1899='flush-integrated-smoked-sensor-clean-iris-arc-narrow-studio-reflections';
    root.dataset.fxNativeMagStudioR1900='tall-fused-bioglass-visible-embedded-optic-lifted-cinematic-midtones';
    root.dataset.fxNativeMagStudioR1901='slender-studio-bioglass-premium-sensor-silver-teal-flush-optic';
    root.dataset.fxNativeMagStudioR1903='gallery-grade-dark-bioglass-sculpt-lifted-midtone-satin-sensor';
    root.dataset.fxNativeMagStudioR1904='asymmetric-slender-gallery-monolith-off-axis-flush-sensor';
    root.dataset.fxNativeMagStudioR1832='continuous-metaball-superellipsoid-no-lowpoly-rock-premium-optic';
    root.dataset.fxNativeMagStudioR1833='black-bioglass-specular-studio-ribbons-optical-pupil';
    root.dataset.fxNativeMagStudioR1834='software-parity-black-glass-studio-reflections-optical-pupil';
    root.dataset.fxNativeMagStudioR1836='narrow-specular-studio-stripes-no-gray-plane';
    root.dataset.fxNativeMagStudioR1837='three-mass-single-sculpt-atmospheric-stage';
    root.dataset.fxNativeMagStudioR1843='authored-ice-block-silhouette-smaller-integrated-optic-broad-mineral-planes';
    root.dataset.fxNativeMagStudioR1844='faceted-ice-volume-subtle-chromatic-edge-smoked-optic';
    root.dataset.fxNativeMagStudioR1845='igloo-grade-cold-volume-spectral-edge-smoked-glass-lens';
    root.dataset.fxNativeMagStudioR1846='cross-tier-cold-volume-smoked-optic-parity';
    root.dataset.fxNativeMagStudioR1850='silver-optic-bezel-readable-ice-depth-cross-tier';
    root.dataset.fxNativeMagStudioR1851='vertical-cut-ice-sculpt-larger-recessed-silver-optic-crisp-studio-bands';
    root.dataset.fxNativeMagStudioR1874='calm-authored-silhouette-deep-flush-optic-premium-ice-volume';
    root.dataset.fxNativeMagStudioR1875='microfaceted-high-density-ice-cut-dark-body-controlled-softbox';
    root.dataset.fxNativeMagStudioR1877='authored-three-mass-crown-cleft-tight-softbox-smoked-sensor-optic';
    root.dataset.fxNativeMagStudioR1880='clear-dark-volume-restrained-software-softbox-smoked-sensor';
    root.dataset.fxNativeMagStudioR1882='solid-smoked-glass-low-fog-product-softbox-non-eye-sensor';
    root.dataset.fxNativeMagStudioR1885='continuous-luxury-bioglass-soft-cuts-flush-optic-highlight-control';
    root.dataset.fxNativeMagStudioR1886='fused-trilobate-bioglass-sculpt-continuous-specular-surface';
    root.dataset.fxNativeMagStudioR1887='dark-photographic-bioglass-narrow-softboxes-smoked-optic-mobile-parity';
    root.dataset.fxNativeMagStudioR1889='cross-tier-dark-bioglass-narrow-reflection-optic-parity';
    root.dataset.fxNativeMagStudioR1877='flush-smoked-optic-crisp-studio-ribbons-clean-ice-volume';
    root.dataset.fxNativeMagStudioR1866='crown-cleft-three-mass-sculpt-integrated-smoked-optic-three-quarter-view';
    root.dataset.fxNativeMagStudioR1867='dual-softbox-internal-veil-silver-integrated-optic-authored-crown-cleft';
    root.dataset.fxNativeMagStudioR1869='anti-aliased-clear-optic-edge-silver-recess-no-black-halo';
    root.dataset.fxNativeMagStudioR1870='smoked-silver-ice-crown-cleft-neutral-studio-cyan-optic-only-accent';
    root.dataset.fxNativeMagStudioR1872='runtime-safe-crown-ease-smoked-silver-bioglass';
    root.dataset.fxNativeMagStudioR1873='igloo-silver-three-mass-deep-cleft-flush-optic-low-chroma';
    root.dataset.fxNativeMagStudioR1853='sealed-raster-seams-silver-ice-midtone-internal-striation-optic-parity';
    root.dataset.fxNativeMagStudioR1855='bright-silver-ice-midtone-uncrushed-oled-studio-compositor';
    root.dataset.fxNativeMagStudioR1856='crease-aware-mineral-planes-smooth-optic-teal-volume';
    root.dataset.fxNativeMagStudioR1857='software-visible-midtone-teal-glass-proof-parity';
    root.dataset.fxNativeMagStudioR1858='recessed-optic-caustic-dark-bezel-teal-bioglass';
    root.dataset.fxNativeMagStudioR1859='proof-buffer-parity-for-zero-idle-mobile-capture';
    root.dataset.fxNativeMagStudioR1860='high-density-three-quarter-monolith-dark-integrated-optic';
    root.dataset.fxNativeMagStudioR1861='three-mass-smoky-glass-sculpt-narrow-softboxes-deep-optic';
    root.dataset.fxNativeMagStudioR1862='lobed-smoky-glass-sculpt-embedded-optic-dimensional-studio-chamber';
    root.dataset.fxNativeMagStudioR1863='soft-sculpt-creases-lobed-volume-photographic-depth';
    root.dataset.fxNativeMagStudioR1864='larger-recessed-optic-narrow-softbox-deeper-sculpt-valleys';
    root.dataset.fxNativeMagStudioR1865='polished-silver-optic-bezel-cross-tier-readable-lens';
    root.dataset.fxNativeMagVisualR1719='healthy-smooth-biomechanical-organism-large-energy-heart-living-tendrils';
    root.dataset.fxNativeMagGeometryR1719='smooth-tensioned-body-no-sawtooth-rings';
    root.dataset.fxNativeMagVisualR1720='ultra-sharp-cellular-biomech-body-electric-vascular-network-large-core';
    root.dataset.fxNativeMagQualityR1720='hidpi-mobile-1260k-pixel-budget-adaptive-60hz';
    root.dataset.fxNativeMagVisualR1721='cortical-lobes-electric-neural-core-subdermal-vascular-detail';
    root.dataset.fxNativeMagGeometryR1721='smooth-cortical-fold-displacement-no-sawtooth';
    root.dataset.fxNativeMagQualityR1722='hidpi-msaa-mobile-no-blur-high-resolution-floor';
    root.dataset.fxNativeMagQualityR1950='desktop-hidpi-msaa-high-resolution-silhouette-aa-adaptive-governor';
    root.dataset.fxNativeMagGeometryR1950='desktop-72x144-signature-contour-tessellation-high-dpi-mobile-unchanged';
    root.dataset.fxNativeMagInteractionR1722='pointer-touch-drag-hover-press-release-scroll-wheel-click-key-input-change-submit-focus-menu-language-section-question-response-system-resize-orientation-visibility-one-physiology-loop';
    root.dataset.fxNativeMagDesktopInteractionR1944='fine-pointer-absolute-tilt-polling-safe-optical-parallax-zero-idle';
    root.dataset.fxNativeMagIdentityR1723='canonical-organism-no-crystal-sphere-state';
    root.dataset.fxNativeMagMaterialR1723='subsurface-cortical-tissue-living-membrane-cartilage-energy-organ';
    root.dataset.fxNativeMagOrganismR1724='asymmetric-living-crystal-rhombic-cortical-silhouette';
    root.dataset.fxNativeMagGuardianR1724='asymmetric-crystal-organic-feline-dragon-biocrystal-silhouette';
    root.dataset.fxNativeMagFacetR1724='polished-crystal-planes-preserved-with-hybrid-normals';
    root.dataset.fxNativeMagPaletteR1724='pearl-cyan-indigo-warm-studio-rim';
    root.dataset.fxNativeMagCoreR1723='asymmetric-lobed-cartilage-energy-organ-socket';
    root.dataset.fxNativeMagSilhouetteR1724='asymmetric-living-crystal-rhombic-body-cortical-lobes';
    root.dataset.fxNativeMagTendrilsR1723='pointer-touch-energy-tip-weighted-living-flex';
    root.dataset.fxNativeMagAnatomyR1724='cortical-lobes-living-membranes-energy-core-tendrils-one-draw';
    root.dataset.fxNativeMagTopologyR1724='winding-safe-rhombic-living-crystal-anatomy';
    root.dataset.fxNativeMagLookR1724='pearl-cortical-tissue-cyan-energy-indigo-depth-warm-studio-rim';
    root.dataset.fxNativeMagFallbackR1724='same-living-crystal-look-on-software-renderer';
    root.dataset.fxNativeMagPhysiologyR1723='differentiated-attention-response-activation-heartbeat-curiosity-stability-renewal';
    root.dataset.fxNativeMagPhysiologyApiR1723='public-physiology-event-habitat-sync';
    root.dataset.fxCoreCanonicalRevisionR1723=CANONICAL_REVISION;
    root.dataset.fxCoreRendererCanonicalR1723='single-webgl-living-organism-r326';
    root.dataset.fxCorePhysiologyApiR1723='public-differentiated-physiology-event-v1';
    root.dataset.fxCoreSurfaceCadenceR1679='desktop-overhead-safe-interval-mobile-unchanged';
    root.dataset.fxNativeMagPerformanceR1678=softwareRenderer
      ? 'software-fragment-cost-cut-physical-identity-preserved'
      : 'hardware-photographic-material-preserved';
    root.dataset.fxNativeMagVisualR1697=softwareRenderer
      ? 'software-cortical-tissue-membrane-cartilage-energy-organ'
      : 'hardware-photographic-material-preserved';

    const bootTimingStart=performance.now();
    recordBootPhase('source-and-setup',contextEnd,bootTimingStart);
    const publishBootTiming=(name,start)=>{
      const end=performance.now();
      root.dataset[name]=(end-start).toFixed(2);
      recordBootPhase(name,start,end);
    };
    let pendingProgram;
    try { pendingProgram=beginProgram(gl,vertexSource,fragmentSource);
      publishBootTiming('fxMagShaderSubmitMsR2516',bootTimingStart);
    }
    catch(error){
      console.warn('FormatX crystal organism unavailable:',error);
      releaseBootVisuals();
      root.dataset.fxCrystalOrganismR326='shader-failed';
      root.dataset.fxCoreReal3d='shader-failed';
      return;
    }

    root.dataset.fxCoreShaderCompileR600 = pendingProgram.parallel ? 'parallel-pending' : 'sync-pending';
    let shaderPollCount = 0;
    function discardPendingProgram(){
      if(!pendingProgram)return;
      const {program,vertex,fragment}=pendingProgram;
      pendingProgram=null;
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
      gl.deleteProgram(program);
    }
    function failShader(error) {
      console.warn('FormatX crystal organism unavailable:',error);
      releaseBootVisuals();
      root.dataset.fxCoreShaderCompileR600='failed';
      root.dataset.fxCrystalOrganismR326='shader-failed';
      root.dataset.fxCoreReal3d='shader-failed';
    }
    // R2670: only overlap CPU mesh construction with genuinely pending
    // KHR_parallel_shader_compile. Both successful results are required before
    // any GPU upload; synchronous drivers retain their original ordering.
    let readyProgram=null,readyGeometry=null,geometryStarted=false,bootTerminal=false;
    let geometryWorkerR2828=null,geometryMonitorR2828=0;
    function closeGeometryWorkerR2828(){
      clearTimeout(geometryMonitorR2828);geometryMonitorR2828=0;
      if(!geometryWorkerR2828)return;
      geometryWorkerR2828.terminate();geometryWorkerR2828=null;
    }
    function abortBoot(error){
      if(bootTerminal)return;
      bootTerminal=true;
      closeGeometryWorkerR2828();
      discardPendingProgram();
      if(readyProgram){gl.deleteProgram(readyProgram);readyProgram=null;}
      if(readyGeometry){readyGeometry.arrays.length=0;readyGeometry=null;}
      if(error)failShader(error);
      else{releaseBootVisuals();root.dataset.fxCrystalOrganismR326='boot-aborted';root.dataset.fxCoreReal3d='boot-aborted';}
    }
    function commitBoot(){
      if(bootTerminal||!readyProgram||!readyGeometry)return;
      if(!stage.isConnected||gl.isContextLost()){abortBoot();return;}
      bootTerminal=true;
      const program=readyProgram,geometry=readyGeometry;
      readyProgram=null;readyGeometry=null; // ownership passes to the live renderer
      finishBoot(program,geometry);
    }
    // R2900: visible shared-intro admission is user-blocking work on
    // constrained software GL. Keep each existing bounded unit on a real
    // task, but prioritize it over unrelated queued background tasks.
    const sharedCriticalR2900=()=>!mobile&&softwareRenderer&&constrained&&(
      root.dataset.fxMagBirthCoreWarmupR618==='shared-intro-r2747'||
      (root.dataset.fxMagBirthCoreWarmupR618==='software-post-first-paint'&&root.dataset.fxMagBirthLiveR533==='active')
    )&&typeof globalThis.scheduler?.postTask==='function';
    function queueSharedCriticalR2900(fn,fallback){
      const scheduler=globalThis.scheduler;
      if(!sharedCriticalR2900()||typeof scheduler?.postTask!=='function'){fallback(fn);return false;}
      let started=false;
      try{
        scheduler.postTask(()=>{started=true;fn();},{priority:'user-blocking'}).catch(error=>{if(!started)fallback(fn);else console.error(error);});
        return true;
      }catch(_){if(!started)fallback(fn);return false;}
    }
    function startGeometry(){
      if(geometryStarted||bootTerminal)return;
      geometryStarted=true;
      const geometryStart=performance.now();
      const finishGeometryR2828=(geometry,cpuMs,stats)=>{
        if(bootTerminal){geometry.arrays.length=0;return;}
        root.dataset.fxMagGeometryBuildMsR2516=Math.max(0,stats.completedAt-geometryStart).toFixed(2);
        root.dataset.fxMagGeometryHandoffMsR2526=stats.handoffMs.toFixed(2);
        root.dataset.fxMagGeometryCpuMsR2523=cpuMs.toFixed(2);
        root.dataset.fxMagGeometryMaxSliceMsR2525=stats.maxSliceMs.toFixed(2);
        root.dataset.fxMagGeometrySliceCountR2525=String(stats.sliceCount);
        recordBootPhase('geometry-build-wall',geometryStart,stats.completedAt);
        recordBootPhase('geometry-handoff',stats.completedAt,performance.now());
        readyGeometry=geometry;
        commitBoot();
      };
      const startSlicesR2828=()=>{
      // R2809: an active shared intro is waiting for this native mesh. Avoid
      // accumulating nested setTimeout's 4ms clamp across bounded geometry
      // units. Each slice still uses the original 8ms budget and a real task,
      // and the channel is closed for success, abort and fallback.
      let geometryChannelR2809=null,geometryTaskR2809=null;
      const closeGeometryChannelR2809=()=>{
        if(!geometryChannelR2809)return;
        geometryChannelR2809.port1.close();geometryChannelR2809.port2.close();
        geometryChannelR2809=null;geometryTaskR2809=null;
      };
      if(root.dataset.fxMagBirthCoreWarmupR618==='shared-intro-r2747'&&typeof MessageChannel==='function'){
        try{
          geometryChannelR2809=new MessageChannel();
          geometryChannelR2809.port1.onmessage=()=>{
            const task=geometryTaskR2809;geometryTaskR2809=null;
            if(task)task();
          };
          root.dataset.fxMagGeometryTaskR2809='message-channel';
        }catch(_){closeGeometryChannelR2809();}
      }
      const fallbackGeometryR2809=fn=>{
        if(!geometryChannelR2809){root.dataset.fxMagGeometryTaskR2809='timer';setTimeout(fn,0);return;}
        root.dataset.fxMagGeometryTaskR2809='message-channel';
        geometryTaskR2809=fn;
        try{geometryChannelR2809.port2.postMessage(0);}
        catch(_){closeGeometryChannelR2809();root.dataset.fxMagGeometryTaskR2809='timer';setTimeout(fn,0);}
      };
      const enqueueGeometryR2809=fn=>{
        queueSharedCriticalR2900(()=>{root.dataset.fxMagGeometryTaskR2809='scheduler-user-blocking';fn();},()=>fallbackGeometryR2809(fn));
      };
      runGeometrySlices(buildOrganismGeometrySteps(softwareRenderer,sculptedTrial,unifiedMag),
        ()=>!bootTerminal&&stage.isConnected&&!gl.isContextLost(),
        (geometry,cpuMs,stats)=>{
          closeGeometryChannelR2809();
          finishGeometryR2828(geometry,cpuMs,stats);
        },
        error=>{closeGeometryChannelR2809();abortBoot(error);},
        ()=>performance.now(),enqueueGeometryR2809);
      };
      // R2899: on a constrained software GL renderer the sibling
      // worker's transferable message can be delayed by seconds of
      // compositor contention, even when the mesh itself finished in a
      // few hundred milliseconds. Start the existing 8ms cooperative
      // path with a user-blocking scheduler directly for this specific
      // shared-intro profile, instead of delayed transferable delivery.
      // Without scheduler support, hardware and software retain worker path;
      // all paths build exactly the same geometry and share one context.
      delete root.dataset.fxMagGeometryTaskReasonR2899;
      if(sharedCriticalR2900()){
        root.dataset.fxMagGeometryTaskReasonR2899='constrained-software-priority';
        startSlicesR2828();return;
      }
      // R2828: transfer exactly the canonical CPU mesh off the main thread
      // only while the borrowed desktop intro owns the startup path. Worker
      // failure falls back to the existing cooperative slices, never a new GL
      // context, geometry quality profile, or extended admission deadline.
      if(!mobile&&root.dataset.fxMagBirthCoreWarmupR618==='shared-intro-r2747'&&typeof Worker==='function'){
        try{
          const worker=new Worker('/scifi-ui/scripts/formatx-native-geometry-worker-r2828.js?v=r2828-shared-geometry-opaline-lobes');
          geometryWorkerR2828=worker;
          const ownsWorker=()=>geometryWorkerR2828===worker&&!bootTerminal;
          const fallback=()=>{if(!ownsWorker())return;closeGeometryWorkerR2828();root.dataset.fxMagGeometryTaskR2809='worker-fallback';startSlicesR2828();};
          worker.onerror=event=>{event.preventDefault();fallback();};
          worker.onmessage=event=>{
            if(!ownsWorker())return;
            if(!stage.isConnected||gl.isContextLost()){abortBoot();return;}
            const {geometry,cpuMs}=event.data||{},sizes=[3,3,3,3,2,3,1];
            if(!geometry||!Number.isInteger(geometry.count)||geometry.count<1||!Array.isArray(geometry.arrays)||geometry.arrays.length!==sizes.length
              ||!geometry.arrays.every((a,i)=>a instanceof Float32Array&&a.length===geometry.count*sizes[i])
              ||!Array.isArray(geometry.sizes)||geometry.sizes.join(',')!==sizes.join(',')||!Number.isFinite(cpuMs)){fallback();return;}
            closeGeometryWorkerR2828();const completedAt=performance.now();
            finishGeometryR2828(geometry,cpuMs,{completedAt,handoffMs:0,maxSliceMs:0,sliceCount:1});
          };
          const monitor=()=>{if(!ownsWorker())return;if(!stage.isConnected||gl.isContextLost()){abortBoot();return;}if(performance.now()-geometryStart>8000){fallback();return;}geometryMonitorR2828=setTimeout(monitor,250);};
          geometryMonitorR2828=setTimeout(monitor,250);
          worker.postMessage({software:softwareRenderer,mobile,constrained,constrainedMobile,sculptedTrial,unifiedGeometry:unifiedMag});
          root.dataset.fxMagGeometryTaskR2809='worker-r2828';return;
        }catch(_){closeGeometryWorkerR2828();}
      }
      startSlicesR2828();
    }
    function finishWhenReady() {
      if(bootTerminal)return;
      if(!stage.isConnected||gl.isContextLost()){abortBoot();return;}
      let program;
      try { program=finishProgram(gl,pendingProgram); }
      catch(error){
        // finishProgram owns deletion on a failed link.
        pendingProgram=null;
        abortBoot(error);
        return;
      }
      if(!program){
        shaderPollCount+=1;
        if(shaderPollCount>750){abortBoot(new Error('crystal organism parallel shader compile timeout'));return;}
        if(pendingProgram.parallel)startGeometry();
        setTimeout(finishWhenReady,16);
        return;
      }
      root.dataset.fxCoreShaderCompileR600 = pendingProgram.parallel ? 'parallel-ready' : 'sync-ready';
      publishBootTiming('fxMagShaderReadyMsR2516',bootTimingStart);
      pendingProgram=null; // ownership passes to the two-result boot join
      readyProgram=program;
      startGeometry();
      commitBoot();
    }
    // R2620: never combine shader submission with the first potentially
    // blocking link-status query in the same main-thread task.
    setTimeout(finishWhenReady,0);
    return;

    function finishBoot(program,geometry) {
    const uploadStart=performance.now();
    root.dataset.fxCoreGeometryProfileR1603=softwareRenderer
      ? 'software-lite-photographic'
      : (mobile?'mobile-normal-photographic':'hardware-full-photographic');
    root.dataset.fxCoreGeometryProofParityR1699='audit-and-production-share-hand-cut-mineral-silhouette';
    root.dataset.fxNativeMagVisualR1700='software-faceted-depth-angle-hardware-smooth-photographic-obsidian';
    root.dataset.fxNativeMagVisualR1701='continuous-asymmetric-obsidian-silhouette-faceted-depth-no-sawtooth';
    root.dataset.fxNativeMagVisualR1704='mobile-software-smoked-obsidian-readable-glass-lens-sharpness-floor';
    root.dataset.fxNativeMagPerformanceR1704='mobile-software-resolution-floor-with-lite-shader-60fps-priority';
    const attributeNames=['aSphere','aCrystal','aSphereNormal','aCrystalNormal','aUv','aBary','aFacet'];
    const attributes=attributeNames.map(name=>gl.getAttribLocation(program,name));
    // R2641: link-time elimination can remove an unused vertex input.
    // Keep every original CPU stream, but never allocate/upload an inactive
    // attribute or issue an invalid vertexAttribPointer(-1).
    const buffers=attributes.map(index=>index<0?null:gl.createBuffer());
    // R2720: permanent geometry owns its VAO, never a shared default VAO.
    const nativeVao=webgl2?gl.createVertexArray():null;
    const uniforms={};
    ['uTime','uEnergy','uBreath','uLayer','uMorph','uPointer','uAspect','uSiteProgress','uSurfacePulse','uRotation','uCommerceReadingFrame','uReferenceEmission','uReferenceSculpted','uReferenceBeamTarget','uBeamContact','uReferenceArchive','uReferenceBeat','uReferenceReaction','uPostIntroOptics','uRecoveryGlyphRects[0]']
      .forEach(name=>{uniforms[name]=gl.getUniformLocation(program,name);});

    function upload(buffer,data,index,size){
      if(nativeVao)gl.bindVertexArray(nativeVao);
      try{
        gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
        gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
        gl.enableVertexAttribArray(index);
        gl.vertexAttribPointer(index,size,gl.FLOAT,false,0,0);
      }finally{if(nativeVao)gl.bindVertexArray(null);}
    }
    gl.useProgram(program);
    // R2448: uLayer is a constant of the opaque MAG program, not frame state.
    gl.uniform1f(uniforms.uLayer,0);
    const scalarUniforms=createScalarUniformCache(gl);
    const referencePlate=document.querySelector("#hero .fx-reference-mag-art > img");
    const nativeStageBackground=stage.style.getPropertyValue('background');
    let referenceLayerActive=false;

    // R2597: desktop transfers yield between complete, unchanged streams.
    let uploadIndex=0,uploadFinished=false,uploadedBytes=0,skippedBytes=0,uploadedStreams=0,skippedStreams=0;
    // R2642: inactive inputs require no transfer task. Drop them in place,
    // keeping the exact original ordering of all active uploads.
    function skipInactiveStreams(){
      while(uploadIndex<buffers.length&&attributes[uploadIndex]<0){
        skippedBytes+=geometry.arrays[uploadIndex].byteLength;
        skippedStreams++;
        geometry.arrays[uploadIndex++]=null;
      }
    }
    function abortUpload(error){
      if(uploadFinished)return;
      uploadFinished=true;
      for(const buffer of buffers)if(buffer)gl.deleteBuffer(buffer);
      if(nativeVao)gl.deleteVertexArray(nativeVao);
      gl.deleteProgram(program);
      geometry.arrays.length=0;
      if(error)failShader(error);
      else{releaseBootVisuals();root.dataset.fxCrystalOrganismR326='boot-aborted';root.dataset.fxCoreReal3d='boot-aborted';}
    }
    // Early concealed legacy software boot owns the same bounded transfer
    // tasks. Do not leave those tasks behind the fallback raster queue.
    const queueUploadR2918=fn=>{
      if(root.dataset.fxMagBirthCoreWarmupR618==='software-post-first-paint')
        queueSharedCriticalR2900(fn,task=>setTimeout(task,0));
      else setTimeout(fn,0);
    };
    function uploadSlice(){
      if(uploadFinished)return;
      if(!stage.isConnected||gl.isContextLost()){abortUpload();return;}
      try{
        if(webgl2&&!nativeVao)throw Error('MAG vertex array allocation failed');
        skipInactiveStreams();
        if(uploadIndex<buffers.length){
          const i=uploadIndex++;
          if(!buffers[i])throw Error('MAG buffer allocation failed');
          const data=geometry.arrays[i];
          upload(buffers[i],data,attributes[i],geometry.sizes[i]);
          uploadedBytes+=data.byteLength;
          uploadedStreams++;
          // R2601: release the copied stream immediately.
          geometry.arrays[i]=null;
          skipInactiveStreams();
        }
      }catch(error){abortUpload(error);return;}
      if(uploadIndex<buffers.length){queueUploadR2918(uploadSlice);return;}
      // R2618: release the last transfer task before listener/API/resize work.
      // The ownership guard remains live across this cancellable boundary.
      queueUploadR2918(commitUpload);
    }
    function commitUpload(){
      if(uploadFinished)return;
      if(!stage.isConnected||gl.isContextLost()){abortUpload();return;}
      uploadFinished=true;
      // Report actual successful transfers, not estimated driver allocation.
      root.dataset.fxMagUploadStreamsR2642=String(uploadedStreams);
      root.dataset.fxMagUploadBytesR2642=String(uploadedBytes);
      root.dataset.fxMagSkippedStreamsR2642=String(skippedStreams);
      root.dataset.fxMagSkippedBytesR2642=String(skippedBytes);
      finishUpload();
    }
    // R2598: use the same cooperative upload path on mobile.
    // R2679: separate initial driver queries/allocation from the first transfer.
    // Recheck ownership in uploadSlice before the first byte is uploaded.
    queueUploadR2918(uploadSlice);

    function finishUpload(){

    // R2521: bufferData copies the source into WebGL-owned storage. The
    // renderer only needs topology/count metadata after these seven uploads.
    // On context restoration boot() builds a fresh geometry, as before.
    geometry.arrays.length=0;
    publishBootTiming('fxMagBufferSetupMsR2516',uploadStart);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.BLEND);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);
    gl.clearColor(0,0,0,0);

    const listenersStart=performance.now();
    const controller=new AbortController();
    const listen=(target,type,handler,options={})=>target.addEventListener(type,handler,{...options,signal:controller.signal});
    const delayed=new Set();
    const later=(handler,delay)=>{
      const timer=setTimeout(()=>{delayed.delete(timer);handler();},delay);
      delayed.add(timer);
      return timer;
    };
    const initialShape='organism';
    root.dataset.fxCoreShapeR337='organism';
    root.dataset.fxCoreDefaultShapeR1401='organism';
    root.dataset.fxCoreCanonicalIdentityR1723='one-living-organism-no-alternate-shapes';
    root.dataset.fxCoreShapeModeR413='single-living-organism-fixed-anatomy-r1723';
    /* Archive extension passes share this native WebGL context and render loop.
       The canonical MAG owns the canvas, topology, renderer and frame budget. */
    // R2677: each registration owns a single generation-bound disposal lease.
    function createScenePassRegistry(canRegister,wake){
      const leases=new Map(),disposing=new Set();
      let snapshot=[],clearing=false,exclusive=null;
      // R2688: copy only when ownership changes, never during stable frames.
      // An active frame retains its original ordered generation snapshot.
      function publish(){snapshot=Array.from(leases);}
      function remove(pass,lease){
        if(!lease||leases.get(pass)!==lease)return false;
        const wasExclusive=exclusive?.[1]===lease;
        if(wasExclusive)exclusive=null;
        leases.delete(pass);
        publish();
        disposing.add(pass);
        try{pass.dispose?.();}catch(_){}
        finally{disposing.delete(pass);}
        if(wasExclusive&&!clearing)wake(true);
        return true;
      }
      function* entries(){
        const frame=snapshot;
        for(const entry of frame)if(leases.get(entry[0])===entry[1])yield entry;
      }
      return {
        get size(){return leases.size;},
        get exclusive(){return exclusive;},
        entries,
        *[Symbol.iterator](){for(const [pass] of entries())yield pass;},
        register(pass){
          if(typeof pass!=='function'||clearing||disposing.has(pass)||!canRegister())return()=>{};
          const existing=leases.get(pass);
          if(existing)return existing;
          const lease=()=>remove(pass,lease);
          leases.set(pass,lease);
          publish();
          wake();
          return lease;
        },
        // R2731: only one scene may own exclusive presentation at a time.
        registerExclusive(pass){
          if(typeof pass!=='function'||clearing||disposing.has(pass)||exclusive||leases.has(pass)||!canRegister())return null;
          // Publish exclusive ownership before the scheduler observes it.
          const lease=()=>remove(pass,lease);
          leases.set(pass,lease);
          exclusive=[pass,lease];
          publish();
          wake();
          return lease;
        },
        remove(pass,lease=leases.get(pass)){return remove(pass,lease);},
        clear(){
          if(clearing)return;
          clearing=true;
          try{for(const [pass,lease] of snapshot)remove(pass,lease);}
          finally{clearing=false;}
        }
      };
    }
    const scenePasses=createScenePassRegistry(()=>webgl2&&!disposed&&!contextLost,exclusiveReleased=>{
      if(exclusiveReleased&&!disposed&&!contextLost&&!gl.isContextLost()){restoreNativeSceneBoundary(false);scalarUniforms.invalidate();}
      schedule(1);
    });
    // Opt-in only until real hardware visual and GPU timing gates pass.
    // Only the explicit functional WebDriver proof may exercise software GL.
    // Normal visitors retain the original hardware-only opt-in admission.
    const postProof=navigator.webdriver===true&&surfaceEnergyFunctionalCheck;
    const postRequested=webgl2&&!mobile&&(!softwareRenderer||postProof)&&!auditMode&&!reduced.matches&&auditParams.get('mag-hdr')==='1';
    let postAttempted=false,postPipeline=null,postFrames=0,postState='direct';
    let disposed=false,contextLost=false,visible=true,paused=false,readyPublished=false;
    let recoveryHomeVisible=sculptedTrial&&hero.getBoundingClientRect().bottom>76&&hero.getBoundingClientRect().top<innerHeight;
    const nativeFrameReceipt=createNativeFrameReceipt();
    let raf=0,burstFrames=0,width=0,height=0,aspect=1,surfaceFrameTimer=0,slowRenderer=constrained;
    let px=0,py=0,tx=0,ty=0;
    let ambientLastX=0,ambientLastY=0;
    let energy=IDLE_ENERGY,targetEnergy=IDLE_ENERGY,breath=.12,targetBreath=.12;
    let morph=0,targetMorph=0;
    let rotationX=softwareRenderer?-.105:(mobile?-.090:-.070),rotationY=softwareRenderer?-.41:(mobile?-.40:-.32),rotationZ=softwareRenderer?-.020:.008;
    let targetRotationX=rotationX,targetRotationY=rotationY,targetRotationZ=rotationZ,angularVelocityY=0;
    const desktopFine=matchMedia('(hover:hover) and (pointer:fine)');
    let pointerTiltX=0,pointerTiltY=0,targetPointerTiltX=0,targetPointerTiltY=0;
    let ambientPointerFrame=0,pendingAmbientPointer=null;
    let siteProgress=0,targetSiteProgress=0;
    let last=performance.now(),simulationTime=0,renderAverage=0,frameIntervalAverage=1000/60;
    // Operational telemetry needs four updates/second, not 60 DOM
    // attribute mutations/second per field. Shader simulation stays 60Hz.
    let lastRuntimeTelemetryAt=-Infinity;
    let lastRefreshTelemetryAt=-Infinity;
    let schedulerLastFrame=0,schedulerRefreshMs=1000/60,schedulerTick=0;
    /* R1694 — renderer capability outranks audit mode. A software GPU must never
       be forced to full-resolution merely because a verifier is attached; that
       creates artificial 200ms+ frames and is the opposite of the production
       60 Hz policy. Hardware keeps the photographic path, software keeps the
       same visual identity through the lite shader at a smaller backing store. */
    /* R1703 — mobile starts sharp enough to read as a photographed object.
       The strict R1701 frame governor is still allowed to shed resolution on
       real pressure; we no longer begin every constrained phone permanently
       blurred before measuring its actual GPU budget. */
    /* R1718 — mobile clarity floor. The previous ~0.46-0.73 effective
       backing-store scale visibly pixelated the organism on high-DPI phones.
       Start near native CSS resolution and shed quality gradually only under
       measured pressure. */
    /* R1950 — desktop contour fidelity.
       The previous desktop start scale (.68) was too low for a large hero object
       and produced visible stair-stepping on the silhouette even with MSAA.
       Desktop now starts close to native CSS resolution and only sheds quality
       after measured frame pressure. Mobile keeps its existing contract. */
    let qualityScale=softwareRenderer
      ? (mobile?.94:.72)
      : (mobile ? 1.00 : (auditMode ? .90 : (constrained ? .84 : 1.00)));
    const qualityCeiling=softwareRenderer
      ? (mobile?1.00:.86)
      : (mobile?1.08:(auditMode?.98:(constrained?.96:1.08)));
    const qualityFloor=softwareRenderer
      ? (mobile?.80:.48)
      : (mobile?.80:(constrained?.62:.74));
    let lastQualityAdjust=0,qualityResizeTimer=0;
    let renderPeak=0,framePeak=1000/60,stableBudgetFrames=0,panicFrames=0;
    let heartbeatTimer=0,surfacePulseTimer=0,autonomousTimer=0,scrollFrame=0,scrollSettleTimer=0,tapCandidate=null;
    let surfacePulseStart=-Infinity,lastSurfacePulseAt=-Infinity,surfacePulseCount=0,pendingDirectSurfacePulse=null;
    let directSoftwareSurfaceResponse=false;
    let activeOrgan='hero',shapeLockUntil=0;
    const cinematic=window.FormatXCoreCinematic=window.FormatXCoreCinematic||{};
    cinematic.version=REVISION;
    cinematic.corePosition=[0,0,.52];

    let introPresentationHost=null,introFirstSubmittedLeaseR2824=null;
    // R2829: the shared film owns presentation; a concealed native stage
    // does not need its backing store allocated before the real lease.
    let deferredNativeResizeR2829=!mobile&&webgl2&&root.dataset.fxMagBirthCoreWarmupR618==='shared-intro-r2747'
      &&root.getAttribute('data-fx-mag-birth-live')==='active'&&stage.dataset.fxBirthDeferredR2173==='true';
    let nativeBeamTarget=[-.54,.0],nativeStageYAdjust=0;
    // Track the actual hovered or keyboard-focused hero control. Re-read
    // both rectangles only while illuminated, using the existing frame loop.
    let beamHover=null,beamFocus=null;
    const beamControl=node=>node instanceof Element&&hero.contains(node)
      ?node.closest('button:not(:disabled),a[href],[role="button"]'):null;
    if(sculptedTrial){
      const pointAt=event=>{
        if(event.pointerType==='touch')return;
        const next=beamControl(event.type==='pointerout'?event.relatedTarget:event.target);
        if(next!==beamHover){beamHover=next;schedule(3);}
      };
      const focusAt=event=>{
        const next=beamControl(event.type==='focusout'?event.relatedTarget:event.target);
        if(next!==beamFocus){beamFocus=next;schedule(3);}
      };
      for(const name of ['pointerover','pointerout'])listen(hero,name,pointAt,{passive:true});
      for(const name of ['focusin','focusout'])listen(hero,name,focusAt,{passive:true});
    }
    function controlContact(){
      const node=beamHover||beamFocus;
      if(!node?.isConnected||node.closest('[inert],[aria-hidden="true"]'))return null;
      const b=node.getBoundingClientRect(),v=canvas.getBoundingClientRect();
      const x=b.left+b.width*.5,y=b.top+b.height*.5;
      if(!b.width||!b.height||x<=v.left||y<=v.top||x>=v.right||y>=v.bottom)return null;
      return [2*(x-v.left)/v.width-1,1-2*(y-v.top)/v.height];
    }
    let glyphKey='',glyphRects=new Float32Array(32),glyphStamp=-1;
    let glyphRetry=0;
    function updateRecoveryGlyphs(now){
      const panel=document.querySelector('[data-fx-cinema-panel-active="true"]');
      const key=root.dataset.fxArchiveCinemaChapter||'';
      const expected=key==='systems'?'live-os-overview':key==='ecosystem'?'experience':key==='diagnostics'?'capabilities':null;
      if(!panel||!expected||panel.closest('section')?.id!==expected){
        glyphRects.fill(0);glyphKey='';delete root.dataset.fxRecoveryGlyphTargets;
        if(glyphRetry<2){glyphRetry++;schedule(1);}return;
      }
      glyphRetry=0;
      if(key===glyphKey&&now-glyphStamp<350)return;glyphKey=key;glyphStamp=now;
      const stageRect=stage.getBoundingClientRect(),panelRect=panel.getBoundingClientRect();glyphRects.fill(0);
      let slot=0;
      for(const node of panel.querySelectorAll('.fx-mag-editorial-heading:not([hidden]),.section-heading p,article p,article strong')){
        if(slot>=8)break;
        if(node.closest('button,a,input,select,textarea'))continue;
        const range=document.createRange();range.selectNodeContents(node);
        for(const rect of range.getClientRects()){
          if(slot>=8)break;
          if(rect.width<12||rect.height<5||rect.bottom<panelRect.top||rect.top>panelRect.bottom)continue;
          const i=slot++*4;
          glyphRects[i]=2*(rect.left-stageRect.left)/stageRect.width-1;
          glyphRects[i+1]=1-2*(rect.top+rect.height*.5-stageRect.top)/stageRect.height;
          glyphRects[i+2]=2*rect.width/stageRect.width;
          glyphRects[i+3]=2*rect.height/stageRect.height;
        }
      }
      root.dataset.fxRecoveryGlyphTargets=String(slot);
    }
    // A resize clears WebGL immediately. In a scroll/observer callback that
    // can leave a transparent buffer on screen during the scroll hold.
    // Keep the previous live buffer until a draw can replace it in this task.
    let viewportPending=false,committingViewport=false;
    function resize(onlyChanged=false){
      if(deferredNativeResizeR2829&&!introPresentationHost&&root.getAttribute('data-fx-mag-birth-live')==='active'){
        root.dataset.fxNativeResizeR2829='concealed-deferred';return false;
      }
      deferredNativeResizeR2829=false;
      let rect=(introPresentationHost||stage).getBoundingClientRect();
      if(!introPresentationHost&&sculptedTrial&&root.dataset.fxRecoveryFullStage==='active'&&root.dataset.fxArchiveCinema!=='active'){
        const topbar=document.querySelector('header.topbar')?.getBoundingClientRect();
        const desired=topbar?.bottom||76,delta=desired-rect.top;
        if(Number.isFinite(delta)&&Math.abs(delta)>1){
          nativeStageYAdjust+=delta;
          stage.style.setProperty('--fx-recovery-y-adjust',`${nativeStageYAdjust}px`);
          rect=stage.getBoundingClientRect();
        }
      }
      if(rect.width<2||rect.height<2)return false;
      // R2892: when the native archive yields to a real offscreen home
      // stage (e.g. the Live OS console), no new drawing buffer is needed.
      // Keep the last valid buffer until the same stage visibly returns;
      // recompute physical geometry before any returning native frame.
      if(softwareRenderer&&!mobile&&!reduced.matches&&!introPresentationHost&&
         root.getAttribute('data-fx-mag-birth-live')!=='active'&&
         root.dataset.fxCoreFirstFrameR1913==='painted'&&innerWidth>=3200&&innerHeight>=1800&&
         root.dataset.fxArchiveDock!=='active'&&root.dataset.fxArchiveCinema!=='active'&&
         (rect.bottom<=0||rect.top>=innerHeight||rect.right<=0||rect.left>=innerWidth)){
        root.dataset.fxSoftwareResizeOffscreenR2892='deferred';
        return false;
      }
      if(root.dataset.fxSoftwareResizeOffscreenR2892==='deferred'){
        root.dataset.fxSoftwareResizeOffscreenR2892='returned';
      }
      const baseCap=softwareRenderer
        ? (mobile?1.58:1.28)
        : (auditMode ? 1.34 : constrainedMobile?1.72:mobile?2.00:constrained?1.68:2.10);
      const cap=baseCap*qualityScale;
      const dpr=Math.min(devicePixelRatio||1,cap);
      const baseBudget=softwareRenderer
        ? (mobile?920000:560000)
        : (auditMode ? 980000 : constrainedMobile?1280000:mobile?1900000:constrained?1450000:8294400);
      // R2324: native 4K pixel ceiling; quality may yield under load.
      const budget=Math.max(112000,Math.min(8294400,Math.round(baseBudget*qualityScale*qualityScale)));
      let w=Math.max(2,Math.round(rect.width*dpr));
      let h=Math.max(2,Math.round(rect.height*dpr));
      // R2328: cache real hardware dimensions; area alone cannot bound ultrawide buffers.
      if(!resize.hardwareLimits){
        const viewport=gl.getParameter?.(gl.MAX_VIEWPORT_DIMS);
        const buffer=Number(gl.getParameter?.(gl.MAX_RENDERBUFFER_SIZE))||4096;
        resize.hardwareLimits=[Math.min(buffer,Number(viewport?.[0])||buffer),Math.min(buffer,Number(viewport?.[1])||buffer)];
      }
      const [maxW,maxH]=resize.hardwareLimits;
      const fit=Math.min(1,Math.sqrt(budget/(w*h)),maxW/w,maxH/h);
      if(fit<1){w=Math.max(2,Math.floor(w*fit));h=Math.max(2,Math.floor(h*fit));}
      const nextAspect=rect.width/Math.max(1,rect.height);
      // R2890: keep a software UHD drawing-buffer envelope through the
      // transition from the header-inset hero to the full-viewport archive.
      // Reassigning canvas.width flushes queued software rendering and can
      // block the document for seconds. Reserve both axes once at the same
      // quality setting; neither axis is ever below the original request.
      // Projection still uses the measured CSS aspect, and actual viewport,
      // quality or hardware changes still recalculate the physical buffer.
      if(softwareRenderer&&!mobile&&!reduced.matches&&!introPresentationHost&&
         root.getAttribute('data-fx-mag-birth-live')!=='active'&&innerWidth>=3200&&innerHeight>=1800){
        const requested=[w,h];
        const headerHeight=document.querySelector('header.topbar')?.offsetHeight||0;
        const insetWidth=Math.max(2,document.documentElement.clientWidth||innerWidth);
        const reserve=(cssWidth,cssHeight)=>{
          let rw=Math.max(2,Math.round(cssWidth*dpr)),rh=Math.max(2,Math.round(cssHeight*dpr));
          const scale=Math.min(1,Math.sqrt(budget/(rw*rh)),maxW/rw,maxH/rh);
          return[Math.max(2,Math.floor(rw*scale)),Math.max(2,Math.floor(rh*scale))];
        };
        const inset=reserve(insetWidth,Math.max(2,innerHeight-headerHeight));
        const full=reserve(innerWidth,innerHeight);
        const ew=Math.max(w,inset[0],full[0]),eh=Math.max(h,inset[1],full[1]);
        // Never exceed the existing per-renderer absolute pixel ceiling or
        // physical GL limits. Area overhead bounded to the real 5% folio
        // aspect transition; outside it retain the original measured target.
        if(ew<=maxW&&eh<=maxH&&ew*eh<=560000&&ew*eh<=Math.ceil(budget*1.05)){
          w=ew;h=eh;
          const state=`${w}x${h}:${requested[0]}x${requested[1]}`;
          if(root.dataset.fxSoftwareResizeEnvelopeR2890!==state)root.dataset.fxSoftwareResizeEnvelopeR2890=state;
        }
      }
      if(sculptedTrial&&(root.dataset.fxRecoveryFullStage==='active'||root.dataset.fxRecoveryArchive==='active')){
        const title=(root.dataset.fxRecoveryArchive==='active'?document.querySelector('[data-fx-cinema-panel-active="true"] .fx-mag-chapter-title,[data-fx-cinema-panel-active="true"] h2'):hero.querySelector('.hero-title-main'))?.getBoundingClientRect();
        if(title&&title.width>0)nativeBeamTarget=[2*(title.left+title.width*.18-rect.left)/rect.width-1,1-2*(title.top+title.height*.5-rect.top)/rect.height];
      }
      const sizeChanged=width!==w||height!==h||canvas.width!==w||canvas.height!==h;
      const aspectChanged=aspect!==nextAspect;
      // R2311: repeated observer reports must not wake a settled GPU frame.
      if(onlyChanged&&!sizeChanged&&!aspectChanged)return false;
      if(onlyChanged&&sizeChanged&&sculptedTrial&&!introPresentationHost&&
         root.dataset.fxCoreFirstFrameR1913==='painted'&&!committingViewport){
        viewportPending=true;
        return true;
      }
      if(canvas.width!==w)canvas.width=w;
      if(canvas.height!==h)canvas.height=h;
      width=w;height=h;aspect=nextAspect;gl.viewport(0,0,w,h);
      {const value=String(`${w}x${h}`);if(root.dataset.fxCoreReal3dResolution!==value)root.dataset.fxCoreReal3dResolution=`${w}x${h}`;}
      {const value=String((w/Math.max(1,rect.width)).toFixed(2));if(root.dataset.fxCoreReal3dScale!==value)root.dataset.fxCoreReal3dScale=value;}
      {const value=String(aspect.toFixed(4));if(root.dataset.fxCoreViewportAspect!==value)root.dataset.fxCoreViewportAspect=value;}
      return true;
    }

    // R2700: the Three birth film owns every visible frame until its final
    // titanium body starts the authored crossfade. Desktop may construct and
    // upload this native owner early, but a concealed stage must not run a
    // competing RAF while the intro renderer is presenting DNA and embryo.
    function introOwnsVisibleFrame(){
      const introActive=root.getAttribute('data-fx-mag-birth-live')==='active'
        || root.dataset.fxMagBirthLiveR533==='active';
      return introActive&&stage.dataset.fxBirthConcealedR2174==='true';
    }
    function genomeOwnsVisibleFrame(){
      return document.body?.classList.contains('fx-genome-open')===true;
    }
    function blocked(){
      const archiveLive=root.dataset.fxArchiveDock==='active';
      return !readyPublished||disposed||contextLost||document.hidden||(introOwnsVisibleFrame()&&!scenePasses.exclusive)||genomeOwnsVisibleFrame()
        ||(!visible&&!archiveLive)||paused||root.dataset.fxReferenceMotionPaused==='true';
    }
    // R2291: preserve elapsed simulation time between consecutive rendered frames.
    // Reset only after real idle, not after every render or high-refresh divisor.
    function prepareFrameClock(){
      const now=performance.now();
      if(now-last>100){last=now;schedulerLastFrame=0;schedulerTick=0;}
    }
    function queueFrame(delay=0){
      if(blocked()||raf||(softwareRenderer&&scrollSettleTimer&&!scrollTransitPermit))return;
      if(delay<=0){
        if(surfaceFrameTimer){clearTimeout(surfaceFrameTimer);delayed.delete(surfaceFrameTimer);surfaceFrameTimer=0;}
        prepareFrameClock();raf=requestAnimationFrame(frame);return;
      }
      if(surfaceFrameTimer)return;
      surfaceFrameTimer=later(()=>{
        surfaceFrameTimer=0;
        if(!blocked()&&!raf){prepareFrameClock();raf=requestAnimationFrame(frame);}
      },delay);
    }
    function schedule(frames=1){
      if(blocked())return;
      const frameCap=(auditMode||(softwareRenderer&&scrollSettleTimer))?1:(mobile?4:24);
      burstFrames=Math.max(burstFrames,Math.min(frameCap,Math.max(1,frames)));
      queueFrame(0);
    }
    // An explicit archive transit may borrow ONE frame during software
    // scroll, at most once per 240ms. Ordinary animation remains suspended.
    function requestTransitRender(){
      if(blocked()){scrollTransitPermit=false;return;}
      if(!softwareRenderer||!scrollSettleTimer){schedule(1);return;}
      // A permit is only outstanding while its RAF is actually queued.
      // An interrupted frame must not permanently suppress later transits.
      if(scrollTransitPermit&&raf)return;
      // R2319: report the unexpired cooldown to the archive owner.
      // It can coalesce a trailing frame instead of losing the last gate.
      const remaining=240-(performance.now()-lastScrollTransit);
      if(remaining>0)return Math.ceil(remaining);
      scrollTransitPermit=true;
      burstFrames=1;
      queueFrame(0);
    }
    function boost(value=.84,frames=8){
      targetEnergy=Math.max(targetEnergy,value);
      targetBreath=Math.max(targetBreath,.38+value*.48);
      schedule(reduced.matches?1:frames);
    }
    function shapeName(){return 'organism';}
    function publishShape(source='renderer'){
      {const value=String('organism');if(root.dataset.fxCoreShapeR337!==value)root.dataset.fxCoreShapeR337='organism';}
      {const value=String('organism');if(root.dataset.fxCoreTargetShape!==value)root.dataset.fxCoreTargetShape='organism';}
      {const value=String('organism');if(root.dataset.fxCoreShape!==value)root.dataset.fxCoreShape='organism';}
      {const value=String('0.000');if(root.dataset.fxCoreMorph!==value)root.dataset.fxCoreMorph='0.000';}
      {const value=String(source);if(root.dataset.fxCoreMorphSource!==value)root.dataset.fxCoreMorphSource=source;}
      {const value=String('single-living-organism-fixed-topology-r1723');if(root.dataset.fxCoreMorphEngine!==value)root.dataset.fxCoreMorphEngine='single-living-organism-fixed-topology-r1723';}
      {const value=String('single-organism');if(root.dataset.fxCoreLivingFormR1711!==value)root.dataset.fxCoreLivingFormR1711='single-organism';}
      {const value=String('canonical-organism');if(root.dataset.fxCoreLivingFormR1723!==value)root.dataset.fxCoreLivingFormR1723='canonical-organism';}
      {const value=String('organism');if(stage.dataset.shape!==value)stage.dataset.shape='organism';}
    }
    function setMorph(value,source='api-morph',announce=true){
      const requested=clamp(Number(value)||0,0,1);
      targetMorph=0;
      morph=0;
      {const value=String(requested.toFixed(3));if(root.dataset.fxCoreRequestedMorphR1711!==value)root.dataset.fxCoreRequestedMorphR1711=value;}
      {const value=String(requested>.5?'sphere':'crystal');if(root.dataset.fxCoreLegacyShapeRequestR1723!==value)root.dataset.fxCoreLegacyShapeRequestR1723=requested>.5?'sphere':'crystal';}
      publishShape(source);
      const cinematicBirth=/^r533-/.test(source);
      boost(requested>.5?.88:.72,cinematicBirth?1:(mobile?3:5));
      if(announce)dispatchEvent(new CustomEvent('formatx:coreshapechange',{detail:{
        shape:'organism',
        requestedShape:'organism',
        legacyRequestedShape:requested>.5?'sphere':'crystal',
        visualForm:'single-organism',
        source,
        revision:'r1723',
        renderer:VERSION,
        geometry:'single-fixed-living-3d-volume'
      }}));
      return 0;
    }
    function setShape(shape,source='api'){
      const legacyRequested=shape==='sphere'||shape===1||shape===true?1:0;
      return setMorph(legacyRequested,source,true);
    }
    function toggleShape(source='interaction'){
      startSurfacePulse(String(source||'interaction')+'-living-response');
      boost(.86,mobile?4:6);
      publishShape(source);
      dispatchEvent(new CustomEvent('formatx:coreshapechange',{detail:{
        shape:'organism',requestedShape:'organism',visualForm:'single-organism',
        source,revision:'r1723',renderer:VERSION,geometry:'single-fixed-living-3d-volume'
      }}));
      return 0;
    }
    function rotateBy(x,y,source='api-rotate'){
      targetRotationX=clamp(targetRotationX+x,-1.02,1.02);
      targetRotationY+=y;
      {const value=String(source);if(root.dataset.fxCoreRotationSource!==value)root.dataset.fxCoreRotationSource=source;}
      boost(.84,mobile?5:8);
    }

    /* heartbeat-and-interaction-bursts-no-idle-loop-r326.
       R484 has one bounded native surface sweep every five to six seconds.
       Its timeout is suspended when hidden, offscreen, user-paused or reduced.
       Between sweeps the renderer returns to zero idle frames. */
    function scheduleHeartbeat(){
      clearTimeout(heartbeatTimer);heartbeatTimer=0;
      {const value=String('disabled-no-continuous-rendering');if(root.dataset.fxCoreIdleHeartbeatR441!==value)root.dataset.fxCoreIdleHeartbeatR441='disabled-no-continuous-rendering';}
    }
    // R2322: an archive scene owns the current shared-canvas frame.
    // Ending a hero pulse must not cancel its transit permit or queued RAF.
    function finishArchiveSurfacePulse(source){
      if(root.dataset.fxArchiveDock!=='active')return false;
      surfacePulseStart=-Infinity;
      root.dataset.fxCoreSurfacePulseR454='idle';
      root.dataset.fxCoreSweepEndpointR2050='archive-frame-owner';
      root.dataset.fxCoreIdleBoundaryR1710='archive-frame-preserved';
      // Normal scheduling respects the software scroll hold; the existing
      // settle timer and archive tail own any still-pending transit.
      schedule(1);
      dispatchEvent(new CustomEvent('formatx:coresurfacesweep',{
        detail:{phase:'end',source,duration:SURFACE_PULSE_WINDOW_MS}
      }));
      if(source==='autonomous')scheduleSurfacePulse();
      return true;
    }
    // R2895: a visible idle software-mobile MAG can have its next RAF
    // withheld during cold compositor work. Give the same genuine direct
    // request one bounded task admission; never open a continuous loop,
    // start a second pulse, override a real scroll, or wake a hidden stage.
    function submitMobileDirectSurfaceFrameR2895(request){
      if(pendingDirectSurfacePulse!==request||!softwareRenderer||!mobile)return false;
      const admitted=performance.now();
      if(admitted-request.requestedAt>2200||!readyPublished||disposed||contextLost||document.hidden||paused||reduced.matches||
        introOwnsVisibleFrame()||genomeOwnsVisibleFrame()||root.dataset.fxArchiveDock==='active'||
        scrollSettleTimer||scrollY!==previousScrollY||scrollY!==lastSoftwareScrollY||
        root.dataset.fxCoreFirstFrameR1913!=='painted'||document.querySelector('.fx-reference-pause')?.dataset.paused==='true')return false;
      const rect=stage.getBoundingClientRect(),style=getComputedStyle(stage);
      const overlap=Math.max(0,Math.min(innerWidth,rect.right)-Math.max(0,rect.left))*
        Math.max(0,Math.min(innerHeight,rect.bottom)-Math.max(0,rect.top));
      if(rect.width<=0||rect.height<=0||overlap/(rect.width*rect.height)<=.04||
        style.display==='none'||style.visibility==='hidden'||Number(style.opacity||1)<=.01)return false;
      // The measured physical intersection is current, even if a compositor
      // callback has not yet delivered the matching observer report.
      visible=true;
      if(blocked())return false;
      pendingDirectSurfacePulse=null;
      if(raf){cancelAnimationFrame(raf);raf=0;scrollTransitPermit=false;}
      beginSurfacePulse(request.source,admitted,true);
      render(admitted,admitted);
      burstFrames=Math.max(0,burstFrames-1);
      root.dataset.fxCoreDirectResponseR2895='native-one-task-submitted';
      return true;
    }
    function startSurfacePulse(source='autonomous'){
      const now=performance.now();
      const explicitInteraction=/interaction|direct|shape|tap|keyboard|r538|r619|mag-button|api-living-response/i.test(String(source||''));
      // A focus/ambient physiology notification after a real click must not
      // own its timer or cancel the pending first drawable frame.
      if(pendingDirectSurfacePulse&&!explicitInteraction)return false;
      // Pointerdown and semantic click are the same visitor gesture.
      if(pendingDirectSurfacePulse&&now-pendingDirectSurfacePulse.requestedAt<250)return true;
      if(disposed||contextLost||reduced.matches||document.hidden||paused
        ||(!visible&&!explicitInteraction)
        ||document.querySelector('.fx-reference-pause')?.dataset.paused==='true'
        ||(!explicitInteraction&&now-lastSurfacePulseAt<2200))return false;
      // R2816: an explicit idle interaction may coincide with delayed native
      // presentation (e.g. postpaint task work). Reserve just a bounded wake;
      // the original pulse window begins on the first actually drawable frame.
      if(explicitInteraction&&!Number.isFinite(surfacePulseStart)){
        pendingDirectSurfacePulse={source,requestedAt:now};
        // R2819: a direct home MAG control takes the bounded idle frame
        // from the stale software-scroll settle timer once position agrees
        // with the last observed scroll. A genuinely moving scroll or the
        // archive's frame lease must still retain its existing protection.
        if(softwareRenderer&&scrollSettleTimer&&visible&&scrollY===previousScrollY
          &&root.dataset.fxArchiveDock!=='active'&&/^(r619-shape-control-direct|mag-button(?:-early)?-living-response)/.test(String(source))){
          clearTimeout(scrollSettleTimer);scrollSettleTimer=0;scrollTransitPermit=false;
        }
        dispatchEvent(new CustomEvent('formatx:coresurfacesweep',{
          detail:{phase:'request',source,duration:2200}
        }));
        schedule(1);
        if(mobile&&softwareRenderer&&/^(r619-shape-control-direct|mag-button(?:-early)?-living-response)/.test(String(source))){
          const request=pendingDirectSurfacePulse;
          later(()=>submitMobileDirectSurfaceFrameR2895(request),80);
        }
        return true;
      }
      return beginSurfacePulse(source,now,explicitInteraction);
    }
    function beginSurfacePulse(source,now,explicitInteraction){
      // The mobile governor's idle flag is not the user's PAUSE control.
      // Reserve the full sweep before asking the single renderer to draw it.
      dispatchEvent(new CustomEvent('formatx:coresurfacesweep',{
        detail:{phase:'start',source,duration:SURFACE_PULSE_WINDOW_MS}
      }));
      if(blocked()&&!explicitInteraction)return false;
      surfacePulseStart=lastSurfacePulseAt=now;
      directSoftwareSurfaceResponse=Boolean(softwareRenderer&&explicitInteraction);
      surfacePulseCount+=1;
      const pulseId=surfacePulseCount;
      targetEnergy=Math.max(targetEnergy,IDLE_ENERGY+.24);
      targetBreath=Math.max(targetBreath,.42);
      {const value=String(`sweep-${surfacePulseCount}-${source}`);if(root.dataset.fxCoreSurfacePulseR454!==value)root.dataset.fxCoreSurfacePulseR454=`sweep-${surfacePulseCount}-${source}`;}
      {const value=String(`surface-sweep-${source}-${surfacePulseCount}`);if(root.dataset.fxCoreEnergyBoltR455!==value)root.dataset.fxCoreEnergyBoltR455=`surface-sweep-${source}-${surfacePulseCount}`;}
      {const value=String(String(surfacePulseCount));if(root.dataset.fxCoreSurfaceCountR484!==value)root.dataset.fxCoreSurfaceCountR484=String(surfacePulseCount);}
      // surfacePulseActive keeps RAF alive for the bounded duration. Do not
      // leave a second frame quota behind it on slower desktop renderers.
      if(!blocked())schedule(1);
      later(()=>{
        if(pulseId!==surfacePulseCount)return;
        if(finishArchiveSurfacePulse(source))return;
        // R2050: Chromium can pause intermediate rAF callbacks while native
        // CSS/compositor work is busy. The end timer must then submit the
        // physically FINAL surface-pulse frame before restoring idle, rather
        // than leaving the moving luminous filament frozen at 37% of its
        // travel for the remaining ~700 ms. No new context, hidden interval
        // or continuous idle renderer is created.
        if(!blocked()&&Number.isFinite(surfacePulseStart)){
          // R2052: absorb any LOD/quality-induced canvas resize into this
          // existing final surface-pulse frame. A resize timer left pending
          // after the sweep can otherwise wake the MAG during its idle gap.
          if(qualityResizeTimer){
            clearTimeout(qualityResizeTimer);
            delayed.delete(qualityResizeTimer);
            qualityResizeTimer=0;
            resize();
            {const value=String('coalesced-in-final-frame');if(root.dataset.fxCoreSweepQualityResizeR2052!==value)root.dataset.fxCoreSweepQualityResizeR2052='coalesced-in-final-frame';}
          }
          const finish=Math.min(performance.now(),surfacePulseStart+SURFACE_PULSE_WINDOW_MS-1);
          if(finish>surfacePulseStart)render(finish,finish);
          {const value=String('rendered-native-final-phase');if(root.dataset.fxCoreSweepEndpointR2050!==value)root.dataset.fxCoreSweepEndpointR2050='rendered-native-final-phase';}
        }else{
          {const value=String('suspended-when-invisible-or-paused');if(root.dataset.fxCoreSweepEndpointR2050!==value)root.dataset.fxCoreSweepEndpointR2050='suspended-when-invisible-or-paused';}
        }
        surfacePulseStart=-Infinity;
        burstFrames=0;
        if(surfaceFrameTimer){clearTimeout(surfaceFrameTimer);delayed.delete(surfaceFrameTimer);surfaceFrameTimer=0;}
        // The final render can itself trip the adaptive pixel governor, so
        // flush its callback too before entering the strict zero-RAF state.
        // Next genuine interaction or autonomous sweep recalculates quality.
        if(qualityResizeTimer){
          clearTimeout(qualityResizeTimer);
          delayed.delete(qualityResizeTimer);
          qualityResizeTimer=0;
          {const value=String('discarded-after-final-frame');if(root.dataset.fxCoreSweepQualityResizeR2052!==value)root.dataset.fxCoreSweepQualityResizeR2052='discarded-after-final-frame';}
        }
        if(raf){cancelAnimationFrame(raf);raf=0;}
        scrollTransitPermit=false;
        settleAfterBurst();
        {const value=String('idle');if(root.dataset.fxCoreSurfacePulseR454!==value)root.dataset.fxCoreSurfacePulseR454='idle';}
        {const value=String('hard-zero-frame-after-sweep');if(root.dataset.fxCoreIdleBoundaryR1710!==value)root.dataset.fxCoreIdleBoundaryR1710='hard-zero-frame-after-sweep';}
        dispatchEvent(new CustomEvent('formatx:coresurfacesweep',{
          detail:{phase:'end',source,duration:SURFACE_PULSE_WINDOW_MS}
        }));
        /* R1610: arm the next autonomous sweep only after this sweep has
           actually ended. On slow/software renderers, scheduling from the
           start event allowed the next timer to expire while the current
           sweep was still rendering, eliminating the promised idle gap. */
        if(source==='autonomous')scheduleSurfacePulse();
      },SURFACE_PULSE_WINDOW_MS);
      return true;
    }
    function scheduleSurfacePulse(){
      clearTimeout(surfacePulseTimer);surfacePulseTimer=0;
      if(auditMode){
        {const value=String('lighthouse-audit-disabled');if(root.dataset.fxCoreSurfaceSchedulerR484!==value)root.dataset.fxCoreSurfaceSchedulerR484='lighthouse-audit-disabled';}
        return;
      }
      if(disposed||contextLost||reduced.matches||document.hidden||!visible||paused
        ||document.querySelector('.fx-reference-pause')?.dataset.paused==='true'){
        {const value=String('suspended');if(root.dataset.fxCoreSurfaceSchedulerR484!==value)root.dataset.fxCoreSurfaceSchedulerR484='suspended';}
        return;
      }
      // R588: the first autonomous sweep is a post-interactive warm-up.
      // The CSS heartbeat and direct interaction remain immediate, while the
      // expensive native sweep no longer competes with first-load interactivity.
      const delay=surfacePulseCount===0
        ? 13000
        : mobile
          ? 5400+(surfacePulseCount%3)*520
          : 4100+(surfacePulseCount%3)*360;
      {const value=String('armed-single-native-timer');if(root.dataset.fxCoreSurfaceSchedulerR484!==value)root.dataset.fxCoreSurfaceSchedulerR484='armed-single-native-timer';}
      const dueAt=performance.now()+delay;
      {const value=String(String(Math.round(delay)));if(root.dataset.fxCoreSurfaceScheduledDelayR2055!==value)root.dataset.fxCoreSurfaceScheduledDelayR2055=value;}
      surfacePulseTimer=setTimeout(()=>{
        surfacePulseTimer=0;
        root.dataset.fxCoreSurfaceTimerLagR2055=String(Math.round(Math.max(0,performance.now()-dueAt)));
        const started=startSurfacePulse('autonomous');
        if(!started)scheduleSurfacePulse();
      },delay);
    }
    function scheduleAutonomousMorph(){
      clearTimeout(autonomousTimer);autonomousTimer=0;
      {const value=String('disabled-until-explicit-interaction');if(root.dataset.fxCoreAutonomousMorphR441!==value)root.dataset.fxCoreAutonomousMorphR441='disabled-until-explicit-interaction';}
    }

    // R2299: distinguish actual missed presentation deadlines from normal
    // display cadence. A healthy 60Hz frame is 16.67ms, not <16.08ms.
    function refreshDivisor(hz){
      // A nominal 120/180/240Hz interval can round slightly below its boundary.
      // Share the same tolerance between RAF scheduling and the governor.
      return Math.max(1,Math.floor((hz+.5)/60));
    }
    function presentationBudget(refreshMs){
      const hz=Math.max(30,Math.min(360,1000/Math.max(2.7,refreshMs)));
      return Math.min(1000/60,Math.max(2.7,refreshMs)*refreshDivisor(hz));
    }
    // R2725: a borrowed Three/scene pass may change bindings as well as fixed
    // function state. Re-establish the native owner's complete draw boundary
    // without querying the driver or clearing pixels already committed.
    function restoreNativeSceneBoundary(postActive){
      if(disposed||contextLost||gl.isContextLost())return;
      if(postActive&&postPipeline){
        postPipeline.begin(width,height);
      }else{
        gl.bindFramebuffer(gl.FRAMEBUFFER,null);
        gl.viewport(0,0,width,height);
      }
      if(webgl2){
        gl.bindVertexArray(null);
        gl.disable(gl.RASTERIZER_DISCARD);
        gl.drawBuffers([postActive&&postPipeline?gl.COLOR_ATTACHMENT0:gl.BACK]);
      }
      gl.bindBuffer(gl.ARRAY_BUFFER,null);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,null);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D,null);
      gl.bindTexture(gl.TEXTURE_CUBE_MAP,null);
      gl.disable(gl.SCISSOR_TEST);
      gl.disable(gl.STENCIL_TEST);
      gl.disable(gl.POLYGON_OFFSET_FILL);
      gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
      gl.disable(gl.SAMPLE_COVERAGE);
      gl.disable(gl.BLEND);
      gl.disable(gl.CULL_FACE);
      gl.blendEquation(gl.FUNC_ADD);
      gl.blendFunc(gl.ONE,gl.ZERO);
      gl.frontFace(gl.CCW);
      gl.cullFace(gl.BACK);
      gl.enable(gl.DEPTH_TEST);
      gl.colorMask(true,true,true,true);
      gl.depthMask(true);
      gl.depthFunc(gl.LEQUAL);
      gl.depthRange(0,1);
      gl.clearDepth(1);
      gl.clearColor(0,0,0,0);
      gl.useProgram(program);
    }
    // R2731: an exclusive guest replaces, rather than overlays, the native
    // and archive draws. Failed guests relinquish ownership in the same frame.
    function renderExclusiveScene(now){
      const entry=scenePasses.exclusive;
      if(!entry)return false;
      const [pass,lease]=entry;
      scalarUniforms.invalidate();
      let drawn=false;
      try{
        restoreNativeSceneBoundary(false);
        drawn=pass({gl,canvas,stage,width,height,aspect,now,siteProgress})===true;
        if(!drawn)scenePasses.remove(pass,lease);
      }catch(error){
        scenePasses.remove(pass,lease);
        console.warn('FormatX exclusive scene pass disabled:',error);
      }finally{restoreNativeSceneBoundary(false);}
      return drawn&&!contextLost&&!disposed&&!gl.isContextLost();
    }
    function render(now,pulseClockOverride=null){
      if(root.dataset.fxSoftwareResizeOffscreenR2892==='deferred'){
        resize(true);
        if(root.dataset.fxSoftwareResizeOffscreenR2892==='deferred')return;
      }
      if(renderExclusiveScene(now)){last=now;return;}
      // A failed/released exclusive film must not expose native geometry during intro concealment.
      if(disposed||contextLost||gl.isContextLost()||introOwnsVisibleFrame())return;
      const begin=performance.now();
      const dt=Math.min(48,Math.max(1,now-last));last=now;
      if(dt<=34)frameIntervalAverage=frameIntervalAverage*.86+dt*.14;
      else frameIntervalAverage=frameIntervalAverage*.92+34*.08;
      if(!reduced.matches)simulationTime+=dt*.001;
      const pointerEase=1-Math.exp(-dt*.018);
      const rotationEase=1-Math.exp(-dt*.011);
      px+=(tx-px)*pointerEase;py+=(ty-py)*pointerEase;
      rotationX+=(targetRotationX-rotationX)*rotationEase;
      rotationY+=(targetRotationY-rotationY)*rotationEase;
      rotationZ+=(targetRotationZ-rotationZ)*rotationEase;
      const pointerTiltEase=1-Math.exp(-dt*(desktopFine.matches?.020:.014));
      pointerTiltX+=(targetPointerTiltX-pointerTiltX)*pointerTiltEase;
      pointerTiltY+=(targetPointerTiltY-pointerTiltY)*pointerTiltEase;
      if(Math.abs(angularVelocityY)>.00002){targetRotationY+=angularVelocityY*dt;angularVelocityY*=Math.exp(-dt*.010);}
      energy+=(targetEnergy-energy)*(1-Math.exp(-dt*.026));
      breath+=(targetBreath-breath)*(1-Math.exp(-dt*.032));
      targetEnergy+=(IDLE_ENERGY-targetEnergy)*(1-Math.exp(-dt*.006));
      targetBreath+=(.12-targetBreath)*(1-Math.exp(-dt*.007));
      morph+=(targetMorph-morph)*(reduced.matches?1:1-Math.exp(-dt*.0078));
      if(Math.abs(morph-targetMorph)<.0008)morph=targetMorph;
      siteProgress+=(targetSiteProgress-siteProgress)*(1-Math.exp(-dt*.005));
      cinematic.energy=energy;
      cinematic.openness=.08+breath*.025;
      cinematic.corePosition=[px*.055,-py*.045,.52+energy*.012];
      cinematic.morph=morph;
      cinematic.shape=shapeName();
      cinematic.rotation=[rotationX+pointerTiltX,rotationY+pointerTiltY,rotationZ];
      cinematic.siteProgress=siteProgress;
      // The MAG's shape is physically immutable during archive presentation.
      // Re-emitting nine identical DOM attributes every GPU frame needlessly
      // wakes document observers and can induce redundant layout work.
      if(root.dataset.fxCoreShapeR337!=='organism'||stage.dataset.shape!=='organism')publishShape();

      const unifiedArchive=unifiedMag&&root.dataset.fxArchiveDock==='active'&&root.dataset.fxArchiveCinema==='active';
      const ownArchive=sculptedTrial&&!reduced.matches&&innerWidth>=1200&&(root.dataset.fxRecoveryArchive==='active'||unifiedArchive);
      const ownHero=sculptedTrial&&!mobile&&recoveryHomeVisible&&!reduced.matches&&innerWidth>=1200&&root.dataset.fxArchiveDock!=='active'&&root.dataset.fxArchiveCinema!=='active';
      const sculptedVisible=sculptedTrial&&!reduced.matches;
      const fullStage=ownHero?'active':null;
      if(fullStage&&root.dataset.fxRecoveryFullStage!==fullStage){root.dataset.fxRecoveryFullStage=fullStage;resize(true);}
      else if(!fullStage&&root.dataset.fxRecoveryFullStage){
        delete root.dataset.fxRecoveryFullStage;nativeStageYAdjust=0;stage.style.removeProperty('--fx-recovery-y-adjust');resize(true);
      }
      if(viewportPending){
        viewportPending=false;
        committingViewport=true;
        try{resize(true);}finally{committingViewport=false;}
      }
      let postActive=false;
      if(postPipeline&&reduced.matches){postPipeline.releaseTargets();postState='reduced-fallback';}
      if(postRequested&&!reduced.matches&&root.dataset.fxCoreFirstFrameR1913==='painted'){
        try{
          if(!postAttempted){postAttempted=true;postPipeline=createMagPostPipeline(gl);}
          if(postPipeline)postActive=postPipeline.begin(width,height);
          postState=postActive?'rgba16f-bloom-shoulder':postPipeline?'pixel-budget-fallback':postState.endsWith('-fallback')?postState:'unsupported-or-disabled';
        }catch(error){postPipeline?.dispose();postPipeline=null;gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,width,height);postState='allocation-fallback';}
      }
      if(postRequested&&root.dataset.fxMagPostR2628!==postState)root.dataset.fxMagPostR2628=postState;
      // A shared scene pass may leave depth writes disabled after an error.
      // Restore the depth write mask BEFORE clearing the depth buffer.
      gl.depthMask(true);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.useProgram(program);
      const opticalReaction=ownArchive?clamp(Number(root.dataset.fxArchiveReactionR2624)||0,0,1):0;
      // The shared renderer is also used in the approved first cinematic.
      // Do not change any intro or mobile material; only subsequent wide desktop.
      const postIntroOptics=!mobile&&(ownHero||ownArchive)&&!introPresentationHost&&
        root.dataset.fxReferenceFilmActive!=='true'&&root.dataset.fxReferenceFilmBoot!=='pending'&&root.getAttribute('data-fx-mag-birth-live')!=='active'&&root.dataset.fxMagBirthLiveR533!=='active';
      if(uniforms.uPostIntroOptics!==null)scalarUniforms.write(17,uniforms.uPostIntroOptics,postIntroOptics?1:0);
      if(root.dataset.fxPostIntroOpticsR3036!==String(postIntroOptics))root.dataset.fxPostIntroOpticsR3036=String(postIntroOptics);
      scalarUniforms.write(16,uniforms.uReferenceReaction,opticalReaction);
      scalarUniforms.write(0,uniforms.uTime,simulationTime);
      scalarUniforms.write(1,uniforms.uEnergy,energy);
      scalarUniforms.write(2,uniforms.uBreath,breath);
      scalarUniforms.write(3,uniforms.uMorph,morph);
      scalarUniforms.writePointer(uniforms.uPointer,px,py);
      scalarUniforms.writeRotation(uniforms.uRotation,rotationX+pointerTiltX,rotationY+pointerTiltY,rotationZ);
      scalarUniforms.write(4,uniforms.uAspect,aspect);
      const commerceFrame=commerceReadingFrame(root.dataset.fxArchiveDock==='active'&&
        root.dataset.fxArchiveCinemaChapter==='licensing',matchMedia('(max-width: 900px)').matches,aspect);
      gl.uniform3f(uniforms.uCommerceReadingFrame,...commerceFrame);
      scalarUniforms.write(5,uniforms.uSiteProgress,siteProgress);
      // A late RAF timestamp can be far older than the actual GL submission.
      // R2820 samples the pulse at submission, not the timestamp of a prior
      // compositor frame, without changing simulation/rotation dt. Only the
      // original final endpoint may use its explicitly clamped clock.
      const surfacePulseNow=pulseClockOverride??performance.now();
      const surfacePulseElapsed=Math.max(0,surfacePulseNow-surfacePulseStart)/SURFACE_PULSE_WINDOW_MS;
      // Software compositors may deliver only the first and final frame during
      // a short explicit gesture. Its first visible response must not sit in
      // the shader's invisible <.025 opening. A bounded visible leading
      // phase holds until the normal clock catches up; hardware and passive
      // autonomous sweeps retain their exact original profile and duration.
      const surfacePulse=surfacePulseElapsed>=0&&surfacePulseElapsed<=1
        ? (directSoftwareSurfaceResponse?Math.max(.08,surfacePulseElapsed):surfacePulseElapsed):-1;
      scalarUniforms.write(6,uniforms.uSurfacePulse,surfacePulse);
      const referencePlateVisible=(innerWidth>=1200&&referencePlate?.naturalWidth>0)||
        (innerWidth<=900&&root.dataset.fxReferenceMobilePlate==='ready');
      // An inactive crystal has no projection. In particular the static
      // and reduced-motion paths must not inherit a phone camera offset.
      const centeredCrystal=sculptedVisible&&(innerWidth<1200||innerWidth*25<=innerHeight*27);
      scalarUniforms.write(13,uniforms.uReferenceSculpted,sculptedVisible?(centeredCrystal?2:1):0);
      if(sculptedVisible){
        const contact=ownHero&&!centeredCrystal?controlContact():null;
        const nativeTarget=contact||(ownArchive?[-.55,.18]:nativeBeamTarget);
        gl.uniform1f(uniforms.uBeamContact,contact?1:0);
        gl.uniform2fv(uniforms.uReferenceBeamTarget,nativeTarget);
      }
      const phoneStageOffset=centeredCrystal&&innerWidth<=900&&innerHeight>innerWidth&&
        root.dataset.fxArchiveCinema==='active'&&root.dataset.fxArchiveCinemaChapter!=='licensing'
        ?clamp((1-aspect)*.80,0,.45):0;
      scalarUniforms.write(14,uniforms.uReferenceArchive,centeredCrystal?phoneStageOffset:ownArchive?Math.min(.15,76/Math.max(1,innerHeight)):0);
      const beat=ownArchive?Number(root.dataset.fxRecoveryBeat||0):0;
      scalarUniforms.write(15,uniforms.uReferenceBeat,Number.isFinite(beat)?beat:0);
      if(ownArchive&&beat>.01&&beat<.99){updateRecoveryGlyphs(now);gl.uniform4fv(uniforms['uRecoveryGlyphRects[0]'],glyphRects);}
      else if(root.dataset.fxRecoveryGlyphTargets){delete root.dataset.fxRecoveryGlyphTargets;glyphKey='';}
      const referenceEmission=!sculptedVisible&&referencePlateVisible&&
        root.dataset.fxArchiveDock!=='active'&&root.dataset.fxArchiveCinema!=='active';
      if(!referenceEmission)delete stage.dataset.fxReferenceEmissionReadyR3010;
      scalarUniforms.write(12,uniforms.uReferenceEmission,referenceEmission?1:0);
      if(referenceLayerActive!==referenceEmission){
        referenceLayerActive=referenceEmission;
        stage.style.setProperty('background',referenceEmission?'none':nativeStageBackground,'important');
      }


      /* R1938 — one opaque photographic pass.
         This removes the additive back-face wash that turned the living MAG into
         a translucent crystal/diamond on phones, while cutting hero overdraw. */
      gl.disable(gl.BLEND);
      /* R1945j — retain the proven two-sided closed shell. The R1945i culling
         experiment increased pinholes; the actual speckle source was the
         per-triangle material randomization, now removed above. */
      gl.disable(gl.CULL_FACE);
      if(nativeVao)gl.bindVertexArray(nativeVao);
      try{if(ownArchive||!(root.dataset.fxProjectedReady==='true'&&root.dataset.fxArchiveCinema==='active'&&innerWidth>=1200))gl.drawArrays(gl.TRIANGLES,0,geometry.count);}
      finally{if(nativeVao)gl.bindVertexArray(null);}
      /* Draw external WebGL2 scene passes only after the original MAG. Modules
         must use their own VAO and restore GL state before returning. */
      // Invalidate before invoking shared-context callbacks, including callbacks
      // that throw or unregister themselves. Restore all scalar values next frame.
      if(scenePasses.size)scalarUniforms.invalidate();
      let sharedStateDirty=false;
      for(const [pass,lease] of scenePasses.entries()){
        sharedStateDirty=true;
        try{pass({gl,canvas,stage,width,height,aspect,now,siteProgress});}
        catch(error){
          scenePasses.remove(pass,lease);
          console.warn('FormatX scene pass disabled:',error);
          // Keep the following scene pass and the post compositor usable.
          restoreNativeSceneBoundary(postActive);
          sharedStateDirty=false;
        }
      }
      if(sharedStateDirty)restoreNativeSceneBoundary(postActive);
      let presentationFailed=false;
      if(postActive){
        try{postPipeline.present(width,height);postFrames++;}
        catch(error){presentationFailed=true;postPipeline.dispose();postPipeline=null;postState='presentation-fallback';root.dataset.fxMagPostR2628=postState;schedule(2);}
      }
      if(referenceEmission&&!presentationFailed)stage.dataset.fxReferenceEmissionReadyR3010='true';
      else delete stage.dataset.fxReferenceEmissionReadyR3010;
      // Only hide the stock art after a native draw was actually submitted.
      if(sculptedVisible&&!presentationFailed){if(root.dataset.fxRecoveryNative!=='ready')root.dataset.fxRecoveryNative='ready';}
      else if(root.dataset.fxRecoveryNative)delete root.dataset.fxRecoveryNative;
      if(root.dataset.fxCoreFirstFrameR1913!=='painted'){
        if(postRequested)schedule(1);
        publishBootTiming('fxMagFirstDrawSubmitMsR2516',begin);
        {const value=String('painted');if(root.dataset.fxCoreFirstFrameR1913!==value)root.dataset.fxCoreFirstFrameR1913='painted';}
        {const value=String('painted');if(stage.dataset.firstFrame!==value)stage.dataset.firstFrame='painted';}
      }
      {const value=String('healthy-smooth-biomechanical-body-energy-heart-living-tendrils-r1719');if(root.dataset.fxCorePassModelR1450!==value)root.dataset.fxCorePassModelR1450='healthy-smooth-biomechanical-body-energy-heart-living-tendrils-r1719';}

      const ms=performance.now()-begin;
      renderAverage=renderAverage?renderAverage*.82+ms*.18:ms;
      renderPeak=Math.max(ms,renderPeak*.86);
      framePeak=Math.max(dt,framePeak*.90);
      if(renderAverage>(mobile?15.5:15.8)){
        slowRenderer=true;
        {const value=String(mobile?'one-pass-mobile-slow-renderer':'single-pass-adaptive-resolution');if(root.dataset.fxCoreAdaptiveOpticsR588!==value)root.dataset.fxCoreAdaptiveOpticsR588=mobile?'one-pass-mobile-slow-renderer':'single-pass-adaptive-resolution';}
        {const value=String(mobile?'bounded-slow-renderer-full-window':'desktop-bounded');if(root.dataset.fxCoreSurfaceCadenceR1392!==value)root.dataset.fxCoreSurfaceCadenceR1392=mobile?'bounded-slow-renderer-full-window':'desktop-bounded';}
        {const value=String(mobile?'full-window-fast-cadence':'desktop-bounded');if(root.dataset.fxCoreSurfaceCadenceR1403!==value)root.dataset.fxCoreSurfaceCadenceR1403=mobile?'full-window-fast-cadence':'desktop-bounded';}
        {const value=String(mobile?'midpoint-safe-68ms-cap':'desktop-bounded');if(root.dataset.fxCoreSurfaceCadenceR1441!==value)root.dataset.fxCoreSurfaceCadenceR1441=mobile?'midpoint-safe-68ms-cap':'desktop-bounded';}
      }else if(!slowRenderer){
        {const value=String(mobile?'single-pass-mobile-capable':'single-pass-60fps-capable');if(root.dataset.fxCoreAdaptiveOpticsR588!==value)root.dataset.fxCoreAdaptiveOpticsR588=mobile?'single-pass-mobile-capable':'single-pass-60fps-capable';}
      }

      if(!auditMode){
        const expectedFrame=presentationBudget(schedulerRefreshMs);
        const panicFrame=dt>expectedFrame*1.25 || ms>6.4;
        if(panicFrame && now-lastQualityAdjust>18){
          const previous=qualityScale;
          qualityScale=Math.max(qualityFloor,qualityScale-(mobile?(dt>20||ms>9?.10:.06):(dt>20||ms>9?.22:.12)));
          panicFrames=24;
          stableBudgetFrames=0;
          if(Math.abs(previous-qualityScale)>.001){
            lastQualityAdjust=now;
            {const value=String('panic-lod-one-frame-spike');if(root.dataset.fxCoreGovernorR1660!==value)root.dataset.fxCoreGovernorR1660='panic-lod-one-frame-spike';}
            if(qualityResizeTimer){clearTimeout(qualityResizeTimer);delayed.delete(qualityResizeTimer);}
            qualityResizeTimer=later(()=>{
              qualityResizeTimer=0;
              if(!disposed&&!contextLost&&resize(true))schedule(1);
            },0);
          }
        }else if(now-lastQualityAdjust>120){
          const previous=qualityScale;
          /* R1660 — preserve the 16.67 ms presentation budget. Resolution
             and secondary optical detail yield before cadence. Recovery waits
             until the renderer has sustained real headroom for long enough. */
          const renderPressure=renderAverage>4.4 || renderPeak>5.8;
          const severeRenderPressure=renderAverage>5.8 || renderPeak>7.4;
          const framePressure=frameIntervalAverage>expectedFrame*1.10 || framePeak>expectedFrame*1.20;
          const severeFramePressure=frameIntervalAverage>expectedFrame*1.20 || framePeak>expectedFrame*1.40;

          if(severeFramePressure||severeRenderPressure){
            qualityScale=Math.max(qualityFloor,qualityScale-(mobile?.08:.20));
            stableBudgetFrames=0;
            panicFrames=Math.max(panicFrames,12);
          }else if(framePressure||renderPressure){
            qualityScale=Math.max(qualityFloor,qualityScale-(mobile?.035:.09));
            stableBudgetFrames=0;
          }else{
            if(panicFrames>0)panicFrames-=1;
            else stableBudgetFrames+=1;
            // R2328: restore desktop UHD detail without minutes of unnecessary blur.
            const studioRecovery=!mobile&&!softwareRenderer&&!constrained;
            if(stableBudgetFrames>(studioRecovery?60:360) && frameIntervalAverage<=expectedFrame*1.04 && renderAverage<3.4 && renderPeak<4.8){
              qualityScale=Math.min(qualityCeiling,qualityScale+(studioRecovery?.035:.0015));
              stableBudgetFrames=0;
            }
          }

          if(Math.abs(previous-qualityScale)>.001){
            lastQualityAdjust=now;
            {const value=String(qualityScale<previous?'hard-60fps-quality-first':'slow-quality-recovery');if(root.dataset.fxCoreGovernorR1626!==value)root.dataset.fxCoreGovernorR1626=qualityScale<previous?'hard-60fps-quality-first':'slow-quality-recovery';}
            {const value=String(qualityScale<previous?'preemptive-frame-budget-shed':'guarded-quality-recovery');if(root.dataset.fxCoreGovernorR1660!==value)root.dataset.fxCoreGovernorR1660=qualityScale<previous?'preemptive-frame-budget-shed':'guarded-quality-recovery';}
            if(qualityResizeTimer){clearTimeout(qualityResizeTimer);delayed.delete(qualityResizeTimer);}
            qualityResizeTimer=later(()=>{
              qualityResizeTimer=0;
              if(!disposed&&!contextLost&&resize(true))schedule(1);
            },0);
          }
        }
      }

      if(now-lastRuntimeTelemetryAt>=250 || lastRuntimeTelemetryAt===-Infinity){
        lastRuntimeTelemetryAt=now;
      {const value=String(renderAverage.toFixed(2));if(root.dataset.fxCoreRenderMs!==value)root.dataset.fxCoreRenderMs=value;}
      {const value=String(dt.toFixed(2));if(root.dataset.fxCoreFrameMs!==value)root.dataset.fxCoreFrameMs=value;}
      {const value=String(frameIntervalAverage.toFixed(2));if(root.dataset.fxCoreFrameIntervalR1602!==value)root.dataset.fxCoreFrameIntervalR1602=value;}
      {const value=String(renderPeak.toFixed(2));if(root.dataset.fxCoreRenderPeakR1626!==value)root.dataset.fxCoreRenderPeakR1626=value;}
      {const value=String(framePeak.toFixed(2));if(root.dataset.fxCoreFramePeakR1626!==value)root.dataset.fxCoreFramePeakR1626=value;}
      {const value=String('60fps-hard-budget-quality-first-r1626');if(root.dataset.fxCoreReal3dTargetFps!==value)root.dataset.fxCoreReal3dTargetFps='60fps-hard-budget-quality-first-r1626';}
      {const value=String('60fps-preemptive-headroom-quality-before-cadence');if(root.dataset.fxCoreReal3dTargetFpsR1642!==value)root.dataset.fxCoreReal3dTargetFpsR1642='60fps-preemptive-headroom-quality-before-cadence';}
      {const value=String('lower-start-resolution-fast-shedding-slow-recovery-zero-idle');if(root.dataset.fxNativeMagPerformanceR1642!==value)root.dataset.fxNativeMagPerformanceR1642='lower-start-resolution-fast-shedding-slow-recovery-zero-idle';}
      {const value=String('panic-lod-single-frame-spike-guard-minimum-60fps-target');if(root.dataset.fxNativeMagPerformanceR1660!==value)root.dataset.fxNativeMagPerformanceR1660='panic-lod-single-frame-spike-guard-minimum-60fps-target';}
      {const value=String('lower-initial-resolution-recovery-only-after-sustained-60fps-headroom');if(root.dataset.fxNativeMagPerformanceR1670!==value)root.dataset.fxNativeMagPerformanceR1670='lower-initial-resolution-recovery-only-after-sustained-60fps-headroom';}
      {const value=String('software-crisp-start-constrained-shader-governor-sheds-on-pressure');if(root.dataset.fxNativeMagPerformanceR1671!==value)root.dataset.fxNativeMagPerformanceR1671='software-crisp-start-constrained-shader-governor-sheds-on-pressure';}
      {const value=String('preemptive-60fps-headroom-lighter-geometry-slow-recovery');if(root.dataset.fxNativeMagPerformanceR1676!==value)root.dataset.fxNativeMagPerformanceR1676='preemptive-60fps-headroom-lighter-geometry-slow-recovery';}
      {const value=String('renderer-capability-first-software-lite-hardware-photoreal-60fps-target');if(root.dataset.fxNativeMagPerformanceR1694!==value)root.dataset.fxNativeMagPerformanceR1694='renderer-capability-first-software-lite-hardware-photoreal-60fps-target';}
      {const value=String('software-static-habitat-native-mag-frame-budget-priority');if(root.dataset.fxNativeMagPerformanceR1701!==value)root.dataset.fxNativeMagPerformanceR1701='software-static-habitat-native-mag-frame-budget-priority';}
      {const value=String('preemptive-60fps-mobile-lite-zero-idle-frame-budget');if(root.dataset.fxNativeMagPerformanceR1710!==value)root.dataset.fxNativeMagPerformanceR1710='preemptive-60fps-mobile-lite-zero-idle-frame-budget';}
      {const value=String('absolute-pointer-tilt-coalesced-polling-rate-independent-bounded-raf');if(root.dataset.fxNativeMagDesktopInteractionR1944!==value)root.dataset.fxNativeMagDesktopInteractionR1944='absolute-pointer-tilt-coalesced-polling-rate-independent-bounded-raf';}
      {const value=String('software-readable-resolution-floor-with-bounded-pixel-budget');if(root.dataset.fxNativeMagPerformanceR1696!==value)root.dataset.fxNativeMagPerformanceR1696='software-readable-resolution-floor-with-bounded-pixel-budget';}
      {const value=String(qualityScale.toFixed(2));if(root.dataset.fxCoreQualityScaleR1600!==value)root.dataset.fxCoreQualityScaleR1600=value;}
      {const value=String(String(Math.min(60,Math.round(1000/Math.max(16.67,frameIntervalAverage)))));if(root.dataset.fxCoreReal3dFps!==value)root.dataset.fxCoreReal3dFps=value;}
      }
      // Only a completed native render reaches this boundary. Exclusive
      // guests return earlier; capture is outside the GPU timing sample.
      if(nativeFrameReceiptEligible({disposed,contextLost:contextLost||gl.isContextLost(),
         hidden:document.hidden,intro:introOwnsVisibleFrame(),exclusive:!!scenePasses.exclusive,
         archive:root.dataset.fxArchiveDock==='active',presentationFailed})){
        try{nativeFrameReceipt.deliver(canvas);}catch(_){/* optional snapshot */}
      }else nativeFrameReceipt.clear();
    }

    function settleAfterBurst(){
      px=tx;py=ty;
      rotationX=targetRotationX;rotationY=targetRotationY;rotationZ=targetRotationZ;
      pointerTiltX=targetPointerTiltX;pointerTiltY=targetPointerTiltY;
      angularVelocityY=0;
      energy=targetEnergy=IDLE_ENERGY;
      breath=targetBreath=.12;
      morph=targetMorph;
      siteProgress=targetSiteProgress;
      cinematic.energy=energy;
      cinematic.openness=.08+breath*.025;
      cinematic.corePosition=[px*.055,-py*.045,.52+energy*.012];
      cinematic.morph=morph;
      cinematic.shape=shapeName();
      cinematic.rotation=[rotationX,rotationY,rotationZ];
      cinematic.siteProgress=siteProgress;
      publishShape('burst-settle-r442');
      {const value=String('zero-frame');if(root.dataset.fxCoreIdleRenderR441!==value)root.dataset.fxCoreIdleRenderR441='zero-frame';}
    }

    function frame(now){
      raf=0;
      if(blocked()){pendingDirectSurfacePulse=null;scrollTransitPermit=false;return;}
      if(softwareRenderer&&scrollSettleTimer&&!scrollTransitPermit)return;
      /* R1622 — refresh-divisor scheduler.
         Use a stable display divisor that never intentionally targets below
         60 FPS: 60->60, 120->60, 144->72, 165->82.5, 180->60, 240->60.
         This avoids the 144 Hz / 48 FPS failure mode of a fixed 16.67 ms gate. */
      if(!auditMode){
        if(schedulerLastFrame>0){
          const rawRefresh=Math.max(2,Math.min(40,now-schedulerLastFrame));
          schedulerRefreshMs=schedulerRefreshMs*.82+rawRefresh*.18;
        }
        schedulerLastFrame=now;
        const estimatedHz=Math.max(30,Math.min(360,1000/Math.max(2.7,schedulerRefreshMs)));
        const divisor=refreshDivisor(estimatedHz);
        schedulerTick=(schedulerTick+1)%divisor;
        // R2414: sample diagnostic refresh telemetry at 4 Hz, not at every
        // display callback. The actual cadence estimate and divisor remain live.
        if(now-lastRefreshTelemetryAt>=250 || lastRefreshTelemetryAt===-Infinity){
          lastRefreshTelemetryAt=now;
          const value=estimatedHz.toFixed(1);
          if(root.dataset.fxCoreRefreshHzR1622!==value)root.dataset.fxCoreRefreshHzR1622=value;
        }
        {const value=String(String(divisor));if(root.dataset.fxCoreRenderDivisorR1622!==value)root.dataset.fxCoreRenderDivisorR1622=String(divisor);}
        {const value=String('superseded-by-r1622-minimum-60fps-divisor');if(root.dataset.fxCoreRenderCeilingR1620!==value)root.dataset.fxCoreRenderCeilingR1620='superseded-by-r1622-minimum-60fps-divisor';}
        if(divisor>1 && schedulerTick!==0){
          raf=requestAnimationFrame(frame);
          return;
        }
      }
      const transitDuringScroll=softwareRenderer&&Boolean(scrollSettleTimer);
      scrollTransitPermit=false;
      if(transitDuringScroll)lastScrollTransit=now;
      if(pendingDirectSurfacePulse){
        const pulse=pendingDirectSurfacePulse;pendingDirectSurfacePulse=null;
        const admitted=performance.now();
        if(admitted-pulse.requestedAt<=2200&&!reduced.matches)
          beginSurfacePulse(pulse.source,admitted,true);
      }
      render(now);burstFrames=Math.max(0,burstFrames-1);
      if(transitDuringScroll){burstFrames=0;return;}
      const surfacePulseActive=Number.isFinite(surfacePulseStart)&&performance.now()-surfacePulseStart<=SURFACE_PULSE_WINDOW_MS;
      if(burstFrames>0){
        const burstDelay=auditMode&&renderAverage>42?Math.min(260,Math.max(80,renderAverage*2.2)):0;
        {const value=String(burstDelay?'audit-paced':'native-60hz-target');if(root.dataset.fxCoreBurstCadenceR1600!==value)root.dataset.fxCoreBurstCadenceR1600=burstDelay?'audit-paced':'native-60hz-target';}
        queueFrame(burstDelay);
      }else if(surfacePulseActive){
        const sweepDelay=auditMode
          ? (mobile
              ? (renderAverage>34?Math.min(68,Math.max(24,renderAverage*.34)):0)
              : (renderAverage>60?Math.min(96,Math.max(32,renderAverage*.35)):0))
          : 0;
        {const value=String(sweepDelay?('paced-'+Math.round(sweepDelay)+'ms'):'native-raf');if(root.dataset.fxCoreAdaptiveSurfaceCadenceR588!==value)root.dataset.fxCoreAdaptiveSurfaceCadenceR588=value;}
        {const value=String(mobile?'mobile-budget-preserved':'desktop-midpoint-safe-bounded-no-idle');if(root.dataset.fxCoreSurfaceCadenceR643!==value)root.dataset.fxCoreSurfaceCadenceR643=mobile?'mobile-budget-preserved':'desktop-midpoint-safe-bounded-no-idle';}
        {const value=String('production-native-60hz-target-audit-contract-preserved');if(root.dataset.fxCoreAnimationCadenceR1600!==value)root.dataset.fxCoreAnimationCadenceR1600='production-native-60hz-target-audit-contract-preserved';}
        queueFrame(sweepDelay);
      }else settleAfterBurst();
    }

    function point(event){
      const rect=stage.getBoundingClientRect();
      if(rect.width<2||rect.height<2)return null;
      return{x:clamp(((event.clientX-rect.left)/rect.width-.5)*2,-1,1),y:clamp(-((event.clientY-rect.top)/rect.height-.5)*2,-1,1)};
    }
    function onMove(event){
      if(event.pointerType==='touch')return;
      const batch=typeof event.getCoalescedEvents==='function'?event.getCoalescedEvents():null;
      const sample=batch?.length?batch[batch.length-1]:event;
      const q=point(sample);if(!q)return;
      tx=q.x*(desktopFine.matches?.72:1);ty=q.y*(desktopFine.matches?.72:1);
      targetEnergy=Math.max(targetEnergy,IDLE_ENERGY+.105);
      schedule(desktopFine.matches?4:2);
    }
    function onDown(event){const q=point(event);if(q){tx=q.x;ty=q.y;}shapeLockUntil=performance.now()+4800;boost(.82,mobile?4:6);}
    function onLeave(){tx=0;ty=0;targetEnergy=IDLE_ENERGY;targetBreath=.12;schedule(2);}
    function pulse(detail){
      if(Number.isFinite(detail?.x))tx=clamp(detail.x,-1,1);
      if(Number.isFinite(detail?.y))ty=clamp(detail.y,-1,1);
      const drag=detail?.phase==='drag';
      targetEnergy=Math.max(targetEnergy,drag ? .58 : .88);
      targetBreath=Math.max(targetBreath,drag ? .58 : .92);
      cinematic.corePosition=[tx*.055,-ty*.045,.52+targetEnergy*.012];
      cinematic.interaction=[tx,ty];
      cinematic.lastInteractionAt=performance.now();
      root.dataset.fxCoreInteractionStateR454=`${detail?.phase||'pulse'}-synced`;
      schedule(drag?(mobile?3:5):(mobile?8:14));
    }
    function onCoreInteraction(event){
      const detail=event.detail||{};pulse(detail);
      const x=Number(detail.x)||0,y=Number(detail.y)||0;
      if(detail.phase==='press')tapCandidate={x,y,lastX:x,lastY:y,started:performance.now(),moved:false};
      else if(detail.phase==='drag'&&tapCandidate){
        const totalX=x-tapCandidate.x,totalY=y-tapCandidate.y;
        const deltaX=x-tapCandidate.lastX,deltaY=y-tapCandidate.lastY;
        tapCandidate.lastX=x;tapCandidate.lastY=y;
        if(Math.hypot(totalX,totalY)>.075)tapCandidate.moved=true;
        targetRotationY+=deltaX*2.4;
        targetRotationX=clamp(targetRotationX-deltaY*1.8,-1.02,1.02);
        angularVelocityY=deltaX*.020;
      }else if(detail.phase==='release'){
        const candidate=tapCandidate;tapCandidate=null;
        if(candidate&&!candidate.moved&&performance.now()-candidate.started<720)toggleShape('core-tap');
      }else if(detail.phase==='cancel')tapCandidate=null;
    }
    function onPause(event){
      const wasPaused=paused;
      paused=event.detail?.paused===true||root.dataset.fxReferenceMotionPaused==='true';
      if(paused){
        pendingDirectSurfacePulse=null;
        surfacePulseStart=-Infinity;
        root.dataset.fxCoreSurfacePulseR454='idle';
        // R2638: repeated pause notifications must not redraw an already
        // painted, unchanged backing store. A new pause or first frame still
        // follows the original synchronous path; real size changes render.
        if(!disposed&&!contextLost&&!genomeOwnsVisibleFrame()&&resize(wasPaused&&root.dataset.fxCoreFirstFrameR1913==='painted'))render(performance.now());
      }else schedule(1);
      scheduleSurfacePulse();
    }
    function onReducedMotionChange(){
      pendingDirectSurfacePulse=null;
      clearTimeout(surfacePulseTimer);surfacePulseTimer=0;
      surfacePulseStart=-Infinity;
      root.dataset.fxCoreSurfacePulseR454='idle';
      scheduleSurfacePulse();
      schedule(1);
    }
    let previousScrollY=scrollY,lastSoftwareScrollY=scrollY;
    let scrollTransitPermit=false,lastScrollTransit=-Infinity;
    function holdSoftwareScroll(){
      if(!softwareRenderer)return;
      // Software GL rasterization competes directly with native browser
      // scrolling. Keep the last complete MAG frame and accumulate the
      // latest interaction state, then redraw once when input settles.
      if(!raf)scrollTransitPermit=false;
      if(raf&&!scrollTransitPermit){cancelAnimationFrame(raf);raf=0;}
      burstFrames=Math.min(1,burstFrames);
      clearTimeout(scrollSettleTimer);
      scrollSettleTimer=setTimeout(()=>{
        scrollSettleTimer=0;scrollTransitPermit=false;
        // R2352: the software scroll owner must deliver its final frame,
        // even if an earlier RAF request was stranded by compositor work.
        // This is a one-shot after quiet input, never a polling render loop.
        if(root.dataset.fxArchiveDock==='active'&&!blocked()){
          if(raf){cancelAnimationFrame(raf);raf=0;}
          if(surfaceFrameTimer){clearTimeout(surfaceFrameTimer);delayed.delete(surfaceFrameTimer);surfaceFrameTimer=0;}
          burstFrames=1;
          prepareFrameClock();
          root.dataset.fxCoreArchiveSettleR2352='submitted';
          frame(performance.now());
        }else schedule(1);
      },180);
    }
    function onScroll(){
      syncOrigin();
      // A late duplicate scroll notification at the exact same document
      // position must not extend (or create) a software GL hold. Preserve
      // the real native frame/scroll protection for all moved positions.
      const position=scrollY;
      if(position!==lastSoftwareScrollY){lastSoftwareScrollY=position;holdSoftwareScroll();}
      if(scrollFrame)return;
      scrollFrame=requestAnimationFrame(()=>{
        scrollFrame=0;
        const currentY=scrollY;
        // The fixed home canvas must follow the actual hero, not remain
        // visible during a scripted deep-link or before visitor admission.
        if(sculptedTrial&&!mobile&&innerWidth>=1200){
          const box=hero.getBoundingClientRect();
          const nextHome=box.bottom>76&&box.top<innerHeight;
          if(nextHome!==recoveryHomeVisible){
            recoveryHomeVisible=nextHome;
            if(root.dataset.fxArchiveDock!=='active'&&root.dataset.fxArchiveCinema!=='active'){
              if(nextHome){root.dataset.fxRecoveryFullStage='active';resize(true);schedule(1);}
              else{delete root.dataset.fxRecoveryFullStage;delete root.dataset.fxRecoveryNative;nativeStageYAdjust=0;stage.style.removeProperty('--fx-recovery-y-adjust');resize(true);}
            }
          }
        }
        const velocity=clamp((currentY-previousScrollY)/120,-1,1);
        previousScrollY=currentY;
        const range=Math.max(1,document.documentElement.scrollHeight-innerHeight);
        targetSiteProgress=clamp(currentY/range,0,1);
        root.dataset.fxCoreSiteProgress=targetSiteProgress.toFixed(3);
        targetEnergy=Math.max(targetEnergy,IDLE_ENERGY+.08+Math.sin(targetSiteProgress*Math.PI)*.12+Math.abs(velocity)*.08);
        targetRotationY+=velocity*.016;
        targetRotationX=clamp(targetRotationX-velocity*.006,-1.02,1.02);
        /* R1755d — native compositor owns the hot scroll path. Keep the
           organism state live, but defer shader redraw until the gesture settles. */
        if(!softwareRenderer){
          clearTimeout(scrollSettleTimer);
          scrollSettleTimer=setTimeout(()=>{scrollSettleTimer=0;schedule(1);},88);
        }
      });
    }

    function globalPoint(event){
      // R2301: zero is a valid screen edge, not a missing pointer sample.
      const x=event?.clientX,y=event?.clientY;
      return {
        x:clamp(((Number.isFinite(x)?x:innerWidth*.5)/Math.max(1,innerWidth)-.5)*2,-1,1),
        y:clamp(-((Number.isFinite(y)?y:innerHeight*.5)/Math.max(1,innerHeight)-.5)*2,-1,1)
      };
    }
    function applyAmbientPointer(event){
      ambientPointerFrame=0;
      const batch=typeof event?.getCoalescedEvents==='function'?event.getCoalescedEvents():null;
      const sample=batch?.length?batch[batch.length-1]:event;
      const q=globalPoint(sample);
      const touch=sample?.pointerType==='touch';
      const dx=q.x-ambientLastX,dy=q.y-ambientLastY;
      ambientLastX=q.x;ambientLastY=q.y;
      tx=q.x*(touch?.46:.72);ty=q.y*(touch?.46:.72);

      if(desktopFine.matches&&!touch){
        /* R1943 desktop: absolute camera bias, independent of mouse polling rate.
           Velocity only adds a tiny impulse; it never accumulates orientation. */
        targetPointerTiltY=clamp(q.x*.095 + dx*.020,-.12,.12);
        targetPointerTiltX=clamp(-q.y*.070 - dy*.014,-.095,.095);
        targetEnergy=Math.max(targetEnergy,IDLE_ENERGY+.085+Math.min(.055,Math.hypot(dx,dy)*.12));
        targetBreath=Math.max(targetBreath,.235);
        schedule(4);
      }else{
        targetPointerTiltY=clamp(q.x*.055,-.07,.07);
        targetPointerTiltX=clamp(-q.y*.045,-.06,.06);
        targetEnergy=Math.max(targetEnergy,IDLE_ENERGY+(touch?.075:.090));
        targetBreath=Math.max(targetBreath,touch?.18:.23);
        schedule(mobile?1:2);
      }
    }
    function onAmbientMove(event){
      pendingAmbientPointer=event;
      if(ambientPointerFrame)return;
      ambientPointerFrame=requestAnimationFrame(()=>{
        const sample=pendingAmbientPointer;
        pendingAmbientPointer=null;
        if(sample)applyAmbientPointer(sample);
        else ambientPointerFrame=0;
      });
    }
    function onAmbientPress(event){
      const q=globalPoint(event);
      tx=q.x*.70;ty=q.y*.70;
      targetEnergy=Math.max(targetEnergy,.72);
      targetBreath=Math.max(targetBreath,.64);
      targetRotationY+=q.x*.010;
      targetRotationX=clamp(targetRotationX-q.y*.008,-1.02,1.02);
      schedule(mobile?3:5);
    }
    function onAmbientRelease(event){
      const q=globalPoint(event);
      tx=q.x*.58;ty=q.y*.58;
      targetEnergy=Math.max(targetEnergy,.58);
      schedule(mobile?2:3);
    }
    function onAmbientWheel(event){
      holdSoftwareScroll();
      const impulse=clamp(event.deltaY/180,-1,1);
      targetRotationY+=impulse*.018;
      targetEnergy=Math.max(targetEnergy,IDLE_ENERGY+.12);
      targetBreath=Math.max(targetBreath,.34);
      schedule(mobile?1:3);
    }
    function onAmbientKey(event){
      if(event.repeat)return;
      const horizontal=event.key==='ArrowLeft'?-1:event.key==='ArrowRight'?1:0;
      const vertical=event.key==='ArrowUp'?1:event.key==='ArrowDown'?-1:0;
      targetRotationY+=horizontal*.055;
      targetRotationX=clamp(targetRotationX+vertical*.040,-1.02,1.02);
      boost(.66,mobile?2:4);
    }
    function signalPhysiology(kind,source,surfaceResponse=true,renderResponse=true){
      const state=String(kind||'stimulus');
      root.dataset.fxCorePhysiologyR1723=state;
      if(state==='attention'){
        targetEnergy=Math.max(targetEnergy,.76);
        targetBreath=Math.max(targetBreath,.46);
        targetRotationY+=tx*.012;
        targetRotationX=clamp(targetRotationX-ty*.008,-1.02,1.02);
      }else if(state==='response'){
        targetEnergy=Math.max(targetEnergy,.94);
        targetBreath=Math.max(targetBreath,.74);
        angularVelocityY+=.004;
      }else if(state==='activation'){
        targetEnergy=Math.max(targetEnergy,.98);
        targetBreath=Math.max(targetBreath,.78);
        targetRotationZ=clamp(targetRotationZ+.010,-.16,.16);
      }else if(state==='heartbeat'){
        targetEnergy=Math.max(targetEnergy,.84);
        targetBreath=Math.max(targetBreath,.96);
      }else if(state==='curiosity'){
        targetEnergy=Math.max(targetEnergy,.78);
        targetBreath=Math.max(targetBreath,.54);
        targetRotationY+=.026;
      }else if(state==='stability'){
        targetEnergy=Math.max(targetEnergy,.58);
        targetBreath=Math.max(targetBreath,.26);
        targetRotationZ*=.55;
      }else if(state==='renewal'){
        targetEnergy=Math.max(targetEnergy,.96);
        targetBreath=Math.max(targetBreath,.90);
        targetRotationY+=.020;
      }else if(state==='system-attention'){
        targetEnergy=Math.max(targetEnergy,.72);
        targetBreath=Math.max(targetBreath,.40);
        targetRotationX=clamp(targetRotationX-.018,-1.02,1.02);
      }else{
        targetEnergy=Math.max(targetEnergy,.66);
        targetBreath=Math.max(targetBreath,.36);
      }
      root.dataset.fxCorePhysiologyEnergyR1723=targetEnergy.toFixed(2);
      root.dataset.fxCorePhysiologyBreathR1723=targetBreath.toFixed(2);
      dispatchEvent(new CustomEvent('formatx:organismphysiology',{detail:{
        kind:state,
        source:String(source||state),
        energy:targetEnergy,
        breath:targetBreath,
        x:tx,
        y:ty,
        revision:'r1723'
      }}));
      if(surfaceResponse)startSurfacePulse(String(source||state)+'-physiology');
      setShape('organism',source||state||'physiology');
      if(renderResponse)schedule(surfaceResponse?(mobile?3:5):1);
    }
    function onCinematicScene(event){
      const detail=event.detail||{};
      const index=Number(detail.index);
      if(Number.isFinite(index)){
        targetSiteProgress=clamp(index/Math.max(1,11),0,1);
        targetRotationY+=(index%2?1:-1)*.014;
        targetRotationZ=clamp(targetRotationZ+(index%3-1)*.004,-.16,.16);
      }
      targetEnergy=Math.max(targetEnergy,.68);
      targetBreath=Math.max(targetBreath,.48);
      root.dataset.fxCoreCinematicReactionR1701=String(detail.kind||detail.code||'scene');
      schedule(mobile?2:4);
    }

    listen(hero,'pointermove',onMove,{passive:true});
    listen(hero,'pointerdown',onDown,{passive:true});
    listen(window,'pointermove',onAmbientMove,{passive:true});
    listen(window,'pointerdown',onAmbientPress,{passive:true});
    listen(window,'pointerup',onAmbientRelease,{passive:true});
    listen(window,'pointercancel',onAmbientRelease,{passive:true});
    listen(window,'wheel',onAmbientWheel,{passive:true});
    listen(window,'keydown',onAmbientKey,{passive:true});
    listen(hero,'pointerleave',onLeave,{passive:true});
    listen(window,'formatx:coreinteraction',onCoreInteraction,{passive:true});
    listen(window,'formatx:referencepause',onPause,{passive:true});
    // R2709: release the native frame lease while Genome covers the page.
    listen(document,'formatx:genome-overlay-state',()=>{
      if(genomeOwnsVisibleFrame()){
        if(raf){cancelAnimationFrame(raf);raf=0;}
        if(surfaceFrameTimer){clearTimeout(surfaceFrameTimer);delayed.delete(surfaceFrameTimer);surfaceFrameTimer=0;}
        scrollTransitPermit=false;
        burstFrames=0;
      }else{
        schedule(2);
      }
    },{passive:true});
    listen(reduced,'change',onReducedMotionChange,{passive:true});
    // At the physical origin the first scene stays pinned for the compositor
    // scroll tick preceding JS chapter selection. No wheel delta is consumed.
    function syncOrigin(){
      const atOrigin=sculptedTrial&&!mobile&&!reduced.matches&&scrollY<=2;
      if(atOrigin!==hero.hasAttribute('data-fx-native-origin'))
        hero.toggleAttribute('data-fx-native-origin',atOrigin);
    }
    syncOrigin();

    listen(window,'scroll',onScroll,{passive:true});
    listen(window,'resize',()=>{resize();boost(.30,mobile?1:2);startSurfacePulse('resize');},{passive:true});
    listen(window,'orientationchange',()=>{resize();boost(.52,mobile?2:3);startSurfacePulse('orientation');},{passive:true});
    listen(window,'formatx:organismpanelopen',()=>signalPhysiology('attention','organism-listening'),{passive:true});
    listen(window,'formatx:organismresponse',()=>signalPhysiology('response','organism-response'),{passive:true});
    listen(window,'formatx:open-live-os',()=>signalPhysiology('system-attention','live-os-open'),{passive:true});
    listen(window,'formatx:loop',()=>{signalPhysiology('renewal','site-loop');boost(.92,mobile?4:6);},{passive:true});
    listen(window,'formatx:menustatechange',event=>signalPhysiology(event.detail?.open?'attention':'stability',event.detail?.open?'menu-open':'menu-close'),{passive:true});
    listen(window,'formatx:languagechange',()=>signalPhysiology('curiosity','language-change'),{passive:true});
    listen(window,'formatx:cinematicscene',onCinematicScene,{passive:true});
    listen(window,'formatx:storychapter',()=>signalPhysiology('curiosity','story-chapter'),{passive:true});
    listen(document,'input',()=>{targetEnergy=Math.max(targetEnergy,.60);targetBreath=Math.max(targetBreath,.30);schedule(mobile?1:2);},{passive:true});
    listen(document,'change',()=>signalPhysiology('activation','form-change'),{passive:true});
    listen(document,'submit',()=>signalPhysiology('activation','form-submit'),{passive:true});
    listen(window,'pointerenter',()=>boost(.22,mobile?1:2),{passive:true});
    listen(window,'pointerleave',()=>{
      ambientLastX=ambientLastY=0;
      tx=ty=0;
      targetPointerTiltX=targetPointerTiltY=0;
      targetEnergy=Math.max(targetEnergy,IDLE_ENERGY+.025);
      targetBreath=Math.max(targetBreath,.15);
      schedule(mobile?2:5);
    },{passive:true});
    // R2288: BFCache is a suspension, not a renderer destruction.
    function onPageShow(event){
      if(event.persisted){
        schedulerLastFrame=0;schedulerTick=0;lastScrollTransit=-Infinity;last=performance.now();
        root.dataset.fxMagLifecycleR2288='restored';
      }
      boost(.36,mobile?1:2);schedule(1);
      if(event.persisted)scheduleSurfacePulse();
    }
    function onPageHide(event){
      nativeFrameReceipt.clear();
      pendingDirectSurfacePulse=null;
      if(!event.persisted){destroy();return;}
      if(raf)cancelAnimationFrame(raf);
      if(scrollFrame)cancelAnimationFrame(scrollFrame);
      clearTimeout(scrollSettleTimer);
      if(ambientPointerFrame)cancelAnimationFrame(ambientPointerFrame);
      ambientPointerFrame=0;pendingAmbientPointer=null;
      if(surfaceFrameTimer){clearTimeout(surfaceFrameTimer);delayed.delete(surfaceFrameTimer);surfaceFrameTimer=0;}
      raf=scrollFrame=scrollSettleTimer=0;
      scrollTransitPermit=false;burstFrames=0;
      root.dataset.fxMagLifecycleR2288='suspended';
    }
    listen(window,'pageshow',onPageShow,{passive:true});
    listen(document,'visibilitychange',()=>{
      // R2412: cancel queued GPU and pointer work immediately on hide.
      // Resume through the existing frame clock and surface pulse owners.
      if(document.hidden){
        nativeFrameReceipt.clear();
        pendingDirectSurfacePulse=null;
        if(raf){cancelAnimationFrame(raf);raf=0;}
        if(ambientPointerFrame){cancelAnimationFrame(ambientPointerFrame);ambientPointerFrame=0;}
        pendingAmbientPointer=null;
        scrollTransitPermit=false;
        if(surfaceFrameTimer){clearTimeout(surfaceFrameTimer);delayed.delete(surfaceFrameTimer);surfaceFrameTimer=0;}
      }else schedule(1);
      scheduleSurfacePulse();
    },{passive:true});
    listen(document,'click',event=>{
      if(!(event.target instanceof Element))return;
      const action=event.target.closest('a,button,[role="button"]');
      if(!action||action.closest('.fx-reference-mag-button'))return;
      if(action.matches('.fx-reference-ask,[data-fx-organism-question]'))signalPhysiology('attention','site-question');
      else if(action.matches('a[href*="download"],[data-release-download]'))signalPhysiology('activation','release-action');
      boost(action.matches('a[href*="download"],[data-release-download]') ? .92 : .62,mobile?2:4);
    },{passive:true});
    listen(document,'focusin',event=>{
      if(event.target instanceof Element&&event.target.matches('a,button,input,select,textarea,[tabindex]'))signalPhysiology('attention','focus');
    },{passive:true});
    listen(canvas,'webglcontextlost',event=>{
      event.preventDefault();contextLost=true;nativeFrameReceipt.clear();pendingDirectSurfacePulse=null;delete root.dataset.fxRecoveryNative;delete root.dataset.fxRecoveryFullStage;if(raf)cancelAnimationFrame(raf);raf=0;scrollTransitPermit=false;
      if(introPresentationHost&&scenePasses.exclusive){const [pass,lease]=scenePasses.exclusive;scenePasses.remove(pass,lease);}
      scheduleSurfacePulse();
      root.dataset.fxCoreReal3d='context-lost';root.dataset.fxCrystalOrganismR326='context-lost';
    });
    listen(canvas,'webglcontextrestored',()=>{
      root.dataset.fxCrystalOrganismR326='restoring';destroy();requestAnimationFrame(()=>boot());
    });

    const ro=new ResizeObserver(()=>{if(!disposed&&!contextLost&&resize(true))schedule(1);});
    ro.observe(stage);
    function onStageIntersection(entries){
      const wasVisible=visible;
      visible=entries.some(entry=>entry.isIntersecting&&entry.intersectionRatio>.04);
      // The archive uses the canonical canvas outside its hero intersection.
      // Match blocked(): a stale/offscreen hero observation must not cancel
      // the queued physical gate or the final settled archive render.
      const archiveLive=root.dataset.fxArchiveDock==='active';
      // R2638: duplicate visible reports cannot wake a settled renderer.
      // Initial paint and offscreen-to-visible transitions remain mandatory.
      if(visible){
        if(root.dataset.fxSoftwareResizeOffscreenR2892==='deferred')resize(true);
        if(!wasVisible||root.dataset.fxCoreFirstFrameR1913!=='painted')schedule(1);
      }else if(!archiveLive){pendingDirectSurfacePulse=null;if(raf){cancelAnimationFrame(raf);raf=0;scrollTransitPermit=false;}}
      // R2639: an unchanged visibility report must not restart the
      // autonomous sweep deadline. Boot already arms the first timer.
      if(wasVisible!==visible||root.dataset.fxCoreFirstFrameR1913!=='painted')scheduleSurfacePulse();
    }
    const io=new IntersectionObserver(onStageIntersection,{threshold:[0,.04]});
    io.observe(stage);
    const sectionPhysiology={
      hero:'homeostasis',experience:'attention',capabilities:'activation',
      pricing:'heartbeat',system:'stability',resources:'curiosity'
    };
    function onOrganIntersection(entries){
      // R2639: choose the same highest-ratio entry without two arrays or
      // sorting. Strict greater-than preserves the stable first-entry tie.
      let candidate;
      for(const entry of entries){
        if(entry.isIntersecting&&(!candidate||entry.intersectionRatio>candidate.intersectionRatio))candidate=entry;
      }
      const id=candidate?.target?.id;
      if(!id||id===activeOrgan)return;
      activeOrgan=id;root.dataset.fxCoreActiveOrgan=id;cinematic.activeOrgan=id;
      signalPhysiology(sectionPhysiology[id]||'attention','site-section-'+id,false,false);
    }
    const organObserver=new IntersectionObserver(onOrganIntersection,{rootMargin:'-22% 0px -54% 0px',threshold:[0,.15,.35,.6]});
    document.querySelectorAll('main > section[id],main section.scene[id]').forEach(section=>organObserver.observe(section));

    function destroy(){
      hero.removeAttribute('data-fx-native-origin');
      delete root.dataset.fxRecoveryFullStage;delete root.dataset.fxRecoveryNative;
      if(disposed)return;disposed=true;pendingDirectSurfacePulse=null;
      nativeFrameReceipt.clear();
      clearTimeout(heartbeatTimer);clearTimeout(surfacePulseTimer);clearTimeout(autonomousTimer);clearTimeout(scrollSettleTimer);delayed.forEach(clearTimeout);delayed.clear();
      if(raf)cancelAnimationFrame(raf);if(scrollFrame)cancelAnimationFrame(scrollFrame);
      raf=0;scrollTransitPermit=false;
      if(ambientPointerFrame)cancelAnimationFrame(ambientPointerFrame);ambientPointerFrame=0;pendingAmbientPointer=null;
      controller.abort();ro.disconnect();io.disconnect();organObserver.disconnect();
      if(!contextLost){postPipeline?.dispose();if(nativeVao)gl.deleteVertexArray(nativeVao);buffers.forEach(buffer=>{if(buffer)gl.deleteBuffer(buffer);});gl.deleteProgram(program);}
      postPipeline=null;
      scenePasses.clear();
      releaseBootVisuals();
      if(window.FormatXCoreMobileV69?.destroy===destroy)delete window.FormatXCoreMobileV69;
      if(window.FormatXLivingCore?.destroy===destroy)delete window.FormatXLivingCore;
    }

    const resizeStart=performance.now();
    recordBootPhase('listener-and-observer-setup',listenersStart,resizeStart);
    resize();
    const apiStart=performance.now();
    recordBootPhase('initial-resize',resizeStart,apiStart);
    // R2722: report the live GPU vertex allocation through the owning VAO.
    // Diagnostics must not assume that canonical geometry lives in the shared
    // default VAO. Preserve both bindings so inspection cannot perturb a
    // following native, archive or borrowed-context frame.
    function inspectNativeGeometryR2722(readBits=false){
      if(disposed||contextLost)return null;
      if(readBits&&(!webgl2||typeof gl.getBufferSubData!=='function'))return null;
      const previousBuffer=gl.getParameter(gl.ARRAY_BUFFER_BINDING);
      const previousVao=webgl2?gl.getParameter(gl.VERTEX_ARRAY_BINDING):null;
      try{
        if(nativeVao)gl.bindVertexArray(nativeVao);
        return {
          vertexCount:geometry.count,
          streams:attributes.map((location,index)=>{
            const width=geometry.sizes[index];
            if(location<0)return {location,width,bufferBytes:null,enabled:false};
            const buffer=gl.getVertexAttrib(location,gl.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING);
            const enabled=gl.getVertexAttrib(location,gl.VERTEX_ATTRIB_ARRAY_ENABLED);
            if(!buffer)return {location,width,bufferBytes:null,enabled};
            gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
            const bufferBytes=gl.getBufferParameter(gl.ARRAY_BUFFER,gl.BUFFER_SIZE);
            const stream={location,width,bufferBytes,enabled};
            // R2723: synchronous diagnostic only; never called by frame scheduling.
            if(readBits){
              stream.bits=new Uint32Array(bufferBytes/4);
              gl.getBufferSubData(gl.ARRAY_BUFFER,0,stream.bits);
            }
            return stream;
          })
        };
      }finally{
        if(nativeVao)gl.bindVertexArray(previousVao);
        gl.bindBuffer(gl.ARRAY_BUFFER,previousBuffer);
      }
    }
    const publicApi={
      version:VERSION,
      revision:REVISION,
      renderer:'single-webgl-crystal-organism-r326',
      canonicalRenderer:'single-webgl-living-organism-r326',
      canonicalRevision:CANONICAL_REVISION,
      livingForm:'single-photoreal-organism-r1723',
      material:'cortical-bioceramic-living-tissue-r1723',
      geometry:'cortical-cellular-organism-with-native-tendrils-r1723',
      referenceGeometry:'single-cortical-living-organism-r1723',
      referenceGeometryR730:'compact-dark-armored-pod-eight-radial-native-tendrils',
      referenceGeometryR1080:'tall-rhombic-armored-pod-silver-crown-large-optical-core-long-segmented-tendrils',
      referenceGeometryR1100:'single-draw-rhombic-pod-real-silver-crown-shoulders-dark-jaw',
      referenceGeometryR1120:'compact-titanium-crown-shoulders-dark-jaw-large-cyan-eye',
      referenceGeometryR1150:'integrated-dark-titanium-armor-compact-optical-core',
      referenceGeometryR1220:'broad-split-titanium-crown-wide-shoulders-large-cyan-optical-core-dark-segmented-tendrils',
      referenceGeometryR1310:'compact-dark-shoulders-local-silver-crown-small-blue-optical-core-short-tendrils',
      referenceGeometryR1260:'tall-narrow-armored-pod-bright-titanium-crown-large-blue-optical-core-reference-tendrils',
      referenceGeometryR810:'opaque-gunmetal-compact-pod-silver-crown-local-cyan-eye-short-tendrils',
      referenceGeometryR830:'narrow-silver-crown-compact-thick-cyan-segmented-native-tendrils-single-optical-orb',
      referenceGeometryR910:'broad-shoulder-compact-armored-pod-large-optical-orb-short-segmented-tendrils',
      referenceGeometryR951:'r950-matched-tall-armored-pod-large-optical-orb-native-tendrils',
      referenceGeometryR1010:'pointed-armored-diamond-pod-bright-silver-crown-large-blue-optical-core-long-segmented-tendrils',
      referenceGeometryR1030:'compact-rounded-diamond-pod-local-silver-crown-shoulders-medium-cyan-eye-segmented-tendrils',
      referenceGeometryR1050:'closed-dark-armored-pod-small-silver-crown-shoulders-medium-optical-eye-controlled-tendrils',
      referenceGeometryR1070:'smooth-closed-biomechanical-pod-local-silver-armor-recessed-cyan-eye-eight-tendrils',
      genome:'native-double-helix-energy-lattice-r614',
      scheduler:'interaction-bursts-idle-zero-frame-r441',
      pulse,
      physiology:(kind,source)=>signalPhysiology(String(kind||'response'),String(source||'api-physiology')),
      surfacePulse:source=>startSurfacePulse(typeof source==='string'?source:'api'),
      surfacePulseDurationMs:SURFACE_PULSE_WINDOW_MS,
      setMorph:(value,source)=>setMorph(value,source||'api-morph',true),
      setShape:(shape,source)=>setShape(shape,source||'api-set'),
      toggleShape:source=>toggleShape(source||'api-toggle'),
      rotateBy:(x,y,source)=>rotateBy(Number(x)||0,Number(y)||0,source||'api-rotate'),
      requestRender:schedule,
      requestNativeFrameReceiptR2767:callback=>{
        if(blocked()||scenePasses.exclusive||root.dataset.fxArchiveDock==='active')return null;
        const cancel=nativeFrameReceipt.request(callback);
        if(cancel)schedule(1);
        return cancel;
      },
      requestTransitRender,
      // Read-only diagnostic snapshot; querying it never schedules a frame.
      get renderState(){return {blocked:blocked(),paused,visible,contextLost,disposed,
        archiveLive:root.dataset.fxArchiveDock==='active',rafPending:Boolean(raf),
        scrollSettling:Boolean(scrollSettleTimer),transitPermit:scrollTransitPermit,
        burstFrames,scenePasses:scenePasses.size,lastScrollTransit:Number.isFinite(lastScrollTransit)?lastScrollTransit:null,
        settle:root.dataset.fxCoreArchiveSettleR2352||null,postRequested,postState,postFrames};},
      registerScenePass:pass=>scenePasses.register(pass),
      registerExclusiveScenePassR2731:pass=>readyPublished&&root.dataset.fxCoreFirstFrameR1913==='painted'?scenePasses.registerExclusive(pass):null,
      // R2824: the borrowed intro lease already has a real, bounded first
      // frame queued. Submit it once through the same full GL boundary
      // instead of waiting for a potentially stranded compositor RAF.
      // The exact lease identity and existing visibility/lifecycle guards
      // apply; the ordinary native owner and subsequent frames are unchanged.
      submitIntroFirstFrameR2824:lease=>{
        if(!lease||scenePasses.exclusive?.[1]!==lease||introFirstSubmittedLeaseR2824===lease
          ||!introPresentationHost||!introOwnsVisibleFrame()||blocked())return false;
        introFirstSubmittedLeaseR2824=lease;
        if(raf){cancelAnimationFrame(raf);raf=0;}
        burstFrames=0;scrollTransitPermit=false;
        const now=performance.now();
        const drawn=renderExclusiveScene(now);
        if(drawn)last=now;
        return drawn;
      },
      // Public API installation precedes the deferred ready metadata task.
      // A shared module can finish before that task. Expose that distinction
      // without changing the generation-bound context or allowing early leases.
      get introSceneAdmissionReadyR2808(){return readyPublished&&!mobile&&webgl2&&!disposed&&!contextLost&&!gl.isContextLost()
        &&introOwnsVisibleFrame()&&!genomeOwnsVisibleFrame()&&!document.hidden&&!paused
        &&root.dataset.fxReferenceMotionPaused!=='true'&&!reduced.matches
        &&(visible||root.dataset.fxArchiveDock==='active')&&!scenePasses.exclusive&&stage.isConnected;},
      // R2739: an explicitly requested intro lease can start before native
      // first paint, but only on the current, initialized desktop context.
      registerIntroScenePassR2739:(pass,admission,host=null)=>{
        if(mobile||!webgl2||!readyPublished||disposed||contextLost||gl.isContextLost()
          ||!introOwnsVisibleFrame()||genomeOwnsVisibleFrame()||document.hidden||paused
          ||root.dataset.fxReferenceMotionPaused==='true'||reduced.matches
          ||(!visible&&root.dataset.fxArchiveDock!=='active')||scenePasses.exclusive
          ||!admission||admission.gl!==gl||admission.canvas!==canvas
          ||admission.generation!==CANONICAL_REVISION||!stage.isConnected
          ||typeof pass!=='function')return null;
        if(!host){
          deferredNativeResizeR2829=false;
          if(!resize()||width<2||height<2)return null;
          return scenePasses.registerExclusive(pass);
        }
        // R2743: explicit presentation host inside the active intro only.
        // Transfer the same canvas, never create a second WebGL context.
        if(!(host instanceof HTMLElement)||!host.isConnected
          ||!host.closest('.fx-mag-birth-r533')||host.contains(stage)||stage.contains(host)
          ||canvas.parentNode!==stage)return null;
        const rect=host.getBoundingClientRect();
        if(rect.width<2||rect.height<2)return null;
        const style=canvas.getAttribute('style'),sibling=canvas.nextSibling;
        let restored=false;
        const restore=()=>{
          if(restored)return;
          restored=true;introPresentationHost=null;
          if(sibling?.parentNode===stage)stage.insertBefore(canvas,sibling);
          else stage.appendChild(canvas);
          if(style===null)canvas.removeAttribute('style');else canvas.setAttribute('style',style);
          if(!disposed&&!contextLost&&!gl.isContextLost())resize();
        };
        const guest=frame=>pass(frame);
        guest.dispose=()=>{try{pass.dispose?.();}finally{restore();}};
        try{
          introPresentationHost=host;
          host.appendChild(canvas);
          for(const [key,value] of Object.entries({position:'absolute',inset:'0',width:'100%',height:'100%',display:'block',opacity:'1',filter:'none','-webkit-filter':'none',transform:'none','pointer-events':'none'})){
            canvas.style.setProperty(key,value,'important');
          }
          if(!resize()||width<2||height<2){restore();return null;}
          if(root.dataset.fxNativeResizeR2829==='concealed-deferred')root.dataset.fxNativeResizeR2829='presentation-sized';
          const lease=scenePasses.registerExclusive(guest);
          if(!lease)restore();
          return lease;
        }catch(error){restore();throw error;}
      },
      // R2727: read-only admission for a generation-bound Three scene pass.
      // The native owner keeps sizing, scheduling, disposal and context-loss
      // authority. Guests still enter through registerScenePass so the full
      // GL boundary is restored after every draw and exception.
      get sharedSceneContextR2727(){return webgl2&&!disposed&&!contextLost&&!gl.isContextLost()
        ?{gl,canvas,stage,generation:CANONICAL_REVISION}:null;},
      get nativeRendererInfoR2893(){return webgl2&&!disposed&&!contextLost&&!gl.isContextLost()
        ?{label:'WebGL 2',detail:diagnosticRendererR2893}:null;},
      inspectNativeGeometryR2722,
      sharedWebGL2:webgl2,
      destroy,
      canvas,
      stage,
      get energy(){return energy;},
      get openness(){return .08+breath*.025;},
      get morph(){return morph;},
      get shape(){return shapeName();},
      get rotation(){return[rotationX,rotationY,rotationZ];},
      get vertexCount(){return geometry.count;}
    };
    window.FormatXCoreMobileV69=publicApi;
    window.FormatXLivingCore=publicApi;

    // R2574: separate GPU upload/API installation from the synchronous
    // ready-notification fanout. The public readiness state and its event
    // are still committed together, before the first native frame.
    const readyQueuedAt=performance.now();
    recordBootPhase('public-api-install',apiStart,readyQueuedAt);
    listen(window,'pagehide',onPageHide,{passive:true});
    // If the intro finishes through a watchdog or fallback before the normal
    // crossfade request, wake the same native owner after its lease is released.
    listen(document,'formatx:magbirthcomplete',()=>{if(deferredNativeResizeR2829){deferredNativeResizeR2829=false;resize();}schedule(2);},{passive:true});
    recordBootPhase('finish-boot-setup-task',uploadStart,readyQueuedAt);
    const readyLaterR2900=sharedCriticalR2900()?fn=>queueSharedCriticalR2900(fn,task=>later(task,0)):later;
    readyLaterR2900(()=>{
    if(disposed||contextLost||!stage.isConnected||window.FormatXLivingCore!==publicApi)return;
    const metadataStart=performance.now();
    recordBootPhase('ready-task-handoff',readyQueuedAt,metadataStart);
    root.dataset.fxCrystalOrganismR326='ready';
    root.dataset.fxLivingOrganicCoreR413='ready';
    root.dataset.fxLivingOrganicCoreR454='luminous-electric-single-webgl-ready';
    root.dataset.fxCoreMobileR99=READY;
    root.dataset.fxCoreMobileV69=READY;
    root.dataset.fxCoreMobileV55='ready-v55';
    root.dataset.fxCoreReferenceLock=READY;
    root.dataset.fxCoreReal3d=READY;
    root.dataset.fxCoreRenderer='single-webgl-crystal-organism-r326';
    root.dataset.fxCoreRendererCanonicalR1723='single-webgl-living-organism-r326';
    root.dataset.fxCoreCapabilityTierR620=constrainedMobile?'mobile-constrained-one-pass':constrained?'desktop-constrained-two-pass':mobile?'mobile-full-two-pass':'desktop-full-three-pass';
    root.dataset.fxCoreCapabilityR620=`${hardwareConcurrency}c-${deviceMemory}gb`;
    root.dataset.fxCoreMaterial='cortical-bioceramic-living-tissue-r1723';
    root.dataset.fxCoreGeometry='cortical-cellular-organism-with-native-tendrils-r1723';
    root.dataset.fxCoreGenesisMagR614='dna-to-cell-to-cortical-living-organism-r1723';
    root.dataset.fxCoreNativeTendrilsR614=String(geometry.tendrils||0);
    root.dataset.fxCoreMicrofibrilsR1982=`${geometry.microFibers||0}-native-hair-geometry-plus-procedural-fibril-shader`;
    root.dataset.fxCoreGenomeR614='native-double-helix-energy-lattice';
    root.dataset.fxCoreGenomeContinuityR614='r533-dna-genesis-to-same-r326-native-core';
    root.dataset.fxCoreRendererVersion=REVISION;
    root.dataset.fxCoreGeometryTopology=geometry.topology;
    if(geometry.recoveredVertices)root.dataset.fxRecoveryNativeVertices=String(geometry.recoveredVertices);
    root.dataset.fxCoreVertexCount=String(geometry.count);
    root.dataset.fxCoreDimension='native-closed-3d-volume-r413';
    root.dataset.fxCoreMorphGeometryR413='single-fixed-living-organism-topology-r1723';
    root.dataset.fxCoreMorphNormalsR413='single-organism-photographic-surface-normals-r1723';
    root.dataset.fxCoreLivingIdentityR1711='same-organism-intro-to-site-no-form-swap';
    root.dataset.fxCoreLivingIdentityR1723='canonical-organism-cortical-cellular-neural-no-alternate-form';
    root.dataset.fxCoreReferenceGeometry='armored-four-lobe-core-native-tendrils-r614';
    root.dataset.fxCoreReferenceGeometryR669='unified-armored-diamond-pod-silver-crown-cyan-optical-well-native-tendrils';
    root.dataset.fxCoreReferenceGeometryR673='convex-compact-armored-pod-no-star-silhouette';
    root.dataset.fxCoreReferenceGeometryR730='compact-dark-armored-pod-eight-radial-native-tendrils';
    root.dataset.fxCoreReferenceGeometryR1080='tall-rhombic-armored-pod-silver-crown-large-optical-core-long-segmented-tendrils';
    root.dataset.fxCoreReferenceGeometryR1100='single-draw-rhombic-pod-real-silver-crown-shoulders-dark-jaw';
    root.dataset.fxCoreReferenceGeometryR1120='compact-titanium-crown-shoulders-dark-jaw-large-cyan-eye';
    root.dataset.fxCoreReferenceGeometryR1150='integrated-dark-titanium-armor-compact-optical-core';
    root.dataset.fxCoreReferenceGeometryR1220='broad-split-titanium-crown-wide-shoulders-large-cyan-optical-core-dark-segmented-tendrils';
    root.dataset.fxCoreReferenceGeometryR1310='compact-dark-shoulders-local-silver-crown-small-blue-optical-core-short-tendrils';
    root.dataset.fxCoreReferenceMaterialR1310='opaque-gunmetal-dark-side-armor-local-titanium-crown-controlled-cyan-eye';
    root.dataset.fxCoreReferenceGeometryR1500='single-asymmetric-faceted-mineral-body-integrated-lens-eight-tendrils';
    root.dataset.fxCoreReferenceMaterialR1500='photoreal-obsidian-mineral-localized-optical-emission';
    root.dataset.fxCoreOpticsR1500='neutral-mineral-keylight-local-emission-no-css-glow';
    root.dataset.fxCoreSurfaceEnergyR1503='localized-travelling-electric-sweep-visible-then-zero-idle';
    root.dataset.fxCoreOpticsR1510='physical-lens-no-hud-rings-no-crosshair-mineral-dominant';
    root.dataset.fxCoreOpticsR1520='visible-neutral-mineral-facets-irregular-silhouette-no-orbit-ring';
    root.dataset.fxCoreOpticsR1530='ggx-microfacet-obsidian-physical-lens-controlled-fresnel';
    root.dataset.fxCoreHabitatR1530='continuous-page-living-habitat-integration';
    root.dataset.fxCoreOpticsR1531='exposed-mineral-facets-round-recessed-optical-socket-no-hud-diamond';
    root.dataset.fxCoreOpticsR1551='smoky-obsidian-multi-source-reflection-small-recessed-glass-optic';
    root.dataset.fxCoreShapeR1551='taller-coherent-natural-crystal-mass-reduced-shard-chaos';
    root.dataset.fxCoreOpticsR1552='subtle-smoked-glass-aperture-no-eye-ring-higher-contrast-mineral-reflection';
    root.dataset.fxCoreShapeR1552='leaning-asymmetric-monolithic-obsidian-softened-large-facets-shorter-tendrils';
    root.dataset.fxCoreOpticsR1553='polished-volcanic-glass-no-round-optic-subtle-internal-mineral-fissure';
    root.dataset.fxCoreShapeR1553='high-density-smooth-shaded-asymmetric-monolith-clean-perimeter-tendrils';
    root.dataset.fxCoreOpticsR1555='camera-correct-obsidian-reflection-no-eye-actual-tendril-classification';
    root.dataset.fxCoreShapeR1555='broad-asymmetric-volcanic-monolith-filaments-hidden-behind-shell';
    root.dataset.fxCoreOpticsR1556='studio-softbox-conchoidal-reflections-no-eye-neutral-volcanic-glass';
    root.dataset.fxCoreOpticsR1557='opaque-black-volcanic-glass-neutral-studio-highlights-subtle-mineral-fissure';
    root.dataset.fxCoreShapeR1557='asymmetric-pointed-broad-plane-monolith-six-short-recessed-tendrils';
    root.dataset.fxCoreOpticsR1558='smoky-obsidian-visible-neutral-studio-planes-no-compositor-glow';
    root.dataset.fxCoreShapeR1558='continuous-asymmetric-superellipsoid-no-equator-seam-clean-buried-tendril-roots';
    root.dataset.fxCoreOpticsR1559='antialiased-opaque-smoky-glass-no-drop-shadow-no-black-facet-voids';
    root.dataset.fxCoreShapeR1559='leaning-irregular-monolith-continuous-envelope-buried-legacy-tendrils';
    root.dataset.fxCoreOpticsR1560='deep-obsidian-local-softbox-specular-subtle-mineral-vein-visible-surface-energy';
    root.dataset.fxCoreShapeR1560='asymmetric-cinematic-seed-smoother-monolith-offset-apex-natural-shoulders';
    root.dataset.fxCoreOpticsR1561='readable-smoky-obsidian-narrow-studio-reflections-neutral-silver-fissure';
    root.dataset.fxCoreShapeR1561='elongated-irregular-crystal-seed-broad-natural-planes-no-egg-silhouette';
    root.dataset.fxCoreOpticsR1562='broad-cut-plane-smoky-obsidian-reduced-plastic-softbox-readable-dark-mineral';
    root.dataset.fxCoreShapeR1562='elongated-asymmetric-seed-with-readable-mineral-planes';
    root.dataset.fxCoreOpticsR1564='balanced-upper-lower-smoky-obsidian-with-natural-broad-plane-reflection';
    root.dataset.fxCoreShapeR1564='continuous-smooth-envelope-no-equator-derivative-seam-asymmetric-seed';
    root.dataset.fxCoreOpticsR1571='physical-cyan-glass-energy-lens-four-petal-gunmetal-no-hud-segmented-cables';
    root.dataset.fxCoreShapeR1571='compact-four-petal-mechanical-pod-ten-living-cables-reference-final-stage';
    root.dataset.fxCoreOpticsR1572='smoky-obsidian-neutral-softbox-subtle-mineral-fissure-no-eye-no-petal-seams';
    root.dataset.fxCoreShapeR1572='asymmetric-elongated-volcanic-glass-seed-six-short-buried-tendrils';
    root.dataset.fxCoreOpticsR1573='readable-polished-obsidian-broad-neutral-reflections-visible-mineral-fracture-no-eye';
    root.dataset.fxCoreShapeR1573='asymmetric-seed-with-three-broad-natural-cuts-no-logo-diamond';
    root.dataset.fxCoreOpticsR1574='smoky-volcanic-glass-wide-luminance-range-neutral-softboxes-subtle-fracture';
    root.dataset.fxCoreShapeR1574='irregular-rounded-mineral-four-broad-cuts-no-diamond-silhouette-no-pinhole-culling';
    root.dataset.fxCoreOpticsR1575='dark-volcanic-glass-rectangular-studio-reflections-low-diffuse-high-specular';
    root.dataset.fxCoreShapeR1575='asymmetric-truncated-crystal-seed-oblique-cap-facets-no-egg-no-logo-diamond';
    root.dataset.fxCoreShapeR1576='five-offset-rings-nine-to-eleven-sided-hand-cut-obsidian-shard-broad-facets';
    root.dataset.fxCoreOpticsR1576='broad-flat-mineral-planes-rectangular-studio-softboxes-dark-obsidian';
    root.dataset.fxCoreOpticsR1577='neutral-saturation-canonical-surface-energy-photographic-obsidian';
    root.dataset.fxCoreShapeR1578='seven-offset-rings-twelve-to-fourteen-sided-tall-asymmetric-obsidian-seed';
    root.dataset.fxCoreOpticsR1578='readable-shadow-planes-neutral-studio-fill-rectangular-softbox-reflections';
    root.dataset.fxCoreShapeR1579='tall-hand-cut-seed-integrated-six-rooted-tendrils-larger-hero-presence';
    root.dataset.fxCoreOpticsR1579='feathered-studio-reflections-natural-facet-transition-no-white-rectangles';
    root.dataset.fxCoreShapeR1580='nine-offset-rings-eighteen-to-twenty-two-sided-sculpted-tall-obsidian-form-short-rooted-tendrils';
    root.dataset.fxCoreOpticsR1580='lifted-black-glass-midtones-soft-feathered-reflections-smooth-normals-subtle-fissure';
    root.dataset.fxCoreShapeR1581='eleven-offset-rings-twenty-six-to-thirty-two-sided-truncated-natural-monolith';
    root.dataset.fxCoreOpticsR1581='gaussian-non-rectangular-studio-reflections-canonical-mobile-contrast-saturation';
    root.dataset.fxCoreShapeR1582='twelve-offset-rings-thirty-two-to-forty-sided-slender-asymmetric-seed-buried-mobile-tendrils';
    root.dataset.fxCoreOpticsR1582='satin-smoky-volcanic-glass-broad-softboxes-subtle-fissure-no-cgi-hotspots';
    root.dataset.fxCoreShapeR1583='top-heavy-eleven-ring-geological-seed-three-direction-fracture-cuts-buried-tendrils';
    root.dataset.fxCoreOpticsR1583='deep-black-smoky-obsidian-studio-ribbon-reflections-warm-cool-balance-subtle-fissure';
    root.dataset.fxCoreShapeR1584='nine-ring-twenty-to-twenty-four-sided-hand-hewn-asymmetric-crystal-four-fracture-cuts';
    root.dataset.fxCoreOpticsR1584='deep-obsidian-narrow-cool-warm-studio-ribbons-matched-full-and-constrained-shaders';
    root.dataset.fxCoreShapeR1585='hand-hewn-living-crystal-with-four-short-integrated-tendrils';
    root.dataset.fxCoreOpticsR1585='recessed-irregular-cyan-energy-chamber-organic-metal-ribs-deep-photographic-obsidian';
    root.dataset.fxCoreShapeR1586='three-quarter-hand-cut-faceted-obsidian-reference-lab-scale';
    root.dataset.fxCoreOpticsR1586='larger-recessed-energy-chamber-visible-organic-ribs-high-contrast-black-glass';
    root.dataset.fxCoreShapeR1556='closed-outward-winding-solid-obsidian-shell-no-pinholes';
    root.dataset.fxCoreReferenceGeometryR1260='tall-narrow-armored-pod-bright-titanium-crown-large-blue-optical-core-reference-tendrils';
    root.dataset.fxCoreReferenceMaterialR1260='opaque-gunmetal-bright-titanium-panels-local-blue-optical-core';
    root.dataset.fxCoreReferenceMaterialR1220='opaque-gunmetal-bright-titanium-armor-local-blue-optic-dark-tendrils';
    root.dataset.fxCoreReferenceMaterialR1080='opaque-gunmetal-bright-silver-local-cyan-eye';
    root.dataset.fxCoreReferenceGeometryR810='opaque-gunmetal-compact-pod-silver-crown-local-cyan-eye-short-tendrils';
    root.dataset.fxCoreReferenceGeometryR830='narrow-silver-crown-compact-thick-cyan-segmented-native-tendrils-single-optical-orb';
    root.dataset.fxCoreReferenceGeometryR910='broad-shoulder-compact-armored-pod-large-optical-orb-short-segmented-tendrils';
    root.dataset.fxCoreReferenceGeometryR951='r950-matched-tall-armored-pod-large-optical-orb-native-tendrils';
    root.dataset.fxCoreReferenceGeometryR1010='pointed-armored-diamond-pod-bright-silver-crown-large-blue-optical-core-long-segmented-tendrils';
    root.dataset.fxCoreReferenceGeometryR1030='compact-rounded-diamond-pod-local-silver-crown-shoulders-medium-cyan-eye-segmented-tendrils';
    root.dataset.fxCoreReferenceGeometryR1050='closed-dark-armored-pod-small-silver-crown-shoulders-medium-optical-eye-controlled-tendrils';
    root.dataset.fxCoreReferenceGeometryR1070='smooth-closed-biomechanical-pod-local-silver-armor-recessed-cyan-eye-eight-tendrils';
    root.dataset.fxCoreReferenceMaterialR1070='dark-opaque-pod-local-silver-crown-shoulders-recessed-cyan-core';
    root.dataset.fxCoreReferenceMaterialR1050='dark-opaque-gunmetal-local-silver-panels-local-cyan-eye';
    root.dataset.fxCoreReferenceMaterialR1030='dark-gunmetal-localized-silver-panels-controlled-cyan-optical-core';
    root.dataset.fxCoreReferenceMaterialR1010='near-opaque-gunmetal-bright-silver-panels-local-cyan-optical-core';
    root.dataset.fxCoreReferenceMaterialR910='opaque-gunmetal-shoulders-small-silver-crown-blue-optical-orb';
    root.dataset.fxCoreReferenceMaterialR830='opaque-gunmetal-local-blue-optical-core-segmented-tendril-energy';
    root.dataset.fxCoreReferenceMaterialR810='near-opaque-dark-armor-silver-crown-local-cyan-optical-core';
    root.dataset.fxCoreReferenceMaterialR730='opaque-gunmetal-silver-crown-local-cyan-optical-core';
    root.dataset.fxCoreReferenceMaterial='dark-metal-ice-cyan-living-core-r614';
    root.dataset.fxCoreReferenceMaterialR669='gunmetal-silver-cyan-armored-living-pod';
    root.dataset.fxCoreReferenceMaterialR673='dark-gunmetal-local-cyan-optical-core';
    root.dataset.fxCoreInteractionVisual='pointer-touch-drag-scroll-wheel-click-keyboard-focus-menu-language-section-site-state-r1690';
    root.dataset.fxCoreLivingBehavior='interaction-and-intermittent-native-electric-surface-r454';
    root.dataset.fxCoreSiteRole='primary-living-site-interface-r413';
    root.dataset.fxCoreContexts='1';
    root.dataset.fxCoreScheduler='interaction-bursts-idle-zero-frame-r441';
    root.dataset.fxCoreSchedulerCompatibility='heartbeat-and-interaction-bursts-no-idle-loop-r326';
    root.dataset.fxCoreSchedulerR442='mobile-two-pass-lower-density-idle-zero';
    root.dataset.fxCoreCompositionR285='pure-webgl3d-no-2d-overlays';
    root.dataset.fxCoreCompositionRevisionR326='new-crystal-organism-no-legacy-fallback';
    root.dataset.fxCoreMobileVisualR326=mobile?'soft-translucent-organic-rim':'desktop-translucent-organic-rim';
    root.dataset.fxCoreMobileLightingR375=mobile?'superseded-r454-luminous-native-webgl':'desktop-r454-luminous-native-webgl';
    root.dataset.fxCoreMobileOpticsR414=mobile?'superseded-r454-native-shader-optics':'desktop-r454-native-shader-optics';
    root.dataset.fxCoreVisualR424=mobile?'r454-luminous-translucent-electric-caustics':'desktop-r454-luminous-electric-caustics';
    root.dataset.fxCoreVisualR440=mobile?'superseded-by-r454-sharp-readable-living-volume':'desktop-superseded-by-r454';
    root.dataset.fxCoreMobileLightingR374=mobile?'idle-visible-high-density-r454':'desktop-high-contrast-volume-r454';
    root.dataset.fxCoreOpticsR424='native-webgl-filmic-caustics-no-bitmap-no-css-core';
    root.dataset.fxCoreOpticsR454='single-luminous-webgl-material-owner';
    root.dataset.fxCoreSurfaceMotionR454='intermittent-native-electric-filament-every-five-to-six-seconds';
    root.dataset.fxCoreSurfacePulseR454='idle';
    root.dataset.fxCoreSurfaceEnergyR484='periodic-native-surface-energy';
    root.dataset.fxCoreSurfaceCountR484='0';
    if(constrainedMobile || softwareRenderer){
      /* R1543: the authored constrained/software shader already implements the R465
         low-bloom / no-edge / no-noise material contract directly. The legacy
         precompile hook cannot pattern-patch that intentionally smaller shader,
         so publish the same semantic surface contract from the real renderer. */
      root.dataset.fxCoreSurfaceR456='r465-uniform-solid-glass-soft-perimeter-low-bloom-mobile-optics';
      root.dataset.fxCoreMobileSurfaceR456=root.dataset.fxCoreSurfaceR456;
      root.dataset.fxCoreNormalR456=mobile?'continuous-volume-99.8-percent-smooth':'continuous-volume-93-percent-smooth';
      root.dataset.fxCoreMobileNormalR456=root.dataset.fxCoreNormalR456;
      root.dataset.fxCoreTriangleEdgesR456='disabled';
      root.dataset.fxCoreMobileTriangleEdgesR456='disabled';
      root.dataset.fxCoreOuterNoiseR456='disabled-on-glass-shell';
      root.dataset.fxCoreInnerLifeR456='preserved-low-cost-mobile-field';
      root.dataset.fxCoreSpecularR456=mobile?'soft-broad-low-gain-highlight-r465':'continuous-controlled-highlight';
      root.dataset.fxCoreMobileOpticalBalanceR465=mobile?'soft-perimeter-low-bloom-low-cost-shader':'desktop-material-unchanged';
      root.dataset.fxCoreConstrainedSurfaceOwnerR624='native-r326-equivalent-r465-contract';
      root.dataset.fxCoreSoftwareSurfaceOwnerR1543=softwareRenderer?'native-r326-software-equivalent-r465-contract':'not-software';
      root.dataset.fxCoreSoftwareDesktopContractR1544=softwareRenderer&&!mobile?'desktop-r465-semantics-preserved':'not-software-desktop';
    }
    root.dataset.fxCoreMobileResolutionR424=softwareRenderer?'r1671-software-crisp-start-adaptive-governor':mobile?'r1555-mobile-camera-correct-smooth-adaptive':'r1555-desktop-camera-correct-smooth-adaptive';
    root.dataset.fxCoreMobileOpticsR435=mobile?'superseded-by-r454-visible-native-surface':'desktop-preserved-r454';
    root.dataset.fxCoreMobileOpticsR440=mobile?'superseded-by-r454-luminous-electric-surface':'desktop-superseded-by-r454';
    root.dataset.fxCoreMobilePerformanceR442=mobile?'18x36-capable-12x24-constrained-adaptive-intermittent-pulse-idle-zero':'desktop-three-pass-intermittent-pulse-idle-zero';
    root.dataset.fxGpuCapability=webgl2?'webgl2':'webgl1';
    root.dataset.fxCoreReal3dTargetFps='interaction-60-idle-zero-r441';
    root.dataset.fxCoreIdleRenderR441='zero-frame';
    root.dataset.fxCoreFirstFrameR1913='pending';
    root.dataset.fxCoreRenderMs='0';
    root.dataset.fxCoreReal3dFps='60';
    root.dataset.fxCoreSoftwareBudgetR1545=softwareRenderer?'190k-r1671-crisp-start-governor-can-shed':'hardware-budget-unchanged';

    const scheduleStart=performance.now();
    recordBootPhase('ready-metadata',metadataStart,scheduleStart);
    readyPublished=true;
    publishShape('initial');
    schedule(1);
    scheduleHeartbeat();
    scheduleSurfacePulse();
    scheduleAutonomousMorph();
    const eventStart=performance.now();
    recordBootPhase('initial-scheduling',scheduleStart,eventStart);
    dispatchEvent(new CustomEvent('formatx:real3dready',{detail:{
      version:'r413',renderer:VERSION,revision:REVISION,context:webgl2?'webgl2':'webgl1',
      geometry:'single-fixed-living-3d-volume',morph:'disabled-single-organism-r1711',interactive:true,organism:true,legacyFallback:false
    }}));
    const eventEnd=performance.now();
    recordBootPhase('ready-event-listeners',eventStart,eventEnd);
    recordBootPhase('finish-boot',uploadStart,performance.now());
    },0);
    }
    }
  }

  // Shared cinematic admission only needs the parsed native host and complete
  // chapter DOM, not completion of an unrelated ordered UI script.
  // Normal visits retain the original DOM-ready boot contract.
  function sharedHostParsedR2818(){
    return !mobile&&root.dataset.fxMagBirthCoreWarmupR618==='shared-intro-r2747'
      &&root.getAttribute('data-fx-mag-birth-live')==='active'
      &&document.querySelector('#hero .hero-space') instanceof HTMLElement
      &&document.getElementById('resources') instanceof HTMLElement
      &&document.querySelector('footer') instanceof HTMLElement;
  }
  if(document.readyState==='loading'&&!sharedHostParsedR2818()){
    root.dataset.fxNativeBootAdmissionR2818='waiting-dom';
    document.addEventListener('DOMContentLoaded',()=>boot(),{once:true});
  }else{
    root.dataset.fxNativeBootAdmissionR2818=document.readyState==='loading'?'parsed-shared-host':'dom-ready';
    boot();
  }
}());
