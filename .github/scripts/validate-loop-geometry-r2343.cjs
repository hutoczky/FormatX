'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const s=fs.readFileSync('docs/scifi-ui/scripts/formatx-infinite-scroll-desktop-v7.js','utf8');
assert.doesNotThrow(()=>new Function(s));
const a=s.indexOf('  function refreshGeometry()'),b=s.indexOf('  function scheduleGeometryRefresh()',a);
let reads=0,writes=0,dataWrites=0,stored='',height=620;
const bridge={isConnected:true,get offsetTop(){reads++;return 4200},style:{getPropertyValue:()=>stored,setProperty:(_k,v)=>{stored=v;writes++}}};
const hero={isConnected:true,get offsetTop(){return 80},get offsetHeight(){reads++;return height}};
const root={dataset:new Proxy({}, {set(o,k,v){dataWrites++;o[k]=v;return true}})};
const document={querySelector:()=>hero,documentElement:{scrollHeight:4900}};
const api=new Function('bridge','document','root','innerHeight','isMobileFlow','let sourceHero,loopGeometry,stableDesktopBridgeTop,stableDesktopSourceHeight;function resetGeometry(){};'+s.slice(a,b)+'return {step(){refreshGeometry();captureStableDesktopGeometry("idle",loopGeometry)},live(){captureStableDesktopGeometry("live")}};')(bridge,document,root,900,()=>false);
api.step();const first=dataWrites;
for(let i=0;i<1000;i++)api.step();
assert.equal(writes,1);assert.equal(reads,2002);assert.equal(dataWrites,first);
height=700;api.step();assert.equal(writes,2);assert.equal(stored,'700px');
const n=reads;api.live();assert.equal(reads,n+2);
assert.ok(s.includes("captureStableDesktopGeometry('idle-geometry-refresh',loopGeometry)"));
console.log('R2343 geometry cache: PASS, 1000 unchanged refreshes without style or telemetry writes');

/* R2384: execute the actual bridge build/remove functions against a small
   DOM double. A geometry read must not silently change mirror ownership. */
const bridgeStart=s.indexOf('  function removeBridge()');
const bridgeEnd=s.indexOf('  function bridgeRelative()',bridgeStart);
assert.ok(bridgeStart>=0&&bridgeEnd>bridgeStart);
const receiptStart=s.indexOf('  function cancelMirrorFrameReceipt(){'),receiptEnd=s.indexOf('  function scheduleMirrorCapture(',receiptStart);
assert.ok(receiptStart>=0&&receiptEnd>receiptStart);
const receiptSource=s.slice(receiptStart,receiptEnd);
const makeBridge=new Function(`
 let hero={isConnected:true},footer={},sourceHero=null,bridgeSourceHero=null;
 let bridge=null,mirror=null,mirrorImage=null,geometryObserver=null,sectionSettledObserver=null,observedGeometryOwners=[];
 let builds=0,observes=0,refreshes=0,captures=0;
 let mirrorDecodeTicket=0,cancelMirrorReceipt=null,mirrorReceiptTimeout=0,receiptCancels=0;
 function clearTimeout(){}
 ${receiptSource}
 const root={dataset:{}},VERSION='test',loopGeometry={ready:true};
 function repairReleasePanel(){return true}
 function resetGeometry(){}
 function captureCanonicalLandingOrigin(){}
 function refreshGeometry(){sourceHero=hero}
 function captureStableDesktopGeometry(){}
 function observeGeometry(){observes++}
 function scheduleGeometryRefresh(){refreshes++}
 function scheduleMirrorCapture(){captures++}
 function makeFooter(){return {nextElementSibling:null,insertAdjacentElement(_,node){this.nextElementSibling=node;node.isConnected=true}}}
 footer=makeFooter();
 const document={
   querySelector(q){return q.includes('site-footer')?footer:hero},
   querySelectorAll(){return []},
   createElement(){return {dataset:{},isConnected:false,setAttribute(){},
     appendChild(node){node.parentElement=this},
     remove(){this.isConnected=false}}}
 };
 function buildReferenceMirror(){
   builds++;
   const image={};
   const node={querySelector(){return image},contains(candidate){return candidate===image}};
   image.parentElement=node;
   return node;
 }
 ${s.slice(bridgeStart,bridgeEnd)}
 return {build:buildBridge,replaceHero(){hero={isConnected:true};refreshGeometry()},
   replaceFooter(){footer=makeFooter()},breakMirror(){mirrorImage.parentElement=null},
   armReceipt(){cancelMirrorReceipt=()=>receiptCancels++;mirrorReceiptTimeout=11;},receiptState(){return {receiptCancels,mirrorDecodeTicket,mirrorReceiptTimeout,pending:!!cancelMirrorReceipt}},
   stats(){return {builds,observes,refreshes,captures,owned:bridgeSourceHero===hero}}};
`);
const ownership=makeBridge();
assert.equal(ownership.build(),true);
assert.equal(ownership.build(),true);
assert.deepEqual(ownership.stats(),{builds:1,observes:2,refreshes:2,captures:2,owned:true});
ownership.armReceipt();ownership.replaceHero();ownership.build();
assert.deepEqual(ownership.receiptState(),{receiptCancels:1,mirrorDecodeTicket:2,mirrorReceiptTimeout:0,pending:false});
assert.equal(ownership.stats().builds,2);
assert.equal(ownership.stats().owned,true);
ownership.replaceFooter();ownership.build();
assert.equal(ownership.stats().builds,3);
ownership.breakMirror();ownership.build();
assert.equal(ownership.stats().builds,4);

const hideStart=s.lastIndexOf("  addEventListener('pagehide'");
assert.ok(hideStart>=0);
const hideSource=s.slice(hideStart,s.lastIndexOf('}());'));
const makeLifecycle=new Function('idleSupported',`
 let scrollFrame,landingFrame,geometryFrame,mirrorCaptureFrame,activityTimer,mobileSettleTimer,
   desktopGuardRetryTimer,repairTimer,mirrorCaptureTimer,tailMaterializeTask,tailMaterializeScheduled,
   geometryObserver,sectionSettledObserver,handler,options;
 let observedGeometryOwners=[];
 let mirrorDecodeTicket=0,cancelMirrorReceipt=null,mirrorReceiptTimeout=0,receiptCancels=0;
 ${receiptSource}
 const cancelled=[],disconnected=[];
 const window=idleSupported?{requestIdleCallback(){},cancelIdleCallback(id){cancelled.push(['idle',id])}}:{};
 function cancelAnimationFrame(id){cancelled.push(['frame',id])}
 function clearTimeout(id){cancelled.push(['timer',id])}
 function addEventListener(type,fn,opts){if(type==='pagehide'){handler=fn;options=opts}}
 function seed(){
   [scrollFrame,landingFrame,geometryFrame,mirrorCaptureFrame,activityTimer,mobileSettleTimer,
    desktopGuardRetryTimer,repairTimer,mirrorCaptureTimer,tailMaterializeTask]=[1,2,3,4,5,6,7,8,9,10];
   tailMaterializeScheduled=true;
   cancelMirrorReceipt=()=>receiptCancels++;mirrorReceiptTimeout=11;
   geometryObserver={disconnect(){disconnected.push('resize')}};
   sectionSettledObserver={disconnect(){disconnected.push('mutation')}};
 }
 ${hideSource}
 return {seed,hide(){handler()},stats(){return {handles:[scrollFrame,landingFrame,geometryFrame,mirrorCaptureFrame,
  activityTimer,mobileSettleTimer,desktopGuardRetryTimer,repairTimer,mirrorCaptureTimer,tailMaterializeTask],
  tailMaterializeScheduled,geometryObserver,sectionSettledObserver,once:options?.once===true,
  cancelled:[...cancelled],disconnected:[...disconnected],receiptCancels,mirrorDecodeTicket,mirrorReceiptTimeout,pendingReceipt:!!cancelMirrorReceipt}}};
`);
for(const idleSupported of [true,false]){
 const lifecycle=makeLifecycle(idleSupported);
 for(let cycle=1;cycle<=2;cycle++){
   lifecycle.seed();lifecycle.hide();
   const state=lifecycle.stats();
   assert.deepEqual(state.handles,Array(10).fill(0));
   assert.equal(state.tailMaterializeScheduled,false);
   assert.equal(state.geometryObserver,null);
   assert.equal(state.sectionSettledObserver,null);
   assert.equal(state.once,false);
   assert.equal(state.cancelled.length,cycle*11);
   assert.deepEqual(state.cancelled[(cycle-1)*11],['timer',11]);
   assert.equal(state.receiptCancels,cycle);assert.equal(state.mirrorDecodeTicket,cycle);
   assert.equal(state.mirrorReceiptTimeout,0);assert.equal(state.pendingReceipt,false);
   assert.deepEqual(state.cancelled.at(-1),[idleSupported?'idle':'timer',10]);
   assert.equal(state.disconnected.length,cycle*2);
 }
}
console.log('R2384 native bridge owner replacement, reuse and repeated BFCache cancellation: PASS');

/* R2401: use the actual observer binding function, including BFCache reset. */
const obsStart=s.indexOf('  function observeGeometry()'),obsEnd=s.indexOf('  function removeBridge()',obsStart);
assert.ok(obsStart>=0&&obsEnd>obsStart);
const makeObservers=new Function(`
 let geometryObserver=null,sectionSettledObserver=null,observedGeometryOwners=[];
 let sourceHero={},bridge={},main={},footer={};
 let resizeCreates=0,mutationCreates=0,subscriptions=0,disconnects=0;
 const root={},window={ResizeObserver:true,MutationObserver:true};
 const document={body:{},getElementById:()=>main,querySelector:()=>footer};
 class ResizeObserver{constructor(){resizeCreates++}observe(){subscriptions++}disconnect(){disconnects++}}
 class MutationObserver{constructor(){mutationCreates++}observe(){}disconnect(){disconnects++}}
 function scheduleGeometryRefresh(){}
 ${s.slice(obsStart,obsEnd)}
 return {bind:observeGeometry,replaceMain(){main={}},reset(){
 geometryObserver.disconnect();sectionSettledObserver.disconnect();
 geometryObserver=sectionSettledObserver=null;observedGeometryOwners=[];
 },stats(){return {resizeCreates,mutationCreates,subscriptions,disconnects}}};
`);
const obs=makeObservers();
obs.bind();
for(let i=0;i<1000;i++)obs.bind();
assert.deepEqual(obs.stats(),{resizeCreates:1,mutationCreates:1,subscriptions:5,disconnects:0});
obs.replaceMain();obs.bind();
assert.deepEqual(obs.stats(),{resizeCreates:2,mutationCreates:2,subscriptions:10,disconnects:2});
obs.reset();obs.bind();
assert.deepEqual(obs.stats(),{resizeCreates:3,mutationCreates:3,subscriptions:15,disconnects:4});
console.log('R2401_LOOP_OBSERVER_REUSE_PASS 1000 repairs without observer recreation; owner replacement and BFCache verified');
