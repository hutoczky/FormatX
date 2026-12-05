'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const engine=fs.readFileSync('docs/scifi-ui/scripts/formatx-mag-genesis-three-r1280.js','utf8');
const birth=fs.readFileSync('docs/scifi-ui/scripts/formatx-mag-birth-live-r533.js','utf8');
assert.doesNotThrow(()=>new Function(engine));assert.doesNotThrow(()=>new Function(birth));
const a=engine.indexOf('    studioPixelRatio('),b=engine.indexOf('    resize(){',a);
const c=engine.indexOf('    updateStudioCadence('),d=engine.indexOf('    targetWorld(){',c);
assert.ok(a>=0&&b>a&&c>=0&&d>c);
const make=new Function('navigator','document','devicePixelRatio','return ({'+engine.slice(a,b)+','+engine.slice(c,d)+'})');
const e=Object.assign(make({webdriver:false},{hidden:false},1),{studioHardware:true,mobileRender:false,maxRenderSize:8192,width:3840,height:2160,resize(){}});
assert.equal(e.studioPixelRatio(3840,2160,1),1);
let t=0;e.updateStudioCadence(t);
for(let i=0;i<4;i++)e.updateStudioCadence(t+=33);
assert.equal(e.studioScale,.88);
for(let i=0;i<80;i++)e.updateStudioCadence(t+=33);
assert.equal(e.studioScale,.5);
assert.equal(e.studioPixelRatio(3840,2160,1),.5);
for(let i=0;i<45;i++)e.updateStudioCadence(t+=16.666);
assert.ok(e.studioScale>.5);
const cadence=birth.match(/const particleCadence=([^;]+);/)[1];
const gate=new Function('softwareFallbackActive','return '+cadence);
assert.equal(gate(false),0);assert.equal(gate(true),125);
console.log('R2327 display cadence and UHD/FHD adaptive rendering: PASS');

 // R2581: completed film cannot recreate GPU/canvas or perform layout work.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-mag-birth-live-r533.js','utf8');
 for(const [a,b,name] of [
  ['  function syncTarget(force=false) {','  function setStageOpacity(','syncTarget'],
  ['  function startR649Fallback(){','  function ensureThreeOwner(){','startR649Fallback'],
  ['  function ensureThreeOwner(){','  function sizeCanvas() {','ensureThreeOwner'],
  ['  function sizeCanvas() {','  function ', 'sizeCanvas']
 ]){
   const start=source.indexOf(a),end=source.indexOf(b,start+a.length);
   assert.ok(start>=0&&end>start,name);
   // All other globals are deliberately absent. Any access after completion
   // would throw, proving the guard precedes layout, canvas and GPU work.
   const run=new Function('finished',source.slice(start,end)+'\nreturn '+name+';')(true);
   assert.equal(run(true),undefined);
 }
 const start=source.indexOf('  // R2581: the cinematic is a one-shot owner.');
 const end=source.indexOf('  start();',start);
 assert.ok(start>=0&&end>start);
 const simulate=new Function(source.slice(start,end).replace(/^  /gm,'  ')+'');
 // Validate actual listener callbacks in a mock event target and abort scope.
 const run=new Function('register','document','skip','interactionOptions','interactionController','setTimeout','clearTimeout','semanticInteraction','locateStage','syncTarget','sizeCanvas','finish','window','addEventListener',
   'let orientationTimer=0,coreApi=null;'+source.slice(start,end)+'return ()=>orientationTimer;');
 let id=0,reads=0,sizes=0;const listeners=[],timers=new Map(),signal={};
 const register=(type,fn,opts)=>listeners.push({type,fn,opts});
 const get=run(register,{addEventListener:register},{addEventListener:register},{passive:true,signal},{signal},fn=>{timers.set(++id,fn);return id;},n=>timers.delete(n),()=>{},()=>{},()=>reads++,()=>sizes++,()=>{},{},register);
 assert.equal(listeners.length,6);
 assert.ok(listeners.every(x=>x.opts.signal===signal));
 const event=type=>listeners.find(x=>x.type===type).fn();
 event('resize');assert.equal(sizes,1);assert.equal(reads,0);
 for(let i=0;i<100;i++)event('orientationchange');
 assert.equal(timers.size,1);assert.ok(get()>0);
 const cb=timers.get(get());timers.delete(get());cb();assert.equal(reads,1);assert.equal(get(),0);
 assert.ok(source.includes('clearTimeout(orientationTimer);orientationTimer=0;'));
 assert.ok(source.includes('filmRendererPromise=null;\n          if(finished)return;'));
 console.log('R2581 intro teardown: PASS four stale entry points, six scoped listeners, 100 orientation events coalesced');
}
