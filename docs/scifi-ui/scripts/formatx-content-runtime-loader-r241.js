/* FormatX R497 — semantic-first, interaction-deferred content enhancements.
   Production owns every layout-critical stylesheet before first paint. This
   loader may mount enhancement scripts after explicit intent, but it must never
   mutate stylesheet media and therefore cannot change document geometry. */
(function () {
  'use strict';

  const root = document.documentElement;
  if (root.dataset.fxContentRuntimeR241) return;

  const template = document.getElementById('fx-content-runtime-r241');
  if (!(template instanceof HTMLTemplateElement)) {
    root.dataset.fxContentRuntimeR241 = 'missing-template';
    return;
  }

  const specs = Array.from(template.content.querySelectorAll('script[src]'));
  const mounted = new Set();
  let started = false;
  const passive = { passive: true };
  const listeners = [
    ['wheel', passive],
    ['touchstart', passive],
    ['pointerdown', passive],
    ['keydown', false]
  ];

  function mount(spec) {
    const raw = spec.getAttribute('src');
    if (!raw) return;
    const absolute = new URL(raw, document.baseURI).href;
    if (mounted.has(absolute) || Array.from(document.scripts).some(script => script.src === absolute)) return;

    mounted.add(absolute);
    const script = document.createElement('script');
    script.async = false;
    for (const attribute of spec.attributes) {
      if (attribute.name === 'defer' || attribute.name === 'src') continue;
      script.setAttribute(attribute.name, attribute.value);
    }
    script.src = raw;
    document.head.appendChild(script);
  }

  function reservedInteraction(event) {
    if (root.dataset.fxOrganismThought === 'open') return true;
    const target = event?.target instanceof Element ? event.target : null;
    return Boolean(target?.closest('.fx-organism-dialogue,.fx-reference-ask,.fx-reference-pause,.fx-three-sound,#menu-toggle,.fx-language-toggle,.fx-reference-mag-button'));
  }

  function onIntent(event) {
    if (reservedInteraction(event)) return;
    if (event?.type === 'keydown' && (event.ctrlKey || event.metaKey) && String(event.key || '').toLowerCase() === 'k') {
      event.preventDefault();
      root.dataset.fxLiveOsOpenPendingR644 = 'true';
      root.dataset.fxLiveOsOpenSourceR644 = 'keyboard-shortcut';
      start();
      dispatchEvent(new CustomEvent('formatx:request-live-os',{detail:{source:'keyboard-shortcut-r644'}}));
      return;
    }
    start();
  }

  function disarm() {
    for (const [type, options] of listeners) removeEventListener(type, onIntent, options);
  }

  function start() {
    if (started) return;
    started = true;
    disarm();
    specs.forEach(mount);
    root.dataset.fxDeferredVisualStylesR300 = 'production-css-owned-r497';
    root.dataset.fxContentRuntimeR241 = 'requested-r497-user-intent';
  }

  // Keep the genuine launcher through the lazy import. Touch activation
  // need not move focus to the trigger, so activeElement is insufficient.
  let pendingReturn=null;
  addEventListener('click',event=>{
    if(!event.isTrusted||event.button!==0||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
    const trigger=event.target?.closest?.('[data-fx-live-os-launcher],[data-fx-live-os-cta]');
    if(trigger&&location.hash!=='#live-operating-system')
      pendingReturn={trigger,href:location.href,x:scrollX,y:scrollY};
  },true);
  addEventListener('formatx:take-live-os-origin',event=>{
    if(pendingReturn&&pendingReturn.href===location.href&&pendingReturn.trigger.isConnected)
      event.detail.origin=pendingReturn;
    pendingReturn=null;
  });
  addEventListener('pagehide',()=>{pendingReturn=null;});
  function requestLiveOsRuntime(event) {
    const target = event?.target instanceof Element
      ? event.target.closest('[data-fx-live-os-launcher],[data-fx-live-os-cta]')
      : null;
    if (!(target instanceof HTMLElement)) return;
    event.preventDefault();
    root.dataset.fxLiveOsOpenPendingR644 = 'true';
    root.dataset.fxLiveOsOpenSourceR644 = 'launcher-click';
    start();
    dispatchEvent(new CustomEvent('formatx:request-live-os',{detail:{source:'launcher-click-r644'}}));
    root.dataset.fxLiveOsBootstrapR644 = 'persistent-open-request-no-polling';
  }

  // Browser-generated scroll events are not explicit intent and never activate
  // enhancements. Wheel, pointer/touch and keyboard actions remain deliberate
  // user signals, while CSS geometry stays immutable throughout the session.
  root.dataset.fxContentRuntimeR241 = 'armed-r497-user-intent';
  root.dataset.fxDeferredVisualStylesR300 = 'production-css-owned-r497';
  root.dataset.fxFirstFrameStabilityR283 = 'immutable-css-r497';
  for (const [type, options] of listeners) addEventListener(type, onIntent, options);
  // The actual mobile hero CTA is visible before feedback/content scripts
  // finish mounting. Its first genuine click must own the same persistent
  // runtime request; do not rely on a later listener or hidden proxy click.
  function requestPrimaryLiveOs(event){
    const target=event.target instanceof Element?event.target.closest('[data-fx-live-os-cta]'):null;
    if(!target||!event.isTrusted||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    requestLiveOsRuntime(event);
    event.stopImmediatePropagation();
  }
  document.addEventListener('click',requestPrimaryLiveOs,true);
  document.addEventListener('click', requestLiveOsRuntime);

  // Deep links and the explicit immersive action are deliberate navigation
  // intent, so enhancement scripts may mount without touching stylesheet media.
  addEventListener('formatx:immersiveactivate', start, { passive: true });
  addEventListener('pagehide',()=>{document.removeEventListener('click',requestPrimaryLiveOs,true);document.removeEventListener('click',requestLiveOsRuntime);},{once:true});
  if (location.hash && location.hash !== '#top' && location.hash !== '#hero') start();
}());
