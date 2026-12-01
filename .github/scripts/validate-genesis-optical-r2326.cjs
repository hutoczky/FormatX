'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const s=fs.readFileSync('docs/scifi-ui/scripts/formatx-mag-genesis-three-r1280.js','utf8');
assert.doesNotThrow(()=>new Function(s));
const a=s.indexOf('    makeIrisTexture(){'),b=s.indexOf('    makeBurstTexture(){',a);
const make=new Function('document','return ({'+s.slice(a,b)+'}).makeIrisTexture')({createElement:()=>({getContext:()=>new Proxy({createRadialGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]||(()=>{}),set:(o,k,v)=>(o[k]=v,true)})})});
for(const studioHardware of [false,true]){
 let allocations=0;
 const e={studioHardware,THREE:{CanvasTexture:class{constructor(c){this.canvas=c;allocations++}},SRGBColorSpace:'srgb'}};
 const first=make.call(e);assert.equal(first.canvas.width,studioHardware?512:256);assert.equal(make.call(e),first);assert.equal(allocations,1);
}
assert.ok(s.includes('this.studioHardware?1024:512')&&s.includes('const height=width/2'));
// R2489: validate the actual embryo geometry in every quality profile.
const sphere=s.match(/new T\.SphereGeometry\(\.98,([^\n]+)\);/);
assert.ok(sphere,'Missing native embryo sphere');
const allocate=new Function('T','return function(){return new T.SphereGeometry(.98,'+sphere[1]+');}')({
 SphereGeometry:class{constructor(radius,width,height){Object.assign(this,{radius,width,height});}}
});
for(const [mobileRender,studioHardware,width,height] of [[true,false,32,24],[false,false,48,36],[false,true,80,56]]){
 const geometry=allocate.call({mobileRender,studioHardware});
 assert.deepEqual([geometry.radius,geometry.width,geometry.height],[.98,width,height]);
 assert.ok(2*width*(height-1)<=8800,'Embryo exceeds studio triangle budget');
}
assert.ok(s.includes('const radialDetail=this.mobileRender?12:(this.studioHardware?20:16);'));
assert.ok(s.includes('this.irisTexture?.dispose?.()'));
console.log('R2326 optical detail: PASS');
