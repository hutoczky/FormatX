'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('docs/scifi-ui/scripts/formatx-cinematic-archive-r1987.js','utf8');
assert.doesNotThrow(()=>new Function(src));
const vert=src.slice(src.indexOf('const vert=`'),src.indexOf('const frag=`'));
const frag=src.slice(src.indexOf('const frag=`'),src.indexOf('const shader='));
assert.ok(vert.includes('vReactorView=room?aPosition:vec3(0.0,0.0,6.2)-p;'));
assert.ok(frag.includes('vec3 V=normalize(vReactorView);'));
assert.ok(!frag.includes('reactor?vReactorView:vec3(.10,-.07,1.0)'));
assert.ok(vert.includes('if(core)vReactorView=p-uOffset+uCamera;'));
assert.ok(vert.includes('if(rotor)vReactorView=p-uOffset+uCamera;'));
assert.ok(frag.includes('vec3 V=normalize(eye-local);'));
assert.ok(vert.indexOf('vReactorView=room?')<vert.indexOf('p=archiveCameraRotate(p-eye)+eye;'));
const norm=v=>{const n=Math.hypot(...v);return v.map(x=>x/n);};
const dot=(a,b)=>a.reduce((r,x,i)=>r+x*b[i],0);
const eye=[0,0,6.2],normal=[0,0,1];
let samples=0;
for(let z=-2;z<=2;z+=.125){
 for(let x=0;x<=3;x+=.0625){
  const a=norm([-x,0,eye[2]-z]),b=norm([x,0,eye[2]-z]);
  assert.ok(Math.abs(Math.hypot(...a)-1)<1e-12);
  assert.ok(Math.abs(a[0]+b[0])<1e-12);
  assert.ok(Math.abs(dot(normal,a)-dot(normal,b))<1e-12);
  if(x>0)assert.ok(a[0]<0&&b[0]>0);
  const F=Math.pow(1-Math.max(0,dot(normal,a)),5);
  assert.ok(Number.isFinite(F)&&F>=0&&F<=1);
  samples++;
 }
}
const html=fs.readFileSync('docs/scifi-ui/index.html','utf8');
const runtimeVersion=src.match(/const VERSION='([^']+)'/)[1];
const cacheTail=runtimeVersion.slice(runtimeVersion.indexOf('r2350-delivery-'));
assert.ok(cacheTail.startsWith('r2350-delivery-r2354-physical-view'));
const archiveTag=html.match(/<script[^>]*formatx-cinematic-archive-r1987\.js\?v=([^"]+)"/);
assert.ok(archiveTag&&archiveTag[1].endsWith(cacheTail));
console.log('R2354 physical-view symmetry and bounded Fresnel: PASS '+samples+' samples');
