'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const s=fs.readFileSync('docs/scifi-ui/scripts/formatx-cinematic-archive-r1987.js','utf8');
assert.doesNotThrow(()=>new Function(s));
const a=s.indexOf('  function panelGeometry('),b=s.indexOf('  class MAGScene',a);
const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
const {panelGeometry,filamentSamples}=new Function('smooth',s.slice(a,b)+'return {panelGeometry,filamentSamples};')(smooth);
assert.equal(panelGeometry(true).length/24,640);
assert.equal(panelGeometry(false).length/24,180);
const flat=panelGeometry(false,true);
assert.equal(flat.length/24,2);
assert.equal(flat.byteLength,192);
for(let i=0;i<flat.length;i+=8){
 const u=flat[i+6],v=flat[i+7];
 assert.ok(Math.abs(flat[i]-(u-.5)*1.55)<1e-6);
 assert.ok(Math.abs(flat[i+1]-(v-.5)*1.06)<1e-6);
 assert.deepEqual(Array.from(flat.slice(i+2,i+6)),[0,0,0,1]);
}
assert.ok(s.includes('this.mesh(this.shadowPanel,'));
assert.ok(s.includes('gl.deleteBuffer(this.shadowPanel.buffer);'));
const bezier=(a,b,d,e,t)=>{const q=1-t;return q*q*q*a+3*q*q*t*b+3*q*t*t*d+t*t*t*e;};
let count=0;
for(const segments of [2,3,4,6])for(const side of [-1,1])for(let i=0;i<=100;i++){
 const p=i/100,from=[-.16,.02,.56],to=[p*4-2,p,2.3*p],alpha=p,transmission=[p,Math.sin(Math.PI*p)**2];
 const samples=filamentSamples(from,to,side,segments,alpha,transmission);
 for(let k=0;k<=segments;k++){
  const t=k/segments,v=samples[k];
  assert.equal(v.x,bezier(from[0],from[0]+side*.38,to[0]-side*.32,to[0],t));
  assert.equal(v.z,bezier(from[2],from[2]+.33,to[2]-.39,to[2],t));
  assert.equal(v.opacity,alpha*(.18+.19*Math.sin(Math.PI*t)+.42*transmission[1]*(1-smooth(Math.abs(t-transmission[0])/.34))));
  count++;
 }
}
console.log('R2335 two-triangle planar shadow and identical filament samples: PASS '+count);

/* R2554: exact archive mesh streams and actual housing construction counts. */
{
 const start=s.indexOf('  function cubeGeometry()'),end=s.indexOf('  // Ring 2 fades first',start);
 assert.ok(start>=0&&end>start);
 const current=s.slice(start,end);
 const reference=current.replace(current.slice(current.indexOf('  function reactorGeometry(){')),"  function reactorGeometry(){\n    const cube=cubeGeometry(),data=[];\n    for(let ring=0;ring<3;ring++){\n      const radius=2.26+ring*.12,z=-2.3+ring*1.05;\n      for(let edge=0;edge<8;edge++){\n        const angle=(edge+.5)*Math.PI/4,ca=Math.cos(angle),sa=Math.sin(angle);\n        const length=2*radius*Math.tan(Math.PI/8);\n        const housing=reactorHousing(.19,length,.23,.035);\n        for(let i=0;i<housing.length;i+=8){\n          const x=housing[i]+radius,y=housing[i+1];\n          data.push(x*ca-y*sa,x*sa+y*ca,housing[i+2]+z,\n            housing[i+3]*ca-housing[i+4]*sa,housing[i+3]*sa+housing[i+4]*ca,housing[i+5],.25,2+ring+edge/16);\n        }\n        // Separate emissive inlay, above the entry face of the solid metal.\n        for(let i=0;i<cube.length;i+=8){\n          const x=cube[i]*.035+radius-.045,y=cube[i+1]*length*.88;\n          data.push(x*ca-y*sa,x*sa+y*ca,cube[i+2]*.034+z+.13,\n            cube[i+3]*ca-cube[i+4]*sa,cube[i+3]*sa+cube[i+4]*ca,cube[i+5],.85,2+ring+edge/16);\n        }\n      }\n    }\n    return new Float32Array(data);\n  }\n");
 function run(code){
   let count=0;
   const source=code.replace('  function reactorHousing(width,span,depth,bevel){','  function reactorHousing(width,span,depth,bevel){\n    count++;');
   return new Function('let count=0;'+source+'const mesh=reactorGeometry();return {mesh,count};')();
 }
 const original=run(reference),optimized=run(current);
 const equalBits=(a,b)=>{
   assert.equal(a.byteLength,b.byteLength);
   const aa=new Uint32Array(a.buffer,a.byteOffset,a.length),bb=new Uint32Array(b.buffer,b.byteOffset,b.length);
   for(let i=0;i<aa.length;i++)assert.equal(aa[i],bb[i],'float32 bits at '+i);
 };
 equalBits(original.mesh,optimized.mesh);
 assert.equal(original.count,24);assert.equal(optimized.count,3);
 const oldPanel=new Function("  function panelGeometry(detail,flat=false){\n    // R2335: the analytical planar shadow only needs its four UV corners.\n    const u=flat?1:detail?20:10,v=flat?1:detail?16:9,data=[];\n    for(let y=0;y<v;y++)for(let x=0;x<u;x++){\n      const point=(xx,yy)=>{const px=xx/u,py=yy/v;return [(px-.5)*1.55,(py-.5)*1.06,0,0,0,1,px,py];};\n      for(const p of [point(x,y),point(x+1,y),point(x+1,y+1),point(x,y),point(x+1,y+1),point(x,y+1)])data.push(...p);\n    }\n    return new Float32Array(data);\n  }\n"+'return panelGeometry;')();
 let bytes=optimized.mesh.byteLength,vertices=optimized.mesh.length/8;
 for(const detail of [false,true])for(const flat of [false,true]){
   const old=oldPanel(detail,flat),now=panelGeometry(detail,flat);
   equalBits(old,now);bytes+=now.byteLength;vertices+=now.length/8;
 }
 console.log('R2554 exact archive mesh: PASS '+vertices+' vertices, '+bytes+' bytes; housing builds '+original.count+' -> '+optimized.count);
}

/* R2558: compare the full direct reactor stream against its previous source. */
{
 const start=s.indexOf('  function cubeGeometry()'),end=s.indexOf('  // Ring 2 fades first',start);
 assert.ok(start>=0&&end>start);
 const current=s.slice(start,end);
 const reference=current.replace(current.slice(current.indexOf('  function reactorGeometry(){')),"  function reactorGeometry(){\n    const cube=cubeGeometry(),data=[];\n    for(let ring=0;ring<3;ring++){\n      const radius=2.26+ring*.12,z=-2.3+ring*1.05;\n      // R2554: all eight edges of this ring share the exact same housing.\n      const length=2*radius*Math.tan(Math.PI/8);\n      const housing=reactorHousing(.19,length,.23,.035);\n      for(let edge=0;edge<8;edge++){\n        const angle=(edge+.5)*Math.PI/4,ca=Math.cos(angle),sa=Math.sin(angle);\n        for(let i=0;i<housing.length;i+=8){\n          const x=housing[i]+radius,y=housing[i+1];\n          data.push(x*ca-y*sa,x*sa+y*ca,housing[i+2]+z,\n            housing[i+3]*ca-housing[i+4]*sa,housing[i+3]*sa+housing[i+4]*ca,housing[i+5],.25,2+ring+edge/16);\n        }\n        // Separate emissive inlay, above the entry face of the solid metal.\n        for(let i=0;i<cube.length;i+=8){\n          const x=cube[i]*.035+radius-.045,y=cube[i+1]*length*.88;\n          data.push(x*ca-y*sa,x*sa+y*ca,cube[i+2]*.034+z+.13,\n            cube[i+3]*ca-cube[i+4]*sa,cube[i+3]*sa+cube[i+4]*ca,cube[i+5],.85,2+ring+edge/16);\n        }\n      }\n    }\n    return new Float32Array(data);\n  }\n");
 function run(code){
   const allocations=[],counts={cos:0,sin:0};
   const measuredMath=Object.create(Math);
   for(const name of Object.keys(counts))measuredMath[name]=(...args)=>{counts[name]++;return Math[name](...args);};
   function TrackedFloat32Array(value){
     allocations.push(typeof value==='number'?{mode:'capacity',length:value}:{mode:'copy',length:value.length});
     return new Float32Array(value);
   }
   return {mesh:new Function('Math','Float32Array',code+'return reactorGeometry();')(measuredMath,TrackedFloat32Array),allocations,counts};
 }
 const previous=run(reference),optimized=run(current);
 const aa=new Uint32Array(previous.mesh.buffer),bb=new Uint32Array(optimized.mesh.buffer);
 assert.equal(aa.length,23040);assert.equal(bb.length,aa.length);
 for(let i=0;i<aa.length;i++)assert.equal(aa[i],bb[i],'bit mismatch at '+i);
 assert.deepEqual(previous.allocations,[{mode:'copy',length:288},{mode:'copy',length:23040}]);
 assert.deepEqual(optimized.allocations,[{mode:'copy',length:288},{mode:'capacity',length:23040}]);
 assert.deepEqual(previous.counts,{cos:24,sin:24});
 assert.deepEqual(optimized.counts,{cos:8,sin:8});
 assert.ok(!current.slice(current.indexOf('  function reactorGeometry(){')).includes('data.push'));
 assert.ok(current.includes('if(cursor!==data.length)'));
 console.log('R2558 direct reactor stream: PASS '+(aa.length/8)+' vertices, '+(aa.length*4)+' bytes; trig 48 -> 16; final array copy removed');
}
