'use strict';
// Exercise the real native film while an unrelated ordered UI asset is delayed.
// Do not intercept or replace any renderer/geometry/film source.
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined,headless:true,
   args:['--no-sandbox','--disable-dev-shm-usage','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const context=await browser.newContext({viewport:{width:1440,height:900},deviceScaleFactor:1.5,reducedMotion:'no-preference'});
 try{
  let intercepted=false,released=false;
  await context.route(/single-language-toggle\.js(?:\?|$)/,async route=>{
   intercepted=true; await wait(6750); released=true; await route.continue().catch(()=>{});
  });
  const page=await context.newPage(),errors=[];
  page.on('pageerror',error=>errors.push(String(error)));
  const forceWorkerFallback=process.env.FORMATX_FORCE_GEOMETRY_WORKER_FALLBACK==='1';
  await page.addInitScript(fallback=>{
   if(fallback){const NativeWorker=window.Worker;window.Worker=function(url,...args){if(String(url).includes('formatx-native-geometry-worker-r2828'))throw Error('controlled worker unavailability');return new NativeWorker(url,...args);};}
   const request=window.requestAnimationFrame.bind(window),cancel=window.cancelAnimationFrame.bind(window),held=new Map();
   window.requestAnimationFrame=cb=>{let id=request(ts=>{if(document.documentElement?.dataset.fxSharedIntroR2747==='leased'){held.set(id,setTimeout(()=>{held.delete(id);cb(performance.now());},13000));}else cb(ts);});return id;};
   window.cancelAnimationFrame=id=>{if(held.has(id)){clearTimeout(held.get(id));held.delete(id);}else cancel(id);};
   const observe=()=>{
    const a=window.FormatXLivingCore,d=document.documentElement.dataset;
    const owner=a?.sharedSceneContextR2727;
    if(d.fxSharedIntroR2747==='painted'&&owner?.canvas?.parentNode===document.querySelector('.fx-mag-birth-r533'))window.__fxR2812Observed??={canvas:owner.canvas,gl:owner.gl,stage:owner.stage};
   };
   setInterval(observe,50);
  },forceWorkerFallback);
  const url=new URL(process.env.FORMATX_TEST_URL||'http://127.0.0.1:4178/scifi-ui/index.html');
  url.searchParams.set('intro','1');url.searchParams.set('visualintro','1');url.searchParams.set('sharedintro','1');
  await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:45000});
  await page.waitForFunction(()=>window.__fxR2812Observed||['unified-native-admission-expired','unified-native-attach-failed','startup-expired'].includes(document.documentElement.dataset.fxSharedIntroR2747),null,{timeout:25000});
  const proof=await page.evaluate(()=>({
   shared:document.documentElement.dataset.fxSharedIntroR2747,
   observed:!!window.__fxR2812Observed,
   loader:document.querySelector('script[data-fx-current-mag-loader-r422]')?.async,
   renderer:[...document.scripts].find(s=>s.src.includes('formatx-crystal-organism-r326.js'))?.async,
   diagnostics:{readyState:document.readyState,boot:document.documentElement.dataset.fxNativeBootAdmissionR2818,
     core:document.documentElement.dataset.fxCrystalOrganismR326,geometryTask:document.documentElement.dataset.fxMagGeometryTaskR2809,owner:document.documentElement.dataset.fxMagBirthThreeLoaderR1608,
     admitted:window.FormatXLivingCore?.introSceneAdmissionReadyR2808,gate:document.documentElement.dataset.fxSharedAdmissionGateR2808,
     timing:performance.getEntriesByType('resource').filter(r=>/single-language-toggle|crystal-organism-r326|current-mag-loader-r422|mag-genesis-three-r1280|three-r185/.test(r.name)).map(r=>({name:r.name.split('?')[0],start:r.startTime,end:r.responseEnd}))}
  }));
  assert.ok(intercepted,'The unrelated ordered script was not delayed');
  assert.equal(proof.shared,'painted',JSON.stringify(proof));
  assert.equal(proof.observed,true,'Actual same-context film never painted');
  assert.equal(proof.loader,true,'Native cinematic loader remained in ordered queue');
  assert.equal(proof.renderer,true,'Native cinematic renderer remained in ordered queue');
  assert.equal(proof.diagnostics.geometryTask,forceWorkerFallback?'message-channel':'worker-r2828','native mesh execution mode not observed');
  const navigations=[];page.on('framenavigated',frame=>{if(frame===page.mainFrame())navigations.push(frame.url());});
  await page.evaluate(()=>{window.__r2812TrustedSkip=false;addEventListener('click',e=>{if(e.isTrusted&&e.target?.closest?.('.fx-mag-birth-r533 .fxb-skip'))window.__r2812TrustedSkip=true;},true);});
  await page.locator('.fx-mag-birth-r533 .fxb-skip').click({timeout:3000,noWaitAfter:true});
  await page.waitForFunction(()=>{const a=window.FormatXLivingCore,o=window.__fxR2812Observed;return o&&a?.sharedSceneContextR2727?.canvas===o.canvas&&a.sharedSceneContextR2727.gl===o.gl&&o.canvas.parentNode===o.stage&&!o.gl.isContextLost()&&!document.querySelector('.fx-mag-birth-r533')&&document.documentElement.dataset.fxCoreFirstFrameR1913==='painted'},null,{timeout:15000});
  assert.equal(await page.evaluate(()=>window.__r2812TrustedSkip),true);assert.deepEqual(navigations,[]);
  assert.deepEqual(errors,[]);
  console.log('FORMATX_R2812_INDEPENDENT_SHARED_ADMISSION_PASS',JSON.stringify({...proof,released}));
 }finally{await context.close();await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
