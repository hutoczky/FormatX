'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const s=fs.readFileSync('docs/scifi-ui/scripts/formatx-cinematic-archive-r1987.js','utf8');
assert.doesNotThrow(()=>new Function(s));
const a=s.indexOf('    vector3(name,value){'),b=s.indexOf('    programFor(gl){',a);
const vector3=new Function('return ({'+s.slice(a,b)+'}).vector3')();
const calls=[];
const ctx={vectorCache:new Map(),vectorWrites:0,vectorSkips:0,uniform:{uOffset:1,uScale:2,uColor:3},gl:{uniform3fv:(id,v)=>calls.push([id,...v])}};
const v=(name,value)=>vector3.call(ctx,name,value);
const color=[.23,.32,.39];
for(let i=0;i<1000;i++){
 v('uOffset',[i,2,3]);v('uScale',[1,2,3]);v('uColor',color);
}
assert.equal(ctx.vectorWrites,1002);assert.equal(ctx.vectorSkips,1998);
color[2]=.44;v('uColor',color);assert.deepEqual(calls.at(-1),[3,.23,.32,.44]);
v('uScale',new Float32Array([1,2,3]));assert.equal(ctx.vectorSkips,1999);
ctx.vectorCache.clear();v('uScale',[1,2,3]);assert.deepEqual(calls.at(-1),[2,1,2,3]);
assert.equal(ctx.vectorWrites,1004);
assert.ok(s.includes('this.vectorWrites=0;this.vectorSkips=0;'));
assert.ok(!s.includes('this.vectorCache.clear();this.vectorWrites=0;'));
assert.ok(s.includes("this.vector3('uOffset',pos);this.vector3('uScale',size);this.vector3('uColor',color);"));
console.log('R2334 vector uniform submission: PASS; repeated uploads eliminated without changing values');


 // R2652: exact state at each draw boundary, including signed zero.
 {
 const a=s.indexOf('    vector2(name,x,y){'),b=s.indexOf('    // R2334:',a);
 assert.ok(a>=0&&b>a);
 const vector2=new Function('return ({'+s.slice(a,b)+'}).vector2')();
 const state=new Map(),expected=new Map(),calls=[];
 const ctx={vectorCache:new Map(),vectorWrites:0,vectorSkips:0,
   uniform:{uRoomEnergy:1,uRoomCoreState:2,uTypeTransfer:3},
   gl:{uniform2f:(id,x,y)=>{calls.push([id,x,y]);state.set(id,[x,y]);}}};
 const write=(name,x,y)=>{
   expected.set(ctx.uniform[name],[x,y]);
   vector2.call(ctx,name,x,y);
   for(const [id,pair] of expected){
     const actual=state.get(id);
     assert.ok(Object.is(actual[0],pair[0])&&Object.is(actual[1],pair[1]));
   }
 };
 for(let i=0;i<1000;i++){
   write('uRoomEnergy',.25,.5);write('uRoomCoreState',.8,.2);
   write('uTypeTransfer',0,0);
 }
 assert.equal(ctx.vectorWrites,3);assert.equal(ctx.vectorSkips,2997);
 const values=[0,.25,.5,1,-0,-.25,NaN];
 for(const x of values)for(const y of values){
   write('uRoomEnergy',x,y);write('uRoomEnergy',x,y);
 }
 const before=ctx.vectorWrites;
 write('uTypeTransfer',.4,.7);write('uTypeTransfer',0,0);
 assert.equal(ctx.vectorWrites,before+2);
 write('uTypeTransfer',-0,0);assert.equal(ctx.vectorWrites,before+3);
 ctx.vectorCache.clear();write('uTypeTransfer',-0,0);
 assert.equal(ctx.vectorWrites,before+4);
 assert.equal(ctx.vectorWrites,calls.length);
 assert.ok(!s.includes('gl.uniform2fv(this.uniform.uRoomEnergy'));
 assert.ok(!s.includes('gl.uniform2fv(this.uniform.uRoomCoreState'));
 assert.ok(!s.includes('gl.uniform2fv(this.uniform.uTypeTransfer'));
 assert.ok(!s.includes('gl.uniform2f(this.uniform.uTypeTransfer'));
 assert.ok(s.includes('this.meshVaos.clear();this.scalarCache.clear();this.vectorCache.clear();gl.deleteProgram(this.program);'));
 console.log('R2652 exact vec2 uniform cache: PASS 3000 steady updates -> 3 uploads; 49 value pairs, transitions, signed zero, cache reset');
 }
