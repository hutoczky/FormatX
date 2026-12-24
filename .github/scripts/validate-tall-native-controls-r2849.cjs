'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require('playwright');
const style='formatx-reference-system-v1.css';
const version='r2779-reference-geometry-r2779-live-ray-guide-touch-r2782-r2800-unified-native-r2833-r2849-tall-native-controls';
const html=fs.readFileSync('docs/scifi-ui/index.html','utf8');
assert.equal((html.match(new RegExp(style.replace('.','\\.')+'\\?v='+version,'g'))||[]).length,2);
(async()=>{
 const css=fs.readFileSync('docs/scifi-ui/styles/'+style);
 const adapter=(await import('../../billing-worker/src/production-content-entry.js')).default;
 const env={ASSETS:{fetch:async r=>new URL(r.url||r).pathname.endsWith('.css')?new Response(css,{headers:{'content-type':'text/css'}}):new Response(html,{headers:{'content-type':'text/html'}})}};
 const edge=await adapter.fetch(new Request('https://formatxsuite.com/'),env,{});
 assert.equal(edge.status,200);assert.equal(((await edge.text()).match(new RegExp(style.replace('.','\\.')+'\\?v='+version,'g'))||[]).length,2);
 const edgeCSS=await adapter.fetch(new Request('https://formatxsuite.com/scifi-ui/styles/'+style+'?v='+version),env,{});
 assert.equal(edgeCSS.status,200);assert.deepEqual(Buffer.from(await edgeCSS.arrayBuffer()),css);
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
 for(const [width,height] of [[1920,1080],[2560,1440],[3840,2160]]){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:'no-preference',locale:'hu-HU'});const errors=[];page.on('pageerror',e=>errors.push(String(e.message)));
  try{
   await page.goto(process.env.FORMATX_TEST_URL||'http://127.0.0.1:4178/scifi-ui/index.html',{waitUntil:'domcontentloaded',timeout:45000});
   await page.waitForFunction(()=>document.documentElement.dataset.fxCoreFirstFrameR1913==='painted'&&document.documentElement.dataset.fxRecoveryNative==='ready',null,{timeout:90000});await page.waitForTimeout(500);
   const p=await page.evaluate(()=>{
    const hero=document.querySelector('#hero'),card=hero.querySelector('.fx-reference-proof'),grid=card.offsetParent,heading=hero.querySelector('a.fx-reference-heading');
    const box=e=>{const b=e.getBoundingClientRect();return {x:b.x,y:b.y,w:b.width,h:b.height,bottom:b.bottom,right:b.right}};
    const controls=[heading,...card.querySelectorAll('a[href]')].map(e=>{const b=e.getBoundingClientRect(),hits=[];for(const x of [.2,.5,.8])for(const y of [.2,.5,.8]){const n=document.elementFromPoint(b.x+b.width*x,b.y+b.height*y);hits.push(e===n||e.contains(n))}return {...box(e),href:e.getAttribute('href'),hits}});
    return {hero:box(hero),grid:box(grid),card:box(card),heading:box(heading),controls,contexts:document.documentElement.dataset.fxCoreContexts,canvas:!!document.querySelector('.fx-crystal-organism-r326-canvas')};
   });
   assert.equal(p.contexts,'1');assert.equal(p.canvas,true);assert.equal(p.controls.length,3);assert.deepEqual(p.controls.map(c=>c.href),['#experience','/genesis/index.html','#experience']);
   assert.ok(p.controls.every(c=>c.hits.every(Boolean)),JSON.stringify(p));assert.ok(p.card.bottom<=p.hero.bottom&&p.heading.bottom<=p.hero.bottom,JSON.stringify(p));
   if(height>=1100){assert.ok(Math.abs(p.grid.bottom-p.card.bottom-24)<1,JSON.stringify(p));assert.ok(Math.abs(p.heading.bottom-p.grid.bottom-31)<1,JSON.stringify(p));}
   // Real hit targets, including the actual navigation controls; do not activate external navigation.
   for(const link of await page.locator('#hero .fx-reference-proof a[href],#hero a.fx-reference-heading').all())await link.click({trial:true,timeout:5000});
   assert.deepEqual(errors,[]);console.log('R2849_TALL_NATIVE_CONTROLS_PASS',JSON.stringify({width,height,...p}));
  }finally{await page.close();}
 }
 // Verify the same links in the actual static reduced-motion fallback.
 for(const [width,height] of [[2560,1440],[3840,2160]]){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:'reduce',locale:'hu-HU'});
  try{
   await page.goto(process.env.FORMATX_TEST_URL||'http://127.0.0.1:4178/scifi-ui/index.html',{waitUntil:'domcontentloaded',timeout:45000});
   await page.waitForFunction(()=>document.documentElement?.dataset.fxReferenceProductionR244&&document.querySelector('#hero .fx-reference-proof a[href]'),null,{timeout:30000});await page.waitForTimeout(1000);
   const p=await page.evaluate(()=>{const h=document.querySelector('#hero'),b=h.getBoundingClientRect();return {reduced:matchMedia('(prefers-reduced-motion:reduce)').matches,canvas:!!document.querySelector('.fx-crystal-organism-r326-canvas'),links:[...h.querySelectorAll('.fx-reference-proof a[href],a.fx-reference-heading')].map(e=>{let r=e.getBoundingClientRect(),t=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return{href:e.getAttribute('href'),inside:r.top>=b.top&&r.bottom<=b.bottom,hit:e===t||e.contains(t)}})}});
   assert.equal(p.reduced,true);assert.equal(p.canvas,false);assert.equal(p.links.length,3);assert.ok(p.links.every(l=>l.inside&&l.hit),JSON.stringify(p));
   console.log('R2849_REDUCED_MOTION_CONTROLS_PASS',JSON.stringify({width,height,...p}));
  }finally{await page.close();}
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
