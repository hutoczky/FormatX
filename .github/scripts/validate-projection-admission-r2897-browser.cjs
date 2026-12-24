'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const origin=process.env.FORMATX_TEST_URL||'http://127.0.0.1:4178/scifi-ui/index.html';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined,headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
 for(const spec of [{name:'unified-desktop',viewport:{width:1440,height:960},expected:false},{name:'mobile',viewport:{width:390,height:844},isMobile:true,hasTouch:true,expected:false},{name:'reduced-desktop',viewport:{width:1440,height:960},reducedMotion:'reduce',expected:false},{name:'legacy-desktop',viewport:{width:1440,height:960},legacy:true,expected:true}]){
  const page=await browser.newPage({viewport:spec.viewport,isMobile:spec.isMobile||false,hasTouch:spec.hasTouch||false,reducedMotion:spec.reducedMotion||'no-preference',locale:'hu-HU'});
  const requests=[];page.on('request',r=>{if(r.url().includes('mag-projection-preview.js'))requests.push(r.url())});
  try{
   const url=new URL(origin);url.searchParams.set('intro','0');if(spec.legacy)url.searchParams.set('fxUnifiedMag','0');
   await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:45000});
   const expected=spec.expected?'eligible-postpaint':'not-needed';
   await page.waitForFunction(expected=>document.documentElement.dataset.fxDeferredCssR487==='ready-fcp'&&document.documentElement.dataset.fxProjectionPreviewAdmissionR2897===expected,expected,{timeout:15000,polling:100});
   await page.waitForTimeout(500);
   const state=await page.evaluate(()=>({marker:document.documentElement.dataset.fxProjectionPreviewAdmissionR2897,scripts:document.querySelectorAll('script[src*="mag-projection-preview.js"]').length,blank:document.querySelectorAll('script[data-fx-postpaint-src*="mag-projection-preview.js"]').length,fcp:performance.getEntriesByName('first-contentful-paint').map(e=>e.startTime),resource:performance.getEntriesByType('resource').filter(e=>e.name.includes('mag-projection-preview.js')).map(e=>e.startTime)}));
   assert.equal(state.marker,expected);assert.equal(state.scripts,spec.expected?1:0);assert.equal(state.blank,0);assert.equal(requests.length,spec.expected?1:0);
   if(spec.expected&&state.fcp.length&&state.resource.length)assert.ok(state.resource[0]>=state.fcp[0],JSON.stringify(state));
   console.log('R2897_ACTUAL_PROJECTION_ADMISSION_PASS',JSON.stringify({name:spec.name,requests:requests.length,...state}));
  }finally{await page.close();}
 }
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
