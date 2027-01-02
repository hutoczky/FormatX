'use strict';

const { chromium } = require('playwright');

const TEST_URL = process.env.FORMATX_TEST_URL || 'http://127.0.0.1:4178/scifi-ui/index.html?lang=hu';
const scriptUrl = name => new URL('./scripts/' + name, TEST_URL).href;

async function installProductionShell(page) {
  await page.addScriptTag({ url: scriptUrl('single-language-toggle.js?v=ci-r247') });
  await page.addScriptTag({ url: scriptUrl('formatx-infinite-scroll.js?v=ci-r247') });
}

async function clearIntro(page) {
  const skip = page.locator('.fx-intro-skip');
  if (await skip.count()) await skip.evaluate(node => node.click()).catch(() => {});
  await page.evaluate(() => {
    try { localStorage.setItem('formatx:intro-seen-v1', '1'); } catch (_) {}
    const root = document.documentElement;
    const overlay = document.getElementById('formatx-event-horizon');
    if (overlay) {
      overlay.hidden = true;
      overlay.style.display = 'none';
      overlay.setAttribute('aria-hidden', 'true');
    }
    root.classList.remove('fx-intro-running', 'fx-intro-pending');
    root.classList.add('fx-intro-complete');
    document.body?.classList.remove('fx-organism-panel-open');
    document.dispatchEvent(new CustomEvent('formatx:introcomplete'));
  });
}

async function waitForScrollShell(page) {
  await page.waitForFunction(() => {
    const root = document.documentElement;
    return root.classList.contains('fx-intro-complete')
      && root.dataset.fxSingleLanguageToggle === 'ready'
      && root.dataset.fxInfiniteController === 'seamless-v7'
      && root.dataset.fxInfiniteScroll === 'ready-seamless-v7'
      && root.dataset.fxInfiniteInput === 'native'
      && root.dataset.fxAutomaticLoop === 'enabled'
      && root.dataset.fxLoopBridge === 'ready-v3'
      && ['ready', 'desktop'].includes(root.dataset.fxReferenceProductionR244)
      && ['reference-frame-r244', 'desktop-reference-r244'].includes(root.dataset.fxReferenceComposition);
  }, null, { timeout: 45000 });
}

async function activateAndWaitForInterface(page) {
  const referenceMenu = page.locator('.fx-reference-menu-button');
  await referenceMenu.waitFor({ state: 'visible' });
  await page.waitForFunction(() => {
    const root = document.documentElement;
    const controls = document.querySelector('#hero .fx-reference-controls-r204');
    return root.dataset.fxControlOwnerR268 === 'ready'
      && root.dataset.fxCurrentMagRuntimeR422 === 'ready'
      && Boolean(document.querySelector('#hero .fx-crystal-organism-r326-stage'))
      && Boolean(controls?.querySelector('.fx-three-sound'))
      && Boolean(controls?.querySelector('.fx-reference-ask'))
      && !controls?.querySelector('.fx-reference-pause');
  }, null, { timeout: 60000 });
}

async function assertSingleLanguageToggle(page) {
  const toggle = page.locator('.fx-language-toggle');
  if (await toggle.count() !== 1) throw new Error('Exactly one visible language toggle is required');
  await toggle.waitFor({ state: 'visible' });
  await toggle.click();
  await page.waitForFunction(() => document.documentElement.lang === 'en');
  await toggle.click();
  await page.waitForFunction(() => document.documentElement.lang === 'hu');
}

async function assertPrimaryControls(page, viewportName) {
  const state = await page.evaluate(() => {
    const selectors = {
      menu:'#menu-toggle',
      language:'.fx-language-toggle',
      mag:'.fx-reference-mag-button',
      sound:'#fx-reference-header-sound,#hero .fx-three-sound',
      ask:'#fx-reference-ask-label,#hero .fx-reference-ask'
    };
    const result = {};
    for (const [name, selector] of Object.entries(selectors)) {
      const nodes = [...document.querySelectorAll(selector)];
      const visible = nodes.filter(node => {
        const style = getComputedStyle(node);
        const rect = node.getBoundingClientRect();
        return !node.hidden
          && node.getAttribute('aria-hidden') !== 'true'
          && style.display !== 'none'
          && style.visibility !== 'hidden'
          && Number(style.opacity || 1) > .02
          && rect.width > 0
          && rect.height > 0;
      });
      const rect = visible[0]?.getBoundingClientRect();
      result[name] = {
        total:nodes.length,
        visible:visible.length,
        width:rect?.width || 0,
        height:rect?.height || 0,
        pointer:visible[0] ? getComputedStyle(visible[0]).pointerEvents : '',
        touch:visible[0] ? getComputedStyle(visible[0]).touchAction : ''
      };
    }
    return result;
  });

  for (const [name, info] of Object.entries(state)) {
    if (info.visible !== 1) throw new Error(`${viewportName}: ${name} visible ownership invalid: ${JSON.stringify(state)}`);
    if (info.width < 40 || info.height < 40) throw new Error(`${viewportName}: ${name} target too small: ${JSON.stringify(info)}`);
    if (info.pointer === 'none') throw new Error(`${viewportName}: ${name} pointer-events disabled: ${JSON.stringify(info)}`);
  }

  const beforeToken = await page.evaluate(() => Number(document.documentElement.dataset.fxCoreLivingResponseTokenR1723 || 0));
  await page.locator('.fx-reference-mag-button').click();
  await page.waitForFunction(before => Number(document.documentElement.dataset.fxCoreLivingResponseTokenR1723 || 0) > before, beforeToken, { timeout:8000 });

  const sound = page.locator(':is(#fx-reference-header-sound,#hero .fx-three-sound):visible');
  const beforeAudio = await sound.getAttribute('data-fx-audio-state');
  await sound.click();
  await page.waitForFunction(before => {
    const button = document.getElementById('fx-reference-header-sound')||document.querySelector('#hero .fx-three-sound');
    if (!(button instanceof HTMLButtonElement)) return false;
    const state = button.dataset.fxAudioState || '';
    return state && state !== before;
  }, beforeAudio || 'off', { timeout:8000 });

  const ask = page.locator(':is(#fx-reference-ask-label,#hero .fx-reference-ask):visible');
  await ask.click();
  await page.waitForFunction(() => {
    const root = document.documentElement;
    const thought = document.querySelector('.fx-organism-thought');
    const shell = thought?.closest('.fx-organism-dialogue, .fx-organism-dialogue-shell, [data-organism-dialogue]');
    if (root.dataset.fxOrganismThought === 'open') return true;
    if (shell instanceof HTMLElement && (shell.classList.contains('is-open') || shell.getAttribute('aria-hidden') === 'false')) return true;
    if (thought instanceof HTMLElement) {
      const style = getComputedStyle(thought);
      const rect = thought.getBoundingClientRect();
      return style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity || 1) > .02 && rect.width > 20 && rect.height > 20;
    }
    return false;
  }, null, { timeout:8000 });
  await page.evaluate(() => window.FormatXOrganismVoice?.close?.());
  await page.waitForTimeout(80);
}

async function openMenu(page) {
  await page.locator('.fx-reference-menu-button').click();
  await page.waitForFunction(() => {
    const toggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('main-nav');
    return toggle?.getAttribute('aria-expanded') === 'true'
      && nav?.classList.contains('open')
      && document.documentElement.classList.contains('fx-organism-menu-open');
  }, null, { timeout: 8000 });
}

async function assertMenuToggleCycle(page, viewportName) {
  const button = page.locator('#menu-toggle');
  await button.click();
  await page.waitForFunction(() => {
    const toggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('main-nav');
    if (!(toggle instanceof HTMLButtonElement) || !(nav instanceof HTMLElement)) return false;
    const style = getComputedStyle(nav);
    const rect = nav.getBoundingClientRect();
    return toggle.getAttribute('aria-expanded') === 'true'
      && nav.classList.contains('open')
      && document.documentElement.classList.contains('fx-organism-menu-open')
      && style.display !== 'none'
      && style.visibility === 'visible'
      && Number(style.opacity || 0) > .9
      && style.pointerEvents !== 'none'
      && rect.width > 180
      && rect.height > 100;
  }, null, { timeout: 8000 });

  const opened = await page.evaluate(() => {
    const nav = document.getElementById('main-nav');
    const rect = nav?.getBoundingClientRect();
    return {
      owner: document.documentElement.dataset.fxMenuOwnerR1956 || '',
      expanded: document.getElementById('menu-toggle')?.getAttribute('aria-expanded') || '',
      navOpen: nav?.classList.contains('open') || false,
      display: nav ? getComputedStyle(nav).display : '',
      visibility: nav ? getComputedStyle(nav).visibility : '',
      pointerEvents: nav ? getComputedStyle(nav).pointerEvents : '',
      rect: rect ? { width: rect.width, height: rect.height, top: rect.top, left: rect.left } : null,
    };
  });
  if (!['open','ready'].includes(opened.owner)) throw new Error(`${viewportName}: R1956 menu owner not active: ${JSON.stringify(opened)}`);

  await button.click();
  await page.waitForFunction(() => {
    const toggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('main-nav');
    return toggle?.getAttribute('aria-expanded') === 'false'
      && !nav?.classList.contains('open')
      && !document.documentElement.classList.contains('fx-organism-menu-open');
  }, null, { timeout: 8000 });
}

async function assertSectionNavigation(page, href) {
  await openMenu(page);
  await page.locator(`#main-nav a[href="${href}"]`).click();
  try {
    await page.waitForFunction(target => {
      const node = document.querySelector(target);
      if (!(node instanceof HTMLElement)) return false;
      const r = node.getBoundingClientRect();
      const nav = document.getElementById('main-nav');
      return r.bottom > 80 && r.top < innerHeight * .72
        && !nav?.classList.contains('open')
        && document.documentElement.dataset.fxSectionNavigationSettledR581 === target;
    }, href, { timeout: 12000 });
  } catch (error) {
    const diag = await page.evaluate(target => {
      const node = document.querySelector(target);
      const nav = document.getElementById('main-nav');
      const r = node?.getBoundingClientRect?.();
      return {
        target,
        rect:r?{top:r.top,bottom:r.bottom,height:r.height}:null,
        scrollY,
        innerHeight,
        scrollHeight:document.documentElement.scrollHeight,
        navOpen:nav?.classList.contains('open')||false,
        menuExpanded:document.getElementById('menu-toggle')?.getAttribute('aria-expanded')||'',
        rootMenu:document.documentElement.classList.contains('fx-organism-menu-open'),
        hash:location.hash,
        r581:document.documentElement.dataset.fxSectionNavigationR581||'',
        settledR581:document.documentElement.dataset.fxSectionNavigationSettledR581||'',
        loopState:document.documentElement.dataset.fxLoopLandingState||'',
        loopSource:document.documentElement.dataset.fxLoopSource||'',
        loopCount:document.documentElement.dataset.fxLoopCount||'0',
        transfer:document.documentElement.classList.contains('fx-seamless-loop-transfer')
      };
    }, href);
    throw new Error(`Section navigation diagnostic ${href}: ${JSON.stringify(diag)} :: ${error.message}`);
  }
}

async function assertCore(page) {
  await page.locator('#hero').evaluate(node => node.scrollIntoView({block:'start',behavior:'instant'}));
  await page.waitForFunction(() => {
    const root = document.documentElement;
    return Boolean(document.querySelector('#hero .fx-crystal-organism-r326-stage'))
      && root.dataset.fxCoreRenderer === 'single-webgl-crystal-organism-r326'
      && document.querySelectorAll('#hero .fx-reference-pause').length === 0;
  }, null, { timeout: 12000 });
}

async function assertStableOrdinaryScroll(page, mobile = false) {
  const before = await page.evaluate(() => {
    const bridge = document.querySelector('.fx-loop-bridge[data-fx-loop-bridge]');
    return {
      bridgeTop: bridge?.offsetTop || 0,
      loopCount: Number(document.documentElement.dataset.fxLoopCount || 0),
      viewport: innerHeight,
    };
  });
  const safeMaximum = Math.max(0, before.bridgeTop - before.viewport - 180);
  const target = Math.round(safeMaximum * .76);
  await page.evaluate(y => window.scrollTo(0, y), target);
  await page.waitForTimeout(650);
  const after = await page.evaluate(() => ({
    y: window.scrollY,
    loopCount: Number(document.documentElement.dataset.fxLoopCount || 0),
    loopSource: document.documentElement.dataset.fxLoopSource || '',
    landing: Number(document.documentElement.dataset.fxLoopLanding || 0),
    landingState: document.documentElement.dataset.fxLoopLandingState || '',
    actualBridgeTop: document.querySelector('.fx-loop-bridge[data-fx-loop-bridge]')?.offsetTop || 0,
    gestureBridgeTop: Number(document.documentElement.dataset.fxLoopGestureBridgeTopR1727 || 0),
    gestureRelative: Number(document.documentElement.dataset.fxLoopGestureRelativeR1727 || 0),
    gestureGeometry: document.documentElement.dataset.fxLoopGestureGeometryR1727 || '',
    desktopRecovery: document.documentElement.dataset.fxLoopDesktopRecoveryR1724 || '',
    scrollEndRecovery: document.documentElement.dataset.fxLoopDesktopScrollEndRecoveryR1724 || '',
    bridges: document.querySelectorAll('.fx-loop-bridge[data-fx-loop-bridge]').length,
    mirrors: document.querySelectorAll('[data-fx-loop-mirror]').length,
    mirrorFocusable: document.querySelector('[data-fx-loop-mirror]')?.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])').length || 0,
    automatic: document.documentElement.dataset.fxAutomaticLoop,
    jumpGuard: document.documentElement.dataset.fxScrollJumpGuard,
    transfer: document.documentElement.classList.contains('fx-seamless-loop-transfer'),
    runtime: document.documentElement.__FORMATX_INFINITE_SCROLL__ || null,
    rootSnap: getComputedStyle(document.documentElement).scrollSnapType,
    mirrorMode: document.documentElement.dataset.fxLoopMirrorMode || '',
    heartCore: document.documentElement.dataset.fxHeartCoreR252 || '',
    heartPolicy: document.documentElement.dataset.fxHeartLoopPolicy || '',
  }));
  if (Math.abs(after.y - target) > 6) throw new Error(`Ordinary page position changed away from the loop boundary: ${JSON.stringify({ target, after })}`);
  if (after.loopCount !== before.loopCount) throw new Error(`Loop counter changed away from the visual bridge: ${JSON.stringify({ before, after })}`);
  const mirrorContract = mobile
    ? after.mirrors === 0 && after.mirrorMode === 'none-mobile-r252' && after.heartCore === 'ready' && after.heartPolicy === 'footer-to-real-core-no-reference-mirror'
    : after.mirrors === 1;
  if (after.bridges !== 1 || !mirrorContract || after.mirrorFocusable !== 0 || after.transfer) throw new Error(`Seamless inert bridge state invalid during normal navigation: ${JSON.stringify(after)}`);
  if (after.automatic !== 'enabled' || after.jumpGuard !== 'visual-match-v4' || after.runtime?.automaticLoop !== true || after.runtime?.mobileNativeMomentumPreserved !== true) {
    throw new Error(`Seamless-v7 navigation contract missing: ${JSON.stringify(after)}`);
  }
  if (after.rootSnap !== 'none') throw new Error(`Section snap returned during normal navigation: ${JSON.stringify(after)}`);
}

async function assertTwoLoopCycles(page, name) {
  await page.evaluate(() => {
    document.documentElement.style.setProperty('scroll-behavior', 'auto', 'important');
    document.body.style.setProperty('scroll-behavior', 'auto', 'important');
  });
  for (let cycle = 1; cycle <= 2; cycle += 1) {
    // The mobile heart-core deliberately refuses to treat its own landing or
    // layout reflow as a new trip. Begin the next cycle with actual trusted
    // user input and physical displacement before targeting the bridge.
    if (cycle > 1 && await page.evaluate(() => matchMedia('(max-width: 900px), (pointer: coarse)').matches)) {
      const previousY = await page.evaluate(() => scrollY);
      await page.mouse.wheel(0, 120);
      await page.waitForFunction(y => scrollY > y+4, previousY, { timeout: 5000 });
    }
    await page.waitForFunction(() => {
      const bridge = document.querySelector('.fx-loop-bridge[data-fx-loop-bridge]');
      return document.documentElement.dataset.fxLoopBridge === 'ready-v3'
        && bridge instanceof HTMLElement
        && bridge.offsetHeight > 40;
    }, null, { timeout: 12000 });

    const before = await page.evaluate(() => {
      const bridge = document.querySelector('.fx-loop-bridge[data-fx-loop-bridge]');
      const hero = document.querySelector('#main-content > #hero');
      const relative = Math.max(48, Math.min(innerHeight * .24, Math.max(48, hero.offsetHeight - 12)));
      const mobile = matchMedia('(max-width:900px),(pointer:coarse)').matches;
      const documentEnd=Math.max(0,document.documentElement.scrollHeight-innerHeight);
      const target=Math.min(bridge.offsetTop+relative,documentEnd);
      const reachableRelative=Math.max(0,target-bridge.offsetTop);
      return {
        count: Number(document.documentElement.dataset.fxLoopCount || 0),
        target,
        requestedRelative:relative,
        reachableRelative,
        expectedLanding: mobile ? hero.offsetTop : hero.offsetTop + reachableRelative,
        documentEnd,
        mobile,
      };
    });

    await page.evaluate(target => window.scrollTo({ top: target, left: 0, behavior: 'auto' }), before.target);
    if(before.mobile){
      // A late chapter can extend the physical runway after the first move.
      // Continue the real gesture toward the new reachable end, without
      // injecting a loop or moving again once its actual receipt arrives.
      for(let i=0;i<5;i++){
        await page.waitForTimeout(300);
        const live=await page.evaluate(()=>({count:Number(document.documentElement.dataset.fxLoopCount||0),y:scrollY,end:Math.max(0,document.documentElement.scrollHeight-innerHeight)}));
        if(live.count>before.count)break;
        if(live.end-live.y>5)await page.mouse.wheel(0,Math.min(900,live.end-live.y+100));
      }
    }
    try {
      await page.waitForFunction(({expected,expectedLanding,mobile}) => {
        const root=document.documentElement,d=root.dataset;
        // The native-mobile idle handler may run after the heart-core has
        // already finished its transfer. Require its exact physical landing
        // receipt rather than assuming an obsolete transient label persists.
        const terminal=['settled','heart-core-settled'].includes(d.fxLoopLandingState)
          || (mobile&&d.fxLoopLandingState==='native-mobile'&&d.fxLoopSource==='heart-core-scrollend'
            &&Math.abs(scrollY-expectedLanding)<=8&&Math.abs(Number(d.fxLoopLanding)-expectedLanding)<=8);
        return Number(d.fxLoopCount||0)===expected&&d.fxInfiniteInput==='native'&&terminal
          && !root.classList.contains('fx-seamless-loop-transfer');
      }, {expected:before.count+1,expectedLanding:before.expectedLanding,mobile:before.mobile}, { timeout: 12000 });
    } catch (error) {
      const diag = await page.evaluate(() => ({
        y: scrollY,
        end: Math.max(0, document.documentElement.scrollHeight-innerHeight),
        count: Number(document.documentElement.dataset.fxLoopCount || 0),
        input: document.documentElement.dataset.fxInfiniteInput || '',
        landingState: document.documentElement.dataset.fxLoopLandingState || '',
        loopSource: document.documentElement.dataset.fxLoopSource || '',
        bridgeState: document.documentElement.dataset.fxLoopBridge || '',
        bridgeTop: document.querySelector('.fx-loop-bridge[data-fx-loop-bridge]')?.offsetTop || 0,
        sectionActive: document.documentElement.classList.contains('fx-section-navigation-active'),
        sectionSettled: document.documentElement.dataset.fxSectionNavigationSettledR581 || '',
        menuOpen: document.documentElement.classList.contains('fx-organism-menu-open'),
        introRunning: document.documentElement.classList.contains('fx-intro-running'),
        panelOpen: document.body.classList.contains('fx-organism-panel-open'),
        pageScrolling: document.documentElement.classList.contains('fx-page-scrolling'),
        transfer: document.documentElement.classList.contains('fx-seamless-loop-transfer'),
        pendingPolicy: document.documentElement.dataset.fxLoopEndIntentPolicyR1724 || '',
        endIntent: document.documentElement.dataset.fxLoopEndIntentR1724 || '',
        desktopRecovery: document.documentElement.dataset.fxLoopDesktopRecoveryR1724 || '',
        scrollEndRecovery: document.documentElement.dataset.fxLoopDesktopScrollEndRecoveryR1724 || '',
        gestureRelative: document.documentElement.dataset.fxLoopGestureRelativeR1727 || '',
        gestureGeometry: document.documentElement.dataset.fxLoopGestureGeometryR1727 || ''
      }));
      throw new Error(`${name}: loop cycle ${cycle} timeout: ${JSON.stringify({before,diag})} :: ${error.message}`);
    }

    const after = await page.evaluate(() => ({
      count: Number(document.documentElement.dataset.fxLoopCount || 0),
      y: window.scrollY,
      landing: Number(document.documentElement.dataset.fxLoopLanding || NaN),
      source: document.documentElement.dataset.fxLoopSource,
      bridges: document.querySelectorAll('.fx-loop-bridge[data-fx-loop-bridge]').length,
      mirrors: document.querySelectorAll('[data-fx-loop-mirror]').length,
    }));
    if (after.count !== before.count + 1
      || Math.abs(after.y - before.expectedLanding) > 8
      || Math.abs(after.landing - before.expectedLanding) > 8
      || after.bridges !== 1
      || after.mirrors !== (before.mobile ? 0 : 1)) {
      throw new Error(`${name}: loop cycle ${cycle} failed: ${JSON.stringify({ before, after })}`);
    }
    await page.waitForTimeout(500);
  }
}

async function preparePage(page) {
  await page.addInitScript(() => {
    try { localStorage.setItem('formatx:intro-seen-v1', '1'); } catch (_) {}
  });
  await page.goto(TEST_URL, { waitUntil: 'domcontentloaded' });
  await installProductionShell(page);
  await clearIntro(page);
  await waitForScrollShell(page);
  await activateAndWaitForInterface(page);
}

async function testDesktop(browser) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await preparePage(page);
  await assertSingleLanguageToggle(page);
  await assertCore(page);
  await assertPrimaryControls(page, 'desktop');
  await assertMenuToggleCycle(page, 'desktop');

  await assertSectionNavigation(page, '#experience');
  await assertSectionNavigation(page, '#pricing');
  await assertSectionNavigation(page, '#system');

  await assertStableOrdinaryScroll(page, false);
  await assertTwoLoopCycles(page, 'desktop');
  await page.close();
}

async function testMobile(browser) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await preparePage(page);
  await assertSingleLanguageToggle(page);
  await assertCore(page);
  await assertPrimaryControls(page, 'mobile');
  await assertMenuToggleCycle(page, 'mobile');

  await assertSectionNavigation(page, '#capabilities');
  await assertSectionNavigation(page, '#experience');

  await assertStableOrdinaryScroll(page, true);
  await assertTwoLoopCycles(page, 'mobile');
  // R3034: a restored physical footer after a completed trip must remain
  // inert until actual new user intent; downward overscroll at the end can
  // deliver a trusted wheel without a subsequent scroll/scrollend event.
  const readBoundary=()=>page.evaluate(()=>{const d=document.documentElement.dataset,b=document.querySelector('.fx-loop-bridge');return {y:scrollY,end:document.documentElement.scrollHeight-innerHeight,overshoot:scrollY+innerHeight-b.offsetTop,count:Number(d.fxLoopCount||0),state:d.fxLoopLandingState,source:d.fxLoopSource,transfer:document.documentElement.classList.contains('fx-seamless-loop-transfer')}});
  const previous=await readBoundary();
  const targetEnd=()=>page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight-innerHeight));
  await targetEnd();
  for(let i=0;i<8;i++){
    await page.waitForTimeout(500);
    const sample=await readBoundary();
    if(sample.count!==previous.count)throw Error('R3034 unrequested restore loop '+JSON.stringify(sample));
    if(sample.y===sample.end&&sample.overshoot>=28)break;
    await targetEnd();
  }
  await page.waitForTimeout(600);
  const before=await readBoundary();
  if(before.count!==previous.count||before.y!==before.end||before.overshoot<28)throw Error('R3034 physical footer setup '+JSON.stringify(before));
  await page.evaluate(()=>{window.__r3034WheelReceipt=null;addEventListener('wheel',event=>{window.__r3034WheelReceipt={trusted:event.isTrusted,deltaY:event.deltaY,y:scrollY}},{capture:true,once:true,passive:true})});
  await page.mouse.move(150,620);await page.mouse.wheel(0,240);
  await page.waitForFunction(count=>Number(document.documentElement.dataset.fxLoopCount||0)===count&&document.documentElement.dataset.fxInfiniteInput==='native'&&!document.documentElement.classList.contains('fx-seamless-loop-transfer'),previous.count+1,{timeout:12000});
  await page.waitForTimeout(600);
  const after=await readBoundary(),receipt=await page.evaluate(()=>window.__r3034WheelReceipt);
  if(after.count!==previous.count+1||Math.abs(after.y)>8||after.transfer||!receipt?.trusted||receipt.deltaY<=0||Math.abs(receipt.y-before.end)>8)throw Error('R3034 trusted overscroll receipt '+JSON.stringify({before,after,receipt}));
  console.log('R3034_MOBILE_PHYSICAL_OVERSCROLL_PASS',JSON.stringify({before,after,receipt}));
  await page.close();
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    await testDesktop(browser);
    await testMobile(browser);
    console.log('PASS FormatX language toggle, current section navigation, SOUND+ASK core and seamless-v7 ordinary scrolling');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
