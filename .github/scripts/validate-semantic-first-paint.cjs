'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const ORIGIN = process.env.FORMATX_SEMANTIC_ORIGIN || 'http://127.0.0.1:4185';
const REPO = path.resolve(__dirname, '../..');
const RECOVERY_SOURCE = fs.readFileSync(
  path.join(REPO, 'docs/scifi-ui/scripts/formatx-canonical-recovery.js'),
  'utf8',
);
const CONTENT_RUNTIME_SOURCE = fs.readFileSync(
  path.join(REPO, 'docs/scifi-ui/scripts/formatx-content-runtime-loader-r241.js'),
  'utf8',
);
function sourceTerminalDatasetValue(name) {
  const matches = Array.from(CONTENT_RUNTIME_SOURCE.matchAll(
    new RegExp(`root\\.dataset\\.${name}\\s*=\\s*['"]([^'"]+)['"]`, 'g')
  ));
  assert.ok(matches.length > 0, `missing source dataset contract ${name}`);
  return matches[matches.length - 1][1];
}
const EXPECTED_CONTENT_GATE = sourceTerminalDatasetValue('fxContentRuntimeR241');
const EXPECTED_STABILITY = sourceTerminalDatasetValue('fxFirstFrameStabilityR283');

async function runCase(browser, { width, height, language }) {
  const context = await browser.newContext({
    viewport: { width, height },
    locale: language === 'en' ? 'en-GB' : 'hu-HU',
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  const runtimeErrors = [];

  page.on('pageerror', error => runtimeErrors.push(`pageerror: ${error.message}`));
  page.on('console', message => {
    if (message.type() === 'error') runtimeErrors.push(`console: ${message.text()}`);
  });

  await page.goto(`${ORIGIN}/scifi-ui/index.html?lang=${language}`, {
    waitUntil: 'domcontentloaded',
  });

  await page.waitForFunction(() => {
    const title = document.querySelector('[data-fx-category-title]')?.textContent.trim() || '';
    return document.documentElement.dataset.fxCategoryPositioning === 'v1' && title.length > 0;
  }, null, { timeout: 15000 });

  if (!await page.locator('script[src*="formatx-seo.js"]').count()) {
    await page.addScriptTag({ url: `${ORIGIN}/scifi-ui/scripts/formatx-seo.js` });
  }
  await page.waitForFunction(
    () => document.documentElement.dataset.fxSeo === 'ready-v8',
    null,
    { timeout: 10000 },
  );

  const state = await page.evaluate(() => {
    const emptyHeadings = Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6'))
      .filter(node => !node.textContent.trim())
      .map(node => ({ tag: node.tagName, id: node.id, className: node.className }));

    const canonical = document.querySelector('link[rel="canonical"]')?.href || '';
    const ogUrl = document.querySelector('meta[property="og:url"]')?.content || '';
    const alternates = Object.fromEntries(
      Array.from(document.querySelectorAll('link[rel="alternate"][hreflang]'))
        .map(node => [node.hreflang, node.href]),
    );

    return {
      lang: document.documentElement.lang,
      contentGate: document.documentElement.dataset.fxContentRuntimeR241 || '',
      stability: document.documentElement.dataset.fxFirstFrameStabilityR283 || '',
      categoryRuntime: document.documentElement.dataset.fxCategoryPositioning || '',
      deckTitle: document.querySelector('[data-fx-category-title]')?.textContent.trim() || '',
      deckCards: document.querySelectorAll('.fx-category-grid article').length,
      proofTitle: document.querySelector('[data-fx-proof-title]')?.textContent.trim() || '',
      proofCards: document.querySelectorAll('.fx-proof-grid article').length,
      emptyHeadings,
      htmlOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      bodyOverflow: document.body.scrollWidth - innerWidth,
      canonical,
      ogUrl,
      alternates,
    };
  });

  const expectedCanonical = `https://formatxsuite.com/?lang=${language}`;
  assert.deepEqual(runtimeErrors, [], `runtime errors: ${runtimeErrors.join(' | ')}`);
  assert.equal(state.lang, language, `language mismatch: ${JSON.stringify(state)}`);
  assert.equal(state.categoryRuntime, 'v1', `category runtime missing: ${JSON.stringify(state)}`);
  assert.equal(
    state.contentGate,
    EXPECTED_CONTENT_GATE,
    `semantic enhancement gate was not dormant before interaction: ${JSON.stringify(state)}`,
  );
  assert.equal(state.stability, EXPECTED_STABILITY, `critical first-frame stability marker missing: ${JSON.stringify(state)}`);
  assert.ok(state.deckTitle.length > 0, `empty category title: ${JSON.stringify(state)}`);
  assert.equal(state.deckCards, 4, `category cards missing: ${JSON.stringify(state)}`);
  assert.ok(state.proofTitle.length > 0, `proof title missing: ${JSON.stringify(state)}`);
  assert.equal(state.proofCards, 4, `proof cards missing: ${JSON.stringify(state)}`);
  assert.deepEqual(state.emptyHeadings, [], `empty semantic headings: ${JSON.stringify(state.emptyHeadings)}`);
  assert.ok(state.htmlOverflow <= 2, `html horizontal overflow ${state.htmlOverflow}px`);
  assert.ok(state.bodyOverflow <= 2, `body horizontal overflow ${state.bodyOverflow}px`);
  assert.equal(state.canonical, expectedCanonical, `canonical language URL mismatch: ${JSON.stringify(state)}`);
  assert.equal(state.ogUrl, expectedCanonical, `og:url language URL mismatch: ${JSON.stringify(state)}`);
  assert.equal(state.alternates.hu, 'https://formatxsuite.com/?lang=hu');
  assert.equal(state.alternates.en, 'https://formatxsuite.com/?lang=en');
  assert.equal(state.alternates['x-default'], 'https://formatxsuite.com/');

  console.log(`PASS semantic-first-paint ${language} ${width}x${height}`);
  await context.close();
}


/* R2391: run the real Worker-authored Live OS markup with the actual P0
   stylesheet, then activate the deferred feedback stylesheet. This focused
   geometry fixture isolates the width regression from unrelated hero motion. */
async function uhdLiveOsCase(browser, width, height, expectedWidth) {
  const base = fs.readFileSync(path.join(REPO, 'billing-worker/src/production-content-base.js'), 'utf8');
  const markup = base.match(/const STATIC_LIVE_OS_SECTION = `([\s\S]*?)`;/)?.[1];
  assert.ok(markup, 'Worker Live OS markup missing');
  const context = await browser.newContext({viewport:{width,height}});
  try {
    const page = await context.newPage();
    await page.setContent('<!doctype html><html lang="hu"><head><style>*{box-sizing:border-box}html{overflow-y:scroll}body{margin:0}main{width:100%}</style></head><body class="living-architecture"><main id="main-content">'+markup+'</main></body></html>');
    const p0 = fs.readFileSync(path.join(REPO,'docs/scifi-ui/styles/formatx-p0-first-paint-r490.css'),'utf8');
    const feedback = fs.readFileSync(path.join(REPO,'docs/scifi-ui/styles/formatx-feedback.css'),'utf8');
    await page.addStyleTag({content:p0});
    const measure = () => page.locator('#main-content > #live-os-overview').evaluate(node=>{
      const r=node.getBoundingClientRect();
      const parent=node.parentElement.getBoundingClientRect();
      return {x:r.x,width:r.width,parentX:parent.x,parentWidth:parent.width,viewportWidth:innerWidth,clientWidth:document.documentElement.clientWidth,visible:getComputedStyle(node).visibility!=='hidden'};
    });
    const initial=await measure();
    await page.addStyleTag({content:feedback});
    const settled=await measure();
    assert.ok(initial.visible&&settled.visible);
    assert.ok(Math.abs(initial.width-expectedWidth)<=1, 'UHD initial width '+JSON.stringify(initial));
    assert.ok(Math.abs(settled.width-initial.width)<=1, 'UHD width changed '+JSON.stringify({initial,settled}));
    assert.ok(Math.abs(settled.x-initial.x)<=1, 'UHD horizontal jump '+JSON.stringify({initial,settled}));
    // Center relative to the actual containing block, not the viewport:
    // Chromium may reserve a native scrollbar gutter outside that block.
    for (const [phase, sample] of [['initial',initial],['settled',settled]]) {
      const centerError=sample.x-(sample.parentX+(sample.parentWidth-sample.width)/2);
      assert.ok(Math.abs(centerError)<=1, 'UHD '+phase+' section not centered '+JSON.stringify({sample,centerError}));
    }
    assert.ok(Math.abs(initial.parentWidth-settled.parentWidth)<=1, 'UHD containing block changed '+JSON.stringify({initial,settled}));
    console.log('R2391_UHD_LIVE_OS_WIDTH_PASS '+JSON.stringify({width,height,initial,settled}));
  } finally {await context.close();}
}


// R2396: a selected original section must never match the inactive rule.
async function archiveVisibilityCase(browser, width, height) {
  const context=await browser.newContext({viewport:{width,height},reducedMotion:'no-preference'});
  try {
    const page=await context.newPage();
    await page.setContent('<!doctype html><html data-fx-archive-cinema="active" data-fx-archive-experience="ready"><body class="living-architecture"><main id="main-content"><section id="live-os-overview" data-fx-cinema-host-active="false"><p>Live OS</p></section><section id="pricing" class="scene" data-fx-cinema-host-active="true"><div class="fx-archive-cinema-folio-r2030" data-fx-cinema-panel-active="true"><p>Licence information</p></div></section></main></body></html>');
    await page.addStyleTag({content:fs.readFileSync(path.join(REPO,'docs/scifi-ui/styles/formatx-cinematic-archive-r1987.css'),'utf8')});
    const read=()=>page.evaluate(()=>{
      const state=id=>{const style=getComputedStyle(document.getElementById(id));return {opacity:style.opacity,visibility:style.visibility}};
      return {pricing:state('pricing'),live:state('live-os-overview')};
    });
    const check=(state,active,inactive)=>{
      assert.equal(state[active].visibility,'visible',JSON.stringify(state));
      assert.equal(state[active].opacity,'1',JSON.stringify(state));
      assert.equal(state[inactive].visibility,'hidden',JSON.stringify(state));
      assert.equal(state[inactive].opacity,'0',JSON.stringify(state));
    };
    check(await read(),'pricing','live');
    await page.evaluate(()=>{
      document.getElementById('pricing').dataset.fxCinemaHostActive='false';
      document.getElementById('live-os-overview').dataset.fxCinemaHostActive='true';
    });
    check(await read(),'live','pricing');
    console.log('R2396_EXCLUSIVE_ARCHIVE_HOST_PASS '+width+'x'+height);
  } finally {await context.close();}
}

async function recoveryCase(browser, language) {
  const context = await browser.newContext();
  const page = await context.newPage();
  const requested = `https://formatxsuite.com/?lang=${language}&_fx_redirect_recovery=1#pricing`;

  await page.route('https://formatxsuite.com/**', async route => {
    const url = new URL(route.request().url());
    if (url.pathname === '/scifi-ui/scripts/formatx-canonical-recovery.js') {
      await route.fulfill({ status: 200, contentType: 'application/javascript; charset=utf-8', body: RECOVERY_SOURCE });
      return;
    }
    await route.fulfill({
      status: 200,
      contentType: 'text/html; charset=utf-8',
      body: '<!doctype html><html><head><title>FormatX recovery test</title></head><body><script src="/scifi-ui/scripts/formatx-canonical-recovery.js"></script></body></html>',
    });
  });

  await page.goto(requested, { waitUntil: 'load' });
  await page.waitForFunction(() => !new URL(location.href).searchParams.has('_fx_redirect_recovery'));
  assert.equal(page.url(), `https://formatxsuite.com/?lang=${language}#pricing`);
  console.log(`PASS canonical-recovery ${language}`);
  await context.close();
}

(async () => {
  const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
  const browser = await chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath } : {})
  });
  try {
    await runCase(browser, { width: 1440, height: 900, language: 'hu' });
    await runCase(browser, { width: 1440, height: 900, language: 'en' });
    await runCase(browser, { width: 390, height: 844, language: 'hu' });
    await runCase(browser, { width: 390, height: 844, language: 'en' });
    await uhdLiveOsCase(browser, 3840, 2160, 1800);
    await uhdLiveOsCase(browser, 3440, 1440, 1500);
    await uhdLiveOsCase(browser, 5120, 1440, 1700);
    await uhdLiveOsCase(browser, 7680, 4320, 1800);
    await archiveVisibilityCase(browser, 1366, 768);
    await recoveryCase(browser, 'hu');
    await recoveryCase(browser, 'en');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error.stack || error);
  process.exit(1);
});
