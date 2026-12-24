'use strict';
// Independently freeze R2809 and compare the new R2845 contract in all
// eight native profiles, preserving every non-filament bit and vertex count.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto'),path=require('node:path');
const oldSculpt=require('./fixtures/mag-geometry-r2809-unified.cjs');
const oldLegacy=require('./fixtures/mag-geometry-r2514.cjs');
const newSculpt=require('./fixtures/mag-geometry-r2845-luminous.cjs');
const dir=path.resolve(__dirname,'../../docs/scifi-ui/scripts');
const renderer=fs.readFileSync(path.join(dir,'formatx-crystal-organism-r326.js'),'utf8'),worker=fs.readFileSync(path.join(dir,'formatx-native-geometry-worker-r2828.js'),'utf8');
const helpers=renderer.slice(renderer.indexOf('  function normalize(vector)'),renderer.indexOf('\n  /* One closed topology'));
const geom=renderer.slice(renderer.indexOf('  function* buildOrganismGeometrySteps('),renderer.indexOf('\n  // R2539: uniforms'));
assert.ok(worker.includes(helpers)&&worker.includes(geom));
const profiles=[{mobile:false,constrained:false,constrainedMobile:false,software:false,sculptedTrial:false,unifiedGeometry:false},{mobile:false,constrained:false,constrainedMobile:false,software:true,sculptedTrial:false,unifiedGeometry:false},{mobile:false,constrained:false,constrainedMobile:false,software:false,sculptedTrial:true,unifiedGeometry:true},{mobile:false,constrained:false,constrainedMobile:false,software:true,sculptedTrial:true,unifiedGeometry:true},{mobile:false,constrained:true,constrainedMobile:false,software:false,sculptedTrial:true,unifiedGeometry:true},{mobile:true,constrained:false,constrainedMobile:false,software:false,sculptedTrial:false,unifiedGeometry:false},{mobile:true,constrained:true,constrainedMobile:true,software:false,sculptedTrial:false,unifiedGeometry:false},{mobile:true,constrained:true,constrainedMobile:true,software:true,sculptedTrial:false,unifiedGeometry:false}];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const hash=x=>crypto.createHash('sha256').update(Buffer.from(x.buffer,x.byteOffset,x.byteLength)).digest('hex');
const hashes=g=>Array.from(g.arrays,hash);
const bits=g=>Array.from(g.arrays,x=>new Uint32Array(x.buffer,x.byteOffset,x.length));
function fixture(fn,c){return fn(c.mobile,c.constrained,c.constrainedMobile,false,clamp)(c.software,c.sculptedTrial,c.unifiedGeometry);}
for(const c of profiles){
 const context={performance,Math,Float32Array,console,...c,auditMode:false,clamp};vm.createContext(context);
 const actual=vm.runInContext(helpers+'\n'+geom+'\n(()=>{const it=buildOrganismGeometrySteps(software,sculptedTrial,unifiedGeometry);let s;do{s=it.next();}while(!s.done);return s.value;})()',context);
 const prior=fixture(c.sculptedTrial?oldSculpt:oldLegacy,c),expected=c.unifiedGeometry?fixture(newSculpt,c):prior;
 assert.equal(actual.count,prior.count);assert.equal(actual.topology,prior.topology);assert.deepEqual(Array.from(actual.sizes),Array.from(prior.sizes));
 assert.deepEqual(hashes(actual),hashes(expected),'independent expected renderer bytes '+JSON.stringify(c));
 let msg,transfers;const w={performance,Math,Float32Array,console,self:{postMessage(o,t){msg=o;transfers=t;}}};vm.createContext(w);vm.runInContext(worker,w);w.self.onmessage({data:c});assert.ok(msg&&!msg.error);assert.deepEqual(hashes(actual),hashes(msg.geometry));assert.equal(transfers.length,7);
 const a=bits(prior),b=bits(actual);let changed=0,affected=0;
 for(let i=0;i<actual.count;i++){let any=false;const f=prior.arrays[6][i],allowed=c.unifiedGeometry&&f>10.3&&f<10.6;
  for(let k=0;k<7;k++)for(let j=0;j<prior.sizes[k];j++){const n=i*prior.sizes[k]+j;assert.ok(Number.isFinite(actual.arrays[k][n]));if(a[k][n]!==b[k][n]){assert.ok(allowed&&k<5,'unexpected non-filament bit change at '+JSON.stringify({c,i,k,f}));changed++;any=true;}}
  if(any){affected++;const n=Math.hypot(...actual.arrays[3].subarray(i*3,i*3+3));assert.ok(n>.9999&&n<1.0001);}
 }
 assert.ok(c.unifiedGeometry?changed>0:changed===0);
 console.log('R2845_FROZEN_SCOPE_AND_WORKER_PASS',JSON.stringify({c,count:actual.count,affected,changed}));
}
