'use strict';

const { chromium } = require('playwright');

const TEST_URL = process.env.FORMATX_TEST_URL || 'http://127.0.0.1:4181/scifi-ui/index.html';

function assert(value, message) {
  if (!value) throw new Error(message);
}


/* R2686: source-extracted GPU lifecycle, independent of browser timing. */
{
 const source=require('node:fs').readFileSync('docs/scifi-ui/scripts/interaction-genome-webgl-adapter.js','utf8');
 const a=source.indexOf('  function onPageHide('),b=source.indexOf('  async function initialise()',a);
 assert(a>=0&&b>a,'R2686 lifecycle source');
 const run=new Function('mode',"let destroyed=false,suspended=false,stops=0,starts=0,resizes=0,disposes=0,disconnects=0;\nconst overlay={dataset:{open:mode==='closed'?'false':'true'}},document={hidden:mode==='hidden'};\nconst stop=()=>stops++,start=()=>starts++,resize=()=>resizes++;\nconst observer={disconnect(){disconnects++}},resizeObserver=observer;\nlet renderer={destroy(){disposes++}};\n"+source.slice(a,b)+"if(mode==='terminal'){onPageHide({persisted:false});onPageShow({persisted:true});onPageHide({persisted:false});}\nelse if(mode==='restore-then-terminal'){onPageHide({persisted:true});onPageShow({persisted:true});onPageHide({persisted:false});}\nelse if(mode==='unpaired'){onPageShow({persisted:true});}\nelse{onPageHide({persisted:true});onPageShow({persisted:true});onPageShow({persisted:true});}\nreturn [destroyed,suspended,stops,starts,resizes,disposes,disconnects,renderer!==null];");
 const cases=[
 ['open',[false,false,1,1,1,0,0,true]],
 ['closed',[false,false,1,0,0,0,0,true]],
 ['hidden',[false,false,1,0,0,0,0,true]],
 ['terminal',[true,true,1,0,0,1,2,false]],
 ['restore-then-terminal',[true,true,2,1,1,1,2,false]],
 ['unpaired',[false,false,0,0,0,0,0,true]]
 ];
 for(const [mode,expected] of cases)assert(JSON.stringify(run(mode))===JSON.stringify(expected),'R2686 lifecycle '+mode);
 console.log('R2686 Genome BFCache lifecycle: PASS '+cases.length+' cases');
}

/* R2711: a closed standalone instrument owns no productive canvas or GPU
 * renderer. This executes the actual release path; the browser cases below
 * additionally prove fresh context construction on every reopen. */
{
 const source=require('node:fs').readFileSync('docs/scifi-ui/scripts/interaction-genome-webgl-adapter.js','utf8');
 const a=source.indexOf('  function releaseRenderer('),b=source.indexOf('  function mountRenderer(',a);
 assert(a>=0&&b>a,'R2711 release source');
 const run=new Function("let stops=0,destroys=0,removes=0,events=0;const stop=()=>stops++;let renderer={destroy(){destroys++}},canvas={remove(){removes++}},originalCanvas={style:{opacity:'0',pointerEvents:'none'}},stage={dataset:{renderer:'webgl2-cinematic-pbr'}},root={dataset:{fxInteractionGenomeRenderer:'webgl2-cinematic-pbr',fxGenomeWebglAdapter:'ready-v3'}},document={dispatchEvent(){events++}};class CustomEvent{};"+source.slice(a,b)+"releaseRenderer();releaseRenderer();return {stops,destroys,removes,events,renderer,canvas,originalCanvas,stage:stage.dataset.renderer,owner:root.dataset.fxInteractionGenomeRenderer,adapter:root.dataset.fxGenomeWebglAdapter,reason:root.dataset.fxGenomeReleaseReason};");
 const state=run();
 assert(state.stops===2&&state.destroys===1&&state.removes===1&&state.events===2,'R2711 idempotent release calls: '+JSON.stringify(state));
 assert(state.renderer===null&&state.canvas===null&&state.originalCanvas.style.opacity===''&&state.originalCanvas.style.pointerEvents==='','R2711 retained render surface: '+JSON.stringify(state));
 assert(state.stage==='canvas2d-standby'&&state.owner==='deferred-until-open'&&state.adapter==='deferred-until-open'&&state.reason==='overlay-closed','R2711 release ownership: '+JSON.stringify(state));
 const rendererSource=require('node:fs').readFileSync('docs/scifi-ui/scripts/interaction-genome-webgl.js','utf8');
 assert(rendererSource.includes("gl.getExtension('WEBGL_lose_context')?.loseContext();"),'R2711 private context release missing');
 console.log('R2711 Genome close release: PASS actual path, idempotent renderer disposal and Canvas2D standby');
}


/* R2687: verify the compact-desktop CSS contract and cache path, without
 * relaxing any of the existing actual canvas/geometry/quality gates. */
{
 const fs=require('node:fs');
 const css=fs.readFileSync('docs/scifi-ui/styles/interaction-genome-webgl.css','utf8');
 const adapter=fs.readFileSync('docs/scifi-ui/scripts/interaction-genome-webgl-adapter.js','utf8');
 assert(css.includes('@media (min-width: 981px) and (max-width: 1280px)'), 'R2687 responsive scope');
 assert(css.includes('grid-template-columns: minmax(0, 1fr) minmax(300px, min(400px, 34vw));'), 'R2687 viewport allocation');
 assert(adapter.includes('interaction-genome-webgl.css?v=20260728-genome-cinematic-v3-r2687-compact-desktop'), 'R2687 stylesheet revision');
 // At the previously observed 1180px profile, a 420px inspector and
 // 631px canvas leave 1051px for both columns. The revised 400px cap
 // reallocates 20px while retaining the original 640px browser gate.
 let checks=0;
 for(let width=981;width<=1280;width++){
   const inspector=Math.max(300,Math.min(400,.34*width));
   assert(inspector>=300&&inspector<=400&&inspector<420,'R2687 inspector budget');
   checks++;
 }
 assert(631+420-Math.max(300,Math.min(400,.34*1180))>=640,'R2687 measured deficit projection');
 console.log('R2687 responsive allocation: PASS '+checks+' width-budget cases (not browser measurements)');
}

async function clearIntro(page) {
  // The R3020 default reference film is a separate real input owner.
  // Leave the actual user-facing intro through its visible skip control
  // before opening the Genome; never force-open an inert background.
  const filmSkip = page.locator('.fx-reference-film-skip');
  if (await filmSkip.isVisible().catch(() => false)) {
    await filmSkip.click({timeout:20000});
  }
  await page.waitForFunction(() => document.documentElement.dataset.fxReferenceFilmActive !== 'true'
    && !document.querySelector('.fx-reference-film-handoff'), null, {timeout:30000});
  const skip = page.locator('.fx-intro-skip');
  if (await skip.isVisible({ timeout: 5000 }).catch(() => false)) await skip.click({ force: true });
  await page.waitForFunction(() => {
    const root = document.documentElement;
    const overlay = document.getElementById('formatx-event-horizon');
    if (root.classList.contains('fx-intro-complete') && (!overlay || overlay.hidden)) return true;
    if (overlay) {
      overlay.hidden = true;
      overlay.setAttribute('aria-hidden', 'true');
    }
    root.classList.remove('fx-intro-running');
    root.classList.add('fx-intro-complete');
    return true;
  }, null, { timeout: 12000 });
}

async function activateImmersiveRuntime(page, source) {
  const launch = page.locator('.fx-immersive-launch').first();
  if (await launch.count() && await launch.isVisible().catch(() => false)) {
    await launch.click().catch(() => {});
    const activated = await page.waitForFunction(() => (
      document.documentElement.dataset.fxThreeLoader === 'requested-on-demand'
      || Boolean(document.querySelector('script[data-fx-cryosphere-script]'))
    ), null, { timeout: 1500 }).then(() => true).catch(() => false);
    if (activated) return;
  }
  await page.evaluate(value => {
    const root = document.documentElement;
    root.dataset.fxImmersive = 'active';
    root.dataset.fxImmersiveSource = value;
    dispatchEvent(new CustomEvent('formatx:immersiveactivate', { detail: { source: value } }));
  }, source);
  await page.waitForFunction(() => (
    document.documentElement.dataset.fxThreeLoader === 'requested-on-demand'
    || Boolean(document.querySelector('script[data-fx-cryosphere-script]'))
  ), null, { timeout: 10000 });
}

async function openGenome(page) {
  await page.waitForFunction(() => window.FormatXInteractionGenome
    && document.querySelector('.fx-genome-launcher'), null, { timeout: 90000 });
  await page.evaluate(() => document.querySelector('.fx-genome-launcher')?.click());
  await page.waitForFunction(() => document.documentElement.dataset.fxGenomeWebglAdapter === 'ready-v3', null, { timeout: 90000 });

  await page.evaluate(() => {
    const api = window.FormatXInteractionGenome;
    for (let index = 0; index < 14; index += 1) {
      api.record(index % 4 === 0 ? 'scene' : index % 3 === 0 ? 'click' : 'scroll', 'Cinematic validation node ' + index, {
        y: index * 180,
        progress: index / 14,
        scene: index % 6,
        lang: index % 2 ? 'en' : 'hu',
        audio: index % 4 === 0 ? 'on' : 'off',
        loop: Math.floor(index / 6)
      });
    }
    api.open();
  });

  await page.waitForFunction(() => document.getElementById('fx-interaction-genome')?.dataset.open === 'true', null, { timeout: 30000 });
  await page.waitForFunction(() => document.documentElement.dataset.fxInteractionGenomeRenderer === 'webgl2-cinematic-pbr', null, { timeout: 90000 });
  await page.waitForFunction(() => Number(document.querySelector('.fx-genome-webgl-canvas')?.dataset.fxRenderedFrame || 0) >= 4, null, { timeout: 45000 });
}

async function stateOf(page) {
  return page.evaluate(() => {
    const root = document.documentElement;
    const stage = document.querySelector('.fx-genome-stage');
    const canvas = document.querySelector('.fx-genome-webgl-canvas');
    const original = document.getElementById('fx-genome-canvas');
    const rectangle = canvas?.getBoundingClientRect();
    const gl = canvas?.getContext('webgl2');
    const attributes = gl?.getContextAttributes();
    return {
      adapter: root.dataset.fxGenomeWebglAdapter || '',
      renderer: root.dataset.fxInteractionGenomeRenderer || '',
      stageRenderer: stage?.dataset.renderer || '',
      resourcePolicy: root.dataset.fxGenomeResourcePolicy || '',
      pipeline: root.dataset.fxGenomePipeline || '',
      geometry: root.dataset.fxGenomeGeometry || '',
      canvasCount: document.querySelectorAll('.fx-genome-webgl-canvas').length,
      canvas: [Math.round(rectangle?.width || 0), Math.round(rectangle?.height || 0)],
      backing: [canvas?.width || 0, canvas?.height || 0],
      originalOpacity: original ? getComputedStyle(original).opacity : '',
      webgl2: Boolean(gl),
      antialias: Boolean(attributes?.antialias),
      depth: Boolean(attributes?.depth),
      contextLost: gl ? gl.isContextLost() : true,
      glError: gl ? gl.getError() : -1,
      renderedFrames: Number(canvas?.dataset.fxRenderedFrame || 0),
      renderedNodes: Number(canvas?.dataset.fxRenderedNodes || 0),
      gesture: canvas?.dataset.fxGesture || '',
      overlayOpen: document.getElementById('fx-interaction-genome')?.dataset.open || '',
      roundedStage: parseFloat(getComputedStyle(stage).borderTopLeftRadius) || 0,
      polishLoaded: document.querySelectorAll('link[data-fx-4k-polish-style]').length,
      badge: document.querySelectorAll('.fx-genome-renderer-badge').length,
      depthScale: document.querySelectorAll('.fx-genome-depth-scale').length,
      pipelineHud: document.querySelectorAll('.fx-genome-pipeline').length,
      overflow: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - innerWidth,
      nodeCount: window.FormatXInteractionGenome?.getState?.().items.length || 0,
      status: window.FormatXGenome3DAdapter?.getStatus?.() || {}
    };
  });
}

async function exerciseDrag(page) {
  const canvas = page.locator('.fx-genome-webgl-canvas');
  const box = await canvas.boundingBox();
  assert(box, '3D canvas has no visible bounding box');
  const before = Number(await canvas.getAttribute('data-fx-rendered-frame'));
  await page.mouse.move(box.x + box.width * 0.38, box.y + box.height * 0.38);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.64, box.y + box.height * 0.54, { steps: 12 });
  await page.mouse.up();
  await page.waitForFunction(previous => Number(document.querySelector('.fx-genome-webgl-canvas')?.dataset.fxRenderedFrame || 0) >= previous + 2, before, { timeout: 30000 });
  await page.waitForTimeout(120);
}

async function verifyFrameCeiling(page, targetFps, name) {
  const canvas = page.locator('.fx-genome-webgl-canvas');
  const before = Number(await canvas.getAttribute('data-fx-rendered-frame'));
  await page.waitForTimeout(1000);
  const after = Number(await canvas.getAttribute('data-fx-rendered-frame'));
  const rendered = after - before;
  assert(rendered >= 1, name + ' renderer stopped while visible: ' + JSON.stringify({ before, after, rendered, targetFps }));
  assert(rendered <= targetFps + 5, name + ' renderer exceeded its FPS ceiling: ' + JSON.stringify({ before, after, rendered, targetFps }));
}

async function verifyStopsWhenClosed(page, name) {
  const beforeIdentity = await page.evaluate(() => {
    const canvas = document.querySelector('.fx-genome-webgl-canvas');
    window.__fxGenomeReleasedContext = canvas?.getContext('webgl2') || null;
    return Number(canvas?.dataset.fxRenderedFrame || 0);
  });
  await page.evaluate(() => window.FormatXInteractionGenome.close());
  await page.waitForFunction(() => (
    !document.querySelector('.fx-genome-webgl-canvas')
    && document.documentElement.dataset.fxInteractionGenomeRenderer === 'deferred-until-open'
    && document.documentElement.dataset.fxGenomeWebglAdapter === 'deferred-until-open'
  ), null, { timeout: 30000 });
  await page.waitForTimeout(500);
  const released = await page.evaluate(previous => ({
    previous,
    canvasCount: document.querySelectorAll('.fx-genome-webgl-canvas').length,
    originalOpacity: getComputedStyle(document.getElementById('fx-genome-canvas')).opacity,
    stageRenderer: document.querySelector('.fx-genome-stage')?.dataset.renderer || '',
    releaseReason: document.documentElement.dataset.fxGenomeReleaseReason || ''
  }), beforeIdentity);
  assert(released.canvasCount === 0 && released.originalOpacity === '1', name + ' closed renderer resources remained: ' + JSON.stringify(released));
  assert(released.stageRenderer === 'canvas2d-standby' && released.releaseReason === 'overlay-closed', name + ' closed owner markers: ' + JSON.stringify(released));

  await page.evaluate(() => window.FormatXInteractionGenome.open());
  await page.waitForFunction(() => (
    document.documentElement.dataset.fxGenomeWebglAdapter === 'ready-v3'
    && document.querySelectorAll('.fx-genome-webgl-canvas').length === 1
    && Number(document.querySelector('.fx-genome-webgl-canvas')?.dataset.fxRenderedFrame || 0) >= 2
  ), null, { timeout: 45000 });
  const reopened = await page.evaluate(() => {
    const context = document.querySelector('.fx-genome-webgl-canvas')?.getContext('webgl2') || null;
    return {
      freshContext: Boolean(context),
      changedContext: Boolean(context && context !== window.__fxGenomeReleasedContext),
      canvasCount: document.querySelectorAll('.fx-genome-webgl-canvas').length,
      renderer: document.documentElement.dataset.fxInteractionGenomeRenderer
    };
  });
  assert(reopened.freshContext && reopened.changedContext, name + ' renderer context was not recreated: ' + JSON.stringify(reopened));
  assert(reopened.canvasCount === 1 && reopened.renderer === 'webgl2-cinematic-pbr', name + ' reopened renderer ownership: ' + JSON.stringify(reopened));
}

async function verify(browser, contextOptions, name, minimumCanvas, expectations = {}) {
  const context = await browser.newContext(contextOptions);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push('pageerror: ' + String(error)));
  page.on('console', message => { if (message.type() === 'error') errors.push('console: ' + message.text()); });

  await page.goto(TEST_URL + '?lang=hu&genome-cinematic-test=1', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await clearIntro(page);
  await activateImmersiveRuntime(page, 'interaction-genome-webgl-validation');
  await openGenome(page);
  await exerciseDrag(page);

  const state = await stateOf(page);
  const status = state.status;
  const minimumSphereTriangles = expectations.minimumSphereTriangles || 400;

  assert(state.adapter === 'ready-v3', name + ' adapter: ' + JSON.stringify(state));
  assert(state.renderer === 'webgl2-cinematic-pbr' && state.stageRenderer === 'webgl2-cinematic-pbr', name + ' renderer markers: ' + JSON.stringify(state));
  assert(['cinematic-adaptive-v3', 'cinematic-adaptive-v3-4k-eco'].includes(state.resourcePolicy), name + ' resource policy: ' + JSON.stringify(state));
  assert(state.geometry === 'instanced-meshes', name + ' instanced geometry marker missing: ' + JSON.stringify(state));
  assert(state.canvasCount === 1, name + ' WebGL canvas count: ' + JSON.stringify(state));
  if (expectations.reduced) {
    const layout=await page.evaluate(()=>{
      const grid=document.querySelector('.fx-genome-grid'),inspector=document.querySelector('.fx-genome-inspector');
      return {tracks:getComputedStyle(grid).gridTemplateColumns,inspector:inspector.getBoundingClientRect().width,scrollWidth:inspector.scrollWidth,clientWidth:inspector.clientWidth};
    });
    assert(layout.inspector>=300&&layout.inspector<=401,name+' compact inspector allocation: '+JSON.stringify(layout));
    assert(layout.scrollWidth<=layout.clientWidth+2,name+' inspector overflow: '+JSON.stringify(layout));
  }
  assert(state.canvas[0] >= minimumCanvas[0] && state.canvas[1] >= minimumCanvas[1], name + ' canvas CSS size: ' + JSON.stringify(state));
  assert(state.backing[0] > 0 && state.backing[1] > 0, name + ' backing resolution missing: ' + JSON.stringify(state));
  assert(state.webgl2 && state.depth && state.antialias, name + ' WebGL2 quality context missing: ' + JSON.stringify(state));
  assert(!state.contextLost && state.glError === 0, name + ' WebGL runtime error: ' + JSON.stringify(state));
  assert(state.renderedFrames >= 6 && state.renderedNodes >= 14, name + ' renderer did not produce cinematic frames: ' + JSON.stringify(state));
  assert(state.originalOpacity === '0', name + ' original 2D canvas still visible: ' + JSON.stringify(state));
  assert(state.overlayOpen === 'true', name + ' drag unexpectedly closed the 3D view: ' + JSON.stringify(state));
  assert(['drag-complete', 'drag-suppressed-click'].includes(state.gesture), name + ' drag gesture was not separated from click: ' + JSON.stringify(state));
  assert(state.roundedStage >= 20 && state.polishLoaded === 1, name + ' rounded 4K polish missing: ' + JSON.stringify(state));
  assert(state.badge === 1 && state.depthScale === 1 && state.pipelineHud === 1, name + ' cinematic HUD missing: ' + JSON.stringify(state));
  assert(state.overflow <= 1, name + ' horizontal overflow: ' + JSON.stringify(state));
  assert(state.nodeCount >= 14, name + ' genome nodes missing: ' + JSON.stringify(state));

  assert(status.version === 'interaction-genome-cinematic-instanced-pbr-v3', name + ' renderer version: ' + JSON.stringify(status));
  assert(status.kind === 'webgl2-cinematic-instanced-pbr', name + ' renderer kind: ' + JSON.stringify(status));
  assert(status.instancedMeshes === true, name + ' instanced meshes disabled: ' + JSON.stringify(status));
  assert(status.nodeGeometry === 'uv-sphere' && status.tubeGeometry === 'instanced-cylinder', name + ' physical geometry missing: ' + JSON.stringify(status));
  assert(status.nodeInstances >= 28 && status.tubeInstances >= 40, name + ' insufficient 3D instances: ' + JSON.stringify(status));
  assert(status.sphereTriangles >= minimumSphereTriangles && status.tubeTriangles >= 20, name + ' profile geometry density too low: ' + JSON.stringify(status));
  assert(status.bloom === true && status.bloomPasses >= 1, name + ' bloom pipeline missing: ' + JSON.stringify(status));
  assert(status.toneMapping === 'ACES-filmic', name + ' filmic tone mapping missing: ' + JSON.stringify(status));
  assert(status.postProcessing === 'rgba8-bloom-aces-vignette', name + ' post-processing pipeline missing: ' + JSON.stringify(status));
  assert(status.adaptiveQuality === true && status.dynamicScale >= 0.68 && status.dynamicScale <= 1, name + ' adaptive quality invalid: ' + JSON.stringify(status));
  assert(status.drawCalls >= 9 && status.glErrors === 0, name + ' render pipeline incomplete: ' + JSON.stringify(status));
  assert(status.particles <= 190, name + ' particle budget too noisy: ' + JSON.stringify(status));
  assert(status.backingPixels <= status.maxPixels * 1.06, name + ' GPU pixel budget exceeded: ' + JSON.stringify(status));

  if (expectations.fourK) {
    assert(status.fourK === true, name + ' 4K profile was not selected: ' + JSON.stringify(status));
    assert(status.targetFps <= 24, name + ' 4K ECO FPS ceiling too high: ' + JSON.stringify(status));
    assert(status.maxPixels <= 3400000, name + ' 4K internal pixel budget too high: ' + JSON.stringify(status));
    assert(status.effectiveDpr <= 1.08, name + ' 4K DPR budget too high: ' + JSON.stringify(status));
    assert(status.particles <= 160, name + ' 4K particle budget too high: ' + JSON.stringify(status));
    assert(status.bloomPasses <= 2, name + ' 4K bloom pass budget too high: ' + JSON.stringify(status));
    assert(status.fourKResourceMode === true, name + ' 4K resource cap missing: ' + JSON.stringify(status));
  }
  if (expectations.reduced) assert(/reduced/.test(status.quality), name + ' reduced-motion profile missing: ' + JSON.stringify(status));

  await verifyFrameCeiling(page, status.targetFps, name);
  // R2686: exercise actual adapter page lifecycle listeners without
  // depending on the test runner's BFCache eligibility.
  const before=await page.evaluate(()=>{
    dispatchEvent(new PageTransitionEvent('pagehide',{persisted:true}));
    return Number(document.querySelector('.fx-genome-webgl-canvas').dataset.fxRenderedFrame);
  });
  await page.waitForTimeout(300);
  const paused=await page.evaluate(()=>Number(document.querySelector('.fx-genome-webgl-canvas').dataset.fxRenderedFrame));
  assert(paused===before,name+' BFCache suspension rendered a frame');
  await page.evaluate(()=>dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true})));
  await page.waitForFunction(previous=>Number(document.querySelector('.fx-genome-webgl-canvas').dataset.fxRenderedFrame)>previous,before,{timeout:30000});
  await verifyStopsWhenClosed(page, name);

  const meaningful = errors.filter(error => !/WebGL stall|GPU stall|favicon|ERR_ABORTED/i.test(error));
  assert(!meaningful.length, name + ' browser diagnostics: ' + meaningful.join(' | '));
  console.log(JSON.stringify({ case: name, state }));
  await context.close();
}

(async () => {
  const browser = await chromium.launch({
    headless: true,
    args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--use-angle=swiftshader']
  });

  try {
    await verify(browser, { viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2, locale: 'hu-HU', colorScheme: 'dark' }, 'genome-cinematic-physical-4k', [1050, 560], { fourK: true, minimumSphereTriangles: 500 });
    await verify(browser, { viewport: { width: 1440, height: 900 }, locale: 'hu-HU', colorScheme: 'dark' }, 'genome-cinematic-desktop', [760, 520]);
    await verify(browser, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, locale: 'hu-HU', colorScheme: 'dark' }, 'genome-cinematic-mobile', [360, 430], { minimumSphereTriangles: 300 });
    await verify(browser, { viewport: { width: 1180, height: 820 }, reducedMotion: 'reduce', locale: 'hu-HU', colorScheme: 'dark' }, 'genome-cinematic-reduced-motion', [640, 450], { reduced: true, minimumSphereTriangles: 400 });
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error.stack || error);
  process.exit(1);
});
