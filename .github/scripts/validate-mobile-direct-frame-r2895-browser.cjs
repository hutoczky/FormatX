'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const origin=process.env.FORMATX_TEST_URL||'http://127.0.0.1:4173/scifi-ui/';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined,headless:true,args:['--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']});
 try{
 for(const viewport of [{width:390,height:844},{width:430,height:932}]){
  const context=await browser.newContext({viewport,isMobile:true,hasTouch:true,deviceScaleFactor:2,locale:'hu-HU',colorScheme:'dark',reducedMotion:'no-preference'});
  try{
   await context.addInitScript(()=>{
    const names=new WeakMap(),states=new WeakMap();
    const probe=window.__r2895Probe={armed:false,events:[],draws:[],trusted:false,holdUntil:0,held:0};
    // Diagnostic-only compositor fault injection: postpone real RAF callbacks
    // during the bounded input admission window, never synthesize timestamps.
    const realRAF=window.requestAnimationFrame.bind(window),realCancel=window.cancelAnimationFrame.bind(window);
    let id=0;const registered=new Map();
    window.requestAnimationFrame=callback=>{
      const key=++id;
      const run=stamp=>{
        if(!registered.has(key))return;
        if(performance.now()<probe.holdUntil){probe.held++;registered.set(key,realRAF(run));return;}
        registered.delete(key);callback(stamp);
      };
      registered.set(key,realRAF(run));return key;
    };
    window.cancelAnimationFrame=key=>{if(registered.has(key)){realCancel(registered.get(key));registered.delete(key);}};
    addEventListener('click',e=>{if(probe.armed&&e.isTrusted&&e.target?.closest?.('.topbar > .fx-reference-mag-button'))probe.trusted=true;},true);
    addEventListener('formatx:coresurfacesweep',e=>{
      if(!probe.armed)return;
      const at=performance.now();probe.events.push({...e.detail,at});
      if(e.detail.phase==='request'&&/^(r619-shape-control-direct|mag-button(?:-early)?-living-response)/.test(e.detail.source))probe.holdUntil=at+2400;
    });
    for(const Type of [window.WebGLRenderingContext,window.WebGL2RenderingContext]){
      if(!Type)continue;const proto=Type.prototype,get=proto.getUniformLocation,u=proto.uniform1f,d=proto.depthMask,draw=proto.drawArrays;
      const state=gl=>{if(!states.has(gl))states.set(gl,{layer:-1,phase:-1,depth:true});return states.get(gl)};
      proto.getUniformLocation=function(program,name){const location=get.call(this,program,name);if(location)names.set(location,name);return location;};
      proto.uniform1f=function(location,value){if(names.get(location)==='uLayer')state(this).layer=value;if(names.get(location)==='uSurfacePulse')state(this).phase=value;return u.call(this,location,value);};
      proto.depthMask=function(v){state(this).depth=v;return d.call(this,v);};
      proto.drawArrays=function(...args){const result=draw.apply(this,args);const s=state(this);
        if(probe.armed&&this.canvas?.matches('#hero .fx-crystal-organism-r326-canvas')&&s.layer===0&&s.depth&&s.phase>=0)probe.draws.push({phase:s.phase,at:performance.now()});return result;};
    }
   });
   const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e.message)));
   await page.goto(origin+'?r2895_direct_frame=1&lang=hu',{waitUntil:'domcontentloaded',timeout:45000});
   await page.waitForFunction(()=>document.documentElement.dataset.fxCoreFirstFrameR1913==='painted'&&document.documentElement.dataset.fxCoreRendererClassR1541==='software-adaptive'&&document.documentElement.dataset.fxCoreSurfacePulseR454==='idle'&&window.FormatXLivingCore?.canvas,null,{timeout:60000,polling:100});
   await page.evaluate(()=>{window.__r2895Canvas=window.FormatXLivingCore.canvas;window.__r2895Probe.armed=true;});
   const hit=page.locator('.topbar > .fx-reference-mag-button').first();await hit.waitFor({state:'visible',timeout:30000});
   await hit.click({noWaitAfter:true});
   const measured=await page.waitForFunction(()=>{
    const p=window.__r2895Probe,request=p.events.find(e=>e.phase==='request'&&/^(r619-shape-control-direct|mag-button(?:-early)?-living-response)/.test(e.source));
    const start=p.events.find(e=>e.phase==='start'&&request&&e.source===request.source&&e.at>=request.at);
    const drawn=p.draws.find(f=>start&&f.at>=start.at&&f.at<=p.holdUntil&&f.phase>.025&&f.phase<.975);
    return p.trusted&&request&&start&&drawn&&start.at-request.at<=2200&&p.holdUntil>drawn.at?{request,start,drawn}:null;
   },null,{timeout:4000,polling:50}).catch(async error=>{
    console.error('R2895_ACTUAL_MOBILE_DIRECT_DIAGNOSTIC',JSON.stringify(await page.evaluate(()=>({probe:window.__r2895Probe,stage:window.FormatXLivingCore?.stage.getBoundingClientRect().toJSON(),dataset:Object.fromEntries(Object.entries(document.documentElement.dataset).filter(([k])=>/direct|pulse|visibility/i.test(k))),scroll:scrollY}))));throw error;
   });
   const proof=await measured.jsonValue();
   const result=await page.evaluate(()=>({marker:document.documentElement.dataset.fxCoreDirectResponseR2895,same:window.FormatXLivingCore.canvas===window.__r2895Canvas,contexts:document.documentElement.dataset.fxCoreContexts,probe:window.__r2895Probe}));
   assert.equal(result.marker,'native-one-task-submitted');assert.equal(result.same,true);assert.equal(result.contexts,'1');
   assert.equal(result.probe.events.filter(e=>e.phase==='start'&&e.source===proof.request.source).length,1);assert.deepEqual(errors,[]);
   console.log('R2895_ACTUAL_MOBILE_DIRECT_FRAME_PASS',JSON.stringify({viewport,proof,marker:result.marker,held:result.probe.held,same:result.same}));
  }finally{await context.close();}
 }
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
