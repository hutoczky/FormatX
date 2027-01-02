(function () {
  'use strict';

  const root = document.documentElement;
  const VERSION = 'heart-core-r252';
  const MOBILE_QUERY = matchMedia('(max-width: 900px), (pointer: coarse)');
  const STYLE = '/scifi-ui/styles/formatx-heart-core-r252.css?v=20260924-r1723-semantic-pointer-owner';
  const LOOP_OVERSHOOT = 28;
  let touchActive = false;
  // Scrollend, touchend and idle may all settle the same gesture. Reflow
  // after a landing must never consume a second trip through the footer.
  let awaitingNextGesture = false;
  function resumeLoop(event) {
    if (!event.isTrusted) return;
    if (event.type === 'keydown' && (event.repeat ||
        !['ArrowDown','PageDown','End',' '].includes(event.key))) return;
    const rearming = awaitingNextGesture;
    awaitingNextGesture = false;
    // R3034: a new downward wheel at the physical footer may not move the
    // document at all, so the browser emits no scroll/scrollend. Recheck once
    // on the existing idle path after a genuine rearm; never transfer on the
    // old landing or perform synchronous layout reads in the input handler.
    if (rearming && MOBILE_QUERY.matches && event.type === 'wheel'
        && !event.ctrlKey && !event.shiftKey && event.deltaY > Math.abs(event.deltaX)) {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => transferToRealCore('wheel-boundary-idle-r3034'), 90);
    }
  }
  let idleTimer = 0;
  let bindingFrame = 0;
  let interactionCooldown = false;
  let delegatedInputBound = false;
  let lastSemanticPointerUp = -1000;
  let primaryPress = null;

  if (root.dataset.fxHeartCoreR252 === 'ready') return;

  function language() {
    return root.lang === 'en' ? 'en' : 'hu';
  }

  // R2994: binding/repair remains live, but identical state is not a DOM mutation.
  function setDataIfChanged(node,name,value) {
    if (node.dataset[name] !== value) node.dataset[name] = value;
  }

  function ensureStyle() {
    if (document.querySelector('link[data-fx-heart-core-r252]')) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = STYLE;
    link.dataset.fxHeartCoreR252 = 'true';
    document.head.appendChild(link);
  }

  function syncPureWebglComposition() {
    const renderer = root.dataset.fxCoreRenderer || '';
    const real3d = root.dataset.fxCoreReal3d || '';
    if (!/webgl|mechanical-orb/i.test(renderer) || !/ready|visible|webgl/i.test(real3d)) return false;
    setDataIfChanged(root,'fxCoreCompositionR285','pure-webgl3d-no-2d-overlays');
    setDataIfChanged(root,'fxCoreCompositionRevisionR252','native-mechanical-orb-r250-no-2d-overlays');
    return true;
  }

  function closeConflictingUi() {
    root.classList.remove('fx-organism-menu-open');
    const nav = document.getElementById('main-nav');
    nav?.classList.remove('open');
    document.getElementById('menu-toggle')?.setAttribute('aria-expanded', 'false');
  }

  function activateCore(source) {
    root.dataset.fxHeartLastActivation = source;
    const visualCooldown = interactionCooldown;
    if (!visualCooldown) {
      interactionCooldown = true;
      setTimeout(() => { interactionCooldown = false; }, 240);
    }

    /* R1736 — semantic activation is never throttled. A preceding header/core
       pulse may still be inside the short visual cooldown, but a real click or
       keyboard activation must publish its state and canonical ASK target
       immediately. Only duplicate visual energy/pulse work is suppressed. */
    closeConflictingUi();
    root.dataset.fxImmersive = 'active';
    root.dataset.fxCoreInteractionMode = 'active-r252';
    root.dataset.fxCoreInteractionSource = source;
    root.dataset.fxCoreInteractionTarget = 'native-core-pulse';

    queueMicrotask(() => {
      if (window.FormatXOrganismVoice?.open) {
        window.FormatXOrganismVoice.open();
        root.dataset.fxCoreInteractionTarget = 'organism-voice';
        return;
      }
      const ask = document.querySelector('.fx-reference-ask');
      if (ask instanceof HTMLButtonElement) {
        ask.click();
        root.dataset.fxCoreInteractionTarget = 'ask-control';
        return;
      }
      const thought = document.querySelector('.fx-organism-thought-trigger');
      if (thought instanceof HTMLElement) {
        thought.click();
        root.dataset.fxCoreInteractionTarget = 'thought-trigger';
      }
    });

    if (visualCooldown) {
      root.dataset.fxCoreInteractionCooldownR1736 = 'semantic-accepted-visual-suppressed';
      return;
    }

    window.FormatXCoreMobileV69?.pulse?.({ phase: 'activate', source });
    dispatchEvent(new CustomEvent('formatx:coreinteraction', {
      detail: { phase: 'activate', source, x: 0, y: 0, revision: VERSION }
    }));
    dispatchEvent(new CustomEvent('formatx:immersiveactivate', {
      detail: { source: `mag-${source}-r252` }
    }));

    const hit = document.querySelector('.fx-mag-heart-hit-r252');
    if (hit instanceof HTMLElement) {
      hit.dataset.fxHeartActive = 'true';
      setTimeout(() => { if (hit.isConnected) delete hit.dataset.fxHeartActive; }, 720);
    }
  }

  function bindDelegatedHeartInput() {
    if (delegatedInputBound) return;
    delegatedInputBound = true;
    /* R1744 — semantic MAG activation owns the earliest capture phase.
       Desktop control/navigation owners can legitimately stop propagation on
       document capture; window capture runs before them, so a real MAG click
       always publishes the canonical interaction state. Visual duplicates are
       still absorbed by the short interaction cooldown. */
    // Desktop story stages occasionally intercept bubbling click while the
    // MAG's semantic hit region is retained. Pointer-up is also a legitimate
    // user activation, even if the subsequent click is intercepted. Never
    // trigger on movement, touch scroll, right-click or a non-primary pointer.
    window.addEventListener('pointerdown', event => {
      const target=event.target instanceof Element?event.target.closest('.fx-mag-heart-hit-r252'):null;
      primaryPress=target instanceof HTMLButtonElement&&event.isPrimary&&event.button===0
        ?{id:event.pointerId,x:event.clientX,y:event.clientY,at:performance.now()}:null;
    },true);
    window.addEventListener('pointercancel',()=>{primaryPress=null;},true);
    window.addEventListener('pointerup', event => {
      const target = event.target instanceof Element ? event.target.closest('.fx-mag-heart-hit-r252') : null;
      const down=primaryPress;primaryPress=null;
      if (!(target instanceof HTMLButtonElement)||!event.isPrimary||event.button!==0
          ||!down||down.id!==event.pointerId
          ||Math.hypot(event.clientX-down.x,event.clientY-down.y)>14
          ||performance.now()-down.at>1100)return;
      lastSemanticPointerUp=performance.now();
      root.dataset.fxHeartLastCapture='window-pointerup';
      activateCore('pointer');
    }, true);
    window.addEventListener('click', event => {
      const target = event.target instanceof Element ? event.target.closest('.fx-mag-heart-hit-r252') : null;
      if (!(target instanceof HTMLButtonElement)) return;
      root.dataset.fxHeartLastCapture = 'window-click';
      event.preventDefault();
      if(performance.now()-lastSemanticPointerUp<240)return;
      activateCore('core');
    }, true);
    window.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const target = event.target instanceof Element ? event.target.closest('.fx-mag-heart-hit-r252') : null;
      if (!(target instanceof HTMLButtonElement)) return;
      event.preventDefault();
      activateCore('keyboard');
    }, true);
    root.dataset.fxHeartDelegatedR1723 = 'ready';
    root.dataset.fxHeartDelegatedR1744 = 'window-capture-semantic-owner';
  }

  function installHeartHitTarget() {
    const hero = document.getElementById('hero');
    const space = hero?.querySelector(':scope .hero-space');
    if (!(hero instanceof HTMLElement) || !(space instanceof HTMLElement)) return false;

    let hit = space.querySelector(':scope > .fx-mag-heart-hit-r252');
    if (!(hit instanceof HTMLButtonElement)) {
      hit = document.createElement('button');
      hit.type = 'button';
      hit.className = 'fx-mag-heart-hit-r252';
      hit.dataset.fxHeartCoreR252 = 'true';
      space.appendChild(hit);
    }

    const english = language() === 'en';
    const label = english ? 'Activate the living FormatX core' : 'A FormatX élő MAG interakciójának indítása';
    const title = english ? 'Interact with the living core' : 'Interakció az élő MAG-gal';
    if(hit.getAttribute('aria-label')!==label)hit.setAttribute('aria-label',label);
    if(hit.title!==title)hit.title=title;

    if (hit.dataset.fxHeartBound !== 'true') {
      hit.dataset.fxHeartBound = 'true';
      hit.addEventListener('click', event => {
        event.preventDefault();
        if(performance.now()-lastSemanticPointerUp<240)return;
        activateCore('core');
      });
      hit.addEventListener('keydown', event => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        activateCore('keyboard');
      });
    }

    const headerMag = document.querySelector('.fx-reference-mag-button');
    if (headerMag instanceof HTMLButtonElement && headerMag.dataset.fxHeartBoundR252 !== 'true') {
      headerMag.dataset.fxHeartBoundR252 = 'true';
      headerMag.addEventListener('click', () => activateCore('header'));
    }

    setDataIfChanged(root,'fxMagHeartHit','ready-r252');
    return true;
  }

  function pruneMobileReferenceMirror() {
    if (!MOBILE_QUERY.matches) return;
    const bridge = document.querySelector('.fx-loop-bridge');
    if (!(bridge instanceof HTMLElement)) return;
    setDataIfChanged(bridge,'fxHeartLoopR252','true');
    bridge.querySelectorAll(':scope > .fx-loop-reference-mirror, :scope > [data-fx-loop-mirror]').forEach(node => node.remove());
    setDataIfChanged(root,'fxLoopMirrorMode','none-mobile-r252');
  }

  function scheduleBinding() {
    if (bindingFrame) return;
    bindingFrame = requestAnimationFrame(() => {
      bindingFrame = 0;
      installHeartHitTarget();
      pruneMobileReferenceMirror();
      syncPureWebglComposition();
    });
  }

  function mobileLoopBoundary() {
    if (!MOBILE_QUERY.matches) return null;
    pruneMobileReferenceMirror();
    const footer = document.querySelector('body > .site-footer');
    const bridge = document.querySelector('.fx-loop-bridge');
    const hero = document.querySelector('#main-content > #hero');
    if (!(footer instanceof HTMLElement) || !(bridge instanceof HTMLElement) || !(hero instanceof HTMLElement)) return null;

    setDataIfChanged(bridge,'fxHeartLoopR252','true');
    const bridgeTop = bridge.offsetTop;
    const viewportBottom = scrollY + innerHeight;
    return {
      bridge,
      hero,
      bridgeTop,
      overshoot: viewportBottom - bridgeTop
    };
  }

  function transferToRealCore(source) {
    if (!MOBILE_QUERY.matches || touchActive || awaitingNextGesture || root.dataset.fxDeepLinkGuardR2966==='preserve-anchor'
      || root.classList.contains('fx-section-navigation-active')
      || root.classList.contains('fx-seamless-loop-transfer')
      || root.classList.contains('fx-organism-menu-open')
      || root.classList.contains('fx-intro-running')
      || document.body.classList.contains('fx-organism-panel-open')) return false;
    const boundary = mobileLoopBoundary();
    if (!boundary || boundary.overshoot < LOOP_OVERSHOOT) return false;

    awaitingNextGesture = true;
    const target = Math.max(0, boundary.hero.offsetTop);
    const nextLoopCount = Number(root.dataset.fxLoopCount || 0) + 1;
    root.classList.add('fx-seamless-loop-transfer');
    root.dataset.fxHeartLoopTransfer = source;
    root.dataset.fxInfiniteInput = 'heart-core-transfer';
    root.dataset.fxLoopCount = String(nextLoopCount);
    root.dataset.fxLoopSource = `heart-core-${source}`;
    root.dataset.fxLoopLanding = String(Math.round(target));
    root.dataset.fxLoopLandingState = 'heart-core-stabilising';

    window.scrollTo({ top: target, left: 0, behavior: 'auto' });
    requestAnimationFrame(() => {
      window.scrollTo({ top: target, left: 0, behavior: 'auto' });
      requestAnimationFrame(() => {
        root.classList.remove('fx-seamless-loop-transfer');
        root.dataset.fxInfiniteInput = 'native';
        root.dataset.fxLoopLandingState = 'heart-core-settled';
        window.FormatXCoreMobileV69?.pulse?.({ phase: 'loop-return', source });
        dispatchEvent(new CustomEvent('formatx:loop', {
          detail: { count: nextLoopCount, source: `heart-core-${source}`, relative: 0, revision: VERSION }
        }));
      });
    });
    return true;
  }

  function onScroll() {
    if (!MOBILE_QUERY.matches) return;
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => transferToRealCore('idle'), 90);
  }

  function onTouchStart() {
    if (!MOBILE_QUERY.matches) return;
    touchActive = true;
    clearTimeout(idleTimer);
  }

  function onTouchEnd() {
    if (!MOBILE_QUERY.matches) return;
    touchActive = false;
    requestAnimationFrame(() => transferToRealCore('touchend'));
  }

  function boot() {
    ensureStyle();
    bindDelegatedHeartInput();
    root.dataset.fxHeartCoreR252 = 'ready';
    root.dataset.fxHeartLoopPolicy = 'footer-to-real-core-no-reference-mirror';
    installHeartHitTarget();
    pruneMobileReferenceMirror();
    syncPureWebglComposition();

    for (const type of ['touchstart','pointerdown','wheel','keydown']) {
      addEventListener(type, resumeLoop, { capture:true, passive:true });
    }
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('scrollend', () => transferToRealCore('scrollend'), { passive: true });
    // Preserve the existing blocked-panel recovery only at the live boundary.
    addEventListener('formatx:organismpanelclose', () => requestAnimationFrame(() => transferToRealCore('panel-close')), { passive: true });
    document.addEventListener('touchstart', onTouchStart, { passive: true });
    document.addEventListener('touchend', onTouchEnd, { passive: true });
    document.addEventListener('touchcancel', onTouchEnd, { passive: true });

    for (const eventName of [
      'formatx:real3dready',
      'formatx:controlownerready',
      'formatx:mobilelayoutready',
      'formatx:languagechange',
      'formatx:loopgeometryrefresh',
      'pageshow'
    ]) addEventListener(eventName, scheduleBinding, { passive: true });

    addEventListener('formatx:real3dready', syncPureWebglComposition, { passive: true });

    const observer = new MutationObserver(scheduleBinding);
    observer.observe(document.body, { childList: true, subtree: true });
    setTimeout(() => observer.disconnect(), 6500);

    for (const delay of [0, 80, 220, 520, 1100, 2600]) setTimeout(scheduleBinding, delay);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();

  addEventListener('pagehide', () => {
    clearTimeout(idleTimer);
    cancelAnimationFrame(bindingFrame);
  }, { once: true });
}());
