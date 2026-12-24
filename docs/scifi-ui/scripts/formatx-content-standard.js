(function () {
  'use strict';

  const ROOT = document.documentElement;
  if (ROOT.dataset.fxContentStandard === 'ready-v2') return;
  ROOT.dataset.fxContentStandard = 'loading-v2';

  const URLS = Object.freeze({
    status: '/scifi-ui/data/platform-status.json',
    tests: '/scifi-ui/data/test-matrix.json',
    issues: '/scifi-ui/data/known-issues.json'
  });

  let data = { status: null, tests: null, issues: null };

  function language() {
    return ROOT.lang === 'en' ? 'en' : 'hu';
  }

  function setBilingual(element, hu, en) {
    if (!element) return;
    if (element.dataset.hu !== hu) element.dataset.hu = hu;
    if (element.dataset.en !== en) element.dataset.en = en;
    const next = language() === 'en' ? en : hu;
    if (element.textContent !== next) element.textContent = next;
  }

  // R2541: language events must preserve the same bilingual copy as the
  // parser-owned HTML and category owner; readiness is not a content change.
  function updateHeroLeadForLanguageChange() {
    const lead = document.querySelector('#hero .hero-copy .hero-lead');
    setBilingual(
      lead,
      'A FormatX meghajtókezelést, rendszerdiagnosztikát és karbantartást egyesít egy ellenőrizhető munkafolyamatban.',
      'FormatX brings drive management, system diagnostics and maintenance into one verifiable workflow.'
    );
  }

  function ensureCategoryDefinition() {
    const heroCopy = document.querySelector('#hero .hero-copy');
    if (!heroCopy) return;

    let block = heroCopy.querySelector('.fx-category-definition');
    if (!block) {
      block = document.createElement('p');
      block.className = 'fx-category-definition';
      const kicker = heroCopy.querySelector('.kicker');
      if (kicker) kicker.insertAdjacentElement('afterend', block);
      else heroCopy.prepend(block);
    }

    const definition = language() === 'en'
      ? '<strong>Technician Operating Layer</strong>One shared, verifiable workflow for drive management, system diagnostics, installation and safe maintenance.'
      : '<strong>Technikusi operációs réteg</strong>Egy közös, ellenőrizhető munkafolyamat meghajtókezeléshez, rendszerdiagnosztikához, telepítéshez és biztonságos karbantartáshoz.';
    if (block.innerHTML !== definition) block.innerHTML = definition;

    const lead = heroCopy.querySelector('.hero-lead');
    if (lead && lead.dataset.fxFirstPaintCopyR411 !== 'static-canonical-no-first-load-rewrite')
      lead.dataset.fxFirstPaintCopyR411 = 'static-canonical-no-first-load-rewrite';

    let method = heroCopy.querySelector('.fx-method-inline');
    if (!method) {
      method = document.createElement('ol');
      method.className = 'fx-method-inline';
      method.setAttribute('aria-label', 'FormatX Method');
      lead?.insertAdjacentElement('afterend', method);
    }

    const steps = language() === 'en'
      ? ['Discover', 'Plan', 'Controlled execution', 'Verify']
      : ['Felderítés', 'Terv', 'Kontrollált végrehajtás', 'Visszaellenőrzés'];
    const currentSteps = Array.from(method.children, item => item.textContent || '');
    if (currentSteps.length !== steps.length || currentSteps.some((value, index) => value !== steps[index])) {
      method.replaceChildren(...steps.map(step => Object.assign(document.createElement('li'), {
        textContent: step
      })));
    }
  }

  function updateNavigation() {
    const labels = [
      ['#experience', 'Működés', 'How it works'],
      ['#capabilities', 'Modulok', 'Modules'],
      ['#pricing', 'Licencek', 'Licences'],
      ['#system', 'Bizonyíték', 'Proof'],
      ['#resources', 'Letöltés', 'Download']
    ];

    labels.forEach(([href, hu, en]) => {
      document.querySelectorAll(`#main-nav a[href="${href}"]`).forEach(link => {
        setBilingual(link, hu, en);
      });
    });

    const nav = document.getElementById('main-nav');
    if (nav) {
      const label = language() === 'en' ? 'FormatX system navigation' : 'FormatX rendszernavigáció';
      if (nav.getAttribute('aria-label') !== label) nav.setAttribute('aria-label', label);
    }
  }

  function updateDownloadSemantics() {
    const download = document.getElementById('hero-download');
    if (download) {
      download.dataset.releaseDownload = 'multiplatform';
      download.removeAttribute('download');
      const span = download.querySelector('span') || download;
      span.dataset.releaseDownloadLabel = 'true';
      setBilingual(
        span,
        'Teljes multiplatform verzió letöltése',
        'Download full multiplatform version'
      );
    }

    const android = document.querySelector('#hero .hero-actions a[href*="/download/android"]');
    if (android) {
      const span = android.querySelector('span') || android;
      setBilingual(
        span,
        'Android teljes verzió letöltése',
        'Download Android full version'
      );
    }
  }

  function updateHeroTelemetry() {
    const facts = document.querySelectorAll('#hero .hero-facts > span');
    const platforms = Array.isArray(data.status?.platforms) ? data.status.platforms.length : null;
    const issueCount = Array.isArray(data.issues?.items) ? data.issues.items.length : null;
    const verified = Array.isArray(data.tests?.cases)
      ? data.tests.cases.filter(item => item.status === 'verified').length
      : null;

    const values = [
      ['04', language() === 'en' ? 'method steps' : 'módszerlépés'],
      [
        platforms == null ? '—' : String(platforms).padStart(2, '0'),
        language() === 'en' ? 'published platform states' : 'közzétett platformállapot'
      ],
      [
        verified == null ? '—' : String(verified).padStart(2, '0'),
        language() === 'en' ? 'verified public tests' : 'ellenőrzött nyilvános teszt'
      ]
    ];

    facts.forEach((fact, index) => {
      if (!values[index]) return;
      const value = fact.querySelector('b');
      const label = fact.querySelector('small');
      if (value && value.textContent !== values[index][0]) value.textContent = values[index][0];
      if (label && label.textContent !== values[index][1]) label.textContent = values[index][1];
      if (!fact.classList.contains('fx-proof-metric')) fact.classList.add('fx-proof-metric');
      const state = values[index][0] === '—' ? 'unavailable' : 'available';
      if (fact.dataset.state !== state) fact.dataset.state = state;
    });

    const labels = document.querySelectorAll('#hero .hero-label');
    if (labels[0]) {
      const span = labels[0].querySelector('span');
      const bold = labels[0].querySelector('b');
      if (span && span.textContent !== '01/04') span.textContent = '01/04';
      if (bold && bold.textContent !== 'METHOD STEP') bold.textContent = 'METHOD STEP';
    }
    if (labels[1]) {
      const span = labels[1].querySelector('span');
      const bold = labels[1].querySelector('b');
      if (span && span.textContent !== 'FULL') span.textContent = 'FULL';
      if (bold && bold.textContent !== 'PUBLIC RELEASE') bold.textContent = 'PUBLIC RELEASE';
      if (labels[1].dataset.releaseTelemetry !== 'true') labels[1].dataset.releaseTelemetry = 'true';
    }
    if (labels[2]) {
      const issueText = issueCount == null ? '—' : String(issueCount).padStart(2, '0');
      const span = labels[2].querySelector('span');
      const bold = labels[2].querySelector('b');
      if (span && span.textContent !== issueText) span.textContent = issueText;
      if (bold && bold.textContent !== 'KNOWN LIMITS') bold.textContent = 'KNOWN LIMITS';
    }
  }

  function updateReleaseTelemetry() {
    const target = document.querySelector('#hero .hero-label[data-release-telemetry] span');
    if (target && target.textContent !== 'FULL') target.textContent = 'FULL';
  }

  function ensureTrustStrip() {
    if (!document.body.classList.contains('living-architecture')) return;
    if (document.querySelector('.fx-trust-strip')) return;

    const main = document.getElementById('main-content');
    const resource = document.getElementById('resources');
    if (!main) return;

    const section = document.createElement('section');
    section.className = 'fx-trust-strip';
    section.setAttribute('aria-labelledby', 'fx-trust-title');
    section.innerHTML = `
      <div class="fx-trust-strip__head">
        <div>
          <p class="section-index">VERIFICATION CENTRE</p>
          <h2 id="fx-trust-title"></h2>
        </div>
        <p data-fx-trust-lead></p>
      </div>
      <div class="fx-trust-grid">
        <a class="fx-trust-card" href="/scifi-ui/method.html"><strong data-card="method"></strong><small data-card-copy="method"></small><span>↗</span></a>
        <a class="fx-trust-card" href="/scifi-ui/verification.html"><strong data-card="verification"></strong><small data-card-copy="verification"></small><span>↗</span></a>
        <a class="fx-trust-card" href="/scifi-ui/test-matrix.html"><strong data-card="tests"></strong><small data-card-copy="tests"></small><span>↗</span></a>
        <a class="fx-trust-card" href="/scifi-ui/known-issues.html"><strong data-card="issues"></strong><small data-card-copy="issues"></small><span>↗</span></a>
      </div>`;

    // Populate the detached section before attaching it to the live layout.
    translateTrustStrip(section);
    if (resource) resource.before(section);
    else main.appendChild(section);
  }

  function translateTrustStrip(section) {
    const en = language() === 'en';
    const title = section.querySelector('#fx-trust-title');
    const lead = section.querySelector('[data-fx-trust-lead]');
    const titleText = en
      ? 'Claims become useful only when they can be opened and checked.'
      : 'Az állítás akkor hasznos, ha megnyitható és ellenőrizhető.';
    const leadText = en
      ? 'The public evidence layer separates released, tested, limited, planned and still-unverified work.'
      : 'A nyilvános bizonyítéki réteg elkülöníti a kiadott, tesztelt, korlátozott, tervezett és még nem igazolt részeket.';
    if (title && title.textContent !== titleText) title.textContent = titleText;
    if (lead && lead.textContent !== leadText) lead.textContent = leadText;

    const copy = {
      method: [
        en ? 'The FormatX Method' : 'A FormatX módszer',
        en
          ? 'Discover → Plan → Controlled execution → Verify.'
          : 'Felderítés → Terv → Kontrollált végrehajtás → Visszaellenőrzés.'
      ],
      verification: [
        en ? 'Verification Centre' : 'Bizonyítéki központ',
        en
          ? 'Release, digest, signature availability, security model and evidence gaps.'
          : 'Kiadás, digest, aláírás-elérhetőség, biztonsági modell és bizonyítékhiányok.'
      ],
      tests: [
        en ? 'Public test matrix' : 'Nyilvános tesztmátrix',
        en
          ? 'No missing result is treated as a successful test.'
          : 'A hiányzó eredmény nem minősül sikeres tesztnek.'
      ],
      issues: [
        en ? 'Known issues' : 'Ismert hibák',
        en
          ? 'Open limitations, workarounds and publication status.'
          : 'Nyílt korlátozások, kerülőutak és javítási állapotok.'
      ]
    };

    Object.entries(copy).forEach(([key, values]) => {
      const title = section.querySelector(`[data-card="${key}"]`);
      const body = section.querySelector(`[data-card-copy="${key}"]`);
      if (title && title.textContent !== values[0]) title.textContent = values[0];
      if (body && body.textContent !== values[1]) body.textContent = values[1];
    });
  }

  function ensureIndependentOrigin() {
    const host = document.querySelector('.fx-trust-strip');
    if (!host) return;

    let paragraph = host.querySelector('.fx-independent-origin');
    if (!paragraph) {
      paragraph = document.createElement('p');
      paragraph.className = 'fx-independent-origin';
      host.appendChild(paragraph);
    }

    const next = language() === 'en'
      ? 'FormatX Suite Pro is an independent, one-person technology project. Hutóczky József is responsible for system design, development and product direction.'
      : 'A FormatX Suite Pro független, egyszemélyes technológiai projekt. A rendszer tervezését, fejlesztését és termékirányát Hutóczky József végzi.';
    if (paragraph.textContent !== next) paragraph.textContent = next;
  }

  // Only concurrent public evidence reads on the authored homepage are
  // shared. Keep no-store/same-origin network semantics, no persisted cache,
  // no release/checkout/payment data, and reparse bytes for every consumer.
  const evidencePaths = new Set(Object.values(URLS));
  if (ROOT.dataset.fxUnifiedMagPolicy === 'r2800' && ['/', '/scifi-ui/', '/scifi-ui/index.html'].includes(location.pathname) && typeof ROOT.__FORMATX_PUBLIC_EVIDENCE_READ_R2884__ !== 'function') {
    const inFlight = new Map();
    ROOT.__FORMATX_PUBLIC_EVIDENCE_READ_R2884__ = function (url) {
      if (!evidencePaths.has(url)) return Promise.reject(new Error('unsupported evidence URL'));
      let request = inFlight.get(url);
      if (!request) {
        request = fetch(url, { cache: 'no-store', credentials: 'same-origin' }).then(response => {
          if (!response.ok) throw new Error(`${url}: ${response.status}`);
          return response.text();
        }).finally(() => { if (inFlight.get(url) === request) inFlight.delete(url); });
        inFlight.set(url, request);
      }
      return request.then(text => JSON.parse(text));
    };
  }
  async function fetchJson(url) {
    const shared = ROOT.__FORMATX_PUBLIC_EVIDENCE_READ_R2884__;
    if (typeof shared === 'function' && evidencePaths.has(url)) return shared(url);
    const response = await fetch(url, { cache: 'no-store', credentials: 'same-origin' });
    if (!response.ok) throw new Error(`${url}: ${response.status}`);
    return response.json();
  }

  async function loadData() {
    const settled = await Promise.allSettled([
      fetchJson(URLS.status),
      fetchJson(URLS.tests),
      fetchJson(URLS.issues)
    ]);
    data.status = settled[0].status === 'fulfilled' ? settled[0].value : null;
    data.tests = settled[1].status === 'fulfilled' ? settled[1].value : null;
    data.issues = settled[2].status === 'fulfilled' ? settled[2].value : null;
    ROOT.__FORMATX_CONTENT_DATA__ = data;
    ROOT.dataset.fxContentData = 'ready-v2';
  }

  function applyStatic() {
    ensureCategoryDefinition();
    updateNavigation();
    updateDownloadSemantics();
    const strip = document.querySelector('.fx-trust-strip');
    if (strip) translateTrustStrip(strip);
    else ensureTrustStrip();
    ensureIndependentOrigin();
    ROOT.dataset.fxContentStandard = 'ready-v2';
  }

  function apply() {
    applyStatic();
    updateHeroTelemetry();
  }

  async function hydrateData() {
    await loadData();
    updateHeroTelemetry();
  }

  // The hero's canonical first-load copy is already present in index.html.
  // Do not rewrite the LCP-visible lead during the deferred bootstrap; only
  // telemetry hydrates after first paint. Language changes remain explicit
  // interactions or readiness signals; both use the canonical bilingual lead.
  applyStatic();
  hydrateData();

  addEventListener('formatx:languagechange', () => {
    updateHeroLeadForLanguageChange();
    apply();
  });
  addEventListener('formatx:releasemetadataready', updateReleaseTelemetry);
}());
