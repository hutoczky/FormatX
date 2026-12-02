'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('docs/scifi-ui/scripts/formatx-cinematic-archive-r1987.js','utf8');
assert.doesNotThrow(()=>new Function(src));
const start=src.indexOf('  class MAGScene {'),end=src.indexOf('  const sourceNames=',start);
assert.ok(start>=0&&end>start);
const make=new Function('quality','cubeGeometry','reactorGeometry','corridorRoomGeometry','panelGeometry','filamentTubeGeometry',src.slice(start,end)+'return MAGScene;');
const geometry=()=>new Float32Array(24);
const Scene=make('high',geometry,geometry,geometry,geometry,geometry);
Scene.prototype.programFor=()=>({program:1});
function fakeGL(failAt=0){
 let id=0,vao={prior:true},buffer={priorBuffer:true},created=0;
 const priorVao=vao,priorBuffer=buffer,layouts=new Map(),calls={pointer:0,draw:0,bind:0,deletedVao:0,deletedBuffer:0,deletedProgram:0};
 const gl={ARRAY_BUFFER:1,ARRAY_BUFFER_BINDING:2,VERTEX_ARRAY_BINDING:3,FLOAT:4,STATIC_DRAW:5,TRIANGLES:6,
 getParameter:p=>p===2?buffer:vao,
 createBuffer:()=>({id:++id}),bindBuffer:(_,b)=>{buffer=b;},bufferData(){},
 createVertexArray:()=>{created++;if(created===failAt)return null;const v={id:++id};layouts.set(v,[]);return v;},
 bindVertexArray:v=>{vao=v;calls.bind++;},
 enableVertexAttribArray(){},vertexAttribPointer:(i,n,t,z,stride,offset)=>{calls.pointer++;layouts.get(vao).push({i,n,stride,offset,buffer});},
 getUniformLocation:(_,name)=>name,uniform1f(){},uniform3fv(){},
 drawArrays:()=>calls.draw++,drawArraysInstanced:()=>calls.draw++,
 deleteVertexArray:()=>calls.deletedVao++,deleteBuffer:()=>calls.deletedBuffer++,deleteProgram:()=>calls.deletedProgram++};
 return {gl,calls,layouts,priorVao,priorBuffer,state:()=>({vao,buffer})};
}
let f=fakeGL(),s=new Scene(f.gl);
assert.equal(s.hologramGeometry,null,'no cache on initial scene construction');
assert.equal(s.meshVaos.size,6);assert.equal(f.calls.pointer,18);
assert.equal(f.state().vao,f.priorVao);assert.equal(f.state().buffer,f.priorBuffer);
for(const [mesh,vao] of s.meshVaos){const layout=f.layouts.get(vao);assert.equal(layout.length,3);for(const x of layout)assert.equal(x.buffer,mesh.buffer);assert.deepEqual(layout.map(x=>x.offset),[0,12,24]);}
const meshes=[s.box,s.room,s.reactor,s.panel,s.shadowPanel,s.filament];
for(let frame=0;frame<100;frame++){
 s.boundMesh=null;s.scalarCache.clear();s.vectorCache.clear();
 for(const mesh of meshes)s.mesh(mesh,[0,0,0],[1,1,1],[.2,.3,.4]);
}
assert.equal(f.calls.draw,600);assert.equal(f.calls.pointer,18);
assert.equal(s.attributeSetups,600);
let cacheClears=0;s.hologramGeometry={clear(){cacheClears++;}};
s.dispose();assert.equal(cacheClears,1);assert.equal(s.hologramGeometry,null);assert.equal(f.calls.deletedVao,6);assert.equal(f.calls.deletedBuffer,6);assert.equal(f.calls.deletedProgram,1);
f=fakeGL(4);assert.throws(()=>new Scene(f.gl),/VAO unavailable/);
assert.equal(f.calls.deletedVao,3);assert.equal(f.calls.deletedBuffer,6);assert.equal(f.calls.deletedProgram,1);
assert.equal(f.state().vao,f.priorVao);assert.equal(f.state().buffer,f.priorBuffer);
assert.ok(src.includes('gl.useProgram(this.program);this.boundMesh=null;'));
assert.ok(src.includes('gl.bindBuffer(gl.ARRAY_BUFFER,this.panel.buffer);'));
assert.ok(!src.includes('gl.bindVertexArray(this.vao)'));
console.log('R2355 six static VAOs: 18 one-time pointer definitions; zero repeated definitions across 600 draws; disposal and partial-failure recovery PASS');
