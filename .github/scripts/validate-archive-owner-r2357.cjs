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
