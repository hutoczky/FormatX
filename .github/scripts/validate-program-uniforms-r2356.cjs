'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('docs/scifi-ui/scripts/formatx-cinematic-archive-r1987.js','utf8');
assert.doesNotThrow(()=>new Function(src));
const a=src.indexOf('    scalar(name,value){'),b=src.indexOf('    programFor(gl){',a);
const methods=new Function('return ({'+src.slice(a,b).replace('    vector2(name,x,y){','    ,vector2(name,x,y){').replace('    vector3(name,value){','    ,vector3(name,value){')+'})')();
const glValues=new Map(),calls=[];
let active='archive';
const gl={uniform1f:(id,x)=>{calls.push([active,id,x]);glValues.set(active+':'+id,x);},
 uniform3fv:(id,v)=>{calls.push([active,id,...v]);glValues.set(active+':'+id,Array.from(v));}};
const make=()=>({gl,uniform:{uMobile:'mobile',uAspect:'aspect',uCamera:'camera',uPanel:'panel'},scalarCache:new Map(),vectorCache:new Map(),scalarWrites:0,scalarSkips:0,vectorWrites:0,vectorSkips:0});
let ctx=make();
const scalar=(n,v)=>methods.scalar.call(ctx,n,v),vector=(n,v)=>methods.vector3.call(ctx,n,v);
const cam=[.2,.3,.4];
for(let i=0;i<1000;i++){
 active='archive';scalar('uMobile',0);scalar('uAspect',16/9);vector('uCamera',cam);scalar('uPanel',1);
 active='core';gl.uniform1f('mobile',1);gl.uniform3fv('camera',[9,8,7]);
}
assert.equal(calls.filter(x=>x[0]==='archive').length,4);
assert.equal(ctx.scalarWrites,3);assert.equal(ctx.scalarSkips,2997);
assert.equal(ctx.vectorWrites,1);assert.equal(ctx.vectorSkips,999);
active='archive';cam[2]=.7;vector('uCamera',cam);scalar('uMobile',1);
assert.deepEqual(glValues.get('archive:camera'),[.2,.3,.7]);
assert.equal(glValues.get('archive:mobile'),1);
assert.deepEqual(glValues.get('core:camera'),[9,8,7]);
ctx=make();scalar('uMobile',1);vector('uCamera',cam);
assert.equal(ctx.scalarWrites,1);assert.equal(ctx.vectorWrites,1);
const render=src.slice(src.indexOf('    render(frame){'),src.indexOf('    dispose(){'));
assert.ok(!render.includes('scalarCache.clear()'));assert.ok(!render.includes('vectorCache.clear()'));
assert.ok(render.includes('this.scalarWrites=0;this.scalarSkips=0;'));
assert.ok(render.includes('this.vectorWrites=0;this.vectorSkips=0;'));
for(const n of ['uCamera','uArchiveCameraAngles','uReactorRingScale','uReactorRingVisibility','uReactorAxisX','uReactorAxisY','uReactorOpening'])assert.ok(render.includes("this.vector3('"+n+"'"),n);
assert.ok(src.includes("this.scalar('uPanel',mesh===this.panel?1:0);"));
assert.ok(src.includes('this.scalarCache.clear();this.vectorCache.clear();gl.deleteProgram(this.program);'));
console.log('R2356 isolated program uniforms: 4 initial uploads, 3996 unchanged uploads avoided across 1000 frames; mutations and new program initialization PASS');

// R2654: explicitly exercise the new vec2 method in the same independent
// program-state harness. A different program may use the same uniform names.
{
 const ctx=make();ctx.uniform.uRoomEnergy='room';
 ctx.gl.uniform2f=(id,x,y)=>{calls.push([active,id,x,y]);glValues.set(active+':'+id,[x,y]);};
 active='archive';
 const before=calls.length;
 for(let i=0;i<1000;i++){
   active='archive';methods.vector2.call(ctx,'uRoomEnergy',.25,.5);
   active='core';gl.uniform2f('room',.75,1);
 }
 assert.equal(calls.slice(before).filter(x=>x[0]==='archive').length,1);
 assert.equal(ctx.vectorWrites,1);assert.equal(ctx.vectorSkips,999);
 assert.deepEqual(glValues.get('archive:room'),[.25,.5]);
 assert.deepEqual(glValues.get('core:room'),[.75,1]);
 active='archive';methods.vector2.call(ctx,'uRoomEnergy',.25,.75);
 assert.deepEqual(glValues.get('archive:room'),[.25,.75]);
 ctx.vectorCache.clear();methods.vector2.call(ctx,'uRoomEnergy',.25,.75);
 assert.equal(ctx.vectorWrites,3);
 console.log('R2654 vec2 isolated program state: PASS 1000 frames, 999 redundant archive uploads avoided, external program and invalidation retained');
}
