(function () {
  'use strict';
  const root = document.documentElement;
  const VERSION = 'native-webgl-periodic-and-interaction-life-r528';
  if (root.dataset.fxCoreLifeR455 === 'ready' || root.dataset.fxCoreLifeR455 === 'booting') return;
  root.dataset.fxCoreLifeR455 = 'booting';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let api = null, stage = null, hero = null, visible = false, observer = null, lastSurfacePulse = -Infinity;
  // R2572: one cancellable retry and one live renderer binding per page lifecycle.
  let retryTimer = 0, suspended = false, generation = 0;
  function fireSurfacePulse(source, force = false) {
    if (suspended || !api || typeof api.surfacePulse !== 'function' || reduced.matches || document.hidden) return false;
    /* R629: a trusted semantic activation must not be dropped while the
       IntersectionObserver visibility flag is one task behind the click. */
    if (!force && !visible) return false;
    const now = performance.now();
    if (!force && now - lastSurfacePulse < 2200) return false;
    if (!api.surfacePulse(source)) return false;
    lastSurfacePulse = now;
    return true;
  }
  function onCoreInteraction(event) {
    const phase = event.detail?.phase || '';
    if (phase === 'activate') {
      /* R628: the semantic MAG/heart control is a real interaction surface.
         It must visibly re-energize the single native renderer even if an
         autonomous sweep happened immediately before the user action. */
      fireSurfacePulse('direct-interaction-activate', true);
      root.dataset.fxCoreSemanticPulseR628 = 'activate-forced-native-sweep';
      return;
    }
    if (phase === 'press' || phase === 'release') {
      fireSurfacePulse(`core-${phase}`, phase === 'release');
      if (phase === 'release') root.dataset.fxCoreSemanticPulseR629 = 'release-forced-native-sweep';
    }
  }
  function queuePulse(source) { const epoch = generation; queueMicrotask(() => { if (!suspended && epoch === generation) fireSurfacePulse(source); }); }
  function onPointerDown() { queuePulse('direct-interaction'); }
  function onKeyDown(event) { if (!event.isTrusted || !['Enter', ' '].includes(event.key)) return; const target = event.target instanceof Element ? event.target : null; if (!target?.closest('#hero .hero-space,.fx-reference-mag-button')) return; queuePulse('keyboard-interaction'); }
  function bind() {
    const nextApi = window.FormatXLivingCore || window.FormatXCoreMobileV69 || null;
    const nativeStage = nextApi?.stage;
    const nextStage = nativeStage instanceof HTMLElement && nativeStage.isConnected
      ? nativeStage : document.querySelector('#hero .fx-crystal-organism-r326-stage, #hero .fx-core-mobile-v55-stage');
    const nextHero = document.getElementById('hero');
    if (!nextApi || !(nextStage instanceof HTMLElement) || !(nextHero instanceof HTMLElement)) return false;
    if (observer && api === nextApi && stage === nextStage) return true;
    unbind();
    api = nextApi; stage = nextStage; hero = nextHero;
    const epoch = generation;
    observer = new IntersectionObserver(entries => { if (suspended || epoch !== generation) return; const entry = entries[0]; visible = Boolean(entry?.isIntersecting && entry.intersectionRatio > .04); root.dataset.fxCoreLifeVisibilityR455 = visible ? 'visible' : 'offscreen'; }, { threshold: [0, .04, .2, .55] });
    observer.observe(stage);
    stage.addEventListener('pointerdown', onPointerDown, { passive: true });
    addEventListener('formatx:coreinteraction', onCoreInteraction, { passive: true });
    document.addEventListener('keydown', onKeyDown, { passive: true });
    root.dataset.fxCoreLifeR455 = 'ready'; root.dataset.fxCoreLifeVersionR455 = VERSION;
    root.dataset.fxCoreLivingBehavior = 'native-periodic-surface-energy-and-interaction-r528';
    root.dataset.fxCoreSemanticInteractionR628 = 'activate-refreshes-native-surface-sweep'; root.dataset.fxCoreSemanticInteractionR629 = 'activate-or-release-never-dropped-by-stale-visibility';
    if (!root.dataset.fxCoreEnergyBoltR455?.startsWith('surface-sweep-')) root.dataset.fxCoreEnergyBoltR455 = 'armed-periodic-and-interaction-surface-energy';
    root.dataset.fxCoreIdlePolicyR455 = 'periodic-surface-bursts-between-zero-idle';
    return true;
  }
  function cancelRetry() { if (retryTimer) clearTimeout(retryTimer); retryTimer = 0; }
  function unbind() {
    generation++;
    observer?.disconnect(); observer = null;
    stage?.removeEventListener('pointerdown', onPointerDown);
    removeEventListener('formatx:coreinteraction', onCoreInteraction);
    document.removeEventListener('keydown', onKeyDown);
    api = stage = hero = null; visible = false;
  }
  function boot(attempt = 0) {
    if (suspended) return;
    cancelRetry();
    if (bind()) return;
    if (attempt >= 120) { root.dataset.fxCoreLifeR455 = 'renderer-unavailable'; return; }
    retryTimer = setTimeout(() => { retryTimer = 0; boot(attempt + 1); }, Math.min(180, 30 + attempt * 2));
  }
  function stop() {
    suspended = true; cancelRetry(); unbind();
    root.dataset.fxCoreLifeR455 = 'stopped';
  }
  addEventListener('formatx:real3dready', () => { if (!suspended) boot(); }, { passive: true });
  addEventListener('pagehide', stop, { passive: true });
  addEventListener('pageshow', event => {
    if (!event.persisted || !suspended) return;
    suspended = false; root.dataset.fxCoreLifeR455 = 'booting'; boot();
  }, { passive: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => boot(), { once: true }); else boot();
}());
