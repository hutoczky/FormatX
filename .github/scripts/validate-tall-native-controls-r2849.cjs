'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require('playwright');
const style='formatx-reference-system-v1.css';
const version='r2850-769ab0154556';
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
   // Real trusted physical clicks, not compositor-dependent locator stability.
   // Observe each exact destination, cancel its action only for this initial
   // isolated hit proof. The actual tall guide/Live OS navigation is exercised below.
   for(const selector of ['#hero a.fx-reference-heading','#hero .fx-reference-proof a.button','#hero a.fx-reference-liveos']){
    const hit=await page.evaluate(selector=>{const n=document.querySelector(selector);const r=n.getBoundingClientRect(),x=r.x+(selector.includes('heading')?Math.min(110,r.width/2):r.width/2),y=r.y+r.height/2;window.__r2855Hit=null;addEventListener('click',e=>{window.__r2855Hit={trusted:e.isTrusted,correct:e.target?.closest?.(selector)===n,href:n.getAttribute('href')};e.preventDefault();e.stopImmediatePropagation()},{capture:true,once:true});return{x,y,hit:n===document.elementFromPoint(x,y)||n.contains(document.elementFromPoint(x,y)),href:n.getAttribute('href')}},selector);
    assert.ok(hit.hit,JSON.stringify(hit));await page.mouse.click(hit.x,hit.y);
    const received=await page.evaluate(()=>window.__r2855Hit);assert.deepEqual(received,{trusted:true,correct:true,href:hit.href});
   }
   assert.deepEqual(errors,[]);console.log('R2849_TALL_NATIVE_CONTROLS_PASS',JSON.stringify({width,height,...p}));
   // R2852: exercise the corrected links, not just pointer hit tests.
   // Source index.html has a base URL, so this catches accidental page reloads.
   if(height>=1100){
    const original=new URL(page.url());
    const selector=width===2560?'#hero a.fx-reference-heading':'#hero a.fx-reference-liveos';
    const hit=await page.evaluate(selector=>{const n=document.querySelector(selector),r=n.getBoundingClientRect();const x=r.x+Math.min(110,r.width/2),y=r.y+r.height/2;window.__r2852Canvas=window.FormatXLivingCore.canvas;window.__r2852Trusted=false;addEventListener('click',e=>{if(e.isTrusted&&e.target?.closest?.(selector))window.__r2852Trusted=true},{capture:true,once:true});return{x,y,hit:n===document.elementFromPoint(x,y)||n.contains(document.elementFromPoint(x,y))}},selector);
    assert.ok(hit.hit,JSON.stringify(hit));await page.mouse.click(hit.x,hit.y);
    try{await page.waitForFunction(()=>{
      const r=document.documentElement.dataset,t=document.getElementById('experience'),b=t.getBoundingClientRect(),core=window.FormatXLivingCore,cut=innerHeight*.52;
      const correct=window.__r2852Trusted===true&&['settled','verified-at-deadline'].includes(r.fxEarlyExperience)&&r.fxArchiveCinemaChapter==='ecosystem'&&r.fxRecoveryNative==='ready'&&r.fxCoreContexts==='1'&&core?.canvas===window.__r2852Canvas&&!core.sharedSceneContextR2727.gl.isContextLost()&&location.hash==='#experience'&&b.height>0&&b.top<=cut&&b.bottom>=cut;
      if(!correct){window.__r2860Stable=null;return false;}
      const p=[scrollY,b.top,b.bottom],now=performance.now(),previous=window.__r2860Stable;
      if(!previous||p.some((v,i)=>Math.abs(v-previous.p[i])>1))window.__r2860Stable={p,at:now};
      return !!previous&&window.__r2860Stable===previous&&now-previous.at>=500;
    },null,{timeout:15000,polling:100});}catch(error){const d=await page.evaluate(()=>{let a=window.FormatXLivingCore,r=document.documentElement.dataset,t=document.getElementById('experience'),b=t.getBoundingClientRect();return{trusted:window.__r2852Trusted,same:a?.canvas===window.__r2852Canvas,contexts:r.fxCoreContexts,loss:a?.sharedSceneContextR2727?.gl?.isContextLost(),chapter:r.fxArchiveCinemaChapter,early:r.fxEarlyExperience,engagement:r.fxArchiveEngagementR2220,ready:r.fxRecoveryNative,archive:r.fxArchiveCinema,hash:location.hash,path:location.pathname,scroll:scrollY,cut:innerHeight*.52,actualTarget:{top:b.top,bottom:b.bottom},now:performance.now()}});console.error('R2859_TALL_TIMEOUT_DIAGNOSTIC',width,JSON.stringify(d));throw error;}
    const result=await page.evaluate(()=>({trusted:window.__r2852Trusted,same:window.FormatXLivingCore.canvas===window.__r2852Canvas,contexts:document.documentElement.dataset.fxCoreContexts,loss:window.FormatXLivingCore.sharedSceneContextR2727.gl.isContextLost(),chapter:document.documentElement.dataset.fxArchiveCinemaChapter,hash:location.hash,scroll:scrollY}));
    assert.ok(result.trusted&&result.same&&!result.loss&&result.contexts==='1'&&result.chapter==='ecosystem'&&result.hash==='#experience',JSON.stringify(result));
    const actual=new URL(page.url());assert.equal(actual.origin+actual.pathname+actual.search,original.origin+original.pathname+original.search);
    if(width===3840){const live=await page.evaluate(()=>({section:!!document.querySelector('#live-operating-system #fx-live-command'),route:document.documentElement.dataset.fxLiveOsGuideRouteR2866,active:document.activeElement?.id,consumed:document.documentElement.dataset.fxLiveOsOpenConsumedR644}));assert.ok(live.section&&live.route==='prepared'&&live.active!=='fx-live-command'&&live.consumed==='core-ready',JSON.stringify(live));console.log('R2866_GUIDE_CONSOLE_PREPARED',JSON.stringify(live));}
    const wheelPoint=await page.evaluate(()=>{window.__r2854TrustedWheel=false;window.__r2881Wheel=[];const log=(event)=>{window.__r2881Wheel.push({type:event.type,trusted:event.isTrusted,y:scrollY,t:performance.now(),target:event.target?.tagName,delta:event.deltaY});if(event.type==='wheel'&&event.isTrusted)window.__r2854TrustedWheel=true;};addEventListener('wheel',log,{capture:true,passive:true,once:true});addEventListener('scroll',log,{capture:true,passive:true});for(const x of [.5,.95,.8,.25])for(const y of [.5,.7,.3]){const n=document.elementFromPoint(innerWidth*x,innerHeight*y);if(n===document.querySelector('main#main-content'))return{x:innerWidth*x,y:innerHeight*y};}return null;});
    assert.ok(wheelPoint,'need unobstructed native document scroll surface');
    await page.mouse.move(wheelPoint.x,wheelPoint.y);
    const actualHit=await page.evaluate(({x,y})=>document.elementFromPoint(x,y)===document.querySelector('main#main-content'),wheelPoint);assert.equal(actualHit,true,'physical wheel must still hit the native scroll surface');
    await page.mouse.wheel(0,360);
    // Observe real scroll geometry under the same 5000ms deadline without
    // waiting for an overloaded UHD animation-frame polling cadence.
    try{await page.waitForFunction(y=>window.__r2854TrustedWheel===true&&scrollY>y+8,result.scroll,{timeout:5000,polling:100});}
    catch(error){console.error('R2881_WHEEL_DIAGNOSTIC',width,JSON.stringify(await page.evaluate(()=>({events:window.__r2881Wheel,scroll:scrollY,hash:location.hash,early:document.documentElement.dataset.fxEarlyExperience,chapter:document.documentElement.dataset.fxArchiveCinemaChapter,route:document.documentElement.dataset.fxLiveOsGuideRouteR2866,now:performance.now()}))));throw error;}
    if(width===3840)assert.equal(await page.evaluate(()=>document.documentElement.dataset.fxLiveOsGuideRouteR2866),undefined,'real new navigation releases wide guide route');
    console.log('R2852_TRUE_TALL_GUIDE_PASS',JSON.stringify({width,height,selector,...result}));
    if(width===3840){
      await page.keyboard.press('Control+k');
      try{await page.waitForFunction(()=>{const root=document.documentElement,input=document.getElementById('fx-live-command');if(!input)return false;const b=input.getBoundingClientRect(),c=getComputedStyle(input);return root.dataset.fxLiveOsOpenPendingR644==='consumed'&&document.activeElement===input&&b.width>0&&b.height>0&&b.top>=0&&b.bottom<=innerHeight&&c.visibility!=='hidden'&&c.display!=='none'&&input===document.elementFromPoint(b.x+b.width/2,b.y+b.height/2);},null,{timeout:15000,polling:100});}
      catch(error){console.error('R2867_CONSOLE_DIAGNOSTIC',JSON.stringify(await page.evaluate(()=>{const input=document.getElementById('fx-live-command'),b=input?.getBoundingClientRect(),c=input&&getComputedStyle(input);return {active:document.activeElement?.id,rect:b&&[b.x,b.y,b.width,b.height],visibility:c?.visibility,chapter:document.documentElement.dataset.fxArchiveCinemaChapter,hash:location.hash,pending:document.documentElement.dataset.fxLiveOsOpenPendingR644,source:document.documentElement.dataset.fxLiveOsOpenSourceR644,route:document.documentElement.dataset.fxLiveOsGuideRouteR2866,scrollY}})));throw error;}
      await page.keyboard.insertText('diagnosztika');const commandStart=Date.now();await page.keyboard.press('Enter');
      // The initial automatic sampling can already have eight metric cards.
      // Require actual user-command completion, not the pre-existing cards;
      // retain the established original Live OS browser 30s action limit.
      try{await page.waitForFunction(()=>{const s=document.querySelector('#live-operating-system'),m=s?.querySelector('[data-fx-metrics]');return document.activeElement===s?.querySelector('#fx-live-command')&&m?.getAttribute('aria-busy')!=='true'&&m?.querySelectorAll('article').length===8&&s?.querySelector('[data-fx-output]')?.textContent?.includes('A helyi böngésződiagnosztika elkészült');},null,{timeout:30000,polling:100});}
      catch(error){console.error('R2869_COMMAND_DIAGNOSTIC',JSON.stringify(await page.evaluate(()=>{const s=document.querySelector('#live-operating-system'),m=s?.querySelector('[data-fx-metrics]');return{active:document.activeElement?.id,value:s?.querySelector('#fx-live-command')?.value,busy:m?.getAttribute('aria-busy'),metrics:m?.querySelectorAll('article').length,output:s?.querySelector('[data-fx-output]')?.textContent,owner:document.documentElement.dataset.fxLiveOsConsoleOwnerR2868,hash:location.hash,archive:document.documentElement.dataset.fxArchiveCinema,expanded:s?.dataset.fxExpanded};})));throw error;}
      console.log('R2869_ACTUAL_COMMAND_COMPLETE',Date.now()-commandStart);
      assert.equal(await page.evaluate(()=>window.FormatXLivingCore.canvas===window.__r2852Canvas),true);console.log('R2867_REPEAT_CONSOLE_COMMAND_PASS');
    }
   }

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
