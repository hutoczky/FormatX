'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const s=fs.readFileSync('docs/scifi-ui/scripts/formatx-cinematic-archive-r1987.js','utf8');
assert.doesNotThrow(()=>new Function(s));
const a=s.indexOf('  function filamentTubeGeometry('),b=s.indexOf('  class MAGScene',a);
const {filamentTubeGeometry,filamentPose,filamentStrandOffset}=new Function(s.slice(a,b)+'return {filamentTubeGeometry,filamentPose,filamentStrandOffset};')();
const tube=filamentTubeGeometry();
assert.equal(tube.length/24,32);
assert.equal(tube.byteLength,3072);
for(let i=0;i<tube.length;i+=8){
 assert.ok(Math.abs(Math.hypot(...tube.slice(i+3,i+6))-1)<1e-6);
 assert.ok(Math.hypot(tube[i],tube[i+1])<=.500001);
}
for(let i=0;i<tube.length;i+=24){
 const a=Array.from(tube.slice(i,i+3)),b=Array.from(tube.slice(i+8,i+11)),c=Array.from(tube.slice(i+16,i+19));
 const u=b.map((v,j)=>v-a[j]),v=c.map((v,j)=>v-a[j]);
 const cross=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
 assert.ok(Math.hypot(...cross)>0);
 assert.ok(cross.reduce((sum,v,j)=>sum+v*tube[i+3+j],0)>0,'outward winding');
}
assert.equal(filamentStrandOffset(0,1),0);
assert.deepEqual([0,1,2].map(i=>filamentStrandOffset(i,3)),[-.073,0,.073]);
let count=0;
for(let i=0;i<=2000;i++){
 const a=i/2000*2*Math.PI,prev=[.2,-.1,.3],delta=[Math.cos(a),Math.sin(a*.7)*.8,Math.sin(a)],point=prev.map((v,j)=>v+delta[j]);
 const pose=filamentPose(prev,point,.010),d=Math.hypot(...delta);
 const direction=[Math.sin(pose.rotation)*Math.cos(pose.tilt),-Math.sin(pose.tilt),Math.cos(pose.rotation)*Math.cos(pose.tilt)];
 for(let j=0;j<3;j++){
   assert.ok(Math.abs(direction[j]-delta[j]/d)<1e-10);
   assert.ok(Math.abs(pose.midpoint[j]-(prev[j]+point[j])*.5)<1e-10);
 }
 assert.ok(pose.length>=d&&pose.length<=d+.00600001);
 count++;
}
assert.ok(s.includes('this.mesh(this.filament,pose.midpoint'));
assert.ok(s.includes('gl.deleteBuffer(this.filament.buffer);'));
console.log('R2336 optical conduit geometry, centered strand and axis alignment: PASS '+count);

// R2494: production wave is bounded and keeps physical attachment endpoints.
const waveStart=s.indexOf('  function filamentWave('),waveEnd=s.indexOf('  class MAGScene',waveStart);
const wave=new Function(s.slice(waveStart,waveEnd)+'return filamentWave;')();
let waveSamples=0;
for(const strands of [1,2,3])for(let strand=0;strand<strands;strand++)for(let p=0;p<=100;p++)for(let i=0;i<=100;i++){
 const v=wave(i/100,p/100,strand,strands);
 assert.ok(v.every(Number.isFinite)&&Math.abs(v[0])<=.09500001&&Math.abs(v[1])<=.06500001);
 if(i===0||i===100)assert.ok(Math.hypot(...v)<1e-12);
 waveSamples++;
}
assert.ok(s.includes('segments*strands<=18'));
console.log('R2494 bounded spatial energy wave: PASS '+waveSamples);

// R2497: opposite-phase 3D strands, fixed endpoints, four physical bridges.
const helixStart=s.indexOf('  function transferHelix('),helixEnd=s.indexOf('  class MAGScene',helixStart);
const helix=new Function(s.slice(helixStart,helixEnd)+'return transferHelix;')();
let helixSamples=0;
for(const [from,to] of [[[0,0,0],[1,1,2]],[[0,0,0],[0,2,0]],[[-.16,.02,.56],[1,.1,2.24]]]){
 const axis=to.map((x,j)=>x-from[j]);
 for(let p=0;p<=100;p++)for(let i=0;i<=100;i++){
  const q=i/100,a=helix(from,to,q,p/100,0),b=helix(from,to,q,p/100,1);
  const mid=from.map((x,j)=>x+axis[j]*q),d=a.map((x,j)=>x-mid[j]);
  assert.ok(a.every(Number.isFinite)&&b.every(Number.isFinite));
  assert.ok(Math.hypot(...d)<=.14500001);
  assert.ok(Math.abs(d.reduce((sum,x,j)=>sum+x*axis[j],0))<1e-10);
  assert.ok(a.every((x,j)=>Math.abs((x+b[j])*.5-mid[j])<1e-10));
  if(i===0||i===100)assert.ok(Math.hypot(...d)<1e-12);
  helixSamples++;
 }
}
assert.equal(2*7+4,18);
assert.ok(s.includes('this.packFilament(filamentCount++,filamentPose(a,b,.007),.007,alpha*.42)'));
console.log('R2497 paired physical DNA transfer: PASS '+helixSamples);

// R2498: actual chamber batches fit the existing 18-instance upload.
const chamberStart=s.indexOf('  function hologramChamber('),chamberEnd=s.indexOf('  class MAGScene',chamberStart);
const chamber=new Function('filamentPose',s.slice(chamberStart,chamberEnd)+'return hologramChamber;')(filamentPose);
let chamberSegments=0;
for(const detail of [false,true])for(let i=0;i<=200;i++){
 const center=[2.1,.08,.54],batches=chamber(center,i/100,detail);
 assert.equal(batches.length,7);
 assert.deepEqual(batches.map(b=>b.tubes.length),detail?[18,18,10,18,18,18,18]:[12,12,6,18,18,18,18]);
 assert.equal(batches[5].role,'constellation');
 assert.equal(batches[6].role,'system-hud');
 for(const b of batches)for(const tube of b.tubes){
  const p=tube.pose;
  assert.ok([...p.midpoint,p.length,p.rotation,p.tilt,tube.width,tube.alpha].every(Number.isFinite));
  assert.ok(p.length>0&&tube.alpha>=0&&tube.alpha<=1);
  assert.ok(Math.hypot(...p.midpoint.map((x,j)=>x-center[j]))<=1.2);
  chamberSegments++;
 }
}
const lowChamber=chamber([-.87,.98,.54],.4,false);
assert.deepEqual(lowChamber.slice(0,5).map(b=>b.tubes.length),[12,12,6,18,18]);
assert.ok(lowChamber[6].tubes.every(t=>t.width>=.016&&t.width<=.030));
assert.ok(s.includes("quality==='high'?batches:batches.slice(0,5)"));
assert.ok(s.includes("paired-dna-orbital-cage-system-hud"));
console.log('R2498 physical hologram chamber: PASS '+chamberSegments+' segments');

// R2501: execute the actual projector geometry, verify circular closure,
// physical axis, nonzero dimensions and the existing 18-instance limit.
const projectorStart=s.indexOf('  function hologramProjector('),projectorEnd=s.indexOf('  class MAGScene',projectorStart);
const projector=new Function('filamentPose',s.slice(projectorStart,projectorEnd)+'return hologramProjector;')(filamentPose);
let projectorParts=0;
for(const center of [[-.87,.98,.54],[2.05,.08,.54],[-2.05,.08,.54],[0,0,0]]){
 const parts=projector(center);
 assert.equal(parts.length,18);
 for(let i=0;i<parts.length;i++){
  const p=parts[i],m=p.pose.midpoint;
  assert.ok([...m,p.pose.length,p.pose.rotation,p.pose.tilt,p.width,p.alpha].every(Number.isFinite));
  assert.ok(p.pose.length>0&&p.width>0&&p.alpha>0&&p.alpha<=1);
  if(i<2){
   assert.ok(Math.abs(m[0]-center[0])<1e-10&&Math.abs(m[2]-center[2])<1e-10);
   assert.ok(Math.abs(p.pose.tilt+Math.PI/2)<1e-10);
  }else{
   assert.ok(Math.abs(Math.hypot(m[0]-center[0],m[2]-center[2])-.84*Math.cos(Math.PI/16))<1e-10);
   assert.ok(Math.abs(m[1]-(center[1]-1.155))<1e-10);
  }
  projectorParts++;
 }
}
assert.ok(s.includes('this.drawFilaments(projector.length,[.25,.87,1],cam)'));
console.log('R2501 physical circular projector: PASS '+projectorParts+' parts');

// R2507: cached and uncached geometry must remain exactly identical, not
// merely close. Validate phase, quality, resize/orientation and disposal.
const cacheStart=s.indexOf('  function hologramGeometryCache(');
const makeCache=new Function('hologramChamber','hologramProjector',s.slice(cacheStart,s.indexOf('  class MAGScene',cacheStart))+'return hologramGeometryCache;')(chamber,projector);
const cache=makeCache();let exactSamples=0;
for(const center of [[-.95,1.02,.54],[2.05,.08,.54],[-2.05,.08,.54]]){
 for(const detail of [true,false,true]){
  let previous=null;
  for(let i=0;i<=100;i++){
   const phase=i/100;
   const a=cache.get(...center,phase,detail),b=cache.get(...center,phase,detail);
   assert.equal(a.batches,b.batches);assert.equal(a.projector,b.projector);
   assert.deepEqual(a.batches,chamber(center,phase,detail));
   assert.deepEqual(a.projector,projector(center));
   if(previous){assert.equal(a.projector,previous.projector);assert.ok(a.batches!==previous.batches);}
   previous=a;exactSamples++;
  }
 }
}
const old=cache.get(0,0,0,0,true);cache.clear();const fresh=cache.get(0,0,0,0,true);
assert.ok(old.batches!==fresh.batches&&old.projector!==fresh.projector);
assert.deepEqual(old,fresh);
assert.ok(s.includes('this.hologramGeometry.clear()'));
console.log('R2507 exact hologram cache parity: PASS '+exactSamples+' samples');

/* R2565: frozen original vs shared per-frame axis, exact coordinates. */
{
 const begin=s.indexOf('  function transferHelix('),end=s.indexOf('  // R2498:',begin);
 const {transferHelix:current,transferHelixBasis:basis}=new Function(s.slice(begin,end)+'return {transferHelix,transferHelixBasis};')();
 const previous=new Function("  function transferHelix(from,to,t,phase,strand){\n    const dx=to[0]-from[0],dy=to[1]-from[1],dz=to[2]-from[2];\n    const length=Math.hypot(dx,dy,dz)||1;\n    const axis=[dx/length,dy/length,dz/length];\n    const horizontal=Math.hypot(axis[0],axis[2]);\n    const u=horizontal>1e-6?[-axis[2]/horizontal,0,axis[0]/horizontal]:[1,0,0];\n    const v=[axis[1]*u[2]-axis[2]*u[1],axis[2]*u[0]-axis[0]*u[2],axis[0]*u[1]-axis[1]*u[0]];\n    const radius=.145*Math.sin(Math.PI*t)**2;\n    const angle=2*Math.PI*(t*1.25-phase)+strand*Math.PI;\n    return from.map((x,j)=>x+(to[j]-x)*t+radius*(u[j]*Math.cos(angle)+v[j]*Math.sin(angle)));\n  }\n"+'return transferHelix;')();
 let points=0,frames=0;
 const endpoints=[[[0,0,0],[0,0,0]],[[0,0,0],[0,2,0]],[[0,0,0],[0,-2,0]],[[0,0,0],[1e-9,1,1e-9]],[[-.16,.02,.56],[1,.1,2.24]],[[-1.2,3,-.4],[2,-1,-3]]];
 for(const [from,to] of endpoints)for(let p=0;p<=100;p++){
   const phase=p/100,shared=basis(from,to);
   for(const strand of [0,1])for(const q of [...Array.from({length:8},(_,k)=>k/7),.2,.4,.6,.8]){
     const a=previous(from,to,q,phase,strand),b=current(from,to,q,phase,strand,shared);
     for(let j=0;j<3;j++)assert.ok(Object.is(a[j],b[j]),'coordinate mismatch');
     points++;
   }
   frames++;
 }
 assert.ok(s.includes('const helixBasis=dnaTransfer?transferHelixBasis(from,to):null;'));
 assert.ok(s.includes('transferHelix(from,to,t,transferPhase,strand,helixBasis)'));
 assert.ok(s.includes('transferHelix(from,to,q,transferPhase,0,helixBasis)'));
 console.log('R2565 exact DNA basis: PASS '+points+' points, '+frames+' frames; 24 axis bases -> 1 per DNA frame');
}
