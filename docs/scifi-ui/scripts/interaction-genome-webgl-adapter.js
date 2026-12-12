(function () {
  'use strict';

  const root = document.documentElement;
  if (root.dataset.fxGenomeWebglAdapter === 'ready-v3') return;
  root.dataset.fxGenomeWebglAdapter = 'loading-v3';

  let renderer = null;
  let canvas = null;
  let stage = null;
  let overlay = null;
  let originalCanvas = null;
  let genomeApi = null;
  let frame = 0;
  let lastRenderedAt = 0;
  let observer = null;
  let resizeObserver = null;
  let targetFrameInterval = 1000 / 45;
  let destroyed = false;
  let suspended = false;
  let pointerStartX = 0;
  let pointerStartY = 0;
  let pointerTravel = 0;
  let suppressNextClick = false;

  const physicalViewportWidth = Math.max(
    innerWidth * (devicePixelRatio || 1),
    screen.width * (devicePixelRatio || 1)
  );
  const fourKResourceMode = physicalViewportWidth >= 3400;
  const fourKFrameCap = 24;

  function effectiveTargetFps(current) {
    const rendererTarget = Math.max(1, Number(current?.targetFps || 45));
    return fourKResourceMode ? Math.min(rendererTarget, fourKFrameCap) : rendererTarget;
  }

  function loadStyle(source, marker) {
    const existing = document.querySelector('link[' + marker + ']');
    if (existing) {
      if (existing.href !== new URL(source, location.href).href) existing.href = source;
      return;
    }
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = source;
    link.setAttribute(marker, 'true');
    document.head.appendChild(link);
  }

  function loadScript(source, marker) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector('script[' + marker + ']');
      if (existing) {
        if (window.FormatXGenomeRenderer3D) resolve();
        else {
          existing.addEventListener('load', resolve, { once: true });
          existing.addEventListener('error', reject, { once: true });
        }
        return;
      }
      const script = document.createElement('script');
      script.src = source;
      script.defer = true;
      script.setAttribute(marker, 'true');
      script.addEventListener('load', resolve, { once: true });
      script.addEventListener('error', reject, { once: true });
      document.head.appendChild(script);
    });
  }

  function waitForGenome(timeout = 30000) {
    return new Promise((resolve, reject) => {
      const started = performance.now();
      function check() {
        if (destroyed) { reject(new Error('Genome lifecycle ended')); return; }
        const api = window.FormatXInteractionGenome;
        const genomeOverlay = document.getElementById('fx-interaction-genome');
        const original = document.getElementById('fx-genome-canvas');
        if (api && genomeOverlay && original) {
          resolve({ api, genomeOverlay, original });
          return;
        }
        if (performance.now() - started > timeout) {
          reject(new Error('Interaction Genome did not initialise'));
          return;
        }
        requestAnimationFrame(check);
      }
      check();
    });
  }

  function status() {
    return renderer?.getStatus?.() || null;
  }

  function publishTelemetry() {
    if (!canvas || !renderer) return;
    const current = status();
    if (!current) return;
    const effectiveFps = effectiveTargetFps(current);
    const fields = {
      fxRendererVersion: current.version,
      fxQuality: current.quality,
      fxTargetFps: effectiveFps,
      fxRendererTargetFps: current.targetFps,
      fxEffectiveDpr: current.effectiveDpr,
      fxResolutionScale: current.resolutionScale,
      fxDynamicScale: current.dynamicScale,
      fxMaxPixels: current.maxPixels,
      fxBackingPixels: current.backingPixels,
      fxParticleCount: current.particles,
      fxNodeInstances: current.nodeInstances,
      fxTubeInstances: current.tubeInstances,
      fxDrawCalls: current.drawCalls,
      fxBloomPasses: current.bloomPasses,
      fxToneMapping: current.toneMapping,
      fxPostProcessing: current.postProcessing,
      fxAdaptiveQuality: current.adaptiveQuality,
      fxIs4k: current.fourK,
      fxResourceCapped: fourKResourceMode,
      fxResizeCount: current.resizeCount,
      fxQualityChanges: current.qualityChanges,
      fxGlErrors: current.glErrors
    };
    Object.entries(fields).forEach(([key, value]) => {
      canvas.dataset[key] = String(value ?? '');
    });
    root.dataset.fxGenomeQuality = current.quality;
    root.dataset.fxGenome4k = current.fourK ? 'adaptive-resource-capped' : 'standard';
    root.dataset.fxGenomeFpsCap = String(effectiveFps);
    root.dataset.fxGenomePipeline = current.postProcessing;
    root.dataset.fxGenomeGeometry = current.instancedMeshes ? 'instanced-meshes' : 'legacy';
  }

  function addHud() {
    if (!stage || stage.querySelector('.fx-genome-renderer-badge')) return;
    const current = status();
    const badge = document.createElement('span');
    badge.className = 'fx-genome-renderer-badge';
    badge.innerHTML = '<b>CINEMATIC WEBGL2</b><small></small>';
    const suffix = current?.fourK ? '4K ADAPTIVE ECO' : String(current?.quality || 'ADAPTIVE').replaceAll('-', ' ').toUpperCase();
    badge.querySelector('small').textContent = suffix + ' · INSTANCED PBR · BLOOM · ' + effectiveTargetFps(current) + ' FPS';

    const depth = document.createElement('i');
    depth.className = 'fx-genome-depth-scale';
    depth.setAttribute('aria-hidden', 'true');

    const pipeline = document.createElement('span');
    pipeline.className = 'fx-genome-pipeline';
    pipeline.setAttribute('aria-hidden', 'true');
    pipeline.innerHTML = '<i></i><i></i><i></i><i></i><b>SCENE</b><b>PBR</b><b>BLOOM</b><b>FILMIC</b>';
    stage.append(badge, depth, pipeline);
  }

  function renderOnce(now) {
    if (!renderer || !canvas || destroyed || suspended || document.hidden || overlay?.dataset.open !== 'true') return false;
    const genomeState = window.FormatXInteractionGenome?.getState?.();
    if (!genomeState) return false;
    renderer.setData(genomeState.items, genomeState.selected);
    const rendered = renderer.render(now);
    if (!rendered) return false;
    canvas.dataset.fxRenderedFrame = String(Number(canvas.dataset.fxRenderedFrame || 0) + 1);
    canvas.dataset.fxRenderedNodes = String(genomeState.items.length);
    canvas.dataset.fxRenderedAt = String(Math.round(now));
    publishTelemetry();
    return true;
  }

  function renderLoop(now) {
    frame = 0;
    if (!renderer || destroyed || suspended || document.hidden || overlay?.dataset.open !== 'true') return;
    const current = status();
    targetFrameInterval = 1000 / effectiveTargetFps(current);
    if (!lastRenderedAt || now - lastRenderedAt >= targetFrameInterval - 1) {
      if (renderOnce(now)) lastRenderedAt = now;
    } else {
      canvas.dataset.fxSkippedFrames = String(Number(canvas.dataset.fxSkippedFrames || 0) + 1);
    }
    // A render callback may close the overlay or lose its context.
    start();
  }

  function start() {
    if (!renderer || frame || destroyed || suspended || document.hidden || overlay?.dataset.open !== 'true') return;
    frame = requestAnimationFrame(renderLoop);
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastRenderedAt = 0;
  }

  function resize() {
    if (!renderer || destroyed || suspended || document.hidden || overlay?.dataset.open !== 'true') return;
    renderer.resize();
    publishTelemetry();
    if (overlay?.dataset.open === 'true' && !document.hidden) renderOnce(performance.now());
  }

  // R2706: a lost or failed private context must never hide the usable
  // Canvas2D instrument. Keep the fallback interactive until a reload.
  function activateFallback() {
    stop();
    observer?.disconnect();
    resizeObserver?.disconnect();
    const previous = renderer;
    renderer = null;
    try { previous?.destroy(); } catch (_) {}
    canvas?.remove();
    canvas = null;
    if (originalCanvas) {
      originalCanvas.style.opacity = '';
      originalCanvas.style.pointerEvents = '';
    }
    if (stage) stage.dataset.renderer = 'canvas2d-fallback';
    root.dataset.fxInteractionGenomeRenderer = 'canvas2d-fallback';
    root.dataset.fxGenomeWebglAdapter = 'fallback';
    document.dispatchEvent(new CustomEvent('formatx:genome-render-owner'));
  }

  function pointerPosition(event) {
    const rectangle = canvas.getBoundingClientRect();
    return { x: event.clientX - rectangle.left, y: event.clientY - rectangle.top };
  }

  // R2711: the Genome is an explicit on-demand instrument. A closed overlay
  // must not retain a second productive WebGL context beside the canonical
  // native MAG owner. Recreate the private renderer only after a real open.
  function releaseRenderer(reason = 'overlay-closed') {
    stop();
    const previous = renderer;
    renderer = null;
    try { previous?.destroy(); } catch (_) {}
    canvas?.remove();
    canvas = null;
    if (originalCanvas) {
      originalCanvas.style.opacity = '';
      originalCanvas.style.pointerEvents = '';
    }
    if (stage) stage.dataset.renderer = 'canvas2d-standby';
    root.dataset.fxInteractionGenomeRenderer = 'deferred-until-open';
    root.dataset.fxGenomeWebglAdapter = 'deferred-until-open';
    root.dataset.fxGenomeReleaseReason = reason;
    document.dispatchEvent(new CustomEvent('formatx:genome-render-owner'));
  }

  function mountRenderer() {
    if (renderer || destroyed || suspended || overlay?.dataset.open !== 'true') return Boolean(renderer);
    if (!stage || !genomeApi || !window.FormatXGenomeRenderer3D) return false;

    const nextCanvas = document.createElement('canvas');
    nextCanvas.className = 'fx-genome-webgl-canvas';
    nextCanvas.tabIndex = 0;
    nextCanvas.setAttribute('aria-label', originalCanvas.getAttribute('aria-label') || 'FormatX Interaction Genome cinematic 3D');
    Object.assign(nextCanvas.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      zIndex: '1',
      touchAction: 'none'
    });
    nextCanvas.dataset.fxRenderedFrame = '0';
    nextCanvas.dataset.fxRenderedNodes = '0';
    nextCanvas.dataset.fxSkippedFrames = '0';
    nextCanvas.dataset.fxGesture = 'idle';
    stage.insertBefore(nextCanvas, originalCanvas);
    canvas = nextCanvas;

    const nextRenderer = window.FormatXGenomeRenderer3D.create(nextCanvas, {
      reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
      onSelect(index) {
        genomeApi.close();
        Promise.resolve(genomeApi.restore(index)).catch(() => {});
      }
    });
    if (!nextRenderer) {
      activateFallback();
      return false;
    }
    renderer = nextRenderer;
    originalCanvas.style.opacity = '0';
    originalCanvas.style.pointerEvents = 'none';
    nextCanvas.addEventListener('webglcontextlost', () => {
      if (canvas === nextCanvas && renderer === nextRenderer) activateFallback();
    }, { once: true });

    const current = status();
    targetFrameInterval = 1000 / effectiveTargetFps(current);
    stage.dataset.renderer = 'webgl2-cinematic-pbr';
    stage.dataset.quality = current.quality;
    root.dataset.fxInteractionGenomeRenderer = 'webgl2-cinematic-pbr';
    root.dataset.fxGenomeWebglAdapter = 'ready-v3';
    root.dataset.fxGenomeResourcePolicy = fourKResourceMode ? 'cinematic-adaptive-v3-4k-eco' : 'cinematic-adaptive-v3';
    delete root.dataset.fxGenomeReleaseReason;
    publishTelemetry();
    addHud();

    nextCanvas.addEventListener('pointerdown', event => {
      pointerStartX = event.clientX;
      pointerStartY = event.clientY;
      pointerTravel = 0;
      suppressNextClick = false;
      nextCanvas.dataset.fxGesture = 'pointer';
    }, { passive: true });
    nextCanvas.addEventListener('pointermove', event => {
      const point = pointerPosition(event);
      renderer?.pointerMove(point.x, point.y, event);
      if (event.buttons) {
        pointerTravel = Math.max(pointerTravel, Math.hypot(event.clientX - pointerStartX, event.clientY - pointerStartY));
        if (pointerTravel > 6) {
          suppressNextClick = true;
          nextCanvas.dataset.fxGesture = 'drag';
        }
      }
    }, { passive: true });
    nextCanvas.addEventListener('pointerup', () => {
      nextCanvas.dataset.fxGesture = suppressNextClick ? 'drag-complete' : 'click-ready';
    }, { passive: true });
    nextCanvas.addEventListener('pointercancel', () => {
      suppressNextClick = true;
      nextCanvas.dataset.fxGesture = 'cancelled';
    }, { passive: true });
    nextCanvas.addEventListener('pointerleave', () => renderer?.pointerLeave(), { passive: true });
    nextCanvas.addEventListener('click', event => {
      if (suppressNextClick || pointerTravel > 6) {
        event.preventDefault();
        event.stopImmediatePropagation();
        suppressNextClick = false;
        pointerTravel = 0;
        nextCanvas.dataset.fxGesture = 'drag-suppressed-click';
        return;
      }
      nextCanvas.dataset.fxGesture = 'node-click';
      renderer?.click();
    });

    document.dispatchEvent(new CustomEvent('formatx:genome-render-owner'));
    document.dispatchEvent(new CustomEvent('formatx:interaction-genome-3d-ready', {
      detail: window.FormatXGenome3DAdapter?.getStatus?.() || status()
    }));
    return true;
  }

  // R2686: BFCache is a suspension, not a terminal GPU teardown.
  function onPageHide(event) {
    if (destroyed) return;
    suspended = true;
    stop();
    if (event.persisted) return;
    destroyed = true;
    observer?.disconnect();
    resizeObserver?.disconnect();
    const previous = renderer;
    renderer = null;
    previous?.destroy();
  }

  function onPageShow(event) {
    if (!event.persisted || destroyed || !suspended) return;
    suspended = false;
    if (overlay?.dataset.open === 'true' && !document.hidden) {
      resize();
      start();
    }
  }

  async function initialise() {
    try {
      loadStyle('./styles/formatx-4k-polish.css?v=20260728-4k-polish-2', 'data-fx-4k-polish-style');
      loadStyle('./styles/interaction-genome-webgl.css?v=20260728-genome-cinematic-v3-r2687-compact-desktop', 'data-fx-genome-webgl-style');
      await loadScript('./scripts/interaction-genome-webgl.js?v=20260728-genome-cinematic-v3-r2703-target-lifecycle-r2711-context-release', 'data-fx-genome-renderer-script');
      if (destroyed) return;
      const { api, genomeOverlay, original } = await waitForGenome();
      if (destroyed) return;
      overlay = genomeOverlay;
      originalCanvas = original;
      stage = original.closest('.fx-genome-stage');
      if (!stage || !window.FormatXGenomeRenderer3D) throw new Error('WebGL Genome stage unavailable');

      genomeApi = api;
      root.dataset.fxGenomeWebglAdapter = 'deferred-until-open';
      root.dataset.fxInteractionGenomeRenderer = 'deferred-until-open';
      stage.dataset.renderer = 'canvas2d-standby';

      observer = new MutationObserver(() => {
        if (overlay.dataset.open === 'true') {
          try {
            if (!mountRenderer()) throw new Error('WebGL Genome renderer was not admitted');
            resize();
            start();
          } catch (error) {
            console.warn('FormatX Interaction Genome renderer admission fallback:', error);
            activateFallback();
          }
        } else {
          releaseRenderer();
        }
      });
      observer.observe(overlay, { attributes: true, attributeFilter: ['data-open'] });

      if ('ResizeObserver' in window) {
        resizeObserver = new ResizeObserver(() => resize());
        resizeObserver.observe(stage);
      } else {
        addEventListener('resize', resize, { passive: true });
      }

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) stop();
        else if (overlay.dataset.open === 'true') {
          if (!renderer) mountRenderer();
          resize();
          start();
        }
      });

      window.FormatXGenome3DAdapter = Object.freeze({
        version: 'cinematic-adaptive-v3-gesture-safe-4k-eco-release-on-close',
        getStatus: () => {
          const currentStatus = status();
          return currentStatus ? {
            ...currentStatus,
            targetFps: effectiveTargetFps(currentStatus),
            rendererTargetFps: currentStatus.targetFps,
            fourKResourceMode
          } : null;
        },
        renderOnce: () => overlay?.dataset.open === 'true' && mountRenderer() && renderOnce(performance.now())
      });

      if (overlay.dataset.open === 'true') {
        if (!mountRenderer()) throw new Error('WebGL Genome renderer was not admitted');
        resize();
        start();
      }
    } catch (error) {
      if (destroyed) return;
      console.warn('FormatX Interaction Genome cinematic adapter fallback:', error);
      activateFallback();
    }
  }

  addEventListener('pagehide', onPageHide, { passive: true });
  addEventListener('pageshow', onPageShow, { passive: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialise, { once: true });
  else initialise();
}());
