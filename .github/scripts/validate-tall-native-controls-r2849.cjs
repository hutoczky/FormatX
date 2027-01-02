'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require('playwright');
const style='formatx-reference-system-v1.css';
const version='r3033-2886ae6199df';
const html=fs.readFileSync('docs/scifi-ui/index.html','utf8');
assert.equal((html.match(new RegExp(style.replace('.','\\.')+'\\?v='+version,'g'))||[]).length,2);
async function verifyShallowDesktop(browser){
  const cases=[[1440,820,'hu'],[1440,900,'hu'],[1600,900,'hu'],[1862,878,'hu'],[1862,820,'hu'],[1862,1000,'hu'],[1862,878,'en'],[1920,1080,'hu'],[2560,1440,'hu']];
  for(const [width,height,lang] of cases){
    const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:'no-preference',locale:lang==='hu'?'hu-HU':'en-US'});
    const errors=[];page.on('pageerror',e=>errors.push(String(e.message)));
    try{
      const url=new URL(process.env.FORMATX_TEST_URL||'http://127.0.0.1:4178/scifi-ui/index.html');url.searchParams.set('intro','0');url.searchParams.set('lang',lang);
      await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:45000});await page.waitForTimeout(500);
      const result=await page.evaluate(()=>{
        const el=s=>document.querySelector(s),guide=el('#hero a.fx-reference-heading'),sim=el('#hero [data-fx-simulator-entry=hero]'),proof=el('#hero .fx-reference-proof'),copy=el('#hero .hero-copy');
        const box=e=>{const r=e.getBoundingClientRect();return{x:r.x,y:r.y,w:r.width,h:r.height,bottom:r.bottom,right:r.right}};
        const hit=e=>{const r=e.getBoundingClientRect(),t=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return e===t||e.contains(t)};
        const actual=[guide,sim,...proof.querySelectorAll('a,button')];
        return{guide:box(guide),sim:box(sim),copy:box(copy),proof:box(proof),actions:box(el('#hero .hero-actions')),guideGap:box(guide).y-box(sim).bottom,viewClip:Math.max(box(proof).bottom,box(guide).bottom,box(sim).bottom)-innerHeight,proofOverflow:proof.scrollHeight-proof.clientHeight,overflow:document.documentElement.scrollWidth-innerWidth,hits:actual.map(hit),actualLang:document.documentElement.lang};
      });
      assert.equal(result.actualLang,lang);assert.ok(result.guideGap>=16&&result.viewClip<=-12&&result.proofOverflow<=1&&result.overflow<=2&&result.hits.every(Boolean),JSON.stringify({width,height,lang,result}));assert.deepEqual(errors,[]);
      console.log('R2882_SHALLOW_DESKTOP_GEOMETRY_PASS',JSON.stringify({width,height,lang,...result}));
    }finally{await page.close();}
  }
}
// Physical accepted navigation at the reported viewport. Preserve the same
// native canvas, real destination and normal wheel/Home user ownership.
async function verifyShallowGuideNavigation(browser){
  for(const [width,height,selector] of [[1862,878,'#hero a.fx-reference-heading'],[1440,820,'#hero a.fx-reference-heading']]){
    const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:'no-preference',locale:'hu-HU'});const errors=[];page.on('pageerror',e=>errors.push(String(e.message)));
    try{
      const url=new URL(process.env.FORMATX_TEST_URL||'http://127.0.0.1:4178/scifi-ui/index.html');url.searchParams.set('intro','0');
      await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:45000});
      await page.waitForFunction(()=>document.documentElement.dataset.fxCoreFirstFrameR1913==='painted'&&document.documentElement.dataset.fxRecoveryNative==='ready',null,{timeout:90000});
      const start=await page.evaluate(selector=>{const a=document.querySelector(selector),r=a.getBoundingClientRect(),x=r.x+Math.min(110,r.width/2),y=r.y+r.height/2;window.__guideClick=null;addEventListener('click',e=>{window.__guideClick={trusted:e.isTrusted,correct:a===e.target||a.contains(e.target),href:a.getAttribute('href')};},{capture:true,once:true});window.__startCanvas=window.FormatXLivingCore?.canvas;return{x,y,hit:a===document.elementFromPoint(x,y)||a.contains(document.elementFromPoint(x,y)),scroll:scrollY,canvas:!!window.__startCanvas};},selector);
      assert.ok(start.hit&&start.canvas,JSON.stringify(start));await page.mouse.click(start.x,start.y);
      await page.waitForFunction(()=>location.hash==='#experience'&&scrollY>0&&window.__guideClick?.trusted===true&&window.__guideClick.correct===true&&window.__startCanvas===window.FormatXLivingCore?.canvas,null,{timeout:15000});
      await page.waitForFunction(()=>{const r=document.getElementById('experience').getBoundingClientRect(),d=document.documentElement.dataset;return ['settled','verified-at-deadline'].includes(d.fxEarlyExperience)&&d.fxArchiveCinemaChapter==='ecosystem'&&r.top<=innerHeight*.52&&r.bottom>=innerHeight*.52;},null,{timeout:15000,polling:100});
      const clicked=await page.evaluate(()=>({hash:location.hash,scroll:scrollY,click:window.__guideClick,sameCanvas:window.__startCanvas===window.FormatXLivingCore?.canvas,chapter:document.documentElement.dataset.fxArchiveCinemaChapter,early:document.documentElement.dataset.fxEarlyExperience,route:document.documentElement.dataset.fxLiveOsGuideRouteR2866}));
      assert.equal(clicked.sameCanvas,true);assert.equal(new URL(page.url()).pathname,url.pathname);assert.equal(new URL(page.url()).search,url.search);
      await page.mouse.move(20,500);await page.mouse.wheel(0,320);await page.waitForFunction(y=>Math.abs(scrollY-y)>10,clicked.scroll,{timeout:5000,polling:100});
      const wheel=await page.evaluate(()=>({scroll:scrollY,sameCanvas:window.__startCanvas===window.FormatXLivingCore?.canvas,route:document.documentElement.dataset.fxLiveOsGuideRouteR2866}));assert.equal(wheel.sameCanvas,true);assert.equal(wheel.route,undefined);
      await page.keyboard.press('Home');await page.waitForFunction(()=>scrollY<=2,null,{timeout:10000,polling:100});
      const returned=await page.evaluate(()=>({scroll:scrollY,hash:location.hash,sameCanvas:window.__startCanvas===window.FormatXLivingCore?.canvas}));assert.equal(returned.sameCanvas,true);assert.deepEqual(errors,[]);
      console.log('R2882_SHALLOW_GUIDE_NATIVE_PASS',JSON.stringify({width,height,selector,start,clicked,wheel,returned}));
    }finally{await page.close();}
  }
}
// Shallow proof-card Live OS is the real console, not the ecosystem guide.
// Exercise the exact reported desktop viewport with an actual command.
async function verifyShallowLiveOsConsole(browser){
  const page=await browser.newPage({viewport:{width:1862,height:878},deviceScaleFactor:1,reducedMotion:'no-preference',locale:'hu-HU'});
  const errors=[];page.on('pageerror',e=>errors.push(String(e.message)));
  try{
    const url=new URL(process.env.FORMATX_TEST_URL||'http://127.0.0.1:4178/scifi-ui/index.html');url.searchParams.set('intro','0');
    await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:45000});
    await page.waitForFunction(()=>document.documentElement.dataset.fxCoreFirstFrameR1913==='painted'&&document.documentElement.dataset.fxRecoveryNative==='ready',null,{timeout:90000});
    const start=await page.evaluate(()=>{const a=document.querySelector('#hero a.fx-reference-liveos'),r=a.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;window.__startCanvas=window.FormatXLivingCore?.canvas;window.__consoleClick=null;addEventListener('click',e=>{window.__consoleClick={trusted:e.isTrusted,correct:a===e.target||a.contains(e.target)};},{capture:true,once:true});return{x,y,hit:a===document.elementFromPoint(x,y)||a.contains(document.elementFromPoint(x,y)),canvas:!!window.__startCanvas};});
    assert.ok(start.hit&&start.canvas,JSON.stringify(start));await page.mouse.click(start.x,start.y);
    const live=page.locator('#live-operating-system'),input=live.locator('#fx-live-command');await input.waitFor({state:'visible',timeout:30000});
    const clicked=await page.evaluate(()=>({hash:location.hash,click:window.__consoleClick,sameCanvas:window.__startCanvas===window.FormatXLivingCore?.canvas,route:document.documentElement.dataset.fxLiveOsGuideRouteR2866}));
    assert.equal(clicked.hash,'#live-operating-system');assert.deepEqual(clicked.click,{trusted:true,correct:true});assert.equal(clicked.sameCanvas,true);assert.equal(clicked.route,undefined);assert.equal(new URL(page.url()).pathname,url.pathname);assert.equal(new URL(page.url()).search,url.search);
    await input.fill('diagnosztika');await input.press('Enter');
    await page.waitForFunction(()=>{const live=document.querySelector('#live-operating-system'),metrics=live?.querySelector('[data-fx-metrics]');return metrics?.querySelectorAll('article').length===8&&metrics.getAttribute('aria-busy')!=='true'&&Number(metrics.dataset.fxFrameSamplesR2882)>0&&/A helyi böngésződiagnosztika elkészült|Local browser diagnostics complete/i.test(live.querySelector('[data-fx-output]')?.textContent||'');},null,{timeout:30000,polling:100});
    const result=await page.evaluate(()=>({samples:Number(document.querySelector('[data-fx-metrics]').dataset.fxFrameSamplesR2882),sameCanvas:window.__startCanvas===window.FormatXLivingCore?.canvas,hash:location.hash}));assert.equal(result.sameCanvas,true);assert.equal(result.hash,'#live-operating-system');assert.deepEqual(errors,[]);
    console.log('R2885_SHALLOW_LIVEOS_ACTUAL_CONSOLE_PASS',JSON.stringify({start,clicked,result}));
  }finally{await page.close();}
}
// R3029: the static photographic plate is fallback-only at intermediate
// desktop widths, including real context loss and subsequent restoration.
async function verifyMidDesktopSingleNativeOwner(browser){
  for(const [width,height,lang='hu'] of [[1000,700],[1000,700,'en'],[1080,720],[1199,800],[1200,800],[1280,720],[1280,720,'en']]){
    const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:'no-preference',locale:lang==='en'?'en-US':'hu-HU'});
    const errors=[];page.on('pageerror',e=>errors.push(String(e.message)));
    try{
      const url=new URL(process.env.FORMATX_TEST_URL||'http://127.0.0.1:4178/scifi-ui/index.html');url.searchParams.set('lang',lang);await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:45000});
      const skip=page.locator('.fx-reference-film-skip');await skip.click({timeout:15000});
      await page.locator('.topbar > .fx-reference-mag-button').click({timeout:15000});
      await page.waitForFunction(()=>document.documentElement.dataset.fxCoreFirstFrameR1913==='painted'&&document.documentElement.dataset.fxRecoveryNative==='ready',null,{timeout:90000});
      const snap=()=>page.evaluate(()=>{const e=document.querySelector('#hero .fx-reference-mag-art'),style=getComputedStyle(e),d=document.documentElement.dataset;return{visibility:style.visibility,opacity:style.opacity,display:style.display,ready:d.fxRecoveryNative,contexts:d.fxCoreContexts,canvas:!!document.querySelector('#hero .fx-crystal-organism-r326-canvas')}});
      const native=await snap();assert.equal(native.visibility,'hidden');assert.equal(native.opacity,'0');assert.equal(native.contexts,'1');assert.equal(native.canvas,true);
      const measureFlow=()=>page.evaluate(()=>{const box=q=>document.querySelector(q).getBoundingClientRect();const header=box('header.topbar'),kicker=box('#hero .hero-copy > .kicker'),method=box('#hero .fx-method-inline'),actions=box('#hero .hero-actions');const buttons=[...document.querySelectorAll('#hero .hero-actions > :is(a,button)')].map(e=>{const r=e.getBoundingClientRect();const hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return{h:r.height,b:r.bottom,x:r.x,right:r.right,hit:e===hit||e.contains(hit)};});return{headerGap:kicker.top-header.bottom,methodGap:actions.top-method.bottom,actionBottom:actions.bottom,viewport:innerHeight,buttons}});
      const flow=await measureFlow();assert.equal(await page.evaluate(()=>document.documentElement.lang),lang);
      assert.ok(flow.headerGap>=11&&flow.methodGap>=11&&flow.actionBottom<=flow.viewport+1&&flow.buttons.length===5&&flow.buttons.every(x=>x.h>=47&&x.hit),JSON.stringify({width,height,flow}));
      console.log('R3030_COMPACT_COPY_FLOW_PASS',JSON.stringify({width,height,lang,flow}));
      if((width===1000||width===1280)&&lang==='hu'){
        // Diagnostic-only 22px additional copy height models the observed
        // platform font line-wrap difference; do not alter production text.
        await page.locator('#hero .hero-lead').evaluate((e,extra)=>e.style.setProperty('padding-block-end',extra+'px','important'),width===1280?36:22);
        const taller=await measureFlow();assert.ok(taller.actionBottom<=taller.viewport+1&&taller.headerGap>=11&&taller.methodGap>=11&&taller.buttons.every(x=>x.h>=47&&x.hit),JSON.stringify({width,height,taller}));
        await page.locator('#hero .hero-lead').evaluate(e=>e.style.removeProperty('padding-block-end'));
        console.log('R3031_FONT_HEADROOM_PASS',JSON.stringify({width,height,taller}));
      }
      let fallback;
      if(width===1080){
        const lost=await page.evaluate(()=>{const gl=window.FormatXLivingCore?.sharedSceneContextR2727?.gl;const ext=gl?.getExtension('WEBGL_lose_context');if(!ext)return false;window.__r3029Lose=ext;ext.loseContext();return true;});assert.equal(lost,true);
        await page.waitForFunction(()=>document.documentElement.dataset.fxRecoveryNative!=='ready',null,{timeout:10000});fallback=await snap();assert.equal(fallback.visibility,'visible');assert.equal(fallback.opacity,'1');assert.equal(fallback.display,'block');
        await page.evaluate(()=>window.__r3029Lose.restoreContext());await page.waitForFunction(()=>document.documentElement.dataset.fxRecoveryNative==='ready',null,{timeout:90000});assert.equal((await snap()).visibility,'hidden');
      }
      assert.deepEqual(errors,[]);console.log('R3029_MID_DESKTOP_SINGLE_OWNER_PASS',JSON.stringify({width,height,native,fallback}));
    }finally{await page.close();}
  }
  const reduced=await browser.newPage({viewport:{width:1080,height:720},reducedMotion:'reduce'});
  try{await reduced.goto(process.env.FORMATX_TEST_URL||'http://127.0.0.1:4178/scifi-ui/index.html',{waitUntil:'domcontentloaded',timeout:45000});const fallback=await reduced.locator('#hero .fx-reference-mag-art').evaluate(e=>{const s=getComputedStyle(e);return[s.visibility,s.opacity]});assert.deepEqual(fallback,['visible','1']);}finally{await reduced.close();}
}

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
 await verifyMidDesktopSingleNativeOwner(browser);
 await verifyShallowDesktop(browser);
 await verifyShallowGuideNavigation(browser);
 await verifyShallowLiveOsConsole(browser);
 for(const [width,height] of [[1920,1080],[2560,1440],[3840,2160]]){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:'no-preference',locale:'hu-HU'});const errors=[];page.on('pageerror',e=>errors.push(String(e.message)));
  try{
   await page.goto(process.env.FORMATX_TEST_URL||'http://127.0.0.1:4178/scifi-ui/index.html',{waitUntil:'domcontentloaded',timeout:45000});
   await page.waitForFunction(()=>document.documentElement.dataset.fxCoreFirstFrameR1913==='painted'&&document.documentElement.dataset.fxRecoveryNative==='ready'&&document.documentElement.dataset.fxReferenceFilmActive!=='true',null,{timeout:90000});await page.waitForTimeout(500);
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
    // The real early anchor owner may already process a trusted guide click
    // before the test's later capture listener. Revisit the same native home
    // for every independent control, leaving the full default-film proof above.
    const nativeUrl=new URL(process.env.FORMATX_TEST_URL||'http://127.0.0.1:4178/scifi-ui/index.html');
    nativeUrl.searchParams.set('intro','0');
    await page.goto(nativeUrl.href,{waitUntil:'domcontentloaded',timeout:45000});
    await page.waitForFunction(()=>document.documentElement.dataset.fxCoreFirstFrameR1913==='painted'&&document.documentElement.dataset.fxRecoveryNative==='ready',null,{timeout:90000});
    await page.waitForTimeout(500);
    const hit=await page.evaluate(selector=>{const n=document.querySelector(selector);const r=n.getBoundingClientRect(),x=r.x+(selector.includes('heading')?Math.min(110,r.width/2):r.width/2),y=r.y+r.height/2;window.__r2855Hit=null;addEventListener('click',e=>{window.__r2855Hit={trusted:e.isTrusted,correct:e.target?.closest?.(selector)===n,href:n.getAttribute('href')};e.preventDefault();e.stopImmediatePropagation()},{capture:true,once:true});return{x,y,hit:n===document.elementFromPoint(x,y)||n.contains(document.elementFromPoint(x,y)),href:n.getAttribute('href')}},selector);
    assert.ok(hit.hit,JSON.stringify(hit));await page.mouse.click(hit.x,hit.y);
    const received=await page.evaluate(()=>window.__r2855Hit);assert.deepEqual(received,{trusted:true,correct:true,href:hit.href});
   }
   assert.deepEqual(errors,[]);console.log('R2849_TALL_NATIVE_CONTROLS_PASS',JSON.stringify({width,height,...p}));
   // R2852: exercise the corrected links, not just pointer hit tests.
   // Source index.html has a base URL, so this catches accidental page reloads.
   if(height>=1100){
    const nativeUrl=new URL(process.env.FORMATX_TEST_URL||'http://127.0.0.1:4178/scifi-ui/index.html');
    nativeUrl.searchParams.set('intro','0');
    await page.goto(nativeUrl.href,{waitUntil:'domcontentloaded',timeout:45000});
    await page.waitForFunction(()=>document.documentElement.dataset.fxCoreFirstFrameR1913==='painted'&&document.documentElement.dataset.fxRecoveryNative==='ready',null,{timeout:90000});
    const original=new URL(page.url());
    const selector=width===2560?'#hero a.fx-reference-heading':'#hero a.fx-reference-liveos';
    // Start observing actual geometry in the page on the trusted click, not
    // on completion of a round trip to a saturated UHD renderer. Keep the
    // original 15s deadline and require at least 500ms of observed stability.
    const hit=await page.evaluate(selector=>{
      const n=document.querySelector(selector),r=n.getBoundingClientRect();
      const x=r.x+Math.min(110,r.width/2),y=r.y+r.height/2;
      window.__r2852Canvas=window.FormatXLivingCore.canvas;window.__r2894OriginalSize=[window.__r2852Canvas.width,window.__r2852Canvas.height];
      window.__r2852Trusted=false;
      const state=window.__r2886Observation={samples:[],timer:null,stableSince:null,anchor:null,stableSamples:0,lastAt:null};
      state.read=()=>{
        const r=document.documentElement.dataset,t=document.getElementById('experience'),b=t.getBoundingClientRect(),core=window.FormatXLivingCore,cut=innerHeight*.52;
        const correct=window.__r2852Trusted===true&&['settled','verified-at-deadline'].includes(r.fxEarlyExperience)&&r.fxArchiveCinemaChapter==='ecosystem'&&r.fxRecoveryNative==='ready'&&r.fxCoreContexts==='1'&&core?.canvas===window.__r2852Canvas&&!core.sharedSceneContextR2727.gl.isContextLost()&&location.hash==='#experience'&&b.height>0&&b.top<=cut&&b.bottom>=cut;
        return {correct,p:[scrollY,b.top,b.bottom],at:performance.now()};
      };
      const sample=()=>{
        const v=state.read();
        state.samples.push(v);if(state.samples.length>200)state.samples.shift();
        if(!v.correct){
          state.anchor=null;state.stableSince=null;state.stableSamples=0;
        }else if(!state.anchor||v.p.some((value,i)=>Math.abs(value-state.anchor[i])>1)||v.at-state.lastAt>500){
          state.anchor=v.p;state.stableSince=v.at;state.stableSamples=1;
        }else{state.stableSamples++;}
        state.lastAt=v.at;
      };
      addEventListener('click',e=>{
        if(e.isTrusted&&e.target?.closest?.(selector)){
          window.__r2852Trusted=true;sample();state.timer=setInterval(sample,100);
        }
      },{capture:true,once:true});
      return{x,y,hit:n===document.elementFromPoint(x,y)||n.contains(document.elementFromPoint(x,y))};
    },selector);
    assert.ok(hit.hit,JSON.stringify(hit));await page.mouse.click(hit.x,hit.y);
    try{
      await page.waitForFunction(()=>{
        const s=window.__r2886Observation,v=s.read();
        return v.correct&&s.anchor&&s.stableSamples>=3&&s.lastAt-s.stableSince>=500&&v.at-s.lastAt<=500&&!v.p.some((value,i)=>Math.abs(value-s.anchor[i])>1);
      },null,{timeout:15000,polling:100});
      const proof=await page.evaluate(()=>{const s=window.__r2886Observation;return{elapsed:s.lastAt-s.stableSince,count:s.stableSamples,samples:s.samples.filter(v=>v.at>=s.stableSince)};});
      assert.ok(proof.elapsed>=500&&proof.count>=3&&proof.samples.every(v=>v.correct));
      console.log('R2886_TALL_OBSERVED_STABILITY_PASS',width,JSON.stringify(proof));
    }catch(error){
      const d=await page.evaluate(()=>{let a=window.FormatXLivingCore,r=document.documentElement.dataset,t=document.getElementById('experience'),b=t.getBoundingClientRect(),s=window.__r2886Observation;return{trusted:window.__r2852Trusted,same:a?.canvas===window.__r2852Canvas,contexts:r.fxCoreContexts,loss:a?.sharedSceneContextR2727?.gl?.isContextLost(),chapter:r.fxArchiveCinemaChapter,early:r.fxEarlyExperience,engagement:r.fxArchiveEngagementR2220,ready:r.fxRecoveryNative,archive:r.fxArchiveCinema,hash:location.hash,path:location.pathname,scroll:scrollY,cut:innerHeight*.52,actualTarget:{top:b.top,bottom:b.bottom},now:performance.now(),observations:s?.samples,stableSince:s?.stableSince,stableSamples:s?.stableSamples}});
      console.error('R2859_TALL_TIMEOUT_DIAGNOSTIC',width,JSON.stringify(d));throw error;
    }finally{await page.evaluate(()=>{const s=window.__r2886Observation;if(s)clearInterval(s.timer);});}
    if(width===3840){
      const size=await page.evaluate(()=>{const root=document.documentElement.dataset,c=window.FormatXLivingCore.canvas;return{renderer:root.fxCoreRendererClassR1541,initial:window.__r2894OriginalSize,actual:[c.width,c.height],envelope:root.fxSoftwareResizeEnvelopeR2890,aspect:root.fxCoreViewportAspect};});
      if(size.renderer==='software-adaptive'){
        assert.deepEqual(size.actual,size.initial);assert.ok(size.envelope);
        const [physical,requested]=size.envelope.split(':').map(pair=>pair.split('x').map(Number));
        assert.deepEqual(physical,size.actual);assert.ok(physical.every((value,i)=>value>=requested[i]));
      }
      console.log('R2894_NATIVE_UHD_BUFFER_PASS',JSON.stringify(size));
    }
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
      const metrics=await page.evaluate(()=>{const root=document.documentElement.dataset,c=window.FormatXLivingCore.canvas,m=document.querySelector('[data-fx-metrics]');return{
        native:window.FormatXLivingCore.nativeRendererInfoR2893,actual:m.querySelector('[data-metric=webgl] span').textContent,
        samples:Number(m.dataset.fxFrameSamplesR2882),fps:m.querySelector('[data-metric=fps] strong').textContent,frame:m.querySelector('[data-metric=frame] strong').textContent,
        fpsHint:m.querySelector('[data-metric=fps] span').textContent,frameHint:m.querySelector('[data-metric=frame] span').textContent,
        renderer:root.fxCoreRendererClassR1541,deferred:root.fxSoftwareResizeOffscreenR2892,stage:window.FormatXLivingCore.stage.getBoundingClientRect().toJSON(),
        initial:window.__r2894OriginalSize,canvas:[c.width,c.height]}});
      assert.ok(metrics.native);assert.equal(metrics.actual,metrics.native.detail);
      assert.ok(Number.isInteger(metrics.samples)&&metrics.samples>=0&&metrics.samples<=44);
      if(metrics.samples===0){assert.equal(metrics.fps,'nem érhető el');assert.equal(metrics.frame,'nem érhető el');assert.equal(metrics.fpsHint,'n=0');assert.equal(metrics.frameHint,'n=0');}
      else{assert.ok(parseFloat(metrics.fps)>0&&parseFloat(metrics.frame)>0);assert.ok(metrics.fpsHint.endsWith('n='+metrics.samples)&&metrics.frameHint.endsWith('n='+metrics.samples));}
      if(metrics.renderer==='software-adaptive'&&metrics.stage.bottom<=0){assert.equal(metrics.deferred,'deferred');assert.deepEqual(metrics.canvas,metrics.initial);}
      console.log('R2894_NATIVE_CONSOLE_IDENTITY_PASS',JSON.stringify(metrics));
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
