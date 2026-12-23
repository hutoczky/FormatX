'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const s=fs.readFileSync('docs/scifi-ui/scripts/formatx-cinematic-archive-r1987.js','utf8');
assert.doesNotThrow(()=>new Function(s));
const a=s.indexOf('  function samePaintedSelection('),b=s.indexOf('  function update(){',a);
const make=new Function(`
 let current={s:{key:'diagnostics'},progress:.43,travel:.2},lastPaintedSelection=null,transitAckTimer=0;
 let disposed=false,archiveActive=true,lastRenderedGate=true,software=true,requests=0,id=0;
 const jobs=new Map(),document={hidden:false},reduced={matches:false},root={dataset:{}};
 const softwareMagRenderer=()=>software,mobile=()=>true,transitNeedsFrame=()=>true,setData=()=>{};
 const requestArchiveFrame=()=>requests++;
 const setTimeout=fn=>{jobs.set(++id,fn);return id;},clearTimeout=i=>jobs.delete(i);
 ${s.slice(a,b)}
 return {arm:armTransitAck,cancel:cancelTransitAck,paint:()=>{lastPaintedSelection={...current};},
  change:()=>{current={...current,s:{key:'network'}};},hide:()=>document.hidden=true,
  pause:()=>root.dataset.fxReferenceMotionPaused='true',hardware:()=>software=false,
  step:()=>{for(const [id,fn] of [...jobs]){jobs.delete(id);fn();}},
  stats:()=>[requests,jobs.size]};
`);
let t=make();t.arm();t.step();t.step();t.step();t.step();assert.deepEqual(t.stats(),[2,0]);
t=make();t.arm();t.paint();t.step();assert.deepEqual(t.stats(),[0,0]);
t=make();t.arm();t.step();t.paint();t.step();assert.deepEqual(t.stats(),[1,0]);
for(const method of ['change','hide','pause','cancel']){t=make();t.arm();t[method]();t.step();assert.deepEqual(t.stats(),[0,0]);}
t=make();t.hardware();t.arm();assert.deepEqual(t.stats(),[0,0]);
assert.ok(s.includes('lastPaintedSelection=current;'));
assert.ok(s.includes('cancelTransitAck();lastPaintedSelection=null;'));
// R2694: exercise the actual registered draw callback, including retirement
// between failure and its queued recovery. A stale renderer must not close
// a newer generation's original HTML or GPU resources.
{
 const start=s.indexOf('      drawPass=frame=>{'),end=s.indexOf('      // R2675: the core may dispose',start);
 assert.ok(start>=0&&end>start,'draw callback bounds');
 const run=new Function('mode',`
 let disposed=false,drawPass,stops=0,cancels=0,renders=0;
 const api={},replacement={},frame={},root={dataset:{}},jobs=[];
 let registeredApi=api;
 const fault=new Error('fixture render failure');
 const nativeScene={render(value){if(value!==frame)throw Error('wrong frame');renders++;if(mode!=='success')throw fault;}};
 const ensureNativeScene=()=>nativeScene;
 const setData=(node,name,value)=>node.dataset[name]=value;
 const cancelTransitAck=()=>cancels++;
 const queueMicrotask=fn=>jobs.push(fn);
 const stop=()=>{stops++;disposed=true;};
 `+s.slice(start,end)+`
 let sameError=false;
 try{drawPass(frame);}catch(error){sameError=error===fault;}
 const queued=jobs.length;
 if(mode==='retired')registeredApi=replacement;
 if(mode==='detached')registeredApi=null;
 if(mode==='disposed')disposed=true;
 for(const fn of jobs){fn();fn();}
 return {renders,cancels,stops,queued,sameError,error:root.dataset.fxArchiveError||null};
 `);
 const cases=[
 ['success',0,0,false],
 ['current',1,1,true],
 ['retired',1,0,true],
 ['detached',1,0,true],
 ['disposed',1,0,true]
 ];
 for(const [mode,cancels,stops,sameError] of cases){
  assert.deepEqual(run(mode),{renders:1,cancels,stops,queued:cancels,sameError,error:sameError?'fixture render failure':null},mode);
 }
 console.log('R2694 actual draw failure recovery: PASS '+cases.length+' scenarios');
}
assert.ok(fs.readFileSync('docs/production-revision.txt','utf8').includes('archive_transit_delivery_revision=20261128-r2348-transit-ack'));
console.log('R2348 bounded transit acknowledgement, cancellation and renderer failure recovery: PASS');

 // R2350: validate the actual script src, not a suffix anywhere in HTML.
 const html=fs.readFileSync('docs/scifi-ui/index.html','utf8');
 const workerSource=fs.readFileSync('billing-worker/src/production-content-entry.js','utf8');
 const archiveTags=x=>[...x.matchAll(/<script\b[^>]*\bsrc="[^"]*formatx-cinematic-archive-r1987\.js\?v=([^"]+)"[^>]*>/g)];
 const revision=s.match(/const VERSION='([^']+)'/)[1];
 const required=revision.slice(revision.lastIndexOf('-r2348-')+1);
 assert.ok(required.startsWith('r2348-transit-ack-r2350-delivery'));
 const verify=x=>{const tags=archiveTags(x);assert.equal(tags.length,1);assert.ok(tags[0][1].endsWith(required),'archive script cache key must match runtime');};
 verify(html);
 const begin=workerSource.indexOf('function cacheBustR502Runtime(html)'),end=workerSource.indexOf('function escapeAttribute',begin);
 assert.ok(begin>=0&&end>begin);
 const rewrite=new Function(workerSource.slice(begin,end)+'return cacheBustR502Runtime;')();
 verify(rewrite(html));
 console.log('R2350 exact archive script cache identity and Worker rewrite: PASS');
