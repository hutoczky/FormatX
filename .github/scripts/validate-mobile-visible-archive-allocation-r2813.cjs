'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1.75,reducedMotion:'no-preference'});
 try{
  const page=await context.newPage(),errors=[],movieRequests=[];
  page.on('pageerror',e=>errors.push(String(e)));
  page.on('request',req=>{if(/formatx-genesis-fresh-reference\.mp4/.test(req.url()))movieRequests.push(req.url());});
  const url=process.env.FORMATX_TEST_URL||'http://127.0.0.1:4178/scifi-ui/index.html';
  await page.goto(url,{waitUntil:'domcontentloaded',timeout:45000});
  // R3020 explicitly ships the approved mobile film, but must not fetch
  // the obsolete reference movie or allocate the native archive during it.
  await page.waitForFunction(()=>document.documentElement.dataset.fxReferenceFilmActive==='true'&&!!document.querySelector('.fx-reference-film-handoff video'),null,{timeout:10000});
  const first=await page.evaluate(()=>({src:document.querySelector('.fx-reference-film-handoff video').getAttribute('src'),videos:document.querySelectorAll('.fx-reference-film-handoff video').length,archive:document.documentElement.dataset.fxArchiveSceneAllocationR2813||'',native:document.querySelectorAll('.fx-crystal-organism-r326-canvas').length}));
  assert.equal(first.videos,1);assert.ok(first.src.includes('formatx-genesis-fresh-reference-mobile-r3010.mp4')&&!first.src.includes('fresh-reference.mp4'),JSON.stringify(first));
  assert.notEqual(first.archive,'allocated');assert.equal(first.native,0,JSON.stringify(first));
  await page.locator('.fx-reference-film-skip').click();
  await page.waitForFunction(()=>document.documentElement.dataset.fxReferenceFilmActive==='false'&&!document.querySelector('.fx-reference-film-handoff'),null,{timeout:20000});
  await page.waitForFunction(()=>document.documentElement.dataset.fxArchiveExperience==='ready'&&document.documentElement.dataset.fxArchiveCinema==='home'&&document.documentElement.dataset.fxCoreFirstFrameR1913==='painted',null,{timeout:65000});
  const idle=await page.evaluate(()=>{
    const d=document.documentElement.dataset,a=window.FormatXLivingCore;
    window.__r2813Canvas=a.canvas;window.__r2813Context=a.sharedSceneContextR2727.gl;
    return {scene:d.fxArchiveSceneAllocationR2813,engagement:d.fxArchiveEngagementR2220,drawCalls:Number(d.fxArchiveDrawCalls||0),passes:a.renderState.scenePasses,originalLink:document.querySelectorAll('#hero-download').length};
  });
  assert.equal(await page.evaluate(()=>document.documentElement.dataset.fxReferenceFilmResult),'skip');
  assert.deepEqual(movieRequests,[],'Default mobile requested the obsolete prerecorded movie');
  assert.equal(idle.scene,'deferred-until-visible');assert.equal(idle.engagement,'awaiting-visitor');assert.equal(idle.drawCalls,0);assert.equal(idle.passes,1);assert.equal(idle.originalLink,1);
  // Real touch gesture, not a programmatic scroll or synthetic DOM event.
  const cdp=await context.newCDPSession(page);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:190,y:650}]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:190,y:520}]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:190,y:360}]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await page.waitForFunction(()=>{const d=document.documentElement.dataset;return d.fxArchiveCinema==='active'&&d.fxArchiveSceneAllocationR2813==='allocated'&&Number(d.fxArchiveDrawCalls)>0},null,{timeout:65000});
  const actual=await page.evaluate(()=>{const a=window.FormatXLivingCore,d=document.documentElement.dataset;return {scene:d.fxArchiveSceneAllocationR2813,engagement:d.fxArchiveEngagementR2220,drawCalls:Number(d.fxArchiveDrawCalls),same:a.canvas===window.__r2813Canvas&&a.sharedSceneContextR2727.gl===window.__r2813Context,contextLost:a.sharedSceneContextR2727.gl.isContextLost(),folio:!!document.querySelector('[data-fx-cinema-panel-active="true"]'),originalLink:document.querySelectorAll('#hero-download').length};});
  assert.equal(actual.same,true);assert.equal(actual.contextLost,false);assert.equal(actual.folio,true);assert.equal(actual.originalLink,1);assert.deepEqual(errors,[]);
  assert.deepEqual(movieRequests,[]);
  console.log('R2818_NATIVE_FIRST_MOBILE_PASS',JSON.stringify({idle,actual,errors,movieRequests}));
 }finally{await context.close();await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
