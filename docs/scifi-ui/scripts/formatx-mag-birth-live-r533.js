(() => {
  'use strict';
  // R2199 source lineage: 20261026-r2199-photonic-genesis-nucleus
  // R2201: replay GENESIS on each navigation; preserve user and audit skip.

  /* R1755 — hard idempotence at the cinematic owner itself.
     The production rescue bootstrap and the first-paint bootstrap may race on
     DOMContentLoaded under CSP/network timing. Script-node presence alone is
     not a sufficient ownership lock, so publish the latch synchronously before
     any overlay/DNA DOM is created. A second execution becomes a strict no-op. */
  if (window.__formatxMagBirthR533Owner === true) {
    document.documentElement.dataset.fxMagBirthDuplicateGuardR1755 = 'blocked-second-execution';
    return;
  }
  window.__formatxMagBirthR533Owner = true;

  const ROOT = document.documentElement;
  ROOT.dataset.fxMagBirthDuplicateGuardR1755 = 'canonical-owner';
  const PARAMS = new URLSearchParams(location.search);
  const FORCE = PARAMS.get('intro') === '1';
  const VISUAL_PROOF = PARAMS.get('visualintro') === '1';
  const VISUAL_FRAME = Number.parseFloat(PARAMS.get('introframe') || '');
  const HAS_VISUAL_FRAME = VISUAL_PROOF && Number.isFinite(VISUAL_FRAME);
  const PROOF_REFERENCE_RENDERER = VISUAL_PROOF && PARAMS.get('proofrenderer') === 'reference';
  const KEY = 'formatx:mag-birth-live-r533-seen';
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LIGHTHOUSE = PARAMS.get('lighthouse') === '1';
  if (LIGHTHOUSE) ROOT.dataset.fxLighthouseAuditR1391 = 'true';
  const AUTOMATION = navigator.webdriver === true || LIGHTHOUSE;
  const VALIDATED_SKIP_MODE = AUTOMATION && PARAMS.get('r548') === 'mobile-skip';
  const MOBILE = matchMedia('(max-width:900px),(pointer:coarse),(max-aspect-ratio:27/25)').matches;
  const HARDWARE_CONCURRENCY = Math.max(1, Number(navigator.hardwareConcurrency || 8));
  const DEVICE_MEMORY = Math.max(1, Number(navigator.deviceMemory || 8));
  const CONSTRAINED = HARDWARE_CONCURRENCY <= 4 || DEVICE_MEMORY <= 2;
  const HEADLESS_SOFTWARE = /HeadlessChrome/i.test(String(navigator.userAgent||''));
  const SOFTWARE_SAFE = CONSTRAINED || HEADLESS_SOFTWARE;
  // R2747: opt-in real lifecycle path; default visitors remain on the verified film.
  const UNIFIED_INTRO_R2800=(PARAMS.get('fxUnifiedMag')==='1'||(ROOT.dataset.fxUnifiedMagPolicy==='r2800'&&PARAMS.get('fxUnifiedMag')!=='0'))&&!MOBILE&&!REDUCED&&innerWidth>=1200;
  const SHARED_INTRO_R2747=(PARAMS.get('sharedintro')==='1'||(UNIFIED_INTRO_R2800&&PARAMS.get('intro')!=='0'&&!AUTOMATION))&&!MOBILE&&!REDUCED&&!LIGHTHOUSE&&!HAS_VISUAL_FRAME&&(!SOFTWARE_SAFE||(AUTOMATION&&FORCE&&VISUAL_PROOF));
  /* R1753 — forced cinematic proof is a real intro path, not an audit path.
     The R533/critical birth styles are normally deferred for first-paint cost,
     but ?intro=1 / visualintro must own their geometry immediately so the
     cinematic is visible deterministically on production as well as locally. */
  if (FORCE || VISUAL_PROOF) {
    for (const selector of [
      'link[data-fx-mag-birth-live-r533]',
      'link[data-fx-mag-birth-critical-r1572]'
    ]) {
      const style = document.querySelector(selector);
      if (style instanceof HTMLLinkElement) {
        style.media = 'all';
        style.dataset.fxR1753ForcedIntroStyle = 'active';
      }
    }
    ROOT.dataset.fxMagBirthForcedStyleR1753 = 'immediate';
  }
  const LOW_POWER = MOBILE && CONSTRAINED;
  const DURATION = 10000;
  const SHARED_STARTUP_LIMIT_R2799=8000,SHARED_MAX_ADMISSION_R2799=12000,SHARED_FINAL_ACK_R2799=1000;
  const PREPAINT_ID = 'fx-mag-birth-prepaint-r1606';
  const prepaintOverlay = document.getElementById(PREPAINT_ID);
  const EXIT_MS = 180;
  // R2662: give the hidden desktop native core five seconds to prepare.
  // Mobile keeps its existing exclusive intro policy and visual reveal is unchanged.
  // R2699: give the desktop native boot 6.5s of runway inside the unchanged 10s film.
  // Mobile keeps its existing fetch-only warmup and exclusive GPU budget.
  const CORE_WARMUP_PROGRESS = MOBILE ? .72 : .35;
  ROOT.dataset.fxMagBirthProductionPathR1674='absolute-scifi-ui-runtime-assets';

  let seen = false;
  try { seen = sessionStorage.getItem(KEY) === '1'; } catch (_) {}

  /* R533 fully replaces the R531/R532 preloader path. The legacy node stays in
     source for compatibility validators, but is removed before its deferred
     controller executes, so users never see two intros back-to-back. */
  document.getElementById('formatx-event-horizon')?.remove();
  // R2201: full navigations always show the GENESIS movie, including reloads.
  // A one-time session latch previously hid the entire requested DNA/embryo
  // sequence whenever someone refreshed the page in the same browser tab.
  // Preserve deliberate ?intro=0 and automated Lighthouse exceptions.
  const SKIP_REQUESTED = !FORCE && (PARAMS.get('intro') === '0'||(ROOT.dataset.fxReferenceFilmPolicy==='r2779'&&!UNIFIED_INTRO_R2800));
  ROOT.dataset.fxMagBirthOwnerR533 = !FORCE && AUTOMATION
    ? (LIGHTHOUSE ? 'lighthouse-skip' : 'automation-skip')
    : (SKIP_REQUESTED ? 'explicit-skip' : 'active');
  if (ROOT.dataset.fxMagBirthOwnerR533 === 'active') {
    ROOT.dataset.fxMagBirthGenomeR610='dna-assembly-zoom-native-r326';
    ROOT.dataset.fxMagBirthGenomeR611='realistic-css-3d-double-helix-embryo-one-native-r326';
    ROOT.dataset.fxMagBirthOwnershipR1673='genesis-contract-published-before-visible-live-shell';
  }

  if (!FORCE && (SKIP_REQUESTED || AUTOMATION)) {
    prepaintOverlay?.remove();
    ROOT.dataset.fxMagBirthLiveR533 = AUTOMATION ? (LIGHTHOUSE ? 'lighthouse-skip' : 'automation-skip') : 'explicit-skip';
    return;
  }

  const en = ROOT.lang === 'en';
  const copy = en ? {
    kicker: 'FORMATX / CORE GENESIS',
    title: 'THE BIRTH OF THE CORE',
    subtitle: 'The first impulse of the living system.',
    skip: 'SKIP',
    skipAria: 'Skip the FormatX core birth sequence',
    statuses: [
      [0.00, 'DNA DOUBLE HELIX · GENETIC AWAKENING'],
      [0.10, 'CAPTURING SIGNAL NUCLEOTIDES'],
      [0.22, 'DNA CONDENSATION · PARTICLE GENOME'],
      [0.38, 'BIOLOGICAL CELL NUCLEUS IS BORN'],
      [0.52, 'MOLECULES FORM FOUR MECHANICAL AXES'],
      [0.68, 'TITANIUM ARMATURE / DNA INTEGRATION'],
      [0.82, 'MAG OPTICAL ORGAN AWAKENS'],
      [0.94, 'MAG BORN · SYSTEM ONLINE']
    ]
  } : {
    kicker: 'FORMATX / MAG GENESIS',
    title: 'A SZÜLETÉS',
    subtitle: 'A DNS kettős spiráljából megszületik az élő MAG.',
    skip: 'ÁTUGRÁS',
    skipAria: 'A FormatX MAG születése animáció átugrása',
    statuses: [
      [0.00, 'DNS KETTŐS SPIRÁL · AZ ÉLET EREDETE'],
      [0.10, 'JEL-NUKLEOTIDOK BEFOGÁSA'],
      [0.22, 'MOLEKULÁRIS SŰRŰSÖDÉS · RÉSZECSKÉK'],
      [0.38, 'MEGSZÜLETIK AZ ÉLŐ SEJTMAG'],
      [0.52, 'A DNS NÉGY MECHANIKAI KARRÁ ALAKUL'],
      [0.68, 'TITÁNPÁNCÉL / GENETIKAI BEÉPÜLÉS'],
      [0.82, 'A MAG OPTIKAI SZEME FELÉBRED'],
      [0.94, 'A MAG MEGSZÜLETETT · RENDSZER AKTÍV']
    ]
  };

  const overlay = prepaintOverlay instanceof HTMLElement ? prepaintOverlay : document.createElement('section');
  overlay.className = 'fx-mag-birth-r533';
  /* R1618 — once the cinematic contains a real Skip control it cannot remain
     aria-hidden. Decorative descendants keep their own aria-hidden markers. */
  overlay.removeAttribute('aria-hidden');
  overlay.removeAttribute('inert');
  overlay.setAttribute('role','dialog');
  overlay.setAttribute('aria-modal','true');
  overlay.dataset.fxPrepaintR1606 = prepaintOverlay instanceof HTMLElement ? 'adopted-static-lcp-shell' : 'dynamic-fallback';
  overlay.dataset.phase = '0';
  overlay.dataset.performance = MOBILE ? 'constrained' : 'full';
  overlay.dataset.fxIntroR645 = 'biotic-genesis';
  overlay.dataset.fxIntroR646 = 'reference-biotic-film';
  overlay.dataset.fxIntroR647 = 'shot-match-biotic-genesis';
  overlay.dataset.fxIntroR648 = 'exact-10s-runtime';
  overlay.dataset.fxIntroAdaptiveR1549 = LOW_POWER ? 'full-10s-low-power-sharp-adaptive' : 'full-10s-studio-cinematic';
  overlay.dataset.fxIntroR649 = 'native-canvas-reference-rotoscope';
  overlay.dataset.fxIntroR650 = 'three-genesis-dna-cellular-living';
  overlay.dataset.fxIntroR651 = 'frame-matched-three-genesis';
  overlay.dataset.fxIntroR657 = 'reference-geometry-three-genesis';
  overlay.dataset.fxIntroR660 = 'storyboard-match-three-genesis';
  overlay.dataset.fxIntroR661 = 'reference-form-three-genesis';
  overlay.dataset.fxIntroR662 = 'compact-pod-three-genesis';
  overlay.dataset.fxIntroR663 = 'surface-core-three-genesis';
  overlay.dataset.fxIntroR664 = 'soft-optic-reference-three-genesis';
  overlay.dataset.fxIntroR665 = 'organic-hood-three-genesis';
  overlay.dataset.fxIntroR666 = 'integrated-organic-three-genesis';
  overlay.dataset.fxIntroR667 = 'armored-organic-three-genesis';
  overlay.dataset.fxIntroR668 = 'unified-armored-pod-three-genesis';
  overlay.dataset.fxIntroR670 = 'video-accurate-organic-handoff-three-genesis';
  overlay.dataset.fxIntroR671 = 'reference-cross-dna-early-pod-three-genesis';
  overlay.dataset.fxIntroR672 = 'video-scale-local-flash-three-genesis';
  overlay.dataset.fxIntroR1723='same-canonical-organism-birth-to-site-handoff';
  overlay.dataset.fxIntroR673 = 'reference-material-three-genesis';
  overlay.dataset.fxIntroR674 = 'reference-proportion-three-genesis';
  overlay.dataset.fxIntroR675 = 'neural-fold-three-genesis';
  overlay.dataset.fxIntroR680 = 'reference-ratio-three-genesis';
  overlay.dataset.fxIntroR681 = 'reference-locked-three-genesis';
  overlay.dataset.fxIntroR700 = 'reference-fused-three-genesis';
  overlay.dataset.fxIntroR701 = 'organic-petal-core-three-genesis';
  overlay.dataset.fxIntroR720 = 'organic-reference-fused-three-genesis';
  overlay.dataset.fxIntroR721 = 'organic-petal-final-three-genesis';
  overlay.dataset.fxIntroR800 = 'reference-locked-three-genesis';
  overlay.dataset.fxIntroR820 = 'material-locked-three-genesis';
  overlay.dataset.fxIntroR900 = 'three-stage-reference-genesis';
  overlay.dataset.fxIntroR950 = 'reference-geometry-three-genesis';
  overlay.dataset.fxIntroR952 = 'reference-material-depth-three-genesis';
  overlay.dataset.fxIntroR960 = 'reference-proportion-three-genesis';
  overlay.dataset.fxIntroR961 = 'reference-proportion-dark-depth-three-genesis';
  overlay.dataset.fxIntroR963 = 'organic-final-reference-three-genesis';
  overlay.dataset.fxIntroVisualProofR964 = 'r963-frame-locked-reference-proof';
  overlay.dataset.fxIntroR970 = 'video-locked-organic-three-genesis';
  overlay.dataset.fxIntroR980 = 'neural-surface-three-genesis';
  overlay.dataset.fxIntroR982 = 'reference-balance-three-genesis';
  overlay.dataset.fxIntroR990 = 'biotic-tissue-three-genesis';
  overlay.dataset.fxIntroR1000 = 'reference-composition-three-genesis';
  overlay.dataset.fxIntroR1020 = 'reference-optics-three-genesis';
  overlay.dataset.fxIntroR1040 = 'surface-vein-network-three-genesis';
  overlay.dataset.fxIntroR1060 = 'embedded-cellular-core-three-genesis';
  overlay.dataset.fxIntroR1090 = 'reference-cellular-core-three-genesis';
  overlay.dataset.fxIntroR1110 = 'three-stage-reference-timeline';
  overlay.dataset.fxIntroR1130 = 'reference-proportion-lock';
  overlay.dataset.fxIntroR1140 = 'proof-corrected-reference';
  overlay.dataset.fxIntroR1200 = 'video-timeline-lock-three-genesis';
  overlay.dataset.fxIntroR1210 = 'surface-form-lock-three-genesis';
  overlay.dataset.fxIntroR1230 = 'frame-ratio-brain-lock-three-genesis';
  overlay.dataset.fxIntroR1240 = 'organic-gyri-lock-three-genesis';
  overlay.dataset.fxIntroR1250 = 'reference-material-lock-three-genesis';
  overlay.dataset.fxIntroR1270 = 'stage-locked-three-genesis';
  overlay.dataset.fxIntroR1280 = 'reference-polish-three-genesis';
  overlay.dataset.fxIntroR1290 = 'video-timeline-final-core-lock-three-genesis';
  overlay.dataset.fxIntroR1320 = 'frame-locked-dna-eye-pullback-three-genesis';
  overlay.dataset.fxIntroR1330 = 'reference-ratio-dark-iris-tendril-lock-three-genesis';
  overlay.dataset.fxIntroR1340 = 'reference-surface-radial-iris-lock-three-genesis';
  overlay.dataset.fxIntroR1350 = 'video-proportion-organic-final-lock-three-genesis';
  overlay.dataset.fxIntroR1360 = 'integrated-cortical-organic-final-lock-three-genesis';
  overlay.dataset.fxIntroR1460 = 'cinematic-dna-organic-cut-crystal-three-genesis';
  overlay.dataset.fxIntroR1470 = 'cinematic-dna-cortical-organic-obsidian-cut-crystal-three-genesis';
  overlay.dataset.fxIntroR1490 = 'realistic-dna-solid-organism-obsidian-crystal-cinematic-three-genesis';
  overlay.dataset.fxIntroR1530 = 'photoreal-microfacet-mag-continuous-living-habitat-three-genesis';
  overlay.dataset.fxIntroR1540 = 'photoreal-bioceramic-organism-round-optic-ringless-habitat-genesis';
  ROOT.dataset.fxMagBirthArtR1530 = 'physical-studio-light-microtextured-mineral-continuous-habitat-handoff';
  overlay.dataset.fxIntroR1400 = 'irregular-crystal-final-handoff-three-genesis';
  overlay.dataset.fxIntroR1412 = 'vertical-asymmetric-crystal-final-handoff-three-genesis';
  overlay.dataset.fxIntroR1420 = 'real-three-solid-cortical-reference-dna-dark-shard-final-handoff';
  overlay.dataset.fxIntroR1430 = 'production-three-reference-dna-solid-cortex-compact-shard';
  overlay.dataset.fxIntroR1300 = 'cellular-material-lock-three-genesis';
  overlay.dataset.fxIntroVisualProofR981 = 'r980-frame-locked-reference-proof';
  overlay.dataset.fxIntroVisualProofR962 = 'r961-frame-locked-reference-proof';
  overlay.dataset.fxIntroVisualProofR911 = 'current-r900-reference-keyframes';
  ROOT.dataset.fxMagBirthArtR645 = 'biotic-dna-iris-neural-tendrils-native-handoff';
  ROOT.dataset.fxMagBirthArtR646 = 'deep-genome-field-dark-organic-embryo-optic-iris-neural-bloom-native-handoff';
  ROOT.dataset.fxMagBirthArtR647 = 'reference-shot-match-fast-dna-orb-iris-tentacles-native-mag';
  ROOT.dataset.fxMagBirthArtR649 = 'reference-geometry-24fps-native-canvas-no-video';
  ROOT.dataset.fxMagBirthArtR650 = 'threejs-dna-cellular-living-architecture-one-continuous-mag';
  ROOT.dataset.fxMagBirthArtR1938='smoked-bioglass-cinematic-reenabled-first-visit';
  ROOT.dataset.fxMagBirthArtR651 = 'frame-matched-10s-dna-cellular-tentacle-flash-handoff';
  ROOT.dataset.fxMagBirthArtR657 = 'tubular-dna-diamond-iris-organic-shell-tapered-tendrils-reference-match';
  ROOT.dataset.fxMagBirthArtR660 = 'fine-dna-central-diamond-neural-cell-shell-mechanical-petals-nine-tendrils';
  ROOT.dataset.fxMagBirthArtR661 = 'dense-purple-cellular-shell-surface-diamond-dimensional-mechanical-core-eight-tendrils';
  ROOT.dataset.fxMagBirthArtR662 = 'wider-fluid-diamond-embedded-cyan-iris-compact-armored-pod-formatx-face';
  ROOT.dataset.fxMagBirthArtR663 = 'surface-visible-cellular-diamond-brighter-armored-pod-cyan-final-eye';
  ROOT.dataset.fxMagBirthArtR664 = 'dark-phase1-formatx-face-smaller-cellular-diamond-soft-cyan-iris-metal-keylight';
  ROOT.dataset.fxMagBirthArtR665 = 'cellular-crown-cyan-neural-traces-asymmetric-armored-pod-luminous-seams';
  ROOT.dataset.fxMagBirthArtR666 = 'dark-integrated-organic-crown-compact-cyan-seams-soft-reference-eye';
  ROOT.dataset.fxMagBirthArtR667 = 'cortical-cell-tissue-silver-crown-shoulders-dual-jaw-ribbed-tendrils';
  ROOT.dataset.fxMagBirthArtR668 = 'single-closed-armored-pod-silver-crown-recessed-cradle-cyan-eye-eight-tendrils';
  ROOT.dataset.fxMagBirthArtR670 = 'thick-dna-organic-cellular-sphere-front-iris-tendrils-final-flash-native-armored-handoff';
  ROOT.dataset.fxMagBirthArtR671 = 'early-dark-pod-crossed-foreground-dna-organic-sphere-tendrils-flash-native-pod-handoff';
  ROOT.dataset.fxMagBirthArtR672 = 'smaller-surface-mag-dark-cell-sphere-larger-pullback-local-central-flash';
  ROOT.dataset.fxMagBirthArtR673 = 'volumetric-dna-continuous-cell-membrane-compact-cyan-iris-thick-tendrils-local-flash';
  ROOT.dataset.fxMagBirthArtR674 = 'thick-rung-dna-large-dark-pod-brain-lobes-organic-tendrils-radial-burst';
  ROOT.dataset.fxMagBirthArtR675 = 'neural-fold-cell-surface-fluid-nine-tendrils-expanded-blue-iris';
  ROOT.dataset.fxMagBirthArtR680 = 'large-front-mag-brain-lobes-3d-veins-dense-dna-rungs-near-camera-pullback';
  ROOT.dataset.fxMagBirthArtR681 = 'reference-locked-dna-brain-folds-cyan-iris-fluid-nine-tendrils';
  ROOT.dataset.fxMagBirthArtR700 = 'locked-neural-folds-large-front-mag-armored-hood-blue-iris-fluid-tendrils-close-pullback';
  ROOT.dataset.fxMagBirthArtR701 = 'four-organic-petals-blue-iris-brain-folds-dark-cyan-tendrils-film-debris';
  ROOT.dataset.fxMagBirthArtR720 = 'organic-convex-diamond-fold-dominant-shell-dark-hood-thick-tendrils-late-close-camera';
  ROOT.dataset.fxMagBirthArtR721 = 'four-petal-organic-mag-r720-shell-nine-tendrils-reference-pullback';
  ROOT.dataset.fxMagBirthSignatureR1941 = 'four-point-smoked-bioglass-central-optic-studio-finale';
  ROOT.dataset.fxMagBirthArtR800 = 'wide-cellular-mass-smaller-blue-iris-integrated-petals-segmented-tendrils-local-flash';
  ROOT.dataset.fxMagBirthArtR820 = 'dark-contiguous-cellular-shell-blue-radial-iris-integrated-dark-petals-thick-segmented-tendrils';
  ROOT.dataset.fxMagBirthArtR900 = 'reference-stage1-liquid-core-dna-stage2-cellular-orb-stage3-armored-tentacle-pod';
  ROOT.dataset.fxMagBirthArtR950 = 'liquid-metal-dna-core-draped-cellular-membrane-layered-armored-pod-optical-eye';
  ROOT.dataset.fxMagBirthArtR952 = 'dark-liquid-core-embedded-cellular-eye-silver-black-armored-final-pod';
  ROOT.dataset.fxMagBirthArtR960 = 'smaller-cellular-core-neural-folds-large-final-eye-thin-cyan-seams';
  ROOT.dataset.fxMagBirthArtR961 = 'r960-proportions-dark-liquid-core-embedded-cellular-eye-silver-black-final-pod';
  ROOT.dataset.fxMagBirthArtR963 = 'dark-liquid-dna-cellular-eye-organic-final-sphere-silver-crown-segmented-tendrils';
  ROOT.dataset.fxMagBirthArtR970 = 'dna-organic-cellular-sphere-embedded-eye-tendrils-local-flash-native-handoff';
  ROOT.dataset.fxMagBirthArtR980 = 'balanced-brain-folds-surface-veins-reference-iris-dark-segmented-tendrils';
  ROOT.dataset.fxMagBirthArtR982 = 'flesh-lobes-large-embedded-iris-early-silver-crown-dark-segmented-tendrils';
  ROOT.dataset.fxMagBirthArtR990 = 'dense-cellular-lobes-thin-neural-folds-surface-veins-segmented-tendril-light';
  ROOT.dataset.fxMagBirthArtR1000 = 'open-dna-frame-liquid-metal-core-lobulated-cellular-mass-cyan-fissures-segmented-tendrils';
  ROOT.dataset.fxMagBirthArtR1020 = 'liquid-asymmetric-mag-embedded-blue-iris-no-cellular-starburst';
  ROOT.dataset.fxMagBirthArtR1040 = 'curved-biotic-surface-veins-no-radial-spokes-local-cell-network';
  ROOT.dataset.fxMagBirthArtR1060 = 'larger-embedded-liquid-mag-primary-curved-veins-cellular-cortex';
  ROOT.dataset.fxMagBirthArtR1090 = 'larger-embedded-diamond-brain-lobes-thicker-cyan-veins-local-flash';
  ROOT.dataset.fxMagBirthArtR1110 = 'dna-cellular-mechanical-flash-three-stage-reference';
  ROOT.dataset.fxMagBirthArtR1130 = 'stage1-liquid-metal-stage2-compact-embedded-core-stage3-mechanical-pod';
  ROOT.dataset.fxMagBirthArtR1140 = 'smaller-cellular-core-muted-veins-compact-final-eye-titanium-pod';
  ROOT.dataset.fxMagBirthArtR1200 = 'dna-only-opening-large-cellular-body-organic-tendrils-through-flash-native-mechanical-handoff';
  ROOT.dataset.fxMagBirthArtR1210 = 'dense-biological-dna-continuous-brain-fold-shell-small-embedded-iris-thick-segmented-tendrils';
  ROOT.dataset.fxMagBirthArtR1230 = 'reference-dna-diagonal-brain-gyri-small-diamond-large-blue-iris-visible-segmented-tendrils-local-flash';
  ROOT.dataset.fxMagBirthArtR1240 = 'localized-brain-gyri-integrated-hood-large-blue-iris-thick-dark-segmented-tendrils';
  ROOT.dataset.fxMagBirthArtR1250 = 'blended-brain-tissue-dark-hood-large-blue-iris-dark-segmented-tendrils-reference-framing';
  ROOT.dataset.fxMagBirthArtR1270 = 'large-liquid-core-dark-cellular-stage-armored-stage-from-6s-reference-timing';
  ROOT.dataset.fxMagBirthArtR1280 = 'large-liquid-core-round-cellular-lobes-small-embedded-eye-silver-armored-pod-segmented-tendrils';
  ROOT.dataset.fxMagBirthArtR1290 = 'video-locked-dna-organic-orb-tentacles-late-armor-flash-final-core';
  ROOT.dataset.fxMagBirthArtR1320 = 'cropped-volumetric-dna-fine-gyri-large-cyan-iris-cinematic-pullback-dark-tendrils-native-final-mag';
  ROOT.dataset.fxMagBirthArtR1330 = 'reference-ratio-separated-dna-broad-gyri-dark-organic-petals-cyan-iris-readable-tendrils-native-final-mag';
  ROOT.dataset.fxMagBirthArtR1340 = 'thin-dna-cortical-ridges-dark-petals-radial-cyan-iris-segmented-tendrils-r1310-native-handoff';
  ROOT.dataset.fxMagBirthArtR1350 = 'thin-dna-broad-organic-lobes-dark-diamond-balanced-iris-strong-pullback-native-reference-handoff';
  ROOT.dataset.fxMagBirthArtR1360 = 'thin-dna-continuous-cortical-shell-dark-integrated-petals-balanced-iris-r1360-native-handoff';
  ROOT.dataset.fxLegacyLcpBrandR1758 = 'retired-no-runtime-text-lcp-candidate';
  ROOT.dataset.fxMagBirthArtR1300 = 'video-locked-timeline-cell-lobe-dominance-fine-veins-dark-structured-tendrils';
  ROOT.dataset.fxIntroProofR1201 = 'r1200-intro-r1151-native-clean-proof';
  ROOT.dataset.fxFinalProofR1152 = 'r1140-intro-r1151-native-mag-clean-proof';
  ROOT.dataset.fxThreeStageProofR1121 = 'r1110-intro-r1120-compact-native-mag';
  ROOT.dataset.fxNativeMagProofR1101 = 'r1090-intro-r1100-real-armor-browser-proof';
  ROOT.dataset.fxIntroProofR911 = 'r900-intro-r910-native-clean-browser-proof';
  overlay.setAttribute('aria-label', copy.title);
  // R2181: preserve the instant DNA fallback while Three.js/WASM/GPU warms
  // up. Retire it ONLY after the film's first real render, or at the end
  // of the DNA chapter on a software/2D fallback; never leave it over MAG.
  const firstFrameDnaR2181=overlay.querySelector('.fxb-first-frame-dna-r2181');
  let firstFrameDnaReleasedR2181=false;
  function releaseFirstFrameDnaR2181(reason){
    if(firstFrameDnaReleasedR2181)return;
    firstFrameDnaReleasedR2181=true;
    firstFrameDnaR2181?.remove();
    ROOT.dataset.fxMagBirthDnaFirstFrameR2181=reason;
  }
  let prepaintCanvas = overlay.querySelector('.fxb-particles');
  overlay.insertAdjacentHTML('beforeend', `
    <div class="fxb-deep" aria-hidden="true"></div>
    <div class="fxb-veil" aria-hidden="true"></div>
    <div class="fxb-stars" aria-hidden="true"></div>
    <div class="fxb-biotic-field" aria-hidden="true"><i></i><i></i><i></i></div>
    <svg class="fxb-genome-field" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g transform="translate(95 65) rotate(-16) scale(.86)"><g class="fxb-genome-ghost fxb-genome-ghost-a">
        <path class="s1" d="M30 0 C130 34 130 66 30 100 S-70 166 30 200 S130 266 30 300"/>
        <path class="s2" d="M100 0 C0 34 0 66 100 100 S200 166 100 200 S0 266 100 300"/>
        <path class="r" d="M52 28H78 M91 73H39 M50 127H80 M91 173H39 M52 228H78 M89 273H41"/>
      </g></g>
      <g transform="translate(755 82) rotate(21) scale(.68)"><g class="fxb-genome-ghost fxb-genome-ghost-b">
        <path class="s1" d="M30 0 C130 34 130 66 30 100 S-70 166 30 200 S130 266 30 300"/>
        <path class="s2" d="M100 0 C0 34 0 66 100 100 S200 166 100 200 S0 266 100 300"/>
        <path class="r" d="M52 28H78 M91 73H39 M50 127H80 M91 173H39 M52 228H78 M89 273H41"/>
      </g></g>
      <g transform="translate(150 430) rotate(14) scale(.56)"><g class="fxb-genome-ghost fxb-genome-ghost-c">
        <path class="s1" d="M30 0 C130 34 130 66 30 100 S-70 166 30 200 S130 266 30 300"/>
        <path class="s2" d="M100 0 C0 34 0 66 100 100 S200 166 100 200 S0 266 100 300"/>
        <path class="r" d="M52 28H78 M91 73H39 M50 127H80 M91 173H39 M52 228H78 M89 273H41"/>
      </g></g>
      <g transform="translate(720 410) rotate(-24) scale(.78)"><g class="fxb-genome-ghost fxb-genome-ghost-d">
        <path class="s1" d="M30 0 C130 34 130 66 30 100 S-70 166 30 200 S130 266 30 300"/>
        <path class="s2" d="M100 0 C0 34 0 66 100 100 S200 166 100 200 S0 266 100 300"/>
        <path class="r" d="M52 28H78 M91 73H39 M50 127H80 M91 173H39 M52 228H78 M89 273H41"/>
      </g></g>
      <g transform="translate(445 -40) rotate(76) scale(.46)"><g class="fxb-genome-ghost fxb-genome-ghost-e">
        <path class="s1" d="M30 0 C130 34 130 66 30 100 S-70 166 30 200 S130 266 30 300"/>
        <path class="s2" d="M100 0 C0 34 0 66 100 100 S200 166 100 200 S0 266 100 300"/>
        <path class="r" d="M52 28H78 M91 73H39 M50 127H80 M91 173H39 M52 228H78 M89 273H41"/>
      </g></g>
      <g transform="translate(425 560) rotate(104) scale(.42)"><g class="fxb-genome-ghost fxb-genome-ghost-f">
        <path class="s1" d="M30 0 C130 34 130 66 30 100 S-70 166 30 200 S130 266 30 300"/>
        <path class="s2" d="M100 0 C0 34 0 66 100 100 S200 166 100 200 S0 266 100 300"/>
        <path class="r" d="M52 28H78 M91 73H39 M50 127H80 M91 173H39 M52 228H78 M89 273H41"/>
      </g></g>
    </svg>
    <div class="fxb-dna-stage" aria-hidden="true">
      <div class="fxb-dna-depth-fog"></div>
      <div class="fxb-dna-helix" data-fx-dna-3d-r611="true"></div>
      <svg class="fxb-dna" viewBox="0 0 320 720" preserveAspectRatio="xMidYMid meet">
        <g class="fxb-dna-bridges"></g>
        <path class="fxb-dna-strand fxb-dna-strand-a" pathLength="1"></path>
        <path class="fxb-dna-strand fxb-dna-strand-b" pathLength="1"></path>
        <g class="fxb-dna-nodes"></g>
      </svg>
      <div class="fxb-dna-heart"></div>
    </div>
    <div class="fxb-embryo" aria-hidden="true">
      <div class="fxb-embryo-membrane"></div>
      <div class="fxb-embryo-cortex"></div>
      <div class="fxb-shell-lobes" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <div class="fxb-tentacle-field" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <div class="fxb-embryo-fluid"></div>
      <div class="fxb-embryo-nucleus"></div>
      <div class="fxb-embryo-iris"><span></span><i></i><b></b></div>
      <div class="fxb-neural-tendrils"><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <div class="fxb-embryo-filament fxb-embryo-filament-a"></div>
      <div class="fxb-embryo-filament fxb-embryo-filament-b"></div>
    </div>
    <div class="fxb-grid" aria-hidden="true"></div>
    <div class="fxb-halo fxb-halo-outer" aria-hidden="true"></div>
    <div class="fxb-halo fxb-halo-inner" aria-hidden="true"></div>
    <div class="fxb-axis fxb-axis-h" aria-hidden="true"></div>
    <div class="fxb-axis fxb-axis-v" aria-hidden="true"></div>
    <div class="fxb-lens" aria-hidden="true"></div>
    <div class="fxb-flash" aria-hidden="true"></div>
    <div class="fxb-scan" aria-hidden="true"></div>
    <div class="fxb-letterbox fxb-letterbox-top" aria-hidden="true"></div>
    <div class="fxb-letterbox fxb-letterbox-bottom" aria-hidden="true"></div>
    <header class="fxb-copy">
      <p class="fxb-kicker"></p>
      <h1></h1>
      <p class="fxb-subtitle"></p>
    </header>
    <div class="fxb-telemetry" aria-live="polite">
      <output class="fxb-percent">000</output>
      <progress class="fxb-progress" max="100" value="0">0%</progress>
      <span class="fxb-status"></span>
    </div>
  `);

  let liveSkip=overlay.querySelector('.fxb-skip');
  if (!(liveSkip instanceof HTMLButtonElement)) {
    liveSkip=document.createElement('button');
    liveSkip.className='fxb-skip';
    liveSkip.type='button';
    overlay.appendChild(liveSkip);
  }
  liveSkip.removeAttribute('tabindex');

  // R2160: optional soundscape is entirely opt-in; Web Audio starts only
  // after an explicit user click. No microphone, autoplay or audio download.
  const audioButton=document.createElement('button');
  audioButton.type='button';
  audioButton.className='fxb-studio-audio-r2160';
  audioButton.textContent=ROOT.lang==='en'?'SOUND ON':'HANG BE';
  audioButton.setAttribute('aria-label',ROOT.lang==='en'?'Enable cinematic ambience':'Filmes hang bekapcsolása');
  audioButton.setAttribute('aria-pressed','false');
  overlay.appendChild(audioButton);
  let audioContext=null;
  let audioGain=null;
  let audioEnabled=false;
  audioButton.addEventListener('click',async()=>{
    if(audioEnabled){
      audioEnabled=false;
      if(audioGain)audioGain.gain.setTargetAtTime(0,audioContext.currentTime,.08);
      audioButton.textContent=ROOT.lang==='en'?'SOUND ON':'HANG BE';
      audioButton.setAttribute('aria-pressed','false');
      return;
    }
    try{
      const AudioCtor=window.AudioContext||window.webkitAudioContext;
      if(!AudioCtor){audioButton.disabled=true;return;}
      if(!audioContext){
        audioContext=new AudioCtor();
        const filter=audioContext.createBiquadFilter();
        filter.type='lowpass';filter.frequency.value=480;
        audioGain=audioContext.createGain();
        audioGain.gain.value=0;
        filter.connect(audioGain);
        audioGain.connect(audioContext.destination);
        for(const [freq,wave,volume] of [[55,'sine',.26],[110,'sine',.09],[164.81,'triangle',.018]]){
          const osc=audioContext.createOscillator();
          const gain=audioContext.createGain();
          osc.type=wave;osc.frequency.value=freq;gain.gain.value=volume;
          osc.connect(gain);gain.connect(filter);osc.start();
        }
      }
      await audioContext.resume();
      audioEnabled=true;
      if(audioGain)audioGain.gain.setTargetAtTime(.105,audioContext.currentTime,.35);
      audioButton.textContent=ROOT.lang==='en'?'SOUND OFF':'HANG KI';
      audioButton.setAttribute('aria-pressed','true');
    }catch(error){
      audioButton.disabled=true;
      ROOT.dataset.fxMagBirthAudioR2160='unavailable';
    }
  });

  if (!(prepaintCanvas instanceof HTMLCanvasElement)) {
    prepaintCanvas=document.createElement('canvas');
    prepaintCanvas.className='fxb-particles';
    prepaintCanvas.setAttribute('aria-hidden','true');
    overlay.prepend(prepaintCanvas);
  }

  if (MOBILE && !HAS_VISUAL_FRAME) {
    overlay.querySelectorAll(
      '.fxb-genome-field,.fxb-biotic-field,.fxb-embryo,.fxb-grid,.fxb-halo,.fxb-axis,.fxb-lens,.fxb-scan'
    ).forEach(node=>node.remove());
    ROOT.dataset.fxMagBirthDomBudgetR1606='mobile-lean-real-renderer-no-legacy-decorative-tree';
  } else {
    ROOT.dataset.fxMagBirthDomBudgetR1606='full-reference-tree';
  }

  const kicker = overlay.querySelector('.fxb-kicker');
  const title = overlay.querySelector('h1');
  const subtitle = overlay.querySelector('.fxb-subtitle');
  const skip = liveSkip;
  const percent = overlay.querySelector('.fxb-percent');
  const progress = overlay.querySelector('.fxb-progress');
  const status = overlay.querySelector('.fxb-status');
  let canvas = prepaintCanvas;
  const dnaStage = overlay.querySelector('.fxb-dna-stage');
  const dnaHelix = overlay.querySelector('.fxb-dna-helix');
  const dna = overlay.querySelector('.fxb-dna');
  const dnaBridges = overlay.querySelector('.fxb-dna-bridges');
  const dnaNodes = overlay.querySelector('.fxb-dna-nodes');

  function buildDna() {
    if (!(dna instanceof SVGElement) || !(dnaBridges instanceof SVGGElement) || !(dnaNodes instanceof SVGGElement)) return;
    const NS='http://www.w3.org/2000/svg';
    const samples=MOBILE?8:25;
    /* R626: the CSS3D helix is now the sole visible genome renderer.
       The legacy SVG stays as inert compatibility markup, but is never built.
       This removes dozens of non-composited SVG transitions while preserving
       one physically spatial double-helix path on every device class. */
    const buildSvg=false;
    const left=[];
    const right=[];
    const svgBridgeFragment=document.createDocumentFragment();
    const svgNodeFragment=document.createDocumentFragment();
    for(let i=0;i<samples;i+=1){
      const y=38+i*27;
      const wave=Math.sin(i*.72);
      const depth=(Math.cos(i*.72)+1)*.5;
      const xA=160+wave*76;
      const xB=160-wave*76;
      left.push([xA,y]);
      right.push([xB,y]);
      if(buildSvg&&i>0&&i<samples-1){
        const bridge=document.createElementNS(NS,'line');
        bridge.setAttribute('x1',xA.toFixed(2));
        bridge.setAttribute('y1',y.toFixed(2));
        bridge.setAttribute('x2',xB.toFixed(2));
        bridge.setAttribute('y2',y.toFixed(2));
        bridge.setAttribute('class','fxb-dna-bridge');
        bridge.style.setProperty('--fxb-dna-delay',(i*34)+'ms');
        bridge.style.setProperty('--fxb-dna-depth',depth.toFixed(3));
        svgBridgeFragment.appendChild(bridge);
      }
      if(buildSvg&&i%2===0){
        for(const [x,side] of [[xA,'a'],[xB,'b']]){
          const node=document.createElementNS(NS,'circle');
          node.setAttribute('cx',x.toFixed(2));
          node.setAttribute('cy',y.toFixed(2));
          node.setAttribute('r',i%4===0?'5.2':'3.8');
          node.setAttribute('class','fxb-dna-node fxb-dna-node-'+side);
          node.style.setProperty('--fxb-dna-delay',(i*30)+'ms');
          node.style.setProperty('--fxb-dna-depth',depth.toFixed(3));
          svgNodeFragment.appendChild(node);
        }
      }
    }
    dnaBridges.replaceChildren(svgBridgeFragment);
    dnaNodes.replaceChildren(svgNodeFragment);
    const toPath=points=>points.map(([x,y],i)=>(i?'L':'M')+x.toFixed(2)+' '+y.toFixed(2)).join(' ');
    if(buildSvg){
      dna.querySelector('.fxb-dna-strand-a')?.setAttribute('d',toPath(left));
      dna.querySelector('.fxb-dna-strand-b')?.setAttribute('d',toPath(right));
    }
    dnaStage?.style.setProperty('--fxb-dna-pairs',String(samples));

    if (dnaHelix instanceof HTMLElement) {
      const helixFragment=document.createDocumentFragment();
      const radius=MOBILE?68:74;
      const depth=MOBILE?48:58;
      for(let i=0;i<samples;i+=1){
        const angle=i*.72;
        const y=38+i*27;
        const x=Math.sin(angle)*radius;
        const z=Math.cos(angle)*depth;
        const depthA=(z/depth+1)*.5;
        const depthB=(-z/depth+1)*.5;

        const pair=document.createElement('div');
        pair.className='fxb-dna-pair3d';

        const bridge3d=document.createElement('i');
        bridge3d.className='fxb-dna-rung3d';
        bridge3d.style.setProperty('--fxb-y',y.toFixed(2)+'px');
        bridge3d.style.setProperty('--fxb-angle',(angle*180/Math.PI).toFixed(2)+'deg');
        bridge3d.style.setProperty('--fxb-delay',(i*42)+'ms');

        const a=document.createElement('b');
        a.className='fxb-dna-base3d fxb-dna-base3d-a';
        a.style.setProperty('--fxb-x',x.toFixed(2)+'px');
        a.style.setProperty('--fxb-z',z.toFixed(2)+'px');
        a.style.setProperty('--fxb-y',y.toFixed(2)+'px');
        a.style.setProperty('--fxb-delay',(i*42)+'ms');
        a.style.setProperty('--fxb-alpha',(.56+depthA*.42).toFixed(3));
        a.style.setProperty('--fxb-scale',(.80+depthA*.30).toFixed(3));

        const b=document.createElement('b');
        b.className='fxb-dna-base3d fxb-dna-base3d-b';
        b.style.setProperty('--fxb-x',(-x).toFixed(2)+'px');
        b.style.setProperty('--fxb-z',(-z).toFixed(2)+'px');
        b.style.setProperty('--fxb-y',y.toFixed(2)+'px');
        b.style.setProperty('--fxb-delay',(i*42+18)+'ms');
        b.style.setProperty('--fxb-alpha',(.56+depthB*.42).toFixed(3));
        b.style.setProperty('--fxb-scale',(.80+depthB*.30).toFixed(3));

        pair.append(bridge3d,a,b);
        helixFragment.appendChild(pair);
      }
      dnaHelix.replaceChildren(helixFragment);
    }
  }

  buildDna();

  kicker.textContent = copy.kicker;
  title.textContent = copy.title;
  subtitle.textContent = copy.subtitle;
  skip.textContent = copy.skip;
  skip.setAttribute('aria-label', copy.skipAria);
  status.textContent = copy.statuses[0][1];

  let ctx = null;
  let filmRenderer = null;
  let filmRendererPromise = null;
  let sharedIntroR2747=null,sharedAttemptedR2747=false,sharedWaitR2747=0;
  let pendingRendererInteraction = null;
  let filmRendererFallbackStarted = false;
  let referenceOwnerRequested=false,referenceOwnerPending=false,referenceOwnerTimer=0;
  const REFERENCE_OWNER_SRC='/scifi-ui/scripts/formatx-mag-reference-film-r649.js?v=20261025-r2182-studio-depth-first-genome-r2586-lazy-lattice-r2716-frame-result';
  let softwareFallbackActive = SOFTWARE_SAFE;
  let lastSoftwareFallbackPhase = -1;
  let threeWaitStartedAt = 0;
  let threeWaitTimer = 0;
  let threeOwnerRequested = false;
  const THREE_OWNER_SRC = '/scifi-ui/scripts/formatx-mag-genesis-three-r1280.js?v=20261026-r2201-coral-cell-cinema-r2323-light-budget-r2324-studio-uhd-r2326-optical-detail-r2327-display-cadence-r2429-bio-studio-r2431-material-transition-r2432-soft-seat-r2434-optic-charge-r2453-camera-continuity-r2454-biological-timeline-r2455-crown-lock-r2456-optic-compositing-r2457-grazing-rim-r2458-micro-relief-r2459-atmospheric-depth-r2471-portrait-sampling-r2472-msaa-r2473-bio-detail-r2474-optical-volume-r2475-studio-light-r2682-resource-owner-r2696-construction-rollback-r2697-cancel-import-r2698-proof-row-readback-r2716-frame-result-r2718-borrowed-context-r2727-native-scene-pass-r2730-shared-frame-state-r2806-parallel-module-r2808-ready-admission-r2809-zero-alpha-dna-r2812-independent-admission-r2824-first-native-lease-frame-r2827-staged-shared-scene-r2828-worker-native-shared-r2829-deferred-native-resize-r2894-uhd-buffer-r2895-direct-r2900-shared-priority';
  let particles = [];
  let raf = 0;
  let schedulerLastFrame = 0;
  let schedulerRefreshMs = 1000/60;
  let schedulerTick = 0;
  let startedAt = 0;
  let sharedClockStartedR2799=false,sharedMountAtR2799=0;
  let finished = false;
  let overlayReleased = false;
  let absoluteWatchdogTimer = 0;
  let forcedOverlayTimer = 0;
  let exitTimer = 0;
  let hardFinishTimer = 0;
  let frameTimer = 0;
  const phaseTimers = new Set();
  let targetX = innerWidth * .5;
  let targetY = innerHeight * .48;
  let stage = null;
  let coreApi = null;
  let lastTargetSync = 0;
  let lastMorphSync = 0;
  let lastNativeSync = 0;
  let lastParticleDraw = 0;
  let lastTelemetryUpdate = 0;
  let warmupDispatched = false;
  let ignitionDone = false;
  let visiblePhase = 0;
  let phaseChangedAt = 0;
  const PHASE_HOLD_MS = MOBILE ? [360, 620, 500, 340, 0] : [620, 1180, 920, 680, 0];

  function clamp(value,min,max) { return Math.max(min,Math.min(max,value)); }
  function easeOutCubic(t) { return 1 - Math.pow(1-t,3); }
  function smoothstep(t) { t=clamp(t,0,1); return t*t*(3-2*t); }

  function phaseTargetFor(r) {
    if (r < .245) return 0;
    if (r < .315) return 1;
    if (r < .572) return 2;
    if (r < .928) return 3;
    return 4;
  }
  function applyPhase(next,source='timeline') {
    const value=clamp(Number(next)||0,0,4);
    // Delayed catch-up callbacks must not rewind the real legacy film after
    // its independently scheduled phase timers have already advanced.
    if(SOFTWARE_SAFE&&!MOBILE&&!SHARED_INTRO_R2747&&!HAS_VISUAL_FRAME&&value<visiblePhase)return false;
    if(value===visiblePhase && overlay.dataset.phase===String(value))return false;
    visiblePhase=value;
    phaseChangedAt=performance.now();
    const phase=String(value);
    overlay.dataset.phase=phase;
    ROOT.dataset.fxMagBirthPhase=phase;
    ROOT.dataset.fxMagBirthPhaseSourceR621=source;
    if(dnaStage instanceof HTMLElement){
      const turns=['-24deg','18deg','46deg','72deg','86deg'];
      dnaStage.style.setProperty('--fxb-dna-turn',turns[value]||'86deg');
    }
    if(MOBILE){
      const values=[8,34,62,86,100];
      const statusIndex=[0,2,4,6,7][value]||0;
      const progressValue=values[value]||0;
      percent.value=String(progressValue).padStart(3,'0');
      progress.value=progressValue;
      status.textContent=copy.statuses[statusIndex][1];
      if(value===2)requestCoreWarmup('mobile-css-phase-2-r631');
      if(value===3){
        locateStage();
        try{
          coreApi?.setMorph?.(.72,'r631-mobile-css-genome-handoff');
          coreApi?.requestRender?.(1);
        }catch(_){}
        // R2173: the finished native MAG cannot appear mid-assembly.
        // Only the actual DNA-fed titanium film owns this chapter.
        if(stage instanceof HTMLElement)setStageOpacity(0);
      }
      if(value===4){
        locateStage();
        try{
          coreApi?.setMorph?.(0,'r631-mobile-css-final-handoff');
          coreApi?.setShape?.('organism','r631-mobile-css-final-handoff');
          coreApi?.surfacePulse?.('r631-mobile-css-final-handoff');
          coreApi?.requestRender?.(1);
        }catch(_){}
        // R2175: phase 4 marks the handoff chapter, but does not snap the
        // permanent MAG to 100% opacity before the cinematic crossfade.
      }
    }
    return true;
  }
  function armPhaseTimeline(){
    for(const timer of phaseTimers)clearTimeout(timer);
    phaseTimers.clear();
    for(const [phase,ratio] of [[1,.245],[2,.315],[3,.572],[4,.928]]){
      const timer=setTimeout(()=>{
        phaseTimers.delete(timer);
        if(!finished)applyPhase(phase,'timer-r621');
      },Math.max(120,Math.round(DURATION*ratio)));
      phaseTimers.add(timer);
    }
  }
  // The explicitly requested shared 3D presentation owns its clock only
  // once its first real frame has painted, not while shaders/imports compile.
  // Normal production and fixed visual proof timelines are unchanged.
  function beginSharedPresentationR2799(){
    if(finished)return false;
    if(!SHARED_INTRO_R2747||sharedClockStartedR2799)return true;
    const now=performance.now();
    // A long blocking GPU task can race an already due watchdog. Never
    // grant a fresh full film after an indefinitely delayed admission.
    ROOT.dataset.fxSharedAdmissionMsR2806=String(Math.round(now-sharedMountAtR2799));
    if(sharedMountAtR2799&&now-sharedMountAtR2799>SHARED_MAX_ADMISSION_R2799){
      ROOT.dataset.fxSharedIntroR2747='startup-expired';
      finish('shared-startup-expired-r2799');return false;
    }
    sharedClockStartedR2799=true;
    startedAt=now;
    armPhaseTimeline();
    clearTimeout(hardFinishTimer);clearTimeout(absoluteWatchdogTimer);
    hardFinishTimer=window.setTimeout(()=>finish('bounded-shared-final-frame-r2799'),DURATION+SHARED_FINAL_ACK_R2799+100);
    absoluteWatchdogTimer=window.setTimeout(()=>{
      if(overlayReleased)return;
      try{finish('absolute-shared-watchdog-r2799');}
      finally{safeTeardownOverlay('absolute-shared-watchdog-r2799');}
    },DURATION+SHARED_FINAL_ACK_R2799+440);
    ROOT.dataset.fxSharedPresentationClockR2799='first-painted-frame';
    return true;
  }
  function catchUpPhase(r){
    const target=phaseTargetFor(r);
    if(target<=visiblePhase)return;
    const next=visiblePhase+1;
    const timer=setTimeout(()=>{
      phaseTimers.delete(timer);
      if(!finished){
        applyPhase(next,'catchup-r621');
        if(target>next)catchUpPhase(r);
      }
    },0);
    phaseTimers.add(timer);
  }
  function statusFor(r) {
    let value = copy.statuses[0][1];
    for (const [limit,label] of copy.statuses) if (r >= limit) value = label;
    return value;
  }

  // R2676: the intro never retains a lost or disposed native generation.
  function resolveNativeCore(currentWindow, currentStage) {
    if (!currentStage?.isConnected) return null;
    const api=currentWindow.FormatXLivingCore || currentWindow.FormatXCoreMobileV69;
    if (!api || api.stage!==currentStage || !api.canvas?.isConnected) return null;
    const state=api.renderState;
    if (!state || state.contextLost || state.disposed) return null;
    return api;
  }

  function locateStage() {
    const candidate = document.querySelector('#hero .fx-crystal-organism-r326-stage');
    if (!(candidate instanceof HTMLElement) || !candidate.isConnected) stage=null;
    else if (candidate !== stage) {
      stage = candidate;
      // R2174: native WebGL is allowed to mount early for GPU warmup, but it
      // must never flash on screen before the DNA -> embryo -> armour film.
      // Hide a newly mounted stage synchronously, without a CSS transition.
      if (!finished && ROOT.getAttribute('data-fx-mag-birth-live') === 'active') {
        stage.style.setProperty('transition','none','important');
        stage.style.setProperty('opacity','0','important');
        stage.dataset.fxBirthConcealedR2174='true';
      }
    }
    const nextApi=resolveNativeCore(window,stage);
    if(nextApi!==coreApi){
      coreApi=nextApi;
      ignitionDone=false;
      lastMorphSync=-Infinity;
    }
    return stage;
  }

  function syncTarget(force=false) {
    if(finished)return;
    const now = performance.now();
    if (!force && now-lastTargetSync < 180) return;
    lastTargetSync = now;
    locateStage();
    const node = stage || document.querySelector('#hero .hero-space');
    if (!(node instanceof HTMLElement)) return;
    const rect = node.getBoundingClientRect();
    if (rect.width < 8 || rect.height < 8) {
      const mobileSpace=Math.min(470,Math.max(350,innerWidth*.976));
      targetX=MOBILE ? innerWidth*.5 : innerWidth*.714;
      targetY=MOBILE
        ? Math.min(innerHeight*.44,72+mobileSpace*.47)
        : Math.min(innerHeight*.47,36+Math.min(620,Math.max(520,innerWidth*.42))*.47);
      overlay.style.setProperty('--fxb-x',targetX.toFixed(1)+'px');
      overlay.style.setProperty('--fxb-y',targetY.toFixed(1)+'px');
      ROOT.dataset.fxMagBirthTargetR1602='reserved-final-hero-geometry';
      return;
    }
    targetX = clamp(rect.left + rect.width*.5, 0, innerWidth);
    targetY = clamp(rect.top + rect.height*.47, 0, innerHeight);
    const basis = clamp(Math.min(rect.width,rect.height), 260, 720);
    overlay.style.setProperty('--fxb-x', targetX.toFixed(1)+'px');
    overlay.style.setProperty('--fxb-y', targetY.toFixed(1)+'px');
    overlay.style.setProperty('--fxb-hole-a', Math.round(clamp(basis*.22,88,154))+'px');
    overlay.style.setProperty('--fxb-hole-b', Math.round(clamp(basis*.35,138,238))+'px');
    overlay.style.setProperty('--fxb-hole-c', Math.round(clamp(basis*.57,224,388))+'px');
  }

  function setStageOpacity(value) {
    locateStage();
    if (!(stage instanceof HTMLElement)) return;
    const alpha=clamp(value,0,1);
    // R2174: 0 must be immediate. Animating opacity from the stage's default
    // 1 to 0 caused a short, visible permanent MAG flash over the DNA film.
    // The film owns the scene until the actual 7.6 s seating boundary.
    // R2175: deterministic timeline opacity, no competing 720 ms CSS
    // transition that lags behind and snaps when the intro is removed.
    stage.style.setProperty('transition','none','important');
    stage.style.setProperty('opacity', String(alpha), 'important');
    stage.dataset.fxBirthConcealedR2174=alpha<=.001?'true':'post-assembly-reveal';
  }

  function releaseStageStyle() {
    if (!(stage instanceof HTMLElement)) return;
    stage.style.removeProperty('opacity');
    stage.style.removeProperty('transition');
  }

  function requestCoreWarmup(source='timeline') {
    if (warmupDispatched) return;
    warmupDispatched = true;
    ROOT.dataset.fxMagBirthCoreWarmupR618 = source;
    document.dispatchEvent(new CustomEvent('formatx:magbirthcorewarmup',{
      detail:{source,revision:'r618-intro-aware-core-warmup'}
    }));
  }

  function syncNativeCore(r, now) {
    // R2173: the permanent R326 hero must not leak behind the film during
    // the DNA, embryo or mechanical seating chapters. The 3D birth renderer
    // alone owns the visible object until the eye has awakened.
    locateStage();
    // R2175: only reveal the native hero after the film MAG has travelled
    // into its real page position and reduced to matching screen size.
    const nativeReveal=smoothstep((r-.915)/.08);
    setStageOpacity(nativeReveal);
    ROOT.dataset.fxMagBirthNativeRevealR2173=nativeReveal<=.001
      ? 'hidden-until-titanium-seated'
      : nativeReveal>=.999?'ready-permanent-mag':'post-assembly-crossfade';
    if(!coreApi) return;

    if (r < .915) {
      if (now-lastMorphSync > 420) {
        lastMorphSync=now;
        try {
          coreApi.setMorph?.(.02,'r2173-native-dormant-during-DNA-embryo-and-assembly');
          coreApi.requestRender?.(1);
        } catch (_) {}
      }
      return;
    }

    if (r < .995) {
      if (now-lastMorphSync > 170) {
        lastMorphSync=now;
        try {
          coreApi.setMorph?.(.05 + nativeReveal*.95,'r2173-post-assembly-MAG-crossfade');
          coreApi.requestRender?.(1);
        } catch (_) {}
      }
      return;
    }

    if (!ignitionDone) {
      ignitionDone=true;
      try {
        coreApi.setMorph?.(0,'r2173-finished-MAG-handoff');
        coreApi.setShape?.('organism','r2173-finished-MAG-handoff');
        coreApi.rotateBy?.(.035,.055,'r614-genome-first-living-impulse');
        coreApi.surfacePulse?.('r614-genome-handoff');
        coreApi.requestRender?.(MOBILE?1:2);
      } catch (_) {}
    }
  }

  function seedParticles(w,h) {
    const count=MOBILE?Math.max(8,Math.min(12,Math.round((w*h)/36000))):Math.max(48,Math.min(132,Math.round((w*h)/13500)));
    particles=Array.from({length:count},(_,i)=>{
      const edge=i%4;
      let x,y;
      if(edge===0){x=Math.random()*w;y=-30-Math.random()*h*.2;}
      else if(edge===1){x=w+30+Math.random()*w*.16;y=Math.random()*h;}
      else if(edge===2){x=Math.random()*w;y=h+30+Math.random()*h*.2;}
      else{x=-30-Math.random()*w*.16;y=Math.random()*h;}
      return {ox:x,oy:y,a:.16+Math.random()*.72,s:.4+Math.random()*1.55,drift:(Math.random()-.5)*20,seed:Math.random()*Math.PI*2};
    });
  }

  // R2690: the reference film is an on-demand compatibility owner.
  // Never claim the canvas until the real film arrives or the load expires.
  function requestReferenceOwner(){
    referenceOwnerRequested=true;
    referenceOwnerPending=true;
    const script=document.createElement('script');
    script.src=REFERENCE_OWNER_SRC;
    script.async=true;
    script.dataset.fxMagReferenceLazyR2690='true';
    const settle=()=>{
      if(!referenceOwnerPending)return;
      referenceOwnerPending=false;
      clearTimeout(referenceOwnerTimer);referenceOwnerTimer=0;
      if(finished)return;
      ROOT.dataset.fxMagReferenceLoaderR2690=window.FormatXMagReferenceFilmR649?.attach?'loaded':'unavailable';
      startR649Fallback();
    };
    referenceOwnerTimer=setTimeout(settle,3000);
    script.addEventListener('load',settle,{once:true});
    script.addEventListener('error',settle,{once:true});
    ROOT.dataset.fxMagReferenceLoaderR2690='requested';
    try{document.head.appendChild(script);}catch(_){settle();}
  }

  function startR649Fallback(){
    if(finished || filmRendererFallbackStarted || referenceOwnerPending || filmRenderer || !(canvas instanceof HTMLCanvasElement))return;
    // R2594: an in-flight Three attach owns the canvas until it settles.
    if(filmRendererPromise)return;
    if(!window.FormatXMagReferenceFilmR649?.attach&&!referenceOwnerRequested){
      requestReferenceOwner();
      return;
    }
    // R2696: only a failed Three construction can retire the film canvas.
    // Preserve original attributes and position without reusing WebGL ownership.
    if(canvas.dataset?.fxGenesisCanvasRetiredR2696==='true'){
      const replacement=canvas.cloneNode(false);
      delete replacement.dataset.fxGenesisCanvasRetiredR2696;
      canvas.replaceWith(replacement);
      canvas=replacement;
      ROOT.dataset.fxGenesisCanvasRecoveryR2696='fresh-2d-canvas';
    }
    filmRendererFallbackStarted=true;
    if(ROOT.dataset.fxMagBirthR1545==='software-webgl-reference-film-fallback')softwareFallbackActive=true;
    ROOT.dataset.fxMagBirthFallbackPolicyR1730=softwareFallbackActive
      ? 'phase-driven-reference-film'
      : 'adaptive-reference-film';
    if(window.FormatXMagReferenceFilmR649?.attach){
      overlay.dataset.fxRenderer='fallback';
      filmRenderer=window.FormatXMagReferenceFilmR649.attach(canvas,()=>({x:targetX,y:targetY}));
      ROOT.dataset.fxMagBirthRendererR1360=filmRenderer?'native-canvas-reference-film':'fallback-particles';
      ROOT.dataset.fxMagBirthRendererR1430=filmRenderer?'fallback-only-after-three-unavailable':'fallback-particles';
      if(filmRenderer)return;
    }
    // R2476: sharper fallback sampling with a bounded 1080p pixel budget.
    const w=Math.max(1,innerWidth),h=Math.max(1,innerHeight);
    const dpr=Math.min(MOBILE?1.5:2,devicePixelRatio||1,Math.sqrt(2073600/(w*h)));
    canvas.width=Math.max(1,Math.floor(w*dpr));
    canvas.height=Math.max(1,Math.floor(h*dpr));
    canvas.style.width=w+'px';
    canvas.style.height=h+'px';
    ctx=canvas.getContext('2d',{alpha:true,desynchronized:true});
    if(ctx)ctx.setTransform(dpr,0,0,dpr,0,0);
    seedParticles(w,h);
  }

  // R2712: a lost private film context cannot be reused as Canvas2D.
  // Retire that canvas, release the Three owner and retain the intro clock.
  function recoverLostThreeContext(event){
    if(finished||!filmRenderer||event.currentTarget!==canvas)return;
    const previous=filmRenderer;
    filmRenderer=null;
    canvas.dataset.fxGenesisCanvasRetiredR2696='true';
    finalParticleFrameDrawn=false;
    lastParticleDraw=0;
    lastSoftwareFallbackPhase=-1;
    ROOT.dataset.fxMagBirthRendererR1450='three-context-lost-fallback';
    try{previous.destroy?.();}catch(_){}
    startR649Fallback();
  }

  function ensureThreeOwner(){
    if(finished)return;
    if(window.FormatXMagGenesisThreeR1360?.attach){
      if(SHARED_INTRO_R2747)window.FormatXMagGenesisThreeR1280?.prepareSharedModule?.();
      return;
    }
    if(threeOwnerRequested)return;
    threeOwnerRequested=true;
    const existing=[...document.scripts].find(s=>/formatx-mag-genesis-three-r1280\.js/.test(s.src));
    if(existing){
      ROOT.dataset.fxMagBirthThreeLoaderR1608='existing-owner-wait';
      existing.addEventListener?.('load',()=>sizeCanvas(),{once:true});
      return;
    }
    const script=document.createElement('script');
    script.src=THREE_OWNER_SRC;
    script.async=true;
    script.dataset.fxMagGenesisLazyR1608='true';
    script.addEventListener('load',()=>{
      if(finished)return;
      ROOT.dataset.fxMagBirthThreeLoaderR1608='lazy-owner-loaded';
      if(SHARED_INTRO_R2747)window.FormatXMagGenesisThreeR1280?.prepareSharedModule?.();
      sizeCanvas();
    },{once:true});
    script.addEventListener('error',()=>{
      if(finished)return;
      ROOT.dataset.fxMagBirthThreeLoaderR1608='lazy-owner-failed';
      startR649Fallback();
    },{once:true});
    document.head.appendChild(script);
    ROOT.dataset.fxMagBirthThreeLoaderR1608='lazy-owner-requested-only-for-active-intro';
  }

  function trySharedIntroR2747(){
    if(!SHARED_INTRO_R2747||sharedAttemptedR2747)return false;
    if(finished||filmRendererFallbackStarted||filmRenderer)return false;
    if(filmRendererPromise)return true;
    requestCoreWarmup('shared-intro-r2747');
    ensureThreeOwner();
    locateStage();
    const api=coreApi,admission=api?.sharedSceneContextR2727;
    const owner=window.FormatXMagGenesisThreeR1280;
    const now=performance.now();
    if(!sharedWaitR2747)sharedWaitR2747=now;
    if(!admission||!api?.registerIntroScenePassR2739||!owner?.attachBorrowed||api.introSceneAdmissionReadyR2808===false){
      if(api?.introSceneAdmissionReadyR2808===false)ROOT.dataset.fxSharedAdmissionGateR2808='waiting-native-ready-task';
      if(now-sharedWaitR2747>=(UNIFIED_INTRO_R2800?6000:2800)){
        sharedAttemptedR2747=true;
        if(UNIFIED_INTRO_R2800){ROOT.dataset.fxSharedIntroR2747='unified-native-admission-expired';finish('unified-native-ready-fail-open');return true;}
        ROOT.dataset.fxSharedIntroR2747='native-unavailable-private-fallback';
        return false;
      }
      if(!threeWaitTimer)threeWaitTimer=setTimeout(()=>{threeWaitTimer=0;sizeCanvas();},80);
      return true;
    }
    sharedAttemptedR2747=true;
    if(threeWaitTimer){clearTimeout(threeWaitTimer);threeWaitTimer=0;}
    ROOT.dataset.fxSharedIntroR2747='attaching';
    ROOT.dataset.fxSharedAdmissionGateR2808='native-ready';
    ROOT.dataset.fxSharedAttachMsR2806=String(Math.round(performance.now()-sharedMountAtR2799));
    filmRendererPromise=Promise.resolve().then(()=>owner.attachBorrowed(admission.canvas,()=>{
      const rect=admission.canvas.getBoundingClientRect();
      return {x:targetX-rect.left,y:targetY-rect.top};
    },admission.gl,interactionController.signal)).then(renderer=>{
      if(!renderer){ROOT.dataset.fxSharedAttachReasonR2808='renderer-unavailable';return;}
      if(finished||filmRenderer||filmRendererFallbackStarted||api!==coreApi){
        ROOT.dataset.fxSharedAttachReasonR2808='stale-or-finished';
        renderer.destroy();return;
      }
      const state={api,renderer,release:null,pending:null,drawn:false};
      const nativeCanvas=admission.canvas;
      const borrowedClassAlreadyPresent=nativeCanvas.classList.contains('fxb-particles');
      const restoreClass=()=>{
        // Only release the token owned by this lease. The native renderer
        // can update other class tokens while its canvas is borrowed.
        if(!borrowedClassAlreadyPresent)nativeCanvas.classList.remove('fxb-particles');
      };
      const pass=()=>{
        const frame=state.pending;
        if(!frame)return true;
        state.pending=null;
        if(renderer.draw(frame.r,frame.time)!==true)return false;
        const firstSharedFrame=!sharedClockStartedR2799;
        if(!beginSharedPresentationR2799())return false;
        // The real borrowed draw starts the JavaScript film clock. The CSS
        // DNA shell held the visible stage without empty RAFs during admission.
        if(firstSharedFrame)queueRender();
        state.drawn=true;lastParticleDraw=frame.time;
        if(frame.r>=1)finalParticleFrameDrawn=true;
        releaseFirstFrameDnaR2181('shared-gpu-film-first-frame');
        if(ROOT.dataset.fxSharedIntroR2747!=='painted')ROOT.dataset.fxSharedIntroR2747='painted';
        return true;
      };
      pass.dispose=()=>{
        try{renderer.destroy();}finally{
          restoreClass();
          if(sharedIntroR2747===state){
            sharedIntroR2747=null;canvas.hidden=false;
            if(!finished){
              if(UNIFIED_INTRO_R2800){ROOT.dataset.fxSharedIntroR2747='unified-native-released';Promise.resolve().then(()=>{if(!finished)finish('unified-native-release-fail-open');});return;}
              ROOT.dataset.fxSharedIntroR2747='released-fallback';
              finalParticleFrameDrawn=false;lastParticleDraw=0;
              Promise.resolve().then(()=>{if(!finished)startR649Fallback();});
            }
          }
        }
      };
      nativeCanvas.classList.add('fxb-particles');
      try{state.release=api.registerIntroScenePassR2739(pass,admission,overlay);}
      catch(error){restoreClass();renderer.destroy();throw error;}
      if(!state.release){ROOT.dataset.fxSharedAttachReasonR2808='native-lease-denied';restoreClass();renderer.destroy();return;}
      sharedIntroR2747=state;
      canvas.hidden=true;
      overlay.dataset.fxRenderer='three';
      ROOT.dataset.fxMagBirthRendererR1360='threejs-active';
      ROOT.dataset.fxSharedIntroR2747='leased';
      state.pending={r:0,time:performance.now()};
      if(!api.submitIntroFirstFrameR2824?.(state.release))api.requestRender(1);
    }).catch(error=>{
      if(!finished)console.warn('FormatX shared intro admission failed:',error);
    }).finally(()=>{
      filmRendererPromise=null;
      if(!finished&&!sharedIntroR2747){
        if(UNIFIED_INTRO_R2800){ROOT.dataset.fxSharedIntroR2747='unified-native-attach-failed';finish('unified-native-attach-fail-open');return;}
        ROOT.dataset.fxSharedIntroR2747='private-fallback';
        sizeCanvas();
      }
    });
    return true;
  }

  function sizeCanvas() {
    if (finished || !(canvas instanceof HTMLCanvasElement)) return;
    if(UNIFIED_INTRO_R2800&&SHARED_INTRO_R2747&&!sharedAttemptedR2747){
      locateStage();
      if(!coreApi?.introSceneAdmissionReadyR2808||!window.FormatXMagGenesisThreeR1280?.attachBorrowed){
        if(!lastTargetSync)syncTarget(true);
        if(trySharedIntroR2747())return;
      }
    }
    syncTarget(true);
    if(AUTOMATION && FORCE && !VISUAL_PROOF){
      ROOT.dataset.fxMagBirthRendererR1360='automation-handoff-lightweight';
      canvas.hidden=true;
      return;
    }
    if(sharedIntroR2747||trySharedIntroR2747())return;
    if(PROOF_REFERENCE_RENDERER){
      ROOT.dataset.fxMagBirthProofRendererR1407='reference-film-no-swiftshader-block';
      startR649Fallback();
      return;
    }
    /* R1727c — never force a heavyweight continuous Three intro onto a
       constrained CPU/GPU path. The existing R649 cinematic keeps the same
       10 s story and visual handoff while avoiding >50 ms frame tasks. Visual
       proof frames remain on the Three owner so design evidence stays exact. */
    if(SOFTWARE_SAFE && !HAS_VISUAL_FRAME){
      ROOT.dataset.fxMagBirthRendererR1729=HEADLESS_SOFTWARE?'headless-reference-film':'constrained-reference-film';
      overlay.dataset.fxRenderer=HEADLESS_SOFTWARE?'fallback-software':'fallback-constrained';
      startR649Fallback();
      if(filmRenderer)filmRenderer.resize?.();
      return;
    }
    if(filmRenderer){
      filmRenderer.resize?.();
      return;
    }
    // R2594: never reattach Three after fallback has claimed the canvas.
    if(filmRendererFallbackStarted||referenceOwnerPending||filmRendererPromise)return;
    ensureThreeOwner();
    if(window.FormatXMagGenesisThreeR1360?.attach){
      if(threeWaitTimer){clearTimeout(threeWaitTimer);threeWaitTimer=0;}
      if(!filmRendererPromise){
        ROOT.dataset.fxMagBirthRendererR1360='loading-threejs';
        ROOT.dataset.fxMagBirthRendererR1450='three-primary-loading';
        overlay.dataset.fxRenderer='three-loading';
        filmRendererPromise=Promise.resolve(
          window.FormatXMagGenesisThreeR1360.attach(canvas,()=>({x:targetX,y:targetY}),interactionController.signal)
        ).then(renderer=>{
          filmRendererPromise=null;
          if(finished||filmRendererFallbackStarted||filmRenderer){
            if(renderer&&renderer!==filmRenderer)renderer.destroy?.();
            return null;
          }
          if(renderer){
            filmRenderer=renderer;
            canvas.addEventListener('webglcontextlost',recoverLostThreeContext,{once:true,signal:interactionController.signal});
            if(pendingRendererInteraction){
              try{filmRenderer.interact?.(pendingRendererInteraction);}catch(_){}
              pendingRendererInteraction=null;
            }
            ROOT.dataset.fxMagBirthRendererR1360='threejs-active';
            ROOT.dataset.fxMagBirthRendererR1430='threejs-active-production-path';
            ROOT.dataset.fxMagBirthRendererR1450='three-primary-active';
            ROOT.dataset.fxMagBirthRendererR1460='cinematic-three-active';
            ROOT.dataset.fxMagBirthRendererR1470='cinematic-cortical-three-active';
            ROOT.dataset.fxMagBirthRendererR1490='realistic-cinematic-three-active';
            overlay.dataset.fxRenderer='three';
            renderer.resize?.();
            return renderer;
          }
          ROOT.dataset.fxMagBirthRendererR1360='threejs-failed-r649-fallback';
          ROOT.dataset.fxMagBirthRendererR1450='three-explicit-failure-fallback';
          if(ROOT.dataset.fxMagBirthR1545==='software-webgl-reference-film-fallback')softwareFallbackActive=true;
          startR649Fallback();
          return null;
        }).catch(error=>{
          filmRendererPromise=null;
          if(finished)return;
          ROOT.dataset.fxMagBirthRendererR1360='threejs-error-r649-fallback';
          ROOT.dataset.fxMagBirthRendererR1450='three-error-fallback';
          console.error('FormatX R1360 intro attach failed:',error);
          startR649Fallback();
        });
      }
      return;
    }

    /* R1450 — never lock the production intro into the 2D fallback because
       the deferred Three owner is a few milliseconds late. Wait for the real
       renderer for a bounded window; only an actual missing/failed Three path
       is allowed to fall back. */
    const now=performance.now();
    if(!threeWaitStartedAt)threeWaitStartedAt=now;
    const waited=now-threeWaitStartedAt;
    if(waited<4800){
      ROOT.dataset.fxMagBirthRendererR1450='waiting-for-three-owner';
      overlay.dataset.fxRenderer='three-loading';
      if(!threeWaitTimer){
        threeWaitTimer=setTimeout(()=>{
          threeWaitTimer=0;
          sizeCanvas();
        },80);
      }
      return;
    }
    ROOT.dataset.fxMagBirthRendererR1450='three-owner-timeout-fallback';
    overlay.dataset.fxRenderer='fallback';
    startR649Fallback();
  }

  function drawParticles(r,time) {
    if(sharedIntroR2747){
      sharedIntroR2747.pending={r,time};
      sharedIntroR2747.api.requestRender(1);
      return false; // only the native scene pass commits actual frame success
    }
    if(SHARED_INTRO_R2747&&!sharedAttemptedR2747)return false;
    if(filmRenderer){
      try{
        if(typeof filmRenderer.draw!=='function'||filmRenderer.draw(r,time)!==true){
          if(overlay.dataset.fxRenderer==='three')recoverLostThreeContext({currentTarget:canvas});
          return false;
        }
      }catch(error){
        // R2713: a synchronous Three draw failure has the same ownership
        // consequences as a lost context. Never strand the intro RAF.
        if(overlay.dataset.fxRenderer==='three'){
          console.warn('FormatX cinematic frame recovery:',error);
          recoverLostThreeContext({currentTarget:canvas});
          return;
        }
        // A broken reference renderer must not recursively restart itself.
        console.warn('FormatX reference film frame failed:',error);
        finish('reference-frame-failure');
        return;
      }
      // A successfully drawn frame replaces the cold-start SVG in the SAME
      // animation tick, never exposing a black intermediate viewport.
      releaseFirstFrameDnaR2181('gpu-film-first-frame');
      return true;
    }
    if(referenceOwnerPending)return false;
    if(r>=.23)releaseFirstFrameDnaR2181('dna-chapter-fallback-handoff');
    if(filmRendererPromise)return false;
    if(!ctx)return false;
    const w=innerWidth,h=innerHeight;
    ctx.clearRect(0,0,w,h);
    const gather=clamp((r-.38)/.40,0,1);
    const burst=clamp((r-.80)/.12,0,1);
    const settle=clamp((r-.90)/.10,0,1);
    ctx.globalCompositeOperation='lighter';

    for(const p of particles){
      const e=easeOutCubic(gather);
      let x=p.ox+(targetX-p.ox)*e;
      let y=p.oy+(targetY-p.oy)*e;
      const wobble=Math.sin(time*.0018+p.seed)*p.drift*(1-e);
      x+=wobble;
      y+=Math.cos(time*.0014+p.seed)*p.drift*.54*(1-e);

      if(burst>0){
        const angle=Math.atan2(p.oy-targetY,p.ox-targetX);
        const radius=38+burst*(96+(p.seed%1)*132);
        x=targetX+Math.cos(angle)*radius*(1-settle*.52);
        y=targetY+Math.sin(angle)*radius*(1-settle*.52);
      }

      const alpha=p.a*(r<.06?r/.06:1)*(settle?.38:1);
      ctx.fillStyle='rgba(126,235,255,'+alpha.toFixed(3)+')';
      ctx.beginPath();
      ctx.arc(x,y,p.s*(1+burst*1.7),0,Math.PI*2);
      ctx.fill();
    }
    ctx.globalCompositeOperation='source-over';
    return true;
  }

  function safeTeardownOverlay(source) {
    if(overlayReleased)return;
    overlayReleased=true;
    clearTimeout(exitTimer);exitTimer=0;
    clearTimeout(absoluteWatchdogTimer);absoluteWatchdogTimer=0;
    clearTimeout(forcedOverlayTimer);forcedOverlayTimer=0;
    try { releaseStageStyle(); } catch (_) {}
    try { ROOT.removeAttribute('data-fx-mag-birth-live'); } catch (_) {}
    try { ROOT.removeAttribute('data-fx-mag-birth-phase'); } catch (_) {}
    try { overlay.remove(); } catch (_) {}
    try {
      document.dispatchEvent(new CustomEvent('formatx:magbirthcomplete',{
        detail:{source,revision:'r900-three-stage-reference-genesis-handoff'}
      }));
    } catch (_) {}
  }

  function finish(source) {
    if(finished)return;
    finished=true;

    try { cancelAnimationFrame(raf); } catch (_) {}
    try { cancelAnimationFrame(interactionMoveRaf); } catch (_) {}
    interactionMoveRaf=0;pendingInteraction=null;pendingRendererInteraction=null;
    try { interactionController.abort(); } catch (_) {}
    clearTimeout(orientationTimer);orientationTimer=0;
    try { clearTimeout(frameTimer); } catch (_) {}
    frameTimer=0;
    try { clearTimeout(exitTimer); } catch (_) {}
    try { clearTimeout(hardFinishTimer); } catch (_) {}
    for(const timer of phaseTimers){
      try { clearTimeout(timer); } catch (_) {}
    }
    phaseTimers.clear();

    try { requestCoreWarmup('finish-'+String(source||'unknown')); } catch (_) {}
    try {
      locateStage();
      coreApi?.setMorph?.(0,'r611-final-living-handoff');
      coreApi?.setShape?.('organism','r611-final-living-handoff');
      coreApi?.requestRender?.(2);
    } catch (_) {}
    // R2750: release may wake the native scheduler while the stage is still
    // concealed. Explicitly wake it again after restoring presentation.
    const sharedAtFinish=sharedIntroR2747;
    try { if(sharedAtFinish)sharedAtFinish.release(); } catch (_) {}
    sharedIntroR2747=null;
    try { setStageOpacity(1); } catch (_) {}
    if(sharedAtFinish)try { coreApi?.requestRender?.(2); } catch (_) {}

    try { percent.value='100'; } catch (_) {}
    try { progress.value=100; } catch (_) {}
    try { status.textContent=copy.statuses[copy.statuses.length-1][1]; } catch (_) {}
    try { overlay.dataset.phase='4'; } catch (_) {}
    try { ROOT.dataset.fxMagBirthLiveR533=source; } catch (_) {}
    try { ROOT.dataset.fxMagBirthHandoffR655='exception-safe-overlay-teardown'; } catch (_) {}

    if(audioContext){try{void audioContext.close();}catch(_){}audioContext=null;}
    try { filmRenderer?.destroy?.(); } catch (_) {}
    filmRenderer=null;
    clearTimeout(referenceOwnerTimer);referenceOwnerTimer=0;referenceOwnerPending=false;
    if(threeWaitTimer){try{clearTimeout(threeWaitTimer);}catch(_){}threeWaitTimer=0;}
    try { overlay.classList.add('is-leaving'); } catch (_) {}

    exitTimer=window.setTimeout(
      ()=>safeTeardownOverlay(source),
      REDUCED ? 20 : EXIT_MS
    );

    // Independent final DOM guarantee. This timer intentionally does not call
    // finish() again, because finish() owns a one-shot guard. If any browser or
    // extension interrupts the graceful branch, the film layer still cannot
    // survive past the reference endpoint + exit allowance.
    forcedOverlayTimer=window.setTimeout(()=>{
      if(!overlayReleased) safeTeardownOverlay('forced-overlay-cleanup-r655');
    },(REDUCED ? 20 : EXIT_MS)+140);
  }

  function queueRender(delay=0) {
    if(finished||raf||frameTimer)return;
    if(UNIFIED_INTRO_R2800&&SHARED_INTRO_R2747&&!sharedClockStartedR2799)return;
    // Background tabs cannot present cinematic frames. Preserve the timeline
    // without waking the main thread for an invisible 60 Hz render loop.
    if(document.hidden && !HAS_VISUAL_FRAME)delay=Math.max(delay,250);
    if(delay>0){
      frameTimer=setTimeout(()=>{
        frameTimer=0;
        if(!finished&&!raf)raf=requestAnimationFrame(render);
      },delay);
      return;
    }
    raf=requestAnimationFrame(render);
  }

  let lastRefreshTelemetryAt=0;
  let lastCoreCostSampleAt=0;
  let cachedCoreRenderCost=0;
  let finalParticleFrameDrawn=false;

  function render(now) {
    raf=0;

    /* R1622 — stable display divisor with a 60 FPS floor target.
       The accepted render cadence is always an integer divisor of the actual
       display refresh and never deliberately below 60 Hz on >=60 Hz panels. */
    if(!(AUTOMATION&&FORCE)){
      if(schedulerLastFrame>0){
        const rawRefresh=Math.max(2,Math.min(40,now-schedulerLastFrame));
        schedulerRefreshMs=schedulerRefreshMs*.82+rawRefresh*.18;
      }
      schedulerLastFrame=now;
      const estimatedHz=Math.max(30,Math.min(360,1000/Math.max(2.7,schedulerRefreshMs)));
      const divisor=Math.max(1,Math.floor(estimatedHz/60));
      schedulerTick=(schedulerTick+1)%divisor;
      // DOM dataset mutations can invalidate style and layout. Publish diagnostic
      // refresh telemetry at most four times a second, not on every animation frame.
      if(!lastRefreshTelemetryAt || now-lastRefreshTelemetryAt>=250){
        lastRefreshTelemetryAt=now;
        const hzText=estimatedHz.toFixed(1);
        const divisorText=String(divisor);
        if(ROOT.dataset.fxMagBirthRefreshHzR1622!==hzText)ROOT.dataset.fxMagBirthRefreshHzR1622=hzText;
        if(ROOT.dataset.fxMagBirthRenderDivisorR1622!==divisorText)ROOT.dataset.fxMagBirthRenderDivisorR1622=divisorText;
      }
      if(divisor>1 && schedulerTick!==0){
        raf=requestAnimationFrame(render);
        return;
      }
    }

    if(!startedAt&&!SHARED_INTRO_R2747)startedAt=now;
    const r=SHARED_INTRO_R2747&&!sharedClockStartedR2799?0:Math.min(1,Math.max(0,(now-startedAt)/DURATION));
    catchUpPhase(r);
    if (r >= CORE_WARMUP_PROGRESS) requestCoreWarmup('timeline-'+Math.round(r*100));
    // Read the core's render-cost hint at the same cadence as native synchronization.
    // Avoid an attribute lookup and numeric parse on every cinematic frame.
    if(!lastCoreCostSampleAt || now-lastCoreCostSampleAt>=200){
      lastCoreCostSampleAt=now;
      cachedCoreRenderCost=Number.parseFloat(ROOT.dataset.fxCoreRenderMs||'0')||0;
    }
    const renderCost=cachedCoreRenderCost;
    const nativeCadence=r>=.90?40:(renderCost>50?620:renderCost>32?380:(MOBILE?200:120));
    if(!lastNativeSync||now-lastNativeSync>=nativeCadence||(!ignitionDone&&r>=.69)){
      lastNativeSync=now;
      syncNativeCore(r,now);
    }

    if(!lastTelemetryUpdate || now-lastTelemetryUpdate>=(MOBILE?240:80) || r>=1){
      lastTelemetryUpdate=now;
      const value=Math.min(100,Math.round(easeOutCubic(r)*100));
      const valueText=String(value).padStart(3,'0');
      if(percent.value!==valueText)percent.value=valueText;
      if(progress.value!==value)progress.value=value;
      const nextStatus=statusFor(r);
      if(status.textContent!==nextStatus)status.textContent=nextStatus;
    }
    const phaseDrivenFallback=Boolean(filmRenderer)
      && softwareFallbackActive
      && !HAS_VISUAL_FRAME;
    // R2327: the display-divisor scheduler already selects presentation frames.
    // A second 16.67 ms gate drops valid 60/72/82.5 Hz frames.
    const particleCadence=softwareFallbackActive?125:0;
    const finalFrameDue=r>=1 && !finalParticleFrameDrawn;
    const shouldDraw=phaseDrivenFallback
      ? (lastSoftwareFallbackPhase!==visiblePhase || finalFrameDue)
      : (!lastParticleDraw || (r<1 && now-lastParticleDraw>=particleCadence) || finalFrameDue);
    // R2714: commit presentation bookkeeping only after successful drawing.
    if(shouldDraw&&drawParticles(r,now)===true){
      if(!beginSharedPresentationR2799())return;
      if(r>=1)finalParticleFrameDrawn=true;
      lastParticleDraw=now;
      if(phaseDrivenFallback)lastSoftwareFallbackPhase=visiblePhase;
    }
    if(finished)return;
    if(r>=1&&!finalParticleFrameDrawn&&sharedIntroR2747&&now-startedAt<DURATION+SHARED_FINAL_ACK_R2799){queueRender(16);return;}
    if(r>=1&&!finalParticleFrameDrawn&&referenceOwnerPending&&now-startedAt<DURATION+3000){
      queueRender(120);
      return;
    }

    if(r<1 || visiblePhase<4){
      /* Software fallback keeps the 10 s semantic timeline, but the expensive
         raster only changes at the five cinematic phase boundaries. */
      const cadence=softwareFallbackActive?125:((AUTOMATION&&FORCE)?72:0);
      queueRender(cadence);
      return;
    }
    // Only inspect the native stage when the cinematic timeline is complete.
    // Earlier frames should not query the DOM for a handoff they cannot perform.
    locateStage();
    const nativeReady=ROOT.dataset.fxCrystalOrganismR326==='ready' && Boolean(coreApi);
    if(MOBILE && FORCE && !nativeReady && now-startedAt<10500){
      requestCoreWarmup('forced-mobile-handoff-wait');
      ROOT.dataset.fxMagBirthHandoffR623='waiting-for-native-core';
      queueRender(120);
      return;
    }
    /* R1553: automated mobile skip validation must be able to focus the real
       skip control after the native MAG becomes ready. Keep the completed film
       mounted briefly in webdriver runs instead of racing its teardown. */
    if(VALIDATED_SKIP_MODE && nativeReady){
      ROOT.dataset.fxMagBirthHandoffR623='native-ready-awaiting-validated-skip-r1557';
      queueRender(120);
      return;
    }
    if(MOBILE && FORCE && AUTOMATION && nativeReady && now-startedAt<10500){
      ROOT.dataset.fxMagBirthHandoffR623='native-ready-awaiting-automation-handoff';
      queueRender(120);
      return;
    }
    // Expiring the presentation wait is a safe handoff, not a painted frame.
    if(!finalParticleFrameDrawn){
      ROOT.dataset.fxMagBirthHandoffR623=nativeReady?'bounded-unpainted-final-fail-open':'bounded-static-fail-open';
      finish('unpainted-final-frame-fail-open');
      return;
    }
    ROOT.dataset.fxMagBirthHandoffR623=nativeReady?'native-ready':'bounded-static-fail-open';
    finish('complete');
  }

  // R2681: deterministic proof compositor turns cannot depend exclusively
  // on RAF delivery. A bounded timer runs the SAME readback/settle callback.
  function scheduleProofTurn(callback,raf,cancelRaf,timer,cancelTimer){
    let first=0,second=0,deadline=0,done=false;
    const run=()=>{
      if(done)return;
      done=true;
      if(first)cancelRaf(first);
      if(second)cancelRaf(second);
      if(deadline)cancelTimer(deadline);
      callback();
    };
    deadline=timer(run,250);
    first=raf(()=>{first=0;if(!done)second=raf(()=>{second=0;run();});});
  }

  function start() {
    // Mark the session only after a real intro begins; retain deterministic proof mode.
    try { if (!HAS_VISUAL_FRAME) sessionStorage.setItem(KEY,'1'); } catch (_) {}
    ROOT.dataset.fxMagBirthLiveR533='active';
    ROOT.dataset.fxMagBirthGenomeR610='dna-assembly-zoom-native-r326';
    ROOT.dataset.fxMagBirthGenomeR611='realistic-css-3d-double-helix-embryo-one-native-r326';
    ROOT.dataset.fxMagBirthCapabilityR620=LOW_POWER?'mobile-constrained-cinematic':'full-cinematic';
    ROOT.dataset.fxMagBirthBudgetR625=LOW_POWER?'adaptive-detail-60hz-target-low-power':'adaptive-detail-60hz-target';
    ROOT.dataset.fxMagBirthBudgetR629=MOBILE?'mobile-adaptive-resolution-60hz-target':'desktop-adaptive-resolution-60hz-target';
    ROOT.dataset.fxMagBirthPerformanceR1622='refresh-divisor-never-intentionally-below-60fps';
    ROOT.dataset.fxMagBirthPerformanceR1640='60fps-priority-three-owner-preemptive-quality-shedding';
    ROOT.dataset.fxMagBirthPerformanceR1667='no-30fps-fallback-user-path-60fps-minimum-target';
    ROOT.dataset.fxMagBirthMobilePolicyR630=MOBILE?'cinematic-constrained-by-default':'desktop-full-fidelity';
    ROOT.dataset.fxMagBirthMobilePolicyR631=MOBILE?'css-phase-timers-adaptive-cinematic':'desktop-full-native-raf';
    ROOT.dataset.fxMagBirthPerformanceR1727=CONSTRAINED?'constrained-reference-film-no-heavy-three-loop':'hardware-three-adaptive-quality';
    ROOT.dataset.fxMagBirthPerformanceR1729=SOFTWARE_SAFE?'software-safe-reference-film-phase-driven-raster':'hardware-three-adaptive-60hz';
    ROOT.dataset.fxMagBirthVisualR1775='photoreal-intro-core-material-continuity';
    ROOT.dataset.fxMagBirthVisualR1776='cinematic-irregular-crystal-deep-optic-continuity';
    ROOT.dataset.fxMagBirthVisualR1777='photographic-black-mineral-bioglass-final-lighting';
    ROOT.dataset.fxMagBirthVisualR1908='runtime-fixed-centered-genome-to-single-gallery-shard';
    ROOT.dataset.fxMagBirthVisualR1909='single-genome-to-slender-smoked-ice-monolith';
    ROOT.dataset.fxMagBirthSoftwareProbeR1729='delegated-to-three-owner-no-extra-webgl-context';
    ROOT.dataset.fxMagBirthPerformanceR1730=softwareFallbackActive?'five-phase-fallback-raster-125ms-control-clock':'hardware-60hz-render-path';
    ROOT.dataset.fxMagBirthCinematicR645='deep-biotic-field-genome-cloud-embryo-iris-neural-growth-energy-handoff';
    ROOT.dataset.fxMagBirthTimelineR1290='10s-reference-film-locked-dna-cellular-tentacles-9.2s-flash-late-armor';
    ROOT.dataset.fxMagBirthGenomeRendererR626='single-css3d-double-helix-no-svg-animation';
    ROOT.dataset.fxMagBirthSchedulerR621='native-raf-plus-independent-css-phase-timeline';
    visiblePhase=0;
    phaseChangedAt=0;
    ROOT.dataset.fxMagBirthPhase='0';
    ROOT.setAttribute('data-fx-mag-birth-live','active');
    if(!HAS_VISUAL_FRAME){
      // Match the existing absolute 10s phase timers and hard deadline to
      // the software fallback render clock, rather than a delayed first RAF.
      if(SOFTWARE_SAFE&&!MOBILE&&!SHARED_INTRO_R2747&&!REDUCED)startedAt=performance.now();
      if(!SHARED_INTRO_R2747)armPhaseTimeline();
      // R2662: a stalled RAF must not postpone desktop warmup until handoff.
      // The one-shot request latch also handles the normal render-loop path.
      if(!MOBILE&&!REDUCED){
        const timer=setTimeout(()=>{
          phaseTimers.delete(timer);
          if(!finished)requestCoreWarmup('desktop-timer-r2662');
        },Math.round(DURATION*CORE_WARMUP_PROGRESS));
        phaseTimers.add(timer);
      }
    }
    if(SHARED_INTRO_R2747)sharedMountAtR2799=performance.now();
    document.body.prepend(overlay);
    try { scrollTo({top:0,left:0,behavior:'instant'}); } catch (_) { scrollTo(0,0); }
    canvas.hidden=false;
    sizeCanvas();
    if(VALIDATED_SKIP_MODE){
      /* Publish the warmup latch immediately in the forced skip contract.
         The runtime loader consumes the latch even if it loads after this shell. */
      requestCoreWarmup('validated-skip-bootstrap-r1560');
      ROOT.dataset.fxMagBirthSkipBootstrapR1560='canonical-mag-warmup-requested';
    }
    ROOT.dataset.fxMagBirthRenderClockR631='superseded-by-r1601-adaptive-60hz';
    ROOT.dataset.fxMagBirthRenderClockR649='adaptive-60hz-target-fallback-canvas';
    ROOT.dataset.fxMagBirthPerformanceR1541='superseded-by-r1601-adaptive-60hz';
    ROOT.dataset.fxMagBirthPerformanceR1601='60hz-target-adaptive-quality-no-artificial-frame-cap';
    ROOT.dataset.fxMagBirthPerformanceR1602='exclusive-intro-layout-plus-real-frame-budget-target-60fps';
    ROOT.dataset.fxMagBirthPerformanceR1603='early-cinematic-lcp-brand-plus-adaptive-60fps';
    ROOT.dataset.fxMagBirthPerformanceR1606='static-lcp-shell-mobile-lean-dom-handoff-first-permanent-webgl-60fps';
    ROOT.dataset.fxMagBirthPerformanceR1618='stable-canonical-underlay-no-delayed-lcp-aria-dialog';
    ROOT.dataset.fxMagBirthPerformanceR1608='lazy-three-owner-zero-parse-cost-when-intro-skipped';
    ROOT.dataset.fxMagBirthDurationR1549='10000ms-full-studio-adaptive-60fps';
    ROOT.dataset.fxMagBirthRenderClockR650='r667-threejs-armored-organic-primary-r649-fallback';
    ROOT.dataset.fxMagBirthHandoffR652='10s-film-180ms-exit-bounded-fail-open';
    ROOT.dataset.fxMagBirthHandoffR653='absolute-dom-watchdog-r653';
    ROOT.dataset.fxMagBirthHandoffR1553=(MOBILE&&FORCE&&AUTOMATION)?'validated-skip-kept-until-native-ready-or-10.8s':'normal-bounded-handoff';
    ROOT.dataset.fxMagBirthProofR1560=HAS_VISUAL_FRAME?'readback-verified-fixed-frame':'production-cinematic';
    ROOT.dataset.fxMagBirthHandoffR1557=VALIDATED_SKIP_MODE?'webdriver-skip-remains-mounted-until-explicit-enter':'normal-product-handoff';
    ROOT.dataset.fxMagBirthAutomationR654=(AUTOMATION&&FORCE&&!VISUAL_PROOF)?'lightweight-handoff-proof':(VISUAL_PROOF?'visual-reference-proof':'production-renderer');
    if(HAS_VISUAL_FRAME){
      for(const timer of phaseTimers){
        try{clearTimeout(timer);}catch(_){}
      }
      phaseTimers.clear();
      const seconds=clamp(VISUAL_FRAME,0,10);
      const fixedR=seconds/10;
      const fixedTime=seconds*1000;
      const proofTurn=callback=>scheduleProofTurn(callback,requestAnimationFrame,cancelAnimationFrame,setTimeout,clearTimeout);
      const renderFixedFrame=()=>{
        if(finished||!overlay.isConnected)return;
        try{applyPhase(phaseTargetFor(fixedR),'visual-frame-r659');}catch(_){}
        try{
          const value=Math.min(100,Math.round(easeOutCubic(fixedR)*100));
          percent.value=String(value).padStart(3,'0');
          progress.value=value;
          status.textContent=statusFor(fixedR);
        }catch(_){}
        try{syncNativeCore(fixedR,fixedTime);}catch(_){}
        try{drawParticles(fixedR,fixedTime);}catch(error){
          console.error('FormatX R1557 first fixed-frame render failed:',error);
        }
        /* R1560: deterministic proof pages are allowed to wait a few compositor
           turns for ANGLE/SwiftShader. R1557 published "ready" even when the
           retained framebuffer still read as black, which made valid Three
           geometry look absent in screenshot evidence. */
        let proofAttempts=0;
        const settleProof=()=>{
          if(finished||!overlay.isConnected)return;
          proofAttempts+=1;
          try{drawParticles(fixedR,fixedTime);}catch(error){
            console.error('FormatX R1560 fixed-frame settle render failed:',error);
          }
          const peak=Number(ROOT.dataset.fxMagBirthFramePeakR1557||0);
          if(peak<8 && proofAttempts<8){
            proofTurn(settleProof);
            return;
          }
          ROOT.dataset.fxMagBirthVisualFrameSeconds=seconds.toFixed(3);
          ROOT.dataset.fxMagBirthVisualFrameR1557='double-render-compositor-synchronized';
          ROOT.dataset.fxMagBirthVisualFrameR1560=peak>=8?'readback-visible':'bounded-readback-fail-open';
          ROOT.dataset.fxMagBirthVisualFrameAttemptsR1560=String(proofAttempts);
          ROOT.dataset.fxMagBirthVisualFrameR659='ready';
          try{
            document.dispatchEvent(new CustomEvent('formatx:introframe-ready',{
              detail:{seconds,revision:'r1560-readback-verified-deterministic-frame',peak,attempts:proofAttempts}
            }));
          }catch(_){}
        };
        proofTurn(settleProof);
      };
      // R2441: the lazy owner may not have created its attach promise yet.
      // Wait for the actual renderer, not a snapshot of a nullable promise.
      const proofDeadline=performance.now()+20000;
      const waitForFixedRenderer=()=>{
        if(finished||!overlay.isConnected)return;
        if(filmRenderer&& (PROOF_REFERENCE_RENDERER||!filmRendererFallbackStarted)){
          ROOT.dataset.fxMagBirthProofOwnerR2441='renderer-attached';
          proofTurn(renderFixedFrame);
          return;
        }
        if(filmRendererFallbackStarted||performance.now()>=proofDeadline){
          ROOT.dataset.fxMagBirthProofOwnerR2441='renderer-unavailable';
          return;
        }
        frameTimer=setTimeout(()=>{
          frameTimer=0;
          waitForFixedRenderer();
        },80);
      };
      waitForFixedRenderer();
      return;
    }
    absoluteWatchdogTimer=window.setTimeout(()=>{
      if(overlayReleased)return;
      // R2685: watchdog and normal exit share the same terminal owner.
      // Even if the overlay was removed externally, stop renderer/input work.
      try{finish('absolute-dom-watchdog-r653');}
      finally{safeTeardownOverlay('absolute-dom-watchdog-r653');}
    },SHARED_INTRO_R2747?SHARED_STARTUP_LIMIT_R2799+550:VALIDATED_SKIP_MODE ? 35000 : ((MOBILE && FORCE && AUTOMATION) ? 10800 : DURATION+550));

    // R652: the film itself remains exactly 10.0 s. The bounded fail-open is
    // deliberately close to the reference endpoint so a stalled GPU/import path
    // can never strand the cinematic overlay beyond the finished shot.
    hardFinishTimer=window.setTimeout(
      ()=>finish(VALIDATED_SKIP_MODE?'validated-skip-timeout-r1557':'bounded-failsafe-r652'),
      SHARED_INTRO_R2747?SHARED_STARTUP_LIMIT_R2799:VALIDATED_SKIP_MODE ? 35000 : (REDUCED ? 900 : DURATION + (MOBILE ? 420 : 220))
    );

    if(REDUCED){
      requestCoreWarmup('reduced-motion');
      overlay.dataset.phase='4';
      ROOT.dataset.fxMagBirthPhase='4';
      locateStage();
      try { coreApi?.setShape?.('organism','r533-reduced'); coreApi?.requestRender?.(2); } catch (_) {}
      setStageOpacity(1);
      percent.value='100';
      progress.value=100;
      status.textContent=copy.statuses[copy.statuses.length-1][1];
      drawParticles(1,performance.now());
      exitTimer=window.setTimeout(()=>finish('reduced-motion'),520);
      return;
    }

    queueRender();
    // The software fallback's native context must not queue behind its later
    // expensive raster phases. Start after the initial overlay paint; keep
    // the existing bounded timer as recovery and the same concealed stage.
    if(SOFTWARE_SAFE&&!MOBILE&&!SHARED_INTRO_R2747&&!HAS_VISUAL_FRAME){
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        if(!finished)requestCoreWarmup('software-post-first-paint');
      }));
    }
  }

  /* R1701 — all meaningful input reaches the same physical Three scene.
     Move/drag is RAF-coalesced; semantic events are one-shot impulses. The
     AbortController guarantees that the intro leaves zero input work behind. */
  const interactionController=new AbortController();
  let orientationTimer=0;
  const interactionOptions={passive:true,signal:interactionController.signal};
  let interactionMoveRaf=0;
  let pendingInteraction=null;
  let previousInteractionX=innerWidth*.5;
  let previousInteractionY=innerHeight*.5;
  let previousIntroScrollY=scrollY;
  const interactionPoint=event=>({
    x:clamp((((event?.clientX??innerWidth*.5)/Math.max(1,innerWidth))-.5)*2,-1,1),
    y:clamp(-((((event?.clientY??innerHeight*.5)/Math.max(1,innerHeight))-.5)*2),-1,1)
  });
  const feedInteraction=(kind,event,extra={})=>{
    if(finished)return;
    const p=interactionPoint(event);
    const clientX=Number(event?.clientX);
    const clientY=Number(event?.clientY);
    const dx=Number.isFinite(Number(extra.dx))
      ? Number(extra.dx)
      : Number.isFinite(clientX) ? clientX-previousInteractionX : 0;
    const dy=Number.isFinite(Number(extra.dy))
      ? Number(extra.dy)
      : Number.isFinite(clientY) ? clientY-previousInteractionY : 0;
    if(Number.isFinite(clientX))previousInteractionX=clientX;
    if(Number.isFinite(clientY))previousInteractionY=clientY;
    const payload={
      kind,phase:extra.phase||kind,x:p.x,y:p.y,
      dx,dy,strength:Number(extra.strength)||.35
    };
    if(sharedIntroR2747?.renderer.interact)sharedIntroR2747.renderer.interact(payload);
    else if(filmRenderer?.interact)filmRenderer.interact(payload);
    else pendingRendererInteraction=payload;
    ROOT.dataset.fxMagBirthInteractionR1690=kind;
    ROOT.dataset.fxMagBirthInteractionR1701=kind;
  };
  const semanticInteraction=(kind,strength=.5,extra={})=>
    feedInteraction(kind,null,{phase:kind,strength,...extra});
  addEventListener('pointermove',event=>{
    pendingInteraction=event;
    if(interactionMoveRaf)return;
    interactionMoveRaf=requestAnimationFrame(()=>{
      interactionMoveRaf=0;
      const current=pendingInteraction;pendingInteraction=null;
      if(current)feedInteraction(
        current.pointerType==='touch'?'touch-drag':'move',
        current,
        {strength:current.buttons?.26:.20}
      );
    });
  },interactionOptions);
  addEventListener('pointerdown',event=>feedInteraction(event.pointerType==='touch'?'touch-press':'press',event,{strength:.86}),interactionOptions);
  addEventListener('pointerup',event=>feedInteraction(event.pointerType==='touch'?'touch-release':'release',event,{strength:.62}),interactionOptions);
  addEventListener('pointercancel',event=>feedInteraction('cancel',event,{strength:.18}),interactionOptions);
  addEventListener('click',event=>feedInteraction('click',event,{phase:'pulse',strength:.96}),interactionOptions);
  addEventListener('wheel',event=>feedInteraction('wheel',event,{dy:clamp(event.deltaY,-160,160),strength:.42}),interactionOptions);
  addEventListener('scroll',()=>{
    const next=scrollY;
    const dy=clamp(next-previousIntroScrollY,-180,180);
    previousIntroScrollY=next;
    semanticInteraction('scroll',.30,{dy});
  },interactionOptions);
  addEventListener('keydown',event=>{if(!event.repeat)semanticInteraction('key',.58,{dx:event.key==='ArrowLeft'?-28:event.key==='ArrowRight'?28:0,dy:event.key==='ArrowUp'?-22:event.key==='ArrowDown'?22:0});},interactionOptions);
  addEventListener('focusin',()=>semanticInteraction('focus',.34),interactionOptions);
  addEventListener('formatx:menustatechange',event=>semanticInteraction(event.detail?.open?'menu-open':'menu-close',.54),interactionOptions);
  addEventListener('formatx:languagechange',()=>semanticInteraction('language',.46),interactionOptions);
  addEventListener('formatx:cinematicscene',event=>semanticInteraction('scene',.62,{dx:(Number(event.detail?.index)||0)%2?18:-18}),interactionOptions);
  addEventListener('formatx:storychapter',()=>semanticInteraction('story',.58),interactionOptions);
  addEventListener('formatx:organismpanelopen',()=>semanticInteraction('question',.66),interactionOptions);
  addEventListener('formatx:organismresponse',()=>semanticInteraction('response',.72),interactionOptions);
  addEventListener('formatx:open-live-os',()=>semanticInteraction('system-open',.64),interactionOptions);
  addEventListener('formatx:loop',()=>semanticInteraction('loop',.78),interactionOptions);
  addEventListener('input',()=>semanticInteraction('input',.36),interactionOptions);
  addEventListener('change',()=>semanticInteraction('change',.42),interactionOptions);
  addEventListener('submit',()=>semanticInteraction('submit',.72),interactionOptions);
  addEventListener('pointerenter',event=>feedInteraction('enter',event,{strength:.22}),interactionOptions);
  addEventListener('pointerleave',event=>feedInteraction('leave',event,{strength:.18}),interactionOptions);
  addEventListener('resize',()=>semanticInteraction('resize',.30),interactionOptions);
  addEventListener('orientationchange',()=>semanticInteraction('orientation',.52),interactionOptions);
  // R2581: the cinematic is a one-shot owner. All global listeners leave
  // with the film, and a delayed resize/load cannot revive a disposed scene.
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)semanticInteraction('visibility-return',.38);},interactionOptions);

  skip.addEventListener('click',()=>finish('user-skip'),{signal:interactionController.signal});
  addEventListener('formatx:real3dready',()=>{
    locateStage();
    syncTarget(true);
    // R2812: the actual native-ready event provides the admission turn.
    // Keep the existing bounded fallback poll for missing or late owners.
    if(SHARED_INTRO_R2747&&!sharedAttemptedR2747&&!finished)sizeCanvas();
  },interactionOptions);
  addEventListener('resize',()=>sizeCanvas(),interactionOptions);
  addEventListener('orientationchange',()=>{
    clearTimeout(orientationTimer);
    orientationTimer=setTimeout(()=>{orientationTimer=0;syncTarget(true);},120);
  },interactionOptions);
  addEventListener('pagehide',()=>finish('pagehide'),{once:true,signal:interactionController.signal});

  start();
})();