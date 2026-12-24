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
   const request=window.requestAnimationFrame.bind(window),cancel=window.cancelAnimationFrame.bind(window),held=new Map();window.__r2830HeldRaf=0;
   window.requestAnimationFrame=cb=>{let id=request(ts=>{if(document.documentElement?.dataset.fxSharedIntroR2747==='leased'){window.__r2830HeldRaf++;held.set(id,setTimeout(()=>{held.delete(id);cb(performance.now());},13000));}else cb(ts);});return id;};
   window.cancelAnimationFrame=id=>{if(held.has(id)){clearTimeout(held.get(id));held.delete(id);}else cancel(id);};
   const observe=()=>{
    const a=window.FormatXLivingCore,d=document.documentElement?.dataset;
    const owner=a?.sharedSceneContextR2727;
    if(d?.fxSharedIntroR2747==='painted'&&owner?.canvas?.parentNode===document.querySelector('.fx-mag-birth-r533'))window.__fxR2812Observed??={canvas:owner.canvas,gl:owner.gl,stage:owner.stage,at:performance.now()};
   };
   setInterval(observe,50);
   window.__r2812TrustedSkip=false;addEventListener('click',e=>{if(e.isTrusted&&e.target?.closest?.('.fx-mag-birth-r533 .fxb-skip')){window.__r2812TrustedSkip=true;window.__r2830SkipAt=performance.now();}},true);
  },forceWorkerFallback);
  const url=new URL(process.env.FORMATX_TEST_URL||'http://127.0.0.1:4178/scifi-ui/index.html');
  url.searchParams.set('intro','1');url.searchParams.set('visualintro','1');url.searchParams.set('sharedintro','1');
  // R2830: the fixture intentionally holds leased RAF callbacks for 13s.
  // Its observer must not use that same clock; otherwise a real painted
  // frame can be observed, but the test's own wait completes after the
  // genuine 10s film has already closed the skip control.
  await page.goto(url.href,{waitUntil:'commit',timeout:45000});
  await page.waitForFunction(()=>window.__fxR2812Observed||['unified-native-admission-expired','unified-native-attach-failed','startup-expired'].includes(document.documentElement?.dataset.fxSharedIntroR2747),null,{timeout:25000,polling:50});
  const proof=await page.evaluate(()=>({
   shared:document.documentElement.dataset.fxSharedIntroR2747,
   observed:!!window.__fxR2812Observed, observedAt:window.__fxR2812Observed?.at, inspectedAt:performance.now(), heldRaf:window.__r2830HeldRaf,
   skipHit:(()=>{const button=document.querySelector('.fx-mag-birth-r533 .fxb-skip');if(!button)return null;const r=button.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;return {x,y,width:r.width,height:r.height,hit:document.elementFromPoint(x,y)?.closest('.fx-mag-birth-r533 .fxb-skip')===button};})(),
   loader:document.querySelector('script[data-fx-current-mag-loader-r422]')?.async,
   renderer:[...document.scripts].find(s=>s.src.includes('formatx-crystal-organism-r326.js'))?.async,
   diagnostics:{readyState:document.readyState,boot:document.documentElement.dataset.fxNativeBootAdmissionR2818,
     core:document.documentElement.dataset.fxCrystalOrganismR326,geometryTask:document.documentElement.dataset.fxMagGeometryTaskR2809,geometryReason:document.documentElement.dataset.fxMagGeometryTaskReasonR2899,priorityScheduler:typeof globalThis.scheduler?.postTask==='function',software:document.documentElement.dataset.fxCoreRendererClassR1541==='software-adaptive',constrained:Number(navigator.hardwareConcurrency||8)<=4||Number(navigator.deviceMemory||8)<=4,hardwareConcurrency:navigator.hardwareConcurrency,deviceMemory:navigator.deviceMemory,owner:document.documentElement.dataset.fxMagBirthThreeLoaderR1608,
     admitted:window.FormatXLivingCore?.introSceneAdmissionReadyR2808,gate:document.documentElement.dataset.fxSharedAdmissionGateR2808,sharedAttach:document.documentElement.dataset.fxSharedAttachMsR2806,sharedAdmission:document.documentElement.dataset.fxSharedAdmissionMsR2806,
     timing:performance.getEntriesByType('resource').filter(r=>/single-language-toggle|crystal-organism-r326|current-mag-loader-r422|mag-genesis-three-r1280|three-r185/.test(r.name)).map(r=>({name:r.name.split('?')[0],start:r.startTime,end:r.responseEnd}))}
  }));
  assert.ok(intercepted,'The unrelated ordered script was not delayed');
  assert.equal(proof.shared,'painted',JSON.stringify(proof));
  assert.equal(proof.observed,true,'Actual same-context film never painted');
  assert.equal(proof.loader,true,'Native cinematic loader remained in ordered queue');
  assert.equal(proof.renderer,true,'Native cinematic renderer remained in ordered queue');
  const constrainedSoftware=proof.diagnostics.software&&proof.diagnostics.constrained&&proof.diagnostics.priorityScheduler;
  if(constrainedSoftware){
    assert.equal(proof.diagnostics.geometryReason,'constrained-software-priority','genuine constrained software admission policy not observed');
    assert.equal(proof.diagnostics.geometryTask,'scheduler-user-blocking','native cooperative mesh task not observed');
  }else{
    assert.equal(proof.diagnostics.geometryReason,undefined,'software-only policy leaked onto a different profile');
    assert.equal(proof.diagnostics.geometryTask,forceWorkerFallback?'message-channel':'worker-r2828','native mesh execution mode not observed');
  }
  const navigations=[];page.on('framenavigated',frame=>{if(frame===page.mainFrame())navigations.push(frame.url());});
  // Check real visible hit geometry, then send a trusted physical pointer.
  // Playwright's locator stability wait also relies on the intentionally
  // delayed animation clock; no synthetic click or forced hit is accepted.
  assert.ok(proof.skipHit?.hit&&proof.skipHit.width>0&&proof.skipHit.height>0,'skip control must actually receive its centre hit: '+JSON.stringify(proof));
  await page.mouse.click(proof.skipHit.x,proof.skipHit.y);
  await page.waitForFunction(()=>{const a=window.FormatXLivingCore,o=window.__fxR2812Observed;return o&&a?.sharedSceneContextR2727?.canvas===o.canvas&&a.sharedSceneContextR2727.gl===o.gl&&o.canvas.parentNode===o.stage&&!o.gl.isContextLost()&&!document.querySelector('.fx-mag-birth-r533')&&document.documentElement.dataset.fxCoreFirstFrameR1913==='painted'},null,{timeout:15000,polling:50});
  const skip=await page.evaluate(()=>({trusted:window.__r2812TrustedSkip,at:window.__r2830SkipAt,observed:window.__fxR2812Observed.at}));
  assert.equal(skip.trusted,true);assert.ok(skip.at>=skip.observed&&skip.at-skip.observed<10000,'trusted click must occur during the real film');assert.deepEqual(navigations,[]);
  assert.deepEqual(errors,[]);
  console.log('FORMATX_R2812_INDEPENDENT_SHARED_ADMISSION_PASS',JSON.stringify({...proof,released,skip}));
 }finally{await context.close();await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
