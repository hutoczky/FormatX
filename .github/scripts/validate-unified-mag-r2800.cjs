'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const origin=process.env.FORMATX_UNIFIED_MAG_URL||'http://127.0.0.1:4178/scifi-ui/index.html';
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||undefined,args:['--no-sandbox','--disable-dev-shm-usage','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1,reducedMotion:'no-preference'});
  const errors=[];page.on('pageerror',e=>errors.push(String(e.message)));
  await page.goto(origin,{waitUntil:'domcontentloaded',timeout:60000});
  await page.waitForFunction(()=>document.documentElement.dataset.fxArchiveExperience==='ready'&&document.documentElement.dataset.fxCoreFirstFrameR1913==='painted',null,{timeout:90000});
  await page.evaluate(()=>window.__unifiedCanvasR2800=window.FormatXLivingCore?.canvas||document.querySelector('.fx-crystal-organism-r326-canvas'));
  async function check(key){
   await page.waitForFunction(k=>{const r=document.documentElement.dataset;return r.fxArchiveCinemaChapter===k&&r.fxRecoveryNative==='ready';},key,{timeout:30000});
   const state=await page.evaluate(()=>{const r=document.documentElement.dataset,c=document.querySelector('.fx-crystal-organism-r326-canvas'),box=c.getBoundingClientRect();return {policy:r.fxUnifiedMagPolicy,active:r.fxUnifiedMag,chapter:r.fxArchiveCinemaChapter,contexts:r.fxCoreContexts,canvas:c===window.__unifiedCanvasR2800,projection:!!document.querySelector('#fx-reference-projected-mag'),film:!!document.querySelector('.fx-reference-film-handoff'),visible:getComputedStyle(c).visibility==='visible'&&Number(getComputedStyle(c).opacity)>.5&&box.width>100&&box.height>100&&box.right>0&&box.bottom>0&&box.left<innerWidth&&box.top<innerHeight};});
   assert.deepEqual(state,{policy:'r2800',active:'active',chapter:key,contexts:'1',canvas:true,projection:false,film:false,visible:true});
   console.log('R2800_UNIFIED_NATIVE_PASS',JSON.stringify(state));
  }
  await check('home');
  const scenes=await page.evaluate(()=>window.FormatXArchiveExperience.scenes);assert.equal(scenes.length,8);
  await page.mouse.wheel(0,80);
  await page.waitForFunction(()=>document.documentElement.dataset.fxArchiveCinema==='active',null,{timeout:45000});
  for(const s of [...scenes,...scenes.slice(0,-1).reverse()]){
   const sel=/^[#.]/.test(s.id)?s.id:'#'+s.id;
   await page.locator(sel).first().evaluate(n=>n.scrollIntoView({block:'center',behavior:'instant'}));
   await page.evaluate(sel=>{const n=document.querySelector(sel),r=n?.getBoundingClientRect();if(r&&(r.top>innerHeight*.92||r.bottom<0))window.scrollTo({top:scrollY+r.top-innerHeight*.32,behavior:'instant'});},sel);
   await check(s.key);
  }
  await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));await check('home');assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1;});
