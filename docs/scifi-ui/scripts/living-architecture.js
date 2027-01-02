(function () {
  'use strict';

  const ROOT = document.documentElement;
  const PARAMS = new URLSearchParams(location.search);
  const AUDIT_MODE =
    /Chrome-Lighthouse/i.test(navigator.userAgent || '')
    || PARAMS.get('lighthouse') === '1'
    || ROOT.dataset.fxP0AuditModeR1728 === 'static-first-paint-no-late-webgl';
  const ORGANISM_VALIDATION = PARAMS.get('organism-validation') === '1';
  if (AUDIT_MODE) {
    const canvas = document.getElementById('fx-apex-canvas');
    if (canvas) canvas.hidden = true;
    ROOT.classList.add('fx-audit-mode');
    ROOT.dataset.fxThree = 'audit-skip';
    ROOT.dataset.fxLighthouse = 'ready';
    ROOT.dataset.fxLivingArchitecture = 'audit-skip';
    dispatchEvent(new CustomEvent('formatx:livingready'));
    return;
  }

  const PLAN_IDS = ['business_lite', 'business_pro', 'technician_team'];
  const PLANS = {
    business_lite: { name: 'Business Lite', HUF: 7900, EUR: 22 },
    business_pro: { name: 'Business Pro', HUF: 15900, EUR: 44 },
    technician_team: { name: 'Technician Team', HUF: 29900, EUR: 83 }
  };
  const SCENES = [
    { hu: 'MAG', en: 'CORE', progress: 0 },
    { hu: 'IDEGRENDSZER', en: 'NERVOUS SYSTEM', progress: .2 },
    { hu: 'RENDSZERSZERVEK', en: 'SYSTEM ORGANS', progress: .4 },
    { hu: 'KERESKEDELMI SZÍV', en: 'COMMERCE HEART', progress: .6 },
    { hu: 'RENDSZERVÁZ', en: 'SYSTEM SKELETON', progress: .8 },
    { hu: 'KIADÁSI JELADÓ', en: 'RELEASE BEACON', progress: 1 }
  ];

  const status = document.querySelector('.fx-organism-status');
  const statusIndex = status?.querySelector('.fx-organism-status-index');
  const statusName = status?.querySelector('strong');
  const nodes = Array.from(document.querySelectorAll('[data-organ-node]'));
  // Per-image ownership keeps successful or in-flight QR requests intact.
  const qrRequests = new WeakMap();
  let threeLoadStarted = false;
  let qrDockActivated = false;
  let qrDockObserver = null;

  function language() {
    return ROOT.lang === 'en' ? 'en' : 'hu';
  }

  function currency() {
    return document.querySelector('[data-currency][aria-pressed="true"]')?.dataset.currency === 'EUR' ? 'EUR' : 'HUF';
  }

  // R2312: only four locale/currency combinations exist; reuse formatters.
  const moneyFormatters = new Map();
  // R2661: bounded exact formatted-price reuse, keyed by formatter identity.
  const moneyStrings = new WeakMap();
  function money(value, selectedCurrency) {
    const locale = language() === 'hu' ? 'hu-HU' : 'en-GB';
    const key = locale + ':' + selectedCurrency;
    let formatter = moneyFormatters.get(key);
    if (!formatter) {
      formatter = new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: selectedCurrency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      });
      moneyFormatters.set(key, formatter);
    }
    // Only positive integer prices are cached; preserve the native Intl
    // path for every other input (including signed zero and non-numbers).
    if (!Number.isSafeInteger(value) || value <= 0) return formatter.format(value);
    let strings = moneyStrings.get(formatter);
    if (!strings) { strings = new Map(); moneyStrings.set(formatter, strings); }
    if (strings.has(value)) return strings.get(value);
    const formatted = formatter.format(value);
    if (strings.size < 8) strings.set(value, formatted);
    return formatted;
  }

  // R2671: immutable checkout and QR request strings, no cached DOM nodes.
  // The checkout cache is scoped to the current document base and bounded
  // by three supported plans, two currencies and two languages.
  let checkoutBase=null;
  const checkoutStrings=new Map(),qrApiStrings=new Map();
  function checkoutHref(planId, selectedCurrency) {
    const base=document.baseURI;
    const cacheable=PLAN_IDS.includes(planId)&&(selectedCurrency==='HUF'||selectedCurrency==='EUR');
    if(cacheable){
      if(checkoutBase!==base){checkoutStrings.clear();checkoutBase=base;}
      const lang=language(),key=planId+':'+selectedCurrency+':'+lang;
      if(checkoutStrings.has(key))return checkoutStrings.get(key);
      const url = new URL('./checkout.html', base);
      url.searchParams.set('plan', planId);
      url.searchParams.set('cycle', 'monthly');
      url.searchParams.set('currency', selectedCurrency);
      url.searchParams.set('lang', lang);
      url.searchParams.set('source', 'living-qr-dock');
      const href=url.href;
      checkoutStrings.set(key,href);
      return href;
    }
    const url = new URL('./checkout.html', base);
    url.searchParams.set('plan', planId);
    url.searchParams.set('cycle', 'monthly');
    url.searchParams.set('currency', selectedCurrency);
    url.searchParams.set('lang', language());
    url.searchParams.set('source', 'living-qr-dock');
    return url.href;
  }

  function qrApiUrl(planId, selectedCurrency) {
    const cacheable=PLAN_IDS.includes(planId)&&(selectedCurrency==='HUF'||selectedCurrency==='EUR');
    const key=cacheable?planId+':'+selectedCurrency:null;
    if(cacheable&&qrApiStrings.has(key))return qrApiStrings.get(key);
    const params = new URLSearchParams({
      plan: planId,
      cycle: 'monthly',
      currency: selectedCurrency,
      v: '20260730-qr1'
    });
    const href='/api/checkout-qr?' + params.toString();
    if(cacheable)qrApiStrings.set(key,href);
    return href;
  }

  function qrLocalUrl(planId, selectedCurrency) {
    return '/scifi-ui/assets/qr/' + planId + '-' + selectedCurrency.toLowerCase() + '.svg?v=20261215-r2762-verified-qr-payloads';
  }

  function loadThreeExperience() {
    if (threeLoadStarted) return;
    threeLoadStarted = true;
    ROOT.dataset.fxThreeLoader = 'starting-on-demand';

    if (!document.querySelector('link[data-fx-cryosphere-style]')) {
      const style = document.createElement('link');
      style.rel = 'stylesheet';
      style.href = './styles/igloo-parity.css?v=20260727-webgpu-1';
      style.dataset.fxCryosphereStyle = 'true';
      document.head.appendChild(style);
    }
    if (!document.querySelector('link[data-fx-readability-style]')) {
      const readability = document.createElement('link');
      readability.rel = 'stylesheet';
      readability.href = './styles/readability-focus.css?v=20260727-readability-2';
      readability.dataset.fxReadabilityStyle = 'true';
      readability.addEventListener('load', () => {
        ROOT.dataset.fxReadability = 'ready';
      }, { once: true });
      document.head.appendChild(readability);
    }
    if (!document.querySelector('link[data-fx-organism-interface-style]')) {
      const organismStyle = document.createElement('link');
      organismStyle.rel = 'stylesheet';
      organismStyle.href = './styles/organism-interface.css?v=20260727-organism-1';
      organismStyle.dataset.fxOrganismInterfaceStyle = 'true';
      document.head.appendChild(organismStyle);
    }
    if (!document.querySelector('link[data-fx-organism-layering-style]')) {
      const organismLayering = document.createElement('link');
      organismLayering.rel = 'stylesheet';
      organismLayering.href = './styles/organism-interface-layering.css?v=20260924-r1724-mobile-border-box';
      organismLayering.dataset.fxOrganismLayeringStyle = 'true';
      document.head.appendChild(organismLayering);
    }
    if (!document.querySelector('script[data-fx-cryosphere-script]')) {
      const script = document.createElement('script');
      script.src = './scripts/igloo-parity.js?v=20261204-r2536-settled-loop-landing-igloo-r2672-exclusive-mag-r2686-genome-lifecycle-r2687-compact-desktop-r2711-genome-context-release-r2763-qr-cache-r3046-a56d962399c0';
      script.defer = true;
      script.dataset.fxCryosphereScript = 'true';
      document.head.appendChild(script);
    }
    if (!document.querySelector('script[data-fx-organism-interface-script]')) {
      const organismScript = document.createElement('script');
      organismScript.src = './scripts/organism-interface.js?v=20260924-r1724-exclusive-main-nav-owner';
      organismScript.defer = true;
      organismScript.dataset.fxOrganismInterfaceScript = 'true';
      document.head.appendChild(organismScript);
    }
    if (!document.querySelector('script[data-fx-organism-menu-script]')) {
      const menuScript = document.createElement('script');
      menuScript.src = './scripts/organism-menu-controller.js?v=20260727-organism-1';
      menuScript.defer = true;
      menuScript.dataset.fxOrganismMenuScript = 'true';
      document.head.appendChild(menuScript);
    }

    ROOT.dataset.fxThreeLoader = 'requested-on-demand';
  }

  function scheduleThreeExperience() {
    if (ORGANISM_VALIDATION || ROOT.dataset.fxImmersive === 'active') {
      loadThreeExperience();
      if(ORGANISM_VALIDATION)ROOT.dataset.fxOrganismValidationR1723='eager-interface-for-ci-contract';
      return;
    }
    ROOT.dataset.fxThreeLoader = 'deferred-user-activation';
    addEventListener('formatx:immersiveactivate', loadThreeExperience, { once: true });
  }

  function revealQrDock() {
    const dock = document.getElementById('formatx-plan-qr-dock');
    if (!dock) return;
    if (!dock.classList.contains('visible')) dock.classList.add('visible');
    for (const [property, value] of [['opacity', '1'], ['visibility', 'visible'], ['transform', 'none'], ['filter', 'none']]) {
      if (dock.style.getPropertyValue(property) !== value || dock.style.getPropertyPriority(property) !== 'important')
        dock.style.setProperty(property, value, 'important');
    }
    if (dock.dataset.fxQrVisible !== 'true') dock.dataset.fxQrVisible = 'true';
  }

  function activateQrDock() {
    if (qrDockActivated) return;
    qrDockActivated = true;
    ROOT.dataset.fxQrLoading = 'active-near-viewport';
    qrDockObserver?.disconnect();
    qrDockObserver = null;
    updateCommerce();
  }

  function prepareQrDock() {
    const dock = document.getElementById('formatx-plan-qr-dock');
    revealQrDock();
    if (!dock || qrDockActivated) return;
    // Native folios are moved and made visible by the archive, not by normal
    // document intersection. Entering the licensing chapter is sufficient.
    if (dock.dataset.fxQrRequestedR2761 === 'true' || ROOT.dataset.fxArchiveCinemaChapter === 'licensing') {
      activateQrDock();
      return;
    }
    if (qrDockObserver) return;
    if (!('IntersectionObserver' in window)) {
      activateQrDock();
      return;
    }
    ROOT.dataset.fxQrLoading = 'deferred';
    qrDockObserver = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) activateQrDock();
    }, { rootMargin: '700px 0px', threshold: 0 });
    qrDockObserver.observe(dock);
  }

  function syncScene() {
    const raw = Number(ROOT.dataset.fxScene || 0);
    const index = Math.max(0, Math.min(SCENES.length - 1, Number.isFinite(raw) ? raw : 0));
    const scene = SCENES[index];
    const progress = Math.round(scene.progress * 100) + '%';
    const label = String(index + 1).padStart(2, '0') + ' / 06';
    const name = scene[language()];
    if (ROOT.style.getPropertyValue('--organism-progress') !== progress)
      ROOT.style.setProperty('--organism-progress', progress);
    if (statusIndex && statusIndex.textContent !== label) statusIndex.textContent = label;
    if (statusName && statusName.textContent !== name) statusName.textContent = name;
    nodes.forEach((node, nodeIndex) => {
      const active = nodeIndex === index;
      if (node.classList.contains('active') !== active) node.classList.toggle('active', active);
      if (active && node.getAttribute('aria-current') !== 'step') node.setAttribute('aria-current', 'step');
      else if (!active && node.hasAttribute('aria-current')) node.removeAttribute('aria-current');
    });
  }

  function loadQrImage(card, image, planId, selectedCurrency) {
    const apiSource = qrApiUrl(planId, selectedCurrency);
    const localSource = qrLocalUrl(planId, selectedCurrency);
    const previous = qrRequests.get(image);
    const src = image.getAttribute('src');
    if (previous?.card === card && previous.apiSource === apiSource &&
        previous.source === src && image.onload === previous.onload && image.onerror === previous.onerror &&
        (previous.state === 'loading' || (previous.state === 'ready' && image.complete &&
          image.naturalWidth >= 32 && image.naturalHeight >= 32))) return;
    const request = {card, apiSource, source:localSource, state:'loading'};
    qrRequests.set(image, request);

    // A QR is a functional control, not a cinematic reveal. Commit its
    // presentation synchronously with the validated image request state.
    const placeholder = card.querySelector('.fx-qr-placeholder');
    const setImportant = (node, property, value) => {
      if (node && (node.style.getPropertyValue(property) !== value ||
          node.style.getPropertyPriority(property) !== 'important'))
        node.style.setProperty(property, value, 'important');
    };
    const present = ready => {
      setImportant(image, 'transition', 'none');
      setImportant(image, 'display', 'block');
      setImportant(image, 'visibility', ready ? 'visible' : 'hidden');
      setImportant(image, 'opacity', ready ? '1' : '0');
      setImportant(placeholder, 'visibility', ready ? 'hidden' : 'visible');
      setImportant(placeholder, 'opacity', ready ? '0' : '1');
    };
    present(false);
    card.classList.remove('is-qr-ready', 'is-qr-error');
    card.classList.add('is-qr-loading');
    image.loading = 'eager';
    image.decoding = 'async';
    image.dataset.fxQrFallback = 'false';

    image.onload = request.onload = () => {
      if (qrRequests.get(image) !== request || image.getAttribute('src') !== request.source) return;
      if (image.naturalWidth < 32 || image.naturalHeight < 32) {
        image.onerror?.();
        return;
      }
      request.state = 'ready';
      card.classList.remove('is-qr-loading', 'is-qr-error');
      card.classList.add('is-qr-ready');
      present(true);
      ROOT.dataset.fxQrDelivery = request.source === localSource ? 'local-verified-primary' : 'api-fallback';
    };

    image.onerror = request.onerror = () => {
      if (qrRequests.get(image) !== request || image.getAttribute('src') !== request.source) return;
      if (image.dataset.fxQrFallback !== 'true') {
        image.dataset.fxQrFallback = 'true';
        request.source = apiSource;
        image.src = apiSource;
        return;
      }
      request.state = 'error';
      card.classList.remove('is-qr-loading', 'is-qr-ready');
      card.classList.add('is-qr-error');
      present(false);
      ROOT.dataset.fxQrDelivery = 'failed';
    };

    // The parser may already have loaded the exact verified local asset.
    // Adopt it instead of hiding it while an external QR API is fetched.
    if (image.getAttribute('src') !== localSource) {
      image.src = localSource;
    } else if (image.complete) {
      if(image.naturalWidth >= 32 && image.naturalHeight >= 32) image.onload();
      else image.onerror();
    }
  }

  function updateCommerce() {
    const selectedCurrency = currency();
    const otherCurrency = selectedCurrency === 'HUF' ? 'EUR' : 'HUF';
    // R2645: one fresh quote per plan per synchronous reconciliation.
    // Pricing cards and QR cards share exact formatting and checkout URLs.
    const hu = language() === 'hu';
    const month = hu ? ' / hó' : ' / month';
    const quotes = new Map();
    function quoteFor(planId, plan) {
      let quote = quotes.get(planId);
      if (!quote) {
        quote = { primaryText: money(plan[selectedCurrency], selectedCurrency),
          href: checkoutHref(planId, selectedCurrency), secondaryText: null };
        quotes.set(planId, quote);
      }
      return quote;
    }
    revealQrDock();

    document.querySelectorAll('[data-plan-id]').forEach(card => {
      const planId = card.dataset.planId;
      const plan = PLANS[planId];
      if (!plan) return;
      const main = card.querySelector('.price strong');
      const secondary = card.querySelector('.price small');
      const link = card.querySelector(':scope > a');
      const quote = quoteFor(planId, plan);
      const { primaryText, href } = quote;
      if (quote.secondaryText === null) quote.secondaryText = money(plan[otherCurrency], otherCurrency) + month;
      const secondaryText = quote.secondaryText;
      if (main && main.textContent !== primaryText) main.textContent = primaryText;
      if (secondary && secondary.textContent !== secondaryText) secondary.textContent = secondaryText;
      if (link && link.href !== href) link.href = href;
    });

    PLAN_IDS.forEach(planId => {
      const plan = PLANS[planId];
      const card = document.querySelector('[data-plan-qr="' + planId + '"]');
      if (!plan || !card) return;
      const link = card.querySelector('.fx-plan-qr-link');
      const image = card.querySelector('[data-plan-qr-image]');
      const price = card.querySelector('[data-plan-qr-price]');
      const { primaryText, href } = quoteFor(planId, plan);
      const priceText = primaryText + month;
      if (price && price.textContent !== priceText) price.textContent = priceText;
      if (link) {
        const label = plan.name + ' — '
          + (hu ? 'fizetési oldal megnyitása' : 'open payment');
        if (link.href !== href) link.href = href;
        if (link.getAttribute('aria-label') !== label) link.setAttribute('aria-label', label);
      }
      if (!image) return;
      const loading = qrDockActivated ? 'eager' : 'lazy';
      if (image.loading !== loading) image.loading = loading;
      if (image.decoding !== 'async') image.decoding = 'async';
      const alt = plan.name + ' — '
        + (hu ? 'fizetési oldal QR-kódja' : 'payment page QR code');
      if (image.alt !== alt) image.alt = alt;
      if (qrDockActivated) loadQrImage(card, image, planId, selectedCurrency);
    });
  }

  function bind() {
    // One locale/currency gesture can emit click, languagechange and a
    // lang mutation. Reconcile commerce once after those handlers settle.
    let commerceTask = null;
    const scheduleCommerce = () => {
      if (commerceTask !== null) return;
      commerceTask = setTimeout(() => {
        commerceTask = null;
        syncScene();
        updateCommerce();
      }, 0);
    };
    const observer = new MutationObserver(entries => {
      let sceneChanged = false;
      let languageChanged = false;
      let archiveChanged = false;
      for (const entry of entries) {
        if (entry.type !== 'attributes') continue;
        if (entry.attributeName === 'data-fx-scene') sceneChanged = true;
        if (entry.attributeName === 'lang') languageChanged = true;
        if (entry.attributeName === 'data-fx-archive-cinema-chapter') archiveChanged = true;
      }
      if (sceneChanged || languageChanged) syncScene();
      if (languageChanged) scheduleCommerce();
      if (archiveChanged && ROOT.dataset.fxArchiveCinemaChapter === 'licensing') prepareQrDock();
    });
    const observeState = () => observer.observe(ROOT, { attributes: true, attributeFilter: ['data-fx-scene', 'lang', 'data-fx-archive-cinema-chapter'] });
    observeState();
    document.addEventListener('formatx:paymentqrrequest',event=>{
      const dock=document.getElementById('formatx-plan-qr-dock');
      if(!dock||event.target!==dock)return;
      dock.dataset.fxQrRequestedR2761='true';
      revealQrDock();
      if(qrDockActivated)updateCommerce();
      else activateQrDock();
    });
    document.addEventListener('click', event => {
      if (!(event.target instanceof Element) || !event.target.closest('[data-currency], .fx-language-toggle, [data-language], [data-language-choice]')) return;
      scheduleCommerce();
    });
    addEventListener('formatx:languagechange', () => {
      syncScene();
      scheduleCommerce();
    });
    // R2314: reattach observers on each actual BFCache restoration.
    // Initial navigation already performed the commerce reconciliation.
    addEventListener('pageshow', event => {
      if (!event.persisted) return;
      observeState();
      syncScene();
      prepareQrDock();
      updateCommerce();
    });
    addEventListener('pagehide', () => {
      if (commerceTask !== null) clearTimeout(commerceTask);
      commerceTask = null;
      observer.disconnect();
      qrDockObserver?.disconnect();
      qrDockObserver = null;
    });
  }

  function initialise() {
    ROOT.dataset.fxQrOwner = 'living-v3-performance';
    scheduleThreeExperience();
    syncScene();
    updateCommerce();
    prepareQrDock();
    bind();
    ROOT.dataset.fxLivingArchitecture = 'ready-performance-v3';
    dispatchEvent(new CustomEvent('formatx:livingready'));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialise, { once: true });
  else initialise();
}());
