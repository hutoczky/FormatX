'use strict';

/* FormatX R543 — current master living-core/source-delivery contract.
   The MAG remains the product's living core. Manual user-facing PAUSE/RESUME is
   retired; reduced-motion/background lifecycle remains automatic. R531 adds a
   bounded visual-only preloader that never owns or gates the MAG renderer. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const repository=path.resolve(__dirname,'../..');
const read=relative=>fs.readFileSync(path.join(repository,relative),'utf8');
const has=(source,tokens,label)=>{for(const token of tokens)assert.ok(source.includes(token),`missing ${label}: ${token}`);};
const absent=(source,tokens,label)=>{for(const token of tokens)assert.ok(!source.includes(token),`${label}: obsolete/forbidden token remains: ${token}`);};

const home=read('docs/scifi-ui/index.html');
const intro=read('docs/scifi-ui/scripts/formatx-event-horizon.js');
const motion=read('docs/scifi-ui/scripts/formatx-motion-runtime-loader-r239.js');
const current=read('docs/scifi-ui/scripts/formatx-current-mag-loader-r422.js');
const renderer=read('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js');
const life=read('docs/scifi-ui/scripts/formatx-core-life-r455.js');
const governor=read('docs/scifi-ui/scripts/formatx-mobile-render-governor-r426.js');
const quality=read('docs/scifi-ui/styles/formatx-quality-r461.css');
const mini=read('docs/scifi-ui/scripts/formatx-mini-mag-assistant-r459.js');
const worker=read('billing-worker/src/production-content-entry-r529.js');
const canonicalWorker=read('billing-worker/src/production-content-entry.js');
const birth=read('docs/scifi-ui/scripts/formatx-mag-genesis-three-r1360.js');
const fallback=read('docs/scifi-ui/scripts/formatx-mag-reference-film-r649.js');
const habitat=read('docs/scifi-ui/scripts/formatx-living-habitat-r1530.js');

has(home,[
  'formatx-event-horizon.js','formatx-motion-runtime-loader-r239.js','formatx-quality-r461.css',
  'class="fx-language-toggle"'
],'current static entry path');

has(intro,[
  'single-current-runtime-no-postdom-repair-stack','fxHeroLcpOwnerR411','static-html-no-reparent',
  "fxPreloaderContractR531='visual-only-mag-independent-bounded'",
  "fxPreloaderEffectsR531=REDUCED?'reduced-static':'compositor-glow-scan-pulse'",
  'PRELOADER_MIN_MS=REDUCED?180:(MOBILE?1180:1350)',
  'PRELOADER_MAX_MS=REDUCED?520:(MOBILE?1450:1650)',
  'SYNCHRONIZING MAG','MAG SZINKRONIZÁLÁSA','formatx:preloadercomplete',
  'fxHeroControlContractR528','sound-ask-no-manual-mag-pause','fx-reference-controls-r204',
  'fx-reference-ask','runtime-error','promise-error'
],'R531 extended first-paint/preloader owner');
absent(intro,['formatx:referencepause','function bindPause','function ensurePause'],'R531 first-paint owner');

has(motion,[
  'external-strict-csp','formatx-current-mag-loader-r422.js','ensureCurrentMag();',
  "fxCanonicalAskActivationR477='armed'",'formatx:immersiveactivate'
],'current motion/MAG loader route');

has(current,[
  "const VERSION='direct-r326-r468-soft-optics-live-energy-zero-idle'",'cleanupLegacyMagRuntime',
  "fxPrimaryMagOwnerR460='r326-only'",'formatx-crystal-organism-r326.js',
  'formatx-mobile-render-governor-r426.js','formatx-core-life-r455.js','formatx-mini-mag-assistant-r459.js'
],'single current MAG loader');

has(renderer,[
  "const REVISION = 'living-luminous-electric-crystal-r454'","const CANONICAL_REVISION = 'fully-living-organism-r1723'",'buildOrganismGeometry',
  'KHR_parallel_shader_compile','fxCoreShaderCompileR600','finishProgram',
  'const SURFACE_PULSE_MS = 1160','const SURFACE_PULSE_WINDOW_MS = mobile ? SURFACE_PULSE_MS : 1880','prefers-reduced-motion:reduce','document.hidden',
  'uSurfacePulse','dnaHelix','dnaBridge','fxCoreGenomeR614','native-double-helix-energy-lattice-r614','fxCoreGenesisMagR614','cortical-cellular-organism-with-native-tendrils-r1723','cortical-bioceramic-living-tissue-r1723','single-luminous-webgl-material-owner','fxCoreCanonicalIdentityR1723','fxNativeMagIdentityR1723','fxNativeMagMaterialR1723','fxNativeMagTendrilsR1723','fxNativeMagPhysiologyR1723','fxNativeMagPhysiologyApiR1723','physiology:(kind,source)=>signalPhysiology','formatx:organismphysiology','fxNativeMagOrganismR1724','fxNativeMagLookR1724','fxNativeMagTopologyR1724','fxNativeMagPaletteR1724','fxNativeMagFacetR1724'
],'native R326 renderer');
assert.doesNotMatch(renderer,/new\s+Image|drawImage|createImageBitmap|THREE\.|three\.js|babylon|playcanvas|model-viewer/);
assert.ok(!renderer.includes("shape:'crystal'"),'R1723 renderer must not publish crystal as active shape');
assert.ok(!renderer.includes("shape:'sphere'"),'R1723 renderer must not publish sphere as active shape');
assert.ok(!home.includes('formatx-reference-creature-r1724'),'static R1724 creature image/script takeover must not be loaded');

has(birth,[
  "fxMagBirthOrganismR1724='faceted-pearl-cyan-living-crystal-organism'",
  "fxMagBirthCoreR1724='biocrystal-cartilage-cyan-energy-warm-rim'",
  "fxMagBirthSharpnessR1723='native-pixel-css-zero-resample-mobile-2.15x-adaptive'",
  'this.mechanicalGroup.visible=false'
],'R1724 Three.js living crystal birth');
has(fallback,[
  "revision:'r1724-formatx-living-crystal-organism-birth'",
  'function drawLiteScene(ctx,r,time,target,radiusCap)',
  'fxMagFallbackSilhouetteR2103',
  'four-point-bevelled-metal-glass-iris',
  'ctx.ellipse(0,0,rx*1.17,ry*1.17,0,0,TAU)',
  'for(let blade=0;blade<8;blade++)'
],'R2103 constrained-phone fallback requires the true four-point sculpture, eight machined iris plates and bounded viewport geometry');
has(habitat,[
  "fxLivingHabitatCrystalWorldR1724='cyan-biocrystal-arches-spires-warm-studio-rim'",
  'formatx:organismphysiology'
],'R1724 synchronized biocrystal world');
has(home,[
  'procedural-interactive-living-crystal-organism-r1724',
  'r1724-living-crystal-organism'
],'R1724 living crystal static entry contract');

has(life,[
  "const VERSION = 'native-webgl-periodic-and-interaction-life-r528'",'prefers-reduced-motion: reduce',
  'document.hidden','IntersectionObserver','formatx:coreinteraction','pointerdown',
  "fxCoreIdlePolicyR455 = 'periodic-surface-bursts-between-zero-idle'"
],'R528 automatic living-core lifecycle');
assert.ok(!life.includes('setInterval('),'living-core life owner must remain interval-free');
assert.ok(!life.includes('requestAnimationFrame('),'living-core life owner must not add an idle RAF loop');

has(governor,[
  'automatic lifecycle','not a user-facing MAG pause feature','activeWindowMs=240',
  "fxMobileRenderGovernorRevisionR433='r528-automatic-idle-flag-no-manual-pause'",
  "fxMobileRenderGovernorOrganismR1723='fixed-organism-morph-zero-settle'",
  "target==='crystal'||target==='organism'?0:NaN",
  "fxCoreMobileIdlePolicyR426='periodic-surface-bursts-between-zero-idle'",
  'idle-zero-frame','visibilitychange','document.hidden'
],'R1723 mobile lifecycle governor');
assert.ok(!governor.includes("dispatchEvent(new CustomEvent('formatx:referencepause'"),'automatic governor must not dispatch the retired manual PAUSE event');

has(quality,[
  '#formatx-event-horizon.fx-intro-overlay[data-fx-preloader-r531="active"]',
  'position: fixed !important','pointer-events: none !important',
  '#formatx-event-horizon[data-fx-preloader-r531="active"] ~ main',
  '@media (prefers-reduced-motion: reduce)'
],'R531 fixed preloader/CLS lock');

has(worker,[
  "EVENT_HORIZON_URL = 'formatx-event-horizon.js?v=20260905-r531-preloader-effects-v2'",
  "DEFERRED_REDUCED_URL = 'formatx-deferred-reduced-style-r232.js?v=20260905-r531-preloader-owner'",
  "X-FormatX-Preloader', 'r531-extended-effects-navigation-owned'",
  "X-FormatX-Preloader-Cache', 'r531-effects-v2-fresh-assets'"
],'R531 preloader cache/delivery contract');
absent(worker,['const QUALITY_RE','const QUALITY_URL','html = html.replace(QUALITY_RE, QUALITY_URL)'],'current quality cache pass-through');
absent(canonicalWorker,['cacheBustCriticalQuality','formatx-quality-r461.css?v=20260902-r500-canonical-hero-state'],'canonical quality cache pass-through');
assert.match(home,/data-fx-quality-r461=["']true["'][^>]*href=["'][^"']*formatx-quality-r461\.css\?v=[^"']+["']/i,'canonical current quality link missing');

has(mini,[
  'elementsFromPoint','requestAnimationFrame','collision-information-safe',
  "addEventListener('scroll',()=>scheduleContextSafety('scroll'),{passive:true})",
  'fxMiniMagContextR560',
  "const samples=[[.16,.16],[.84,.16],[.5,.5],[.16,.84],[.84,.84]]",
  "fxMiniMagCollisionBudgetR2513='five-point-event-coalesced-information-safety'"
],'R560 Mini MAG information-collision safety');
assert.ok(!mini.includes('setInterval('),'Mini MAG collision safety must remain interval-free');
assert.ok(!mini.includes('for(const fx of samples)for(const fy of samples)'),
  'Mini MAG collision safety must not restore the 16-point Cartesian hit-test grid');
assert.doesNotMatch(mini,/getContext\(|createElement\(['"]canvas|WebGLRenderingContext|WebGL2RenderingContext/);
for(const source of [intro,motion,current,renderer,life,governor,mini,birth,fallback,habitat])new Function(source);

console.log('PASS: R1724 validates one procedural interactive FormatX living crystal organism, no static creature takeover, no alternate shape state, zero-idle lifecycle, and source-owned adaptive quality.');

// R2514: terminal entries are delta updates. Exercise actual safety functions
// and observer callback against two independent terminal zones.
{
const a=mini.indexOf('  let terminalHidden='),b=mini.indexOf("  addEventListener('scroll',",a);
assert.ok(a>=0&&b>a);
let reads=0,frames=[],callback,visible=false,writes=0;
const data=()=>new Proxy({}, {set(o,k,v){writes++;o[k]=v;return true;}});
class E{constructor(){this.dataset=data();}contains(x){return x===this;}matches(){return true;}closest(){return this;}getBoundingClientRect(){return {width:50,height:50,left:0,top:0};}}
const host=new E(),launcher=new E(),resources=new E(),footer=new E(),target=new E(),root={dataset:data()};host.dataset.open='false';
const document={getElementById:()=>resources,querySelector:()=>footer,elementsFromPoint:()=>{reads++;return [target];}};
class IO{constructor(fn){callback=fn;}observe(){}}
const safety=new Function('host','launcher','root','document','Element','HTMLElement','window','IntersectionObserver','requestAnimationFrame','getComputedStyle','innerWidth','innerHeight',mini.slice(a,b)+'return {updateContextSafety,scheduleContextSafety};')(host,launcher,root,document,E,E,{IntersectionObserver:IO},IO,fn=>{frames.push(fn);return frames.length;},()=>({display:'block',visibility:visible?'visible':'hidden',opacity:'1'}),500,500);
const drain=()=>{while(frames.length)frames.shift()();};
const entry=(target,isIntersecting)=>({target,isIntersecting,intersectionRatio:isIntersecting?.5:0});
safety.updateContextSafety('test');assert.equal(reads,5);const firstWrites=writes;
safety.updateContextSafety('test');assert.equal(writes,firstWrites);assert.equal(reads,10);
callback([entry(resources,true)]);drain();assert.equal(host.dataset.contextHidden,'true');assert.equal(reads,10);
callback([entry(footer,true)]);callback([entry(resources,false)]);drain();assert.equal(host.dataset.contextHidden,'true');assert.equal(reads,10);
visible=true;callback([entry(footer,false)]);drain();assert.equal(reads,11);assert.equal(root.dataset.fxMiniMagContextR560,'collision-information-safe');
visible=false;safety.updateContextSafety('exit');assert.equal(host.dataset.contextHidden,'false');assert.equal(reads,16);
console.log('R2514 terminal delta ownership, zero redundant terminal hit tests and idempotent writes PASS');
}

// R2515: verify the exact geometry output against the former per-cell
// analytical vertex evaluation, preserving all seven float32 streams.
{
const start=renderer.indexOf('  function normalize(vector)'),end=renderer.indexOf('  function boot(attempt=0)');
const optimized=renderer.slice(start,end);
const anchor="    // R2515: reuse immutable analytical vertices across adjacent cells.\n    // Keep distinct seam endpoints (0 and longitudeSegments) and the original\n    // triangle order, UVs, winding and normals. Only two latitude rows live.\n    const buildRow=lat=>Array.from({length:longitudeSegments+1},(_,lon)=>vertex(lat,lon));\n    let upper=buildRow(0);\n    for(let lat=0;lat<latitudeSegments;lat+=1){\n      const lower=buildRow(lat+1);\n      for(let lon=0;lon<longitudeSegments;lon+=1){\n        const a=upper[lon];\n        const b=upper[lon+1];\n        const c=lower[lon];\n        const d=lower[lon+1];";
const former="    for(let lat=0;lat<latitudeSegments;lat+=1){\n      for(let lon=0;lon<longitudeSegments;lon+=1){\n        const a=vertex(lat,lon);\n        const b=vertex(lat,lon+1);\n        const c=vertex(lat+1,lon);\n        const d=vertex(lat+1,lon+1);";
assert.ok(optimized.includes(anchor));
const baseline=optimized.replace(anchor,former).replace('      upper=lower;\n','');
const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false]];
const build=(source,p)=>new Function('mobile','constrained','constrainedMobile','auditMode','clamp',source+'return buildOrganismGeometry;')(...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v)))(p[4]);
let bytes=0;
for(const p of profiles){
 const a=build(baseline,p),b=build(optimized,p);
 assert.equal(a.count,b.count);assert.equal(a.topology,b.topology);assert.equal(a.microFibers,b.microFibers);
 assert.deepEqual(a.sizes,b.sizes);
 for(let i=0;i<a.arrays.length;i++){
  const x=new Uint32Array(a.arrays[i].buffer),y=new Uint32Array(b.arrays[i].buffer);
  assert.equal(x.length,y.length);
  for(let k=0;k<x.length;k++)if(x[k]!==y[k])throw Error('R2515 geometry bit mismatch '+p+' '+i+' '+k);
  bytes+=x.byteLength;
 }
}
console.log('R2515 exact vertex-stream parity: PASS '+profiles.length+' profiles, '+bytes+' bytes');
}

// R2516: preserve exact float32 output of the original triangle emitter.
{
const start=renderer.indexOf('  function normalize(vector)'),end=renderer.indexOf('  function boot(attempt=0)');
const optimized=renderer.slice(start,end);
// Bound the current emitter by stable structural markers rather than
// requiring the entire body to equal an obsolete implementation.
const emitterStart=optimized.indexOf('      // R2516: material weights');
const emitterEnd=optimized.indexOf('\n    }\n\n    /* R1931',emitterStart);
assert.ok(emitterStart>=0&&emitterEnd>emitterStart,'R2516 triangle emitter boundary missing');
const anchor=optimized.slice(emitterStart,emitterEnd);
assert.ok(anchor.includes('facets.push(facet,facet,facet);')&&anchor.includes('barycentrics.push('),'R2516 stream emission missing');
const former="      const barycentric = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];\n      /* R1941e — two-sided closed shell no longer needs per-triangle expansion.\n         Removing overlap also removes software/mobile z-fighting speckles. */\n      const bodySeamOverlap=0;\n      const sphereCentre=bodySeamOverlap?[0,1,2].map(axis=>\n        (vertices[0].sphere[axis]+vertices[1].sphere[axis]+vertices[2].sphere[axis])/3\n      ):null;\n      vertices.forEach((item, index) => {\n        if(bodySeamOverlap){\n          const k=1+bodySeamOverlap;\n          sphere.push(\n            sphereCentre[0]+(item.sphere[0]-sphereCentre[0])*k,\n            sphereCentre[1]+(item.sphere[1]-sphereCentre[1])*k,\n            sphereCentre[2]+(item.sphere[2]-sphereCentre[2])*k\n          );\n          crystal.push(\n            centre[0]+(item.crystal[0]-centre[0])*k,\n            centre[1]+(item.crystal[1]-centre[1])*k,\n            centre[2]+(item.crystal[2]-centre[2])*k\n          );\n        }else{\n          sphere.push(...item.sphere);\n          crystal.push(...item.crystal);\n        }\n        sphereNormals.push(...item.sphereNormal);\n        const smoothNormal=item.crystalNormal||crystalNormal;\n        /* R1941f — the signature body keeps authored sharp silhouette geometry,\n           but uses the analytical smooth normal exclusively. Auxiliary geometry\n           may still retain a small face-normal contribution. */\n        // R2144: the machined raised armour is truly bevelled. A controlled\n        // contribution from its 3D face normal reveals the roof planes without\n        // the fully flat, per-triangle checkerboarding of earlier builds.\n        const metalFacet=facet>=5.0&&facet<6.0;\n        // R2177: avoid jagged per-triangle metal shading on the phone.\n        const smoothWeight=metalFacet?(facet>=5.65?(mobile?.81:.67):(mobile?.88:.77)):\n          (facet<2.0?(mobile?.985:(software?.94:.90)):\n          (software?.95:(mobile?.985:(constrained?.972:.978))));\n        const faceWeight=1-smoothWeight;\n        const hybridNormal=normalize([\n          smoothNormal[0]*smoothWeight+crystalNormal[0]*faceWeight,\n          smoothNormal[1]*smoothWeight+crystalNormal[1]*faceWeight,\n          smoothNormal[2]*smoothWeight+crystalNormal[2]*faceWeight\n        ]);\n        crystalNormals.push(...hybridNormal);\n        uvs.push(...item.uv);\n        barycentrics.push(...barycentric[index]);\n        facets.push(facet);\n      });";
assert.ok(optimized.includes(anchor));
const baseline=optimized.replace(anchor,former);
const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false]];
const build=(source,p)=>new Function('mobile','constrained','constrainedMobile','auditMode','clamp',source+'return buildOrganismGeometry;')(...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v)))(p[4]);
let bytes=0;
for(const p of profiles){
 const a=build(baseline,p),b=build(optimized,p);
 assert.equal(a.count,b.count);assert.equal(a.topology,b.topology);assert.equal(a.microFibers,b.microFibers);assert.deepEqual(a.sizes,b.sizes);
 for(let i=0;i<a.arrays.length;i++){
  const x=new Uint32Array(a.arrays[i].buffer),y=new Uint32Array(b.arrays[i].buffer);
  assert.equal(x.length,y.length);
  for(let k=0;k<x.length;k++)if(x[k]!==y[k])throw Error('R2516 geometry bit mismatch '+p+' '+i+' '+k);
  bytes+=x.byteLength;
 }
}
for(const key of ['fxMagShaderSubmitMsR2516','fxMagShaderReadyMsR2516','fxMagGeometryBuildMsR2516','fxMagBufferSetupMsR2516','fxMagFirstDrawSubmitMsR2516'])assert.ok(renderer.includes(key));
console.log('R2516 triangle stream parity and boot stage timing: PASS '+profiles.length+' profiles, '+bytes+' bytes');
}

// R2517: exact scalar face-normal/centroid arithmetic parity.
{
const start=renderer.indexOf('  function normalize(vector)'),end=renderer.indexOf('  function boot(attempt=0)');
const optimized=renderer.slice(start,end),anchor="      // R2517: scalar edge and centroid arithmetic preserves the exact\n      // evaluation order while avoiding temporary edge/centroid arrays.\n      const a=vertices[0].crystal,b=vertices[1].crystal,c=vertices[2].crystal;\n      const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2];\n      const vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];\n      const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;\n      const length=Math.hypot(nx,ny,nz)||1;\n      const crystalNormal=faceNormalScratch;\n      crystalNormal[0]=nx/length;crystalNormal[1]=ny/length;crystalNormal[2]=nz/length;\n      const cx=(a[0]+b[0]+c[0])/3,cy=(a[1]+b[1]+c[1])/3,cz=(a[2]+b[2]+c[2])/3;\n      /* R1556: retain outward winding as well as the corrected normal. */\n      if(crystalNormal[0]*cx+crystalNormal[1]*cy+crystalNormal[2]*cz<0){\n        [vertices[1],vertices[2]]=[vertices[2],vertices[1]];\n        crystalNormal[0]=-crystalNormal[0];\n        crystalNormal[1]=-crystalNormal[1];\n        crystalNormal[2]=-crystalNormal[2];\n      }\n",former="      let crystalNormal = normalize(cross(\n        subtract(vertices[1].crystal, vertices[0].crystal),\n        subtract(vertices[2].crystal, vertices[0].crystal)\n      ));\n      const centre = [0, 1, 2].map(index => (\n        vertices[0].crystal[index] + vertices[1].crystal[index] + vertices[2].crystal[index]\n      ) / 3);\n      /* R1556 — normal correction alone was not enough: BACK-face culling uses\n         vertex winding, not the supplied normal. Reverse inward triangles so the\n         closed mineral shell cannot develop the black pin-holes seen in real\n         mobile captures. */\n      if (dot(crystalNormal, centre) < 0) {\n        [vertices[1], vertices[2]] = [vertices[2], vertices[1]];\n        crystalNormal = crystalNormal.map(value => -value);\n      }\n";
assert.ok(optimized.includes(anchor));
const baseline=optimized.replace(anchor,former);
const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false]];
const build=(source,p)=>new Function('mobile','constrained','constrainedMobile','auditMode','clamp',source+'return buildOrganismGeometry;')(...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v)))(p[4]);
let bytes=0;
for(const p of profiles){
 const a=build(baseline,p),b=build(optimized,p);
 assert.equal(a.count,b.count);assert.equal(a.topology,b.topology);assert.equal(a.microFibers,b.microFibers);assert.deepEqual(a.sizes,b.sizes);
 for(let i=0;i<a.arrays.length;i++){
  const x=new Uint32Array(a.arrays[i].buffer),y=new Uint32Array(b.arrays[i].buffer);
  assert.equal(x.length,y.length);
  for(let k=0;k<x.length;k++)if(x[k]!==y[k])throw Error('R2517 geometry bit mismatch '+p+' '+i+' '+k);
  bytes+=x.byteLength;
 }
}
console.log('R2517 exact face-normal parity: PASS '+profiles.length+' profiles, '+bytes+' bytes');
}
// R2518: keep the native triangle hot path free of fixed-width spread iterators.
{
const hotTriangle=renderer.slice(renderer.indexOf('function triangle'),renderer.indexOf('/* R1931'));
for(const spread of ['sphere.push(...item.sphere)','crystal.push(...item.crystal)','sphereNormals.push(...item.sphereNormal)','crystalNormals.push(...hybridNormal)','uvs.push(...item.uv)']){
 assert.ok(!hotTriangle.includes(spread),'R2518 hot triangle spread returned: '+spread);
}
console.log('R2518 fixed-width scalar stream emission: PASS');
}

// R2519: direct scalar hybrid normals retain the complete previous stream.
{
const start=renderer.indexOf('  function normalize(vector)'),end=renderer.indexOf('  function boot(attempt=0)');
const optimized=renderer.slice(start,end),anchor="        // R2519: same normalization, no temporary hybrid vectors.\n        const hx=smoothNormal[0]*smoothWeight+faceX;\n        const hy=smoothNormal[1]*smoothWeight+faceY;\n        const hz=smoothNormal[2]*smoothWeight+faceZ;\n        const hLength=Math.hypot(hx,hy,hz)||1;\n        crystalNormals.push(hx/hLength,hy/hLength,hz/hLength);",former="        const hybridNormal=normalize([\n          smoothNormal[0]*smoothWeight+crystalNormal[0]*faceWeight,\n          smoothNormal[1]*smoothWeight+crystalNormal[1]*faceWeight,\n          smoothNormal[2]*smoothWeight+crystalNormal[2]*faceWeight\n        ]);\n        crystalNormals.push(hybridNormal[0],hybridNormal[1],hybridNormal[2]);";
assert.ok(optimized.includes(anchor));
const baseline=optimized.replace(anchor,former);
const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false],[true,false,false,false,true],[false,false,false,false,true]];
const build=(source,p)=>new Function('mobile','constrained','constrainedMobile','auditMode','clamp',source+'return buildOrganismGeometry;')(...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v)))(p[4]);
let bytes=0;
for(const p of profiles){
 const a=build(baseline,p),b=build(optimized,p);
 assert.equal(a.count,b.count);assert.equal(a.topology,b.topology);assert.equal(a.microFibers,b.microFibers);assert.deepEqual(a.sizes,b.sizes);
 for(let i=0;i<a.arrays.length;i++){
  const x=new Uint32Array(a.arrays[i].buffer),y=new Uint32Array(b.arrays[i].buffer);
  assert.equal(x.length,y.length);
  for(let k=0;k<x.length;k++)if(x[k]!==y[k])throw Error('R2519 geometry bit mismatch '+p+' '+i+' '+k);
  bytes+=x.byteLength;
 }
}
console.log('R2519 exact hybrid-normal parity: PASS '+profiles.length+' profiles, '+bytes+' bytes');
}

// R2520: a frozen independent pre-optimization reference prevents cumulative
// regressions and keeps the contract useful when the implementation evolves.
{
const reference=require('./fixtures/mag-geometry-r2514.cjs');
const start=renderer.indexOf('  function normalize(vector)'),end=renderer.indexOf('  function boot(attempt=0)');
assert.ok(start>=0&&end>start);
const build=new Function('mobile','constrained','constrainedMobile','auditMode','clamp',renderer.slice(start,end)+'return buildOrganismGeometry;');
const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false],[true,false,false,false,true],[false,false,false,false,true]];
let vertices=0,bytes=0;
for(const p of profiles){
 const args=[...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v))];
 const a=reference(...args)(p[4]),b=build(...args)(p[4]);
 assert.equal(a.count,b.count);assert.equal(a.topology,b.topology);assert.equal(a.tendrils,b.tendrils);assert.equal(a.microFibers,b.microFibers);assert.deepEqual(a.sizes,b.sizes);assert.equal(a.arrays.length,b.arrays.length);
 for(let i=0;i<a.arrays.length;i++){
  const x=new Uint32Array(a.arrays[i].buffer),y=new Uint32Array(b.arrays[i].buffer);
  assert.equal(x.length,y.length);
  for(let k=0;k<x.length;k++)if(x[k]!==y[k])throw Error('R2520 frozen reference mismatch '+p+' '+i+' '+k);
  bytes+=x.byteLength;
 }
 vertices+=a.count;
}
console.log('R2520 frozen R2514 reference parity: PASS '+profiles.length+' profiles, '+vertices+' vertices, '+bytes+' bytes');
}

// R2521/R2597: exact upload order and cancellation, desktop and mobile.
{
const from=renderer.indexOf('    // R2597: desktop transfers'),to=renderer.indexOf('    // R2521: bufferData',from);
assert.ok(from>=0&&to>from);
const code=renderer.slice(from,to);
const priorityFrom=renderer.indexOf('    const sharedCriticalR2900='),priorityTo=renderer.indexOf('    function startGeometry(){',priorityFrom);
assert.ok(priorityFrom>=0&&priorityTo>priorityFrom);
const run=new Function('buffers','upload','geometry','attributes','mobile','stage','gl','program','failShader','releaseBootVisuals','root','setTimeout','webgl2','nativeVao','softwareRenderer','constrained','globalThis',renderer.slice(priorityFrom,priorityTo)+code+'geometry.arrays.length=0; gl.complete(); }');
function fixture(mobile,failAt=-1,cancelAt=-1,webgl2=true,allocationFailure=false,profile={}){
 const widths=[3,3,3,3,2,3,1],attributes=[0,1,2,3,4,5,6];
 const geometry={arrays:widths.map((w,i)=>Float32Array.from({length:3*w},(_,k)=>i+k/8)),sizes:widths,count:3};
 const expected=geometry.arrays.map(x=>Array.from(x)),buffers=attributes.map(i=>({i})),copies=[],queue=[],deleted=[],stage={isConnected:true},root={dataset:{}};
 let complete=0,failed=0,released=0,programDeleted=0,vaoDeleted=0,priorityTasks=0;
 if(profile.legacy)root.dataset.fxMagBirthCoreWarmupR618='software-post-first-paint';
 if(profile.shared)root.dataset.fxMagBirthCoreWarmupR618='shared-intro-r2747';
 root.dataset.fxMagBirthLiveR533=profile.active===false?'complete':'active';
 const scheduler=profile.noScheduler?undefined:{postTask(fn,options){assert.equal(options.priority,'user-blocking');if(profile.reject)throw Error('scheduler rejected');priorityTasks++;queue.push(fn);return {catch(){}};}};

 const nativeVao=webgl2&&!allocationFailure?{owner:'mag'}:null;
 const gl={isContextLost:()=>false,deleteBuffer:b=>deleted.push(b.i),deleteProgram:()=>programDeleted++,complete:()=>complete++,deleteVertexArray:v=>{assert.equal(v,nativeVao);vaoDeleted++;}};
 run(buffers,(buffer,data,index,size)=>{assert.equal(buffer.i,index);assert.equal(size,widths[index]);if(index===failAt)throw Error('upload interrupted');copies.push(Array.from(data));},geometry,attributes,mobile,stage,gl,{},()=>failed++,()=>released++,root,fn=>queue.push(fn),webgl2,nativeVao,profile.software!==false,profile.constrained!==false,{scheduler});
 let tasks=0;
 assert.equal(copies.length,0);assert.equal(queue.length,1);
 while(queue.length){for(let i=0;i<copies.length;i++)assert.equal(geometry.arrays[i],null);for(let i=copies.length;i<7;i++)assert.ok(geometry.arrays[i] instanceof Float32Array);if(copies.length===cancelAt)stage.isConnected=false;queue.shift()();tasks++;}
 assert.equal(geometry.arrays.length,0);assert.equal(geometry.count,3);
 if(failAt>=0||cancelAt>=0||allocationFailure){assert.equal(complete,0);assert.equal(programDeleted,1);assert.equal(vaoDeleted,nativeVao?1:0);assert.deepEqual(deleted,attributes);assert.equal(failed,failAt>=0||allocationFailure?1:0);assert.equal(released,cancelAt>=0?1:0);}
 else{assert.deepEqual(copies,expected);assert.equal(complete,1);assert.equal(deleted.length,0);assert.equal(vaoDeleted,0);assert.equal(tasks,8);}
 assert.equal(priorityTasks,profile.legacy&&profile.active!==false&&!mobile&&profile.software!==false&&profile.constrained!==false&&!profile.noScheduler&&!profile.reject?tasks:0);
}
fixture(false);fixture(true);fixture(false,4);fixture(false,-1,3);fixture(true,4);fixture(true,-1,3);
fixture(false,-1,7);fixture(true,-1,7);
fixture(false,-1,0);fixture(true,-1,0);
// R2721: verify both compatibility paths and failed VAO allocation.
fixture(false,-1,-1,false);fixture(true,4,-1,false);fixture(false,-1,3,false);
fixture(false,-1,-1,true,true);fixture(true,-1,-1,true,true);
// R2918: run the very same seven-stream fixture on the real priority
// scheduler, including loss/cancellation and all noneligible fallbacks.
const legacy={legacy:true};
fixture(false,-1,-1,true,false,legacy);
fixture(false,4,-1,true,false,legacy);
fixture(false,-1,0,true,false,legacy);
fixture(false,-1,3,true,false,legacy);
fixture(false,-1,7,true,false,legacy);
fixture(true,-1,-1,true,false,legacy);
for(const profile of [{...legacy,active:false},{...legacy,software:false},{...legacy,constrained:false},{...legacy,noScheduler:true},{...legacy,reject:true},{shared:true}])fixture(false,-1,-1,true,false,profile);
console.log('R2918 actual priority transfer order, rollback and noneligible paths: PASS');
assert.ok(renderer.includes("root.dataset.fxCrystalOrganismR326='restoring';destroy();requestAnimationFrame(()=>boot());"));
console.log('R2679 exact seven streams, isolated first transfer and commit tasks, immediate CPU release, desktop/mobile rollback including pre-upload and final handoff: PASS');
}

// R2522: execute the real cleanup closures, including repeated invocation.
{
const a=renderer.indexOf('    let bootAnimation=null,bootVisualsReleased=false;'),b=renderer.indexOf("    if(mobile)root.dataset.fxMagMobileBreathBindingR2045",a);
assert.ok(a>=0&&b>a);
let removed=0,cancelled=0,unsubscribed=0;
const sync=()=>{};
const root={dataset:{fxRecoveryFullStage:'active',fxRecoveryNative:'ready'}};
const cleanup=new Function('root','stage','mobileBreathPreference','syncMobileBreathOpacity',renderer.slice(a,b)+'return {releaseBootVisuals,setAnimation:a=>{bootAnimation=a;}};')(root,{remove(){removed++;}},{removeEventListener(name,fn){assert.equal(name,'change');assert.equal(fn,sync);unsubscribed++;}},sync);
cleanup.setAnimation({cancel(){cancelled++;}});cleanup.releaseBootVisuals();cleanup.releaseBootVisuals();
assert.equal(removed,1);assert.equal(cancelled,1);assert.equal(unsubscribed,1);assert.deepEqual(root.dataset,{});
const c=renderer.indexOf('    function discardPendingProgram(){'),d=renderer.indexOf('    function failShader(error)',c);
assert.ok(c>=0&&d>c);
const calls=[],gl={deleteShader:s=>calls.push(s),deleteProgram:p=>calls.push(p)};
const discard=new Function('gl','pendingProgram',renderer.slice(c,d)+'return discardPendingProgram;')(gl,{vertex:'vertex',fragment:'fragment',program:'program'});
discard();discard();assert.deepEqual(calls,['vertex','fragment','program']);
assert.ok(renderer.includes('if(!stage.isConnected||gl.isContextLost()){abortBoot();return;}'));
assert.ok(renderer.includes('if(shaderPollCount>750){abortBoot('));
assert.ok(renderer.includes('pendingProgram=null; // ownership passes to the two-result boot join'));
assert.ok(renderer.includes('if (!gl) {\n      releaseBootVisuals();'));
assert.ok(renderer.includes('releaseBootVisuals();\n      if(window.FormatXCoreMobileV69?.destroy===destroy)'));
console.log('R2522 idempotent native visual and pending shader cleanup: PASS');
}

// R2523: exercise the exact cooperative scheduler with deterministic clocks.
{
const a=renderer.indexOf('  function runGeometrySlices('),b=renderer.indexOf('  function* buildOrganismGeometrySteps(',a);
assert.ok(a>=0&&b>a);
const run=new Function(renderer.slice(a,b)+'return runGeometrySlices;')();
let clock=0,queued=[],result=null,aborts=0,steps=0;
function* work(){for(let i=0;i<20;i++){steps++;clock+=3;yield;}return 'mesh';}
run(work(),()=>true,(value,ms)=>{result={value,ms};},()=>{aborts++;},()=>clock,fn=>queued.push(fn));
assert.equal(steps,0);assert.equal(queued.length,1);
queued.shift()();assert.equal(steps,3);assert.equal(result,null);
while(queued.length)queued.shift()();assert.deepEqual(result,{value:'mesh',ms:60});assert.equal(aborts,0);
let alive=true,closed=0;clock=0;queued=[];result=null;
function* cancellable(){try{for(let i=0;i<20;i++){clock+=3;yield;}}finally{closed++;}}
run(cancellable(),()=>alive,()=>{throw Error('cancelled mesh published');},()=>{aborts++;},()=>clock,fn=>queued.push(fn));
queued.shift()();alive=false;queued.shift()();assert.equal(closed,1);assert.equal(aborts,1);assert.equal(queued.length,0);
function* bad(){throw Error('mesh failure');}
run(bad(),()=>true,()=>{throw Error('failed mesh published');},e=>{assert.equal(e.message,'mesh failure');aborts++;},()=>clock,fn=>queued.push(fn));
queued.shift()();assert.equal(aborts,2);assert.equal(queued.length,0);
assert.ok(renderer.includes('runGeometrySlices(buildOrganismGeometrySteps(softwareRenderer,sculptedTrial,unifiedMag),'));
assert.ok(renderer.includes('fxMagGeometryCpuMsR2523'));
console.log('R2523 cooperative geometry scheduling, cancellation and failure: PASS');
}

// R2525: timing statistics and actual sliced output against the frozen baseline.
{
const from=renderer.indexOf('  function normalize(vector)'),to=renderer.indexOf('  function boot(attempt=0)');
assert.ok(from>=0&&to>from);
const factory=new Function('mobile','constrained','constrainedMobile','auditMode','clamp',renderer.slice(from,to)+'return {runGeometrySlices,buildOrganismGeometrySteps};');
const reference=require('./fixtures/mag-geometry-r2514.cjs');
const profiles=[[false,false,false,false,false],[true,true,true,false,true]];
for(const p of profiles){
 const args=[...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v))];
 const api=factory(...args),iterator=api.buildOrganismGeometrySteps(p[4]);
 let clock=0,queued=[],result=null;
 const timed={next(){clock+=3;return iterator.next();},return(){return iterator.return();}};
 api.runGeometrySlices(timed,()=>true,(value,ms,stats)=>{result={value,ms,stats};},()=>{throw Error('unexpected abort');},()=>clock,fn=>queued.push(fn));
 assert.equal(result,null);
 while(queued.length)queued.shift()();
 assert.ok(result.stats.sliceCount>1);
 assert.equal(result.stats.maxSliceMs,9);
 assert.equal(result.ms,clock);
 const a=reference(...args)(p[4]),b=result.value;
 assert.equal(a.count,b.count);assert.equal(a.topology,b.topology);assert.equal(a.microFibers,b.microFibers);assert.equal(a.tendrils,b.tendrils);
 assert.deepEqual(a.sizes,b.sizes);assert.equal(a.arrays.length,b.arrays.length);
 for(let i=0;i<a.arrays.length;i++){
  const x=new Uint32Array(a.arrays[i].buffer),y=new Uint32Array(b.arrays[i].buffer);
  assert.equal(x.length,y.length);
  for(let k=0;k<x.length;k++)if(x[k]!==y[k])throw Error('R2525 sliced output mismatch '+p+' '+i+' '+k);
 }
}
assert.ok(renderer.includes('values.length=0;\n      yield;'));
console.log('R2525 exact sliced geometry and per-slice timing: PASS');
}

// R2526: CPU completion and GPU ownership transfer must be separate tasks.
{
const a=renderer.indexOf('  function runGeometrySlices('),b=renderer.indexOf('  function* buildOrganismGeometrySteps(',a);
assert.ok(a>=0&&b>a);
const run=new Function(renderer.slice(a,b)+'return runGeometrySlices;')();
let clock=0,queue=[],ready=0,aborted=0,alive=true,stats;
function* mesh(){clock+=4;yield;clock+=2;return 'complete';}
const start=()=>run(mesh(),()=>alive,(value,cpu,info)=>{assert.equal(value,'complete');assert.equal(cpu,6);stats=info;ready++;},()=>{aborted++;},()=>clock,fn=>queue.push(fn));
start();assert.equal(queue.length,1);queue.shift()();assert.equal(ready,0);assert.equal(queue.length,1);
clock+=5;const handoff=queue.shift();handoff();handoff();assert.equal(ready,1);assert.equal(aborted,0);assert.equal(stats.completedAt,6);assert.equal(stats.handoffMs,5);assert.equal(stats.maxSliceMs,6);assert.equal(stats.sliceCount,1);
clock=0;queue=[];start();queue.shift()();alive=false;const cancel=queue.shift();cancel();cancel();assert.equal(ready,1);assert.equal(aborted,1);assert.equal(queue.length,0);
assert.ok(renderer.includes('fxMagGeometryHandoffMsR2526'));
assert.ok(renderer.includes('stats.completedAt-geometryStart'));
console.log('R2526 isolated GPU handoff, exact-once ownership and cancellation: PASS');
}

// R2527: identical language notifications must not replace text nodes.
{
const from=mini.indexOf('const COPY='),to=mini.indexOf('function addStyle()',from);
const start=mini.indexOf('  function syncCopy(){'),end=mini.indexOf('\n  launcher.addEventListener',start);
assert.ok(from>=0&&to>from&&start>=0&&end>start);
let writes=0;
const dataset=new Proxy({}, {set(o,k,v){writes++;o[k]=v;return true;}});
const root={lang:'hu',dataset};
function element(){
 let content='',title='',attrs={};
 return {get textContent(){return content;},set textContent(v){writes++;content=v;},
  get title(){return title;},set title(v){writes++;title=v;},
  getAttribute:k=>attrs[k]??null,setAttribute(k,v){writes++;attrs[k]=v;}};
}
function button(key,type){const span=element(),b=element();return {dataset:{[type]:key},querySelector:k=>k==='span'?span:b,span,b};}
const actions=['ask','menu','sound','language','shape'].map(k=>button(k,'action'));
const nav=['hero','experience','capabilities','pricing','system','resources'].map(k=>button(k,'section'));
const launcher=element(),title=element(),subtitle=element(),close=element(),controlLabel=element(),navLabel=element(),foot=element();
const sync=new Function('root','launcher','title','subtitle','close','controlLabel','navLabel','foot','actions','nav',mini.slice(from,to)+mini.slice(start,end)+'return syncCopy;')(root,launcher,title,subtitle,close,controlLabel,navLabel,foot,{querySelectorAll:()=>actions},{querySelectorAll:()=>nav});
sync();const initial=writes;assert.ok(initial>0);assert.equal(root.dataset.fxMiniMagLanguageR459,'hu');assert.equal(actions[0].b.textContent,'Kérdezz');
for(let i=0;i<2000;i++)sync();assert.equal(writes,initial);
root.lang='en';sync();assert.equal(root.dataset.fxMiniMagLanguageR459,'en');assert.equal(actions[0].b.textContent,'Ask');assert.equal(nav[0].b.textContent,'Home');
const english=writes;sync();assert.equal(writes,english);
nav[0].b.textContent='wrong';sync();assert.equal(nav[0].b.textContent,'Home');assert.equal(writes,english+2);
root.lang='hu';sync();assert.equal(actions[0].b.textContent,'Kérdezz');assert.equal(nav[0].b.textContent,'Kezdőlap');
console.log('R2527 Mini MAG copy reconciliation: PASS 2000 unchanged events, bilingual round trip and repair');
}

// R2528: execute actual boot visual/context setup on detached DOM mocks.
{
const from=renderer.indexOf("    const stage = document.createElement('div');"),to=renderer.indexOf("    const debugInfo=gl.getExtension('WEBGL_debug_renderer_info');",from);
assert.ok(from>=0&&to>from);
const code=renderer.slice(from,to);
// R2549: extracted boot code must retain its actual timing dependency.
const timingFrom=renderer.indexOf('  function recordBootPhase('),timingTo=renderer.indexOf('  function boot(attempt=0)',timingFrom);
assert.ok(timingFrom>=0&&timingTo>timingFrom);
const boot=new Function('document','root','host','VERSION','REVISION','mobile','reduced','matchMedia','constrained','devicePixelRatio','mobileVisualProof','surfaceEnergyFunctionalCheck','HTMLElement','dispatchEvent','CustomEvent','performance','const sculptedTrial=false;'+renderer.slice(timingFrom,timingTo)+code+'return {stage,canvas,gl,webgl2,releaseBootVisuals};');
for(const [mobile,reduce,mode,birth] of [[false,false,'webgl2',false],[true,false,'webgl2',true],[true,true,'webgl',false],[true,false,'none',true],[false,false,'none',false]]){
 let connected=false,mounts=0,animations=0,cancels=0,removals=0,subscribes=0,unsubscribes=0,fallbacks=0;
 const root={dataset:{fxMagBirthLiveR533:birth?'active':'idle'},getAttribute:()=>null};
 const styles=()=>{const values={};return {values,setProperty(k,v){assert.equal(connected,false,'style applied after mount');values[k]=v;},removeProperty(k){delete values[k];}};};
 const canvas={style:styles(),setAttribute(){},getContext(type){assert.equal(connected,false);return type===mode?{type}:null;},animate(){assert.ok(connected);animations++;return {cancel(){cancels++;}};}};
 const stage={style:styles(),dataset:{},setAttribute(){},appendChild(n){assert.equal(n,canvas);assert.equal(connected,false);},remove(){removals++;connected=false;}};
 const document={createElement:n=>n==='div'?stage:canvas,querySelector:()=>null};
 const host={prepend(n){assert.equal(n,stage);assert.ok(stage.style.values.background);assert.ok(canvas.style.values.filter);assert.equal(connected,false);connected=true;mounts++;}};
 const preference={matches:reduce,addEventListener(){subscribes++;},removeEventListener(){unsubscribes++;}};
 let clock=0;const measures=new Map();
 const performance={now:()=>++clock,clearMeasures:key=>measures.delete(key),measure:(key,range)=>measures.set(key,range)};
 const result=boot(document,root,host,'test','test',mobile,{matches:reduce},()=>preference,false,2,false,false,class{},()=>{fallbacks++;},class{},performance);
 assert.equal(measures.size,1);
 assert.deepEqual(measures.get('fx-mag-boot-r2548:context-create'),{start:1,end:2});
 if(mode==='none'){
  assert.equal(result,undefined);assert.equal(mounts,0);assert.equal(animations,0);assert.equal(fallbacks,1);assert.equal(removals,1);
 }else{
  assert.equal(result.gl.type,mode);assert.equal(result.webgl2,mode==='webgl2');assert.equal(mounts,1);assert.equal(animations,reduce?0:1);assert.equal(fallbacks,0);
  if(birth)assert.equal(stage.style.values.opacity,'0');
  result.releaseBootVisuals();result.releaseBootVisuals();
  assert.equal(removals,1);assert.equal(cancels,reduce?0:1);
 }
 assert.equal(subscribes,mobile?1:0);assert.equal(unsubscribes,subscribes);
}
console.log('R2528 detached native stage, WebGL fallback and animation ownership: PASS five profiles');
}

// R2531: subdivide body rows without changing any emitted vertex or stream.
{
const from=renderer.indexOf('  function normalize(vector)'),to=renderer.indexOf('  function boot(attempt=0)');
assert.ok(from>=0&&to>from);
const current=renderer.slice(from,to);
const anchor="        if(lat>0)emitBodyTriangle(a,b,c,facet);\n        if(lat<latitudeSegments-1)emitBodyTriangle(b,d,c,facet+.004);\n        // R2531: a dense latitude row is not an indivisible work unit.\n        // Yield only after a complete cell; retain the exact triangle order.\n        if((lon&31)===31&&lon+1<longitudeSegments)yield;\n      }\n      upper=lower;\n      yield;",former="        if(lat>0)emitBodyTriangle(a,b,c,facet);\n        if(lat<latitudeSegments-1)emitBodyTriangle(b,d,c,facet+.004);\n      }\n      upper=lower;\n      yield;";
assert.ok(current.includes(anchor));
const previous=current.replace(anchor,former);
const build=source=>new Function('mobile','constrained','constrainedMobile','auditMode','clamp',source+'return buildOrganismGeometrySteps;');
const profiles=[[false,false,false,false,false,72,144],[true,false,false,false,false,40,80],[true,true,true,false,false,30,60],[false,true,false,false,false,48,96],[true,true,true,true,true,28,56],[false,true,false,true,true,28,56],[true,false,false,true,false,40,80],[false,false,false,true,false,72,144],[true,false,false,false,true,28,56],[false,false,false,false,true,28,56]];
const drain=iterator=>{let step,yields=0;while(!(step=iterator.next()).done)yields++;return {geometry:step.value,yields};};
let added=0,bytes=0;
for(const p of profiles){
 const args=[...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v))];
 const a=drain(build(previous)(...args)(p[4])),b=drain(build(current)(...args)(p[4]));
 const expected=p[5]*Math.floor((p[6]-1)/32);
 assert.equal(b.yields-a.yields,expected);
 assert.equal(a.geometry.count,b.geometry.count);assert.equal(a.geometry.topology,b.geometry.topology);assert.equal(a.geometry.tendrils,b.geometry.tendrils);assert.equal(a.geometry.microFibers,b.geometry.microFibers);
 assert.deepEqual(a.geometry.sizes,b.geometry.sizes);
 assert.equal(a.geometry.arrays.length,b.geometry.arrays.length);
 for(let i=0;i<a.geometry.arrays.length;i++){
  const x=new Uint32Array(a.geometry.arrays[i].buffer),y=new Uint32Array(b.geometry.arrays[i].buffer);
  assert.equal(x.length,y.length);
  for(let k=0;k<x.length;k++)if(x[k]!==y[k])throw Error('R2531 cell-sliced stream mismatch '+p+' '+i+' '+k);
  bytes+=x.byteLength;
 }
 added+=expected;
}
console.log('R2531 exact cell subdivisions: PASS '+profiles.length+' profiles, '+added+' additional yield boundaries, '+bytes+' bytes');
}

// R2532: the active recessed optical ellipsoid keeps all seven streams exact.
{
const from=renderer.indexOf('  function normalize(vector)'),to=renderer.indexOf('  function boot(attempt=0)');
assert.ok(from>=0&&to>from);
const current=renderer.slice(from,to);
const anchor="    function guardianTriangle(vertices,facet,origin=[0,0,0]){\n      // R2532: scalar optical surface emission. Preserve the previous\n      // outward-facing winding and exact normalization arithmetic.\n      const a=vertices[0].crystal,b=vertices[1].crystal,c=vertices[2].crystal;\n      const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2];\n      const vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];\n      let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;\n      const length=Math.hypot(nx,ny,nz)||1;\n      nx/=length;ny/=length;nz/=length;\n      const cx=(a[0]+b[0]+c[0])/3-origin[0];\n      const cy=(a[1]+b[1]+c[1])/3-origin[1];\n      const cz=(a[2]+b[2]+c[2])/3-origin[2];\n      if(nx*cx+ny*cy+nz*cz<0){\n        [vertices[1],vertices[2]]=[vertices[2],vertices[1]];\n        nx=-nx;ny=-ny;nz=-nz;\n      }\n      const faceX=nx*.22,faceY=ny*.22,faceZ=nz*.22;\n      for(let index=0;index<3;index++){\n        const item=vertices[index],smooth=item.crystalNormal;\n        sphere.push(item.sphere[0],item.sphere[1],item.sphere[2]);\n        crystal.push(item.crystal[0],item.crystal[1],item.crystal[2]);\n        sphereNormals.push(item.sphereNormal[0],item.sphereNormal[1],item.sphereNormal[2]);\n        const hx=(smooth?smooth[0]:nx)*.78+faceX;\n        const hy=(smooth?smooth[1]:ny)*.78+faceY;\n        const hz=(smooth?smooth[2]:nz)*.78+faceZ;\n        const hLength=Math.hypot(hx,hy,hz)||1;\n        crystalNormals.push(hx/hLength,hy/hLength,hz/hLength);\n        uvs.push(item.uv[0],item.uv[1]);\n        barycentrics.push(index===0?1:0,index===1?1:0,index===2?1:0);\n        facets.push(facet);\n      }\n    }\n",former="    function guardianTriangle(vertices,facet,origin=[0,0,0]){\n      let faceNormal=normalize(cross(\n        subtract(vertices[1].crystal,vertices[0].crystal),\n        subtract(vertices[2].crystal,vertices[0].crystal)\n      ));\n      const centre=[0,1,2].map(axis=>\n        (vertices[0].crystal[axis]+vertices[1].crystal[axis]+vertices[2].crystal[axis])/3\n      );\n      const localCentre=subtract(centre,origin);\n      if(dot(faceNormal,localCentre)<0){\n        [vertices[1],vertices[2]]=[vertices[2],vertices[1]];\n        faceNormal=faceNormal.map(value=>-value);\n      }\n      const barycentric=[[1,0,0],[0,1,0],[0,0,1]];\n      vertices.forEach((item,index)=>{\n        sphere.push(...item.sphere);\n        crystal.push(...item.crystal);\n        sphereNormals.push(...item.sphereNormal);\n        const smoothNormal=item.crystalNormal||faceNormal;\n        const hybridNormal=normalize([\n          smoothNormal[0]*.78+faceNormal[0]*.22,\n          smoothNormal[1]*.78+faceNormal[1]*.22,\n          smoothNormal[2]*.78+faceNormal[2]*.22\n        ]);\n        crystalNormals.push(...hybridNormal);\n        uvs.push(...item.uv);\n        barycentrics.push(...barycentric[index]);\n        facets.push(facet);\n      });\n    }\n";
assert.ok(current.includes(anchor));
const previous=current.replace(anchor,former);
const build=source=>new Function('mobile','constrained','constrainedMobile','auditMode','clamp',source+'return buildOrganismGeometry;');
const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false],[true,false,false,false,true],[false,false,false,false,true]];
let bytes=0,vertices=0;
for(const p of profiles){
 const args=[...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v))];
 const a=build(previous)(...args)(p[4]),b=build(current)(...args)(p[4]);
 assert.equal(a.count,b.count);assert.equal(a.topology,b.topology);assert.equal(a.tendrils,b.tendrils);assert.equal(a.microFibers,b.microFibers);assert.deepEqual(a.sizes,b.sizes);assert.equal(a.arrays.length,b.arrays.length);
 for(let i=0;i<a.arrays.length;i++){
  const x=new Uint32Array(a.arrays[i].buffer),y=new Uint32Array(b.arrays[i].buffer);
  assert.equal(x.length,y.length);
  for(let k=0;k<x.length;k++)if(x[k]!==y[k])throw Error('R2532 optical stream mismatch '+p+' '+i+' '+k);
  bytes+=x.byteLength;
 }
 vertices+=a.count;
}
console.log('R2532 exact optical guardian emission: PASS '+profiles.length+' profiles, '+vertices+' vertices, '+bytes+' bytes');
}

 // R2537: cached integer grid and fractional fibre samples retain exact bytes.
{
 const renderer=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
 const start=renderer.indexOf('  function normalize(vector)'),end=renderer.indexOf('  function boot(attempt=0)');
 const current=renderer.slice(start,end);
 const cached="    // R2537: cache exact integer-grid trigonometry; fractional fibre samples\n    // retain the original arithmetic and distinct seam endpoints.\n    // R2587: retain the original normalized coordinate and angle as well.\n    const latitudeTrig=Array.from({length:latitudeSegments+1},(_,i)=>{\n      const latitude=i/latitudeSegments,phi=latitude*Math.PI;\n      return [Math.sin(phi),Math.cos(phi),latitude,phi];\n    });\n    const longitudeTrig=Array.from({length:longitudeSegments+1},(_,i)=>{\n      const longitude=i/longitudeSegments,theta=longitude*Math.PI*2;\n      return [Math.cos(theta),Math.sin(theta),longitude,theta];\n    });\n    function vertex(latitudeIndex, longitudeIndex) {\n      const latTrig=Number.isInteger(latitudeIndex)?latitudeTrig[latitudeIndex]:null;\n      const lonTrig=Number.isInteger(longitudeIndex)?longitudeTrig[longitudeIndex]:null;\n      const latitude=latTrig?latTrig[2]:latitudeIndex/latitudeSegments;\n      const longitude=lonTrig?lonTrig[2]:longitudeIndex/longitudeSegments;\n      const phi=latTrig?latTrig[3]:latitude*Math.PI;\n      const theta=lonTrig?lonTrig[3]:longitude*Math.PI*2;\n      const sinPhi=latTrig?latTrig[0]:Math.sin(phi);\n      const direction=[sinPhi*(lonTrig?lonTrig[0]:Math.cos(theta)),latTrig?latTrig[1]:Math.cos(phi),sinPhi*(lonTrig?lonTrig[1]:Math.sin(theta))];\n      const spherePosition=[direction[0]*.91,direction[1]*.91,direction[2]*.91];",uncached="    function vertex(latitudeIndex, longitudeIndex) {\n      const latitude=latitudeIndex/latitudeSegments;\n      const longitude=longitudeIndex/longitudeSegments;\n      const phi=latitude*Math.PI;\n      const theta=longitude*Math.PI*2;\n      const sinPhi=Math.sin(phi);\n      const direction=[sinPhi*Math.cos(theta),Math.cos(phi),sinPhi*Math.sin(theta)];\n      const spherePosition=direction.map(value=>value*.91);";
 const oldPos="const crystalPosition=direction.map(value=>value*radial*organic);",newPos="const crystalPosition=[direction[0]*radial*organic,direction[1]*radial*organic,direction[2]*radial*organic];";
 assert.ok(current.includes(cached)&&current.includes(newPos));
 const previous=current.replace(cached,uncached).replace(newPos,oldPos);
 const build=source=>new Function('mobile','constrained','constrainedMobile','auditMode','clamp',source+'return buildOrganismGeometry;');
 const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false],[true,false,false,false,true],[false,false,false,false,true]];
 let bytes=0,vertices=0;
 for(const p of profiles){
  const args=[...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v))];
  const a=build(previous)(...args)(p[4]),b=build(current)(...args)(p[4]);
  for(const key of ['count','topology','tendrils','microFibers'])assert.equal(a[key],b[key]);
  assert.deepEqual(a.sizes,b.sizes);assert.equal(a.arrays.length,b.arrays.length);
  for(let i=0;i<a.arrays.length;i++){
   const x=new Uint32Array(a.arrays[i].buffer),y=new Uint32Array(b.arrays[i].buffer);
   assert.equal(x.length,y.length);
   for(let j=0;j<x.length;j++)if(x[j]!==y[j])throw Error('R2537 exact grid mismatch '+p+' '+i+' '+j);
   bytes+=x.byteLength;
  }
  vertices+=a.count;
 }
 console.log('R2537 exact grid trig cache: PASS '+profiles.length+' profiles, '+vertices+' vertices, '+bytes+' bytes');
}

 // R2539: compare the real cached render submission with the old shader state.
{
 const renderer=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
 const start=renderer.indexOf('  function createScalarUniformCache('),end=renderer.indexOf('  function boot(attempt=0)',start);
 assert.ok(start>=0&&end>start);
 const create=new Function(renderer.slice(start,end)+'return createScalarUniformCache;')();
 const keys=['uTime','uEnergy','uBreath','uMorph','uAspect','uSiteProgress','uSurfacePulse','uReferenceEmission','uReferenceSculpted','uReferenceArchive','uReferenceBeat'];
 const begin=renderer.indexOf('      scalarUniforms.write(0,'),finish=renderer.indexOf('      /* R1938',begin);
 assert.ok(begin>=0&&finish>begin);
 const commerceStart=renderer.indexOf('  function commerceReadingFrame('),commerceEnd=renderer.indexOf('  // R2767:',commerceStart);
 assert.ok(commerceStart>=0&&commerceEnd>commerceStart);
 const commerceReadingFrame=new Function(renderer.slice(commerceStart,commerceEnd)+'return commerceReadingFrame;')();
 const root={dataset:{}};
 let viewportWidth=1440;
 const plate={naturalWidth:0};
 const backgrounds=[];
 const stage={dataset:{},style:{setProperty:(name,value,priority)=>backgrounds.push([name,value,priority])}};
 const matchMedia=()=>({matches:false});
 const submit=new Function('commerceReadingFrame','root','matchMedia','gl','scalarUniforms','uniforms','simulationTime','energy','breath','morph','aspect','siteProgress','now','surfacePulseStart','SURFACE_PULSE_WINDOW_MS','px','py','rotationX','pointerTiltX','rotationY','pointerTiltY','rotationZ','innerWidth','referencePlate','referenceLayerActive','stage','nativeStageBackground','const sculptedVisible=false,ownArchive=false,pulseClockOverride=null,directSoftwareSurfaceResponse=false,performance={now:()=>now};'+renderer.slice(begin,finish));
 const state=new Map();let calls=0;
 const gl={uniform1f:(key,v)=>{calls++;state.set(key,Math.fround(v));},uniform2f(){},uniform3f(){}};
 const uniforms=Object.fromEntries(keys.map(k=>[k,k]));
 uniforms.uPointer='uPointer';uniforms.uRotation='uRotation';
 const cache=create(gl);
 const frame=(time,energy,breath,morph,aspect,progress,now,pulse)=>{
   submit(commerceReadingFrame,root,matchMedia,gl,cache,uniforms,time,energy,breath,morph,aspect,progress,now,pulse,1000,0,0,0,0,0,0,0,viewportWidth,plate,state.get('uReferenceEmission')===1,stage,'native-background');
   const elapsed=(now-pulse)/1000;
   const expected=[time,energy,breath,morph,aspect,progress,elapsed>=0&&elapsed<=1?elapsed:-1,viewportWidth>=1200&&plate.naturalWidth>0&&root.dataset.fxArchiveDock!=='active'&&root.dataset.fxArchiveCinema!=='active'?1:0,0,0,0];
   keys.forEach((key,i)=>assert.ok(Object.is(state.get(key),Math.fround(expected[i])),'shader state '+key));
 };
 frame(0,.43,.12,0,1.5,0,0,-Infinity);assert.equal(calls,11);
 for(let i=1;i<=120;i++)frame(i/60,.43,.12,0,1.5,0,i*16,-Infinity);
 assert.equal(calls,131);
 const before=calls;frame(2,.43+1e-10,.12,0,1.5,0,2000,-Infinity);assert.equal(calls,before);
 frame(2,.43,.12,-0,1.5,0,2000,-Infinity);assert.equal(calls,before+1);
 frame(2,.43,.12,0,1.5,0,2100,2000);assert.equal(calls,before+3);
 for(const key of keys)state.set(key,999);
 cache.invalidate();const dirty=calls;frame(2,.43,.12,0,1.5,0,2100,2000);assert.equal(calls,dirty+11);
 const restored=create(gl);assert.ok(restored.write(0,'uTime',2));
 assert.ok(restored.write(0,'uTime',Infinity));assert.ok(restored.write(0,'uTime',Infinity));
 assert.ok(renderer.includes('if(scenePasses.size)scalarUniforms.invalidate();'));
 cache.invalidate();plate.naturalWidth=2048;frame(2,.43,.12,0,1.5,0,2240,-Infinity);
 assert.equal(state.get('uReferenceEmission'),1);
 assert.deepEqual(backgrounds.at(-1),['background','none','important']);
 root.dataset.fxArchiveCinema='active';frame(2,.43,.12,0,1.5,0,2240,-Infinity);
 assert.equal(state.get('uReferenceEmission'),0);
 assert.deepEqual(backgrounds.at(-1),['background','native-background','important']);
 delete root.dataset.fxArchiveCinema;viewportWidth=390;frame(2,.43,.12,0,1.5,0,2240,-Infinity);
 assert.equal(state.get('uReferenceEmission'),0);
 console.log('R2539 float32 shader state, signed zero, nonfinite, external pass and program reset: PASS; 120 steady frames: 131 scalar submissions (including three native uniforms)');
}

 // R2540: exact optical ring work units and independent frozen baseline.
{
 const renderer=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
 const start=renderer.indexOf('  function normalize(vector)'),end=renderer.indexOf('  function boot(attempt=0)');
 const current=renderer.slice(start,end);
 const cached="    function* appendEllipsoid(center,radii,facetBase=.72,latSteps=8,lonSteps=14,rotZ=0){\n      const [cx,cy,cz]=center,[rx0,ry0,rz0]=radii;\n      const czr=Math.cos(rotZ),szr=Math.sin(rotZ);\n      // R2540: cache exact longitude trig and radii divisors once.\n      const longitude=Array.from({length:lonSteps},(_,ix)=>{\n        const u=ix/lonSteps,th=u*Math.PI*2;\n        return [u,Math.cos(th),Math.sin(th)];\n      });\n      const dx=Math.max(.001,rx0),dy=Math.max(.001,ry0),dz=Math.max(.001,rz0);\n      // R2579: stream two optical latitude rows, not a retained full grid.\n      const buildOpticalRow=iy=>{\n        const v=iy/latSteps;\n        const phi=v*Math.PI;\n        const sp=Math.sin(phi),cp=Math.cos(phi);\n        const ly=cp*ry0,normalY=cp/dy;\n        const row=[];\n        for(let ix=0;ix<lonSteps;ix++){\n          const [u,cosTh,sinTh]=longitude[ix];\n          const radialX=cosTh*sp,radialZ=sinTh*sp;\n          const lx=radialX*rx0,lz=radialZ*rz0;\n          const x=cx+lx*czr-ly*szr;\n          const y=cy+lx*szr+ly*czr;\n          const z=cz+lz;\n          const nLocal=normalize([\n            radialX/dx,\n            normalY,\n            radialZ/dz\n          ]);\n          const nx=nLocal[0]*czr-nLocal[1]*szr;\n          const ny=nLocal[0]*szr+nLocal[1]*czr;\n          const normal=normalize([nx,ny,nLocal[2]]);\n          const dir=normalize([x,y,z]);\n          row.push({\n            sphere:[dir[0]*.88,dir[1]*.88,dir[2]*.88],\n            crystal:[x,y,z],\n            sphereNormal:dir,\n            crystalNormal:normal,\n            uv:[u,v]\n          });\n        }\n        return row;\n      };\n      // R2592: one optical triangle scratch array, reset after possible winding reversal.\n      const opticalSlots=[null,null,null];\n      function emitOptical(a,b,c,facet){\n        opticalSlots[0]=a;opticalSlots[1]=b;opticalSlots[2]=c;\n        guardianTriangle(opticalSlots,facet,center);\n      }\n      let upper=buildOpticalRow(0);\n      yield;\n      for(let iy=0;iy<latSteps;iy++){\n        const lower=buildOpticalRow(iy+1);\n        yield;\n        for(let ix=0;ix<lonSteps;ix++){\n          const nx=(ix+1)%lonSteps;\n          const facet=facetBase+.18*random(ix+iy*13,iy*29+ix);\n          emitOptical(upper[ix],upper[nx],lower[ix],facet);\n          emitOptical(upper[nx],lower[nx],lower[ix],facet+.007);\n        }\n        upper=lower;\n        // Keep every triangle in its original order, but make each optical\n        // ring independently schedulable by the existing 8ms CPU governor.\n        yield;\n      }\n    }\n",uncached="    function appendEllipsoid(center,radii,facetBase=.72,latSteps=8,lonSteps=14,rotZ=0){\n      const [cx,cy,cz]=center,[rx0,ry0,rz0]=radii;\n      const czr=Math.cos(rotZ),szr=Math.sin(rotZ);\n      const grid=[];\n      for(let iy=0;iy<=latSteps;iy++){\n        const v=iy/latSteps;\n        const phi=v*Math.PI;\n        const sp=Math.sin(phi),cp=Math.cos(phi);\n        const row=[];\n        for(let ix=0;ix<lonSteps;ix++){\n          const u=ix/lonSteps;\n          const th=u*Math.PI*2;\n          const lx=Math.cos(th)*sp*rx0;\n          const ly=cp*ry0;\n          const lz=Math.sin(th)*sp*rz0;\n          const x=cx+lx*czr-ly*szr;\n          const y=cy+lx*szr+ly*czr;\n          const z=cz+lz;\n          const nLocal=normalize([\n            (Math.cos(th)*sp)/Math.max(.001,rx0),\n            cp/Math.max(.001,ry0),\n            (Math.sin(th)*sp)/Math.max(.001,rz0)\n          ]);\n          const nx=nLocal[0]*czr-nLocal[1]*szr;\n          const ny=nLocal[0]*szr+nLocal[1]*czr;\n          const normal=normalize([nx,ny,nLocal[2]]);\n          const dir=normalize([x,y,z]);\n          row.push({\n            sphere:dir.map(value=>value*.88),\n            crystal:[x,y,z],\n            sphereNormal:dir,\n            crystalNormal:normal,\n            uv:[u,v]\n          });\n        }\n        grid.push(row);\n      }\n      for(let iy=0;iy<latSteps;iy++){\n        for(let ix=0;ix<lonSteps;ix++){\n          const nx=(ix+1)%lonSteps;\n          const facet=facetBase+.18*random(ix+iy*13,iy*29+ix);\n          guardianTriangle([grid[iy][ix],grid[iy][nx],grid[iy+1][ix]],facet,center);\n          guardianTriangle([grid[iy][nx],grid[iy+1][nx],grid[iy+1][ix]],facet+.007,center);\n        }\n      }\n    }\n";
 assert.ok(current.includes(cached));
 const previous=current.replace(cached,uncached).replace(/yield\* appendEllipsoid\(/g,'appendEllipsoid(');
 const build=source=>new Function('mobile','constrained','constrainedMobile','auditMode','clamp',source+'return buildOrganismGeometrySteps;');
 const reference=require('./fixtures/mag-geometry-r2514.cjs');
 const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false],[true,false,false,false,true],[false,false,false,false,true]];
 function drain(it){let step,yields=0;while(!(step=it.next()).done)yields++;return {g:step.value,yields};}
 let bytes=0,vertices=0,added=0;
 for(const p of profiles){
  const args=[...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v))];
  const a=drain(build(previous)(...args)(p[4])),b=drain(build(current)(...args)(p[4])),frozen=reference(...args)(p[4]);
  assert.equal(b.yields-a.yields,25);added+=b.yields-a.yields;
  for(const key of ['count','topology','tendrils','microFibers']){assert.equal(a.g[key],b.g[key]);assert.equal(frozen[key],b.g[key]);}
  assert.deepEqual(a.g.sizes,b.g.sizes);assert.deepEqual(frozen.sizes,b.g.sizes);
  for(let i=0;i<7;i++){
   const x=new Uint32Array(a.g.arrays[i].buffer),y=new Uint32Array(b.g.arrays[i].buffer),z=new Uint32Array(frozen.arrays[i].buffer);
   assert.equal(x.length,y.length);assert.equal(z.length,y.length);
   for(let j=0;j<x.length;j++)if(x[j]!==y[j]||z[j]!==y[j])throw Error('R2540 optical ring bit mismatch '+p+' '+i+' '+j);
   bytes+=x.byteLength;
  }
  vertices+=b.g.count;
 }
 console.log('R2540 exact optical rings: PASS '+profiles.length+' profiles, '+vertices+' vertices, '+bytes+' bytes, '+added+' additional yield boundaries');
}

 // R2542: request interaction dependencies early, never execute them early.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-current-mag-loader-r422.js','utf8');
 const start=source.indexOf('function warmInteractionAssets()'),end=source.indexOf('function waitForRendererReady(',start);
 assert.ok(start>=0&&end>start);
 const constants=['MINI_ASSISTANT','NATIVE_TOUCH','TOUCH','GOVERNOR','LIFE'].map(k=>{
  const match=source.match(new RegExp("const "+k+"='([^']+)';"));assert.ok(match,k);return match[1];
 });
 const names=['MINI_ASSISTANT','NATIVE_TOUCH','TOUCH','GOVERNOR','LIFE'];
 const base='https://formatx.example/scifi-ui/';
 const absolute=s=>new URL(s,base).href;
 const build=new Function('document','mobile','URL',...names,source.slice(start,end)+'return warmInteractionAssets;');
 function fixture(mobile,existing=[],scripts=[]){
  const links=existing.map(href=>({href:absolute(href)})),appended=[];
  const doc={baseURI:base,scripts:scripts.map(src=>({src:absolute(src)})),querySelectorAll:()=>links,
   createElement(tag){assert.equal(tag,'link');return {dataset:{}};},
   head:{appendChild(link){assert.equal(link.rel,'preload');assert.equal(link.as,'script');assert.equal(link.dataset.fxInteractionWarmR2542,'true');link.href=absolute(link.href);links.push(link);appended.push(link.href);}}};
  return {warm:build(doc,mobile,URL,...constants),appended};
 }
 let f=fixture(true);f.warm();assert.deepEqual(f.appended,constants.map(absolute));f.warm();assert.equal(f.appended.length,5);
 f=fixture(false);f.warm();assert.deepEqual(f.appended,constants.filter((_,i)=>i!==3).map(absolute));
 f=fixture(true,[constants[0],constants[4]],[constants[1]]);f.warm();assert.deepEqual(f.appended,[constants[2],constants[3]].map(absolute));
 const main=source.slice(source.indexOf('async function start()'));
 const order=['const stylesReady=Promise.all(','warmInteractionAssets();','await stylesReady;','void addScript(MINI_ASSISTANT','const solidGlassPromise=addScript(SOLID_GLASS','await addScript(RENDERER,','await addScript(NATIVE_TOUCH,','await addScript(TOUCH,','const rendererReady=await waitForRendererReady();','if(mobile)await addScript(GOVERNOR,','await addScript(LIFE,'];
 let cursor=0;for(const token of order){const at=main.indexOf(token,cursor);assert.ok(at>=cursor,token);cursor=at+token.length;}
 console.log('R2542 interaction asset warmup: PASS desktop/mobile, duplicate preload/existing script, no early execution and dependency order');
}

 // R2543: real platform hero reconciler must keep existing DOM on no-op events.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/platform-status.js','utf8');
 const start=source.indexOf('  function installHeroState('),end=source.indexOf('  function installCheckoutNotice(',start);
 assert.ok(start>=0&&end>start);
 let writes=0,lang='hu';
 const make=(initial={},copy='')=>{
  let value=copy;
  return {dataset:new Proxy(initial,{set(o,k,v){writes++;o[k]=v;return true;}}),
    get textContent(){return value;},set textContent(v){writes++;value=v;}};
 };
 const root=make(),badge=make(),copy=make(),label=make(),state=make();
 class Anchor{
  constructor(){this.dataset=new Proxy({},{set(o,k,v){writes++;o[k]=v;return true;}});this.attrs={href:'/old',download:''};}
  getAttribute(k){return this.attrs[k]??null;}
  set href(v){writes++;this.attrs.href=v;}
  hasAttribute(k){return Object.hasOwn(this.attrs,k);}
  removeAttribute(k){writes++;delete this.attrs[k];}
  querySelector(){return label;}
 }
 const download=new Anchor();
 state.querySelector=s=>s==='.fx-platform-status-badge'?badge:copy;
 const hero={closest:()=>({parentElement:{id:'main-content'}}),querySelector:()=>state};
 const doc={querySelector:s=>s==='#hero .hero-copy'?hero:{},getElementById:()=>download};
 const data={product_release:{status:'full'},status_labels:{full:{hu:'Teljes',en:'Full'}}};
 const run=new Function('ROOT','document','language','text','HTMLAnchorElement',source.slice(start,end)+'return installHeroState;')(root,doc,()=>lang,(v,l)=>v[l],Anchor);
 run(data);const initial=writes;assert.ok(initial>0);
 for(let i=0;i<1000;i++)run(data);
 assert.equal(writes,initial);
 lang='en';run(data);assert.equal(writes,initial+3);assert.equal(label.textContent,'Full multiplatform version');
 lang='hu';run(data);assert.equal(writes,initial+6);assert.equal(label.textContent,'Teljes multiplatform verzió');
 assert.equal(root.dataset.fxHeroProductState,'canonical-reused');assert.equal(download.attrs.href,'./downloads/');assert.equal(download.hasAttribute('download'),false);
 const p=fs.readFileSync('.github/scripts/measure-web-performance.cjs','utf8');
 const a=p.indexOf('      lcpPhaseDiagnosticsR2543: (() => {'),b=p.indexOf('      cumulativeLayoutShift:',a);
 assert.ok(a>=0&&b>a);
 const phase=new Function('window','return ({'+p.slice(a,b)+'}).lcpPhaseDiagnosticsR2543;');
 const m=phase({__fxPerf:{phaseMarksR2543:[{phase:'menu-interaction',at:100},{phase:'scroll',at:200},{phase:'viewport-change',at:300}],lcpCandidatesR2540:[{startTime:50},{startTime:100},{startTime:299},{startTime:300}]}});
 assert.deepEqual(m.candidates.map(c=>c.phase),['startup','menu-interaction','scroll','viewport-change']);assert.equal(m.startupLast,50);
 assert.equal(phase({__fxPerf:{phaseMarksR2543:[],lcpCandidatesR2540:[]}}).startupLast,null);
 console.log('R2543 platform hero: PASS 1000 zero-write reconciliations, bilingual round trip; phase attribution boundaries PASS');
}

 // R2545: restored finishProgram success and error paths, with/without KHR.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
 const start=source.indexOf('  function finishProgram('),end=source.indexOf('  function normalize(',start);
 assert.ok(start>=0&&end>start);
 const finish=new Function(source.slice(start,end)+'return finishProgram;')();
 function test(parallel,complete,linked,vertexOk,fragmentOk,logs){
  const calls=[];
  const gl={LINK_STATUS:'link',COMPILE_STATUS:'compile',
   getProgramParameter(p,k){calls.push(k);return k==='complete'?complete:linked;},
   getShaderParameter(s,k){calls.push(k+':'+s);return s==='v'?vertexOk:fragmentOk;},
   getShaderInfoLog(s){calls.push('log:'+s);return logs[s]||'';},
   getProgramInfoLog(){calls.push('log:p');return logs.p||'';},
   deleteShader(s){calls.push('delete:'+s);},deleteProgram(p){calls.push('delete:'+p);}};
  const pending={program:'p',vertex:'v',fragment:'f',parallel:parallel?{COMPLETION_STATUS_KHR:'complete'}:null};
  let result,error;
  try{result=finish(gl,pending);}catch(e){error=e.message;}
  return {calls,result,error};
 }
 let r=test(true,false,false,false,false,{});
 assert.equal(r.result,null);assert.deepEqual(r.calls,['complete']);
 r=test(true,true,true,true,true,{});assert.equal(r.result,'p');assert.deepEqual(r.calls,['complete','link','delete:v','delete:f']);
 r=test(false,true,true,true,true,{});assert.equal(r.result,'p');assert.deepEqual(r.calls,['link','delete:v','delete:f']);
 for(const [v,f,logs,msg] of [[false,true,{v:'vertex failed'},'vertex failed'],[true,false,{f:'fragment failed'},'fragment failed'],[true,true,{p:'link failed'},'link failed'],[false,false,{},'crystal organism shader compile/link failed']]){
  r=test(true,true,false,v,f,logs);assert.equal(r.error,msg);
  assert.deepEqual(r.calls.slice(0,4),['complete','link','compile:v','compile:f']);
  assert.deepEqual(r.calls.slice(-3),['delete:v','delete:f','delete:p']);
 }
 // R2620: exercise failure diagnostics on the synchronous fallback as well.
 for(const [v,f,logs,msg] of [[false,true,{v:'vertex failed'},'vertex failed'],[true,false,{f:'fragment failed'},'fragment failed'],[true,true,{p:'link failed'},'link failed'],[false,false,{},'crystal organism shader compile/link failed']]){
  r=test(false,true,false,v,f,logs);assert.equal(r.error,msg);
  assert.deepEqual(r.calls.slice(0,3),['link','compile:v','compile:f']);
  assert.deepEqual(r.calls.slice(-3),['delete:v','delete:f','delete:p']);
 }
 assert.ok(source.includes('setTimeout(finishWhenReady,0);'));
 assert.ok(source.includes('if(!stage.isConnected||gl.isContextLost()){abortBoot();return;}'));
 console.log('R2620 shader finish: PASS 11 cases; two fewer status queries on successful link, failure diagnostics and cleanup retained');
}

 // R2545: distinguish missing boot telemetry from actual zero duration.
{
 const source=fs.readFileSync('.github/scripts/measure-web-performance.cjs','utf8');
 const start=source.indexOf('      magBootDiagnosticsR2545: (() => {'),end=source.indexOf('      contentVisible:',start);
 assert.ok(start>=0&&end>start);
 const collect=new Function('document','return ({'+source.slice(start,end)+'}).magBootDiagnosticsR2545;');
 let result=collect({documentElement:{dataset:{}}});
 assert.equal(result.state,null);assert.ok(Object.values(result.timings).every(v=>v===null));
 result=collect({documentElement:{dataset:{fxCrystalOrganismR326:'ready',fxMagShaderSubmitMsR2516:'0',fxMagShaderReadyMsR2516:'153.5',fxMagGeometryCpuMsR2523:'NaN',fxMagGeometryBuildMsR2516:'',fxMagGeometryHandoffMsR2526:'   '}}});
 assert.equal(result.state,'ready');assert.equal(result.timings.fxMagShaderSubmitMsR2516,0);assert.equal(result.timings.fxMagShaderReadyMsR2516,153.5);
 assert.equal(result.timings.fxMagGeometryCpuMsR2523,null);assert.equal(result.timings.fxMagGeometryBuildMsR2516,null);assert.equal(result.timings.fxMagGeometryHandoffMsR2526,null);
 console.log('R2545 boot telemetry: PASS missing, zero, invalid and measured values');
}

 // R2546: actual render tuple submission and exact float32 state parity.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
 const start=source.indexOf('  function createScalarUniformCache('),end=source.indexOf('  function boot(attempt=0)',start);
 const first=source.indexOf('      scalarUniforms.writePointer('),last=source.indexOf('      scalarUniforms.write(4,',first);
 assert.ok(start>=0&&end>start&&first>=0&&last>first);
 const create=new Function(source.slice(start,end)+'return createScalarUniformCache;')();
 const submit=new Function('scalarUniforms','uniforms','px','py','rotationX','pointerTiltX','rotationY','pointerTiltY','rotationZ',source.slice(first,last));
 const state=new Map();let calls=0;
 const gl={uniform2f:(k,...v)=>{calls++;state.set(k,v.map(Math.fround));},uniform3f:(k,...v)=>{calls++;state.set(k,v.map(Math.fround));}};
 const uniforms={uPointer:'pointer',uRotation:'rotation'};
 const cache=create(gl);
 function frame(px,py,rx,tx,ry,ty,rz){
  submit(cache,uniforms,px,py,rx,tx,ry,ty,rz);
  assert.deepEqual(state.get('pointer'),[px,py].map(Math.fround));
  assert.deepEqual(state.get('rotation'),[rx+tx,ry+ty,rz].map(Math.fround));
 }
 frame(0,0,.2,0,.3,0,.4);
 for(let i=0;i<120;i++)frame(0,0,.2,0,.3,0,.4);
 assert.equal(calls,2);
 frame(0,0,.2,1e-10,.3,0,.4);assert.equal(calls,2);
 frame(-0,0,.2,0,.3,0,.4);assert.ok(Object.is(state.get('pointer')[0],-0));assert.equal(calls,3);
 frame(-0,0,.2,.1,.3,0,.4);assert.equal(calls,4);
 frame(-0,0,.2,.1,.3,0,-0);assert.ok(Object.is(state.get('rotation')[2],-0));assert.equal(calls,5);
 frame(Infinity,0,.2,.1,.3,0,NaN);assert.equal(calls,7);
 frame(Infinity,0,.2,.1,.3,0,NaN);assert.equal(calls,9);
 cache.invalidate();frame(0,0,.2,0,.3,0,.4);assert.equal(calls,11);
 state.set('pointer',[99,99]);state.set('rotation',[99,99,99]);
 cache.invalidate();frame(0,0,.2,0,.3,0,.4);assert.equal(calls,13);
 const recreated=create(gl);assert.ok(recreated.writePointer('pointer',0,0));assert.ok(recreated.writeRotation('rotation',.2,.3,.4));
 assert.ok(source.includes('if(scenePasses.size)scalarUniforms.invalidate();'));
 console.log('R2546 vector cache: PASS, exact tuple parity, 2/242 steady-state submissions, signed zero, nonfinite, external pass and program reset');
}


 // R2548: bounded timing collection and missing/zero audit semantics.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
 const start=source.indexOf('  function recordBootPhase('),end=source.indexOf('  function boot(attempt=0)',start);
 assert.ok(start>=0&&end>start);
 const measures=new Map();let calls=0;
 const perf={clearMeasures:key=>measures.delete(key),measure:(key,range)=>{calls++;measures.set(key,range);}};
 const record=new Function('performance',source.slice(start,end)+'return recordBootPhase;')(perf);
 record('test',10,20);record('test',30,30);assert.equal(calls,2);assert.equal(measures.size,1);
 assert.deepEqual(measures.get('fx-mag-boot-r2548:test'),{start:30,end:30});
 for(const [a,b] of [[-1,2],[5,4],[NaN,5],[0,Infinity]])record('bad',a,b);
 assert.equal(calls,2);
 new Function('performance',source.slice(start,end)+'return recordBootPhase;')({})('unsupported',0,1);
 const reporter=fs.readFileSync('.github/scripts/report-lighthouse-metrics.cjs','utf8');
 const a=reporter.indexOf('function magBootTimeline('),b=reporter.indexOf('const paintDetails=',a);
 assert.ok(a>=0&&b>a);
 const parse=new Function(reporter.slice(a,b)+'return magBootTimeline;')();
 assert.deepEqual(parse({}),{available:false,measures:[]});
 assert.deepEqual(parse({'user-timings':{details:{items:[{name:'other',startTime:1,duration:2},{name:'fx-mag-boot-r2548:test',startTime:0,duration:0,timingType:'Measure'},{name:'fx-mag-boot-r2548:unknown'}]}}}),
 {available:true,measures:[{name:'fx-mag-boot-r2548:test',startMs:0,durationMs:0,timingType:'Measure'},{name:'fx-mag-boot-r2548:unknown',startMs:null,durationMs:null,timingType:null}]});
 console.log('R2548 boot timeline: PASS bounded repeated measure, unsupported API, invalid timestamps, missing audit and genuine zero');
}

 // R2549: verify the additional boot phase boundaries preserve execution order.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
 const start=source.indexOf('    function finishBoot(program,geometry) {');
 const end=source.indexOf("    recordBootPhase('finish-boot',",start);
 assert.ok(start>=0&&end>start);
 const code=source.slice(start,end);
 const tokens=["const listenersStart=performance.now();","const controller=new AbortController();","const resizeStart=performance.now();","recordBootPhase('listener-and-observer-setup',listenersStart,resizeStart);","    resize();","const apiStart=performance.now();","recordBootPhase('initial-resize',resizeStart,apiStart);","const publicApi={","window.FormatXLivingCore=publicApi;","const readyQueuedAt=performance.now();","recordBootPhase('public-api-install',apiStart,readyQueuedAt);","listen(window,'pagehide',onPageHide,{passive:true});","recordBootPhase('finish-boot-setup-task',uploadStart,readyQueuedAt);","readyLaterR2900(()=>{","if(disposed||contextLost||!stage.isConnected||window.FormatXLivingCore!==publicApi)return;","const metadataStart=performance.now();","recordBootPhase('ready-task-handoff',readyQueuedAt,metadataStart);","root.dataset.fxCrystalOrganismR326='ready';","const scheduleStart=performance.now();","recordBootPhase('ready-metadata',metadataStart,scheduleStart);","readyPublished=true;","publishShape('initial');","scheduleAutonomousMorph();","const eventStart=performance.now();","recordBootPhase('initial-scheduling',scheduleStart,eventStart);","dispatchEvent(new CustomEvent('formatx:real3dready'","const eventEnd=performance.now();","recordBootPhase('ready-event-listeners',eventStart,eventEnd);"];
 let cursor=0;
 for(const token of tokens){const at=code.indexOf(token,cursor);assert.ok(at>=cursor,token);cursor=at+token.length;}
 console.log('R2549 boot subphase order and readiness ownership: PASS');
}

 // R2551: observed browser paint must not be conflated with simulated LCP.
{
 const source=fs.readFileSync('.github/scripts/report-lighthouse-metrics.cjs','utf8');
 const start=source.indexOf('function observedPaintMetrics('),end=source.indexOf('const paintDetails=',start);
 assert.ok(start>=0&&end>start);
 const parse=new Function(source.slice(start,end)+'return observedPaintMetrics;')();
 const absent=parse({});assert.equal(absent.available,false);
 assert.ok(Object.entries(absent).filter(([k])=>k!=='available').every(([,v])=>v===null));
 const measured=parse({metrics:{details:{items:[{observedFirstContentfulPaint:200,observedLargestContentfulPaint:400,observedSpeedIndex:650,observedTimeToFirstByte:0,observedCumulativeLayoutShift:NaN}]}},'first-contentful-paint':{numericValue:480},'largest-contentful-paint':{numericValue:1800}});
 assert.deepEqual(measured,{available:true,observedFcpMs:200,observedLcpMs:400,observedSpeedIndexMs:650,observedTtfbMs:0,observedCls:null,simulatedFcpMs:480,simulatedLcpMs:1800});
 console.log('R2551 observed/simulated paint separation and missing data: PASS');
}

 // R2559: retain real throttling metadata, bounded early request ordering and missing values.
{
 const source=fs.readFileSync('.github/scripts/report-lighthouse-metrics.cjs','utf8');
 const start=source.indexOf('function earlyNetworkEvidence('),end=source.indexOf('const paintDetails=',start);
 assert.ok(start>=0&&end>start);
 const parse=new Function(source.slice(start,end)+'return earlyNetworkEvidence;')();
 const absent=parse({});assert.equal(absent.networkAuditAvailable,false);assert.equal(absent.throttlingMethod,null);
 assert.equal(absent.throttling.rttMs,null);assert.deepEqual(absent.earlyRequests,[]);
 const items=[{url:'late',resourceType:'Script',networkRequestTime:20,networkEndTime:30,transferSize:0,priority:'High'},
 {url:'first',resourceType:'Document',startTime:0,endTime:1,protocol:'h2'},
 {url:'unknown',resourceType:'Stylesheet',networkRequestTime:NaN},
 {url:'ignore',resourceType:'XHR',startTime:0}];
 const observed=parse({configSettings:{formFactor:'desktop',throttlingMethod:'simulate',throttling:{rttMs:40,cpuSlowdownMultiplier:1,throughputKbps:0}},audits:{'network-requests':{details:{items}}}});
 assert.equal(observed.networkAuditAvailable,true);assert.equal(observed.eligibleCount,3);assert.equal(observed.unknownStartCount,1);
 assert.equal(observed.throttling.throughputKbps,0);assert.equal(observed.throttling.requestLatencyMs,null);
 assert.deepEqual(observed.earlyRequests.map(x=>x.url),['first','late']);
 assert.equal(observed.earlyRequests[0].startMs,0);assert.equal(observed.earlyRequests[1].transferBytes,0);
 const long=parse({audits:{'network-requests':{details:{items:Array.from({length:50},(_,i)=>({resourceType:'Script',startTime:50-i}))}}}});
 assert.equal(long.earlyRequests.length,24);assert.equal(long.earlyRequests[0].startMs,1);
 console.log('R2559 early network and throttle evidence: PASS missing data, zero, order and bounded output');
}

 // R2560: preload only the canonical desktop styles, without changing media or cascade.
{
 const html=fs.readFileSync('docs/scifi-ui/index.html','utf8');
 const worker=fs.readFileSync('billing-worker/src/production-content-entry.js','utf8');
 const head=html.slice(0,html.indexOf('</head>'));
 const tags=head.match(/<link\b[^>]*>/gi)||[];
 const attr=(tag,key)=>tag.match(new RegExp('\\b'+key+'="([^"]*)"','i'))?.[1];
 const norm=s=>s.replace(/\s+/g,'');
 const preloads=tags.filter(tag=>attr(tag,'data-fx-desktop-preload-r2560')==='true');
 assert.equal(preloads.length,2);
 for(const marker of ['data-fx-first-frame-stability-r500','data-fx-desktop-unified']){
   const styles=tags.filter(tag=>attr(tag,'rel')==='stylesheet'&&attr(tag,marker)==='true');
   assert.equal(styles.length,1);
   const style=styles[0],href=attr(style,'href'),media=attr(style,'media');
   const hints=tags.filter(tag=>attr(tag,'rel')==='preload'&&attr(tag,'href')===href);
   assert.equal(hints.length,1);
   const hint=hints[0];
   assert.ok(preloads.includes(hint));
   assert.equal(attr(hint,'as'),'style');
   assert.equal(attr(hint,'media'),media);
   assert.equal(attr(hint,'fetchpriority'),undefined);
   assert.ok(media.includes('min-width: 901px')&&media.includes('pointer: fine'));
   assert.ok(head.indexOf(hint)<head.indexOf(style));
 }
 const canonical=worker.match(/const FIRST_FRAME_STABILITY_LINK = '([^'\n]+)'/);
 assert.ok(canonical);
 const frame=preloads.find(t=>attr(t,'href').includes('formatx-first-frame-stability-r283.css'));
 assert.equal(attr(frame,'href'),attr(canonical[1],'href'));
 assert.equal(norm(attr(frame,'media')),norm(attr(canonical[1],'media')));
 const deferred=worker.slice(worker.indexOf('const DEFERRED_STYLE_PATHS'),worker.indexOf(']);',worker.indexOf('const DEFERRED_STYLE_PATHS')));
 assert.ok(!deferred.includes('formatx-first-frame-stability-r283.css')&&!deferred.includes('formatx-desktop-unified.css'));
 console.log('R2560 desktop preload parity: PASS two canonical media-scoped hints, one stylesheet each, worker parity');
}

 // R2567: exact full mesh parity across ten native geometry profiles.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
 const start=source.indexOf('  function normalize(vector)'),end=source.indexOf('  function boot(attempt=0)');
 const current=source.slice(start,end).replace("      // R2650: positive axis scales make abs(x/axis) bit-equivalent\n      // to abs(x)/axis. Reuse the exact signed ratios for the normal.\n      const xNormal=direction[0]/axisX,zNormal=direction[2]/axisZ;\n      const terms=\n        Math.pow(Math.abs(xNormal),exponent)+\n        yTerm+\n        Math.pow(Math.abs(zNormal),exponent);","      const terms=\n        Math.pow(Math.abs(direction[0])/axisX,exponent)+\n        yTerm+\n        Math.pow(Math.abs(direction[2])/axisZ,exponent);").replace("        xNormal,\n        yNormal,\n        zNormal","        direction[0]/axisX,\n        yNormal,\n        direction[2]/axisZ");
 const insertion="    // R2567: reuse the exact vertical field and normal ratio within each integer latitude row.\n    let rowYIndex=-1,rowYTerm,rowYNormal;\n",before="      const terms=\n        Math.pow(Math.abs(direction[0])/axisX,exponent)+\n        Math.pow(Math.abs(direction[1])/axisY,exponent)+\n        Math.pow(Math.abs(direction[2])/axisZ,exponent);",after="      let yTerm,yNormal;\n      if(Number.isInteger(latitudeIndex)){\n        if(rowYIndex!==latitudeIndex){\n          rowYIndex=latitudeIndex;\n          rowYTerm=Math.pow(Math.abs(direction[1])/axisY,exponent);\n          rowYNormal=direction[1]/axisY;\n        }\n        yTerm=rowYTerm;yNormal=rowYNormal;\n      }else{\n        yTerm=Math.pow(Math.abs(direction[1])/axisY,exponent);\n        yNormal=direction[1]/axisY;\n      }\n      const terms=\n        Math.pow(Math.abs(direction[0])/axisX,exponent)+\n        yTerm+\n        Math.pow(Math.abs(direction[2])/axisZ,exponent);";
 assert.ok(current.includes(insertion)&&current.includes(after));
 const previous=current.replace(insertion,'').replace(after,before).replace('        yNormal,\n        direction[2]/axisZ','        direction[1]/axisY,\n        direction[2]/axisZ');
 const build=source=>new Function('mobile','constrained','constrainedMobile','auditMode','clamp',source+'return buildOrganismGeometry;');
 const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false],[true,false,false,false,true],[false,false,false,false,true]];
 let vertices=0,bytes=0;
 for(const p of profiles){
   const args=[...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v))];
   const a=build(previous)(...args)(p[4]),b=build(current)(...args)(p[4]);
   for(const key of ['count','topology','tendrils','microFibers'])assert.equal(a[key],b[key]);
   assert.deepEqual(a.sizes,b.sizes);assert.equal(a.arrays.length,b.arrays.length);
   for(let i=0;i<a.arrays.length;i++){
     const x=new Uint32Array(a.arrays[i].buffer),y=new Uint32Array(b.arrays[i].buffer);
     assert.equal(x.length,y.length);
     for(let j=0;j<x.length;j++)if(x[j]!==y[j])throw Error('R2567 mesh mismatch '+p+' '+i+' '+j);
     bytes+=x.byteLength;
   }
   vertices+=a.count;
 }
 console.log('R2567 exact latitude field: PASS '+profiles.length+' profiles, '+vertices+' vertices, '+bytes+' bytes');
}

 // R2571: the existing seven resource hints must precede all stylesheet
 // requests; preserve the viewport before media matching and exact hrefs.
{
 const source=fs.readFileSync('docs/scifi-ui/index.html','utf8');
 const head=source.slice(source.indexOf('<head>'),source.indexOf('</head>'));
 const tags=head.match(/<link\b[^>]*>/gi)||[];
 const hints=tags.filter(tag=>/rel="preload" as="style"/.test(tag));
 const sheets=tags.filter(tag=>/rel="stylesheet"/.test(tag));
 const attr=(tag,key)=>tag.match(new RegExp('\\b'+key+'="([^"]*)"','i'))?.[1];
 const referenceHints=hints.filter(tag=>/\/formatx-reference-(?:system-v1|film-handoff)\.css(?:\?|$)/.test(attr(tag,'href')||''));
 const layoutHints=hints.filter(tag=>/data-fx-core-layout-preload-r2858="true"/.test(tag));
 assert.equal(layoutHints.length,1,'one measured-layout preload');
 const layoutHint=layoutHints[0];
 assert.equal(attr(layoutHint,'href'),'/scifi-ui/styles/formatx-critical-core-layout-r2841.css?v=20261224-r2841');
 assert.equal(attr(layoutHint,'media'),'(prefers-reduced-motion: no-preference) and (min-width: 901px)');
 assert.equal(attr(layoutHint,'fetchpriority'),'high');
 assert.ok(head.indexOf(layoutHint)<head.indexOf(hints.find(tag=>/formatx-p0-first-paint-r490/.test(tag))));
 assert.equal(hints.length-referenceHints.length-layoutHints.length,7);
 assert.deepEqual(referenceHints.map(tag=>(attr(tag,'href')||'').split('?')[0]).sort(),[
    '/scifi-ui/styles/formatx-reference-film-handoff.css',
    '/scifi-ui/styles/formatx-reference-system-v1.css',
 ]);
 for(const tag of referenceHints){
   assert.equal(attr(tag,'media'),'(max-width:900px), (min-width:1000px)');
   assert.equal(attr(tag,'fetchpriority'),'high');
 }
 const viewport=head.indexOf('<meta name="viewport"');
 assert.ok(viewport>head.indexOf('<meta charset="utf-8">'));
 for(const hint of hints){
   assert.ok(head.indexOf(hint)>viewport);
   assert.ok(head.indexOf(hint)<head.indexOf(sheets[0]));
   const matching=sheets.filter(tag=>attr(tag,'href')===attr(hint,'href'));
   assert.ok(matching.length>=1);
   assert.equal(hints.filter(tag=>attr(tag,'href')===attr(hint,'href')).length,1);
 }
 const originalHints=hints.filter(tag=>!referenceHints.includes(tag)&&!layoutHints.includes(tag));
 const last=head.indexOf(originalHints.at(-1))+originalHints.at(-1).length;
 assert.ok(last<2300,'first-paint discovery escaped early HTML prefix');
 assert.ok(referenceHints.every(tag=>head.indexOf(tag)+tag.length<2700),'mobile reference preloads escaped the first 2700 bytes');
 console.log('R2571 early critical CSS discovery: PASS seven existing hints, viewport first, no duplicate URL');
}

 // R2572: execute the real life owner against a deterministic lifecycle.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-core-life-r455.js','utf8');
 const listeners=()=>{const map=new Map();return {
   addEventListener(n,f){if(!map.has(n))map.set(n,new Set());map.get(n).add(f);},
   removeEventListener(n,f){map.get(n)?.delete(f);},
   emit(n,e={}){for(const f of [...(map.get(n)||[])])f(e);},
   count(n){return map.get(n)?.size||0;}
 };};
 const bus=listeners(),d=listeners(),timers=new Map(),micro=[],observers=[],pulses=[];
 let id=0,now=5000;
 class El {constructor(){Object.assign(this,listeners());this.isConnected=true;}closest(){return this;}}
 const stage=new El(),hero=new El(),root={dataset:{}},win={};
 Object.assign(d,{documentElement:root,hidden:false,readyState:'complete',querySelector:()=>win.FormatXLivingCore?stage:null,getElementById:()=>hero});
 class IO {constructor(cb){this.cb=cb;this.disconnected=false;observers.push(this);}observe(el){this.el=el;}disconnect(){this.disconnected=true;}}
 const run=new Function('document','window','HTMLElement','Element','IntersectionObserver','matchMedia','performance','setTimeout','clearTimeout','queueMicrotask','addEventListener','removeEventListener',source);
 run(d,win,El,El,IO,()=>({matches:false}),{now:()=>now},f=>{timers.set(++id,f);return id;},n=>timers.delete(n),f=>micro.push(f),bus.addEventListener,bus.removeEventListener);
 assert.equal(timers.size,1);
 for(let i=0;i<20;i++)bus.emit('formatx:real3dready');
 assert.equal(timers.size,1);
 bus.emit('pagehide');assert.equal(timers.size,0);assert.equal(root.dataset.fxCoreLifeR455,'stopped');
 bus.emit('formatx:real3dready');assert.equal(timers.size,0);
 win.FormatXLivingCore={stage,surfacePulse:s=>{pulses.push(s);return true;}};
 bus.emit('pageshow',{persisted:true});assert.equal(root.dataset.fxCoreLifeR455,'ready');assert.equal(timers.size,0);
 assert.equal(observers.length,1);assert.equal(bus.count('formatx:coreinteraction'),1);assert.equal(stage.count('pointerdown'),1);assert.equal(d.count('keydown'),1);
 for(let i=0;i<20;i++)bus.emit('formatx:real3dready');
 assert.equal(observers.length,1);
 observers[0].cb([{isIntersecting:true,intersectionRatio:.5}]);
 stage.emit('pointerdown');assert.equal(micro.length,1);
 bus.emit('pagehide');assert.ok(observers[0].disconnected);assert.equal(stage.count('pointerdown'),0);assert.equal(bus.count('formatx:coreinteraction'),0);assert.equal(d.count('keydown'),0);
 bus.emit('pageshow',{persisted:true});assert.equal(observers.length,2);
 observers[1].cb([{isIntersecting:true,intersectionRatio:.5}]);
 micro.shift()();assert.equal(pulses.length,0);
 observers[0].cb([{isIntersecting:false,intersectionRatio:0}]);
 assert.equal(root.dataset.fxCoreLifeVisibilityR455,'visible');
 bus.emit('formatx:coreinteraction',{detail:{phase:'activate'}});assert.equal(pulses.length,1);
 now+=2300;stage.emit('pointerdown');micro.shift()();assert.equal(pulses.length,2);
 for(let i=0;i<5;i++){bus.emit('pagehide');bus.emit('pageshow',{persisted:true});assert.equal(stage.count('pointerdown'),1);assert.equal(bus.count('formatx:coreinteraction'),1);assert.equal(d.count('keydown'),1);}
 bus.emit('pagehide');assert.equal(timers.size,0);assert.equal(stage.count('pointerdown'),0);assert.equal(bus.count('formatx:coreinteraction'),0);
 assert.equal(observers.filter(o=>!o.disconnected).length,0);
 console.log('R2572 living MAG lifecycle: PASS single retry, repeated ready, six BFCache cycles, stale callback rejection, no residual listeners');
}

 // R2573: exact complete mesh parity, plus actual optical trig-call accounting.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
 const start=source.indexOf('  function normalize(vector)'),end=source.indexOf('  function boot(attempt=0)');
 const current=source.slice(start,end);
 const a=current.indexOf('    const opticPoint='),b=current.indexOf('    for(let j=0;j<8;j++){',a);
 const previous=current.slice(0,a)+"    const opticPoint=(radius,angle,depth)=>[\n      radius*Math.cos(angle),radius*Math.sin(angle),\n      magSkinZ(radius*Math.cos(angle),radius*Math.sin(angle))+depth\n    ];\n    // R2144: raised 48-piece optical bezel now has a true sloped crown and\n    // inner/outer machined side walls, not just a flat painted ring.\n    for(let j=0;j<48;j++){\n      const a=j*Math.PI/24,b=(j+1)*Math.PI/24;\n      const innerA=opticPoint(.143,a,.118),outerA=opticPoint(.203,a,.134);\n      const innerB=opticPoint(.143,b,.118),outerB=opticPoint(.203,b,.134);\n      armorQuad(innerA,outerA,outerB,innerB,5.22);\n      armorQuad(outerA,opticPoint(.203,a,.035),\n                opticPoint(.203,b,.035),outerB,5.72);\n      armorQuad(opticPoint(.143,a,.035),innerA,\n                innerB,opticPoint(.143,b,.035),5.72);\n      if((j&7)===7)yield;\n    }\n"+current.slice(b);
 const build=source=>new Function('mobile','constrained','constrainedMobile','auditMode','clamp','Math',source+'return buildOrganismGeometry;');
 const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false],[true,false,false,false,true],[false,false,false,false,true]];
 const run=(source,p)=>{
   let trig=0,powers=0;
   const math=Object.create(Math);
   math.cos=x=>{trig++;return Math.cos(x);};math.sin=x=>{trig++;return Math.sin(x);};
   math.pow=(x,y)=>{powers++;return Math.pow(x,y);};
   return {mesh:build(source)(...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v)),math)(p[4]),trig,powers};
 };
 let vertices=0,bytes=0,trig=0,powers=0;
 for(const p of profiles){
   const a=run(previous,p),b=run(current,p),x=a.mesh,y=b.mesh;
   for(const key of ['count','topology','tendrils','microFibers'])assert.equal(x[key],y[key]);
   assert.deepEqual(x.sizes,y.sizes);assert.equal(x.arrays.length,y.arrays.length);
   for(let i=0;i<x.arrays.length;i++){
     const m=new Uint32Array(x.arrays[i].buffer),n=new Uint32Array(y.arrays[i].buffer);
     assert.equal(m.length,n.length);
     for(let j=0;j<m.length;j++)if(m[j]!==n[j])throw Error('R2573 mesh mismatch '+p+' '+i+' '+j);
     bytes+=m.byteLength;
   }
   // R2580 extends the original R2573 saving by 294 trig and 294 powers.
   assert.equal(a.trig-b.trig,1502);
   assert.equal(a.powers-b.powers,858);
   trig+=a.trig-b.trig;powers+=a.powers-b.powers;vertices+=x.count;
 }
 console.log('R2573 exact optical bezel: PASS '+profiles.length+' profiles, '+vertices+' vertices, '+bytes+' bytes; avoided '+trig+' trig and '+powers+' powers across profiles');
}

 // R2574: execute the actual scheduled readiness tail with a deterministic
 // task queue. Never emit a ready event from a stale/lost/destroyed renderer.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
 const start=source.indexOf('    const readyQueuedAt=performance.now();');
 const end=source.indexOf('    },0);',start)+'    },0);'.length;
 assert.ok(start>=0&&end>start);
 const tail=source.slice(start,end);
 const blockedStart=source.indexOf('    function introOwnsVisibleFrame(){');
 const blockedEnd=source.indexOf('    // R2291:',blockedStart);
 const gate=source.slice(blockedStart,blockedEnd);
 const predicateStart=source.indexOf('    const sharedCriticalR2900=');
 const predicateEnd=source.indexOf('    function queueSharedCriticalR2900',predicateStart);
 assert.ok(predicateStart>=0&&predicateEnd>predicateStart);
 const predicate=source.slice(predicateStart,predicateEnd);
 const create=new Function('scenario','priority',[
   "const root={dataset:{fxCrystalOrganismR326:'booting',fxMagBirthCoreWarmupR618:priority==='legacy'?'software-post-first-paint':priority?'shared-intro-r2747':undefined,fxMagBirthLiveR533:'active'},getAttribute:()=>null};",
   "let disposed=false,contextLost=false,visible=true,paused=false,readyPublished=false;",
   "const document={hidden:false};const stage={isConnected:true,dataset:{}};const publicApi={};const window={FormatXLivingCore:publicApi};",
   "const VERSION='v',REVISION='r',READY='ready',mobile=false,webgl2=true,constrainedMobile=false,constrained=Boolean(priority),softwareRenderer=Boolean(priority),hardwareConcurrency=8,deviceMemory=8;",
   "const globalThis={scheduler:{postTask(){}}};",predicate,
   "const geometry={count:42,topology:'native',tendrils:0,microFibers:0};",
   "let now=0;const apiStart=0,uploadStart=0,performance={now:()=>++now};const calls=[],tasks=[];",
   "const recordBootPhase=(name)=>calls.push(name);const listen=()=>calls.push('lifecycle-installed');const onPageHide=()=>{};const later=(fn,ms)=>{tasks.push(fn);calls.push('task:'+ms);};const queueSharedCriticalR2900=(fn,fallback)=>{tasks.push(fn);calls.push('priority-task');};",
   "const publishShape=()=>calls.push('shape');const schedule=()=>{if(!blocked())calls.push('frame');};const scheduleHeartbeat=()=>{};const scheduleSurfacePulse=()=>{};const scheduleAutonomousMorph=()=>{};",
   "const CustomEvent=function(type,init){this.type=type;this.detail=init.detail;};const dispatchEvent=e=>{if(root.dataset.fxCrystalOrganismR326!=='ready'||blocked())throw Error('premature event');calls.push(e.type);};",
   gate,tail,
   "const before={state:root.dataset.fxCrystalOrganismR326,blocked:blocked(),calls:calls.slice(),tasks:tasks.length};",
   "if(scenario==='disposed')disposed=true;if(scenario==='lost')contextLost=true;if(scenario==='detached')stage.isConnected=false;if(scenario==='replaced')window.FormatXLivingCore={};",
   "tasks.shift()();return {before,state:root.dataset.fxCrystalOrganismR326,blocked:blocked(),calls};"
 ].join('\n'));
 for(const priority of [false,true,'legacy'])for(const scenario of ['normal','disposed','lost','detached','replaced']){
   const result=create(scenario,priority);
   assert.ok(result.before.calls.includes(priority?'priority-task':'task:0'));
   assert.equal(result.before.state,'booting');
   assert.equal(result.before.blocked,true);
   assert.equal(result.before.tasks,1);
   assert.ok(result.before.calls.includes('lifecycle-installed'));
   assert.ok(!result.before.calls.includes('formatx:real3dready'));
   if(scenario==='normal'){
     assert.equal(result.state,'ready');assert.equal(result.blocked,false);
     assert.equal(result.calls.filter(x=>x==='formatx:real3dready').length,1);
     assert.ok(result.calls.indexOf('frame')<result.calls.indexOf('formatx:real3dready'));
     assert.ok(result.calls.includes('ready-task-handoff'));
   }else{
     assert.equal(result.state,'booting');assert.equal(result.blocked,true);
     assert.ok(!result.calls.includes('frame')&&!result.calls.includes('formatx:real3dready'));
   }
 }
 console.log('R2574 isolated native readiness task: PASS 15 lifecycle scenarios including shared and legacy priority');
}

 // R2900: use actual scheduler priority only for the explicit constrained
 // software shared intro; keep a single real fallback task on rejection.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
 const start=source.indexOf('    const sharedCriticalR2900=');
 const end=source.indexOf('    function startGeometry(){',start);
 assert.ok(start>=0&&end>start);
 const create=new Function('profile','scheduler',`const {mobile,softwareRenderer,constrained,shared,legacy,active}=profile; const globalThis={scheduler};const root={dataset:{fxMagBirthCoreWarmupR618:shared?'shared-intro-r2747':legacy?'software-post-first-paint':undefined,fxMagBirthLiveR533:active?'active':'complete'}};${source.slice(start,end)};return queueSharedCriticalR2900;`);
 const eligible={mobile:false,softwareRenderer:true,constrained:true,shared:true};
 for(const disqualified of [{mobile:true},{softwareRenderer:false},{constrained:false},{shared:false}]){
  let calls=0;const api={postTask(){throw Error('ineligible scheduler called');}};
  assert.equal(create({...eligible,...disqualified},api)(()=>{},()=>{calls++;}),false);assert.equal(calls,1);
 }
 let absent=0; assert.equal(create(eligible,undefined)(()=>{},()=>{absent++;}),false);assert.equal(absent,1);
 let executed=0,fallback=0,task=null,reject=null;
 const api={postTask(fn,options){assert.deepEqual(options,{priority:'user-blocking'});task=fn;return {catch(cb){reject=cb;}};}};
 const queue=create(eligible,api);assert.equal(queue(()=>{executed++;},()=>{fallback++;}),true);assert.equal(executed,0);task();assert.equal(executed,1);assert.equal(fallback,0);
 queue(()=>{executed++;},()=>{fallback++;});reject(Error('controlled unavailable'));assert.equal(fallback,1);assert.equal(executed,1);
 assert.equal(create(eligible,{postTask(){throw Error('unsupported')}})(()=>{},()=>{fallback++;}),false);assert.equal(fallback,2);
 const legacy={...eligible,shared:false,legacy:true,active:true};
 let legacyCalls=0,legacyFallback=0;
 assert.equal(create(legacy,{postTask(fn,options){assert.deepEqual(options,{priority:'user-blocking'});fn();return {catch(){}};}})(()=>legacyCalls++,()=>legacyFallback++),true);
 assert.equal(legacyCalls,1);assert.equal(legacyFallback,0);
 for(const disqualified of [{active:false},{mobile:true},{softwareRenderer:false},{constrained:false},{legacy:false}]){
  assert.equal(create({...legacy,...disqualified},{postTask(){throw Error('ineligible legacy scheduler called');}})(()=>assert.fail('wrong task'),()=>legacyFallback++),false);
 }
 assert.equal(legacyFallback,5);
 console.log('R2900 explicit shared and legacy priority: PASS eligible scheduling, no execution leakage, one fallback');
}

 // R2575: only the matching responsive preload requests high priority.
 // Nonmatching phone CSS must not compete at forced high priority on desktop.
{
 const h=fs.readFileSync('docs/scifi-ui/index.html','utf8');
 const w=fs.readFileSync('billing-worker/src/production-content-entry.js','utf8');
 const links=h.match(/<link\b[^>]*formatx-mobile-first-paint-r358\.css[^>]*>/g)||[];
 const hints=links.filter(x=>x.includes('rel="preload"'));
 const sheets=links.filter(x=>x.includes('rel="stylesheet"'));
 const attr=(s,k)=>s.match(new RegExp('\\b'+k+'="([^"]*)"'))?.[1];
 assert.equal(hints.length,1);assert.equal(sheets.length,1);
 const hint=hints[0],sheet=sheets[0];
 assert.equal(attr(hint,'fetchpriority'),'high');
 assert.equal(attr(sheet,'fetchpriority'),undefined);
 assert.equal(attr(hint,'media'),attr(sheet,'media'));
 assert.equal(attr(hint,'href'),attr(sheet,'href'));
 assert.equal(attr(hint,'as'),'style');
 assert.ok(attr(sheet,'media').includes('(pointer: coarse)'));
 assert.ok(attr(sheet,'media').includes('(max-aspect-ratio: 27/25)'));
 const canonical=w.match(/const FIRST_PAINT_LINK = '([^'\n]+)'/);
 assert.ok(canonical);assert.equal(canonical[1],sheet);
 const all=h.match(/<link\b[^>]*rel="stylesheet"[^>]*>/g)||[];
 assert.ok(all.some(x=>x.includes('formatx-p0-first-paint-r490.css')&&x.includes('media="(min-width:901px)"')));
 console.log('R2575 responsive CSS priority parity: PASS matching high-priority hint, automatic stylesheet priority, unchanged media and href');
}

 // R2577: preserve every titanium hull and inlay vertex exactly.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
 const start=source.indexOf('  function normalize(vector)'),end=source.indexOf('  function boot(attempt=0)');
 const current=source.slice(start,end);
 const a=current.indexOf('    for(let axis=0;axis<4;axis++){'),b=current.indexOf('    /* The centre is not a painted circle.',a);
 const previous=current.slice(0,a)+"    for(let axis=0;axis<4;axis++){\n      const angle=axis*Math.PI*.5;\n      const dx=Math.cos(angle),dy=Math.sin(angle);\n      const sx=-dy,sy=dx;\n      const tipRadius=axis===1?1.096:axis===3?1.045:1.075;\n      const sections=[];\n      const steps=14;\n      for(let j=0;j<=steps;j++){\n        const t=j/steps;\n        // R2178: after retiring the overlapping R2141 winglets, the ONE\n        // connected metal hull must now reach the central titanium socket.\n        // Radius .255 seats just beyond the .203 optical bezel; otherwise\n        // the previous .545 start left four metal tips detached in midair.\n        const rootRadius=.255;\n        const radius=rootRadius+(tipRadius-rootRadius)*t;\n        // One continuous tapered pair of bevel slopes, no intersecting\n        // duplicate blades, and no unpainted gap near the optic housing.\n        const eased=t*t*(3-2*t);\n        const halfWidth=(.110*(1-eased)+.006)*(1+.045*Math.sin(Math.PI*t));\n        const coreZ=magSkinZ(dx*radius,dy*radius);\n        const pt=(side,height)=>{\n          const x=dx*radius+sx*side,y=dy*radius+sy*side;\n          return [x,y,Math.max(coreZ,magSkinZ(x,y))+height];\n        };\n        sections.push({\n          left:pt(-halfWidth,.065+.032*Math.sin(Math.PI*t)),\n          crown:pt(0,.153+.057*Math.sin(Math.PI*t)),\n          right:pt(halfWidth,.065+.032*Math.sin(Math.PI*t)),\n          underLeft:pt(-halfWidth,.019),\n          underRight:pt(halfWidth,.019)\n        });\n      }\n      for(let j=0;j<steps;j++){\n        const a=sections[j],b=sections[j+1];\n        armorQuad(a.left,a.crown,b.crown,b.left,5.20+axis*.008);\n        armorQuad(a.crown,a.right,b.right,b.crown,5.24+axis*.008);\n        armorQuad(a.left,b.left,b.underLeft,a.underLeft,5.72);\n        armorQuad(a.right,a.underRight,b.underRight,b.right,5.72);\n        armorQuad(a.underLeft,b.underLeft,b.underRight,a.underRight,5.82);\n      }\n      const first=sections[0],last=sections[steps];\n      armorTri(first.left,first.right,first.crown,5.31);\n      armorQuad(first.left,first.underLeft,first.underRight,first.right,5.72);\n      armorTri(last.left,last.crown,last.right,5.31);\n      armorQuad(last.left,last.right,last.underRight,last.underLeft,5.72);\n      yield;\n    }\n    /* R2194 — continuous polished titanium vein inlays. Two tapered\n       optically raised strips are machined into EACH of the four actual\n       arm hulls. Their depth is derived from the SAME R2153 mathematical\n       shell, so no disconnected wings, no z-fighting and no new draw pass. */\n    for(let axis=0;axis<4;axis++){\n      const angle=axis*Math.PI*.5;\n      const dx=Math.cos(angle),dy=Math.sin(angle);\n      const sx=-dy,sy=dx;\n      const tipRadius=axis===1?1.096:axis===3?1.045:1.075;\n      for(const side of [-1,1]){\n        let previous=null;\n        for(let j=0;j<=20;j++){\n          const u=j/20;\n          const r=.275+(tipRadius-.31)*u;\n          const ease=u*u*(3-2*u);\n          const half=(.110*(1-ease)+.006)*(1+.045*Math.sin(Math.PI*u));\n          const lateral=side*half*.53;\n          const ribbonWidth=.008*(1-.50*u);\n          const top=magSkinZ(dx*r,dy*r)+.153+.057*Math.sin(Math.PI*u);\n          const edge=magSkinZ(dx*r+sx*lateral,dy*r+sy*lateral)+.065+.032*Math.sin(Math.PI*u);\n          const z=top*.44+edge*.56+.034;\n          const pt=(w)=>[dx*r+sx*(lateral+w),dy*r+sy*(lateral+w),z];\n          const next=[pt(-ribbonWidth),pt(ribbonWidth)];\n          if(previous){\n            // Thin polished inlay relief, physically above the matte hull.\n            armorQuad(previous[0],previous[1],next[1],next[0],5.46+axis*.003);\n          }\n          previous=next;\n        }\n      }\n      yield;\n    }\n"+current.slice(b);
 const build=source=>new Function('mobile','constrained','constrainedMobile','auditMode','clamp','Math',source+'return buildOrganismGeometry;');
 const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false],[true,false,false,false,true],[false,false,false,false,true]];
 const run=(source,p)=>{
   let trig=0,powers=0;
   const math=Object.create(Math);
   math.sin=x=>{trig++;return Math.sin(x);};
   math.pow=(x,y)=>{powers++;return Math.pow(x,y);};
   return {mesh:build(source)(...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v)),math)(p[4]),trig,powers};
 };
 let vertices=0,bytes=0;
 for(const p of profiles){
   const a=run(previous,p),b=run(current,p),x=a.mesh,y=b.mesh;
   for(const key of ['count','topology','tendrils','microFibers'])assert.equal(x[key],y[key]);
   assert.deepEqual(x.sizes,y.sizes);assert.equal(x.arrays.length,y.arrays.length);
   for(let i=0;i<x.arrays.length;i++){
     const m=new Uint32Array(x.arrays[i].buffer),n=new Uint32Array(y.arrays[i].buffer);
     assert.equal(m.length,n.length);
     for(let j=0;j<m.length;j++)if(m[j]!==n[j])throw Error('R2577 hull mismatch '+p+' '+i+' '+j);
     bytes+=m.byteLength;
   }
   // R2619 adds 84 shared station sine and 252 skin power savings to R2577.
   assert.equal(a.trig-b.trig,516+84);assert.equal(a.powers-b.powers,360+252);
   vertices+=x.count;
 }
 console.log('R2577 exact titanium hull: PASS '+profiles.length+' profiles, '+vertices+' vertices, '+bytes+' bytes; cumulative R2577/R2619 savings: 600 sine and 612 power calls per mesh');
}

 // R2578: cache immutable armor position attributes, never UV or winding.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
 const start=source.indexOf('  function normalize(vector)'),end=source.indexOf('  function boot(attempt=0)');
 const current=source.slice(start,end);
 const a=current.indexOf('    // R2578: neighbouring triangles'),b=current.indexOf('    function armorTri(',a);
 const previous=current.slice(0,a)+"    function armorVertex(position, uv=[.5,.5]) {\n      // R2142: smooth vertex normals across the machined metal, instead of\n      // assigning a new flat triangle normal to every tiny armour facet.\n      // This removes the checkerboard highlights seen in actual phone proofs.\n      const normal=normalize([position[0]*1.14,position[1]*1.14,1.40]);\n      return surfaceVertex(position,normal,uv,.91);\n    }\n"+current.slice(b);
 const build=source=>new Function('mobile','constrained','constrainedMobile','auditMode','clamp','Math',source+'return buildOrganismGeometry;');
 const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false],[true,false,false,false,true],[false,false,false,false,true]];
 const run=(source,p)=>{
   let norms=0;
   const math=Object.create(Math);
   math.hypot=(...v)=>{norms++;return Math.hypot(...v);};
   return {mesh:build(source)(...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v)),math)(p[4]),norms};
 };
 let vertices=0,bytes=0,saved=null;
 for(const p of profiles){
   const a=run(previous,p),b=run(current,p),x=a.mesh,y=b.mesh;
   for(const key of ['count','topology','tendrils','microFibers'])assert.equal(x[key],y[key]);
   assert.deepEqual(x.sizes,y.sizes);assert.equal(x.arrays.length,y.arrays.length);
   for(let i=0;i<x.arrays.length;i++){
     const m=new Uint32Array(x.arrays[i].buffer),n=new Uint32Array(y.arrays[i].buffer);
     assert.equal(m.length,n.length);
     for(let j=0;j<m.length;j++)if(m[j]!==n[j])throw Error('R2578 metal mismatch '+p+' '+i+' '+j);
     bytes+=m.byteLength;
   }
   const delta=a.norms-b.norms;
   if(saved===null)saved=delta;
   assert.equal(delta,saved);assert.equal(delta,8280);
   vertices+=x.count;
 }
 console.log('R2578 exact armor vertex cache: PASS '+profiles.length+' profiles, '+vertices+' vertices, '+bytes+' bytes; avoided '+saved+' Math.hypot calls per mesh');
}

 // R2579: two-row optical stream, exact mesh and original yield count.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
 const start=source.indexOf('  function normalize(vector)'),end=source.indexOf('  function boot(attempt=0)');
 const current=source.slice(start,end);
 const a=current.indexOf('    function* appendEllipsoid('),b=current.indexOf('    function appendLimb(',a);
 const previous=current.slice(0,a)+"    function* appendEllipsoid(center,radii,facetBase=.72,latSteps=8,lonSteps=14,rotZ=0){\n      const [cx,cy,cz]=center,[rx0,ry0,rz0]=radii;\n      const czr=Math.cos(rotZ),szr=Math.sin(rotZ);\n      // R2540: cache exact longitude trig and radii divisors once.\n      const longitude=Array.from({length:lonSteps},(_,ix)=>{\n        const u=ix/lonSteps,th=u*Math.PI*2;\n        return [u,Math.cos(th),Math.sin(th)];\n      });\n      const dx=Math.max(.001,rx0),dy=Math.max(.001,ry0),dz=Math.max(.001,rz0);\n      const grid=[];\n      for(let iy=0;iy<=latSteps;iy++){\n        const v=iy/latSteps;\n        const phi=v*Math.PI;\n        const sp=Math.sin(phi),cp=Math.cos(phi);\n        const row=[];\n        for(let ix=0;ix<lonSteps;ix++){\n          const [u,cosTh,sinTh]=longitude[ix];\n          const lx=cosTh*sp*rx0;\n          const ly=cp*ry0;\n          const lz=sinTh*sp*rz0;\n          const x=cx+lx*czr-ly*szr;\n          const y=cy+lx*szr+ly*czr;\n          const z=cz+lz;\n          const nLocal=normalize([\n            (cosTh*sp)/dx,\n            cp/dy,\n            (sinTh*sp)/dz\n          ]);\n          const nx=nLocal[0]*czr-nLocal[1]*szr;\n          const ny=nLocal[0]*szr+nLocal[1]*czr;\n          const normal=normalize([nx,ny,nLocal[2]]);\n          const dir=normalize([x,y,z]);\n          row.push({\n            sphere:dir.map(value=>value*.88),\n            crystal:[x,y,z],\n            sphereNormal:dir,\n            crystalNormal:normal,\n            uv:[u,v]\n          });\n        }\n        grid.push(row);\n        yield;\n      }\n      for(let iy=0;iy<latSteps;iy++){\n        for(let ix=0;ix<lonSteps;ix++){\n          const nx=(ix+1)%lonSteps;\n          const facet=facetBase+.18*random(ix+iy*13,iy*29+ix);\n          guardianTriangle([grid[iy][ix],grid[iy][nx],grid[iy+1][ix]],facet,center);\n          guardianTriangle([grid[iy][nx],grid[iy+1][nx],grid[iy+1][ix]],facet+.007,center);\n        }\n        // Keep every triangle in its original order, but make each optical\n        // ring independently schedulable by the existing 8ms CPU governor.\n        yield;\n      }\n    }\n"+current.slice(b);
 const build=source=>new Function('mobile','constrained','constrainedMobile','auditMode','clamp',source+'return buildOrganismGeometrySteps;');
 const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false],[true,false,false,false,true],[false,false,false,false,true]];
 function drain(it){let s,yields=0;while(!(s=it.next()).done)yields++;return {g:s.value,yields};}
 let vertices=0,bytes=0;
 for(const p of profiles){
   const args=[...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v))];
   const a=drain(build(previous)(...args)(p[4])),b=drain(build(current)(...args)(p[4])),x=a.g,y=b.g;
   assert.equal(a.yields,b.yields);
   for(const key of ['count','topology','tendrils','microFibers'])assert.equal(x[key],y[key]);
   assert.deepEqual(x.sizes,y.sizes);assert.equal(x.arrays.length,y.arrays.length);
   for(let i=0;i<x.arrays.length;i++){
     const m=new Uint32Array(x.arrays[i].buffer),n=new Uint32Array(y.arrays[i].buffer);
     assert.equal(m.length,n.length);
     for(let j=0;j<m.length;j++)if(m[j]!==n[j])throw Error('R2579 optical mismatch '+p+' '+i+' '+j);
     bytes+=m.byteLength;
   }
   vertices+=x.count;
 }
 console.log('R2579 exact optical streaming: PASS '+profiles.length+' profiles, '+vertices+' vertices, '+bytes+' bytes; unchanged cooperative yield count');
}

 // R2580: incremental exact optical rim parity against R2579.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
 const start=source.indexOf('  function normalize(vector)'),end=source.indexOf('  function boot(attempt=0)');
 const current=source.slice(start,end);
 const a=current.indexOf('    // R2580: one angular basis'),b=current.indexOf('    let bezelPrevious=',a);
 assert.ok(a>=0&&b>a);
 const previous=current.slice(0,a)+"    const bezelStation=angle=>[\n      opticPoint(.143,angle,.118),opticPoint(.203,angle,.134),\n      opticPoint(.203,angle,.035),opticPoint(.143,angle,.035)\n    ];\n"+current.slice(b);
 const build=source=>new Function('mobile','constrained','constrainedMobile','auditMode','clamp','Math',source+'return buildOrganismGeometrySteps;');
 const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false],[true,false,false,false,true],[false,false,false,false,true]];
 function run(source,p){
   let trig=0,powers=0,yields=0;
   const math=Object.create(Math);
   math.cos=x=>{trig++;return Math.cos(x);};math.sin=x=>{trig++;return Math.sin(x);};
   math.pow=(x,y)=>{powers++;return Math.pow(x,y);};
   const it=build(source)(...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v)),math)(p[4]);
   let step;while(!(step=it.next()).done)yields++;
   return {g:step.value,trig,powers,yields};
 }
 let vertices=0,bytes=0;
 for(const p of profiles){
   const a=run(previous,p),b=run(current,p),x=a.g,y=b.g;
   assert.equal(a.yields,b.yields);
   for(const key of ['count','topology','tendrils','microFibers'])assert.equal(x[key],y[key]);
   assert.deepEqual(x.sizes,y.sizes);assert.equal(x.arrays.length,y.arrays.length);
   for(let i=0;i<x.arrays.length;i++){
     const m=new Uint32Array(x.arrays[i].buffer),n=new Uint32Array(y.arrays[i].buffer);
     assert.equal(m.length,n.length);
     for(let j=0;j<m.length;j++)if(m[j]!==n[j])throw Error('R2580 rim mismatch '+p+' '+i+' '+j);
     bytes+=m.byteLength;
   }
   assert.equal(a.trig-b.trig,294);assert.equal(a.powers-b.powers,294);
   vertices+=x.count;
 }
 console.log('R2580 exact optical rim: PASS '+profiles.length+' profiles, '+vertices+' vertices, '+bytes+' bytes; avoided 294 trig and 294 power calls per mesh');
}

 // R2585: real early response followed by lazy controller, monotonic token.
{
 const owner=fs.readFileSync('docs/scifi-ui/scripts/formatx-control-owner-r268.js','utf8');
 const shape=fs.readFileSync('docs/scifi-ui/scripts/formatx-core-shapeshifter-r337.js','utf8');
 const a=owner.indexOf('function activateMagResponse(){'),b=owner.indexOf('function canonicalHeader(){',a);
 const x=shape.indexOf('function existingResponseSequence(){'),y=shape.indexOf('function language()',x);
 const j=shape.indexOf('function next(source){'),k=shape.indexOf('ensureStyle();',j);
 assert.ok(a>=0&&b>a&&x>=0&&y>x&&j>=0&&k>j);
 const root={dataset:{}},window={},calls=[];
 const early=new Function('root','window',owner.slice(a,b)+'return activateMagResponse;')(root,window);
 early();assert.equal(root.dataset.fxCoreLivingResponseTokenR1723,undefined);
 window.FormatXLivingCore={physiology:(...v)=>calls.push(v)};
 for(let i=1;i<=5;i++){assert.equal(early(),'organism');assert.equal(root.dataset.fxCoreLivingResponseTokenR1723,String(i));}
 assert.equal(calls.length,5);
 const install=shape.slice(shape.indexOf('responseSequence=existingResponseSequence();'),shape.indexOf("apply(index,'boot');"));
 assert.ok(install.includes('root.dataset.fxCoreLivingResponseTokenR1723=String(responseSequence);'));
 const next=new Function('root','window','syncButton','let index=0,responseSequence=0;const SHAPES=["organism"];'+shape.slice(x,y)+shape.slice(j,k)+install+'return next;')(root,window,()=>{});
 assert.equal(root.dataset.fxCoreLivingResponseTokenR1723,'5');
 window.FormatXCoreShapeR337={next:()=>next('api')};
 for(let i=6;i<=10;i++){assert.equal(early(),'organism');assert.equal(root.dataset.fxCoreLivingResponseTokenR1723,String(i));}
 assert.equal(calls.length,10);
 assert.ok(calls.every(v=>v[0]==='response'));
 assert.equal(new Set(calls.map(v=>v[1])).size,10);
 delete window.FormatXCoreShapeR337;delete window.FormatXLivingCore;
 let surface=0,frames=0;
 window.FormatXCoreMobileV69={surfacePulse:()=>surface++,requestRender:n=>frames+=n};
 early();assert.equal(surface,1);assert.equal(frames,3);assert.equal(root.dataset.fxCoreLivingResponseTokenR1723,'11');
 console.log('R2585 native early response and lazy controller handoff: PASS 11 real response calls, monotonic token, no duplicate delegation');
}

 // R2587: exact grid-coordinate cache versus R2586, including fractional fibres.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
 const start=source.indexOf('  function normalize(vector)'),end=source.indexOf('  function boot(attempt=0)');
 const current=source.slice(start,end);
 const previous=current.replace("    // R2537: cache exact integer-grid trigonometry; fractional fibre samples\n    // retain the original arithmetic and distinct seam endpoints.\n    // R2587: retain the original normalized coordinate and angle as well.\n    const latitudeTrig=Array.from({length:latitudeSegments+1},(_,i)=>{\n      const latitude=i/latitudeSegments,phi=latitude*Math.PI;\n      return [Math.sin(phi),Math.cos(phi),latitude,phi];\n    });\n    const longitudeTrig=Array.from({length:longitudeSegments+1},(_,i)=>{\n      const longitude=i/longitudeSegments,theta=longitude*Math.PI*2;\n      return [Math.cos(theta),Math.sin(theta),longitude,theta];\n    });\n    function vertex(latitudeIndex, longitudeIndex) {\n      const latTrig=Number.isInteger(latitudeIndex)?latitudeTrig[latitudeIndex]:null;\n      const lonTrig=Number.isInteger(longitudeIndex)?longitudeTrig[longitudeIndex]:null;\n      const latitude=latTrig?latTrig[2]:latitudeIndex/latitudeSegments;\n      const longitude=lonTrig?lonTrig[2]:longitudeIndex/longitudeSegments;\n      const phi=latTrig?latTrig[3]:latitude*Math.PI;\n      const theta=lonTrig?lonTrig[3]:longitude*Math.PI*2;\n      const sinPhi=latTrig?latTrig[0]:Math.sin(phi);\n      const direction=[sinPhi*(lonTrig?lonTrig[0]:Math.cos(theta)),latTrig?latTrig[1]:Math.cos(phi),sinPhi*(lonTrig?lonTrig[1]:Math.sin(theta))];\n      const spherePosition=[direction[0]*.91,direction[1]*.91,direction[2]*.91];","    // R2537: cache exact integer-grid trigonometry; fractional fibre samples\n    // retain the original arithmetic and distinct seam endpoints.\n    const latitudeTrig=Array.from({length:latitudeSegments+1},(_,i)=>{\n      const phi=i/latitudeSegments*Math.PI;\n      return [Math.sin(phi),Math.cos(phi)];\n    });\n    const longitudeTrig=Array.from({length:longitudeSegments+1},(_,i)=>{\n      const theta=i/longitudeSegments*Math.PI*2;\n      return [Math.cos(theta),Math.sin(theta)];\n    });\n    function vertex(latitudeIndex, longitudeIndex) {\n      const latitude=latitudeIndex/latitudeSegments;\n      const longitude=longitudeIndex/longitudeSegments;\n      const phi=latitude*Math.PI;\n      const theta=longitude*Math.PI*2;\n      const latTrig=Number.isInteger(latitudeIndex)?latitudeTrig[latitudeIndex]:null;\n      const lonTrig=Number.isInteger(longitudeIndex)?longitudeTrig[longitudeIndex]:null;\n      const sinPhi=latTrig?latTrig[0]:Math.sin(phi);\n      const direction=[sinPhi*(lonTrig?lonTrig[0]:Math.cos(theta)),latTrig?latTrig[1]:Math.cos(phi),sinPhi*(lonTrig?lonTrig[1]:Math.sin(theta))];\n      const spherePosition=[direction[0]*.91,direction[1]*.91,direction[2]*.91];");
 assert.ok(previous!==current);
 const build=source=>new Function('mobile','constrained','constrainedMobile','auditMode','clamp',source+'return buildOrganismGeometrySteps;');
 const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false],[true,false,false,false,true],[false,false,false,false,true]];
 function run(source,p){const it=build(source)(...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v)))(p[4]);let yields=0,step;while(!(step=it.next()).done)yields++;return {g:step.value,yields};}
 let vertices=0,bytes=0;
 for(const p of profiles){
   const a=run(previous,p),b=run(current,p),x=a.g,y=b.g;
   assert.equal(a.yields,b.yields);
   for(const key of ['count','topology','tendrils','microFibers'])assert.equal(x[key],y[key]);
   assert.deepEqual(x.sizes,y.sizes);assert.equal(x.arrays.length,y.arrays.length);
   for(let i=0;i<x.arrays.length;i++){
     const m=new Uint32Array(x.arrays[i].buffer),n=new Uint32Array(y.arrays[i].buffer);
     assert.equal(m.length,n.length);
     for(let j=0;j<m.length;j++)if(m[j]!==n[j])throw Error('R2587 grid mismatch '+p+' '+i+' '+j);
     bytes+=m.byteLength;
   }
   vertices+=x.count;
 }
 console.log('R2587 exact grid coordinate cache: PASS '+profiles.length+' profiles, '+vertices+' vertices, '+bytes+' bytes; unchanged cooperative yields');
}

 // R2588: test the actual control observer and reconciliation functions.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-control-owner-r268.js','utf8');
 const a=source.indexOf('function acknowledgeControlRepair('),b=source.indexOf('// R2509:',a);
 const c=source.indexOf('function reconcile(force=false)'),d=source.indexOf('function boot()',c);
 assert.ok(a>=0&&b>a&&c>=0&&d>c);
 const fixture=new Function('scenario',
   "let queued=false,queuedForce=false,applying=false,lastMobile=true,controlObserver=null,controlObserverTarget=null,bootObserver=null,bootTimer=0,initialGeometryPending=false;"+
   "class HTMLElement{};const hero=new HTMLElement(),root={dataset:{fxControlOwnerR268:'ready'}};let controls=new HTMLElement();hero.querySelector=()=>controls;"+
   "const document={getElementById:()=>hero},queue=[],events=[],observers=[];let repairs=0,checks=0,healthyState=true;"+
   "class MutationObserver{constructor(fn){this.fn=fn;this.records=[];this.connected=true;observers.push(this);}observe(target){this.target=target;}disconnect(){this.connected=false;this.records=[];}takeRecords(){return this.records.splice(0);}}"+
   "const isMobile=()=>true,healthy=()=>{checks++;return healthyState;},retireLegacyMenus=()=>{},retireLegacyTopbars=()=>{},canonicalTopbar=()=>null,ensureReferenceStyle=()=>{},ensureShapeshifter=()=>{},canonicalHeader=()=>true;"+
   "const canonicalControls=()=>{repairs++;if(controlObserver?.connected)controlObserver.records.push({type:'childList'});return true;};"+
   "const setData=(n,k,v)=>{n.dataset[k]=v;},clearTimeout=()=>{},requestAnimationFrame=fn=>queue.push(fn),CustomEvent=function(n,o){this.name=n;this.detail=o.detail;};"+
   "const dispatchEvent=e=>{events.push(e.name);if(scenario==='external')controlObserver.records.push({type:'childList'});};"+
   source.slice(a,b)+source.slice(c,d)+
   "bindControlObserver(hero);reconcile(true);const flush=()=>{for(const o of observers){if(o.connected&&o.records.length)o.fn(o.takeRecords());}};flush();const initial={pending:queue.length,repairs,checks};"+
   "if(scenario==='external'){queue.shift()();return {initial,repairs,events:events.length};}"+
   "const old=controlObserver;controls=new HTMLElement();reconcile(false);const rebound=controlObserver!==old&&!old.connected&&controlObserver.target===controls;"+
   "for(let i=0;i<1000;i++){controlObserver.records.push({type:'childList'});flush();}const pending=queue.length;queue.shift()();flush();return {initial,rebound,pending,remaining:queue.length,repairs,events:events.length};");
 const own=fixture('self');
 assert.equal(own.initial.pending,0);assert.equal(own.rebound,true);assert.equal(own.pending,1);assert.equal(own.remaining,0);assert.equal(own.repairs,2);
 const external=fixture('external');
 assert.equal(external.initial.pending,1);assert.equal(external.repairs,2);assert.equal(external.events,2);
 console.log('R2588 control reconciliation: PASS self-record suppression, external ready-listener changes preserved, live observer replacement, 1000 external mutations coalesced');
}

 // R2589: weighted face normal reuse retains the exact seven binary streams.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
 const start=source.indexOf('  function normalize(vector)'),end=source.indexOf('  function boot(attempt=0)');
 const current=source.slice(start,end);
 const previous=current.replace("      const faceWeight=1-smoothWeight;\n      // R2589: reuse the exact weighted face normal across its three corners.\n      const faceX=crystalNormal[0]*faceWeight,faceY=crystalNormal[1]*faceWeight,faceZ=crystalNormal[2]*faceWeight;\n      for(let index=0;index<3;index++){","      const faceWeight=1-smoothWeight;\n      for(let index=0;index<3;index++){").replace("        // R2519: same normalization, no temporary hybrid vectors.\n        const hx=smoothNormal[0]*smoothWeight+faceX;\n        const hy=smoothNormal[1]*smoothWeight+faceY;\n        const hz=smoothNormal[2]*smoothWeight+faceZ;\n        const hLength=Math.hypot(hx,hy,hz)||1;\n        crystalNormals.push(hx/hLength,hy/hLength,hz/hLength);","        // R2519: same normalization, no temporary hybrid vectors.\n        const hx=smoothNormal[0]*smoothWeight+crystalNormal[0]*faceWeight;\n        const hy=smoothNormal[1]*smoothWeight+crystalNormal[1]*faceWeight;\n        const hz=smoothNormal[2]*smoothWeight+crystalNormal[2]*faceWeight;\n        const hLength=Math.hypot(hx,hy,hz)||1;\n        crystalNormals.push(hx/hLength,hy/hLength,hz/hLength);").replace("    function guardianTriangle(vertices,facet,origin=[0,0,0]){\n      // R2532: scalar optical surface emission. Preserve the previous\n      // outward-facing winding and exact normalization arithmetic.\n      const a=vertices[0].crystal,b=vertices[1].crystal,c=vertices[2].crystal;\n      const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2];\n      const vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];\n      let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;\n      const length=Math.hypot(nx,ny,nz)||1;\n      nx/=length;ny/=length;nz/=length;\n      const cx=(a[0]+b[0]+c[0])/3-origin[0];\n      const cy=(a[1]+b[1]+c[1])/3-origin[1];\n      const cz=(a[2]+b[2]+c[2])/3-origin[2];\n      if(nx*cx+ny*cy+nz*cz<0){\n        [vertices[1],vertices[2]]=[vertices[2],vertices[1]];\n        nx=-nx;ny=-ny;nz=-nz;\n      }\n      const faceX=nx*.22,faceY=ny*.22,faceZ=nz*.22;\n      for(let index=0;index<3;index++){\n        const item=vertices[index],smooth=item.crystalNormal;\n        sphere.push(item.sphere[0],item.sphere[1],item.sphere[2]);\n        crystal.push(item.crystal[0],item.crystal[1],item.crystal[2]);\n        sphereNormals.push(item.sphereNormal[0],item.sphereNormal[1],item.sphereNormal[2]);\n        const hx=(smooth?smooth[0]:nx)*.78+faceX;\n        const hy=(smooth?smooth[1]:ny)*.78+faceY;\n        const hz=(smooth?smooth[2]:nz)*.78+faceZ;\n        const hLength=Math.hypot(hx,hy,hz)||1;\n        crystalNormals.push(hx/hLength,hy/hLength,hz/hLength);\n        uvs.push(item.uv[0],item.uv[1]);\n        barycentrics.push(index===0?1:0,index===1?1:0,index===2?1:0);\n        facets.push(facet);\n      }\n    }\n","    function guardianTriangle(vertices,facet,origin=[0,0,0]){\n      // R2532: scalar optical surface emission. Preserve the previous\n      // outward-facing winding and exact normalization arithmetic.\n      const a=vertices[0].crystal,b=vertices[1].crystal,c=vertices[2].crystal;\n      const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2];\n      const vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];\n      let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;\n      const length=Math.hypot(nx,ny,nz)||1;\n      nx/=length;ny/=length;nz/=length;\n      const cx=(a[0]+b[0]+c[0])/3-origin[0];\n      const cy=(a[1]+b[1]+c[1])/3-origin[1];\n      const cz=(a[2]+b[2]+c[2])/3-origin[2];\n      if(nx*cx+ny*cy+nz*cz<0){\n        [vertices[1],vertices[2]]=[vertices[2],vertices[1]];\n        nx=-nx;ny=-ny;nz=-nz;\n      }\n      for(let index=0;index<3;index++){\n        const item=vertices[index],smooth=item.crystalNormal;\n        sphere.push(item.sphere[0],item.sphere[1],item.sphere[2]);\n        crystal.push(item.crystal[0],item.crystal[1],item.crystal[2]);\n        sphereNormals.push(item.sphereNormal[0],item.sphereNormal[1],item.sphereNormal[2]);\n        const hx=(smooth?smooth[0]:nx)*.78+nx*.22;\n        const hy=(smooth?smooth[1]:ny)*.78+ny*.22;\n        const hz=(smooth?smooth[2]:nz)*.78+nz*.22;\n        const hLength=Math.hypot(hx,hy,hz)||1;\n        crystalNormals.push(hx/hLength,hy/hLength,hz/hLength);\n        uvs.push(item.uv[0],item.uv[1]);\n        barycentrics.push(index===0?1:0,index===1?1:0,index===2?1:0);\n        facets.push(facet);\n      }\n    }\n");
 assert.ok(previous!==current);
 const build=source=>new Function('mobile','constrained','constrainedMobile','auditMode','clamp',source+'return buildOrganismGeometrySteps;');
 const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false],[true,false,false,false,true],[false,false,false,false,true]];
 function run(source,p){const it=build(source)(...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v)))(p[4]);let yields=0,step;while(!(step=it.next()).done)yields++;return {g:step.value,yields};}
 let vertices=0,bytes=0;
 for(const p of profiles){
   const a=run(previous,p),b=run(current,p),x=a.g,y=b.g;
   assert.equal(a.yields,b.yields);
   for(const key of ['count','topology','tendrils','microFibers'])assert.equal(x[key],y[key]);
   assert.deepEqual(x.sizes,y.sizes);assert.equal(x.arrays.length,y.arrays.length);
   for(let i=0;i<x.arrays.length;i++){
     const m=new Uint32Array(x.arrays[i].buffer),n=new Uint32Array(y.arrays[i].buffer);
     assert.equal(m.length,n.length);
     for(let j=0;j<m.length;j++)if(m[j]!==n[j])throw Error('R2589 face normal mismatch '+p+' '+i+' '+j);
     bytes+=m.byteLength;
   }
   vertices+=x.count;
 }
 console.log('R2589 exact weighted face normals: PASS '+profiles.length+' profiles, '+vertices+' vertices, '+bytes+' bytes; '+(vertices*2)+' redundant scalar multiplications eliminated across test meshes');
}

 // R2590: fixed-width vector scaling avoids map callbacks without changing any stream.
{
 const start=renderer.indexOf('  function normalize(vector)'),end=renderer.indexOf('  function boot(attempt=0)');
 const current=renderer.slice(start,end);
 const pairs=[["sphere:dir.map(value=>value*.91),","sphere:[dir[0]*.91,dir[1]*.91,dir[2]*.91],"],["sphere:dir.map(value=>value*sphereRadius),","sphere:[dir[0]*sphereRadius,dir[1]*sphereRadius,dir[2]*sphereRadius],"]];
 let previous=current;
 for(const [oldValue,newValue] of pairs){
   assert.equal(previous.split(newValue).length,2);
   previous=previous.replace(newValue,oldValue);
 }
 const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false],[true,false,false,false,true],[false,false,false,false,true]];
 function run(source,p){
   const it=new Function('mobile','constrained','constrainedMobile','auditMode','clamp',source+'return buildOrganismGeometrySteps;')(...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v)))(p[4]);
   let yields=0,step;while(!(step=it.next()).done)yields++;return {g:step.value,yields};
 }
 let bytes=0,vertices=0;
 for(const p of profiles){
   const a=run(previous,p),b=run(current,p),x=a.g,y=b.g;
   assert.equal(a.yields,b.yields);
   for(const key of ['count','topology','tendrils','microFibers'])assert.equal(x[key],y[key]);
   assert.deepEqual(x.sizes,y.sizes);assert.equal(x.arrays.length,y.arrays.length);
   for(let i=0;i<x.arrays.length;i++){
     const m=new Uint32Array(x.arrays[i].buffer),n=new Uint32Array(y.arrays[i].buffer);
     assert.equal(m.length,n.length);
     for(let j=0;j<m.length;j++)if(m[j]!==n[j])throw Error('R2590 vector scale mismatch '+p+' '+i+' '+j);
     bytes+=m.byteLength;
   }
   vertices+=x.count;
 }
 console.log('R2590 exact scalar vector scaling: PASS '+profiles.length+' profiles, '+vertices+' vertices, '+bytes+' bytes');
}

 // R2591: body scratch slots never escape the synchronous emitter.
{
 const start=renderer.indexOf('  function normalize(vector)'),end=renderer.indexOf('  function boot(attempt=0)');
 const current=renderer.slice(start,end);
 const pairs=[["    // R2591: reuse one scratch triangle for the synchronous body emitter.\n    // Reset all slots because triangle() may reverse its winding in place.\n    const bodyTriangleSlots=[null,null,null];\n    function emitBodyTriangle(a,b,c,facet){\n      bodyTriangleSlots[0]=a;bodyTriangleSlots[1]=b;bodyTriangleSlots[2]=c;\n      triangle(bodyTriangleSlots,facet);\n    }\n    // R2515: reuse immutable analytical vertices across adjacent cells.","    // R2515: reuse immutable analytical vertices across adjacent cells."],["        if(lat>0)emitBodyTriangle(a,b,c,facet);\n        if(lat<latitudeSegments-1)emitBodyTriangle(b,d,c,facet+.004);","        if(lat>0)triangle([a,b,c],facet);\n        if(lat<latitudeSegments-1)triangle([b,d,c],facet+.004);"]];
 let previous=current;
 for(const [newValue,oldValue] of pairs){
   assert.equal(previous.split(newValue).length,2);
   previous=previous.replace(newValue,oldValue);
 }
 const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false],[true,false,false,false,true],[false,false,false,false,true]];
 function run(source,p){
   const it=new Function('mobile','constrained','constrainedMobile','auditMode','clamp',source+'return buildOrganismGeometrySteps;')(...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v)))(p[4]);
   let yields=0,step;while(!(step=it.next()).done)yields++;return {g:step.value,yields};
 }
 let bytes=0,vertices=0;
 for(const p of profiles){
   const a=run(previous,p),b=run(current,p),x=a.g,y=b.g;
   assert.equal(a.yields,b.yields);
   for(const key of ['count','topology','tendrils','microFibers'])assert.equal(x[key],y[key]);
   assert.deepEqual(x.sizes,y.sizes);assert.equal(x.arrays.length,y.arrays.length);
   for(let i=0;i<x.arrays.length;i++){
     const m=new Uint32Array(x.arrays[i].buffer),n=new Uint32Array(y.arrays[i].buffer);
     assert.equal(m.length,n.length);
     for(let j=0;j<m.length;j++)if(m[j]!==n[j])throw Error('R2591 scratch triangle mismatch '+p+' '+i+' '+j);
     bytes+=m.byteLength;
   }
   vertices+=x.count;
 }
 console.log('R2591 scratch triangle reuse: PASS '+profiles.length+' profiles, '+vertices+' vertices, '+bytes+' bytes');
}

 // R2592: optical scratch reuse and scalar sphere vectors preserve exact output.
{
 const start=renderer.indexOf('  function normalize(vector)'),end=renderer.indexOf('  function boot(attempt=0)');
 const current=renderer.slice(start,end);
 const a=current.indexOf('    function* appendEllipsoid('),b=current.indexOf('    function appendLimb(',a);
 const pairs=[["            sphere:dir.map(value=>value*.88),","            sphere:[dir[0]*.88,dir[1]*.88,dir[2]*.88],"],["      let upper=buildOpticalRow(0);","      // R2592: one optical triangle scratch array, reset after possible winding reversal.\n      const opticalSlots=[null,null,null];\n      function emitOptical(a,b,c,facet){\n        opticalSlots[0]=a;opticalSlots[1]=b;opticalSlots[2]=c;\n        guardianTriangle(opticalSlots,facet,center);\n      }\n      let upper=buildOpticalRow(0);"],["          guardianTriangle([upper[ix],upper[nx],lower[ix]],facet,center);\n          guardianTriangle([upper[nx],lower[nx],lower[ix]],facet+.007,center);","          emitOptical(upper[ix],upper[nx],lower[ix],facet);\n          emitOptical(upper[nx],lower[nx],lower[ix],facet+.007);"]];
 let optical=current.slice(a,b);
 for(const [oldValue,newValue] of pairs){
   assert.equal(optical.split(newValue).length,2);
   optical=optical.replace(newValue,oldValue);
 }
 const previous=current.slice(0,a)+optical+current.slice(b);
 const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false],[true,false,false,false,true],[false,false,false,false,true]];
 function run(source,p){
   const it=new Function('mobile','constrained','constrainedMobile','auditMode','clamp',source+'return buildOrganismGeometrySteps;')(...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v)))(p[4]);
   let yields=0,step;while(!(step=it.next()).done)yields++;return {g:step.value,yields};
 }
 let bytes=0,vertices=0;
 for(const p of profiles){
   const a=run(previous,p),b=run(current,p),x=a.g,y=b.g;
   assert.equal(a.yields,b.yields);
   for(const key of ['count','topology','tendrils','microFibers'])assert.equal(x[key],y[key]);
   assert.deepEqual(x.sizes,y.sizes);assert.equal(x.arrays.length,y.arrays.length);
   for(let i=0;i<x.arrays.length;i++){
     const m=new Uint32Array(x.arrays[i].buffer),n=new Uint32Array(y.arrays[i].buffer);
     assert.equal(m.length,n.length);
     for(let j=0;j<m.length;j++)if(m[j]!==n[j])throw Error('R2592 optical mismatch '+p+' '+i+' '+j);
     bytes+=m.byteLength;
   }
   vertices+=x.count;
 }
 console.log('R2592 optical scratch and scalar vectors: PASS '+profiles.length+' profiles, '+vertices+' vertices, '+bytes+' bytes');
}

 // R2593: private face-normal scratch preserves all seven streams.
{
 const start=renderer.indexOf('  function normalize(vector)'),end=renderer.indexOf('  function boot(attempt=0)');
 const current=renderer.slice(start,end);
 const pairs=[["    // R2593: one private normal scratch vector per geometry build.\n    const faceNormalScratch=[0,0,0];\n    function triangle(vertices, facet) {","    function triangle(vertices, facet) {"],["      const crystalNormal=faceNormalScratch;\n      crystalNormal[0]=nx/length;crystalNormal[1]=ny/length;crystalNormal[2]=nz/length;","      const crystalNormal=[nx/length,ny/length,nz/length];"]];
 let previous=current;
 for(const [newValue,oldValue] of pairs){assert.equal(previous.split(newValue).length,2);previous=previous.replace(newValue,oldValue);}
 const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false],[true,false,false,false,true],[false,false,false,false,true]];
 function run(source,p){
   const it=new Function('mobile','constrained','constrainedMobile','auditMode','clamp',source+'return buildOrganismGeometrySteps;')(...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v)))(p[4]);
   let yields=0,step;while(!(step=it.next()).done)yields++;return {g:step.value,yields};
 }
 let bytes=0,vertices=0;
 for(const p of profiles){
   const a=run(previous,p),b=run(current,p),x=a.g,y=b.g;
   assert.equal(a.yields,b.yields);
   for(const key of ['count','topology','tendrils','microFibers'])assert.equal(x[key],y[key]);
   assert.deepEqual(x.sizes,y.sizes);assert.equal(x.arrays.length,y.arrays.length);
   for(let i=0;i<x.arrays.length;i++){
     const m=new Uint32Array(x.arrays[i].buffer),n=new Uint32Array(y.arrays[i].buffer);
     assert.equal(m.length,n.length);
     for(let j=0;j<m.length;j++)if(m[j]!==n[j])throw Error('R2593 face normal scratch mismatch '+p+' '+i+' '+j);
     bytes+=m.byteLength;
   }
   vertices+=x.count;
 }
 console.log('R2593 private face-normal scratch: PASS '+profiles.length+' profiles, '+vertices+' vertices, '+bytes+' bytes');
}

// R2595: repeated shape synchronization must preserve state and actual responses.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-core-shapeshifter-r337.js','utf8');
 const current=source;
 const previous=current.replace(/if\(root\.dataset\.(fxCoreShapeR337|fxCoreShapeModeR413|fxCoreLivingControlR1717|fxCoreShapeshifterR337)!==[^;\n]+?\)root\.dataset\.\1=/g,'root.dataset.$1=');
 assert.notEqual(current,previous);
 function run(source){
 let writes=0,events={},calls=[],store={},micro=[],buttonWrites=0;const data=new Proxy({}, {set(o,k,v){writes++;o[k]=String(v);return true;}});
 class E{closest(){return this;}}class B extends E{constructor(){super();this.dataset={};this.title="";this.attrs={};}getAttribute(k){return this.attrs[k]||null;}setAttribute(k,v){buttonWrites++;this.attrs[k]=v;}}
 const button=new B(),root={dataset:data,lang:"hu"},window={FormatXLivingCore:{setShape:(...v)=>calls.push(v),physiology:(...v)=>calls.push(v)}};
 const document={documentElement:root,querySelector:q=>q.includes("link")?{}:button,addEventListener:(k,fn)=>events[k]=fn};
 new Function("document","window","HTMLButtonElement","Element","addEventListener","queueMicrotask","sessionStorage",source)(document,window,B,E,(k,fn)=>events[k]=fn,fn=>micro.push(fn),{setItem:(k,v)=>store[k]=v});
 for(let i=0;i<1000;i++){events.click({target:button,preventDefault(){},stopImmediatePropagation(){}});while(micro.length)micro.shift()();events["formatx:coreshapechange"]({detail:{shape:"organism"}});if(i%10===0)events["formatx:real3dready"]();}
 root.lang="en";events["formatx:languagechange"]();data.fxCoreShapeR337="invalid";window.FormatXCoreShapeR337.set("organism");
 return {writes,state:{...data},calls,store,button:button.attrs,title:button.title,buttonWrites};
}
 const before=run(previous),after=run(current);
 for(const key of ['state','calls','store','button','title','buttonWrites'])assert.deepEqual(after[key],before[key]);
 assert.ok(after.writes<before.writes);
 console.log('R2595 shape synchronization parity: PASS '+before.writes+' -> '+after.writes+' dataset writes');
}

// R2596: exact bounded Float32 conversion against the previous implementation.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
 const old=source.replace("      // R2596: bound each conversion unit without changing float32 rounding.\n      const converted=new Float32Array(values.length);\n      for(let offset=0;offset<values.length;offset+=16384){\n        const end=Math.min(offset+16384,values.length);\n        for(let i=offset;i<end;i++)converted[i]=values[i];\n        if(end<values.length)yield;\n      }\n      arrays.push(converted);\n      values.length=0;\n      yield;","      arrays.push(new Float32Array(values));\n      values.length=0;\n      yield;");
 assert.notEqual(source,old);
 const build=s=>new Function("mobile","constrained","constrainedMobile","auditMode","clamp",s.slice(s.indexOf("  function normalize(vector)"),s.indexOf("  function boot(attempt=0)"))+"return buildOrganismGeometrySteps;");
 const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false],[true,false,false,false,true],[false,false,false,false,true]];
 function drain(it){let step,yields=0;while(!(step=it.next()).done)yields++;return {g:step.value,yields};}
 let bytes=0,vertices=0,added=0;
 for(const p of profiles){const args=[...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v))];const a=drain(build(old)(...args)(p[4])),b=drain(build(source)(...args)(p[4]));for(const k of ['count','topology','tendrils','microFibers'])assert.equal(a.g[k],b.g[k]);assert.deepEqual(a.g.sizes,b.g.sizes);assert.equal(a.g.arrays.length,7);assert.equal(b.g.arrays.length,7);let extra=0;for(let i=0;i<7;i++){const x=new Uint32Array(a.g.arrays[i].buffer),y=new Uint32Array(b.g.arrays[i].buffer);assert.equal(x.length,y.length);for(let j=0;j<x.length;j++)if(x[j]!==y[j])throw Error('R2596 bit mismatch '+p+' '+i+' '+j);bytes+=x.byteLength;extra+=Math.max(0,Math.ceil(x.length/16384)-1);}assert.equal(b.yields-a.yields,extra);added+=extra;vertices+=b.g.count;}
 console.log('R2596 conversion parity: PASS '+profiles.length+' profiles, '+vertices+' vertices, '+bytes+' bytes, '+added+' additional yield boundaries');
}

 // R2618: both motion warmup and the current MAG loader must request
 // the exact same versioned URL, or preload downloads the renderer twice.
 {
 const base='docs/scifi-ui/';
 const current=fs.readFileSync(base+'scripts/formatx-current-mag-loader-r422.js','utf8');
 const motion=fs.readFileSync(base+'scripts/formatx-motion-runtime-loader-r239.js','utf8');
 const schedule=fs.readFileSync(base+'scripts/formatx-p0-motion-scheduler-r490.js','utf8');
 const page=fs.readFileSync(base+'index.html','utf8');
 const url=(s,name)=>{const m=s.match(new RegExp("const "+name+"\\s*=\\s*'([^']+)';"));assert.ok(m,name);return m[1];};
 const version=x=>x.split('?v=')[1];
 const warm=url(motion,'CURRENT_RENDERER'),actual=url(current,'RENDERER');
 assert.equal(warm,actual);
 assert.equal(version(url(motion,'CURRENT_MAG')),version(actual));
 assert.equal(version(url(schedule,'SRC')),version(actual));
 const tag=page.match(/src="[^"]*formatx-p0-motion-scheduler-r490\.js\?v=([^"]+)"/);
 assert.ok(tag);assert.equal(tag[1],version(actual));
 assert.ok(version(actual).endsWith('r2621-mag-visibility-recovery-r2628-post-pipeline-r2629-post-integration-r2632-post-uniform-cache-r2637-organic-row-cache-r2638-render-wake-guard-r2639-observer-deadline-r2640-shape-snapshot-r2641-active-attribute-upload-r2642-transfer-task_reuse-r2648-mini-context-handoff-r2650-signed-axis-reuse-r2653-telemetry-value-reuse-r2655-desktop-studio-material-r2656-mesh-exponent-reuse-r2660-armour-scratch-r2664-corner-descriptors-r2668-lazy-historical-shaders-r2669-preload-snapshot-r2670-parallel-boot-r2677-pass-lease-r2679-upload-start-r2688-frame-snapshot-r2689-triangle-stream-r2700-intro-visible-lease-r2709-genome-native-lease-r2720-native-vao-r2722-vao-inspection-r2723-vao-bit-readback-r2724-scene-state-boundary-r2725-complete-state-boundary-r2727-native-scene-pass-r2731-exclusive-scene-r2759-commerce-frame-r2767-frame-receipt-r2768-lifecycle-r2775-initial-frame-r2779-reference-emission-r2779-mobile-reference-emission-r2779-postpaint-fetch-r2782-native-archive-reaction-r2796-wave-grain-slices-r2800-unified-native-r2802-mini-native-navigation-r2803-late-border-settlement-r2805-intent-bounded-settlement-r2806-reference-optics-r2808-native-folio-r2809-geometry-task_r2812-independent-admission-r2814-pulse-raf-clock-r2816-visible-pulse-admission-r2817-direct-priority-r2818-native-first-r2819-stable-scroll-pricing-r2820-submission-clock-r2821-visible-software-response-r2824-first-native-lease-frame-r2827-staged-shared-scene-r2828-worker-native-shared-r2829-deferred-native-resize-r2894-uhd-buffer-r2895-direct-r2900-shared-priority-r2904-postpaint-warm-r2908-reduced-input-r2917-legacy-native-priority-r2918-upload-clock-r3010-visual-owner-r3011-film-budget-r3037-postintro-radial-light'));
 assert.equal(url(fs.readFileSync(base+'scripts/formatx-core-mobile-v55.js','utf8'),'PRIMARY_RENDERER'),actual);
 console.log('R2618 canonical asset URL chain: PASS (four stages, one renderer URL)');
 }

 // R2619: exact original inlay geometry and full seven-stream parity.
 {
 const reference=require('./fixtures/mag-geometry-r2514.cjs');
 const start=renderer.indexOf('  function normalize(vector)'),end=renderer.indexOf('  function boot(attempt=0)');
 const build=new Function('mobile','constrained','constrainedMobile','auditMode','clamp',renderer.slice(start,end)+'return buildOrganismGeometry;');
 const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false],[true,false,false,false,true],[false,false,false,false,true]];
 let vertices=0,bytes=0;
 for(const p of profiles){
   const args=[...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v))],a=reference(...args)(p[4]),b=build(...args)(p[4]);
   for(const k of ['count','topology','tendrils','microFibers'])assert.equal(a[k],b[k]);
   assert.deepEqual(a.sizes,b.sizes);assert.equal(a.arrays.length,b.arrays.length);
   for(let i=0;i<a.arrays.length;i++){
     const x=new Uint32Array(a.arrays[i].buffer),y=new Uint32Array(b.arrays[i].buffer);
     assert.equal(x.length,y.length);
     for(let j=0;j<x.length;j++)if(x[j]!==y[j])throw Error('R2619 mesh mismatch '+p+' '+i+' '+j);
     bytes+=x.byteLength;
   }
   vertices+=b.count;
 }
 assert.ok(renderer.includes('const inlayStations=Array.from({length:21}'));
 console.log('R2619_INLAY_PARITY_PASS '+JSON.stringify({profiles:profiles.length,vertices,bytes,sharedStationEvaluationsBefore:168,sharedStationEvaluationsAfter:84}));
 }

 // R2621: no phantom intro owner, no invisible reduced-motion MAG,
 // and no obsolete edge rewrite of the current production scheduler.
 {
 const base='docs/scifi-ui/',read=p=>fs.readFileSync(p,'utf8');
 const scheduler=read(base+'scripts/formatx-p0-motion-scheduler-r490.js');
 const motion=read(base+'scripts/formatx-motion-runtime-loader-r239.js');
 const current=read(base+'scripts/formatx-current-mag-loader-r422.js');
 const worker=read('billing-worker/src/production-content-entry.js');
 const page=read(base+'index.html');
 const extract=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
 const HTMLElement=function(){};
 let cases=0;
 for(const [src,end] of [[scheduler,'function armStartup('],[motion,'function activateMagRuntime(']]){
   const code=extract(src,'function magBirthActive()',end);
   for(const [owner,attr,film,seed,expected] of [
     ['active',false,false,false,false],['active',false,false,true,true],
     ['active',true,false,false,true],['active',false,true,false,true],
     ['finished',false,false,false,false],['finished',true,true,true,false],
     ['',false,false,false,false],['',true,false,false,true]
   ]){
     const root={dataset:{fxMagBirthOwnerR533:owner},getAttribute:()=>attr?'active':null};
     const document={querySelector:()=>film?new HTMLElement():null,getElementById:()=>seed?new HTMLElement():null};
     const active=new Function('root','document','HTMLElement',code+'return magBirthActive();')(root,document,HTMLElement);
     assert.equal(active,expected);cases++;
   }
 }
 const auto=extract(scheduler,'function runLateAuto()','function armLateFallback()');
 for(const [audit,visible,reduced,expected] of [[false,true,true,'reduced-motion-native-static-r2621'],[true,true,true,''],[false,false,true,''],[false,true,false,'late-auto-r1971-stable-window']]){
   const launches=[],root={dataset:{}},document={visibilityState:visible?'visible':'hidden'};
   new Function('AUDIT','root','document','matchMedia','start','window','requestIdleCallback','setTimeout',
      'let started=false,timer=0,idleId=0;'+auto+'runLateAuto();')(
       audit,root,document,()=>({matches:reduced}),s=>launches.push(s),{requestIdleCallback:true},fn=>{fn();return 1;},()=>1);
   assert.equal(launches.join(''),expected);cases++;
 }
 const src=scheduler.match(/const SRC='([^']+)';/)[1],v=src.split('?v=')[1];
 assert.equal(worker.match(/const P0_MOTION_SCHEDULER = '([^']+)';/)[1].split('?v=')[1],v);
 const section=extract(worker,"['/scifi-ui/scripts/formatx-p0-motion-scheduler-r490.js'","  ['/scifi-ui/scripts/formatx-mag-birth-live-r533.js'");
 assert.ok(section.includes("formatx-motion-runtime-loader-r239.js?v="+v+"']"));
 for(const name of ['formatx-mobile-brand-dedupe-r1952.css','formatx-desktop-unified.css']){
   assert.equal(page.split('/scifi-ui/styles/'+name).length-1,2);
   assert.ok(!page.includes('./styles/'+name));
 }
 assert.ok(current.includes("6000);")&&current.includes("fxNativeMagDeliveryR2621='retrying'"));
 assert.ok(motion.includes("fxCurrentMagDeliveryR2621='retrying'"));
 console.log('R2621_MAG_STARTUP_RECOVERY_PASS '+JSON.stringify({cases,edgeVersionParity:true,absolutePreloads:2}));
 }


 // R2633: private post uniforms persist on a linked program. Verify actual
 // call arguments, unchanged draw count, resize and target recreation.
 {
 const start=renderer.indexOf('  function createMagPostPipeline(gl)');
 const end=renderer.indexOf('  function boot(attempt=0)',start);
 assert.ok(start>=0&&end>start);
 const build=new Function(renderer.slice(start,end)+'return createMagPostPipeline;')();
 let id=0;const calls=[];
 const gl=new Proxy({}, {get(t,k){
   if(k==='getExtension'||k==='getShaderParameter'||k==='getProgramParameter')return ()=>true;
   if(k==='checkFramebufferStatus')return ()=>gl.FRAMEBUFFER_COMPLETE;
   if(k==='getUniformLocation')return (p,n)=>n;
   if(k==='getParameter')return ()=>null;
   if(k.startsWith('create'))return ()=>++id;
   if(/^[A-Z_0-9]+$/.test(k))return k;
   return (...a)=>{if(k==='uniform1i'||k==='uniform2f'||k==='drawArrays')calls.push([k,...a]);};
 }});
 const p=build(gl);assert.ok(p);
 const frame=(w,h,expected)=>{
   calls.length=0;assert.equal(p.begin(w,h),true);p.present(w,h);
   assert.deepEqual(calls.filter(x=>x[0].startsWith('uniform')),expected);
   assert.deepEqual(calls.filter(x=>x[0]==='drawArrays'),[['drawArrays',gl.TRIANGLES,0,3],['drawArrays',gl.TRIANGLES,0,3]]);
 };
 const first=(w,h)=>[['uniform1i','scene',0],['uniform2f','pixel',1/w,1/h],['uniform1i','scene',0],['uniform1i','bloom',1],['uniform2f','pixel',1/Math.ceil(w/4),1/Math.ceil(h/4)]];
 frame(800,600,first(800,600));frame(800,600,[]);
 frame(801,600,[['uniform2f','pixel',1/801,1/600],['uniform2f','pixel',1/201,1/150]]);
 frame(802,600,[['uniform2f','pixel',1/802,1/600]]);frame(802,600,[]);
 p.releaseTargets();frame(802,600,[]);p.dispose();assert.equal(p.begin(802,600),false);
 const p2=build(gl);calls.length=0;assert.ok(p2.begin(802,600));p2.present(802,600);
 assert.deepEqual(calls.filter(x=>x[0].startsWith('uniform')),first(802,600));p2.dispose();
 console.log('R2633 post uniform persistence: PASS repeat, resize, target recreation and new program');
 }


 // R2637: exact latitude organic-field reuse, including fractional fibre samples.
 {
 const baseline=renderer.replace("    // R2637: identical latitude-dependent organic terms across a row.\n    let organicPhi=NaN,organicPoleFade,organicPhase4,organicPhase7;\n",'').replace("      if(organicPhi!==phi){\n        organicPhi=phi;\n        organicPoleFade=sinPhi*sinPhi;\n        organicPhase4=phi*1.7;\n        organicPhase7=phi*3.1;\n      }\n      const organic=\n        1+\n        .020*Math.sin(theta*4+organicPhase4)*organicPoleFade+\n        .007*Math.sin(theta*7-organicPhase7)*organicPoleFade;","      const poleFade=sinPhi*sinPhi;\n      const organic=\n        1+\n        .020*Math.sin(theta*4+phi*1.7)*poleFade+\n        .007*Math.sin(theta*7-phi*3.1)*poleFade;");
 assert.notEqual(baseline,renderer);
 const start=s=>s.indexOf('  function normalize(vector)'),end=s=>s.indexOf('  function boot(attempt=0)');
 const build=(s,counts,old)=>new Function('mobile','constrained','constrainedMobile','auditMode','clamp','counts',
  s.slice(start(s),end(s)).replace(old?'      const poleFade=sinPhi*sinPhi;':'        organicPoleFade=sinPhi*sinPhi;',old?'      counts.rows++;const poleFade=sinPhi*sinPhi;':'        counts.rows++;organicPoleFade=sinPhi*sinPhi;')+
  'return buildOrganismGeometry;');
 const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false],[true,false,false,false,true],[false,false,false,false,true]];
 let bytes=0,vertices=0,oldRows=0,newRows=0;
 for(const p of profiles){
   const aCount={rows:0},bCount={rows:0},args=[...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v))];
   const a=build(baseline,aCount,true)(...args,aCount)(p[4]),b=build(renderer,bCount,false)(...args,bCount)(p[4]);
   for(const k of ['count','topology','tendrils','microFibers'])assert.equal(a[k],b[k]);
   assert.deepEqual(a.sizes,b.sizes);assert.equal(a.arrays.length,7);assert.equal(b.arrays.length,7);
   for(let i=0;i<7;i++){
     const x=new Uint32Array(a.arrays[i].buffer),y=new Uint32Array(b.arrays[i].buffer);
     assert.equal(x.length,y.length);
     for(let j=0;j<x.length;j++)if(x[j]!==y[j])throw Error('R2637 bit mismatch '+p+' '+i+' '+j);
     bytes+=x.byteLength;
   }
   assert.ok(bCount.rows<aCount.rows);oldRows+=aCount.rows;newRows+=bCount.rows;vertices+=b.count;
 }
 console.log('R2637 organic row cache: PASS '+JSON.stringify({profiles:profiles.length,vertices,bytes,oldRows,newRows}));
 }


 // R2638: redundant lifecycle reports must not wake a settled GPU.
 {
 const take=(a,b)=>{const i=renderer.indexOf(a),j=renderer.indexOf(b,i);assert.ok(i>=0&&j>i);return renderer.slice(i,j);};
 const code=take('    function genomeOwnsVisibleFrame(){','    function blocked(){')+take('    function onPause(event){','    function onReducedMotionChange(){')+take('    function onStageIntersection(entries){','    const io=new IntersectionObserver');
 const factory=new Function('root','counts',`
 let paused=false,visible=true,disposed=false,contextLost=false,raf=0,scrollTransitPermit=false,surfacePulseStart=0,changed=false,genomeOpen=false,pendingDirectSurfacePulse=null;
 const document={body:{classList:{contains:name=>name==='fx-genome-open'&&genomeOpen}}};
 const performance={now:()=>42};
 const resize=onlyChanged=>{counts.resize++;return !onlyChanged||changed;};
 const render=()=>{counts.draw++;};
 const schedule=()=>{counts.schedule++;};
 const scheduleSurfacePulse=()=>{counts.pulse++;};
 const cancelAnimationFrame=()=>{counts.cancel++;};
 `+code+`
 return {pause:v=>onPause({detail:{paused:v}}),report:(v,r)=>onStageIntersection([{isIntersecting:v,intersectionRatio:r}]),
 configure:o=>{if('genomeOpen' in o)genomeOpen=o.genomeOpen;if('changed' in o)changed=o.changed;if('raf' in o)raf=o.raf;if('permit' in o)scrollTransitPermit=o.permit;if('lost' in o)contextLost=o.lost;if('disposed' in o)disposed=o.disposed;},
 state:()=>({paused,visible,raf,scrollTransitPermit})};`);
 const counts={draw:0,schedule:0,cancel:0,resize:0,pulse:0};
 const root={dataset:{fxCoreFirstFrameR1913:'painted'}};
 const x=factory(root,counts);
 x.pause(true);assert.equal(counts.draw,1);
 for(let i=0;i<1000;i++)x.pause(true);
 assert.equal(counts.draw,1);
 x.configure({changed:true});x.pause(true);assert.equal(counts.draw,2);
 x.configure({changed:false});x.pause(false);assert.equal(counts.schedule,1);
 root.dataset.fxCoreFirstFrameR1913='pending';
 x.pause(true);x.pause(true);assert.equal(counts.draw,4);
 x.configure({genomeOpen:true});x.pause(true);assert.equal(counts.draw,4);
 x.configure({genomeOpen:false});
 x.configure({lost:true});x.pause(true);assert.equal(counts.draw,4);
 x.configure({lost:false,disposed:true});x.pause(true);assert.equal(counts.draw,4);
 root.dataset.fxCoreFirstFrameR1913='painted';
 const start=counts.schedule;
 for(let i=0;i<1000;i++)x.report(true,.2);
 assert.equal(counts.schedule,start);
 x.configure({raf:5,permit:true});x.report(false,0);assert.equal(counts.cancel,1);assert.equal(x.state().raf,0);assert.equal(x.state().scrollTransitPermit,false);
 x.report(true,.2);assert.equal(counts.schedule,start+1);
 root.dataset.fxCoreFirstFrameR1913='pending';x.report(true,.2);assert.equal(counts.schedule,start+2);
 root.dataset.fxArchiveDock='active';x.configure({raf:5,permit:true});x.report(false,0);
 assert.equal(counts.cancel,1);assert.equal(x.state().raf,5);assert.equal(x.state().scrollTransitPermit,true);
 console.log('R2638 lifecycle wake guard: PASS 2000 duplicate reports, resize, first paint, resume, context loss and archive ownership');
 }


 // R2639: preserve an already armed pulse deadline and stable section ordering.
 {
 const take=(a,b)=>{const i=renderer.indexOf(a),j=renderer.indexOf(b,i);assert.ok(i>=0&&j>i);return renderer.slice(i,j);};
 const code=take('    function onStageIntersection(entries){','    const io=new IntersectionObserver');
 const build=new Function('root','counts',`
 let visible=true,raf=0,scrollTransitPermit=false;
 const schedule=()=>{counts.draw++;};
 const scheduleSurfacePulse=()=>{counts.arm++;};
 const cancelAnimationFrame=()=>{counts.cancel++;};
 `+code+`return {report:(v,r)=>onStageIntersection([{isIntersecting:v,intersectionRatio:r}]),queue:()=>{raf=5;scrollTransitPermit=true;},state:()=>({visible,raf,scrollTransitPermit})};`);
 const counts={draw:0,arm:0,cancel:0},root={dataset:{fxCoreFirstFrameR1913:'painted'}};
 const x=build(root,counts);
 for(let i=0;i<1000;i++)x.report(true,.2);
 assert.equal(counts.arm,0);assert.equal(counts.draw,0);
 x.queue();x.report(false,0);assert.equal(counts.arm,1);assert.equal(counts.cancel,1);
 for(let i=0;i<1000;i++)x.report(false,0);
 assert.equal(counts.arm,1);
 x.report(true,.2);assert.equal(counts.arm,2);assert.equal(counts.draw,1);
 root.dataset.fxCoreFirstFrameR1913='pending';x.report(true,.2);assert.equal(counts.arm,3);assert.equal(counts.draw,2);
 root.dataset.fxCoreFirstFrameR1913='painted';root.dataset.fxArchiveDock='active';x.queue();x.report(false,0);
 assert.equal(counts.arm,4);assert.equal(counts.cancel,1);assert.equal(x.state().raf,5);
 const organ=take('    function onOrganIntersection(entries){','    const organObserver=new IntersectionObserver');
 const select=new Function('entries','root','cinematic','signalPhysiology',`
 let activeOrgan='hero';const sectionPhysiology={hero:'homeostasis',experience:'attention',capabilities:'activation',pricing:'heartbeat',system:'stability',resources:'curiosity'};
 `+organ+`onOrganIntersection(entries);return activeOrgan;`);
 let cases=0;
 for(let a=0;a<8;a++)for(let b=0;b<8;b++)for(let c=0;c<8;c++)for(let d=0;d<8;d++){
   const entries=[a,b,c,d].map((n,i)=>({isIntersecting:Boolean(n&1),intersectionRatio:(n>>1)/3,target:{id:['experience','pricing','system','resources'][i]}}));
   const expected=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0]?.target?.id||'hero';
   const attrs={dataset:{}},cinematic={},calls=[];
   assert.equal(select(entries,attrs,cinematic,(...args)=>calls.push(args)),expected);
   assert.equal(calls.length,expected==='hero'?0:1);
   if(expected!=='hero'){assert.equal(attrs.dataset.fxCoreActiveOrgan,expected);assert.equal(cinematic.activeOrgan,expected);assert.equal(calls[0][1],'site-section-'+expected);}
   cases++;
 }
 console.log('R2639 observer deadline: PASS 2000 duplicate reports and '+cases+' stable selection cases');
 }


 // R2641: only linked active attributes allocate/transfer; exact active data.
 {
 const a=renderer.indexOf("    const attributeNames=['aSphere'"),b=renderer.indexOf('    const uniforms={};',a);
 const from=renderer.indexOf('    // R2597: desktop transfers'),to=renderer.indexOf('    // R2521: bufferData',from);
 assert.ok(a>=0&&b>a&&from>=0&&to>from);
 const setup=new Function('gl','program','geometry','webgl2',renderer.slice(a,b)+'return {buffers,attributes,nativeVao};');
 const run=new Function('buffers','upload','geometry','attributes','mobile','stage','gl','program','failShader','releaseBootVisuals','root','setTimeout','webgl2','nativeVao',renderer.slice(from,to)+'geometry.arrays.length=0; gl.complete(); }');
 let cases=0;
 for(const mobile of [false,true])for(let mask=0;mask<128;mask++)for(const cancel of [false,true])for(const fail of [false,true]){
   const widths=[3,3,3,3,2,3,1],names=['aSphere','aCrystal','aSphereNormal','aCrystalNormal','aUv','aBary','aFacet'];
   const attrs=widths.map((w,i)=>mask&(1<<i)?-1:i);
   const geometry={arrays:widths.map((w,i)=>Float32Array.from({length:3*w},(_,k)=>i+k/8)),sizes:widths,count:3};
   const expected=geometry.arrays.map(x=>Array.from(x)),alloc=[],copies=[],queue=[],deleted=[],stage={isConnected:true},root={dataset:{}};
   let complete=0,failed=0,released=0,programDeleted=0,allocation=0,vaoDeleted=0;
   const active=attrs.filter(i=>i>=0),failIndex=fail?active[0]:undefined;
   const gl={getAttribLocation:(p,n)=>attrs[names.indexOf(n)],createBuffer:()=>{const i=active[allocation++];alloc.push(i);return i===failIndex?null:{i};},isContextLost:()=>false,deleteBuffer:b=>deleted.push(b.i),deleteProgram:()=>programDeleted++,complete:()=>complete++,createVertexArray:()=>({owner:'mag'}),deleteVertexArray:()=>vaoDeleted++};
   const {buffers,attributes,nativeVao}=setup(gl,{},geometry,true);
   assert.deepEqual(attributes,attrs);assert.deepEqual(alloc,active);
   run(buffers,(buffer,data,index,size)=>{assert.ok(index>=0);assert.equal(buffer.i,index);assert.equal(size,widths[index]);copies.push([index,Array.from(data)]);},geometry,attributes,mobile,stage,gl,{},()=>failed++,()=>released++,root,fn=>queue.push(fn),true,nativeVao);
   let tasks=0;
   while(queue.length){if(cancel)stage.isConnected=false;queue.shift()();tasks++;}
   assert.equal(geometry.arrays.length,0);assert.equal(geometry.count,3);
   if(failIndex!==undefined||cancel){
     assert.equal(complete,0);assert.equal(programDeleted,1);assert.equal(vaoDeleted,1);assert.deepEqual(deleted,active.filter(i=>i!==failIndex));
     assert.equal(failed+released,1);
     assert.equal(root.dataset.fxMagUploadBytesR2642,undefined);
   }else{
     assert.equal(complete,1);assert.equal(programDeleted,0);assert.equal(vaoDeleted,0);assert.deepEqual(copies,active.map(i=>[i,expected[i]]));assert.equal(tasks,Math.max(1,active.length)+1);
     assert.equal(root.dataset.fxMagUploadStreamsR2642,String(active.length));
     assert.equal(root.dataset.fxMagSkippedStreamsR2642,String(7-active.length));
     assert.equal(root.dataset.fxMagUploadBytesR2642,String(active.reduce((sum,i)=>sum+expected[i].length*4,0)));
     assert.equal(root.dataset.fxMagSkippedBytesR2642,String(expected.reduce((sum,a,i)=>sum+(attrs[i]<0?a.length*4:0),0)));
   }
   cases++;
 }
 console.log('R2641 active linked attributes: PASS '+cases+' combinations of mobile/desktop, inactive streams, allocation failure and cancellation');
 const ua=renderer.indexOf('    function upload(buffer,data,index,size){'),ub=renderer.indexOf('    gl.useProgram(program);',ua);
 const da=renderer.indexOf('      if(nativeVao)gl.bindVertexArray(nativeVao);\n      try{',ub),db=renderer.indexOf('      /* Draw external',da);
 assert.ok(ua>=0&&ub>ua&&da>=0&&db>da);
 const ownsReference=renderer.slice(da,db).includes('fxProjectedReady');
 for(const own of [false,true])for(const fail of [false,true])for(const projected of (ownsReference?[false,true]:[false]))for(const ownArchive of [false,true]){
   const binds=[],nativeVao=own?{}:null;
   let draws=0;
   const gl={ARRAY_BUFFER:1,STATIC_DRAW:2,FLOAT:3,TRIANGLES:4,bindVertexArray:v=>binds.push(v),bindBuffer(){},bufferData(){if(fail)throw Error('upload');},enableVertexAttribArray(){},vertexAttribPointer(){},drawArrays(){draws++;if(fail)throw Error('draw');}};
   const root={dataset:{fxProjectedReady:String(projected),fxArchiveCinema:'active'}};
   const f=new Function('gl','nativeVao','geometry','root','innerWidth','ownArchive',renderer.slice(ua,ub)+'return {upload,draw:()=>{'+renderer.slice(da,db)+'}};')(gl,nativeVao,{count:3},root,1440,ownArchive);
   let uploadThrew=false,drawThrew=false;
   try{f.upload({},new Float32Array(3),0,3);}catch(_){uploadThrew=true;}
   try{f.draw();}catch(_){drawThrew=true;}
   assert.equal(uploadThrew,fail);
   assert.equal(drawThrew,fail&&(!projected||ownArchive));
   assert.equal(draws,projected&&!ownArchive?0:1);
   assert.deepEqual(binds,own?[nativeVao,null,nativeVao,null]:[]);
 }
 console.log('R2720 native VAO isolation: PASS '+(ownsReference?16:8)+' scenarios');
 const ia=renderer.indexOf('    function inspectNativeGeometryR2722(readBits=false){'),ib=renderer.indexOf('    const publicApi={',ia);
 assert.ok(ia>=0&&ib>ia);
 for(const lost of [false,true])for(const readBits of [false,true]){
   const previousBuffer={owner:'external-buffer'},previousVao={owner:'external-vao'},nativeVao={owner:'mag-vao'};
   const streamBuffers=Array.from({length:7},(_,i)=>({i})),binds=[],state={buffer:previousBuffer,vao:previousVao};
   const gl={ARRAY_BUFFER_BINDING:1,VERTEX_ARRAY_BINDING:2,VERTEX_ATTRIB_ARRAY_BUFFER_BINDING:3,VERTEX_ATTRIB_ARRAY_ENABLED:4,ARRAY_BUFFER:5,BUFFER_SIZE:6,
     getParameter:key=>key===1?state.buffer:state.vao,bindVertexArray:value=>{state.vao=value;binds.push(['vao',value]);},
     bindBuffer:(target,value)=>{assert.equal(target,5);state.buffer=value;binds.push(['buffer',value]);},
     getVertexAttrib:(location,key)=>key===3?streamBuffers[location]:true,getBufferParameter:()=>180000,getBufferSubData:(target,offset,bits)=>{assert.equal(target,5);assert.equal(offset,0);bits.fill(state.buffer.i+1);}};
   const inspect=new Function('disposed','contextLost','gl','webgl2','nativeVao','geometry','attributes','readBits',renderer.slice(ia,ib)+'return inspectNativeGeometryR2722(readBits);');
   const result=inspect(false,lost,gl,true,nativeVao,{count:15000,sizes:[3,3,3,3,2,3,1]},[0,1,2,3,4,5,6],readBits);
   if(lost){assert.equal(result,null);assert.deepEqual(binds,[]);continue;}
   assert.equal(result.vertexCount,15000);assert.equal(result.streams.length,7);assert.ok(result.streams.every(x=>x.enabled&&x.bufferBytes===180000));
   for(const [i,stream] of result.streams.entries()){
     if(readBits){assert.equal(stream.bits.length,45000);assert.equal(stream.bits[0],i+1);assert.equal(stream.bits.at(-1),i+1);}
     else assert.equal(stream.bits,undefined);
   }
   assert.equal(state.vao,previousVao);assert.equal(state.buffer,previousBuffer);
   assert.deepEqual(binds.at(-2),['vao',previousVao]);assert.deepEqual(binds.at(-1),['buffer',previousBuffer]);
 }
 console.log('R2723 native VAO metadata/bit readback and binding restoration: PASS 4 scenarios');
 assert.ok(renderer.includes('get sharedSceneContextR2727(){return webgl2&&!disposed&&!contextLost&&!gl.isContextLost()'));
 assert.ok(renderer.includes('?{gl,canvas,stage,generation:CANONICAL_REVISION}:null;}'));
 }


 // R2725: complete shared-pass state boundary, including failed/unregistered
 // callbacks. Do not clear the scene, change native geometry or read GL state.
 {
 const a=renderer.indexOf('    function restoreNativeSceneBoundary(postActive){'),b=renderer.indexOf('    function render(now,pulseClockOverride=null){',a);
 const c=renderer.indexOf('      let sharedStateDirty=false;',b),d=renderer.indexOf('      if(postActive){',c);
 assert.ok(a>=0&&b>a&&c>=0&&d>c);
 const build=new Function('gl','webgl2','postPipeline','postActive','scenePasses','console','disposed','contextLost','program','width','height',
   'const canvas={},stage={},aspect=1,now=1,siteProgress=0;'+renderer.slice(a,b)+renderer.slice(c,d));
 let cases=0;
 for(const webgl2 of [false,true])for(const postActive of [false,true])for(const fails of [false,true]){
   if(postActive&&!webgl2)continue;
   const calls=[],first=()=>{calls.push(['first']);if(fails)throw Error('pass');},second=()=>calls.push(['second']);
   const gl=new Proxy({}, {get(target,key){if(key==='isContextLost')return ()=>false;if(/^[A-Z_0-9]+$/.test(key))return key;return (...args)=>calls.push([key,...args]);}});
   const pipeline=postActive?{begin:(w,h)=>{calls.push(['scene',w,h]);return true;}}:null;
   const registry={entries:()=>[[first,1],[second,2]],remove:(pass,lease)=>{assert.equal(pass,first);assert.equal(lease,1);calls.push(['remove']);}};
   build(gl,webgl2,pipeline,postActive,registry,{warn(){}},false,false,'native',640,480);
   const target=postActive?'scene':'bindFramebuffer';
   const resetCount=fails?2:1;
   assert.equal(calls.filter(x=>x[0]===target).length,resetCount);
   assert.equal(calls.filter(x=>x[0]==='colorMask').length,resetCount);
   assert.equal(calls.filter(x=>x[0]==='useProgram').length,resetCount);
   assert.equal(calls.filter(x=>x[0]==='drawBuffers').length,webgl2?resetCount:0);
   for(const name of ['bindBuffer','activeTexture','bindTexture','blendEquation','blendFunc','frontFace','cullFace'])
     assert.ok(calls.filter(x=>x[0]===name).length>=resetCount,name+' boundary missing');
   assert.equal(calls.filter(x=>x[0]==='clear').length,0);
   if(fails)assert.ok(calls.findIndex(x=>x[0]===target)<calls.findIndex(x=>x[0]==='second'));
   else assert.ok(calls.findIndex(x=>x[0]===target)>calls.findIndex(x=>x[0]==='second'));
   cases++;
 }
 console.log('R2725 complete shared scene state boundary: PASS '+cases+' scenarios');
 }

 // R2731: exclusive presentation owns exactly one lease. Execute actual
 // registry and frame boundary without touching any native geometry.
 {
 const a=renderer.indexOf('    function createScenePassRegistry('),b=renderer.indexOf('    const scenePasses=createScenePassRegistry',a);
 const c=renderer.indexOf('    function renderExclusiveScene(now){'),d=renderer.indexOf('    function render(now,pulseClockOverride=null){',c);
 assert.ok(a>=0&&b>a&&c>=0&&d>c);
 const build=new Function(renderer.slice(a,b)+'return createScenePassRegistry;')();
 const draw=new Function('scenePasses','scalarUniforms','restoreNativeSceneBoundary','gl','console','disposed','contextLost',
   'const canvas={},stage={},width=640,height=480,aspect=1,siteProgress=0;'+renderer.slice(c,d)+'return renderExclusiveScene(42);');
 let cases=0;
 for(const mode of ['success','false','throw','self-release'])for(const archive of [false,true]){
   let wakes=0,releases=0,disposals=0,regular=0,guest=0,boundaries=0,invalidations=0;
   const registry=build(()=>true,released=>{wakes++;if(released)releases++;});
   const other=()=>regular++;
   if(archive)registry.register(other);
   let lease;
   const pass=()=>{guest++;if(mode==='throw')throw Error('guest');if(mode==='self-release')lease();return mode!=='false';};
   pass.dispose=()=>disposals++;
   lease=registry.registerExclusive(pass);
   assert.ok(lease);assert.equal(registry.registerExclusive(()=>true),null);
   assert.equal(registry.registerExclusive(pass),null);
   const result=draw(registry,{invalidate(){invalidations++;}},post=>{assert.equal(post,false);boundaries++;},{isContextLost:()=>false},{warn(){}},false,false);
   assert.equal(result,mode==='success'||mode==='self-release');
   assert.equal(guest,1);assert.equal(regular,0);assert.equal(boundaries,2);assert.equal(invalidations,1);
   if(mode==='success'){assert.equal(disposals,0);assert.equal(lease(),true);}
   assert.equal(lease(),false);assert.equal(disposals,1);assert.equal(releases,1);
   assert.equal(registry.exclusive,null);assert.equal(registry.size,archive?1:0);
   for(const [p] of registry.entries())p();
   assert.equal(regular,archive?1:0);assert.equal(guest,1);
   cases++;
 }
 const denied=build(()=>false,()=>{throw Error('unexpected wake');});
 assert.equal(denied.registerExclusive(()=>true),null);
 assert.equal(denied.size,0);
 console.log('R2731 exclusive scene lease and same-frame rollback: PASS '+(cases+1)+' scenarios');
 }

 // R2648: initial layout reads must not execute inside the first RAF callback.
 {
 const a=mini.indexOf('  let terminalHidden='),b=mini.indexOf("  addEventListener('scroll',",a);
 assert.ok(a>=0&&b>a);
 const code=mini.slice(a,b);
 function fixture(){
   let reads=0,rects=0,visible=false,id=0,callback;
   const frames=[],tasks=[],root={dataset:{}};
   class E{constructor(){this.dataset={};}contains(x){return x===this;}matches(){return true;}closest(){return this;}getBoundingClientRect(){rects++;return {width:50,height:50,left:0,top:0};}}
   const host=new E(),launcher=new E(),terminal=new E(),target=new E();
   host.dataset.open='false';host.dataset.contextHidden='true';
   const doc={getElementById:()=>terminal,querySelector:()=>null,elementsFromPoint:()=>{reads++;return [target];}};
   class IO{constructor(fn){callback=fn;}observe(){}}
   const safety=new Function('host','launcher','root','document','Element','HTMLElement','window','IntersectionObserver','requestAnimationFrame','getComputedStyle','innerWidth','innerHeight','setTimeout',code+'return {scheduleContextSafety};')(host,launcher,root,doc,E,E,{IntersectionObserver:IO},IO,fn=>{frames.push(fn);return ++id;},()=>({display:'block',visibility:visible?'visible':'hidden',opacity:'1'}),500,500,fn=>{tasks.push(fn);return ++id;});
   return {host,root,frames,tasks,reads:()=>reads,rects:()=>rects,visible:v=>{visible=v;},terminal:v=>callback([{target:terminal,isIntersecting:v,intersectionRatio:v?.5:0}]),schedule:safety.scheduleContextSafety};
 }
 let x=fixture();x.schedule('install');x.schedule('scroll');assert.equal(x.frames.length,1);
 x.frames.shift()();assert.equal(x.reads(),0);assert.equal(x.rects(),0);assert.equal(x.tasks.length,1);assert.equal(x.host.dataset.contextHidden,'true');
 x.schedule('resize');assert.equal(x.frames.length,0);assert.equal(x.tasks.length,1);
 x.tasks.shift()();assert.equal(x.reads(),5);assert.equal(x.host.dataset.contextHidden,'false');
 x.visible(true);x.schedule('scroll');x.frames.shift()();assert.equal(x.reads(),6);assert.equal(x.tasks.length,0);assert.equal(x.host.dataset.contextHidden,'true');
 x.visible(false);x.schedule('scroll');x.frames.shift()();assert.equal(x.reads(),11);assert.equal(x.host.dataset.contextHidden,'false');
 x=fixture();x.schedule('install');x.frames.shift()();x.terminal(true);x.tasks.shift()();assert.equal(x.reads(),0);assert.equal(x.host.dataset.contextHidden,'true');assert.equal(x.root.dataset.fxMiniMagContextR560,'terminal-information-safe');
 x.terminal(false);x.frames.shift()();assert.equal(x.reads(),5);assert.equal(x.host.dataset.contextHidden,'false');
 x=fixture();x.schedule('install');x.frames.shift()();x.host.dataset.open='true';x.tasks.shift()();assert.equal(x.reads(),0);assert.equal(x.host.dataset.contextHidden,'false');
 x.host.dataset.open='false';x.visible(true);x.schedule('panel-state');x.frames.shift()();assert.equal(x.reads(),1);assert.equal(x.host.dataset.contextHidden,'true');
 assert.ok(mini.includes("host.dataset.contextHidden='true';host.setAttribute('aria-label','MAG');"));
 console.log('R2648 Mini MAG first context handoff: PASS coalescing, protected startup, terminal entry/exit, explicit opening and unchanged subsequent scroll cadence');
 }


 // R2650: exact signed-axis reuse; compare all original float32 stream bits.
 {
 const before="      const terms=\n        Math.pow(Math.abs(direction[0])/axisX,exponent)+\n        yTerm+\n        Math.pow(Math.abs(direction[2])/axisZ,exponent);",after="      // R2650: positive axis scales make abs(x/axis) bit-equivalent\n      // to abs(x)/axis. Reuse the exact signed ratios for the normal.\n      const xNormal=direction[0]/axisX,zNormal=direction[2]/axisZ;\n      const terms=\n        Math.pow(Math.abs(xNormal),exponent)+\n        yTerm+\n        Math.pow(Math.abs(zNormal),exponent);";
 const normBefore="        direction[0]/axisX,\n        yNormal,\n        direction[2]/axisZ",normAfter="        xNormal,\n        yNormal,\n        zNormal";
 assert.ok(renderer.includes(after)&&renderer.includes(normAfter));
 const baseline=renderer.replace(after,before).replace(normAfter,normBefore);
 const start=s=>s.indexOf('  function normalize(vector)'),end=s=>s.indexOf('  function boot(attempt=0)');
 const build=(s,counts,previous)=>{
   let code=s.slice(start(s),end(s));
   const anchor=previous?before:after;
   code=code.replace(anchor,'      counts.vertices++;counts.divisions+='+(previous?4:2)+';\n'+anchor);
   return new Function('mobile','constrained','constrainedMobile','auditMode','clamp','counts',code+'return buildOrganismGeometry;');
 };
 const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false],[true,false,false,false,true],[false,false,false,false,true]];
 let bytes=0,vertices=0,oldDivisions=0,newDivisions=0;
 for(const p of profiles){
   const ac={vertices:0,divisions:0},bc={vertices:0,divisions:0};
   const args=[...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v))];
   const a=build(baseline,ac,true)(...args,ac)(p[4]),b=build(renderer,bc,false)(...args,bc)(p[4]);
   for(const k of ['count','topology','tendrils','microFibers'])assert.equal(a[k],b[k]);
   assert.deepEqual(a.sizes,b.sizes);assert.equal(a.arrays.length,7);assert.equal(b.arrays.length,7);
   for(let i=0;i<7;i++){
     const x=new Uint32Array(a.arrays[i].buffer),y=new Uint32Array(b.arrays[i].buffer);
     assert.equal(x.length,y.length);
     for(let j=0;j<x.length;j++)if(x[j]!==y[j])throw Error('R2650 bit mismatch '+p+' '+i+' '+j);
     bytes+=x.byteLength;
   }
   assert.ok(ac.vertices>0);assert.equal(ac.vertices,bc.vertices);
   assert.equal(ac.divisions,2*bc.divisions);
   oldDivisions+=ac.divisions;newDivisions+=bc.divisions;vertices+=b.count;
 }
 console.log('R2650 signed axis reuse: PASS '+JSON.stringify({profiles:profiles.length,vertices,bytes,oldDivisions,newDivisions}));
 }


 // R2653: evaluate the twelve actual telemetry blocks against the old
 // expressions. Count value formatting and dataset writes independently.
 {
 const blocks=[{"key":"fxCoreReal3dScale","before":"{const value=String((w/Math.max(1,rect.width)).toFixed(2));if(root.dataset.fxCoreReal3dScale!==value)root.dataset.fxCoreReal3dScale=(w/Math.max(1,rect.width)).toFixed(2);}","after":"{const value=String((w/Math.max(1,rect.width)).toFixed(2));if(root.dataset.fxCoreReal3dScale!==value)root.dataset.fxCoreReal3dScale=value;}"},{"key":"fxCoreViewportAspect","before":"{const value=String(aspect.toFixed(4));if(root.dataset.fxCoreViewportAspect!==value)root.dataset.fxCoreViewportAspect=aspect.toFixed(4);}","after":"{const value=String(aspect.toFixed(4));if(root.dataset.fxCoreViewportAspect!==value)root.dataset.fxCoreViewportAspect=value;}"},{"key":"fxCoreRequestedMorphR1711","before":"{const value=String(requested.toFixed(3));if(root.dataset.fxCoreRequestedMorphR1711!==value)root.dataset.fxCoreRequestedMorphR1711=requested.toFixed(3);}","after":"{const value=String(requested.toFixed(3));if(root.dataset.fxCoreRequestedMorphR1711!==value)root.dataset.fxCoreRequestedMorphR1711=value;}"},{"key":"fxCoreSurfaceScheduledDelayR2055","before":"{const value=String(String(Math.round(delay)));if(root.dataset.fxCoreSurfaceScheduledDelayR2055!==value)root.dataset.fxCoreSurfaceScheduledDelayR2055=String(Math.round(delay));}","after":"{const value=String(String(Math.round(delay)));if(root.dataset.fxCoreSurfaceScheduledDelayR2055!==value)root.dataset.fxCoreSurfaceScheduledDelayR2055=value;}"},{"key":"fxCoreRenderMs","before":"{const value=String(renderAverage.toFixed(2));if(root.dataset.fxCoreRenderMs!==value)root.dataset.fxCoreRenderMs=renderAverage.toFixed(2);}","after":"{const value=String(renderAverage.toFixed(2));if(root.dataset.fxCoreRenderMs!==value)root.dataset.fxCoreRenderMs=value;}"},{"key":"fxCoreFrameMs","before":"{const value=String(dt.toFixed(2));if(root.dataset.fxCoreFrameMs!==value)root.dataset.fxCoreFrameMs=dt.toFixed(2);}","after":"{const value=String(dt.toFixed(2));if(root.dataset.fxCoreFrameMs!==value)root.dataset.fxCoreFrameMs=value;}"},{"key":"fxCoreFrameIntervalR1602","before":"{const value=String(frameIntervalAverage.toFixed(2));if(root.dataset.fxCoreFrameIntervalR1602!==value)root.dataset.fxCoreFrameIntervalR1602=frameIntervalAverage.toFixed(2);}","after":"{const value=String(frameIntervalAverage.toFixed(2));if(root.dataset.fxCoreFrameIntervalR1602!==value)root.dataset.fxCoreFrameIntervalR1602=value;}"},{"key":"fxCoreRenderPeakR1626","before":"{const value=String(renderPeak.toFixed(2));if(root.dataset.fxCoreRenderPeakR1626!==value)root.dataset.fxCoreRenderPeakR1626=renderPeak.toFixed(2);}","after":"{const value=String(renderPeak.toFixed(2));if(root.dataset.fxCoreRenderPeakR1626!==value)root.dataset.fxCoreRenderPeakR1626=value;}"},{"key":"fxCoreFramePeakR1626","before":"{const value=String(framePeak.toFixed(2));if(root.dataset.fxCoreFramePeakR1626!==value)root.dataset.fxCoreFramePeakR1626=framePeak.toFixed(2);}","after":"{const value=String(framePeak.toFixed(2));if(root.dataset.fxCoreFramePeakR1626!==value)root.dataset.fxCoreFramePeakR1626=value;}"},{"key":"fxCoreQualityScaleR1600","before":"{const value=String(qualityScale.toFixed(2));if(root.dataset.fxCoreQualityScaleR1600!==value)root.dataset.fxCoreQualityScaleR1600=qualityScale.toFixed(2);}","after":"{const value=String(qualityScale.toFixed(2));if(root.dataset.fxCoreQualityScaleR1600!==value)root.dataset.fxCoreQualityScaleR1600=value;}"},{"key":"fxCoreReal3dFps","before":"{const value=String(String(Math.min(60,Math.round(1000/Math.max(16.67,frameIntervalAverage)))));if(root.dataset.fxCoreReal3dFps!==value)root.dataset.fxCoreReal3dFps=String(Math.min(60,Math.round(1000/Math.max(16.67,frameIntervalAverage))));}","after":"{const value=String(String(Math.min(60,Math.round(1000/Math.max(16.67,frameIntervalAverage)))));if(root.dataset.fxCoreReal3dFps!==value)root.dataset.fxCoreReal3dFps=value;}"},{"key":"fxCoreAdaptiveSurfaceCadenceR588","before":"{const value=String(sweepDelay?('paced-'+Math.round(sweepDelay)+'ms'):'native-raf');if(root.dataset.fxCoreAdaptiveSurfaceCadenceR588!==value)root.dataset.fxCoreAdaptiveSurfaceCadenceR588=sweepDelay?('paced-'+Math.round(sweepDelay)+'ms'):'native-raf';}","after":"{const value=String(sweepDelay?('paced-'+Math.round(sweepDelay)+'ms'):'native-raf');if(root.dataset.fxCoreAdaptiveSurfaceCadenceR588!==value)root.dataset.fxCoreAdaptiveSurfaceCadenceR588=value;}"}];
 const args=['root','w','rect','aspect','requested','delay','renderAverage','dt','frameIntervalAverage','renderPeak','framePeak','qualityScale','sweepDelay','Math','String'];
 let totalOld=0,totalNew=0,updates=0;
 for(const block of blocks){
   assert.ok(renderer.includes(block.after),'missing telemetry value reuse: '+block.key);
   assert.ok(!renderer.includes(block.before),'duplicate format still present: '+block.key);
   const build=source=>new Function(...args,source);
   const old=build(block.before),current=build(block.after);
   const fixture=()=>{let formats=0,writes=0;const data={};
     const n=v=>({toFixed:d=>{formats++;return v.toFixed(d);},valueOf:()=>v});
     const math=Object.create(Math);math.round=v=>{formats++;return Math.round(v);};math.max=(...v)=>{formats++;return Math.max(...v);};
     const root={dataset:new Proxy(data,{set(o,k,v){writes++;o[k]=String(v);return true;}})};
     return {data,n,math,root,formats:()=>formats,writes:()=>writes};
   };
   const a=fixture(),b=fixture();
   const invoke=(fn,f,i)=>fn(f.root,800+i*15,{width:500+i},f.n(1.6+i*.1),f.n(.2+i*.1),13000+i,
     f.n(2+i*.33),f.n(16.7+i*.51),f.n(16.7+i*2),f.n(3+i*.2),f.n(20+i),f.n(.8+i*.01),i?12+i:0,f.math,String);
   for(let i=0;i<100;i++){
     invoke(old,a,i);invoke(current,b,i);
     assert.deepEqual(a.data,b.data);assert.equal(a.writes(),b.writes());
     invoke(old,a,i);invoke(current,b,i);
     assert.deepEqual(a.data,b.data);assert.equal(a.writes(),b.writes());
   }
   assert.ok(b.formats()<=a.formats());
   totalOld+=a.formats();totalNew+=b.formats();updates+=b.writes();
 }
 assert.ok(totalNew<totalOld);
 console.log('R2653 telemetry exact value reuse: PASS '+JSON.stringify({blocks:blocks.length,cases:blocks.length*200,oldCount:totalOld,newCount:totalNew,identicalWrites:updates}));
 }

// R2656: compare the full seven geometry streams with the previous exact arithmetic.
{
 const changes=[["    // R2637: identical latitude-dependent organic terms across a row.","    // R2656: body and armour share the exact mesh-invariant exponent.\n    const shapeExponent=mobile?.78:.61,radialExponent=1/shapeExponent;\n    // R2637: identical latitude-dependent organic terms across a row."],["      const exponent=mobile?.78:.61;\n      let yTerm,yNormal;","      const exponent=shapeExponent;\n      let yTerm,yNormal;"],["Math.pow(Math.max(.0001,terms),1/exponent)","Math.pow(Math.max(.0001,terms),radialExponent)"],["    const magSkinZ=(x,y)=>{\n      const exponent=mobile?.78:.61;","    const magSkinZ=(x,y)=>{\n      const exponent=shapeExponent;"],["return axisZ*Math.pow(remaining,1/exponent);","return axisZ*Math.pow(remaining,radialExponent);"]];
 let baseline=renderer;
 for(const [old,current] of changes){assert.equal(baseline.split(current).length,2);baseline=baseline.replace(current,old);}
 const build=s=>new Function('mobile','constrained','constrainedMobile','auditMode','clamp',s.slice(s.indexOf('  function normalize(vector)'),s.indexOf('  function boot(attempt=0)'))+'return buildOrganismGeometry;');
 const before=build(baseline),after=build(renderer);
 const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false],[true,false,false,false,true],[false,false,false,false,true]];
 let bytes=0,vertices=0;
 for(const p of profiles){
  const args=[...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v))];
  const a=before(...args)(p[4]),b=after(...args)(p[4]);
  for(const k of ['count','topology','tendrils','microFibers'])assert.equal(a[k],b[k]);
  assert.deepEqual(a.sizes,b.sizes);assert.equal(a.arrays.length,7);assert.equal(b.arrays.length,7);
  for(let i=0;i<7;i++){const x=new Uint32Array(a.arrays[i].buffer),y=new Uint32Array(b.arrays[i].buffer);assert.equal(x.length,y.length);for(let j=0;j<x.length;j++)if(x[j]!==y[j])throw Error('R2656 geometry bit mismatch '+p+' '+i+' '+j);bytes+=x.byteLength;}
  vertices+=b.count;
 }
 console.log('R2656 invariant exponent reuse: PASS '+JSON.stringify({profiles:profiles.length,vertices,bytes}));
}

 // R2660: full geometry parity and identical cooperative yield boundaries.
{
 const former="    function armorTri(a,b,c,facet=2.40) {\n      triangle([\n        armorVertex(a,[0,0]),\n        armorVertex(b,[1,0]),\n        armorVertex(c,[.5,1])\n      ],facet);\n    }",current="    function armorTri(a,b,c,facet=2.40) {\n      armorTriangleSlots[0]=armorVertex(a,armorUvA);\n      armorTriangleSlots[1]=armorVertex(b,armorUvB);\n      armorTriangleSlots[2]=armorVertex(c,armorUvC);\n      triangle(armorTriangleSlots,facet);\n    }\n    // R2660: triangle emission is synchronous and may reverse slot order.\n    // Refill every slot; UV values are read-only and never escape the build.\n    const armorTriangleSlots=[null,null,null],armorUvA=[0,0],armorUvB=[1,0],armorUvC=[.5,1];";
 assert.equal(renderer.split(current).length,2);
 const baseline=renderer.replace(current,former);
 const build=z=>new Function('mobile','constrained','constrainedMobile','auditMode','clamp',
   z.slice(z.indexOf('  function normalize(vector)'),z.indexOf('  function boot(attempt=0)'))
   .replace('    function armorTri(a,b,c,facet=2.40) {','    function armorTri(a,b,c,facet=2.40) {\n      armorCalls++;')
   .replace('  function* buildOrganismGeometrySteps(software=false) {','  let armorCalls=0;\n  function* buildOrganismGeometrySteps(software=false) {')
   +'return {steps:buildOrganismGeometrySteps,calls:()=>armorCalls};');
 const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false],[true,false,false,false,true],[false,false,false,false,true]];
 const oldBuild=build(baseline),newBuild=build(renderer);
 let bytes=0,vertices=0,calls=0,yields=0;
 for(const p of profiles){
   const args=[...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v))];
   const a=oldBuild(...args),b=newBuild(...args);
   const x=a.steps(p[4]),y=b.steps(p[4]);let u,v;
   do{u=x.next();v=y.next();assert.equal(u.done,v.done);if(!u.done)yields++;}while(!u.done);
   const aa=u.value,bb=v.value;
   for(const k of ['count','topology','tendrils','microFibers'])assert.equal(aa[k],bb[k]);
   assert.deepEqual(aa.sizes,bb.sizes);assert.equal(aa.arrays.length,7);assert.equal(bb.arrays.length,7);
   for(let i=0;i<7;i++){
     const m=new Uint32Array(aa.arrays[i].buffer),n=new Uint32Array(bb.arrays[i].buffer);
     assert.equal(m.length,n.length);
     for(let j=0;j<m.length;j++)if(m[j]!==n[j])throw Error('R2660 armour bit mismatch '+p+' '+i+' '+j);
     bytes+=m.byteLength;
   }
   assert.equal(a.calls(),b.calls());calls+=a.calls();vertices+=bb.count;
 }
 assert.equal(calls,12080);assert.equal(yields,2200);
 const oldArrays=calls*4,newArrays=profiles.length*4;
 console.log('R2660 exact armour scratch reuse: PASS '+JSON.stringify({profiles:profiles.length,vertices,bytes,calls,yields,oldArrays,newArrays,avoidedArrays:oldArrays-newArrays}));
}

 // R2664: exact seven-stream parity, including original cooperative yield boundaries.
{
 const former="    const armorVertexCache=new WeakMap();\n    function armorVertex(position, uv=[.5,.5]) {\n      let shared=armorVertexCache.get(position);\n      if(!shared){\n        const normal=normalize([position[0]*1.14,position[1]*1.14,1.40]);\n        shared=surfaceVertex(position,normal,uv,.91);\n        armorVertexCache.set(position,shared);\n      }\n      return {sphere:shared.sphere,crystal:shared.crystal,sphereNormal:shared.sphereNormal,crystalNormal:shared.crystalNormal,uv};\n    }\n",current="    const armorVertexCache=new WeakMap();\n    // R2664: private descriptors, used only by synchronous triangle emission.\n    const makeArmorCorner=()=>({sphere:null,crystal:null,sphereNormal:null,crystalNormal:null,uv:null});\n    const armorCornerA=makeArmorCorner(),armorCornerB=makeArmorCorner(),armorCornerC=makeArmorCorner();\n    function armorVertex(position, uv=[.5,.5]) {\n      let shared=armorVertexCache.get(position);\n      if(!shared){\n        const normal=normalize([position[0]*1.14,position[1]*1.14,1.40]);\n        shared=surfaceVertex(position,normal,uv,.91);\n        armorVertexCache.set(position,shared);\n      }\n      // Noncanonical UV arrays (including the frozen R2660 baseline) retain\n      // independent descriptors, even when the previous emitter is restored.\n      const item=typeof armorUvA==='undefined'?makeArmorCorner():\n        uv===armorUvA?armorCornerA:uv===armorUvB?armorCornerB:uv===armorUvC?armorCornerC:makeArmorCorner();\n      item.sphere=shared.sphere;item.crystal=shared.crystal;\n      item.sphereNormal=shared.sphereNormal;item.crystalNormal=shared.crystalNormal;item.uv=uv;\n      return item;\n    }\n";
 assert.equal(renderer.split(current).length,2);
 const baseline=renderer.replace(current,former);
 const build=z=>{
   let source=z.slice(z.indexOf('  function normalize(vector)'),z.indexOf('  function boot(attempt=0)'));
   source=source.replace('  function* buildOrganismGeometrySteps(software=false) {','  let descriptors=0;\n  function* buildOrganismGeometrySteps(software=false) {')
     .replace('      return {sphere:shared.sphere,crystal:shared.crystal,sphereNormal:shared.sphereNormal,crystalNormal:shared.crystalNormal,uv};','      descriptors++;return {sphere:shared.sphere,crystal:shared.crystal,sphereNormal:shared.sphereNormal,crystalNormal:shared.crystalNormal,uv};')
     .replace('const makeArmorCorner=()=>({sphere:null,crystal:null,sphereNormal:null,crystalNormal:null,uv:null});','const makeArmorCorner=()=>{descriptors++;return {sphere:null,crystal:null,sphereNormal:null,crystalNormal:null,uv:null};};');
   return new Function('mobile','constrained','constrainedMobile','auditMode','clamp',source+'return {steps:buildOrganismGeometrySteps,allocations:()=>descriptors};');
 };
 const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false],[true,false,false,false,true],[false,false,false,false,true]];
 let bytes=0,vertices=0,oldAllocations=0,newAllocations=0,yields=0;
 const before=build(baseline),after=build(renderer);
 for(const p of profiles){
   const args=[...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v))];
   const a=before(...args),b=after(...args),x=a.steps(p[4]),y=b.steps(p[4]);let u,v;
   do{u=x.next();v=y.next();assert.equal(u.done,v.done);if(!u.done)yields++;}while(!u.done);
   const aa=u.value,bb=v.value;
   for(const k of ['count','topology','tendrils','microFibers'])assert.equal(aa[k],bb[k]);
   assert.deepEqual(aa.sizes,bb.sizes);assert.equal(aa.arrays.length,7);assert.equal(bb.arrays.length,7);
   for(let i=0;i<7;i++){
     const m=new Uint32Array(aa.arrays[i].buffer),n=new Uint32Array(bb.arrays[i].buffer);
     assert.equal(m.length,n.length);
     for(let j=0;j<m.length;j++)if(m[j]!==n[j])throw Error('R2664 armour descriptor mismatch '+p+' '+i+' '+j);
     bytes+=m.byteLength;
   }
   oldAllocations+=a.allocations();newAllocations+=b.allocations();vertices+=bb.count;
 }
 assert.equal(oldAllocations,36240);assert.equal(newAllocations,30);assert.equal(yields,2200);
 console.log('R2664 exact armour corner descriptor reuse: PASS '+JSON.stringify({profiles:profiles.length,vertices,bytes,yields,oldAllocations,newAllocations,avoided:oldAllocations-newAllocations}));
}

/* R2668: real boot shader declarations and all 32 exact active profile outputs. */
{
 let baseline=renderer;
 const historical=['fullFragmentSource','softwareFragmentSource'];
 for(const name of historical){
   const marker='    // R2668: historical shader retained for source inspection, never constructed by active boot.\n    const '+name+' = () => `';
   assert.equal(baseline.split(marker).length,2);
   baseline=baseline.replace(marker,'    const '+name+' = `');
 }
 const pick=z=>{
   const start=z.indexOf('    const vertexSource = '),end=z.indexOf('    const fragmentSource = constrainedFragmentSource;',start);
   assert.ok(start>=0&&end>start);
   let source=z.slice(start,end)+'    const fragmentSource = constrainedFragmentSource;';
   for(const name of ['vertexSource','fullFragmentSource','constrainedFragmentSource','softwareFragmentSource']){
     const marker='const '+name+' = ';
     const pos=source.indexOf(marker),opening=source.indexOf('`',pos),end=source.indexOf('`;',opening);
     assert.ok(pos>=0&&opening>=0&&end>opening);
     source=source.slice(0,opening+1)+'${countBuild("'+name+'")}'+source.slice(opening+1);
   }
   return new Function('webgl2','mobile','softwareRenderer','constrained','auditMode','constrainedMobile','countBuild','unifiedMag=false',
     "const versionLine=webgl2?'#version 300 es\\n':'',vertexIn=webgl2?'in':'attribute',vertexOut=webgl2?'out':'varying',fragmentIn=webgl2?'in':'varying',outputName=webgl2?'outColor':'gl_FragColor';"+
     source+'return {vertexSource,fragmentSource,fullFragmentSource,softwareFragmentSource};');
 };
 const oldBuild=pick(baseline),newBuild=pick(renderer);
 let profiles=0,oldUnused=0,newUnused=0,avoidedChars=0;
 for(const webgl2 of [false,true])for(const mobile of [false,true])for(const software of [false,true])for(const constrained of [false,true])for(const audit of [false,true]){
   const x=[],y=[],p=[webgl2,mobile,software,constrained,audit,mobile&&constrained];
   const before=oldBuild(...p,n=>{x.push(n);return '';});
   const after=newBuild(...p,n=>{y.push(n);return '';});
   assert.equal(before.vertexSource,after.vertexSource);
   assert.equal(before.fragmentSource,after.fragmentSource);
   assert.deepEqual(x,['vertexSource','fullFragmentSource','constrainedFragmentSource','softwareFragmentSource']);
   assert.deepEqual(y,['vertexSource','constrainedFragmentSource']);
   oldUnused+=x.length-2;newUnused+=y.length-2;
   for(const name of historical){
     assert.equal(typeof after[name],'function');
     assert.equal(after[name](),before[name]);
     avoidedChars+=before[name].length;
   }
   profiles++;
 }
 assert.equal(profiles,32);assert.equal(oldUnused,64);assert.equal(newUnused,0);
 console.log('R2668 exact active shader boot: PASS '+JSON.stringify({profiles,oldUnused,newUnused,avoidedChars}));
}

/* R2669: compare the production prewarm implementation to its frozen baseline. */
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-motion-runtime-loader-r239.js','utf8');
 const former="function warmAsset(href,as){\n  const absolute=new URL(href,document.baseURI).href;\n  if(Array.from(document.querySelectorAll('link[rel=\"preload\"]')).some(link=>link.href===absolute&&link.as===as))return;\n  const preload=document.createElement('link');preload.rel='preload';preload.as=as;preload.href=href;preload.fetchPriority='high';preload.dataset.fxR461CriticalWarm='true';document.head.appendChild(preload);\n}\nfunction warmCriticalOwners(){\n  if(root.dataset.fxCurrentMagWarmR461==='ready')return;\n  root.dataset.fxCurrentMagWarmR461='ready';\n  warmAsset(LANGUAGE_TOGGLE,'script');\n  warmAsset(CURRENT_MAG,'script');\n  warmAsset(CURRENT_SOLID_GLASS,'script');\n  warmAsset(CURRENT_RENDERER,'script');\n  warmAsset(CURRENT_STYLE,'style');\n  warmAsset(CURRENT_OPTICS,'style');\n  warmAsset(CURRENT_LIFE_STYLE,'style');\n  warmAsset(CURRENT_LIFE,'script');\n  warmAsset(FINAL_HEADER,'style');\n  warmAsset(DIALOGUE_STYLE,'style');\n  warmAsset(MAG_SHAPE_SYNC,'script');\n}\n",current="// R2669: one synchronous preload inventory, keyed by absolute URL and type.\n// No retained DOM cache, no early script execution, no change to GPU admission.\nfunction warmAsset(href,as,requested){\n  const absolute=new URL(href,document.baseURI).href;\n  let types=requested.get(absolute);\n  if(types?.has(as))return;\n  const preload=document.createElement('link');preload.rel='preload';preload.as=as;preload.href=href;preload.fetchPriority='high';preload.dataset.fxR461CriticalWarm='true';document.head.appendChild(preload);\n  if(!types){types=new Set();requested.set(absolute,types);}\n  types.add(as);\n}\nfunction warmCriticalOwners(){\n  if(root.dataset.fxCurrentMagWarmR461==='ready')return;\n  root.dataset.fxCurrentMagWarmR461='ready';\n  const requested=new Map();\n  for(const link of document.querySelectorAll('link[rel=\"preload\"]')){\n    let types=requested.get(link.href);\n    if(!types){types=new Set();requested.set(link.href,types);}\n    types.add(link.as);\n  }\n  warmAsset(LANGUAGE_TOGGLE,'script',requested);\n  warmAsset(CURRENT_MAG,'script',requested);\n  warmAsset(CURRENT_SOLID_GLASS,'script',requested);\n  warmAsset(CURRENT_RENDERER,'script',requested);\n  warmAsset(CURRENT_STYLE,'style',requested);\n  warmAsset(CURRENT_OPTICS,'style',requested);\n  warmAsset(CURRENT_LIFE_STYLE,'style',requested);\n  warmAsset(CURRENT_LIFE,'script',requested);\n  warmAsset(FINAL_HEADER,'style',requested);\n  warmAsset(DIALOGUE_STYLE,'style',requested);\n  warmAsset(MAG_SHAPE_SYNC,'script',requested);\n}\n";
 assert.equal(source.split(current).length,2);
 const baseline=source.replace(current,former);
 const names=['LANGUAGE_TOGGLE','CURRENT_MAG','CURRENT_SOLID_GLASS','CURRENT_RENDERER','CURRENT_STYLE','CURRENT_OPTICS','CURRENT_LIFE_STYLE','CURRENT_LIFE','FINAL_HEADER','DIALOGUE_STYLE','MAG_SHAPE_SYNC'];
 const types=['script','script','script','script','style','style','style','script','style','style','script'];
 const values=names.map(name=>{const m=source.match(new RegExp("const "+name+"='([^']+)';"));assert.ok(m,name);return m[1];});
 const base='https://formatx.example/scifi-ui/';
 const absolute=src=>new URL(src,base).href;
 const extract=z=>{const a=z.indexOf('function warmAsset('),b=z.indexOf('function ensureDialogueSurface(',a);assert.ok(a>=0&&b>a);return new Function('document','root','URL',...names,z.slice(a,b)+'return warmCriticalOwners;');};
 const oldBuild=extract(baseline),newBuild=extract(source);
 const run=(build,existing,constants=values)=>{
   let scans=0,appended=[];
   const links=existing.map(([href,as])=>({href:absolute(href),as}));
   const root={dataset:{}};
   const document={baseURI:base,querySelectorAll(q){assert.equal(q,'link[rel="preload"]');scans++;return links.slice();},
     createElement(tag){assert.equal(tag,'link');return {dataset:{}};},
     head:{appendChild(node){node.href=absolute(node.href);links.push(node);appended.push([node.href,node.as,node.rel,node.fetchPriority,node.dataset.fxR461CriticalWarm]);}}};
   const warm=build(document,root,URL,...constants);
   warm();warm();
   assert.equal(root.dataset.fxCurrentMagWarmR461,'ready');
   return {scans,appended};
 };
 let cases=0,beforeScans=0,afterScans=0;
 for(let mask=0;mask<2**values.length;mask++){
   const existing=[];
   for(let i=0;i<values.length;i++)if(mask&(1<<i))existing.push([values[i],types[i]]);
   // Same URL of another type must never suppress the real request.
   existing.push([values[0],'style'],['/unrelated.css','style']);
   const a=run(oldBuild,existing),b=run(newBuild,existing);
   assert.deepEqual(a.appended,b.appended);
   assert.equal(a.scans,11);assert.equal(b.scans,1);
   beforeScans+=a.scans;afterScans+=b.scans;cases++;
 }
 // Explicitly exercise duplicate requested URLs of equal and different types.
 const aliases=values.slice();aliases[1]=aliases[0];aliases[4]=aliases[0];
 const a=run(oldBuild,[],aliases),b=run(newBuild,[],aliases);
 assert.deepEqual(a.appended,b.appended);assert.equal(b.appended.length,10);
 console.log('R2669 exact preload inventory: PASS '+JSON.stringify({cases,beforeScans,afterScans,avoidedScans:beforeScans-afterScans,aliasCases:1}));
}

/* R2670: execute the real two-result boot join with a deterministic scheduler.
   No transfer before both owners are ready; failure/cancellation frees once. */
{
 const start=renderer.indexOf('    root.dataset.fxCoreShaderCompileR600 = pendingProgram.parallel ?');
 const end=renderer.indexOf('    function finishBoot(program,geometry)',start);
 assert.ok(start>=0&&end>start);
 const source=renderer.slice(start,end).replace(/\n    return;\s*$/,'');
 const factory=new Function('root','pendingProgram','gl','stage','finishProgram','releaseBootVisuals','console',
   'performance','runGeometrySlices','buildOrganismGeometrySteps','softwareRenderer','recordBootPhase',
   'publishBootTiming','bootTimingStart','setTimeout','finishBoot','sculptedTrial','unifiedMag','mobile','Worker',source);
 function run(spec){
   let clock=0,serial=0,queue=[],polls=0,builds=0,commits=0,releases=0,geometryDelivered=0;
   const events=[],deleted=[],root={dataset:{}},stage={isConnected:true},mesh={arrays:[1,2,3]};
   const pending={program:'p',vertex:'v',fragment:'f',parallel:spec.parallel?{}:null};
   let lost=false;
   const gl={deleteShader:x=>deleted.push(x),deleteProgram:x=>deleted.push(x),isContextLost:()=>lost};
   const enqueue=(fn,delay=0)=>{queue.push({fn,at:clock+delay,serial:serial++});};
   if(spec.cancelAt!==undefined)enqueue(()=>{if(spec.contextLoss)lost=true;else stage.isConnected=false;},spec.cancelAt);
   factory(root,pending,gl,stage,()=>{
      polls++;events.push(['poll',clock]);
      if(spec.linkFail&&polls>=spec.polls){deleted.push('v','f','p');throw Error('link failure');}
      if(polls<spec.polls)return null;
      deleted.push('v','f');events.push(['linked',clock]);return 'p';
    },()=>{releases++;},{warn(){}},{now:()=>clock},
    (iterator,alive,ready,abort)=>{
      builds++;events.push(['build',clock]);
      enqueue(()=>{
        if(!alive()){abort();return;}
        if(spec.meshFail){abort(Error('mesh failure'));return;}
        geometryDelivered++;events.push(['mesh',clock]);
        ready(mesh,1,{completedAt:clock,handoffMs:0,maxSliceMs:1,sliceCount:1});
      },spec.meshDelay);
    },(software,sculpted,unified)=>{assert.equal(software,false);assert.equal(sculpted,Boolean(spec.sculpted));assert.equal(unified,Boolean(spec.unified));return {};},false,()=>{},()=>{},0,enqueue,(program,geometry)=>{
      assert.equal(program,'p');assert.equal(geometry,mesh);assert.equal(mesh.arrays.length,3);
      commits++;events.push(['commit',clock]);
    },Boolean(spec.sculpted),Boolean(spec.unified),false,undefined);
   let steps=0;
   while(queue.length){queue.sort((a,b)=>a.at-b.at||a.serial-b.serial);const q=queue.shift();clock=q.at;q.fn();if(++steps>900)throw Error('unbounded boot');}
   assert.ok(commits<=1);assert.ok(builds<=1);
   const linked=events.findIndex(x=>x[0]==='linked'),built=events.findIndex(x=>x[0]==='build');
   if(commits){assert.ok(linked>=0&&events.findIndex(x=>x[0]==='mesh')>=0);assert.equal(deleted.filter(x=>x==='p').length,0);assert.equal(releases,0);}
   else{assert.equal(deleted.filter(x=>x==='p').length,1);assert.equal(releases,1);}
   assert.equal(deleted.filter(x=>x==='v').length,1);assert.equal(deleted.filter(x=>x==='f').length,1);
   if(spec.expect==='success')assert.equal(commits,1);else assert.equal(commits,0);
   if(spec.parallel&&spec.polls>1&&built>=0&&linked>=0)assert.ok(built<linked);
   if(!spec.parallel&&linked>=0)assert.ok(linked<built);
   if(!commits&&geometryDelivered)assert.equal(mesh.arrays.length,0);
   return {commits,builds,polls,events,final:root.dataset.fxCoreReal3d||'joined'};
 }
 const specs=[
  {parallel:false,polls:1,meshDelay:7,expect:'success'},
  {parallel:true,polls:1,meshDelay:7,expect:'success'},
  {parallel:true,polls:4,meshDelay:7,expect:'success'},
  {parallel:true,polls:2,meshDelay:40,expect:'success'},
  {parallel:true,polls:4,meshDelay:7,linkFail:true},
  {parallel:true,polls:2,meshDelay:40,linkFail:true},
  {parallel:false,polls:1,meshDelay:7,linkFail:true},
  {parallel:true,polls:4,meshDelay:7,meshFail:true},
  {parallel:true,polls:2,meshDelay:40,meshFail:true},
  {parallel:true,polls:4,meshDelay:7,cancelAt:10},
  {parallel:true,polls:2,meshDelay:40,cancelAt:20,contextLoss:true},
  {parallel:false,polls:1,meshDelay:40,cancelAt:20},
  {parallel:true,polls:800,meshDelay:7},
  {parallel:true,polls:1,meshDelay:7,expect:'success',sculpted:true}
 ];
 const result=specs.map(run);
 assert.equal(result[2].events.find(x=>x[0]==='commit')[1],48);
 assert.equal(result[3].events.find(x=>x[0]==='commit')[1],40);
 assert.equal(result[12].polls,751);
 console.log('R2670 two-result native boot join: PASS '+JSON.stringify({cases:specs.length,success:result.filter(x=>x.commits).length,cleanAbort:result.filter(x=>!x.commits).length,parallelOverlap:true}));
}

/* R2689: compare the full seven geometry streams and cooperative yields. */
{
 const source=renderer.slice(renderer.indexOf('  function normalize(vector)'),renderer.indexOf('  function boot(attempt=0)'));
 const oldBlock="        barycentrics.push(index===0?1:0,index===1?1:0,index===2?1:0);\n        facets.push(facet);\n      }\n",newBlock="      }\n      // R2689: these two streams depend only on triangle order and material.\n      // Append complete triangles once, with identical Float32 output.\n      barycentrics.push(1,0,0,0,1,0,0,0,1);\n      facets.push(facet,facet,facet);\n";
 assert.equal(source.split(newBlock).length,2);
 const previous=source.replace(newBlock,oldBlock);
 const profiles=[[false,false,false,false,false],[true,false,false,false,false],[true,true,true,false,false],[false,true,false,false,false],[true,true,true,true,true],[false,true,false,true,true],[true,false,false,true,false],[false,false,false,true,false]];
 const build=(code,p,old)=>{
  const marker=old?oldBlock:newBlock;
  const instrumented=code.replace('  function* buildOrganismGeometrySteps(software=false) {','  let attributePushes=0;\n  function* buildOrganismGeometrySteps(software=false) {').replace(marker,marker.replace(/(barycentrics|facets)\.push\(/g,'attributePushes++;$1.push('));
  const api=new Function('mobile','constrained','constrainedMobile','auditMode','clamp',instrumented+'return {steps:buildOrganismGeometrySteps,calls:()=>attributePushes};')(...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v)));
  const it=api.steps(p[4]);let yields=0,step;do{step=it.next();if(!step.done)yields++;}while(!step.done);
  return {g:step.value,yields,calls:api.calls()};
 };
 let bytes=0,vertices=0,oldCalls=0,newCalls=0;
 for(const p of profiles){
   const a=build(previous,p,true),b=build(source,p,false);
   for(const k of ['count','topology','tendrils','microFibers'])assert.equal(a.g[k],b.g[k]);
   assert.deepEqual(a.g.sizes,b.g.sizes);assert.equal(a.yields,b.yields);
   assert.equal(a.calls,b.calls*3);
   for(let i=0;i<7;i++){
     const x=new Uint32Array(a.g.arrays[i].buffer),y=new Uint32Array(b.g.arrays[i].buffer);
     assert.equal(x.length,y.length);
     for(let j=0;j<x.length;j++)if(x[j]!==y[j])throw Error('R2689 bit mismatch '+p+' '+i+' '+j);
     bytes+=x.byteLength;
   }
   vertices+=b.g.count;oldCalls+=a.calls;newCalls+=b.calls;
 }
 console.log('R2689 triangle attribute batching: PASS '+JSON.stringify({profiles:profiles.length,vertices,bytes,oldCalls,newCalls,avoided:oldCalls-newCalls}));
}

// R2796: new cooperative boundaries preserve every sculpted wave/grain vertex.
{
 const from=renderer.indexOf('  function normalize(vector)'),to=renderer.indexOf('  function boot(attempt=0)');
 const current=renderer.slice(from,to);
 const changes=[
 [`      for(let layer=0;layer<2;layer++)for(let i=0;i<96;i++){
        for(let j=0;j<12;j++){
          const u=i/96,v=(i+1)/96,a=j/12,b=(j+1)/12,k=12.1+layer*.35;
          triangle([ray(u,a),ray(v,a),ray(v,b)],k);triangle([ray(u,a),ray(v,b),ray(u,b)],k);
        }
        // Yield only after a complete radial group: exact emission order,
        // vertices and topology remain unchanged.
        if((i&7)===7)yield;
      }`,`      for(let layer=0;layer<2;layer++)for(let i=0;i<96;i++)for(let j=0;j<12;j++){
        const u=i/96,v=(i+1)/96,a=j/12,b=(j+1)/12,k=12.1+layer*.35;
        triangle([ray(u,a),ray(v,a),ray(v,b)],k);triangle([ray(u,a),ray(v,b),ray(u,b)],k);
      }`],
 [`      for(let i=0;i<8;i++){
        for(let j=0;j<48;j++){
          const A=grain(i,j,-1,-1),B=grain(i,j,1,-1),C=grain(i,j,1,1),D=grain(i,j,-1,1);
          triangle([A,B,C],13.1);triangle([A,C,D],13.1);
        }
        yield;
      }`,`      for(let i=0;i<8;i++)for(let j=0;j<48;j++){
        const A=grain(i,j,-1,-1),B=grain(i,j,1,-1),C=grain(i,j,1,1),D=grain(i,j,-1,1);
        triangle([A,B,C],13.1);triangle([A,C,D],13.1);
      }`]
 ];
 let previous=current;
 for(const [newValue,oldValue] of changes){assert.equal(previous.split(newValue).length,2);previous=previous.replace(newValue,oldValue);}
 const make=source=>new Function('mobile','constrained','constrainedMobile','auditMode','clamp',source+'return buildOrganismGeometrySteps;');
 const builds=[make(previous),make(current)];
 const profiles=[[false,false,false,false,false,true],[true,false,false,false,false,true],[false,true,false,false,false,true],[true,true,true,false,false,true],[false,false,false,false,true,true],[true,true,true,false,true,true],[false,false,false,false,false,false],[true,false,false,false,false,false],[false,true,false,true,true,false],[true,true,true,true,true,false]];
 const drain=(build,p)=>{
   const it=build(...p.slice(0,4),(v,a,b)=>Math.max(a,Math.min(b,v)))(p[4],p[5]);
   let step,yields=0;while(!(step=it.next()).done)yields++;return {g:step.value,yields};
 };
 let bytes=0;
 for(const p of profiles){
   const a=drain(builds[0],p),b=drain(builds[1],p);
   assert.equal(b.yields-a.yields,p[5]?32:0);
   assert.deepEqual({...a.g,arrays:undefined},{...b.g,arrays:undefined});
   assert.equal(a.g.arrays.length,b.g.arrays.length);
   for(let i=0;i<a.g.arrays.length;i++){
     const x=a.g.arrays[i],y=b.g.arrays[i];
     assert.equal(x.byteLength,y.byteLength);
     assert.ok(Buffer.from(x.buffer,x.byteOffset,x.byteLength).equals(Buffer.from(y.buffer,y.byteOffset,y.byteLength)),`R2796 byte parity ${p} stream ${i}`);
     bytes+=x.byteLength;
   }
 }
 console.log('R2796 exact native wave/grain geometry and bounded units: PASS '+profiles.length+' profiles, '+bytes+' bytes');
}

// R2814: real RAF can precede a newly-started timer by one display interval.
// Extract the production expressions: first phase zero, next frame admitted,
// no pulse while idle or beyond the original deadline.
{
 const uniform=renderer.match(/const surfacePulseNow=.*?;\s*const surfacePulseElapsed=.*?;[\s\S]*?const surfacePulse=.*?;/s)?.[0];
 const active=renderer.match(/const surfacePulseActive=.*?;/)?.[0];
 assert.ok(uniform&&active);
 const exactSample=new Function('now','surfacePulseStart','SURFACE_PULSE_WINDOW_MS','actual','pulseClockOverride','performance','directSoftwareSurfaceResponse',uniform+active+'return [surfacePulse,surfacePulseActive];');
 const sample=(now,start,dur,actual=now,override=null,direct=false)=>exactSample(now,start,dur,actual,override,{now:()=>actual},direct);
 for(const dur of [1160,1880]){
   assert.deepEqual(sample(980,1000,dur),[0,true]);
   assert.deepEqual(sample(1000,1000,dur),[0,true]);
   assert.deepEqual(sample(1000+dur/2,1000,dur),[.5,true]);
   assert.deepEqual(sample(1000+dur,1000,dur),[1,true]);
   assert.deepEqual(sample(1001+dur,1000,dur),[-1,false]);
   assert.deepEqual(sample(1000,-Infinity,dur),[-1,false]);
 }
 assert.deepEqual(sample(1040,1000,1880,1150),[150/1880,true]);
 assert.deepEqual(sample(1040,1000,1880,3120),[-1,false]);
 assert.deepEqual(sample(2879,1000,1880,3120,2879),[1879/1880,false]);
 assert.deepEqual(sample(1000,1000,1880,1000,null,true),[.08,true]);
 assert.deepEqual(sample(1100,1000,1880,1100,null,true),[.08,true]);
 assert.deepEqual(sample(1300,1000,1880,1300,null,true),[300/1880,true]);
 assert.deepEqual(sample(2881,1000,1880,2881,null,true),[-1,false]);
 console.log('R2821 visible explicit software response: PASS 19 actual expressions, original endpoint and passive profile retained');
}

// R2817: a passive focus callback must not supersede a queued direct click.
{
 const a=renderer.indexOf('    function startSurfacePulse('),b=renderer.indexOf('    function beginSurfacePulse(',a);assert.ok(a>=0&&b>a);
 const check=new Function('source',`
 const performance={now:()=>200};let pendingDirectSurfacePulse={source:'r619-shape-control-direct',requestedAt:100};
 const blocked=()=>{throw Error('passive source touched renderer ownership');};
 `+renderer.slice(a,b)+`return {result:startSurfacePulse(source),pendingDirectSurfacePulse};`);
 for(const source of ['focus-physiology','ambient-physiology','autonomous'])assert.deepEqual(check(source),{result:false,pendingDirectSurfacePulse:{source:'r619-shape-control-direct',requestedAt:100}});
 console.log('R2817 DIRECT PRIORITY PASS: three passive sources leave queued user pulse intact');
}

// R2818: a parsed shared host can boot without waiting for unrelated ready-state blockers.
{
 const a=renderer.indexOf('  function sharedHostParsedR2818('),b=renderer.indexOf('  if(document.readyState',a);assert.ok(a>=0&&b>a);
 class Element{};const ready=new Element();
 const check=(active,warm,mobile,host,resources,footer)=>new Function('mobile','root','document','HTMLElement',renderer.slice(a,b)+'return sharedHostParsedR2818();')(mobile,{dataset:{fxMagBirthCoreWarmupR618:warm},getAttribute:()=>active?'active':'complete'},{querySelector:q=>q==='footer'?footer:host,getElementById:()=>resources},Element);
 assert.equal(check(true,'shared-intro-r2747',false,ready,ready,ready),true);
 for(const row of [[false,'shared-intro-r2747',false,ready,ready,ready],[true,'ordinary',false,ready,ready,ready],[true,'shared-intro-r2747',true,ready,ready,ready],[true,'shared-intro-r2747',false,null,ready,ready],[true,'shared-intro-r2747',false,ready,null,ready],[true,'shared-intro-r2747',false,ready,ready,null]])assert.equal(check(...row),false);
 console.log('R2818 PARSED SHARED HOST BOOT PASS: seven actual eligibility cases');
}

// R2819: extract the exact release guard and duplicate-scroll hold decision.
// Real movement and active archive ownership are preserved; an unrelated
// interaction source cannot cancel the software scroll owner.
{
 const release=renderer.match(/if\(softwareRenderer&&scrollSettleTimer&&visible&&scrollY===previousScrollY\s*&&root\.dataset\.fxArchiveDock!=='active'&&\/\^\(r619-shape-control-direct\|mag-button\(\?:-early\)\?-living-response\)\/\.test\(String\(source\)\)\)\{\s*clearTimeout\(scrollSettleTimer\);scrollSettleTimer=0;scrollTransitPermit=false;\s*\}/)?.[0];
 const hold=renderer.match(/const position=scrollY;\s*if\(position!==lastSoftwareScrollY\)\{lastSoftwareScrollY=position;holdSoftwareScroll\(\);\}/)?.[0];
 assert.ok(release&&hold,'actual scroll guards missing');
 const evaluate=new Function('source','softwareRenderer','visible','scrollY','previousScrollY','dock',`let scrollSettleTimer=7,scrollTransitPermit=true,cleared=0;const clearTimeout=()=>cleared++;const root={dataset:{fxArchiveDock:dock}};${release}return [scrollSettleTimer,scrollTransitPermit,cleared];`);
 assert.deepEqual(evaluate('r619-shape-control-direct',true,true,0,0,'idle'),[0,false,1]);
 assert.deepEqual(evaluate('mag-button-living-response',true,true,12,12,'idle'),[0,false,1]);
 for(const row of [['r619-shape-control-direct',true,true,1,0,'idle'],['r619-shape-control-direct',true,true,0,0,'active'],['r619-shape-control-direct',true,false,0,0,'idle'],['focus-physiology',true,true,0,0,'idle'],['r619-shape-control-direct',false,true,0,0,'idle']])assert.deepEqual(evaluate(...row),[7,true,0]);
 const decide=new Function('scrollY','lastSoftwareScrollY',`let held=0;const holdSoftwareScroll=()=>held++;${hold}return [lastSoftwareScrollY,held];`);
 assert.deepEqual(decide(0,0),[0,0]);assert.deepEqual(decide(70,0),[70,1]);assert.deepEqual(decide(0,70),[0,1]);
 console.log('R2819 bounded real scroll guard: PASS 10 actual source assertions');
}

// R2824: exact generation-bound intro lease permits only one immediate
// actual submission, through the existing exclusive GL pass boundary.
{
 const a=renderer.indexOf('      submitIntroFirstFrameR2824:lease=>{'),b=renderer.indexOf('      // Public API installation',a);
 assert.ok(a>=0&&b>a);
 const api=renderer.slice(a,b);
 const check=new Function('visible','hasHost','intro','matches','drawSucceeds',`let introFirstSubmittedLeaseR2824=null,raf=7,burstFrames=3,scrollTransitPermit=true,last=0,draws=0,cancels=0;const actual=()=>{},wrong=()=>{};const scenePasses={exclusive:[()=>{},actual]},introPresentationHost=hasHost?{}:null;const introOwnsVisibleFrame=()=>intro,blocked=()=>!visible,cancelAnimationFrame=()=>cancels++,performance={now:()=>200},renderExclusiveScene=()=>{draws++;return drawSucceeds;};const api={${api}};const one=api.submitIntroFirstFrameR2824(matches?actual:wrong),two=api.submitIntroFirstFrameR2824(matches?actual:wrong);return {one,two,draws,cancels,raf,burstFrames,scrollTransitPermit,last};`);
 assert.deepEqual(check(true,true,true,true,true),{one:true,two:false,draws:1,cancels:1,raf:0,burstFrames:0,scrollTransitPermit:false,last:200});
 assert.deepEqual(check(true,true,true,true,false),{one:false,two:false,draws:1,cancels:1,raf:0,burstFrames:0,scrollTransitPermit:false,last:0});
 for(const row of [[false,true,true,true,true],[true,false,true,true,true],[true,true,false,true,true],[true,true,true,false,true]])assert.deepEqual(check(...row),{one:false,two:false,draws:0,cancels:0,raf:7,burstFrames:3,scrollTransitPermit:true,last:0});
 console.log('R2824 bounded exact first intro lease: PASS six actual API cases');
}
