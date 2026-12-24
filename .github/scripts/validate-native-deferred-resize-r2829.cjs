'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const url=new URL(process.env.FORMATX_TEST_URL||'http://127.0.0.1:4178/scifi-ui/index.html');
url.searchParams.set('intro','1');url.searchParams.set('visualintro','1');url.searchParams.set('sharedintro','1');
try{
 for(const early of [false,true]){
  const context=await browser.newContext({viewport:{width:1440,height:900},deviceScaleFactor:1.5,reducedMotion:'no-preference'});
  let releaseModule=()=>{},moduleObserved=false,moduleReleased=false;
  // R2835: hold the actual dependency until the concealed native state is
  // observed. A fixed 4s delay can expire before a slow runner builds the core.
  // Keep the original application deadline and true physical skip assertions.
  if(early){
   const gate=new Promise(resolve=>releaseModule=()=>{moduleReleased=true;resolve();});
   await context.route(/three-r185\.module\.js(?:\?|$)/,async route=>{moduleObserved=true;await gate;await route.continue().catch(()=>{});});
  }
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(String(e)));
  try{
  await page.addInitScript(()=>{window.__r2829Skip=false;addEventListener('click',e=>{if(e.isTrusted&&e.target?.closest?.('.fx-mag-birth-r533 .fxb-skip'))window.__r2829Skip=true;},true);});
  await page.goto(url.href,{waitUntil:'commit',timeout:45000});
  if(early){
   try{await page.waitForFunction(()=>window.FormatXLivingCore&&document.documentElement?.dataset.fxNativeResizeR2829==='concealed-deferred'&&document.documentElement.dataset.fxSharedIntroR2747!=='painted',null,{timeout:15000,polling:50});}
   catch(error){console.error('R2835_EARLY_SKIP_DIAGNOSTIC',JSON.stringify({moduleObserved,moduleReleased,state:await page.evaluate(()=>({intro:document.documentElement.dataset.fxMagBirthLiveR533,shared:document.documentElement.dataset.fxSharedIntroR2747,native:document.documentElement.dataset.fxNativeResizeR2829,paint:document.documentElement.dataset.fxCoreFirstFrameR1913,contexts:document.documentElement.dataset.fxCoreContexts,ready:!!window.FormatXLivingCore,overlay:!!document.querySelector('.fx-mag-birth-r533')}))}));throw error;}
   assert.equal(moduleObserved,true,'must exercise the actual held Three dependency');
   assert.equal(moduleReleased,false,'dependency released before early native skip');
  }else{
   await page.waitForFunction(()=>document.documentElement?.dataset.fxSharedIntroR2747==='painted',null,{timeout:20000,polling:50});
   const painted=await page.evaluate(()=>{const a=window.FormatXLivingCore;const gl=a.sharedSceneContextR2727.gl;return {state:document.documentElement.dataset.fxNativeResizeR2829,stage:a.canvas.parentNode===document.querySelector('.fx-mag-birth-r533'),dimensions:[gl.drawingBufferWidth,gl.drawingBufferHeight],loss:gl.isContextLost()}});
   assert.equal(painted.state,'presentation-sized');assert.ok(painted.stage&&!painted.loss&&painted.dimensions.every(n=>n>2),JSON.stringify(painted));
  }
  // R2832: actual visible center hit and trusted physical click, independent
  // of Playwright's compositor-dependent locator stability wait.
  const hit=await page.evaluate(()=>{const b=document.querySelector('.fx-mag-birth-r533 .fxb-skip');if(!b)return null;const r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,c=getComputedStyle(b);return {x,y,w:r.width,h:r.height,ok:!b.disabled&&c.visibility==='visible'&&Number(c.opacity)>.1&&document.elementFromPoint(x,y)?.closest('.fx-mag-birth-r533 .fxb-skip')===b};});
  assert.ok(hit?.ok&&hit.w>=44&&hit.h>=44,JSON.stringify(hit));const nav=[];page.on('framenavigated',frame=>{if(frame===page.mainFrame())nav.push(frame.url());});await page.mouse.click(hit.x,hit.y);
  if(early){assert.equal(await page.evaluate(()=>window.__r2829Skip),true,'must receive trusted skip while module is still held');releaseModule();}
  await page.waitForFunction(()=>{const a=window.FormatXLivingCore;return a&&a.canvas.parentNode===a.stage&&!a.sharedSceneContextR2727.gl.isContextLost()&&document.documentElement.dataset.fxCoreFirstFrameR1913==='painted'&&!document.querySelector('.fx-mag-birth-r533');},null,{timeout:25000,polling:50});
  const result=await page.evaluate(()=>{const a=window.FormatXLivingCore;const gl=a.sharedSceneContextR2727.gl;return {trusted:window.__r2829Skip,canvas:[a.canvas.width,a.canvas.height],buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight],stage:a.stage.isConnected,loss:gl.isContextLost(),first:document.documentElement.dataset.fxCoreFirstFrameR1913,contexts:document.documentElement.dataset.fxCoreContexts}});
  assert.ok(result.trusted&&result.stage&&!result.loss&&result.canvas.every(n=>n>2),JSON.stringify(result));assert.deepEqual(result.canvas,result.buffer);assert.equal(result.contexts,'1');assert.equal(result.first,'painted');assert.deepEqual(nav,[]);assert.deepEqual(errors,[]);console.log('R2829 NATIVE RESIZE '+(early?'EARLY SKIP':'PAINT AND SKIP')+' PASS',JSON.stringify({...result,hit,moduleObserved,moduleReleased}));
  }finally{releaseModule();await context.close();}
 }
}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
