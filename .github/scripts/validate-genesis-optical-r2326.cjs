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
// R2684: execute the actual resource owner and teardown method. The shared
// iris and microfiber textures may be referenced by multiple materials.
{
 const begin=s.indexOf('  function disposeGenesisResources(');
 const end=s.indexOf('  class FormatXGenesisThree',begin);
 const start=s.indexOf('    destroy(){',end),finish=s.indexOf('\n  }',start);
 assert.ok(begin>=0&&end>begin&&start>end&&finish>start);
 let warnings=0;
 const destroy=new Function('console',s.slice(begin,end)+'return ({'+s.slice(start,finish)+'}).destroy;')({warn(){warnings++;}});
 let checks=0;
 for(const mode of ['shared','detached','empty','target','texture-array','throwing-material']){
  const resource=(texture=false)=>({isTexture:texture,count:0,dispose(){this.count++;}});
  const iris=resource(true),fiber=resource(true),environment=resource(true),attachment=resource(true);
  const target=resource(),renderer=resource(),geometry=resource(),material=resource();
  target.texture=attachment;
  material.map=iris;material.normalMap=fiber;material.envMap=attachment;
  if(mode==='texture-array')material.uniforms={uOptics:{value:[iris,fiber,iris]}};
  if(mode==='throwing-material')material.dispose=function(){this.count++;throw Error('material fixture');};
  const nodes=mode==='detached'||mode==='empty'?[]:[{geometry,material},{geometry,material:[material,material]}];
  if(mode!=='target')delete material.envMap;
  const engine={disposed:false,renderer,scene:{traverse:cb=>nodes.forEach(cb),environment:mode==='target'?attachment:null},
   irisTexture:mode==='empty'?null:iris,microFiberTexture:mode==='empty'?null:fiber,
   studioEnvironmentTexture:mode==='empty'?null:environment,studioEnvTarget:mode==='target'?target:null};
  const eq=(actual,expected)=>{assert.equal(actual,expected,mode);checks++;};
  destroy.call(engine);destroy.call(engine);
  eq(engine.disposed,true);eq(renderer.count,1);
  for(const tex of [iris,fiber,environment])eq(tex.count,mode==='empty'?0:1);
  eq(geometry.count,nodes.length?1:0);eq(material.count,nodes.length?1:0);
  eq(target.count,mode==='target'?1:0);eq(attachment.count,0);
 }
 assert.equal(warnings,1);checks++;
 console.log('R2684 actual optical resource teardown: PASS '+checks+' assertions in 6 scenarios');
}
console.log('R2326 optical detail: PASS');
