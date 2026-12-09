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

/* R2569: freeze the exact previous geometry; verify every native tube pose,
   including signed zero, instance order, materials and both seam endpoints. */
{
 const start=s.indexOf('  function hologramChamber('),end=s.indexOf('  // R2507:',start);
 const previous=new Function('filamentPose',"  function hologramChamber(center,phase,detail){\n    const steps=detail?18:12,bridgeCount=detail?10:6;\n    const point=(q,strand)=>{\n      const a=2*Math.PI*(q*1.85+phase)+strand*Math.PI;\n      return [center[0]+.48*Math.cos(a),center[1]+(q-.5)*1.94,center[2]+.48*Math.sin(a)];\n    };\n    const tube=(a,b,width,alpha)=>({pose:filamentPose(a,b,width),width,alpha});\n    const batches=[];\n    for(let strand=0;strand<2;strand++){\n      const tubes=[];\n      for(let i=0;i<steps;i++)tubes.push(tube(point(i/steps,strand),point((i+1)/steps,strand),.043,.96));\n      batches.push({hue:strand?[.72,.47,1]:[.58,.42,1],tubes});\n    }\n    const bridges=[];\n    for(let i=1;i<=bridgeCount;i++){\n      const q=i/(bridgeCount+1);\n      bridges.push(tube(point(q,0),point(q,1),.023,.86));\n    }\n    batches.push({hue:[.72,.60,1],tubes:bridges});\n    const sides=18;\n    for(let ring=0;ring<2;ring++){\n      const tilt=(ring?-.67:.67),r=1.10;\n      const ringTubes=[];\n      const orbit=q=>{\n        const a=2*Math.PI*q+phase*.6,x=r*Math.cos(a),y=r*Math.sin(a);\n        return [center[0]+x,center[1]+y*Math.cos(tilt),center[2]+y*Math.sin(tilt)];\n      };\n      for(let i=0;i<sides;i++)ringTubes.push(tube(orbit(i/sides),orbit((i+1)/sides),.012,.60));\n      batches.push({hue:[.20,.83,1],tubes:ringTubes});\n    }\n    // R2500: a sparse spherical constellation, deterministic and depth-tested.\n    // R2502: one constellation batch plus one physical system HUD. The HUD\n    // replaces the second sparkle batch, preserving draw and instance budgets.\n    const golden=Math.PI*(3-Math.sqrt(5));\n    // R2506: retain the original one-batch constellation budget. Use\n    // variable luminous particle sizes and a deterministic spherical distribution.\n    const groups=1,total=18;\n    for(let group=0;group<groups;group++){\n      const sparks=[];\n      for(let j=0;j<18;j++){\n        const i=group*18+j,y=1-2*(i+.5)/total,r=Math.sqrt(Math.max(0,1-y*y)),a=i*golden+phase*1.2;\n        const radius=1.10+.035*Math.sin(i*2.399);\n        const p=[center[0]+radius*r*Math.cos(a),center[1]+radius*y,center[2]+radius*r*Math.sin(a)];\n        const size=.012+.014*(.5+.5*Math.sin(i*7.19));\n        sparks.push(tube(p,[p[0],p[1]+size,p[2]],size,.60+.30*Math.cos(a)**2));\n      }\n      batches.push({hue:[.25,.87,1],tubes:sparks,role:'constellation'});\n    }\n    const inward=center[0]<0?1:-1,z=center[2]+.40;\n    const x0=center[0]+inward*.64,x1=center[0]+inward*.90,y0=center[1]-.36,y1=center[1]+.36;\n    const hud=[\n      tube([x0,y0,z],[x1,y0,z],.016,.78),tube([x1,y0,z],[x1,y1,z],.016,.78),\n      tube([x1,y1,z],[x0,y1,z],.016,.78),tube([x0,y1,z],[x0,y0,z],.016,.78)\n    ];\n    const corner=.07;\n    for(const [x,y,dx,dy] of [[x0,y0,inward,1],[x1,y0,-inward,1],[x1,y1,-inward,-1],[x0,y1,inward,-1]]){\n      hud.push(tube([x,y,z+.012],[x+dx*corner,y,z+.012],.024,.94));\n      hud.push(tube([x,y,z+.012],[x,y+dy*corner,z+.012],.024,.94));\n    }\n    for(let row=0;row<3;row++){\n      const y=center[1]+.19-row*.19,pulse=.15+.055*(1+Math.sin(phase*4.2+row*1.7));\n      hud.push(tube([x0+inward*.045,y,z+.018],[x0+inward*pulse,y,z+.018],.020,.86));\n      hud.push(tube([x1-inward*.052,y-.055,z+.018],[x1-inward*.018,y-.055,z+.018],.030,.96));\n    }\n    batches.push({hue:[.16,.92,1],tubes:hud,role:'system-hud'});\n    return batches;\n  }\n  // R2501: physical circular hologram projector, based on the 3.62s film frame.\n  // One instanced submission replaces the rectangular pedestal; 18 slots max.\n  function hologramProjector(center){\n    const [x,y,z]=center,base=y-1.17;\n    const tube=(a,b,width,alpha)=>({pose:filamentPose(a,b,width),width,alpha});\n    const pieces=[\n      tube([x,base-.18,z],[x,base-.04,z],1.66,.58),\n      tube([x,base-.04,z],[x,base+.045,z],1.18,1)\n    ];\n    const sides=16,radius=.84;\n    const point=i=>[x+radius*Math.cos(i*2*Math.PI/sides),base+.015,z+radius*Math.sin(i*2*Math.PI/sides)];\n    for(let i=0;i<sides;i++)pieces.push(tube(point(i),point(i+1),.035,.85));\n    return pieces;\n  }\n"+'return {hologramChamber,hologramProjector};')(filamentPose);
 const current=new Function('filamentPose',s.slice(start,end)+'return {hologramChamber,hologramProjector};')(filamentPose);
 let compared=0,frames=0;
 const exact=(a,b)=>{
   if(typeof a==='number'){assert.ok(Object.is(a,b),'R2569 numeric mismatch '+a+' / '+b);compared++;return;}
   if(a&&typeof a==='object'){
     assert.deepEqual(Object.keys(a),Object.keys(b));
     for(const k of Object.keys(a))exact(a[k],b[k]);
   }else assert.equal(a,b);
 };
 for(const center of [[-.95,1.02,.54],[2.05,.08,.54],[-2.05,.08,.54],[0,0,0],[-0,-0,-0]]){
   exact(previous.hologramProjector(center),current.hologramProjector(center));
   for(const detail of [false,true])for(let i=-100;i<=200;i++){
     exact(previous.hologramChamber(center,i/100,detail),current.hologramChamber(center,i/100,detail));
     frames++;
   }
 }
 // Instrument both exact implementations; count coordinate evaluation calls
 // via the angle sin/cos inputs, while leaving every arithmetic operation intact.
 const count=source=>{
   let trig=0;
   const math=Object.create(Math);
   math.sin=x=>{trig++;return Math.sin(x);};
   math.cos=x=>{trig++;return Math.cos(x);};
   const api=new Function('filamentPose','Math',source+'return {hologramChamber,hologramProjector};')(filamentPose,math);
   const center=[2.05,.08,.54];
   api.hologramChamber(center,.42,true);const high=trig;trig=0;
   api.hologramChamber(center,.42,false);const low=trig;trig=0;
   api.hologramProjector(center);return {high,low,projector:trig};
 };
 const before=count("  function hologramChamber(center,phase,detail){\n    const steps=detail?18:12,bridgeCount=detail?10:6;\n    const point=(q,strand)=>{\n      const a=2*Math.PI*(q*1.85+phase)+strand*Math.PI;\n      return [center[0]+.48*Math.cos(a),center[1]+(q-.5)*1.94,center[2]+.48*Math.sin(a)];\n    };\n    const tube=(a,b,width,alpha)=>({pose:filamentPose(a,b,width),width,alpha});\n    const batches=[];\n    for(let strand=0;strand<2;strand++){\n      const tubes=[];\n      for(let i=0;i<steps;i++)tubes.push(tube(point(i/steps,strand),point((i+1)/steps,strand),.043,.96));\n      batches.push({hue:strand?[.72,.47,1]:[.58,.42,1],tubes});\n    }\n    const bridges=[];\n    for(let i=1;i<=bridgeCount;i++){\n      const q=i/(bridgeCount+1);\n      bridges.push(tube(point(q,0),point(q,1),.023,.86));\n    }\n    batches.push({hue:[.72,.60,1],tubes:bridges});\n    const sides=18;\n    for(let ring=0;ring<2;ring++){\n      const tilt=(ring?-.67:.67),r=1.10;\n      const ringTubes=[];\n      const orbit=q=>{\n        const a=2*Math.PI*q+phase*.6,x=r*Math.cos(a),y=r*Math.sin(a);\n        return [center[0]+x,center[1]+y*Math.cos(tilt),center[2]+y*Math.sin(tilt)];\n      };\n      for(let i=0;i<sides;i++)ringTubes.push(tube(orbit(i/sides),orbit((i+1)/sides),.012,.60));\n      batches.push({hue:[.20,.83,1],tubes:ringTubes});\n    }\n    // R2500: a sparse spherical constellation, deterministic and depth-tested.\n    // R2502: one constellation batch plus one physical system HUD. The HUD\n    // replaces the second sparkle batch, preserving draw and instance budgets.\n    const golden=Math.PI*(3-Math.sqrt(5));\n    // R2506: retain the original one-batch constellation budget. Use\n    // variable luminous particle sizes and a deterministic spherical distribution.\n    const groups=1,total=18;\n    for(let group=0;group<groups;group++){\n      const sparks=[];\n      for(let j=0;j<18;j++){\n        const i=group*18+j,y=1-2*(i+.5)/total,r=Math.sqrt(Math.max(0,1-y*y)),a=i*golden+phase*1.2;\n        const radius=1.10+.035*Math.sin(i*2.399);\n        const p=[center[0]+radius*r*Math.cos(a),center[1]+radius*y,center[2]+radius*r*Math.sin(a)];\n        const size=.012+.014*(.5+.5*Math.sin(i*7.19));\n        sparks.push(tube(p,[p[0],p[1]+size,p[2]],size,.60+.30*Math.cos(a)**2));\n      }\n      batches.push({hue:[.25,.87,1],tubes:sparks,role:'constellation'});\n    }\n    const inward=center[0]<0?1:-1,z=center[2]+.40;\n    const x0=center[0]+inward*.64,x1=center[0]+inward*.90,y0=center[1]-.36,y1=center[1]+.36;\n    const hud=[\n      tube([x0,y0,z],[x1,y0,z],.016,.78),tube([x1,y0,z],[x1,y1,z],.016,.78),\n      tube([x1,y1,z],[x0,y1,z],.016,.78),tube([x0,y1,z],[x0,y0,z],.016,.78)\n    ];\n    const corner=.07;\n    for(const [x,y,dx,dy] of [[x0,y0,inward,1],[x1,y0,-inward,1],[x1,y1,-inward,-1],[x0,y1,inward,-1]]){\n      hud.push(tube([x,y,z+.012],[x+dx*corner,y,z+.012],.024,.94));\n      hud.push(tube([x,y,z+.012],[x,y+dy*corner,z+.012],.024,.94));\n    }\n    for(let row=0;row<3;row++){\n      const y=center[1]+.19-row*.19,pulse=.15+.055*(1+Math.sin(phase*4.2+row*1.7));\n      hud.push(tube([x0+inward*.045,y,z+.018],[x0+inward*pulse,y,z+.018],.020,.86));\n      hud.push(tube([x1-inward*.052,y-.055,z+.018],[x1-inward*.018,y-.055,z+.018],.030,.96));\n    }\n    batches.push({hue:[.16,.92,1],tubes:hud,role:'system-hud'});\n    return batches;\n  }\n  // R2501: physical circular hologram projector, based on the 3.62s film frame.\n  // One instanced submission replaces the rectangular pedestal; 18 slots max.\n  function hologramProjector(center){\n    const [x,y,z]=center,base=y-1.17;\n    const tube=(a,b,width,alpha)=>({pose:filamentPose(a,b,width),width,alpha});\n    const pieces=[\n      tube([x,base-.18,z],[x,base-.04,z],1.66,.58),\n      tube([x,base-.04,z],[x,base+.045,z],1.18,1)\n    ];\n    const sides=16,radius=.84;\n    const point=i=>[x+radius*Math.cos(i*2*Math.PI/sides),base+.015,z+radius*Math.sin(i*2*Math.PI/sides)];\n    for(let i=0;i<sides;i++)pieces.push(tube(point(i),point(i+1),.035,.85));\n    return pieces;\n  }\n"),after=count(s.slice(start,end));
 assert.equal(before.high-after.high,204);
 assert.equal(before.low-after.low,180);
 assert.equal(before.projector-after.projector,30);
 console.log('R2569 exact hologram endpoints: PASS '+frames+' frames, '+compared+' numeric values; trig '+JSON.stringify({before,after}));
}

/* R2680: byte-exact immutable optical conduit geometry against R2679. */
{
  function referenceTubeGeometry(sides=8){
    const data=[];
    const ring=(i,z,cap=0)=>{
      const a=2*Math.PI*(i%sides)/sides,x=Math.cos(a),y=Math.sin(a);
      return [x*.5,y*.5,z,cap?0:x,cap?0:y,cap,0,0];
    };
    const center=z=>[0,0,z,0,0,Math.sign(z),0,0];
    for(let i=0;i<sides;i++){
      const a=ring(i,-.5),b=ring(i+1,-.5),c=ring(i+1,.5),d=ring(i,.5);
      data.push(...a,...b,...c,...a,...c,...d);
      data.push(...center(-.5),...ring(i+1,-.5,-1),...ring(i,-.5,-1));
      data.push(...center(.5),...ring(i,.5,1),...ring(i+1,.5,1));
    }
    return new Float32Array(data);
  }

 const start=s.indexOf('  function filamentTubeGeometry('),end=s.indexOf('  function filamentPose(',start);
 const actual=new Function(s.slice(start,end)+'return filamentTubeGeometry;')();
 let profiles=0,bytes=0,vertices=0;
 for(let sides=3;sides<=64;sides++){
   const a=referenceTubeGeometry(sides),b=actual(sides);
   const x=new Uint32Array(a.buffer),y=new Uint32Array(b.buffer);
   assert.equal(x.length,y.length);
   for(let i=0;i<x.length;i++)assert.equal(x[i],y[i],'R2680 bit mismatch '+sides+' '+i);
   profiles++;bytes+=b.byteLength;vertices+=b.length/8;
 }
 let calls=0;
 const tracked=Object.create(Math);
 tracked.cos=x=>{calls++;return Math.cos(x);};
 tracked.sin=x=>{calls++;return Math.sin(x);};
 const count=new Function('Math',s.slice(start,end)+'return filamentTubeGeometry;')(tracked);
 count(8);assert.equal(calls,16);
 console.log('R2680 optical conduit parity: PASS '+profiles+' profiles, '+vertices+' vertices, '+bytes+' bytes; 128 -> 16 trig calls at 8 sides');
}
