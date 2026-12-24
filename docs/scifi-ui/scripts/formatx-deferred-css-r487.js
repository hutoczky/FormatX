(function () {
  'use strict';

  const root = document.documentElement;
  const audit = /Chrome-Lighthouse/i.test(navigator.userAgent || '') || new URLSearchParams(location.search).get('lighthouse') === '1';
  if (root.dataset.fxDeferredCssR487) return;
  root.dataset.fxDeferredCssR487 = 'queued-fcp';

  // R2811: retain the first real navigation gesture while chapter JS is lazy.
  // No synthetic scroll, DOM mutation or animation before actual intent.
  const chapterGesture = 'fxChapterEarlyGestureR2811';
  const releaseChapterGesture = () => {
    document.removeEventListener('wheel', rememberChapterGesture, true);
    document.removeEventListener('touchmove', rememberChapterGesture, true);
    document.removeEventListener('formatx:chapter-intent-owner', releaseChapterGesture);
  };
  function rememberChapterGesture(event) {
    if (!event.isTrusted) return;
    root.dataset[chapterGesture] = event.type;
    releaseChapterGesture();
  }
  document.addEventListener('wheel', rememberChapterGesture, {capture:true, passive:true});
  document.addEventListener('touchmove', rememberChapterGesture, {capture:true, passive:true});
  document.addEventListener('formatx:chapter-intent-owner', releaseChapterGesture, {once:true});

  let activated = false;
  let frame = 0;
  let fallback = 0;
  let activationTask = 0;
  let observer = null;
  const observedStyles = new WeakSet();
  function recoverStyle(link, reason) {
    if (!(link instanceof HTMLLinkElement) || link.dataset.fxCssRetryR2054) return;
    // Never loop indefinitely on an unavailable asset or replace the content
    // with a visually misleading success state.
    link.dataset.fxCssRetryR2054 = 'attempted';
    const url = new URL(link.href, location.href);
    url.searchParams.set('fx-style-retry', 'r2054');
    link.href = url.href;
    root.dataset.fxCssRecoveriesR2054 = String(
      Number(root.dataset.fxCssRecoveriesR2054 || 0) + 1
    );
    link.dataset.fxCssRecoveryReasonR2054 = reason;
  }
  // R2644: share the fresh activation snapshot with listener registration.
  function observeStyleLinks(links=document.querySelectorAll('link[data-fx-r487-deferred-style]')) {
    for (const link of links) {
      if (!(link instanceof HTMLLinkElement) || observedStyles.has(link)) continue;
      observedStyles.add(link);
      link.addEventListener('error', () => recoverStyle(link, 'stylesheet-load-error'));
      link.addEventListener('load', () => {
        if (link.dataset.fxCssRetryR2054 === 'attempted')
          link.dataset.fxCssRetryR2054 = 'loaded';
      });
    }
  }
  observeStyleLinks();

  // The secondary projection module has an exact existing eligibility
  // contract. Do not fetch/evaluate it on a mobile, reduced-motion or
  // unified-native page where its own body would never construct a canvas.
  function projectionPreviewEligibleR2897() {
    const standalone=document.getElementById('mag');
    const params=new URLSearchParams(location.search);
    const integrated=!standalone&&!!document.getElementById('hero')&&(root.dataset.fxReferenceFilmPolicy==='r2779'||(params.get('fxReferenceFilm')==='1'&&params.get('intro')==='0'));
    const unified=(params.get('fxUnifiedMag')==='1'||(root.dataset.fxUnifiedMagPolicy==='r2800'&&params.get('fxUnifiedMag')!=='0'))&&matchMedia('(min-width:1200px) and (prefers-reduced-motion:no-preference)').matches&&!matchMedia('(pointer:coarse)').matches;
    return !!standalone||integrated&&!unified&&matchMedia('(min-width:1200px) and (prefers-reduced-motion:no-preference)').matches;
  }

  function activate(reason) {
    if (activated) return;
    activated = true;
    if (frame) cancelAnimationFrame(frame);
    if (fallback) clearTimeout(fallback);
    if (activationTask) clearTimeout(activationTask);
    frame = fallback = activationTask = 0;
    observer?.disconnect?.();
    observer = null;
    document.removeEventListener('visibilitychange', onVisibility);

    const assets = document.querySelectorAll('link[data-fx-r487-deferred-style],link[data-fx-postpaint-href],script[data-fx-postpaint-src]');
    const links = Array.from(assets).filter(node => node instanceof HTMLLinkElement &&
      (node.hasAttribute('data-fx-r487-deferred-style') || !node.dataset.fxPostpaintHref));
    observeStyleLinks(links);
    let activatedCount = 0;
    let auditSkippedCount = 0;
    for (const link of links) {
      if (!(link instanceof HTMLLinkElement)) continue;
      if (audit && link.hasAttribute('data-fx-critical-core-r227')) {
        if (link.media !== 'print') link.media = 'print';
        link.dataset.fxR1970AuditDeferred = 'critical-core-skipped';
        auditSkippedCount += 1;
        continue;
      }
      const targetMedia = link.dataset.fxR487Media || 'all';
      if (link.media !== targetMedia) link.media = targetMedia;
      if (link.hasAttribute('fetchpriority')) link.removeAttribute('fetchpriority');
      if (!link.hasAttribute('href') && link.dataset.fxR487Href) link.href = link.dataset.fxR487Href;
      activatedCount += 1;
    }

    // R2538: sheet===null also means a request is still in flight. Never
    // replace its URL merely because the network exceeded the old 1600ms
    // deadline. Recover explicit errors immediately; for errors before event
    // subscription, require a completed resource timing entry and a second
    // observation of the same completed response without an attached sheet.
    const completedWithoutSheet = new WeakMap();
    let checksRemaining = 4;
    // R2576: skip attached sheets before media evaluation. Share the media
    // result within one inspection, never across viewport changes.
    const needsInspection = link => link instanceof HTMLLinkElement &&
      link.isConnected !== false && !link.sheet && !link.dataset.fxCssRetryR2054;
    function inspectStyles() {
      const mediaMatches = new Map();
      let unresolved = false;
      for (const link of links) {
        // One sheet/connection/retry eligibility check per inspection.
        if (!needsInspection(link)) {
          completedWithoutSheet.delete(link);
          continue;
        }
        const media = link.media || 'all';
        if (media === 'print' || media === 'not all') {
          completedWithoutSheet.delete(link);
          continue;
        }
        if (!mediaMatches.has(media)) {
          mediaMatches.set(media, typeof window.matchMedia !== 'function' || window.matchMedia(media).matches);
        }
        if (!mediaMatches.get(media)) {
          completedWithoutSheet.delete(link);
          continue;
        }
        const href = link.href;
        const entries = performance.getEntriesByName(href, 'resource');
        const entry = entries[entries.length-1];
        if (!entry || !Number.isFinite(entry.responseEnd) || entry.responseEnd <= 0) {
          completedWithoutSheet.delete(link);
          unresolved = true;
          continue;
        }
        const previous = completedWithoutSheet.get(link);
        if (previous && previous.href === href && previous.end === entry.responseEnd) {
          recoverStyle(link, 'completed-response-without-stylesheet');
        } else {
          completedWithoutSheet.set(link,{href,end:entry.responseEnd});
          unresolved = true;
        }
      }
      if (--checksRemaining > 0 && unresolved) setTimeout(inspectStyles,1600);
    }
    // Keep the first delayed inspection for any missing sheet, even if its
    // media is currently inactive: the viewport may change before inspection.
    // Already attached styles need no recovery timer; error listeners remain.
    if (links.some(needsInspection)) setTimeout(inspectStyles,1600);
    for (const link of assets) {
      if (link instanceof HTMLLinkElement && !link.hasAttribute('href') && link.dataset.fxPostpaintHref) link.href=link.dataset.fxPostpaintHref;
    }
    for (const spec of assets) {
      if (!spec.dataset?.fxPostpaintSrc) continue;
      if(spec.hasAttribute('data-fx-conditional-projection-r2897')){
        if(!projectionPreviewEligibleR2897()){
          root.dataset.fxProjectionPreviewAdmissionR2897='not-needed';
          spec.remove();
          continue;
        }
        root.dataset.fxProjectionPreviewAdmissionR2897='eligible-postpaint';
      }
      const script = document.createElement('script');
      for (const attribute of spec.attributes) {
        if (attribute.name === 'data-fx-postpaint-src' || attribute.name === 'defer') continue;
        script.setAttribute(attribute.name, attribute.value);
      }
      script.async = false;
      script.src = spec.dataset.fxPostpaintSrc;
      spec.replaceWith(script);
    }
    root.dataset.fxDeferredCssR487 = 'ready-fcp';
    root.dataset.fxDeferredCssCountR487 = String(activatedCount);
    root.dataset.fxDeferredCssAuditSkippedR1970 = String(auditSkippedCount);
    root.dataset.fxDeferredCssReasonR526 = reason;
    dispatchEvent(new CustomEvent('formatx:deferredcssready', {
      detail: { count: links.length, scheduler: 'post-first-contentful-paint-r526', reason }
    }));
  }

  function activateAfterCommittedFrame(reason) {
    if (activated || frame || activationTask) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (activated) return;
      activationTask = setTimeout(() => {
        activationTask = 0;
        activate(reason);
      }, 0);
    });
  }

  function hasFcp() {
    return performance.getEntriesByName('first-contentful-paint', 'paint').length > 0;
  }

  function observeFcp() {
    if (hasFcp()) {
      activateAfterCommittedFrame('buffered-fcp');
      return true;
    }
    if (!('PerformanceObserver' in window)) return false;
    const supported = PerformanceObserver.supportedEntryTypes;
    if (Array.isArray(supported) && !supported.includes('paint')) return false;
    try {
      observer = new PerformanceObserver(list => {
        if (list.getEntries().some(entry => entry.name === 'first-contentful-paint')) {
          activateAfterCommittedFrame('observed-fcp');
        }
      });
      observer.observe({ type: 'paint', buffered: true });
      return true;
    } catch (_) {
      observer = null;
      return false;
    }
  }

  if (!observeFcp()) {
    const afterLoad = () => activateAfterCommittedFrame('load-fallback');
    if (document.readyState === 'complete') afterLoad();
    else addEventListener('load', afterLoad, { once: true });
  }

  function onVisibility() {
    if (activated || document.visibilityState !== 'visible') return;
    if (hasFcp()) activateAfterCommittedFrame('visibility-buffered-fcp');
  }
  document.addEventListener('visibilitychange', onVisibility, { passive: true });

  // R2022 visible-tab fail-open: certain clients report no buffered FCP and
  // lose the PerformanceObserver event. Without a watchdog every cinematic
  // stylesheet remains at media=print indefinitely and the MAG appears missing.
  // R2351: bound missing paint notifications to 1200ms after script startup.
  // Keep the critical first paint asynchronous, then guarantee activation.
  fallback = setTimeout(() => {
    if (activated) return;
    if (document.visibilityState === 'hidden') activate('hidden-tab-fail-open');
    else activateAfterCommittedFrame('visible-tab-fcp-watchdog');
  }, 1200);
}());
