'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const origin=process.env.FORMATX_TEST_URL||'http://127.0.0.1:4173/scifi-ui/';
async function verify(browser,gesture){
  const mobile=gesture!=='desktop-wheel';
  const context=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1366,height:768},isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
  try{
    let acknowledge;const acknowledgement=new Promise(resolve=>acknowledge=resolve);
    await context.exposeBinding('__r2865IntentObserved',(_source,detail)=>acknowledge(detail));
    await context.addInitScript(()=>{localStorage.setItem('formatx:intro-seen-v1','1');sessionStorage.setItem('formatx:mag-birth-live-r533-seen','1');
      window.__r2834Gesture=[];
      window.__r3032InputLongTasks=[];window.__r3032InputMoves=[];
      try{new PerformanceObserver(list=>{for(const entry of list.getEntries())if(window.__r3032InputLongTasks.length<80)window.__r3032InputLongTasks.push({start:entry.startTime,duration:entry.duration,name:entry.name});}).observe({type:'longtask',buffered:true});}catch(_){}
      addEventListener('pointermove',event=>{if(window.__r3032InputMoves.length<30)window.__r3032InputMoves.push({time:performance.now(),trusted:event.isTrusted,x:event.clientX,y:event.clientY,target:event.target?.tagName});},true);
      for(const type of ['wheel','touchmove'])addEventListener(type,event=>window.__r2834Gesture.push({type,trusted:event.isTrusted,x:event.clientX,y:event.clientY,target:event.target?.tagName,time:performance.now()}),true);
      const observer=new MutationObserver(()=>{const root=document.documentElement,marker=root?.dataset.fxChapterEarlyGestureR2811;if(!marker)return;const physical=window.__r2834Gesture.find(e=>e.trusted&&e.type===marker);if(!physical)return;observer.disconnect();const detail={type:marker,physical,observedAt:performance.now(),chapter:root.dataset.fxMagChapters||null};window.__r2896IntentReceipt=detail;void window.__r2865IntentObserved(detail);});
      observer.observe(document,{subtree:true,attributes:true,attributeFilter:['data-fx-chapter-early-gesture-r2811']});
    });
    const page=await context.newPage();
    let release,observed;
    const hold=new Promise(r=>release=r), requested=new Promise(r=>observed=r);
    await page.route('**/formatx-mag-chapters-r2200.js*',async route=>{observed();await hold;await route.continue();});
    try{
      await page.goto(origin,{waitUntil:'domcontentloaded'});
      await Promise.race([requested,new Promise((_,reject)=>setTimeout(()=>reject(Error('lazy chapter request not observed')),10000))]);
      const status=()=>page.evaluate(()=>({chapter:document.documentElement.dataset.fxMagChapters||null,early:document.documentElement.dataset.fxChapterEarlyGestureR2811||null,count:Number(document.documentElement.dataset.fxMagChapterCount||0)}));
      const reducedStyle=()=>page.evaluate(()=>({state:document.documentElement.dataset.fxReducedStyleR233,full:!!document.querySelector('link[data-fx-critical-reduced-full-r299]'),request:performance.getEntriesByType('resource').some(e=>e.name.includes('formatx-critical-reduced-full-r298.css'))}));
      assert.equal((await reducedStyle()).full,false,'reduced full stylesheet loaded before genuine input');
      // Synthetic events and scripted scrolling MUST NOT provide navigation authorization.
      await page.evaluate(()=>{document.dispatchEvent(new WheelEvent('wheel',{bubbles:true,deltaY:320}));scrollTo(0,100);});
      assert.deepEqual(await status(),{chapter:null,early:null,count:0});
      const beforePhysical=await reducedStyle();assert.equal(beforePhysical.full,false,'synthetic wheel or scripted scroll activated reduced full stylesheet');assert.equal(beforePhysical.request,false);console.log('R2896_REDUCED_SYNTHETIC_IGNORED',gesture,JSON.stringify(beforePhysical));
      let dispatchAt,transport=null;
      if(gesture==='mobile-touch'){
        const cdp=await context.newCDPSession(page);dispatchAt=await page.evaluate(()=>performance.now());
        await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:190,y:650}]});
        await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:190,y:540}]});
        await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:190,y:410}]});
        await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      }else {
        // Real hardware wheels are delivered over a visible page surface.
        // Never rely on Playwright's implicit (0,0) viewport boundary.
        const hit=await page.evaluate(()=>{const x=Math.floor(innerWidth/2),y=Math.floor(innerHeight/2);return {x,y,target:document.elementFromPoint(x,y)?.tagName,viewport:[innerWidth,innerHeight],at:performance.now()};});
        assert.ok(hit.target&&hit.x>0&&hit.y>0,JSON.stringify(hit));
        dispatchAt=hit.at;
        const moveStart=Date.now();await page.mouse.move(hit.x,hit.y);const moveWall=Date.now()-moveStart;
        const wheelStart=Date.now();await page.mouse.wheel(0,320);transport={moveWall,wheelWall:Date.now()-wheelStart};
        console.log('R3032_INPUT_TRANSPORT_SEGMENTS',gesture,JSON.stringify(transport));
      }
      let timer;
      try{const detail=await Promise.race([acknowledgement,new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('Trusted chapter acknowledgement timeout (3000ms)')),3000);})]);
        assert.equal(detail.type,gesture==='mobile-touch'?'touchmove':'wheel');assert.equal(detail.physical.trusted,true);assert.equal(detail.chapter,null);assert.ok(detail.observedAt-detail.physical.time<=3000,JSON.stringify(detail));assert.ok(detail.observedAt-dispatchAt<=3000,JSON.stringify({dispatchAt,...detail}));console.log('R2896_TRUSTED_INPUT_LATENCY',gesture,JSON.stringify({dispatchAt,...detail}));
      }
      catch(error){console.error('R2834_REAL_INPUT_DIAGNOSTIC',JSON.stringify({transport,browser:await page.evaluate(()=>({events:window.__r2834Gesture,longTasks:window.__r3032InputLongTasks,pointerMoves:window.__r3032InputMoves,early:document.documentElement.dataset.fxChapterEarlyGestureR2811,owner:document.documentElement.dataset.fxMagChapters,receipt:window.__r2896IntentReceipt,at:performance.now(),scrollY,viewport:[innerWidth,innerHeight]}))}));throw error;}finally{clearTimeout(timer);}
      await page.waitForFunction(()=>document.querySelector('link[data-fx-critical-reduced-full-r299]')?.sheet,null,{timeout:10000,polling:100});
      const afterPhysical=await reducedStyle();assert.equal(afterPhysical.full,true);console.log('R2896_REDUCED_GENUINE_ACTIVATION',gesture,JSON.stringify(afterPhysical));
      const physical=await page.evaluate(type=>window.__r2834Gesture.filter(e=>e.trusted&&e.type===type),gesture==='mobile-touch'?'touchmove':'wheel');
      assert.ok(physical.length>0,'Expected actual trusted browser input '+JSON.stringify(physical));
      const captured=await status();
      assert.equal(captured.chapter,null,'chapter activated prior to lazy load');
      assert.equal(captured.early,gesture==='mobile-touch'?'touchmove':'wheel');
      release();
      await page.waitForFunction(()=>document.documentElement.dataset.fxMagChapters==='r2217'&&Number(document.documentElement.dataset.fxMagChapterCount)>=8,null,{timeout:15000});
      const result=await status();assert.equal(result.early,null,'early intent not consumed');
      console.log('R2811 first trusted '+gesture+' PASS '+JSON.stringify(result));
    }finally{release();}
  }finally{await context.close();}
}
(async()=>{const browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{}),args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{for(const g of ['desktop-wheel','mobile-wheel','mobile-touch'])await verify(browser,g);}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1;});
