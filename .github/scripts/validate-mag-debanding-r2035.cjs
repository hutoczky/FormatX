'use strict';
// R2035 standalone debanding regression. This checks the real live renderer
// and shared depth mathematics; Chromium visual tests remain authoritative.
const fs=require('node:fs');
const assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8');
const core=read('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js');
const introThree=read('docs/scifi-ui/scripts/formatx-mag-genesis-three-r1280.js');
const archive=read('docs/scifi-ui/scripts/formatx-cinematic-archive-r1987.js');
const productionWorker=read('billing-worker/src/production-content-entry.js');
const html=read('docs/scifi-ui/index.html');
const retro=read('docs/scifi-ui/styles/formatx-core-real3d-v20.css');
const intro=read('docs/scifi-ui/styles/formatx-mag-birth-live-r533.css');
const desk=read('docs/scifi-ui/scripts/formatx-current-mag-loader-r422.js');
const mobile=read('docs/scifi-ui/scripts/formatx-core-mobile-v55.js');
const motion=read('docs/scifi-ui/scripts/formatx-motion-runtime-loader-r239.js');
const scheduler=read('docs/scifi-ui/scripts/formatx-p0-motion-scheduler-r490.js');
for(const [name,s] of [['core',core],['archive',archive],['desktop-loader',desk],['mobile-loader',mobile]])
  assert.doesNotThrow(()=>new Function(s),name+' JavaScript parsing failed');
// R2137: the permanent on-page MAG, not only the birth film, must carry
// visible raised metal arms in the single canonical WebGL geometry.
for(const token of [
  'for(let axis=0;axis<4;axis++)',
  'R2153 — continuous 3D titanium arms replace the eight detached',
  'const tipRadius=axis===1?1.096:axis===3?1.045:1.075',
  'const rootRadius=.255',
  'const opticalCentreZ=magSkinZ(0,0)-.073',
  'appendEllipsoid([0,0,opticalCentreZ],[.135,.135,.055]',
  'opticPoint(.084,angle,.036)',
  'const radius=rootRadius+(tipRadius-rootRadius)*t',
  'const steps=14',
  'const eased=t*t*(3-2*t)',
  'armorQuad(a.left,a.crown,b.crown,b.left,5.20+axis*.008)',
  'armorQuad(a.crown,a.right,b.right,b.crown,5.24+axis*.008)',
  'const metalFacet=facet>=5.0&&facet<6.0',
  'armorQuad(innerA,outerA,outerB,innerB,5.22)',
  'const normal=normalize([position[0]*1.14,position[1]*1.14,1.40])',
  "float yaw=${mobile?'.535':'.465'}+uRotation.y",
  'const opticPoint=(radius,angle,depth)=>',
  'for(let j=0;j<48;j++)',
  'for(let j=0;j<8;j++)',
  'return axisZ*Math.pow(remaining,1/exponent)',
  'float machinedArmor=step(5.0,vFacet)',
  'c=mix(c,titanium,machinedArmor*.99)',
  'float titaniumDepthBias=step(5.0,aFacet)*(1.0-step(6.0,aFacet))',
  'gl_Position=vec4(projected,-world.z*.13-titaniumDepthBias*.030,1.0)',
  "mobile?'.195':'.252'"
]){
  assert.ok(core.includes(token),'R2137 permanent MAG geometry/material regression: '+token);
}
// R2178: reject the genuine root cause of visible titanium pepper-speckles:
 // the former R2141 double-lane armour overlaid the newer R2153 one-piece
 // arm hulls at almost identical projected depth. Exactly four arm hulls.
const magHullStart=core.indexOf('/* R2153 — continuous 3D titanium arms');
const magInlayStart=core.indexOf('/* R2194 — continuous polished titanium vein inlays');
const magBezelStart=core.indexOf('/* The centre is not a painted circle.');
assert.ok(magHullStart>=0&&magInlayStart>magHullStart&&magBezelStart>magInlayStart,
  'R2194: the native four-arm hull, polished surface veins and optical bezel must be in order');
const mainArmSection=core.slice(magHullStart,magInlayStart);
const veinSection=core.slice(magInlayStart,magBezelStart);
assert.equal(mainArmSection.split('for(let axis=0;axis<4;axis++)').length-1,1,
  'R2178: permanent MAG must have exactly one structural four-arm hull');
assert.equal(veinSection.split('for(let axis=0;axis<4;axis++)').length-1,1,
  'R2194: polished veins must follow the four existing arms, without extra hulls');
assert.ok(!/armorTri\(first\.left,first\.right,first\.crown/.test(veinSection),
  'R2194: vein layer must not duplicate structural titanium hull caps');
assert.ok(!core.includes('for(const lane of [-1,1])'),
  'R2178: retired duplicate titanium lane geometry has returned');
assert.ok(core.includes('R2178: the retired eight raised titanium winglets'),
  'R2178: missing documented single-chassis ownership');
assert.ok(!core.includes('1-smooth(t)'), 'R2154: undefined smooth() must not break permanent WebGL geometry');
assert.ok(!html.includes('class="fx-mag-replay-r2150"') && !html.includes('data-fx-mag-replay-r2150'),
  'R2157: removed INTRO ÚJRA must not return to the permanent MAG hero');
for(const token of [
  'this.birthRungs=[];',
  'new T.LineSegments(geometry,material)',
  'this.birthRungs.forEach((bridge,axis)=>',
  'a.setXYZ(i*2,p.getX(j),p.getY(j),p.getZ(j))',
  'a.setXYZ(i*2+1,q.getX(j),q.getY(j),q.getZ(j))'
])assert.ok(introThree.includes(token),'R2157 DNA base-pair bridge missing: '+token);
assert.ok(core.includes('software ? 28 : constrainedMobile ? 30 : mobile ? 40'),
  'R2157 adaptive mobile/simulation four-arm mesh resolution regressed');

assert.ok(productionWorker.includes('formatx-p0-motion-scheduler-r490.js?v=20261127-r2291-frame-clock-r2299-cadence-governor-r2300-divisor-r2289-recovery-r2290-intent-r2301-pointer-r2311-resize-r2317-archive-visibility-r2319-tail-r2320-quality-resize-r2322-pulse-owner-r2324-studio-uhd-r2328-native-recovery-r2329-optical-finish-r2352-settled-frame-r2357-archive-owner-r2410-idle-visibility-r2412-hidden-render-r2425-studio-optics-r2447-refresh-clock-r2448-static-uniforms-r2449-shared-shader-basis-r2450-optic-radius-r2495-practical-titanium-r2496-recessed-optics-r2515-vertex-row-reuse-r2516-triangle-stream-r2517-scalar-face-normal-r2518-scalar-emission-r2519-hybrid-normal-r2521-cpu-buffer-release-r2522-boot-cleanup-r2523-cooperative-mesh-r2525-sliced-streams-r2526-gpu-handoff-r2528-detached-stage-r2531-cell-slices-r2532-optical-scalar-r2537-grid-trig-cache-r2539-uniform-state-r2540-optical-rings-r2542-interaction-prewarm-r2544-link-first-r2545-driver-rollback-r2546-vector-cache-r2547-telemetry-format-r2548-boot-timeline-r2549-boot-audit-fix-r2567-latitude-field-r2572-life-lifecycle-r2573-optical-bezel-r2574-ready-task-r2577-titanium-hull-r2578-armor-vertex-cache-r2579-optical-stream-r2580-rim-basis-r2582-governor-coalesce-r2583-shape-idempotence-r2587-grid-coordinate-cache-r2589-face-normal-reuse-r2590-scalar-vector-scale-r2591-body-triangle-reuse-r2592-optical-scratch-r2593-normal-scratch'),
  'Cloudflare Worker must not pin the previous P0 MAG scheduler cache');
assert.ok(productionWorker.includes('formatx-motion-runtime-loader-r239.js?v=20261127-r2291-frame-clock-r2299-cadence-governor-r2300-divisor-r2289-recovery-r2290-intent-r2301-pointer-r2311-resize-r2317-archive-visibility-r2319-tail-r2320-quality-resize-r2322-pulse-owner-r2324-studio-uhd-r2328-native-recovery-r2329-optical-finish-r2352-settled-frame-r2357-archive-owner-r2410-idle-visibility-r2412-hidden-render-r2425-studio-optics-r2447-refresh-clock-r2448-static-uniforms-r2449-shared-shader-basis-r2450-optic-radius-r2495-practical-titanium-r2496-recessed-optics-r2515-vertex-row-reuse-r2516-triangle-stream-r2517-scalar-face-normal-r2518-scalar-emission-r2519-hybrid-normal-r2521-cpu-buffer-release-r2522-boot-cleanup-r2523-cooperative-mesh-r2525-sliced-streams-r2526-gpu-handoff-r2528-detached-stage-r2531-cell-slices-r2532-optical-scalar-r2537-grid-trig-cache-r2539-uniform-state-r2540-optical-rings-r2542-interaction-prewarm-r2544-link-first-r2545-driver-rollback-r2546-vector-cache-r2547-telemetry-format-r2548-boot-timeline-r2549-boot-audit-fix-r2567-latitude-field-r2572-life-lifecycle-r2573-optical-bezel-r2574-ready-task-r2577-titanium-hull-r2578-armor-vertex-cache-r2579-optical-stream-r2580-rim-basis-r2582-governor-coalesce-r2583-shape-idempotence-r2587-grid-coordinate-cache-r2589-face-normal-reuse-r2590-scalar-vector-scale-r2591-body-triangle-reuse-r2592-optical-scratch-r2593-normal-scratch'),
  'Cloudflare Worker must not rewrite the scheduler to R1950');
assert.ok(productionWorker.includes('formatx-mag-genesis-three-r1280.js?v=20261026-r2201-coral-cell-cinema'),
  'Cloudflare Worker must serve the R2143 canonical Three.js source from the correct route');
// R2148: the user-visible native Three.js cinematic must end with a true
// machined optical instrument rather than the small pre-R2148 glowing bead.
for(const token of [
  'this.mechOpticSocket=new T.Mesh(',
  'this.mechOpticRim=new T.Mesh(',
  'this.mechOpticCapillary=new T.Mesh(',
  'this.mechOpticShutters=new T.Mesh(',
  'new T.SphereGeometry(.120,48,24)',
  'this.mechOpticShutters.material.opacity=.79*wake;',
  'this.mechOpticShutters.rotation.z=.11*(1-opticWake)'
]){
  assert.ok(introThree.includes(token),'R2148 physical optical assembly lost: '+token);
}
// R2194 MUST affect both the permanent visible R326 model and the
// cinematic assembly, without creating a second permanent canvas.
assert.ok(core.includes('R2194 — continuous polished titanium vein inlays')&&
  core.includes('float polishedRib=smoothstep(5.43,5.455,vFacet)'),
  'R2194 visible four-arm polished titanium relief missing from R326');
const realIntro=read('docs/scifi-ui/scripts/formatx-mag-genesis-three-r1280.js');
assert.ok(realIntro.includes('R2194 — the same eight continuous studio-polished titanium ribs')&&
  realIntro.includes('this.armTrim=new T.Mesh(ribGeometry,this.armTrimMaterial)')&&
  realIntro.includes('const trimSeat=smooth((t-6.02)/1.18)'),
  'R2194 film must seat the same raised chromium filaments after DNA');
assert.ok(core.includes('const fragmentSource = constrainedFragmentSource;'),
  'Desktop and mobile must share the same canonical WebGL MAG material');
assert.ok(core.includes("fxCoreOpticsR2035='debanded-single-body-broad-softboxes-subpixel-safe'"),
  'Original MAG must publish stripe-free material selection');
const body=core.split('const constrainedFragmentSource = ')[1]?.split('const softwareFragmentSource = ')[0]||'';
// R2451: validate the active shader's shared expression and all consumers,
// rather than accepting a matching literal from an unused material tier.
for(const token of [
  'vec3 metalHalfKey=normalize(keyDir+view);',
  'float metalSpec=pow(max(dot(n,metalHalfKey),0.0),22.0);',
  'float machiningAniso=1.0-abs(dot(metalHalfKey,machiningTangent));',
  'float opticNegRadiusSquared=-od*od;',
  'float cavityCore=exp(opticNegRadiusSquared*2.3)*front;',
  'float iris=exp(opticNegRadiusSquared*4.8)*front;',
  'float core=exp(opticNegRadiusSquared*18.5)*front;',
  'float hot=exp(opticNegRadiusSquared*74.0)*front;',
  'float metalRim=sq(1.0-facing);',
  'float armorFresnel=.52+.48*metalRim*metalRim*(1.0-facing);'
])assert.ok(body.includes(token),'R2451 active studio material expression missing: '+token);
assert.equal((body.match(/normalize\(keyDir\+view\)/g)||[]).length,1,
  'R2449: shared half vector must be calculated exactly once');
for(let i=0;i<=10000;i++){
  const od=i/1000,facing=i/10000,neg=-od*od,rim=(1-facing)*(1-facing);
  for(const k of [2.3,4.8,18.5,74])
    assert.equal(Math.exp(neg*k),Math.exp(-od*od*k),'R2450 optical lobe equivalence');
  assert.equal(.52+.48*rim*rim*(1-facing),
    .52+.48*((1-facing)*(1-facing))*((1-facing)*(1-facing))*(1-facing),
    'R2450 metal Fresnel equivalence');
}
console.log('R2451 active studio material invariants and 50005 optical/Fresnel samples: PASS');
assert.ok(body.includes('Broadband depth density replaces periodic'),
  'MAG optical density must be continuous, not repeated scanlines');
assert.ok(!body.includes('sin(vLocal.y*11.0+vLocal.x*1.8-vLocal.z*1.4)'),
  'Legacy procedural MAG scanlines are present');
assert.ok(body.includes('ribbonB*.052'),
  'PC and phone cannot reintroduce the thin high-intensity studio stripe');
assert.ok(body.includes('pow(abs(cos(polar*4.0)),4.0)'),
  'Thin fourfold faceting streaks must be optically widened');
assert.ok(core.includes('float microFold=sin(aUv.x*22.0+aUv.y*15.4)*.00028*cortexEnvelope'),
  'Thin vertex-fold ripples would reintroduce temporal aliasing');
assert.ok(archive.includes('opticalDepth*d,d'),
  'Archive and MAG must share correct homogeneous depth ordering');
const archiveRevision=archive.match(/const VERSION='cinematic-archive-(r\d{4})-[^']*'/)?.[1];
assert.ok(archiveRevision,'The WebGL MAG archive must publish one recognized cinematic revision');
const scriptRevision=html.match(/formatx-cinematic-archive-r1987\.js\?v=(\d{8})-(r\d{4})-[^"]+/);
assert.ok(scriptRevision&&scriptRevision[1]>='20261012'&&scriptRevision[2]===archiveRevision,
  'The HTML and native eight-module MAG archive must load the SAME revision; never accept stale caches');
assert.ok(archive.includes('fxArchiveDepthPolicyR2035'),
  'Wrong archive-depth revision active');
const depth=z=>Math.max(-.16,Math.min(.86,.33-.15*z));
const oldDepth=z=>((z-2.8)*.36)/Math.max(2.4,6.2-z);
assert.ok(oldDepth(-1.15)<0,'Fixture: old shelf was projected to front of MAG');
for(const z of [-1.45,-1.15,-.88,-.3]){
  assert.ok(depth(z)>.29,'Shelves must stay behind the canonical MAG at '+z);
}
assert.ok(depth(2.30)<.02,'Retrieved physical paper must approach foreground');
assert.ok(!retro.includes('repeating-linear-gradient(180deg'),
  'PC/mobile fallback stage still paints an explicit scanline grid');
assert.ok(intro.includes('Continuous cinematographic atmosphere'),
  'Cinematic MAG intro still overlays 4px raster stripes');
assert.ok(!intro.includes('background-size: 4px 4px'),
  'The 4px intro grid was not removed');
// R2153 must bust the R2035 browser cache while RETAINING every strict
// R2035 geometric/material anti-banding invariant verified above.
for(const loader of [desk,mobile,motion]){
  assert.ok(loader.includes('formatx-crystal-organism-r326.js?v=20261127-r2291-frame-clock-r2299-cadence-governor-r2300-divisor-r2289-recovery-r2290-intent-r2301-pointer-r2311-resize-r2317-archive-visibility-r2319-tail-r2320-quality-resize-r2322-pulse-owner-r2324-studio-uhd-r2328-native-recovery-r2329-optical-finish-r2352-settled-frame-r2357-archive-owner-r2410-idle-visibility-r2412-hidden-render-r2425-studio-optics-r2447-refresh-clock-r2448-static-uniforms-r2449-shared-shader-basis-r2450-optic-radius-r2495-practical-titanium-r2496-recessed-optics-r2515-vertex-row-reuse-r2516-triangle-stream-r2517-scalar-face-normal-r2518-scalar-emission-r2519-hybrid-normal-r2521-cpu-buffer-release-r2522-boot-cleanup-r2523-cooperative-mesh-r2525-sliced-streams-r2526-gpu-handoff-r2528-detached-stage-r2531-cell-slices-r2532-optical-scalar-r2537-grid-trig-cache-r2539-uniform-state-r2540-optical-rings-r2542-interaction-prewarm-r2544-link-first-r2545-driver-rollback-r2546-vector-cache-r2547-telemetry-format-r2548-boot-timeline-r2549-boot-audit-fix-r2567-latitude-field-r2573-optical-bezel-r2574-ready-task-r2577-titanium-hull-r2578-armor-vertex-cache-r2579-optical-stream-r2580-rim-basis-r2587-grid-coordinate-cache-r2589-face-normal-reuse-r2590-scalar-vector-scale-r2591-body-triangle-reuse-r2592-optical-scratch-r2593-normal-scratch'),
    'R2241 connected-arm MAG renderer loader is stale and may serve the old WebGL timing');
}
assert.ok(motion.includes('formatx-current-mag-loader-r422.js?v=20261127-r2291-frame-clock-r2299-cadence-governor-r2300-divisor-r2289-recovery-r2290-intent-r2301-pointer-r2311-resize-r2317-archive-visibility-r2319-tail-r2320-quality-resize-r2322-pulse-owner-r2324-studio-uhd-r2328-native-recovery-r2329-optical-finish-r2352-settled-frame-r2357-archive-owner-r2410-idle-visibility-r2412-hidden-render-r2425-studio-optics-r2447-refresh-clock-r2448-static-uniforms-r2449-shared-shader-basis-r2450-optic-radius-r2495-practical-titanium-r2496-recessed-optics-r2515-vertex-row-reuse-r2516-triangle-stream-r2517-scalar-face-normal-r2518-scalar-emission-r2519-hybrid-normal-r2521-cpu-buffer-release-r2522-boot-cleanup-r2523-cooperative-mesh-r2525-sliced-streams-r2526-gpu-handoff-r2528-detached-stage-r2531-cell-slices-r2532-optical-scalar-r2537-grid-trig-cache-r2539-uniform-state-r2540-optical-rings-r2542-interaction-prewarm-r2544-link-first-r2545-driver-rollback-r2546-vector-cache-r2547-telemetry-format-r2548-boot-timeline-r2549-boot-audit-fix-r2567-latitude-field-r2572-life-lifecycle-r2573-optical-bezel-r2574-ready-task-r2577-titanium-hull-r2578-armor-vertex-cache-r2579-optical-stream-r2580-rim-basis-r2582-governor-coalesce-r2587-grid-coordinate-cache-r2589-face-normal-reuse-r2590-scalar-vector-scale-r2591-body-triangle-reuse-r2592-optical-scratch-r2593-normal-scratch'),
  'Motion owner may boot the old cached MAG runtime');
assert.ok(scheduler.includes('formatx-motion-runtime-loader-r239.js?v=20261127-r2291-frame-clock-r2299-cadence-governor-r2300-divisor-r2289-recovery-r2290-intent-r2301-pointer-r2311-resize-r2317-archive-visibility-r2319-tail-r2320-quality-resize-r2322-pulse-owner-r2324-studio-uhd-r2328-native-recovery-r2329-optical-finish-r2352-settled-frame-r2357-archive-owner-r2410-idle-visibility-r2412-hidden-render-r2425-studio-optics-r2447-refresh-clock-r2448-static-uniforms-r2449-shared-shader-basis-r2450-optic-radius-r2495-practical-titanium-r2496-recessed-optics-r2515-vertex-row-reuse-r2516-triangle-stream-r2517-scalar-face-normal-r2518-scalar-emission-r2519-hybrid-normal-r2521-cpu-buffer-release-r2522-boot-cleanup-r2523-cooperative-mesh-r2525-sliced-streams-r2526-gpu-handoff-r2528-detached-stage-r2531-cell-slices-r2532-optical-scalar-r2537-grid-trig-cache-r2539-uniform-state-r2540-optical-rings-r2542-interaction-prewarm-r2544-link-first-r2545-driver-rollback-r2546-vector-cache-r2547-telemetry-format-r2548-boot-timeline-r2549-boot-audit-fix-r2567-latitude-field-r2572-life-lifecycle-r2573-optical-bezel-r2574-ready-task-r2577-titanium-hull-r2578-armor-vertex-cache-r2579-optical-stream-r2580-rim-basis-r2582-governor-coalesce-r2583-shape-idempotence-r2587-grid-coordinate-cache-r2589-face-normal-reuse-r2590-scalar-vector-scale-r2591-body-triangle-reuse-r2592-optical-scratch-r2593-normal-scratch'),
  'Desktop startup scheduler may cache the old renderer loader');
assert.ok(html.includes('formatx-p0-motion-scheduler-r490.js?v=20261127-r2291-frame-clock-r2299-cadence-governor-r2300-divisor-r2289-recovery-r2290-intent-r2301-pointer-r2311-resize-r2317-archive-visibility-r2319-tail-r2320-quality-resize-r2322-pulse-owner-r2324-studio-uhd-r2328-native-recovery-r2329-optical-finish-r2352-settled-frame-r2357-archive-owner-r2410-idle-visibility-r2412-hidden-render-r2425-studio-optics-r2447-refresh-clock-r2448-static-uniforms-r2449-shared-shader-basis-r2450-optic-radius-r2495-practical-titanium-r2496-recessed-optics-r2515-vertex-row-reuse-r2516-triangle-stream-r2517-scalar-face-normal-r2518-scalar-emission-r2519-hybrid-normal-r2521-cpu-buffer-release-r2522-boot-cleanup-r2523-cooperative-mesh-r2525-sliced-streams-r2526-gpu-handoff-r2528-detached-stage-r2531-cell-slices-r2532-optical-scalar-r2537-grid-trig-cache-r2539-uniform-state-r2540-optical-rings-r2542-interaction-prewarm-r2544-link-first-r2545-driver-rollback-r2546-vector-cache-r2547-telemetry-format-r2548-boot-timeline-r2549-boot-audit-fix-r2567-latitude-field-r2572-life-lifecycle-r2573-optical-bezel-r2574-ready-task-r2577-titanium-hull-r2578-armor-vertex-cache-r2579-optical-stream-r2580-rim-basis-r2582-governor-coalesce-r2583-shape-idempotence-r2587-grid-coordinate-cache-r2589-face-normal-reuse-r2590-scalar-vector-scale-r2591-body-triangle-reuse-r2592-optical-scratch-r2593-normal-scratch'),
  'Canonical HTML must load the R2153 scheduler');
for(const resource of [
 'formatx-core-real3d-v20.css?v=20261011-r2035-no-scanlines',
 'formatx-mag-birth-live-r533.css?v=20261025-r2182-dna-chapter-first']){
 assert.ok(html.includes(resource),'Public site has a stale optical resource '+resource);
}
/* R2103 additionally forbids the exact unreadable low-power source that
   was photographed on Android, while retaining R2035 anti-banding checks. */
const fallback=read('docs/scifi-ui/scripts/formatx-mag-reference-film-r649.js');
assert.ok(fallback.includes("fxMagFallbackSilhouetteR2103")&&
  fallback.includes('for(let blade=0;blade<8;blade++)')&&
  html.includes('formatx-mag-reference-film-r649.js?v=20261025-r2182-studio-depth-first-genome'),
  'Missing actual cache-busted four-point R2103 Android replacement');
// R2145: phone cover-crop cannot discard the genome. The opening must
// show a centered vertical helix and an embryo BEFORE the metal object.
const dnaBorn=fallback.indexOf('const dnaFade=1-smooth((t-2.58)/1.20)');
const embryoBorn=fallback.indexOf('const embryo=smooth((t-2.45)/.88)');
const metalBorn=fallback.indexOf('const grow=smooth((t-5.58)/1.30)');
assert.ok(dnaBorn>=0 && embryoBorn>dnaBorn && metalBorn>embryoBorn,
  'R2145 temporal contract: DNA first, living embryo second, titanium MAG last');
for(const token of [
  'x:640,y:360,l:520,a:61,r:Math.PI/2',
  'const transfer=smooth((t-5.15)/.52)',
  'drawDNA(ctx,genome,time,dnaFade*.95,genomeScale)',
  'R2145: the permanent four-point metal belongs to the FINAL act',
  'R2182 — Canvas cinematic safety path: genuine depth-sorted helix',
  'elements.sort((a,b)=>a.depth-b.depth)',
  'Desktop also opens with ONE identifiable central DNA helix',
  'R2182 — living organelle, NOT a prematurely illuminated MAG pupil',
  'const opticWake=smooth((t-7.38)/.76)'
])assert.ok(fallback.includes(token),'R2145 portrait-first fallback missing: '+token);
// The 412 x 915 Android cover crop only shows the central ~324 virtual
// horizontal units. A vertical helix centered at 640 stays fully inside it.
const visibleW=412*720/915;
assert.ok(61*2<visibleW && Math.abs(640-640)<visibleW*.5,
  'R2145 central portrait DNA is clipped at a common Android aspect ratio');
assert.ok(fallback.includes('fxMagFallbackMaterialR2104')&&
  fallback.includes('moving-softbox-smoked-chrome-sapphire-facets')&&
  fallback.includes('const studioTravel=.5+.5*Math.sin(time*.00053)'),
  'R2104 movie must use a real animated optical studio-light material');
assert.ok(intro.includes('end-r2103-mobile-compact-four-point-intro')&&
  intro.includes('opacity:1!important;')&&
  intro.includes('min-height:44px!important;'),
  'Skip button contrast and low-power fallback CSS must stay visible');
console.log('MAG_R2035_DEBANDING_SOURCE_PASS',JSON.stringify({
 pc:true,mobile:true,canonicalWebgl:true,oldRearDepth:oldDepth(-1.15),
 correctedRearDepth:depth(-1.15),retrievedSheetDepth:depth(2.30),
 noCssScanlines:true,unmodifiedMagTopology:true
}));

// R2291: real frame time remains intact during continuous rendering; BFCache clears queued input.
assert.ok(core.includes('if(now-last>100){last=now;schedulerLastFrame=0;schedulerTick=0;}'), 'Frame clock must reset only after idle');
assert.ok(!core.includes('last=performance.now();raf=requestAnimationFrame(frame);'), 'Do not reset simulation time on every queued frame');
const lifecycleR2291=core.slice(core.indexOf('function onPageHide(event)'),core.indexOf("listen(window,'pageshow'"));
assert.ok(lifecycleR2291.includes('ambientPointerFrame=0;pendingAmbientPointer=null;'), 'BFCache must clear pending pointer input');
assert.ok(lifecycleR2291.includes('delayed.delete(surfaceFrameTimer);surfaceFrameTimer=0;'), 'BFCache must clear scheduled surface frame');

 // R2586: deterministic fallback scene and Canvas command parity.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-mag-reference-film-r649.js','utf8');
 const begin=source.indexOf('  function mulberry32('),a=source.indexOf('  // R2586:',begin),b=source.indexOf('  function makeGradient(',a);
 const d=source.indexOf('  function drawDNA('),e=source.indexOf('\n  function ',d+10);
 const common='const W=1280,H=720,TAU=Math.PI*2;const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));'+source.slice(begin,a);
 const keys=["stars","debris","lobes","veins","tentacles","ecosystemBands","ecosystemCells","dna"];
 const oldSeed="  const rnd=mulberry32(0xF04A649);\n  const stars=Array.from({length:72},()=>({x:rnd()*W,y:rnd()*H,r:.45+rnd()*1.65,a:.12+rnd()*.72,d:.3+rnd()*1.5}));\n  const debris=Array.from({length:24},()=>({x:rnd()*W,y:rnd()*H,s:1+rnd()*5,a:.05+rnd()*.16,p:rnd()*TAU}));\n  const lobes=Array.from({length:22},(_,i)=>({a:i/22*TAU+(rnd()-.5)*.09,k:.72+rnd()*.34,q:.78+rnd()*.34,p:rnd()*TAU}));\n  const veins=Array.from({length:16},()=>({a:rnd()*TAU,len:.2+rnd()*.72,b:(rnd()-.5)*.8}));\n  const tentacles=Array.from({length:8},(_,i)=>({a:i/8*TAU+(rnd()-.5)*.14,len:.83+rnd()*.40,b:(rnd()-.5)*.85,w:1.6+rnd()*2.4,p:rnd()*TAU}));\n  const ecosystemBands=Array.from({length:9},(_,i)=>({\n    side:i%2?-1:1,y:.06+rnd()*.88,reach:.18+rnd()*.22,bend:.10+rnd()*.22,\n    width:34+rnd()*72,phase:rnd()*TAU,alpha:.08+rnd()*.08\n  }));\n  const ecosystemCells=Array.from({length:16},()=>({\n    x:rnd(),y:rnd(),r:12+rnd()*42,stretch:.65+rnd()*.65,\n    phase:rnd()*TAU,alpha:.10+rnd()*.16\n  }));\n  const dna=[\n    {x:192,y:92,l:610,a:57,r:-.34,p:.2,s:1.20,o:1},\n    {x:1005,y:81,l:570,a:50,r:.33,p:1.2,s:1.08,o:.92},\n    {x:384,y:270,l:720,a:61,r:.09,p:2.3,s:1.18,o:.98},\n    {x:820,y:252,l:700,a:56,r:-.10,p:3.0,s:1.10,o:.90},\n    {x:150,y:540,l:560,a:45,r:.25,p:4.2,s:.88,o:.65},\n    {x:1085,y:520,l:540,a:45,r:-.28,p:5.1,s:.90,o:.62},\n    {x:620,y:78,l:350,a:34,r:1.57,p:1.7,s:.72,o:.66},\n    {x:635,y:646,l:360,a:33,r:1.54,p:4.7,s:.70,o:.55}\n  ];\n";
 const oldDraw="  function drawDNA(ctx,d,time,alpha,zoom){\n    if(alpha<=.002)return;\n    ctx.save();\n    ctx.translate(d.x,d.y);\n    ctx.rotate(d.r);\n    ctx.scale(d.s*zoom,d.s*zoom);\n    const L=d.l,A=d.a,phase=d.p+time*.00055;\n    const yaw=-.32+.24*Math.sin(time*.00026);\n    const cy=Math.cos(yaw),sy=Math.sin(yaw);\n    const N=108;\n    const samples=[[],[]];\n    for(let lane=0;lane<2;lane++){\n      for(let k=0;k<=N;k++){\n        const u=k/N;\n        const theta=u*TAU*3.28+phase+lane*Math.PI;\n        const y=Math.cos(theta)*A,z=Math.sin(theta)*A*.98;\n        const projectedY=y*cy-z*sy;\n        const depth=y*sy+z*cy;\n        const perspective=1+depth/450;\n        samples[lane].push({\n          x:(u-.5)*L*perspective,\n          y:projectedY*perspective,\n          depth,\n          radius:perspective*(2.15+1.7*(depth/A+1)*.5)\n        });\n      }\n    }\n    const elements=[];\n    // Nuclear base-pair bridges are part of the same rotating 3D lattice.\n    // Render by camera depth so the strands truly pass in front/behind.\n    for(let k=3;k<N-2;k+=5){\n      const a=samples[0][k],b=samples[1][k];\n      elements.push({type:'bridge',a,b,depth:(a.depth+b.depth)*.5});\n    }\n    for(let lane=0;lane<2;lane++){\n      for(let k=1;k<=N;k++){\n        const a=samples[lane][k-1],b=samples[lane][k];\n        elements.push({type:'strand',lane,a,b,depth:(a.depth+b.depth)*.5,k});\n      }\n    }\n    elements.sort((a,b)=>a.depth-b.depth);\n    ctx.lineCap='round';\n    ctx.lineJoin='round';\n    for(const item of elements){\n      const front=clamp(.5+.5*item.depth/A);\n      ctx.save();\n      ctx.globalAlpha=alpha;\n      ctx.beginPath();\n      ctx.moveTo(item.a.x,item.a.y);\n      ctx.lineTo(item.b.x,item.b.y);\n      if(item.type==='bridge'){\n        ctx.strokeStyle='rgba(147,198,211,'+(.26+.39*front).toFixed(3)+')';\n        ctx.lineWidth=.90+front*1.25;\n        ctx.stroke();\n        ctx.restore();\n        continue;\n      }\n      const cool=item.lane===0;\n      // Layered edge + bright specular center, sampled directly from helix\n      // depth, creates round strands without another canvas or image.\n      ctx.strokeStyle=cool\n        ?'rgba(13,62,83,'+(.48+.32*front).toFixed(3)+')'\n        :'rgba(35,28,82,'+(.48+.32*front).toFixed(3)+')';\n      ctx.lineWidth=4.5+2.1*front;\n      ctx.stroke();\n      ctx.strokeStyle=cool\n        ?'rgba(59,184,215,'+(.45+.52*front).toFixed(3)+')'\n        :'rgba(135,97,221,'+(.40+.53*front).toFixed(3)+')';\n      ctx.lineWidth=2.30+1.60*front;\n      ctx.stroke();\n      if(front>.52){\n        ctx.strokeStyle=cool?'rgba(205,254,253,.65)':'rgba(225,205,255,.55)';\n        ctx.lineWidth=.55+.72*front;\n        ctx.shadowColor=cool?'#55dfe9':'#a894ff';\n        ctx.shadowBlur=front*7;\n        ctx.stroke();\n      }\n      ctx.restore();\n    }\n    // Few physical nucleotides: soft glass beads at the camera-front turns.\n    for(let k=5;k<N;k+=8){\n      for(let lane=0;lane<2;lane++){\n        const p=samples[lane][k];\n        const front=clamp(.5+.5*p.depth/A);\n        if(front<.39)continue;\n        const radius=1.65+front*2.15;\n        const bead=ctx.createRadialGradient(p.x-radius*.25,p.y-radius*.33,.15,p.x,p.y,radius*1.55);\n        bead.addColorStop(0,'rgba(246,255,254,.98)');\n        bead.addColorStop(.32,lane===0?'rgba(106,231,241,.91)':'rgba(195,159,254,.88)');\n        bead.addColorStop(1,'rgba(11,28,49,0)');\n        ctx.globalAlpha=alpha*(.45+.55*front);\n        ctx.fillStyle=bead;\n        ctx.beginPath();ctx.arc(p.x,p.y,radius*1.55,0,TAU);ctx.fill();\n      }\n    }\n    ctx.restore();\n  }";
 const current=new Function(common+source.slice(a,b)+source.slice(d,e)+'return {seed:ensureSceneSeed,draw:drawDNA,get:()=>['+keys.join(',')+'],lattice:()=>dnaLattice};')();
 const previous=new Function(common+oldSeed+oldDraw+'return {draw:drawDNA,get:()=>['+keys.join(',')+']};')();
 assert.ok(current.get().every(x=>x===undefined));
 assert.equal(current.lattice(),undefined);
 current.seed();
 assert.deepEqual(current.get(),previous.get());
 const first=current.get(),lattice=current.lattice();current.seed();
 assert.ok(current.get().every((v,i)=>v===first[i]));assert.equal(current.lattice(),lattice);
 assert.equal(first.reduce((n,x)=>n+x.length,0),175);
 assert.equal(lattice.length,109);
 assert.ok(source.includes('if(!(canvas instanceof HTMLCanvasElement))return null;\n    ensureSceneSeed();'));
 const trace=(draw,d,time,alpha,zoom)=>{
   const log=[];
   const ctx=new Proxy({},{
     get(o,k){
       if(k==='createRadialGradient')return (...v)=>{log.push([k,...v]);return {addColorStop:(...v)=>log.push(['stop',...v])};};
       return (...v)=>log.push([k,...v]);
     },
     set(o,k,v){log.push(['set',k,k==='fillStyle'&&typeof v==='object'?'gradient':v]);return true;}
   });
   draw(ctx,d,time,alpha,zoom);return log;
 };
 let calls=0,frames=0;
 for(const d of [...first[7],{x:640,y:360,l:520,a:61,r:Math.PI/2,p:0,s:1,o:1}])for(const time of [0,233,1337,2750,5000,10000]){
   const x=trace(previous.draw,d,time,.95,1.1),y=trace(current.draw,d,time,.95,1.1);
   assert.equal(x.length,y.length);
   for(let i=0;i<x.length;i++){
     assert.equal(x[i].length,y[i].length);
     for(let j=0;j<x[i].length;j++)if(!Object.is(x[i][j],y[i][j]))throw Error('R2586 Canvas command mismatch '+frames+' '+i+' '+j);
   }
   calls+=x.length;frames++;
 }
 console.log('R2586 lazy fallback seed and exact DNA lattice: PASS '+frames+' frames, '+calls+' identical Canvas operations, 175 deferred scene records');
}
