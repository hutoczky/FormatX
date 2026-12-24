const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync(require('node:path').resolve(__dirname,'../../docs/scifi-ui/scripts/formatx-live-os-core.js'),'utf8');
const code=source.slice(source.indexOf('  async function measureFrames('),source.indexOf('  function webglInfo()'));
async function run(intervals,timeout,abortAt){
 let raf=null,onTimer=null,rafCancelled=0,timerClear=0,time=0;
 const ctrl=new AbortController();
 const ctx={requestAnimationFrame:cb=>{raf=cb;return 1},cancelAnimationFrame:()=>{raf=null;rafCancelled++},setTimeout:(cb,ms)=>{assert.equal(ms,20000);onTimer=cb;return 2},clearTimeout:()=>{onTimer=null;timerClear++}};
 const f=vm.runInNewContext(code+'\nmeasureFrames',ctx);
 const pending=f(48,ctrl.signal);let i=0;
 for(const n of intervals){const cb=raf;assert.ok(cb);raf=null;time+=n;cb(time);if(++i===abortAt){ctrl.abort();break}}
 if(timeout){assert.ok(onTimer);onTimer()}const result=await pending;
 assert.equal(raf,null);assert.equal(onTimer,null);assert.equal(rafCancelled,1);assert.equal(timerClear,1);return result;
}
(async()=>{
 let r=await run([0,...Array(48).fill(16)],false);assert.equal(r.samples,44);assert.equal(r.median,16);assert.equal(r.p95,16);assert.equal(r.fps,62.5);
 r=await run([0,...Array(12).fill(1300)],true);assert.equal(r.samples,8);assert.equal(r.median,1300);assert.equal(r.p95,1300);assert.equal(r.fps,1000/1300);
 r=await run([0,100,100,100,100],true);assert.equal(r,null);
 r=await run([0,10],false,2);assert.equal(r,null);
 console.log('R2882 exact sampler: full 48 intervals, bounded measured partial sample, no invented FPS, superseded cleanup PASS');
})().catch(e=>{console.error(e);process.exit(1)});
