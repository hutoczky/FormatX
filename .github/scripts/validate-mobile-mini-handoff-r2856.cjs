'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');const {chromium}=require('playwright');
const source=fs.readFileSync('docs/scifi-ui/index.html','utf8'),asset='formatx-mobile-first-paint-r358.css';
const version='20261127-r2294-mobile-title-first-paint-r2313-category-r2353-readable-first-frame-5df44294f4de-r3020-981efdaa35f6';
assert.equal((source.match(new RegExp(asset.replace('.','\\.')+'\\?v='+version,'g'))||[]).length,2);
(async()=>{
 const css=fs.readFileSync('docs/scifi-ui/styles/'+asset);
 const adapter=(await import('../../billing-worker/src/production-content-entry.js')).default;
 const env={ASSETS:{fetch:async r=>new URL(r.url||r).pathname.endsWith('.css')?new Response(css,{headers:{'content-type':'text/css'}}):new Response(source,{headers:{'content-type':'text/html'}})}};
 const edge=await adapter.fetch(new Request('https://formatxsuite.com/'),env,{});assert.equal(edge.status,200);assert.equal(((await edge.text()).match(new RegExp(asset.replace('.','\\.')+'\\?v='+version,'g'))||[]).length,2);
 const delivered=await adapter.fetch(new Request('https://formatxsuite.com/scifi-ui/styles/'+asset+'?v='+version),env,{});assert.equal(delivered.status,200);
 // Production's established upstream-platform concealment changes exactly
 // one comment in this historical stylesheet; prove every other byte,
 // including the complete appended geometry rule, is unchanged.
 const raw=css.toString('utf8'),comment="archive's GitHub release link";
 assert.equal(raw.split(comment).length,2);
 const expected=Buffer.from(raw.replace(comment,"archive's hivatalos kiadás link"));
 assert.deepEqual(Buffer.from(await delivered.arrayBuffer()),expected);
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
 for(const [width,height] of [[360,800],[390,844]]){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,isMobile:true,hasTouch:true,reducedMotion:'no-preference',locale:'hu-HU'});const errors=[];page.on('pageerror',e=>errors.push(String(e.message)));
  let release,held=false;const gate=new Promise(r=>release=r);
  try{
   await page.route(/formatx-mini-mag-assistant-r459\.css(?:\?|$)/,async route=>{held=true;await gate;await route.continue().catch(()=>{});});
   await page.goto(process.env.FORMATX_TEST_URL||'http://127.0.0.1:4178/scifi-ui/index.html',{waitUntil:'domcontentloaded',timeout:45000});
   await page.waitForFunction(()=>document.querySelector('.fx-mini-mag-assistant-r459')&&document.documentElement.dataset.fxMiniMagAssistantR459==='ready',null,{timeout:90000});assert.equal(held,true);
   const measure=()=>page.evaluate(()=>{const h=document.querySelector('.fx-mini-mag-assistant-r459'),l=h.querySelector('.fx-mini-mag-launcher-r459'),p=h.querySelector('.fx-mini-mag-panel-r459');const box=e=>{let b=e.getBoundingClientRect(),c=getComputedStyle(e);return{x:b.x,y:b.y,w:b.width,h:b.height,position:c.position,display:c.display,visibility:c.visibility,opacity:c.opacity,contain:c.contain}};const f=document.querySelector('footer.site-footer');return{host:box(h),launcher:box(l),panel:box(p),tail:document.body.scrollHeight-f.getBoundingClientRect().bottom-scrollY,body:document.body.scrollHeight,foot:f.getBoundingClientRect().bottom+scrollY,hidden:h.dataset.contextHidden,open:h.dataset.open,ready:document.documentElement.dataset.fxMiniMagAssistantR459,style:!!document.querySelector('link[data-fx-mini-mag-assistant-r459]')?.sheet}});
   const before=await measure();assert.equal(before.style,false);assert.equal(before.host.position,'fixed');assert.equal(before.host.contain,'layout style');assert.ok(Math.abs(before.tail)<=2,JSON.stringify(before));assert.equal(before.panel.visibility,'hidden');assert.equal(before.panel.opacity,'0');
   if(width===360)assert.equal(before.host.display,'none');else{assert.equal(before.launcher.w,58);assert.equal(before.launcher.h,58);}
   release();await page.waitForFunction(()=>!!document.querySelector('link[data-fx-mini-mag-assistant-r459]')?.sheet,null,{timeout:15000});
   await page.waitForTimeout(500);
   const after=await measure();assert.equal(after.host.position,'fixed');assert.equal(after.host.contain,'layout style');assert.equal(after.panel.visibility,'hidden');
   assert.ok(Math.abs(after.tail)<=2,JSON.stringify(after));assert.deepEqual([after.host.x,after.host.y,after.host.w,after.host.h],[before.host.x,before.host.y,before.host.w,before.host.h]);
   // Correct collision state, measured from the real fixed launcher rather than an unstyled footer element.
   if(width>360){const collisions=await page.evaluate(()=>{let h=document.querySelector('.fx-mini-mag-assistant-r459'),r=h.querySelector('.fx-mini-mag-launcher-r459').getBoundingClientRect();const sel='a[href],button,input,select,textarea,[role=button],h1,h2,h3,h4,p,li,label,small,th,td,output';for(const [x,y] of [[.16,.16],[.84,.16],[.5,.5],[.16,.84],[.84,.84]])for(let el of document.elementsFromPoint(r.left+r.width*x,r.top+r.height*y)){if(h.contains(el))continue;let n=el.matches(sel)?el:el.closest(sel);if(!n||h.contains(n))continue;let c=getComputedStyle(n),b=n.getBoundingClientRect();if(c.display!=='none'&&c.visibility!=='hidden'&&Number(c.opacity||1)>.02&&b.width>0&&b.height>0)return true;}return false;});if(collisions)assert.equal(after.hidden,'true',JSON.stringify(after));}
   // Original real panel remains accessible even when the persistent launcher is hidden.
   await page.evaluate(()=>window.FormatXMiniMagR459.open());await page.waitForFunction(()=>document.querySelector('.fx-mini-mag-assistant-r459')?.dataset.open==='true');
   await page.waitForTimeout(250);const opened=await measure();assert.equal(opened.panel.visibility,'visible');assert.ok(opened.panel.w>100&&opened.panel.h>100);const close=await page.evaluate(()=>{const n=document.querySelector('.fx-mini-mag-close-r459'),b=n.getBoundingClientRect(),x=b.x+b.width/2,y=b.y+b.height/2;return{x,y,hit:n===document.elementFromPoint(x,y)||n.contains(document.elementFromPoint(x,y))}});assert.ok(close.hit);await page.mouse.click(close.x,close.y);await page.waitForFunction(()=>document.querySelector('.fx-mini-mag-assistant-r459')?.dataset.open==='false');assert.deepEqual(errors,[]);
   console.log('R2856_MOBILE_MINI_HANDOFF_PASS',JSON.stringify({width,before,after,opened}));
  }finally{release();await page.close();}
 }
 // The real guide link must be a complete 44px touch target even while
 // the later reference-system stylesheet is still in flight. No hidden or
 // synthetic targets, no smaller cold first-paint substitute.
 for(const [width,height] of [[320,568],[390,844],[844,390]]){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,isMobile:true,hasTouch:true,locale:'hu-HU'});
  let release,held=false;const gate=new Promise(r=>release=r);
  try{
   await page.route(/formatx-reference-system-v1\.css(?:\?|$)/,async route=>{held=true;await gate;await route.continue().catch(()=>{});});
   await page.goto(process.env.FORMATX_TEST_URL||'http://127.0.0.1:4178/scifi-ui/index.html',{waitUntil:'commit',timeout:45000});
   await page.locator('a.fx-reference-heading').waitFor({state:'attached',timeout:15000});
   await page.waitForFunction(()=>!!document.querySelector('link[data-fx-mobile-first-paint-r358]')?.sheet,null,{timeout:15000});
   assert.equal(held,true);
   const measure=()=>page.evaluate(()=>{const a=document.querySelector('a.fx-reference-heading'),r=a.getBoundingClientRect(),s=getComputedStyle(a);return{w:r.width,h:r.height,display:s.display,visibility:s.visibility,minimum:s.minHeight,laterReady:!!document.querySelector('link[rel=stylesheet][href*="formatx-reference-system-v1.css"]')?.sheet,overflow:document.documentElement.scrollWidth-innerWidth,href:a.getAttribute('href')};});
   const before=await measure();assert.equal(before.laterReady,false);assert.ok(before.h>=44&&before.w>=44&&before.overflow<=2&&before.display!=='none'&&before.visibility==='visible'&&before.href.endsWith('#experience'),JSON.stringify(before));
   release();await page.waitForLoadState('domcontentloaded');await page.waitForFunction(()=>!!document.querySelector('link[rel=stylesheet][href*="formatx-reference-system-v1.css"]')?.sheet,null,{timeout:15000});
   const after=await measure();assert.ok(after.h>=44&&after.w>=44&&after.overflow<=2&&after.href===before.href,JSON.stringify(after));
   console.log('R2882_COLD_GUIDE_TARGET_PASS',JSON.stringify({width,before,after}));
  }finally{release();await page.close();}
 }

 // Real natural film transfers to the compact portrait without hiding the
 // primary product action below the first screen on wider short phones.
 for(const [width,height] of [[320,568],[360,640],[390,640],[390,700],[412,720],[430,740],[390,844]]){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,isMobile:true,hasTouch:true,locale:'hu-HU'}),errors=[];
  page.on('pageerror',e=>errors.push(String(e.message)));
  try{
   await page.goto(process.env.FORMATX_TEST_URL||'http://127.0.0.1:4178/scifi-ui/index.html',{waitUntil:'domcontentloaded',timeout:45000});
   await page.waitForFunction(()=>document.documentElement.dataset.fxReferenceFilmResult==='natural'&&document.documentElement.dataset.fxCrystalOrganismR326==='ready',null,{timeout:60000});
   const result=await page.evaluate(()=>{const root=document.documentElement,cta=document.querySelector('#hero .hero-actions [data-fx-live-os-cta]'),sound=document.querySelector('#fx-reference-header-sound');
    const box=e=>{const r=e.getBoundingClientRect(),at=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return {x:r.x,y:r.y,w:r.width,h:r.height,bottom:r.bottom,hit:e===at||e.contains(at)}};
    return{film:root.dataset.fxReferenceFilmResult,duration:Number(root.dataset.fxReferenceFilmTime),action:box(cta),sound:box(sound),overflow:root.scrollWidth-innerWidth,viewport:innerHeight};
   });
   assert.equal(result.film,'natural');assert.ok(result.duration>=9.9);assert.ok(result.action.h>=44&&result.action.bottom<=result.viewport-8&&result.action.hit&&result.sound.hit&&result.overflow<=2,JSON.stringify({width,height,result}));assert.deepEqual(errors,[]);
   console.log('R3049_NATURAL_SHORT_FIRST_ACTION_PASS',JSON.stringify({width,height,result}));
  }finally{await page.close();}
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
