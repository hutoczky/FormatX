'use strict';
// Real first-paint proof: a slow existing desktop image must not suppress the
// semantic title. The sync decode hint is applied only to the same image;
// mobile (no matching source) must not even request that desktop image.
const {chromium}=require('playwright');const assert=require('node:assert/strict');const fs=require('node:fs');
const source=fs.readFileSync('docs/scifi-ui/index.html','utf8');
const expected='<img alt="" width="2048" height="1152" fetchpriority="high" decoding="sync">';
assert.ok(source.includes(expected));
const base=process.env.FORMATX_TEST_URL||'http://127.0.0.1:4178/scifi-ui/index.html';
(async()=>{
 const adapter=(await import('../../billing-worker/src/production-content-entry.js')).default;
 const env={ASSETS:{fetch:async()=>new Response(source,{headers:{'Content-Type':'text/html; charset=utf-8'}})}};
 const response=await adapter.fetch(new Request('https://formatxsuite.com/'),env,{});
 assert.equal(response.status,200);assert.ok((await response.text()).includes(expected),'the Worker must retain the exact image decode contract');
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 try{
 for(const width of [1280,1920,390]){
  const mobile=width===390;const page=await browser.newPage({viewport:{width,height:mobile?844:width===1280?720:1080},deviceScaleFactor:1,reducedMotion:'no-preference',isMobile:mobile,hasTouch:mobile,locale:'hu-HU'});
  let release,requested=0;const gate=new Promise(r=>release=r);
  try{
   await page.route(/formatx-mag-reference-desktop-masked[^/]*\.(?:webp|jpg)(?:\?|$)/,async route=>{requested++;await gate;await route.continue().catch(()=>{});});
   const url=new URL(base);url.searchParams.set('intro','0');await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:45000});
   await page.waitForFunction(()=>performance.getEntriesByName('first-contentful-paint').length>0&&document.querySelector('.hero-title-main'),null,{timeout:10000,polling:50});
   const before=await page.evaluate(()=>{const t=document.querySelector('.hero-title-main'),r=t.getBoundingClientRect(),s=getComputedStyle(t),i=document.querySelector('picture.fx-reference-mag-art img');return{title:t.textContent,visible:r.width>0&&r.height>0&&s.visibility==='visible'&&getComputedStyle(t.closest('.hero-copy')).opacity!=='0',fcp:performance.getEntriesByName('first-contentful-paint')[0].startTime,src:i.currentSrc,decode:i.decoding,naturalWidth:i.naturalWidth};});
   assert.ok(before.visible&&before.title.includes('FORMATX'));assert.equal(before.decode,'sync');
   if(mobile){assert.equal(requested,0);assert.equal(before.src,'');}
   else{assert.ok(requested>0);assert.equal(before.naturalWidth,0);}
   release();
   if(!mobile)await page.waitForFunction(()=>{const i=document.querySelector('picture.fx-reference-mag-art img');return i.complete&&i.naturalWidth>0;},null,{timeout:10000,polling:50});
   const after=await page.evaluate(()=>{const i=document.querySelector('picture.fx-reference-mag-art img');return{src:i.currentSrc,complete:i.complete,naturalWidth:i.naturalWidth};});
   if(mobile){assert.equal(requested,0);assert.equal(after.src,'');}
   else{assert.equal(after.naturalWidth,width===1280?1536:2048);assert.ok(after.complete&&after.src.includes('formatx-mag-reference-desktop-masked-'));}
   console.log('R2847_FIRST_IMAGE_PASS',JSON.stringify({width,requested,before,after}));
  }finally{release();await page.close();}
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
