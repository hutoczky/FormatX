'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('docs/scifi-ui/scripts/formatx-mobile-render-governor-r426.js','utf8');
assert.doesNotThrow(()=>new Function(src));
function make(){
 const root={dataset:{fxCoreReal3d:'ready-v69'}},listeners=new Map(),docListeners=new Map(),timers=new Map();
 let observer,seq=0,draws=0,now=0;
 const doc={documentElement:root,hidden:false,addEventListener:(n,f)=>docListeners.set(n,f)};
 class MO{constructor(f){observer=f;}observe(target,options){assert.deepEqual(options.attributeFilter,['data-fx-archive-dock']);}}
 const win={FormatXCoreMobileV69:{requestRender:n=>{draws+=n;}}};
 new Function('document','window','matchMedia','performance','setTimeout','clearTimeout','requestAnimationFrame','addEventListener','MutationObserver',src)(doc,win,()=>({matches:true}),{now:()=>now},(f,ms)=>{timers.set(++seq,{f,ms});return seq;},i=>timers.delete(i),f=>{f();return 1;},(n,f)=>listeners.set(n,f),MO);
 return {root,draws:()=>draws,timers:()=>timers.size,dock:v=>{root.dataset.fxArchiveDock=v;observer();},
 scroll:()=>listeners.get('scroll')(),hide:v=>{doc.hidden=v;docListeners.get('visibilitychange')();},
 sweep:()=>listeners.get('formatx:coresurfacesweep')({detail:{phase:'start',duration:1160}}),
 flush:()=>{now+=2000;for(const [i,t] of [...timers]){timers.delete(i);t.f();}}};
}
let t=make();assert.equal(t.root.dataset.fxReferenceMotionPaused,'true');
t.dock('active');assert.equal(t.root.dataset.fxReferenceMotionPaused,'false');assert.equal(t.draws(),1);
for(let i=0;i<100;i++)t.scroll();
assert.equal(t.draws(),1);assert.equal(t.timers(),0);assert.equal(t.root.dataset.fxReferenceMotionPaused,'false');
t.sweep();t.flush();assert.equal(t.root.dataset.fxReferenceMotionPaused,'false');
t.hide(true);assert.equal(t.root.dataset.fxReferenceMotionPaused,'true');
t.hide(false);assert.equal(t.root.dataset.fxReferenceMotionPaused,'false');
t.dock('home');assert.equal(t.root.dataset.fxReferenceMotionPaused,'true');
const before=t.draws();t.scroll();assert.equal(t.draws(),before);
t=make();t.sweep();assert.equal(t.root.dataset.fxReferenceMotionPaused,'false');t.flush();assert.equal(t.root.dataset.fxReferenceMotionPaused,'true');
const loader=fs.readFileSync('docs/scifi-ui/scripts/formatx-current-mag-loader-r422.js','utf8');
assert.ok(loader.includes('r1723-organism-settle-r2357-archive-owner'));
for(const p of ["docs/scifi-ui/scripts/formatx-motion-runtime-loader-r239.js","docs/scifi-ui/scripts/formatx-p0-motion-scheduler-r490.js","docs/scifi-ui/index.html","billing-worker/src/production-content-entry.js"])assert.ok(fs.readFileSync(p,'utf8').includes('r2352-settled-frame-r2357-archive-owner'));
console.log('R2357 archive ownership, 100 passive scrolls, background and home idle: PASS');

 // R2582: real governor under repeated passive input and changing sweep deadline.
{
 const root={dataset:null},values={fxCoreReal3d:'ready-v69'},listeners=new Map(),docListeners=new Map(),timers=new Map();
 let writes=0,created=0,cancelled=0,now=0,id=0,draws=0,observe;
 root.dataset=new Proxy(values,{set(o,k,v){writes++;o[k]=v;return true;}});
 const doc={documentElement:root,hidden:false,addEventListener:(n,f)=>docListeners.set(n,f)};
 class MO{constructor(f){observe=f;}observe(){}}
 const core={requestRender:n=>{draws+=n;}};
 new Function('document','window','matchMedia','performance','setTimeout','clearTimeout','requestAnimationFrame','addEventListener','MutationObserver',src)(doc,{FormatXCoreMobileV69:core},()=>({matches:true}),{now:()=>now},(f,ms)=>{created++;timers.set(++id,{f,due:now+ms});return id;},n=>{if(timers.delete(n))cancelled++;},f=>{f();return 1;},(n,f)=>listeners.set(n,f),MO);
 const advance=ms=>{now+=ms;for(const [n,t] of [...timers])if(t.due<=now){timers.delete(n);t.f();}};
 const scroll=()=>listeners.get('scroll')();
 const sweep=()=>listeners.get('formatx:coresurfacesweep')({detail:{phase:'start',duration:1160}});
 root.dataset.fxArchiveDock='active';observe();
 const baseline=writes,baseDraws=draws,baseCreated=created;
 for(let i=0;i<10000;i++)scroll();
 assert.equal(writes,baseline);assert.equal(draws,baseDraws);assert.equal(created,baseCreated);
 root.dataset.fxArchiveDock='home';observe();
 sweep();scroll();
 const hold=created,cancel=cancelled;
 for(let i=0;i<10000;i++)scroll();
 assert.equal(created,hold);assert.equal(cancelled,cancel);assert.equal(timers.size,1);
 advance(600);sweep();scroll();
 assert.equal(timers.size,1);
 const renewed=[...timers.values()][0].due;
 assert.equal(renewed,1880);
 advance(1279);assert.equal(values.fxReferenceMotionPaused,'false');
 advance(1);assert.equal(values.fxReferenceMotionPaused,'true');assert.equal(timers.size,0);
 sweep();scroll();root.dataset.fxArchiveDock='active';observe();
 assert.equal(timers.size,0);assert.equal(values.fxReferenceMotionPaused,'false');
 console.log('R2582 governor: PASS 20000 passive events; zero repeated archive writes or timer replacements; exact renewed sweep deadline');
}
