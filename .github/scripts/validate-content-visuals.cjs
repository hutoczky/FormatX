'use strict';

const { chromium } = require('playwright');
const fs = require('node:fs/promises');
const path = require('node:path');

const base = process.env.FORMATX_TEST_URL || 'http://127.0.0.1:4178/scifi-ui/index.html';
const origin = new URL(base).origin;
const out = process.env.FORMATX_VISUAL_DIR || 'artifacts/content-visuals';
const PAUSE = '.fx-reference-pause';
const CONTROLS = '#hero .fx-reference-controls-r204';
const ASK = `${CONTROLS} .fx-reference-ask`;
const SOUND = `${CONTROLS} .fx-three-sound`;

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function urlWith(params = {}) {
  const url = new URL(base);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, String(value));
  return url.href;
}

async function visibleBox(page, selector, required = true) {
  const locator = page.locator(selector).first();
  if (!(await locator.count())) {
    if (required) throw new Error(`Missing selector: ${selector}`);
    return null;
  }
  const state = await locator.evaluate(element => {
    const style = getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    return {
      left: rect.left,
      right: rect.right,
      top: rect.top,
      bottom: rect.bottom,
      width: rect.width,
      height: rect.height,
      display: style.display,
      visibility: style.visibility,
      opacity: Number(style.opacity || 1),
      text: (element.textContent || '').trim()
    };
  });
  state.visible = state.display !== 'none' && state.visibility !== 'hidden' && state.opacity > .02 && state.width > 0 && state.height > 0;
  if (required) assert(state.visible, `Selector is not visible: ${selector} ${JSON.stringify(state)}`);
  return state.visible ? state : null;
}

function overlaps(a, b, gap = 0) {
  if (!a || !b) return false;
  return !(a.right + gap <= b.left || b.right + gap <= a.left || a.bottom + gap <= b.top || b.bottom + gap <= a.top);
}

async function overflowState(page) {
  return page.evaluate(() => {
    const viewport = document.documentElement.clientWidth;
    const width = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
    const offenders = [];
    for (const element of document.querySelectorAll('body *')) {
      const style = getComputedStyle(element);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      const rect = element.getBoundingClientRect();
      if (!Number.isFinite(rect.left) || !Number.isFinite(rect.right) || rect.width <= 0 || rect.height <= 0) continue;
      if (rect.left < -2 || rect.right > viewport + 2) {
        offenders.push({
          tag: element.tagName.toLowerCase(),
          id: element.id || '',
          className: typeof element.className === 'string' ? element.className.slice(0, 140) : '',
          left: Math.round(rect.left * 10) / 10,
          right: Math.round(rect.right * 10) / 10,
          width: Math.round(rect.width * 10) / 10,
          position: style.position
        });
      }
    }
    return { viewport, width, overflow: width - viewport, offenders: offenders.slice(0, 16) };
  });
}

async function waitForProductShell(page) {
  await page.waitForSelector('#hero', { state: 'visible', timeout: 20000 });
  await page.waitForFunction(() => {
    const root = document.documentElement;
    const ask = document.getElementById('fx-reference-ask-label')||document.querySelector('#hero .fx-reference-ask');
    const core = document.querySelector('.topbar .fx-reference-mag-button');
    const lead = document.querySelector('#hero .hero-lead');
    const visible = element => {
      if (!element) return false;
      const style = getComputedStyle(element), rect = element.getBoundingClientRect();
      return style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity || 1) > .02 && rect.width > 0 && rect.height > 0;
    };
    return root.dataset.fxReferenceFilmActive !== 'true' && root.dataset.fxControlOwnerR268 === 'ready' && visible(ask) && visible(core) && visible(lead);
  }, null, { timeout: 20000 });
  await page.waitForTimeout(250);
  // The immersive archive intentionally replaces the legacy hero copy with
  // its original, interactive DOM folio. Verify the new content has actually
  // materialized before capturing a screenshot or asserting layout.
  await page.waitForFunction(()=>{
    if(document.documentElement.dataset.fxArchiveCinema!=='active')return true;
    const panel=document.querySelector('main#main-content > [data-fx-cinema-host-active="true"] > .fx-archive-cinema-folio-r2030[data-fx-cinema-panel-active="true"]');
    if(!(panel instanceof HTMLElement))return false;
    const c=getComputedStyle(panel),r=panel.getBoundingClientRect();
    return c.display!=='none'&&c.visibility!=='hidden'&&
      Number(c.opacity||1)>.10&&r.width>220&&r.height>160&&
      (panel.textContent||'').trim().length>120;
  },null,{timeout:20000});
}

async function assertCommon(page, { mobile = false, reduced = false } = {}) {
  const hero = await visibleBox(page, '#hero');
  const archiveActive = await page.evaluate(() => document.documentElement.dataset.fxArchiveCinema==='active');
  const lead = await visibleBox(page, '#hero .hero-lead', !archiveActive);
  const folio = archiveActive
    ? await visibleBox(page, 'main#main-content > [data-fx-cinema-host-active="true"] > .fx-archive-cinema-folio-r2030[data-fx-cinema-panel-active="true"]')
    : null;
  const reference = await page.locator("#fx-reference-ask-label").count() === 1;
  const askSelector = reference ? "#fx-reference-ask-label" : ASK;
  const soundSelector = reference ? "#fx-reference-header-sound" : SOUND;
  const ask = await visibleBox(page, askSelector);
  const core = await visibleBox(page, '.topbar .fx-reference-mag-button');
  assert(hero.width > 200 && hero.height > 200, `Hero geometry invalid: ${JSON.stringify(hero)}`);
  if(archiveActive){
    assert(folio.width >= 220 && folio.height >= 160,
      `Cinematic folio not visible: ${JSON.stringify(folio)}`);
    assert(folio.text.length > 120,
      'Active cinematic folio has no readable original product content');
  }else{
    assert(lead.text.length > 80, 'Hero product definition is missing or too short');
  }
  assert(ask.width >= 44 && ask.height >= 44, `ASK target is below 44px: ${JSON.stringify(ask)}`);
  assert(core.width >= 40 && core.height >= 40, `MAG header target is too small: ${JSON.stringify(core)}`);

  const pauseCount = await page.locator(PAUSE).count();
  assert(pauseCount === 0, `Obsolete manual PAUSE returned (${pauseCount})`);

  const controls = reference ? null : await visibleBox(page, CONTROLS);
  const soundExists = await page.locator(soundSelector).count();
  assert(soundExists === 1, `Canonical SOUND control missing or duplicated (${soundExists})`);
  const sound = await visibleBox(page, soundSelector, reference);
  if(reference){
    assert(await page.locator(ASK + ":visible").count() === 0, "Duplicate legacy ASK is visible");
    assert(await page.locator(SOUND + ":visible").count() === 0, "Duplicate legacy SOUND is visible");
    for (const selector of [askSelector, soundSelector]) {
      const target = page.locator(selector);
      assert(await target.evaluate(el => {
        const r = el.getBoundingClientRect();
        return el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));
      }), "Canonical control is obstructed: " + selector);
    }
  }
  if (sound) {
    assert(sound.width >= 44 && sound.height >= 44, `Visible SOUND target is below 44px: ${JSON.stringify(sound)}`);
    assert(!overlaps(sound, ask, 2), `SOUND and ASK overlap: ${JSON.stringify({ sound, ask, controls })}`);
  }

  const language = await page.evaluate(() => {
    const toggles = [...document.querySelectorAll('.fx-language-toggle')];
    const visible = toggles.filter(element => {
      const style = getComputedStyle(element), rect = element.getBoundingClientRect();
      return style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity || 1) > .02 && rect.width > 0 && rect.height > 0;
    });
    return { total: toggles.length, visible: visible.length };
  });
  assert(language.total === 1 && language.visible === 1, `Language control ownership invalid: ${JSON.stringify(language)}`);

  const overflow = await overflowState(page);
  assert(overflow.overflow <= 2, `Horizontal overflow detected: ${JSON.stringify(overflow)}`);

  if (mobile) {
    const menu = await visibleBox(page, '#menu-toggle');
    const heroSpace = await visibleBox(page, '#hero .hero-space');
    const copy = archiveActive ? null : await visibleBox(page, '#hero .hero-copy');
    assert(menu.width >= 40 && menu.height >= 40, `Mobile menu target is too small: ${JSON.stringify(menu)}`);
    if(!archiveActive){
    if (!reference) {
    assert(controls.left >= heroSpace.left - 1 && controls.right <= heroSpace.right + 1,
      `Mobile controls escaped MAG stage horizontally: ${JSON.stringify({ controls, heroSpace })}`);
    assert(controls.top >= heroSpace.top - 1 && controls.bottom <= heroSpace.bottom + 1,
      `Mobile controls escaped MAG stage vertically: ${JSON.stringify({ controls, heroSpace })}`);
    const owned = await page.locator(CONTROLS).evaluate(node => node.parentElement?.classList.contains('hero-space'));
    assert(owned, 'Mobile controls are not owned by .hero-space');
    }
    assert(copy.width >= 280 && copy.top >= heroSpace.bottom - 2,
      `Mobile hero copy must follow the MAG stage in normal flow: ${JSON.stringify({ copy, heroSpace })}`);
    } // Cinematic mode docks the canonical controls independently of the MAG stage.
  } else if(!archiveActive) {
    const title = await visibleBox(page, '#hero-title', false);
    if(!title){
      const diagnostics=await page.evaluate(()=>{
        const root=document.documentElement;
        const el=document.getElementById('hero-title');
        const ancestor=[];
        for(let n=el,k=0;n&&k<7;n=n.parentElement,k++){
          const cs=getComputedStyle(n),box=n.getBoundingClientRect();
          ancestor.push({
            tag:n.tagName,id:n.id,cls:String(n.className).slice(0,95),
            display:cs.display,visibility:cs.visibility,opacity:cs.opacity,
            position:cs.position,overflow:cs.overflow,transform:cs.transform,
            clipPath:cs.clipPath,contentVisibility:cs.contentVisibility,
            width:box.width,height:box.height,x:box.x,y:box.y
          });
        }
        return {
          scrollY,anchor:location.hash,rootClasses:root.className,
          archive:root.dataset.fxArchiveCinema,
          magChapters:root.dataset.fxMagChapters,
          intro:root.dataset.fxIntro,
          cinematic:root.dataset.fxCinematicSceneR536,
          fxHero:document.getElementById('hero')?.outerHTML.slice(0,150),
          ancestor
        };
      });
      throw new Error('Hero headline collapsed: '+JSON.stringify(diagnostics));
    }
    const cta = await visibleBox(page, '#hero-download');
    const copy = await visibleBox(page, '#hero .hero-copy');
    const heroSpace = await visibleBox(page, '#hero .hero-space', false);
    assert(title.width > 100 && title.height > 20, `Desktop hero title invalid: ${JSON.stringify(title)}`);
    assert(!overlaps(lead, cta), `Desktop CTA overlaps copy: ${JSON.stringify({ lead, cta })}`);
    if (heroSpace) assert(copy.right <= heroSpace.left + 4,
      `Desktop hero copy intrudes into MAG stage: ${JSON.stringify({ copy, heroSpace })}`);
  }

  if (reduced) {
    const state = await page.evaluate(() => {
      const canvas = document.querySelector('#hero .fx-crystal-organism-r326-canvas');
      return {
        reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
        running: (canvas?.getAnimations?.() || []).filter(animation => animation.playState === 'running').length
      };
    });
    assert(state.reduced, 'Reduced-motion media query was not applied');
    assert(state.running === 0, `Reduced-motion MAG still has running animations: ${JSON.stringify(state)}`);
  }
}

async function assertHeroDisclosure(page) {
  /* R536 CSS is deliberately post-FCP deferred. Wait for the production
     scheduler to flip the cinematic stylesheet from print to its live media
     before reading computed opacity. */
  await page.waitForFunction(() => {
    const root = document.documentElement;
    const link = [...document.querySelectorAll('link[data-fx-cinematic-journey-r536="true"]')]
      .find(node => node instanceof HTMLLinkElement);
    return root.dataset.fxDeferredCssR487 === 'ready-fcp' &&
      link && link.media !== 'print' && matchMedia(link.media || 'all').matches;
  }, null, { timeout: 12000 });

  await page.waitForFunction(() =>
    document.documentElement.dataset.fxCinematicJourneyR536 === 'ready' &&
    document.documentElement.dataset.fxCinematicSceneR536 === 'core',
    null, { timeout: 12000 }
  );

  const readOpacity = () => page.evaluate(() => {
    const opacity = selector => {
      const node = document.querySelector(selector);
      if (!node) return null;
      return Number.parseFloat(getComputedStyle(node).opacity || '1');
    };
    return {
      scene: document.documentElement.dataset.fxCinematicSceneR536 || '',
      hud: opacity('.fx-c536-hud'),
      world: opacity('.fx-c536-world'),
      iris: opacity('.fx-c536-iris'),
      track: opacity('.fx-c536-track'),
      scan: opacity('.fx-c536-scan')
    };
  });

  await page.waitForTimeout(850);
  const heroState = await readOpacity();
  assert(heroState.scene === 'core', `R1948 hero scene not committed: ${JSON.stringify(heroState)}`);
  assert(heroState.world !== null && heroState.world <= .12,
    `R1948 world must stay restrained in hero: ${JSON.stringify(heroState)}`);
  assert(heroState.iris !== null && heroState.iris <= .10,
    `R1948 iris must stay restrained in hero: ${JSON.stringify(heroState)}`);
  assert(heroState.track !== null && heroState.track <= .03,
    `R1948 track must stay dormant in hero: ${JSON.stringify(heroState)}`);
  assert(heroState.scan !== null && heroState.scan <= .03,
    `R1948 scan must stay dormant in hero: ${JSON.stringify(heroState)}`);
  if (heroState.hud !== null) {
    assert(heroState.hud <= .05,
      `R1948 hud must stay dormant in hero when mounted: ${JSON.stringify(heroState)}`);
  }

  /* R2005: content-visibility:auto can make scrollIntoView a no-op before a
     2–3kpx lazy section is materialized. Test native document scrolling as the
     visitor does, then require the REAL non-core scene transition. */
  // R2220 requires trusted user intent before enabling the 3D archive.
  // Scripted scrollIntoView is not that intent. Test a genuine wheel input
  // first so the production gate remains protective against CLS on load.
  const preGesture=await page.evaluate(()=>document.documentElement.dataset.fxArchiveEngagementR2220);
  assert(preGesture==='awaiting-visitor'||preGesture==='deep-link',
    'R2220 must not activate the cinematic archive during an idle first paint: '+preGesture);
  const nativeHomeExpected = await page.evaluate(() => innerWidth>=1200&&
    !matchMedia('(max-width:900px),(max-aspect-ratio:27/25)').matches&&
    !matchMedia('(prefers-reduced-motion:reduce)').matches&&new URLSearchParams(location.search).get('fxReferenceRecoveryNative')!=='off');
  if(nativeHomeExpected)await page.waitForFunction(()=>document.documentElement.dataset.fxRecoveryNative==='ready',null,{timeout:35000});
  const nativeHome = await page.evaluate(() => {
    if(document.documentElement.dataset.fxRecoveryNative!=='ready')return false;
    const canvas=document.querySelector('#hero .fx-crystal-organism-r326-canvas');
    if(!canvas)return false;
    window.__fxDisclosureNativeCanvas=canvas;
    return true;
  });
  const beforeScroll = await page.evaluate(() => scrollY);
  // Send native wheel input inside the viewport, not at the default (0,0).
  const viewport=page.viewportSize()||{width:1440,height:900};
  await page.mouse.move(Math.round(viewport.width*.45),Math.round(viewport.height*.65));
  await page.mouse.wheel(0,Math.max(300,Math.round(viewport.height*.65)));
  try {
    await page.waitForFunction(()=>document.documentElement.dataset.fxArchiveEngagementR2220?.startsWith('visitor-'),
      null,{timeout:10000});
  } catch(error) {
    const state=await page.evaluate(()=>({
      engagement:document.documentElement.dataset.fxArchiveEngagementR2220,
      archive:document.documentElement.dataset.fxArchiveExperience,
      intro:document.documentElement.dataset.fxMagBirthOwnerR533,
      scrollY,hidden:document.hidden,
      runtime:window.FormatXArchiveExperience?.state||null
    }));
    throw new Error('Trusted wheel did not arm archive: '+JSON.stringify(state),{cause:error});
  }
  await page.locator('#experience').scrollIntoViewIfNeeded();
  await page.evaluate(() => {
    const section = document.querySelector('#experience');
    section?.scrollIntoView({ block: 'center', behavior: 'instant' });
    if (!(section instanceof HTMLElement)) return;
    if (scrollY <= Math.max(2, innerHeight * .015)) {
      const documentTop = section.getBoundingClientRect().top + scrollY;
      scrollTo({ top: Math.max(innerHeight, documentTop + Math.min(section.offsetHeight * .12, innerHeight * .2)), behavior: 'instant' });
    }
  });
  await page.waitForFunction(before => {
    const root = document.documentElement;
    return scrollY > Math.max(before + 2, innerHeight * .25)
      && root.dataset.fxCinematicSceneR536
      && root.dataset.fxCinematicSceneR536 !== 'core';
  }, beforeScroll, { timeout: 10000 });
  await page.waitForTimeout(950);

  const journeyState = await readOpacity();
  assert(journeyState.scene !== 'core', `R1948 journey scene did not open: ${JSON.stringify(journeyState)}`);
  for (const key of ['world','iris','track','scan']) {
    assert(journeyState[key] !== null && heroState[key] !== null && journeyState[key] > heroState[key] + .015,
      `R1948 ${key} did not progressively open after hero: ${JSON.stringify({ heroState, journeyState })}`);
  }
  if (journeyState.hud !== null && heroState.hud !== null) {
    assert(journeyState.hud > heroState.hud + .15,
      `R1948 hud did not progressively open after hero when mounted: ${JSON.stringify({ heroState, journeyState })}`);
  }

  if(nativeHome){
    await page.waitForFunction(()=>{
      const d=document.documentElement.dataset;
      const panels=[...document.querySelectorAll('main#main-content > [data-fx-cinema-host-active="true"]')];
      const p=panels[0]?.querySelector(':scope > .fx-archive-cinema-folio-r2030[data-fx-cinema-panel-active="true"]');
      return d.fxArchiveCinema==='active'&&panels.length===1&&p&&getComputedStyle(p).visibility==='visible'&&(p.textContent||'').trim().length>70
        &&document.querySelector('.fx-crystal-organism-r326-canvas')===window.__fxDisclosureNativeCanvas;
    },null,{timeout:9000});
  }
  await page.evaluate(() => scrollTo({ top: 0, left: 0, behavior: 'instant' }));
  // R2040: the former R536 'core' is no longer the terminal reverse-scroll
  // state when the user-selected MAG-only cinematic archive owns the page.
  // Still REQUIRE an actual reversible chapter with exactly one working
  // original HTML folio; never silently accept a stuck or empty scene.
  await page.waitForFunction(nativeHome => {
    const root=document.documentElement;
    if(nativeHome){
      const canvas=document.querySelector('#hero .fx-crystal-organism-r326-canvas');
      const rect=canvas?.getBoundingClientRect();
      const cta=[...document.querySelectorAll('#hero a,#hero button')].find(x=>x.textContent.includes('Live OS')&&x.getBoundingClientRect().width>0);
      const cr=cta?.getBoundingClientRect();
      const hit=cr&&document.elementFromPoint(cr.x+cr.width/2,cr.y+cr.height/2);
      return scrollY<=2&&root.dataset.fxRecoveryNative==='ready'&&root.dataset.fxArchiveCinema==='home'&&
        !root.dataset.fxRecoveryArchive&&canvas===window.__fxDisclosureNativeCanvas&&rect&&rect.width>0&&rect.height>0&&
        getComputedStyle(canvas).visibility==='visible'&&getComputedStyle(canvas).display!=='none'&&
        !document.querySelector('main#main-content > [data-fx-cinema-host-active="true"]')&&cta&&cta.contains(hit);
    }
    if(root.dataset.fxArchiveExperience!=='ready')
      return root.dataset.fxCinematicSceneR536==='core';
    const first=window.FormatXArchiveExperience?.scenes?.[0]?.key;
    const visible=[...document.querySelectorAll('main#main-content > [data-fx-cinema-host-active="true"]')];
    const paper=visible[0]?.querySelector(':scope > .fx-archive-cinema-folio-r2030[data-fx-cinema-panel-active="true"]');
    return root.dataset.fxArchiveCinema==='active'
      && !!first&&root.dataset.fxArchiveCurrent===first
      && visible.length===1&&!!paper
      && getComputedStyle(paper).visibility==='visible'
      && (paper.textContent||'').trim().length>70;
  }, nativeHome, { timeout: 9000 });
  await page.waitForTimeout(250);
}

async function capture(browser, name, viewport, options = {}) {
  const context = await browser.newContext({
    viewport,
    colorScheme: 'dark',
    isMobile: Boolean(options.mobile),
    hasTouch: Boolean(options.mobile),
    deviceScaleFactor: options.mobile ? 2 : 1,
    reducedMotion: options.reduced ? 'reduce' : 'no-preference',
    locale: options.lang === 'en' ? 'en-US' : 'hu-HU'
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(String(error)));
  page.on('console', message => {
    if (message.type() !== 'error') return;
    const text = message.text();
    if (!/WebGL|WebGPU|GPU|favicon|cloudflareinsights/i.test(text)) errors.push(text);
  });
  let failure;
  try {
    await page.goto(urlWith({
      visual: `${name}-${Date.now()}`,
      ...(options.lang ? { lang: options.lang } : {}),
      ...(options.disclosure ? { cinema: 1 } : {})
    }), {
      waitUntil: 'domcontentloaded', timeout: 30000
    });
    await waitForProductShell(page);
    if (options.lang) {
      await page.waitForFunction(lang => document.documentElement.lang === lang, options.lang, { timeout: 8000 });
    }
    await assertCommon(page, options);
    if (options.disclosure) await assertHeroDisclosure(page);
    if (typeof options.after === 'function') await options.after(page);
    assert(errors.length === 0, `${name} browser errors: ${errors.join(' | ')}`);
  } catch (error) {
    failure = error;
  } finally {
    await page.screenshot({ path: path.join(out, `${name}.png`), fullPage: true }).catch(() => {});
    await context.close();
  }
  if (failure) throw failure;
}

async function publicPage(browser, name, pathname, selector) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'dark' });
  const page = await context.newPage();
  let failure;
  try {
    await page.goto(origin + pathname, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForSelector(selector, { state: 'attached', timeout: 15000 });
    const overflow = await overflowState(page);
    assert(overflow.overflow <= 2, `${pathname} horizontal overflow: ${JSON.stringify(overflow)}`);
  } catch (error) {
    failure = error;
  } finally {
    await page.screenshot({ path: path.join(out, `${name}.png`), fullPage: true }).catch(() => {});
    await context.close();
  }
  if (failure) throw failure;
}

(async () => {
  await fs.mkdir(out, { recursive: true });
  const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || process.env.CHROME_BIN || undefined;
  const browser = await chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath } : {}),
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader']
  });
  try {
    await capture(browser, 'desktop-hero-hu', { width: 1440, height: 900 }, { disclosure: true });
    await capture(browser, 'desktop-small-height', { width: 1366, height: 600 });
    await capture(browser, 'mobile-390x844', { width: 390, height: 844 }, { mobile: true });
    await capture(browser, 'mobile-430x932', { width: 430, height: 932 }, { mobile: true });
    await capture(browser, 'reduced-motion', { width: 1440, height: 900 }, { reduced: true });
    await capture(browser, 'desktop-hero-en', { width: 1440, height: 900 }, { lang: 'en' });
    await capture(browser, 'mobile-menu-open', { width: 390, height: 844 }, {
      mobile: true,
      after: async page => {
        const menu = page.locator('#menu-toggle').first();
        await menu.click();
        await page.waitForTimeout(180);
        assert((await menu.getAttribute('aria-expanded')) === 'true', 'Mobile menu did not open');
        const nav = await visibleBox(page, '#main-nav');
        assert(nav.width > 100 && nav.height > 100, `Opened mobile navigation is not visible: ${JSON.stringify(nav)}`);
      }
    });

    await publicPage(browser, 'downloads', '/scifi-ui/downloads/', '[data-release-download="multiplatform"]');
    await publicPage(browser, 'verification', '/scifi-ui/verification.html', '[data-verification-root]');
    await publicPage(browser, 'test-matrix', '/scifi-ui/test-matrix.html', '[data-test-table-body]');
    await publicPage(browser, 'known-issues', '/scifi-ui/known-issues.html', 'main');
    await publicPage(browser, 'security', '/scifi-ui/security.html', 'main');
    await publicPage(browser, 'support', '/scifi-ui/support.html', 'main');
    console.log('PASS: R1948 current hero visual contract — clean hero disclosure, progressive journey telemetry, stable controls, responsive geometry, reduced-motion, i18n and public pages.');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error?.stack || error);
  process.exit(1);
});
