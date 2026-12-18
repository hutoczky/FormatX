'use strict';
const changes=[["        c+=vec3(.07,.17,.18)*opticCoating*(.045+.065*softboxB);","        c+=vec3(.07,.17,.18)*opticCoating*(.045+.065*softboxB);\n        // R2655: neutral grazing coat and a second restrained optical lobe.\n        // Reuse the already band-limited coating, seat and studio samples.\n        float studioCoatEdge=seatAnnulus*coatF*(.65*softboxB+.35*softboxC);\n        c+=vec3(.32,.54,.60)*studioCoatEdge*.10;\n        c+=vec3(.22,.37,.40)*opticCoating*(.030+.060*softboxC);"],["        float machiningPhase=(min(abs(vLocal.x),abs(vLocal.y))*196.0+\n          max(abs(vLocal.x),abs(vLocal.y))*14.0+vLocal.z*9.0);","        // R2655: reuse the same absolute axes for phase and tangent.\n        vec2 machiningAbs=abs(vLocal.xy);\n        float machiningPhase=(min(machiningAbs.x,machiningAbs.y)*196.0+\n          max(machiningAbs.x,machiningAbs.y)*14.0+vLocal.z*9.0);"],["        vec3 machiningTangent=normalize(vec3(abs(vLocal.x)>abs(vLocal.y)?1.0:0.0,\n          abs(vLocal.x)>abs(vLocal.y)?0.0:1.0,.12));","        bool machiningAlongX=machiningAbs.x>machiningAbs.y;\n        vec3 machiningTangent=normalize(vec3(machiningAlongX?1.0:0.0,\n          machiningAlongX?0.0:1.0,.12));"],["        machinedSilver+=vec3(.22,.25,.25)*machiningMicro*\n          (.035+.075*machiningHighlight);","        machinedSilver+=vec3(.22,.25,.25)*machiningMicro*\n          (.035+.075*machiningHighlight);\n        // R2655: a spatially filtered directional titanium/inlay highlight.\n        float studioBrushedSpec=machiningHighlight*machiningVisibility;\n        titanium+=vec3(.20,.24,.25)*studioBrushedSpec*.18;\n        machinedSilver+=vec3(.42,.49,.50)*studioBrushedSpec*.20;"]];
function baseline(source){
 for(const [old,current] of changes){
   if(source.split(current).length!==2)throw Error('Missing unique R2655 material block');
   source=source.replace(current,old);
 }
 return source;
}
function shader(source,name,profile){
 const start=source.indexOf('const '+name+' = `'),end=source.indexOf('`;',start);
 if(start<0||end<=start)throw Error('Missing shader '+name);
 const {webgl2,mobile,softwareRenderer,constrained,auditMode,studioGrainProfile=false}=profile;
 const keys=['versionLine','vertexIn','vertexOut','fragmentIn','outputName','webgl2','mobile','softwareRenderer','constrained','auditMode','studioGrainProfile'];
 const args=[webgl2?'#version 300 es\n':'',webgl2?'in':'attribute',webgl2?'out':'varying',webgl2?'in':'varying',webgl2?'outColor':'gl_FragColor',webgl2,mobile,softwareRenderer,constrained,auditMode,studioGrainProfile];
 return new Function(...keys,source.slice(start,end+2)+'return '+name+';')(...args);
}
function profileParity(source,assert){
 const before=baseline(source);let changed=0,unchanged=0;
 for(const webgl2 of [false,true])for(const mobile of [false,true])for(const softwareRenderer of [false,true])for(const constrained of [false,true])for(const auditMode of [false,true]){
   const eligible=webgl2&&!mobile&&!softwareRenderer&&!constrained&&!auditMode;
   const p={webgl2,mobile,softwareRenderer,constrained,auditMode,studioGrainProfile:eligible};
   const a=shader(before,'constrainedFragmentSource',p),b=shader(source,'constrainedFragmentSource',p);
   assert.equal(shader(before,'vertexSource',p),shader(source,'vertexSource',p));
   assert.equal(a!==b,eligible);
   assert.equal(b.includes('studioBrushedSpec'),eligible);
   assert.equal(b.includes('studioCoatEdge'),eligible);
   if(source.includes('const studioGrainProfile=')){
     assert.equal(b.includes('uniform float uStudioGrain;'),eligible);
     assert.equal(b.includes('if(uStudioGrain>0.0)'),eligible);
     assert.equal(b.includes('fwidth(brushPhase)'),eligible);
   }
   if(eligible)changed++;else unchanged++;
 }
 assert.equal(changed,1);assert.equal(unchanged,31);
 return {changed,unchanged};
}
module.exports={baseline,shader,profileParity};
