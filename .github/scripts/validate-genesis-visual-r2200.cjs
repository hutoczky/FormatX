'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-mag-genesis-three-r1280.js','utf8');
assert(source.includes('makeCinematicBiophotons(){'),'DNA and living-cell photon system must remain active');
assert(source.includes('makeEmbryoFilm(){'),'Real 3D organic nucleus must remain active');
assert(source.includes('makeGenomeParticles(){'),'DNA must physically morph into nucleus and MAG');
assert(source.includes('makeEmbryoTexture(){'),'R2200 requires procedural turquoise and coral cytoplasm on 3D cell');
assert(source.includes('this.embryoTexture=this.makeEmbryoTexture();'),'R2200 textured material must be physically connected');
assert(source.includes('[.00,.03,.55,.32,1.48]'),'R2200 desktop helix must fill the cinematic opening shot');
assert(source.includes('[.00,.06,.60,1.28,.95]'),'R2200 portrait helix must remain readable');
const native=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
const delivery=fs.readFileSync('docs/scifi-ui/scripts/formatx-mag-birth-live-r533.js','utf8');
const edge=fs.readFileSync('billing-worker/src/production-content-entry.js','utf8');
const revision='formatx-mag-genesis-three-r1280.js?v=20261026-r2201-coral-cell-cinema';
assert(delivery.includes(revision),'R2200 WebGL source must bypass the old DNA/cell cinematic cache');
assert(edge.includes(revision),'Cloudflare must deliver R2200 rather than rewriting an older film');
for(const token of [
  'new T.DataTexture(pixels,width,height,T.RGBAFormat)',
  'color:0xf5ffff,map:this.embryoTexture',
  'bumpMap:this.embryoTexture,bumpScale:',
  'this.embryoTexture.offset.x=time*.0000038;'
])assert(source.includes(token),'R2200 mobile/desktop biological membrane regression: '+token);
// R2430: verify the actual material expression for both hardware profiles.
const bump=source.match(/bumpMap:this\.embryoTexture,bumpScale:([^,\n]+),/);
assert.ok(bump,'membrane relief expression missing');
const bumpScale=new Function('return ('+bump[1]+');');
assert.equal(bumpScale.call({studioHardware:false}),.020,'standard profile must retain original relief');
assert.equal(bumpScale.call({studioHardware:true}),.026,'studio profile must preserve the approved enhanced relief');
assert(native.includes("fxNativeMagVisualR2200='organic-coral-cytoplasm-retained-in-four-arm-titanium-optic'"),
  'Native permanent MAG does not share the cyan/coral bioluminescent nucleus');
assert(native.includes('float coralSite=pow(max(0.0,cellNoise-.67)*3.0,2.6);'),
  'Native four-arm MAG lost its coral micro-organic central eye');

/* R2683: exercise the actual destroy method, including the shared biological
 * membrane texture, rather than requiring an obsolete literal dispose call. */
{
 const begin=source.indexOf('  function disposeGenesisResources(');
 const end=source.indexOf('  class FormatXGenesisThree',begin);
 const destroyStart=source.indexOf('    destroy(){',end);
 const destroyEnd=source.indexOf('\n  }',destroyStart);
 assert.ok(begin>=0&&end>begin&&destroyStart>end&&destroyEnd>destroyStart);
 const destroy=new Function(source.slice(begin,end)+'return ({'+source.slice(destroyStart,destroyEnd)+'}).destroy;')();
 let checks=0;
 for(const mode of ['shared','detached','empty','duplicate-material','environment-target']){
   const resource=(texture=false)=>({isTexture:texture,count:0,dispose(){this.count++;}});
   const embryo=resource(true),geo=resource(),mat=resource(),renderer=resource(),target=resource(),attachment=resource(true);
   target.texture=attachment;
   const nodes=mode==='detached'||mode==='empty'?[]:[{geometry:geo,material:mat},{geometry:geo,material:mode==='duplicate-material'?[mat,mat]:mat}];
   mat.map=embryo;mat.bumpMap=embryo;
   if(mode==='environment-target')mat.envMap=attachment;
   const engine={disposed:false,scene:{traverse:cb=>nodes.forEach(cb),environment:mode==='environment-target'?attachment:null},embryoTexture:mode==='empty'?null:embryo,studioEnvTarget:mode==='environment-target'?target:null,renderer};
   const eq=(a,b)=>{assert.equal(a,b,mode);checks++;};
   destroy.call(engine);destroy.call(engine);
   eq(engine.disposed,true);eq(renderer.count,1);eq(embryo.count,mode==='empty'?0:1);
   eq(geo.count,nodes.length?1:0);eq(mat.count,nodes.length?1:0);
   eq(target.count,mode==='environment-target'?1:0);eq(attachment.count,0);
 }
 console.log('R2683 actual genesis destroy: PASS '+checks+' assertions in 5 scenarios');
}

console.log('R2200_REFERENCE_GENESIS_VISUAL_PASS');
