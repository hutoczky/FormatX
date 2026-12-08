(function () {
  'use strict';

  /* r408 — semantic reference compatibility layer.
     r244 still creates the reference copy/control DOM required by older modules,
     but it no longer writes physical geometry. The render-blocking CSS plus the
     canonical r268 owner are the only geometry authorities. This removes the
     r244 -> r268 layout ping-pong that was visible to Lighthouse as CLS. */
  const root = document.documentElement;
  const VERSION = 'r244-reference-frame';
  let queued = false;
  let bootObserver = null;
  let bootTimer = 0;

  function installKeyboardModality() {
    if (root.dataset.fxKeyboardNavigationInstalledR425 === 'true') return;
    root.dataset.fxKeyboardNavigationInstalledR425 = 'true';
    root.dataset.fxKeyboardNavigationR425 = 'false';
    addEventListener('keydown', event => {
      if (event.key === 'Tab') setData(root,'fxKeyboardNavigationR425','true');
    }, true);
    addEventListener('pointerdown', () => {
      setData(root,'fxKeyboardNavigationR425','false');
      const skip = document.querySelector('.skip-link');
      if (skip === document.activeElement) skip.blur();
    }, { capture: true, passive: true });
  }

  const mobileViewport = matchMedia('(max-width: 900px)');
  const isMobile = () => mobileViewport.matches;
  const copy = () => root.lang === 'en' ? {
    heading: 'DISCOVER HOW IT WORKS',
    title: 'MAG // LIVE SYSTEM PRESENTATION',
    body: 'MAG retrieves each real FormatX module from its cinematic archive and presents it as a working interactive glass display.',
    ask: 'ASK'
  } : {
    heading: 'A MŰKÖDÉS MEGISMERÉSE',
    title: 'MAG // ÉLŐ RENDSZERBEMUTATÓ',
    body: 'A MAG különböző tárolórekeszekből egyesével előveszi és működő webes kijelzőként átadja a FormatX valódi moduljait.',
    ask: 'KÉRDEZZ'
  };

  // Existing validators and integrations intentionally keep this named no-op.
  // Stylesheet order is static; moving links at runtime would re-run the cascade.
  function ensureStyleLast() {}

  function mutedIcon() {
    return '<span class="fx-wda-sound-icon" data-fx-wda-sound-label="true" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.4h3.2L11 6.3v11.4l-3.8-3.1H4z"/><path d="M16 9l5 6"/><path d="M21 9l-5 6"/></svg></span>';
  }

  // Reconciliation is event driven, not a reason to rewrite unchanged DOM.
  function setText(node,value){if(node&&node.textContent!==value)node.textContent=value;}
  function setAttr(node,name,value){if(node&&node.getAttribute(name)!==value)node.setAttribute(name,value);}
  function setData(node,name,value){if(node&&node.dataset[name]!==value)node.dataset[name]=value;}
  function addClass(node,name){if(node&&!node.classList.contains(name))node.classList.add(name);}

  // R2510: the compatibility layer and r268 must select the same branded
  // owner, otherwise readiness events can move controls between topbars.
  function referenceTopbar(bars,accept=()=>true) {
    // R2666: consume the static NodeList directly, retaining brand priority.
    let first=null;
    for(const bar of bars){
      if(!accept(bar))continue;
      if(first===null)first=bar;
      if(bar.querySelector(':scope > .brand'))return bar;
    }
    if(first===null)return null;
    for(const bar of bars)if(accept(bar)&&bar.querySelector('.brand'))return bar;
    return first;
  }
  function referenceMagLabel(lang) {
    return lang==='en'?'Activate a living core response':'Az élő MAG reakciójának aktiválása';
  }
  function ensureHeaderControls() {
    const bar = referenceTopbar(document.querySelectorAll('.topbar'),node=>node instanceof HTMLElement);
    if (!(bar instanceof HTMLElement)) return {};

    let mag = document.querySelector('.fx-reference-mag-button');
    if (!(mag instanceof HTMLButtonElement)) {
      mag = document.createElement('button');
      mag.className = 'fx-reference-mag-button fx-control-owner-r264';
      mag.type = 'button';
      bar.appendChild(mag);
    }

    let menu = document.querySelector('.fx-reference-menu-button');
    if (!(menu instanceof HTMLButtonElement)) {
      menu = document.createElement('button');
      menu.className = 'fx-reference-menu-button fx-control-owner-r264';
      menu.type = 'button';
      menu.innerHTML = '<span></span><span></span>';
      menu.setAttribute('aria-expanded', 'false');
      bar.appendChild(menu);
    }
    // r268 uses document-level capture ownership, therefore this node can be
    // declared canonical immediately without cloning/replacing it later.
    setData(menu,'fxControlOwnerR268','true');
    setData(menu,'fxControlOwnerR264','true');

    const language = document.querySelector('.fx-language-toggle');
    if (language instanceof HTMLElement && language.parentElement !== bar) bar.appendChild(language);
    if (mag.parentElement !== bar) bar.appendChild(mag);
    if (menu.parentElement !== bar) bar.appendChild(menu);

    const magText = root.lang === 'en' ? 'CORE' : 'MAG';
    if (mag.textContent !== magText) mag.textContent = magText;
    setAttr(mag,'aria-label',referenceMagLabel(root.lang));
    setAttr(menu,'aria-label',root.lang === 'en' ? 'Menu' : 'Menü');

    return { bar, mag, language, menu };
  }

  // R2666: querySelectorAll is static; removing later matches preserves order.
  function retainReferenceNode(hero,selector,tag){
    const nodes=hero.querySelectorAll(selector);
    const first=nodes[0]||document.createElement(tag);
    for(let i=1;i<nodes.length;i++)nodes[i].remove();
    return first;
  }
  function ensureReferenceNodes(hero, grid, space) {
    const strings = copy();

    const heading = retainReferenceNode(hero,'.fx-reference-heading','div');
    if(heading.className!=='fx-reference-heading')heading.className='fx-reference-heading';
    if (heading.textContent !== strings.heading) heading.textContent = strings.heading;

    const proof = retainReferenceNode(hero,'.fx-reference-proof','article');
    if(proof.className!=='fx-reference-proof')proof.className='fx-reference-proof';
    // R2666: the four actual child reads also establish whether a seed is needed.
    // Preserve partial existing markup, just as the previous union selector did.
    let kicker=proof.querySelector('.fx-reference-proof-kicker');
    let title=proof.querySelector('h2');
    let body=proof.querySelector('p');
    let live=proof.querySelector('.fx-reference-liveos');
    if(!kicker&&!title&&!body&&!live){
      proof.innerHTML = '<span class="fx-reference-proof-kicker">MAG // CINEMATIC ARCHIVE</span><h2></h2><p></p><a class="fx-reference-liveos" data-fx-live-os-launcher="true" href="#experience">Live OS</a>';
      kicker=proof.querySelector('.fx-reference-proof-kicker');
      title=proof.querySelector('h2');
      body=proof.querySelector('p');
      live=proof.querySelector('.fx-reference-liveos');
    }
    if (kicker && kicker.textContent !== 'MAG // CINEMATIC ARCHIVE') kicker.textContent = 'MAG // CINEMATIC ARCHIVE';
    if (title && title.textContent !== strings.title) title.textContent = strings.title;
    if (body && body.textContent !== strings.body) body.textContent = strings.body;
    if (live instanceof HTMLAnchorElement) {
      setText(live,'Live OS');
      setAttr(live,'href','#experience');
      setData(live,'fxLiveOsLauncher','true');
      setData(live,'fxLiveOsSurfaceR643','canonical-hero-command-surface');
      setAttr(live,'aria-label',root.lang === 'en' ? 'Open Live OS' : 'Live OS megnyitása');
    }

    let controls = hero.querySelector('.fx-reference-controls-r204');
    if (!(controls instanceof HTMLElement)) {
      controls = document.createElement('div');
      controls.className = 'fx-reference-controls-r204 fx-reference-controls-r264';
      controls.setAttribute('aria-label', root.lang === 'en' ? 'Hero controls' : 'Hero vezérlők');
    } else {
      addClass(controls,'fx-reference-controls-r264');
    }

    let sound = document.querySelector('.fx-three-sound');
    if (!(sound instanceof HTMLButtonElement)) {
      sound = document.createElement('button');
      sound.className = 'fx-three-sound fx-wda-sound-toggle fx-control-owner-r264';
      sound.type = 'button';
      sound.dataset.fxAudioState = 'off';
      sound.setAttribute('aria-pressed', 'false');
      sound.setAttribute('aria-label', root.lang === 'en' ? 'Unmute FormatX cinematic audio' : 'FormatX filmes hang bekapcsolása');
      sound.innerHTML = mutedIcon();
    }

    let rail = controls.querySelector(':scope > .fx-reference-rail') || hero.querySelector('.fx-reference-rail');
    if (!(rail instanceof HTMLElement)) {
      rail = document.createElement('div');
      rail.className = 'fx-reference-rail fx-reference-rail-r264';
      rail.innerHTML = '<button class="fx-reference-ask" type="button" aria-label="Kérdezz"><i aria-hidden="true"></i><span>KÉRDEZZ</span></button>';
    } else {
      addClass(rail,'fx-reference-rail-r264');
    }

    const askLabel = rail.querySelector('.fx-reference-ask span');
    if (askLabel && askLabel.textContent !== strings.ask) askLabel.textContent = strings.ask;

    if (sound.parentElement !== controls) controls.prepend(sound);
    if (rail.parentElement !== controls) controls.appendChild(rail);
    if (controls.parentElement !== space) space.appendChild(controls);

    if (space.nextElementSibling !== heading) space.after(heading);
    if (heading.nextElementSibling !== proof) heading.after(proof);

    return { heading, proof, live, rail, controls, sound };
  }

  // r408: CSS/r268 owns SOUND | ASK geometry. Never write inline
  // position/display/size here; repeated real3d/mobile events must be idempotent.
  function applyControlLayout(nodes, mobile) {
    void mobile;
    addClass(nodes.controls,'fx-reference-controls-r264');
    addClass(nodes.rail,'fx-reference-rail-r264');
    addClass(nodes.sound,'fx-control-owner-r264');
    setData(root,'fxReferenceGeometrySchedulerR304','css-canonical-r408-no-inline-geometry');
  }

  function reconcile() {
    queued = false;
    const hero = document.getElementById('hero');
    const grid = hero?.querySelector(':scope > .hero-grid');
    const space = grid?.querySelector(':scope > .hero-space');
    if (!(hero instanceof HTMLElement) || !(grid instanceof HTMLElement) || !(space instanceof HTMLElement)) return false;

    ensureStyleLast();
    const mobile = isMobile();
    if (mobile) {
      setData(root,'fxMobileLayoutOwner','r207-normal-flow');
      setData(root,'fxReferenceProductionR244','ready');
      setData(root,'fxReferenceComposition','reference-frame-r244');
    } else {
      if (root.dataset.fxMobileLayoutOwner === VERSION || root.dataset.fxMobileLayoutOwner === 'r207-normal-flow') delete root.dataset.fxMobileLayoutOwner;
      setData(root,'fxReferenceProductionR244','desktop');
      setData(root,'fxReferenceComposition','desktop-reference-r244');
    }

    ensureHeaderControls();
    const nodes = ensureReferenceNodes(hero, grid, space);
    const expectedControlOwner = space;
    if (nodes.controls.parentElement !== expectedControlOwner) expectedControlOwner.appendChild(nodes.controls);
    applyControlLayout(nodes, mobile);

    document.querySelectorAll('.fx-loop-hero-clone').forEach(node => setAttr(node,'aria-hidden','true'));
    setData(root,'fxReferenceRuntimeR254',mobile
      ? 'event-driven-r207-owner-r260'
      : 'event-driven-standalone-r260');
    return true;
  }

  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(reconcile);
  }

  function stopBootObserver() {
    bootObserver?.disconnect();
    bootObserver = null;
    if (bootTimer) clearTimeout(bootTimer);
    bootTimer = 0;
  }

  function boot() {
    if (reconcile()) return;
    if (bootObserver) return;
    bootObserver = new MutationObserver(() => {
      if (reconcile()) stopBootObserver();
    });
    bootObserver.observe(document.body || document.documentElement, { subtree: true, childList: true });
    bootTimer = setTimeout(() => {
      stopBootObserver();
      reconcile();
    }, 4000);
  }

  // R2462: geometry is CSS-owned; only a breakpoint change needs semantic
  // reconciliation during resize. Keep all explicit owner/locale events.
  let previousMobile = isMobile();
  function onViewportChange() {
    const mobile = isMobile();
    if (mobile === previousMobile) return;
    previousMobile = mobile;
    schedule();
  }
  if (typeof mobileViewport.addEventListener === 'function') {
    mobileViewport.addEventListener('change', onViewportChange);
  } else {
    addEventListener('resize', onViewportChange, { passive: true });
  }
  addEventListener('orientationchange', schedule, { passive: true });
  for (const eventName of [
    'formatx:real3dready',
    'formatx:coredetailready',
    'formatx:languagechange',
    'formatx:organisminterfaceready',
    'formatx:mobilelayoutready'
  ]) addEventListener(eventName, schedule, { passive: true });

  installKeyboardModality();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
}());
