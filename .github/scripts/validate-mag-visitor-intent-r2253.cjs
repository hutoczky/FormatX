'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const journeyPath='docs/scifi-ui/scripts/formatx-cinematic-journey-r536.js';
const archivePath='docs/scifi-ui/scripts/formatx-cinematic-archive-r1987.js';
function section(source,start,end){
  const a=source.indexOf(start),b=source.indexOf(end,a+start.length);
  assert(a>=0&&b>a,'Missing production source contract: '+start);
  return source.slice(a,b);
}
function run(journey,archive){
  const bootBlock=section(journey,'  let bootStarted=false;',"\n  addEventListener('pagehide'");
  function simulate({force=false,hash='',events=[]}){
    let boots=0,source=null;
    const handlers=new Map(),docHandlers=new Map();
    const root={dataset:new Proxy({}, {set(o,k,v){o[k]=v;if(k==='fxCinematicJourneyStartR1737')source=v;return true;}})};
    const doc={readyState:'complete',addEventListener:(k,fn)=>docHandlers.set(k,fn)};
    const loc={hash};
    new Function('FORCE','root','document','location','boot','addEventListener','removeEventListener',bootBlock)(
      force,root,doc,loc,()=>boots++,(k,fn)=>handlers.set(k,fn),k=>handlers.delete(k));
    for(const e of events){
      if(e.hash!==undefined)loc.hash=e.hash;
      (handlers.get(e.type)||docHandlers.get(e.type))?.(e);
    }
    return {boots,source};
  }
  const tests=[
    [{events:[{type:'scroll',isTrusted:true}]},0,null],
    [{events:[{type:'wheel',isTrusted:false},{type:'wheel',isTrusted:true}]},1,'intent-wheel'],
    [{events:[{type:'touchstart',isTrusted:true}]},1,'intent-touchstart'],
    [{events:[{type:'keydown',isTrusted:true,repeat:true}]},0,null],
    [{hash:'#pricing'},1,'explicit-hash'],
    [{events:[{type:'hashchange',hash:'#hero'},{type:'hashchange',hash:'#pricing'}]},1,'explicit-hash'],
    [{force:true},1,'forced'],
    [{events:[{type:'formatx:magbirthcomplete'},{type:'wheel',isTrusted:true}]},1,'mag-birth-handoff']
  ];
  for(const [input,boots,source] of tests)assert.deepEqual(simulate(input),{boots,source});
  const initial=new Function(section(archive,'  function initialJourney(', '  let journeyArmed=')+'return initialJourney;')();
  const cases=[
    [false,'',95,'navigate',false],[false,'',95,'reload',false],
    [false,'',95,'back_forward',true],[false,'#pricing',0,'navigate',true],
    [false,'#hero',95,'navigate',false],[true,'',0,'navigate',true],
    [false,'',95,undefined,false]
  ];
  for(const [force,hash,scroll,navigation,expected] of cases)
    assert.equal(initial(force,hash,scroll,navigation),expected);
  // R2903: execute the real production admission expression, not a model.
  // The actual getter must be untouched on fresh/reload/deep-link navigation.
  const admission=section(archive,'  function initialJourney(', '  root.dataset.fxArchiveEngagementR2220=');
  const script=new vm.Script(admission+'\njourneyArmed;');
  for(const [force,hash,scroll,navigationType,expected] of cases){
    let reads=0;
    const env={force,location:{hash},navigationType};
    Object.defineProperty(env,'scrollY',{get(){reads++;return scroll;}});
    assert.equal(script.runInNewContext(env),expected);
    assert.equal(reads,navigationType==='back_forward'?1:0,'R2903 unwanted synchronous history read');
  }
  return {journey:tests.length,archive:cases.length,historyRead:cases.length};
}
// R2904: execute the entire real scheduler in a controlled DOM/paint clock.
// A transport hint must never claim scene ownership or advance launch timing.
function runPostpaintWarmup(source){
  function simulate({painted=false,hidden=false,audit=false,birth=false,mobile=false,reduced=false}={}){
    const nodes=[],raf=[],timers=new Map(),events=new Map(),observers=[];
    const root={dataset:birth?{fxMagBirthOwnerR533:'active'}:{},getAttribute:()=>birth?'active':null};
    const document={documentElement:root,readyState:'complete',visibilityState:hidden?'hidden':'visible',baseURI:'https://formatxsuite.com/scifi-ui/',
      querySelector:s=>s.startsWith('script[src')?nodes.find(n=>n.tag==='script'):null,
      querySelectorAll:()=>nodes.filter(n=>n.tag==='link'),getElementById:()=>null,
      createElement:tag=>({tag,dataset:{},addEventListener(){}}),head:{appendChild:n=>nodes.push(n)}};
    class PO {static supportedEntryTypes=['paint'];constructor(fn){this.fn=fn;this.stopped=false;observers.push(this)}observe(){}disconnect(){this.stopped=true}}
    let next=0;
    const ctx={document,location:{search:audit?'?lighthouse=1':''},navigator:{webdriver:false,userAgent:'test'},URL,URLSearchParams,
      HTMLElement:class {},Element:class {},performance:{getEntriesByName:()=>painted?[{name:'first-contentful-paint'}]:[]},PerformanceObserver:PO,
      matchMedia:s=>({matches:(mobile&&s.includes('max-width'))||(reduced&&s.includes('prefers-reduced-motion'))}),requestAnimationFrame:fn=>raf.push(fn),
      setTimeout:(fn,delay)=>{const id=++next;timers.set(id,{fn,delay});return id},clearTimeout:id=>timers.delete(id),
      addEventListener:(k,fn)=>events.set(k,fn),removeEventListener:k=>events.delete(k)};
    ctx.window=ctx;vm.runInNewContext(source,ctx);
    function frame(){while(raf.length)raf.shift()()}
    function paint(){painted=true;for(const o of observers)if(!o.stopped)o.fn({getEntries:()=>[{name:'first-contentful-paint'}]})}
    function intent(){events.get('pointerdown')?.({isTrusted:true,type:'pointerdown'})}
    function runTimer(){const [id,t]=[...timers][0];timers.delete(id);t.fn()}
    return {nodes,root,document,frame,paint,intent,runTimer,timers,observers};
  }
  const normal=simulate();normal.frame();assert.equal(normal.nodes.length,0);assert.equal([...normal.timers.values()][0].delay,1450);
  normal.paint();assert.equal(normal.nodes.length,1);assert.equal(normal.nodes[0].tag,'link');assert.equal(normal.nodes[0].as,'script');assert.equal(normal.nodes[0].fetchPriority,'low');assert.equal(normal.nodes[0].dataset.fxRuntimePostpaintWarmR2904,'true');assert.equal([...normal.timers.values()][0].delay,1450);assert.equal(normal.root.dataset.fxP0MotionSchedulerR490,'armed-r1971-late-webgl-handoff');
  normal.paint();assert.equal(normal.nodes.length,1);normal.runTimer();normal.runTimer();assert.equal(normal.nodes.length,2);assert.equal(normal.nodes[1].tag,'script');assert.equal(normal.nodes[1].src,normal.nodes[0].href);
  const mobile=simulate({painted:true,mobile:true});mobile.frame();assert.equal(mobile.nodes.length,1);assert.equal([...mobile.timers.values()][0].delay,2600);
  const hidden=simulate({hidden:true});hidden.frame();hidden.paint();assert.equal(hidden.nodes.length,0);
  const audit=simulate({audit:true,painted:true});audit.frame();assert.equal(audit.nodes.length,0);assert.equal(audit.timers.size,0);
  const birth=simulate({birth:true,painted:true});birth.frame();assert.equal(birth.nodes.length,1);assert.equal(birth.nodes[0].tag,'script');assert.equal(birth.timers.size,0);
  const explicit=simulate();explicit.frame();explicit.intent();explicit.paint();assert.equal(explicit.nodes.length,1);assert.equal(explicit.nodes[0].tag,'script');assert.equal(explicit.timers.size,0);assert.equal(explicit.observers[0].stopped,true);
  const warmed=simulate({painted:true});warmed.frame();warmed.intent();assert.equal(warmed.nodes.length,2);assert.equal(warmed.nodes[1].src,warmed.nodes[0].href);assert.equal(warmed.timers.size,0);
  const staticReduced=simulate({painted:true,reduced:true});staticReduced.frame();assert.equal(staticReduced.nodes.length,0);assert.equal([...staticReduced.timers.values()][0].delay,1450);staticReduced.runTimer();assert.equal(staticReduced.nodes.length,1);assert.equal(staticReduced.nodes[0].tag,'script');assert.equal(staticReduced.root.dataset.fxP0MotionSchedulerR490,'starting:reduced-motion-native-static-r2621');
  const reducedInput=simulate({mobile:true,reduced:true});reducedInput.frame();reducedInput.paint();assert.equal(reducedInput.nodes.length,0);assert.equal([...reducedInput.timers.values()][0].delay,2600);reducedInput.intent();assert.equal(reducedInput.nodes.length,1);assert.equal(reducedInput.nodes[0].tag,'script');assert.equal(reducedInput.timers.size,0);
  return 9;
}
if(require.main===module){const result=run(fs.readFileSync(journeyPath,'utf8'),fs.readFileSync(archivePath,'utf8'));result.postpaintWarmup=runPostpaintWarmup(fs.readFileSync('docs/scifi-ui/scripts/formatx-p0-motion-scheduler-r490.js','utf8'));console.log('R2253_MAG_VISITOR_INTENT_PASS '+JSON.stringify(result));}
module.exports={run};
