'use strict';
// R2148 + R2143 regression: the root-domain homepage must load the same native
// Three.js birth engine as /scifi-ui/index.html. A page-relative import
// once resolved to /scripts/three-r185.module.js and forced the 2D fallback.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const read=path=>fs.readFileSync(path,'utf8');
const engine=read('docs/scifi-ui/scripts/formatx-mag-genesis-three-r1280.js');
const birth=read('docs/scifi-ui/scripts/formatx-mag-birth-live-r533.js');
const worker=read('billing-worker/src/production-content-entry.js');
const permanent=read('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js');
const home=read('docs/scifi-ui/index.html');
const rescue=read('docs/scifi-ui/scripts/formatx-intro-bootstrap-r1629.js');
const modulePath='/scifi-ui/scripts/three-r185.module.js';
// R2176: production source validation must parse the ACTUAL Three.js film;
// the earlier gate missed a duplicate const inside its genome loop.
assert.doesNotThrow(()=>new Function(engine),
  'The production DNA-to-MAG Three.js cinematic contains invalid JavaScript');
assert.ok(engine.includes('this.borrowedContext=borrowedContext;'),
  'R2727 borrowed ownership flag missing');
assert.ok(engine.includes("if(!this.borrowedContext){\n        if(this.renderer.getPixelRatio()!==dpr)this.renderer.setPixelRatio(dpr);\n        this.renderer.setSize(width,height,false);\n      }"),
  'R2727 borrowed renderer may resize the native drawing buffer');
// R2730: execute the real borrowed frame preparation, including owner resize.
{
 const start=engine.indexOf('    prepareBorrowedFrame(){'),end=engine.indexOf('    finishLateSharedGeometryR2827(){',start);
 assert.ok(start>=0&&end>start);
 const prepare=new Function(engine.slice(start,end).replace('prepareBorrowedFrame(){','function prepareBorrowedFrame(){')+'return prepareBorrowedFrame;')();
 const calls=[],owner={width:588,height:493},guest={width:1,height:1,
   resize(){this.width=owner.width;this.height=owner.height;calls.push(['resize']);},
   renderer:{resetState(){calls.push(['reset']);},setViewport(...args){calls.push(['viewport',...args]);}}};
 prepare.call(guest);prepare.call(guest);owner.width=720;owner.height=540;prepare.call(guest);
 assert.deepEqual(calls,[['resize'],['reset'],['viewport',0,0,588,493],['resize'],['reset'],['viewport',0,0,588,493],['resize'],['reset'],['viewport',0,0,720,540]]);
 assert.ok(engine.includes('if(this.borrowedContext)this.prepareBorrowedFrame();\n      else this.updateStudioCadence(time);'));
 console.log('R2730 borrowed frame cache and owner viewport: PASS 3 submissions');
}
const revision='formatx-mag-genesis-three-r1280.js?v=20261026-r2201-coral-cell-cinema';
assert.ok(fs.statSync('docs'+modulePath).size>1000,'Real bundled Three.js module absent');
assert.ok(engine.includes("new URL('/scifi-ui/scripts/three-r185.module.js', location.origin).href"),
  '3D cinematic must resolve bundled Three.js against the canonical origin');
assert.ok(!engine.includes("new URL('./scripts/three-r185.module.js', location.href)"),
  'Page-relative Three.js import would break canonical root homepage');
// R2146 portrait composition must keep a real central 3D helix visible.
assert.ok(engine.includes('const placements=this.mobileRender?[') &&
  engine.includes('[.00,.06,.60,1.28,.95]') &&
  engine.includes('[.00,-.87,-.20,1.58,.39]'),
  'Portrait Three.js DNA must be centered within the mobile camera frustum');
// R2165: prevent the original offscreen desktop panorama from replacing
// the new first-frame, fully visible DNA double helix.
assert.ok(engine.includes('[.00,.03,.55,.32,1.48]') &&
  engine.includes('[-2.00,1.02,-.34,-.44,.43]') &&
  engine.includes('[2.00,1.02,-.34,.44,.43]'),
  'Desktop first-frame must establish a central helix and subdued arm donors');
assert.ok(engine.includes('const grow=smooth((t-5.88)/1.18)') &&
  engine.includes('const opticWake=smooth((t-7.44)/.78)') &&
  engine.includes('this.birthRungs.forEach((bridge,axis)=>'),
  'Narrative continuity must be DNA -> paired arm transfer -> assembled MAG -> eye ignition');
// R2164: enforce the story as real staged geometry, not metadata/CSS copy.
const desktopPlacement=engine.split('const placements=this.mobileRender?[')[1]?.split(']:[')[1]
  ?.match(/\[\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\]/);
assert.ok(desktopPlacement,'Desktop DNA placements are missing');
const [heroX,heroY,heroZ,heroRotation,heroScale]=desktopPlacement.slice(1).map(Number);
assert.ok(Math.abs(heroX)<.10 && Math.abs(heroY)<.10 && heroZ>.45 &&
  Math.abs(heroRotation-.32)<.15 && heroScale>1.30,
  'Desktop establishing shot must show a near-full-frame diagonal 3D double helix');
assert.ok(engine.includes('h.userData.primary=Math.abs(x)<.03&&Math.abs(y)<.09&&z>.50'),
  'Desktop cinematic has no authoritative founding DNA');
// R2176: the GPU nucleotides must follow precisely the same authored
// 3.82-turn, 4.08-unit founding DNA, instead of an overlapping 7.75-turn
// particle ribbon. Colour both antiparallel strands consistently.
for(const token of [
  "const founding=this.dnas.find(h=>h.userData.primary)",
  "const u=Math.floor(i/2)/(count/2-1)",
  "const phase=u*Math.PI*2*3.82",
  "const localX=(u-.5)*3.54",
  "const localY=sign*Math.sin(phase)*helixRadius",
  "const localZ=sign*Math.cos(phase)*helixRadius",
  "const rolledX=localX*cosZ-localY*sinZ",
  "origin.z+scale*(-rolledX*sinY+localZ*cosY)",
  "seed[i]=strand===0?r()*.42:.58+r()*.42",
  "smoothstep(.46,.54,vSeed)"
]){
  assert.ok(engine.includes(token),'R2176 founding double-helix particle mismatch: '+token);
}
// R2185: what the camera actually photographs must remain broad enough
// to read as a biological double helix, not two slim glowing wires.
for(const token of [
  'index===0?.410:.272',
  'index===0?3.54:4.08',
  'const backbone=radius>.35?.043:.031;',
  'const aureole=radius>.35?.087:.065;',
  'const helixRadius=.410+(r()-.5)*.013;',
  'const membrane=Math.floor(i/2)%4!==0;',
  'const radius=membrane?.77+(r()-.5)*.13:.14+Math.cbrt(r())*.56;',
  'this.embryoMaterial.opacity=.86*visible;',
  'this.embryoNucleusMaterial.opacity=.68*visible;',
  'this.embryoCapillaryMaterial.opacity=.25*visible;',
  'let pairCellX=0,pairCellY=0,pairCellZ=1.10;',
  'if(strand===0){',
  'pairCellX=radius*.82*Math.sin(b)*Math.cos(a);',
  'pairCellY=radius*.94*Math.cos(b);',
  'pairCellZ=1.10+radius*.65*Math.sin(b)*Math.sin(a);',
  'pairCellX+sign*chromatide*Math.cos(phase)'
]){
  assert.ok(engine.includes(token),'R2185 visible DNA/embryo film contract: '+token);
}
const firstFrameStyle=home.match(/<style\b[^>]*data-fx-dna-first-frame-r2181="true"[^>]*>([\s\S]*?)<\/style>/);
assert.ok(firstFrameStyle&&firstFrameStyle[1]===read('docs/scifi-ui/styles/formatx-dna-first-frame-r2181.css'),
  'First-byte SVG DNA must inline the complete wider cinematic CSS without a network dependency');
assert.ok(!engine.includes('u*Math.PI*15.5+strand*Math.PI'),
  'Do not overlay an unrelated twice-coiled DNA particle geometry');

assert.ok(engine.includes('const donorEnvelope=smooth((t-4.38)/.48)*(1-smooth((t-5.95)/.85))') &&
  engine.includes('h.userData.primary?fade:donorEnvelope*.27'),
  'Secondary DNA must stay dark through the biological chapter and feed later assembly');
// R2172: verified stage-specific optics, NOT an unrelated flash or model swap.
assert.ok(engine.includes('const birthDolly=smooth((t-5.68)/.80)*(1-smooth((t-8.52)/1.12))') &&
  engine.includes('z-=birthDolly*(this.mobileRender?.27:.47)') &&
  engine.includes('this.studioKey.position.set(') &&
  engine.includes('-3.8-dnaStudio*.42+assemblyStudio*1.30') &&
  engine.includes('4.4-dnaStudio*.32-assemblyStudio*1.15') &&
  engine.includes('const embryoStudio=smooth((t-3.48)/.62)') &&
  engine.includes('const dnaStudio=smooth((t-.12)/.38)'),
  'R2172 needs one tracked cinematic camera and physically moving key/fill lights');
const smoothNumber=v=>{v=Math.min(1,Math.max(0,v));return v*v*(3-2*v)};
const donorOpacity=t=>smoothNumber((t-4.38)/.48)*(1-smoothNumber((t-5.95)/.85));
for(const t of [0,1.6,2.6,4.2])assert.equal(donorOpacity(t),0,
  'Donor helices must be absent before the transition out of the embryo');
assert(donorOpacity(5.1)>.99,'Donor helices must feed the four arms before titanium seating');
assert.ok(engine.includes('const appear=smooth((t-3.52)/.76)') &&
  engine.includes('const grow=smooth((t-5.88)/1.18)') &&
  engine.includes('const opticWake=smooth((t-7.44)/.78)'),
  'DNA / living embryo / assembled titanium MAG / optical ignition story order regressed');
assert.ok(engine.includes('root.dataset.fxMagBirthCenteredDnaR2164'),
  'Canonical Three.js framebuffer proof must confirm the central DNA subject');
// R2173: a formerly invisible cinematic contract failure allowed the
// permanent R326 hero to leak through at t=5.0s BEFORE the titanium body
// existed. Keep the native stage fully hidden throughout DNA and embryo,
// and fade it in only once the film's mechanical pieces have seated.
assert.ok(birth.includes('const nativeReveal=smoothstep((r-.915)/.08)') &&
  birth.includes('if (r < .915) {') &&
  birth.includes("hidden-until-titanium-seated") &&
  birth.includes("if(stage instanceof HTMLElement)setStageOpacity(0);"),
  'R2173: permanent MAG must remain invisible until assembly and optic ignition');
assert.ok(permanent.includes("stage.dataset.fxBirthDeferredR2173='true'") &&
  permanent.includes("stage.style.setProperty('opacity','0','important')"),
  'R2173: asynchronously mounted permanent R326 must not flash through the birth film');
for(const [seconds,expected] of [[1.6,0],[4.2,0],[6.8,0],[7.6,0],[8.3,0],[9.5,null],[10,1]]){
  const crossfade=smoothNumber((seconds/10-.915)/.08);
  if(expected!==null)assert.equal(crossfade,expected,
    'R2173 early native MAG visibility regressed at '+seconds+'s');
  else assert(crossfade>0&&crossfade<1,'R2175 landing transition should crossfade the finished MAG');
}
// R2175: verify the actual landing choreography, not just the phase labels.
assert.ok(engine.includes('const endMove=smooth((t-8.45)/1.35)') &&
  engine.includes('const landingScale=1-.26*smooth((t-8.55)/1.30)') &&
  birth.includes('const nativeReveal=smoothstep((r-.915)/.08)') &&
  birth.includes('const nativeCadence=r>=.90?40:'),
  'R2175 must move and scale the cinematic MAG into its actual hero before native crossfade');
assert.ok(engine.includes('const capillaries=this.mobileRender?5:9') &&
  engine.includes('this.embryoCapillaryMaterial.opacity=.25*visible') &&
  engine.includes('const fade=1-smooth((t-3.10)/1.38)'),
  'R2175 biologic embryo must remain readable without the old DNA/capillary clutter');
const land=t=>smoothNumber((t-8.45)/1.35);
for(const [time,value] of [[4.2,0],[7.6,0],[8.45,0],[9.8,1]]){
  assert.equal(land(time),value,'R2175 cinematic MAG landing timing drift at '+time+' seconds');
}
const critical=read('docs/scifi-ui/styles/formatx-mag-birth-critical-r1572.css');
// R2174: a newly mounted native WebGL stage must never animate opacity
// down from 1 over the initial DNA and embryo frames.
assert.ok(birth.includes("stage.dataset.fxBirthConcealedR2174='true'") &&
  birth.includes("stage.style.setProperty('transition','none','important')") &&
  birth.includes("stage.style.setProperty('transition','none','important')") &&
  critical.includes(':not([data-fx-mag-birth-native-reveal-r2173="post-assembly-crossfade"])') &&
  critical.includes('transition:none!important;'),
  'R2174 DNA-first cinematic must instantly conceal native MAG until assembly seats');

const revisedFilm='formatx-mag-birth-live-r533.js?v=20261026-r2201-genesis-replay-cell';
assert.ok(home.includes(revisedFilm) && rescue.includes(revisedFilm),
  'R2173 canonical first-paint and recovery bootstrap must load the same nonstale film');
assert.ok(worker.includes("'sha256-89Q+2UqrJK39vRAvJtBVjITm0d+HYPXX4ISFytBx0ps='"),
  'Cloudflare CSP lacks the exact changed R2173 parser-bootstrap hash');
assert.ok(birth.includes(revision),'Intro bootstrap is still caching old Three.js engine');
assert.ok(worker.includes(revision),'Cloudflare asset rewrite would downgrade the canonical 3D intro');
for(const home of [
  'https://formatxsuite.com/',
  'https://formatxsuite.com/scifi-ui/index.html',
  'https://www.formatxsuite.com/'
]){
  const u=new URL(modulePath,new URL(home).origin);
  assert.equal(u.pathname,modulePath,home+' must resolve the exact bundled 3D engine');
}
console.log('FORMATX_R2143_ROOT_THREE_MODULE_ROUTE_PASS');

 // R2699: assert the 3.5s one-shot desktop warmup without changing film duration.
 {
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-mag-birth-live-r533.js','utf8');
 const mount=source.indexOf("    ROOT.setAttribute('data-fx-mag-birth-live','active');"),start=source.indexOf('    if(!HAS_VISUAL_FRAME){',mount),end=source.indexOf('    document.body.prepend(overlay);',start);
 assert.ok(mount>=0&&start>mount);
 const latchStart=source.indexOf('  function requestCoreWarmup('),latchEnd=source.indexOf('  function syncNativeCore(',latchStart);
 assert.ok(start>=0&&end>start&&latchStart>=0&&latchEnd>latchStart);
 const progress=source.match(/const CORE_WARMUP_PROGRESS = [^;]+;/)[0];
 const fixture=new Function('MOBILE','REDUCED','HAS_VISUAL_FRAME','scenario','SOFTWARE_SAFE','SHARED_INTRO_R2747',`
   const DURATION=10000;`+progress+`
   let finished=false,warmupDispatched=false,phaseCalls=0,events=[],timers=new Map(),seq=0;
   let startedAt=0,sharedMountAtR2799=0;const performance={now:()=>123};
   const ROOT={dataset:{}},phaseTimers=new Set();
   const document={dispatchEvent:e=>events.push(e.detail.source)};
   const CustomEvent=class{constructor(n,o){this.detail=o.detail;}};
   const setTimeout=(fn,delay)=>{timers.set(++seq,{fn,delay});return seq;};
   const armPhaseTimeline=()=>phaseCalls++;
 `+source.slice(latchStart,latchEnd)+source.slice(start,end)+`
   const delays=[...timers.values()].map(t=>t.delay);
   if(scenario==='raf-first')requestCoreWarmup('timeline-'+Math.round(CORE_WARMUP_PROGRESS*100));
   if(scenario==='finished')finished=true;
   for(const t of timers.values())t.fn();
   if(scenario==='timer-first')requestCoreWarmup('timeline-'+Math.round(CORE_WARMUP_PROGRESS*100));
   return {delays,phaseCalls,events,remaining:phaseTimers.size,progress:CORE_WARMUP_PROGRESS,startedAt,sharedMountAtR2799};
 `);
 for(const software of [false,true])for(const shared of [false,true])for(const [mobile,reduced,proof] of [[false,false,false],[true,false,false],[false,true,false],[false,false,true]]){
   for(const scenario of ['normal','raf-first','finished','timer-first']){
     const x=fixture(mobile,reduced,proof,scenario,software,shared),enabled=!mobile&&!reduced&&!proof;
     assert.equal(x.startedAt,software&&!shared&&enabled?123:0);
     assert.equal(x.sharedMountAtR2799,shared?123:0);
     assert.deepEqual(x.delays,enabled?[3500]:[]);
     assert.equal(x.phaseCalls,proof||shared?0:1);
     assert.equal(x.progress,mobile?.72:.35);
     assert.equal(x.remaining,0);
     assert.deepEqual(x.events,scenario==='raf-first'?['timeline-'+Math.round(x.progress*100)]:enabled&&scenario!=='finished'?['desktop-timer-r2662']:scenario==='timer-first'?['timeline-'+Math.round(x.progress*100)]:[]);
   }
 }
 assert.ok(source.includes('const DURATION = 10000;'));
 console.log('R2662/R2918 desktop warmup and clock: PASS 64 scenarios, single dispatch, unchanged mobile/proof/shared/film duration');
 }

// R2918: actual phase application rejects only stale legacy software
// callbacks, leaving the mobile, shared, hardware and fixed-frame paths intact.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-mag-birth-live-r533.js','utf8');
 const start=source.indexOf('  function applyPhase('),end=source.indexOf('  function armPhaseTimeline()',start);
 assert.ok(start>=0&&end>start);
 const run=new Function('SOFTWARE_SAFE','MOBILE','SHARED_INTRO_R2747','HAS_VISUAL_FRAME',`
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),overlay={dataset:{phase:'3'}},ROOT={dataset:{}};
 let visiblePhase=3,phaseChangedAt=0;
 const performance={now:()=>123},HTMLElement=class{},dnaStage=null,stage=null;
 const percent={},progress={},status={},copy={statuses:Array.from({length:8},()=>['',''])};
 const locateStage=()=>{},coreApi=null,requestCoreWarmup=()=>{},setStageOpacity=()=>{};
 `+source.slice(start,end)+`
 const accepted=applyPhase(1,'stale');const after=visiblePhase;const final=applyPhase(4,'final');
 return {accepted,after,final,phase:visiblePhase};`);
 for(const software of [false,true])for(const mobile of [false,true])for(const shared of [false,true])for(const proof of [false,true]){
   const state=run(software,mobile,shared,proof),legacy=software&&!mobile&&!shared&&!proof;
   assert.equal(state.accepted,!legacy);assert.equal(state.after,legacy?3:1);
   assert.equal(state.final,true);assert.equal(state.phase,4);
 }
 console.log('R2918 actual phase callbacks: PASS 16 profile combinations, only legacy software prevents rewind');
}

/* R2673: exact parser/rescue route, and byte-identical edge delivery for
   canonical intro and on-demand engine assets. */
{
 const inline=home.match(/e\.src='([^']*formatx-mag-birth-live-r533\.js\?v=[^']+)'/)[1];
 const deferred=rescue.match(/const RUNTIME_SRC='([^']+)'/)[1];
 assert.equal(deferred,inline);
 const block=rescue.slice(rescue.indexOf('// R2673: the parser'),rescue.lastIndexOf('})();'));
 const run=new Function('document','performance','b',block);
 let cases=0;
 for(const state of ['loading','interactive','complete'])for(const parser of [false,true])for(const fired of [false,true]){
   let immediate=0,listener=null;
   run({readyState:state,querySelector:()=>parser?{}:null,
     addEventListener:(name,fn,opts)=>{assert.equal(name,'DOMContentLoaded');assert.equal(opts.once,true);listener=fn;}},
     {getEntriesByType:()=>[{domContentLoadedEventStart:fired?1:0}]},()=>immediate++);
   const pending=state==='loading'||(state==='interactive'&&parser&&!fired);
   assert.equal(Boolean(listener),pending);assert.equal(immediate,pending?0:1);
   if(listener)listener();assert.equal(immediate,1);cases++;
 }
 const from=worker.indexOf('const R502_ASSET_REWRITES = new Map(['),to=worker.indexOf('function isSafeMethod(',from);
 assert.ok(from>=0&&to>from);
 const rewrites=new Function(worker.slice(from,to)+'return R502_ASSET_REWRITES;')();
 const living=read('docs/scifi-ui/scripts/living-architecture.js');
 for(const [path,source] of [['/scifi-ui/scripts/formatx-mag-birth-live-r533.js',birth],['/scifi-ui/scripts/living-architecture.js',living]]){
   let delivered=source;
   for(const [pattern,replacement] of rewrites.get(path).rewrites)delivered=delivered.replace(pattern,replacement);
   assert.equal(delivered,source,'Edge delivery altered current canonical asset '+path);
 }
 console.log('R2673 parser ownership and canonical asset parity: PASS '+cases+' startup cases, 2 byte-identical assets');
}

/* R2676: native intro handoff accepts only the current, connected generation. */
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-mag-birth-live-r533.js','utf8');
 const start=source.indexOf('  function resolveNativeCore('),end=source.indexOf('  function locateStage()',start);
 assert.ok(start>=0&&end>start);
 const resolve=new Function(source.slice(start,end)+'return resolveNativeCore;')();
 const stage={isConnected:true},other={isConnected:true};
 const make=(st=stage)=>({stage:st,canvas:{isConnected:true},renderState:{contextLost:false,disposed:false}});
 let cases=0;
 function check(win,st,expected){assert.strictEqual(resolve(win,st),expected);cases++;}
 const old=make(),fresh=make(),wrong=make(other);
 check({FormatXLivingCore:old},stage,old);
 check({FormatXCoreMobileV69:old},stage,old);
 check({},stage,null);
 check({FormatXLivingCore:wrong,FormatXCoreMobileV69:old},stage,null);
 old.renderState.contextLost=true;
 check({FormatXLivingCore:old},stage,null);
 check({FormatXLivingCore:fresh,FormatXCoreMobileV69:old},stage,fresh);
 old.renderState.contextLost=false;old.renderState.disposed=true;
 check({FormatXLivingCore:old},stage,null);
 fresh.canvas.isConnected=false;
 check({FormatXLivingCore:fresh},stage,null);
 fresh.canvas.isConnected=true;stage.isConnected=false;
 check({FormatXLivingCore:fresh},stage,null);
 stage.isConnected=true;
 check({FormatXLivingCore:fresh},stage,fresh);
 check({FormatXLivingCore:{stage,canvas:{isConnected:true}}},stage,null);
 check({FormatXLivingCore:fresh},null,null);
 assert.ok(source.includes("const nativeReady=ROOT.dataset.fxCrystalOrganismR326==='ready' && Boolean(coreApi);"));
 assert.ok(source.includes("locateStage();\n      coreApi?.setMorph?.(0,'r611-final-living-handoff');"));
 assert.ok(!/\|\|\s*coreApi\s*;/.test(source));
 console.log('R2676 native intro generation: PASS '+cases+' cases');
}

/* R2681: retain the original proof gates while bounding RAF starvation. */
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-mag-birth-live-r533.js','utf8');
 const start=source.indexOf('  function scheduleProofTurn('),end=source.indexOf('  function start()',start);
 assert.ok(start>=0&&end>start);
 const schedule=new Function(source.slice(start,end)+'return scheduleProofTurn;')();
 let cases=0;
 for(const mode of ['normal','no-first-frame','no-second-frame','late-first-frame','late-second-frame']){
   const frames=new Map(),timers=new Map();let id=0,calls=0;
   const add=(map,cb)=>{map.set(++id,cb);return id;};
   schedule(()=>calls++,cb=>add(frames,cb),key=>frames.delete(key),(cb,ms)=>{assert.equal(ms,250);return add(timers,cb);},key=>timers.delete(key));
   const first=[...frames.values()][0],timeout=[...timers.values()][0];
   if(mode==='normal'||mode==='no-second-frame'||mode==='late-second-frame')first();
   const second=[...frames.values()].at(-1);
   if(mode==='normal')second();else timeout();
   if(mode==='late-first-frame')first();
   if(mode==='late-second-frame')second();
   timeout();
   assert.equal(calls,1);assert.equal(timers.size,0);
   // Mock delivers RAF callbacks manually, rather than automatically consuming them.
   cases++;
 }
 assert.equal((source.match(/proofTurn\(settleProof\)/g)||[]).length,2);
 assert.ok(source.includes('proofTurn(renderFixedFrame)'));
 assert.ok(source.includes('if(peak<8 && proofAttempts<8)'));
 assert.ok(source.includes("ROOT.dataset.fxMagBirthVisualFrameR659='ready'"));
 console.log('R2681 proof scheduler: PASS '+cases+' deterministic scheduling scenarios');
}

/* R2682: shared resource ownership, texture coverage and temporary context release. */
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-mag-genesis-three-r1280.js','utf8');
 const start=source.indexOf('  function disposeGenesisResources('),end=source.indexOf('  class FormatXGenesisThree',start);
 assert.ok(start>=0&&end>start);
 const dispose=new Function(source.slice(start,end)+'return disposeGenesisResources;')();
 let checks=0;
 const eq=(a,b)=>{assert.equal(a,b);checks++;};
 const resource=(texture=false)=>({isTexture:texture,count:0,dispose(){this.count++;}});
 const geo=resource(),material=resource(),texture=resource(true),uniform=resource(true),extra=resource(true),background=resource(true),attachment=resource(true),target=resource();
 target.texture=attachment;material.map=texture;material.normalMap=texture;material.envMap=attachment;
 material.uniforms={uTex:{value:uniform},uOther:{value:[uniform,texture]}};
 const nodes=[{geometry:geo,material},{geometry:geo,material:[material,material]}];
 const scene={background,environment:attachment,traverse:cb=>nodes.forEach(cb)};
 dispose(scene,[texture,extra,extra,attachment],target);
 for(const item of [geo,material,texture,uniform,extra,background,target])eq(item.count,1);
 eq(attachment.count,0);
 const a=source.indexOf('  function isSoftwareWebGL('),b=source.indexOf('  let loader=',a);
 const probe=new Function('document',source.slice(a,b)+'return isSoftwareWebGL;');
 for(const [name,expected] of [['AMD Radeon',false],['SwiftShader',true]]){
   let lost=0;
   const gl={RENDERER:1,getParameter:()=>name,getExtension:key=>key==='WEBGL_lose_context'?{loseContext:()=>lost++}:null};
   eq(probe({createElement:()=>({getContext:()=>gl})})(),expected);eq(lost,1);
 }
 eq(probe({createElement:()=>({getContext:()=>null})})(),true);
 let lost=0;
 const broken={getParameter(){throw Error('probe');},getExtension:key=>key==='WEBGL_lose_context'?{loseContext:()=>lost++}:null};
 eq(probe({createElement:()=>({getContext:()=>broken})})(),true);eq(lost,1);
 assert.ok(source.includes('if(!canvas.isConnected)return null;'));
 console.log('R2682 genesis resource ownership: PASS '+checks+' assertions');
}

/* R2685: execute actual intro terminal paths with deterministic timers. */
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-mag-birth-live-r533.js','utf8');
 const start=source.indexOf('  function safeTeardownOverlay('),end=source.indexOf('  function queueRender(',start);
 const wa=source.indexOf('    absoluteWatchdogTimer=window.setTimeout(',source.indexOf('  function start()')),wb=source.indexOf('    // R652: the film itself',wa);
 assert.ok(start>=0&&end>start&&wa>=0&&wb>wa);
 const simulate=new Function('mode',"\nlet finished=false,overlayReleased=false,absoluteWatchdogTimer=0,forcedOverlayTimer=0,exitTimer=0,hardFinishTimer=0,frameTimer=0,orientationTimer=0,raf=1,interactionMoveRaf=2,pendingInteraction={},pendingRendererInteraction={};\nlet referenceOwnerTimer=0,referenceOwnerPending=false,threeWaitTimer=0,events=0,disposed=0,aborts=0,audioClosed=0,released=0,removed=0,id=10;\nconst tasks=new Map(),phaseTimers=new Set();\nconst setTimeout=(cb,ms)=>{tasks.set(++id,{cb,ms});return id;};\nconst clearTimeout=key=>tasks.delete(key);\nconst window={setTimeout};const cancelAnimationFrame=()=>{};\nconst interactionController={abort(){aborts++;}};\nlet audioContext={close(){audioClosed++;}};\nconst shared=mode.startsWith('shared-');if(shared)mode=mode.slice(7);\nlet sharedReleases=0,revealed=false;const order=[];\nlet sharedIntroR2747=shared?{release(){sharedReleases++;disposed++;order.push('release');}}:null;\nlet filmRenderer=shared?null:{destroy(){disposed++;}};\nconst overlay={isConnected:mode!=='external-removal',dataset:{},remove(){removed++;this.isConnected=false;},classList:{add(){}}};\nconst ROOT={dataset:{},removeAttribute(){}},percent={},progress={},status={},copy={statuses:[['','done']]};\nconst document={dispatchEvent(){events++;}};\nconst CustomEvent=class{constructor(type,options){this.type=type;this.detail=options.detail;}};\nconst requestCoreWarmup=()=>{},locateStage=()=>{},coreApi={requestRender(){order.push(revealed?'wake-visible':'wake-hidden');}},setStageOpacity=()=>{revealed=true;order.push('show');};\nconst releaseStageStyle=()=>{released++;};\nconst REDUCED=false,EXIT_MS=180,VALIDATED_SKIP_MODE=false,MOBILE=false,FORCE=false,AUTOMATION=false,DURATION=10000,SHARED_INTRO_R2747=shared,SHARED_STARTUP_LIMIT_R2799=8000;\n"+source.slice(start,end)+source.slice(wa,wb)+"\nconst watchdog=tasks.get(absoluteWatchdogTimer).cb;\nif(mode==='normal'){finish('normal');tasks.get(exitTimer).cb();}\nelse if(mode==='forced'){finish('normal');tasks.get(forcedOverlayTimer).cb();}\nelse if(mode==='normal-then-watchdog'){finish('normal');watchdog();}\nelse watchdog();\nwatchdog();finish('late');safeTeardownOverlay('late');\nreturn {finished,overlayReleased,events,disposed,aborts,audioClosed,released,removed,remaining:tasks.size,renderer:filmRenderer,sharedReleases,sharedRenderer:sharedIntroR2747,order};\n");
 let checks=0;
 for(const mode of ['normal','forced','normal-then-watchdog','watchdog-first','external-removal']){
  const state=simulate(mode);
  for(const key of ['events','disposed','aborts','audioClosed','released','removed']){assert.equal(state[key],1,mode+' '+key);checks++;}
  assert.equal(state.finished,true);assert.equal(state.overlayReleased,true);assert.equal(state.remaining,0);assert.equal(state.renderer,null);checks+=4;
 }
 console.log('R2685 intro terminal ownership: PASS '+checks+' assertions in 5 scenarios');
 let sharedChecks=0;
 for(const mode of ['normal','forced','normal-then-watchdog','watchdog-first','external-removal']){
  const state=simulate('shared-'+mode);
  for(const key of ['events','disposed','aborts','audioClosed','released','removed','sharedReleases']){assert.equal(state[key],1,mode+' '+key);sharedChecks++;}
  assert.equal(state.finished,true);assert.equal(state.overlayReleased,true);assert.equal(state.remaining,0);assert.equal(state.renderer,null);assert.equal(state.sharedRenderer,null);sharedChecks+=5;
  assert.deepEqual(state.order,['wake-hidden','release','show','wake-visible'],mode+' shared handoff order');sharedChecks++;
 }
 console.log('R2751 shared intro terminal ownership: PASS '+sharedChecks+' assertions in 5 scenarios');
}

/* R2690: actual demand loader and fallback ownership, not a mock algorithm. */
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-mag-birth-live-r533.js','utf8');
 const html=fs.readFileSync('docs/scifi-ui/index.html','utf8');
 const a=source.indexOf('  function requestReferenceOwner('),b=source.indexOf('  function ensureThreeOwner()',a);
 assert.ok(a>=0&&b>a);
 const simulate=new Function('mode',"let finished=false,filmRendererFallbackStarted=false,referenceOwnerPending=false,referenceOwnerRequested=false,referenceOwnerTimer=0,filmRenderer=null,filmRendererPromise=null,softwareFallbackActive=false,ctx=null;\nlet requests=0,attached=0,particles=0,cancels=0,callback=null;\nconst window={},ROOT={dataset:{}},overlay={dataset:{}};\nconst HTMLCanvasElement=class{},canvas=new HTMLCanvasElement();\ncanvas.style={};canvas.getContext=()=>({setTransform(){}});\nconst MOBILE=false,innerWidth=800,innerHeight=600,devicePixelRatio=1,targetX=0,targetY=0;\nconst seedParticles=()=>particles++;\nconst handlers={};\nconst document={createElement:()=>({dataset:{},addEventListener:(k,fn)=>handlers[k]=fn}),head:{appendChild(){requests++;}}};\nconst setTimeout=(fn,ms)=>{callback=fn;return 1;},clearTimeout=()=>cancels++;\nconst REFERENCE_OWNER_SRC='test-reference';\nconst install=()=>{window.FormatXMagReferenceFilmR649={attach(){attached++;return {};}};};\n"+source.slice(a,b)+"if(mode==='preloaded')install();\nif(mode==='in-flight-three')filmRendererPromise={};\nstartR649Fallback();startR649Fallback();\nif(mode==='load'){install();handlers.load();callback();handlers.error();}\nif(mode==='error'){handlers.error();callback();}\nif(mode==='timeout'){callback();install();handlers.load();}\nif(mode==='finish'){finished=true;referenceOwnerPending=false;handlers.load();callback();}\nreturn [requests,attached,particles,filmRendererFallbackStarted,referenceOwnerPending];");
 const cases=[
 ['preloaded',[0,1,0,true,false]],
 ['load',[1,1,0,true,false]],
 ['error',[1,0,1,true,false]],
 ['timeout',[1,0,1,true,false]],
 ['finish',[1,0,0,false,false]],
 ['in-flight-three',[0,0,0,false,false]]
 ];
 for(const [mode,expected] of cases)assert.deepEqual(simulate(mode),expected,mode);
 assert.ok(!html.includes('formatx-mag-reference-film-r649.js?v='));
 assert.ok(source.includes('if(filmRendererFallbackStarted||referenceOwnerPending||filmRendererPromise)return;'));
 assert.ok(source.includes('if(referenceOwnerPending)return false;'));
 // R2715: execute actual frame drawing and bookkeeping.
 const drawStart=source.indexOf('  function drawParticles(');
 const drawEnd=source.indexOf('  function safeTeardownOverlay(',drawStart);
 const commitStart=source.indexOf('    // R2714: commit presentation');
 const commitEnd=source.indexOf('    if(r<1 || visiblePhase<4)',commitStart);
 assert.ok(drawStart>=0&&drawEnd>drawStart&&commitStart>=0&&commitEnd>commitStart);
 const frame=new Function('mode',`
 let referenceOwnerPending=mode==='pending',filmRendererPromise=null,ctx=null;
 const SHARED_INTRO_R2747=mode==='shared-wait'||mode==='shared-active';
 const sharedAttemptedR2747=mode!=='shared-wait';
 let sharedRequests=0;
 let sharedIntroR2747=mode==='shared-active'?{pending:null,api:{requestRender(){sharedRequests++;}}}:null;
 let recovered=0,finished=false,released=0,retries=0;
 let filmRenderer=mode==='pending'||mode==='absent'?null:{draw(){if(mode==='failed')throw Error('draw');return mode!=='rejected';}};
 const overlay={dataset:{fxRenderer:'three'}},canvas={};
 const recoverLostThreeContext=()=>{recovered++;},finish=()=>{finished=true;};
 const releaseFirstFrameDnaR2181=()=>released++;
 const console={warn(){}},queueRender=()=>retries++;
 let shouldDraw=true,r=1,now=10000,startedAt=1,DURATION=10000;
 const SHARED_FINAL_ACK_R2799=1000;let sharedClockStartedR2799=false,sharedMountAtR2799=0;const SHARED_MAX_ADMISSION_R2799=12000;
 const armPhaseTimeline=()=>{},ROOT={dataset:{}},window={setTimeout:()=>0};
 let hardFinishTimer=0,absoluteWatchdogTimer=0,overlayReleased=false;
 function safeTeardownOverlay(){}
 ${source.slice(source.indexOf('  function beginSharedPresentationR2799(){'),source.indexOf('  function catchUpPhase(r){'))}
 let finalParticleFrameDrawn=false,lastParticleDraw=0,lastSoftwareFallbackPhase=-1,phaseDrivenFallback=true,visiblePhase=4;
 `+source.slice(drawStart,drawEnd)+`
 function tick(){`+source.slice(commitStart,commitEnd)+`}
 tick();
 return [finalParticleFrameDrawn,lastParticleDraw,lastSoftwareFallbackPhase,recovered,released,retries,sharedRequests,sharedIntroR2747?.pending||null];
 `);
 for(const [mode,expected] of [
  ['success',[true,10000,4,0,1,0]],
  ['failed',[false,0,-1,1,0,0]],
  ['rejected',[false,0,-1,1,0,0]],
  ['pending',[false,0,-1,0,0,1]],
  // The semantic DNA chapter releases its prepaint even without a renderer,
  // but must never publish a successful cinematic frame.
  ['absent',[false,0,-1,0,1,0]]
 ])assert.deepEqual(frame(mode),[...expected,0,null],mode);
 assert.deepEqual(frame('shared-wait'),[false,0,-1,0,0,0,0,null]);
 assert.deepEqual(frame('shared-active'),[false,0,-1,0,0,1,1,{r:1,time:10000}]);
 console.log('R2748 cinematic frame commit: PASS 7 scenarios');
 console.log('R2690 demand reference owner: PASS '+cases.length+' scenarios');
}

/* R2696: execute the real partial constructor and destruction code. */
{
 const source=engine;
 const a=source.indexOf('  function disposeGenesisResources('),b=source.indexOf('    makeLights(){',a);
 const d=source.indexOf('    destroy(){',b),e=source.indexOf('\n  }',d);
 assert.ok(a>=0&&b>a&&d>b&&e>d);
 const run=new Function('mode',"\nlet disposed=0,lost=0,geometry=0,material=0,texture=0,threw=false,reason=null;\nconst seeded=()=>()=>0,location={search:''};\nconst URLSearchParams=class{has(){return mode==='borrowed-late-failure';}};\nconst matchMedia=()=>({matches:false}),navigator={hardwareConcurrency:8,deviceMemory:8},innerWidth=1920,innerHeight=1080;\nconst document={documentElement:{dataset:{}}},console={warn(){}};\nconst geo={dispose(){geometry++;}},mat={dispose(){material++;}},tex={isTexture:true,dispose(){texture++;}};\nclass Group{add(){}}\nclass Scene extends Group{traverse(fn){fn({geometry:geo,material:mat});}}\nconst gl={getParameter:()=>4096,getExtension:()=>null};\nconst T={WebGLRenderer:class{constructor(){if(mode==='renderer-failure')throw Error('renderer');}getContext(){return gl;}setClearColor(){if(mode==='early-failure')throw Error('early');}dispose(){disposed++;}forceContextLoss(){lost++;}},\n Scene,Group,Color:class{},FogExp2:class{},PerspectiveCamera:class{position={set(){}}}};\n"+source.slice(a,b)+source.slice(d,e)+'\n  }'+"\nfor(const name of ['makeLights','makeStudioEnvironment','makeCosmicAtmosphere','makeParticles','makeDebris','makeDNAField','makeGenomeParticles','makeCore','makeEmbryoFilm','makeCinematicBiophotons','makeOrganicLayer','makeCellularLayer','makeMechanicalLayer','makeAssemblyWeld','makeTentacles','resize']){\n FormatXGenesisThree.prototype[name]=function(){if(name==='makeStudioEnvironment')this.studioEnvironmentTexture=tex;if((mode==='late-failure'||mode==='borrowed-late-failure')&&name==='makeTentacles')throw Error('late');};\n}\ntry{const instance=new FormatXGenesisThree(T,{},()=>({}),mode.startsWith('borrowed-')?gl:null);instance.destroy();instance.destroy();}catch(error){threw=true;reason=error.message;}\nreturn [disposed,lost,geometry,material,texture,threw,reason];");
 for(const [mode,expected] of [
 ['renderer-failure',[0,0,0,0,0,true,'renderer']],['early-failure',[1,1,0,0,0,true,'early']],
 ['late-failure',[1,1,1,1,1,true,'late']],['success',[1,0,1,1,1,false,null]],
 ['borrowed-late-failure',[1,0,1,1,1,true,'late']],['borrowed-success',[1,0,1,1,1,false,null]]
 ])assert.deepEqual(run(mode),expected,mode);
 // R2827: deferred late construction refuses a real failure instead of silently
 // drawing a missing later chapter; no next task survives a destroyed owner.
 {
  const a=source.indexOf('    finishLateSharedGeometryR2827(){'),b=source.indexOf('    render(r,time){',a);
  assert.ok(a>=0&&b>a);
  const methods=new Function('console','setTimeout','clearTimeout', 'return class Deferred{'+source.slice(a,b)+'}')({error(){}},()=>7,()=>{});
  const guest=new methods();guest.lateSharedGeometryR2827=['makeA','makeB'];guest.lateSharedErrorR2827=null;guest.lateSharedTimerR2827=0;
  let visited=0;guest.makeA=()=>{visited++;};guest.makeB=()=>{throw Error('late-group');};
  assert.equal(guest.finishLateSharedGeometryR2827(),false);assert.equal(guest.lateSharedErrorR2827.message,'late-group');assert.equal(visited,1);
  assert.equal(guest.finishLateSharedGeometryR2827(),false);assert.equal(visited,1);
  guest.disposed=true;guest.scheduleLateSharedGeometryR2827();assert.equal(guest.lateSharedTimerR2827,0);
 }
 const start=birth.indexOf('    if(canvas.dataset?.fxGenesisCanvasRetiredR2696'),end=birth.indexOf('    filmRendererFallbackStarted=true;',start);
 assert.ok(start>=0&&end>start);
 const simulate=new Function('retired',"\nlet replaced=0,cloned=0;\nconst ROOT={dataset:{}},original={dataset:retired?{fxGenesisCanvasRetiredR2696:'true'}:{},cloneNode(deep){if(deep)throw Error('deep');cloned++;return {dataset:{...this.dataset}};},replaceWith(){replaced++;}};\nlet canvas=original;\n"+birth.slice(start,end)+"return [replaced,cloned,canvas===original,Boolean(canvas.dataset.fxGenesisCanvasRetiredR2696),ROOT.dataset.fxGenesisCanvasRecoveryR2696||null];");
 assert.deepEqual(simulate(false),[0,0,true,false,null]);
 assert.deepEqual(simulate(true),[1,1,false,false,'fresh-2d-canvas']);
 assert.ok(source.includes("if(constructing&&!borrowedContext)canvas.dataset.fxGenesisCanvasRetiredR2696='true';"));
 console.log('R2718 construction rollback, borrowed ownership and canvas recovery: PASS 8 scenarios');
}

/* R2697: execute the actual asynchronous attach with controllable imports. */
async function verifyR2697Attach(){
 const start=engine.indexOf('  let loader=null;'),end=engine.indexOf('  document.documentElement.dataset.fxMagBirthThreeR658',start);
 assert.ok(start>=0&&end>start);
 const make=new Function("\nlet imports=0,probes=0,constructed=0,disposed=0,lost=0,errors=0;\nconst jobs=[],document={documentElement:{dataset:{}}},location={search:''};\nconst URLSearchParams=class{get(){return '1';}};\nconst console={error(){errors++;}};\nclass HTMLCanvasElement{constructor(){this.isConnected=true;this.dataset={};}}\nfunction isSoftwareWebGL(){probes++;return false;}\nfunction loadThree(){imports++;return new Promise((resolve,reject)=>jobs.push({resolve,reject}));}\nclass FormatXGenesisThree{\n constructor(){constructed++;this.disposed=false;this.renderer={forceContextLoss(){lost++;}};}\n resize(){} render(){}\n destroy(){if(this.disposed)return;this.disposed=true;disposed++;}\n}\n"+engine.slice(start,end)+'return {attach,HTMLCanvasElement,jobs,stats:()=>[imports,probes,constructed,disposed,lost,errors]};');
 let f=make(),canvas=new f.HTMLCanvasElement(),signal={aborted:true};
 assert.equal(await f.attach(canvas,()=>({}),signal),null);
 assert.deepEqual(f.stats(),[0,0,0,0,0,0]);
 signal.aborted=false;
 let pending=f.attach(canvas,()=>({}),signal);
 signal.aborted=true;f.jobs[0].resolve({});
 assert.equal(await pending,null);assert.deepEqual(f.stats(),[1,0,0,0,0,0]);
 signal.aborted=false;canvas.isConnected=false;
 assert.equal(await f.attach(canvas,()=>({}),signal),null);
 assert.deepEqual(f.stats(),[1,0,0,0,0,0]);
 canvas.isConnected=true;
 let renderer=await f.attach(canvas,()=>({}),signal);
 renderer.destroy();renderer.destroy();
 assert.deepEqual(f.stats(),[1,0,1,1,1,0]);
 f=make();canvas=new f.HTMLCanvasElement();
 const a=f.attach(canvas,()=>({})),b=f.attach(canvas,()=>({}));
 assert.equal(f.jobs.length,1);f.jobs[0].reject(Error('module unavailable'));
 assert.equal(await a,null);assert.equal(await b,null);
 assert.deepEqual(f.stats(),[1,0,0,0,0,2]);
 pending=f.attach(canvas,()=>({}));assert.equal(f.jobs.length,2);
 f.jobs[1].resolve({});renderer=await pending;renderer.destroy();
 assert.deepEqual(f.stats(),[2,0,1,1,1,2]);
 f=make();canvas=new f.HTMLCanvasElement();signal={aborted:false};
 pending=f.attach(canvas,()=>({}),signal);signal.aborted=true;f.jobs[0].reject(Error('aborted'));
 assert.equal(await pending,null);assert.deepEqual(f.stats(),[1,0,0,0,0,0]);
 assert.ok(birth.includes('window.FormatXMagGenesisThreeR1360.attach(canvas,()=>({x:targetX,y:targetY}),interactionController.signal)'));
 console.log('R2697 cancellable Three attachment and private context release: PASS');
}

verifyR2697Attach().catch(error=>{console.error(error);process.exitCode=1;});

/* R2698: compare exact original sample values and GPU readback call counts. */
{
 const a=engine.indexOf('  function readGenesisProofGrid('),b=engine.indexOf('  // R2682:',a);
 assert.ok(a>=0&&b>a);
 const read=new Function(engine.slice(a,b)+'return readGenesisProofGrid;')();
 const previous=new Function('gl', 'const ctx={proofPixel:new Uint8Array(4)};return function(){'+"          const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;\n          let peak=0,lit=0;\n          const px=this.proofPixel;\n          for(let yi=0;yi<15;yi++){\n            const y=Math.max(0,Math.min(h-1,Math.floor(h*(.10+yi*.057))));\n            for(let xi=0;xi<15;xi++){\n              const x=Math.max(0,Math.min(w-1,Math.floor(w*(.12+xi*.054))));\n              gl.readPixels(x,y,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);\n              peak=Math.max(peak,px[0],px[1],px[2]);\n              if(px[1]>35&&px[2]>45)lit++;\n            }\n          }"+'return {peak,lit};}.call(ctx);');
 let profiles=0,oldReads=0,newReads=0,samples=0;
 for(const [w,h] of [[1,1],[2,3],[7,11],[15,15],[16,18],[390,844],[824,1830],[1280,720],[1920,1080],[3840,2160],[2160,3840],[4096,4096]]){
   for(const pattern of ['black','threshold','varied','bright']){
     let calls=0;
     const gl={drawingBufferWidth:w,drawingBufferHeight:h,RGBA:1,UNSIGNED_BYTE:2,
       readPixels(x,y,width,height,format,type,buffer){
         assert.ok(x>=0&&y>=0&&x+width<=w&&y+height<=h&&height===1&&format===1&&type===2&&buffer.length>=width*4);
         calls++;
         for(let i=0;i<width;i++){
           const p=(x+i)*4;
           const seed=((x+i)*19+y*23)>>>0;
           const rgb=pattern==='black'?[0,0,0]:pattern==='bright'?[255,255,255]:pattern==='threshold'?[8,35+(seed%2),45+((seed>>>1)%2)]:[seed%256,(seed*7)%256,(seed*13)%256];
           buffer.set([...rgb,255],i*4);
         }
       }};
     const old=previous(gl);assert.equal(calls,225);oldReads+=calls;calls=0;
     const result=read(gl,null);assert.deepEqual({peak:result.peak,lit:result.lit},old);
     assert.ok(calls<=15);newReads+=calls;calls=0;
     const repeat=read(gl,result.row);assert.equal(repeat.row,result.row);
     assert.deepEqual({peak:repeat.peak,lit:repeat.lit},old);
     profiles++;samples+=225;
   }
 }
 const empty=read({drawingBufferWidth:0,drawingBufferHeight:0,readPixels(){throw Error('empty read');}},null);
 assert.deepEqual(empty,{peak:0,lit:0,row:null});
 assert.ok(engine.includes('if(this.proofReadback){'));
 assert.ok(engine.includes('const {peak,lit,row}=readGenesisProofGrid(gl,this.proofPixel);'));
 console.log('R2698 exact proof grid readback: PASS '+JSON.stringify({profiles,samples,oldReads,newReads,avoided:oldReads-newReads}));
}

// R2799: the shared opt-in 10s timeline starts on actual first paint,
// preserves all normal-product timers and never rearms on later frames.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-mag-birth-live-r533.js','utf8');
 const a=source.indexOf('  function beginSharedPresentationR2799(){'),b=source.indexOf('  function catchUpPhase(r){',a);
 assert.ok(a>=0&&b>a);
 const test=new Function('enabled','alreadyFinished','paintTime',`
   const SHARED_INTRO_R2747=enabled,DURATION=10000,SHARED_FINAL_ACK_R2799=1000,SHARED_MAX_ADMISSION_R2799=12000;
   let sharedClockStartedR2799=false,sharedMountAtR2799=1,finished=alreadyFinished,startedAt=0,phaseArms=0;
   let hardFinishTimer=1,absoluteWatchdogTimer=2,overlayReleased=false,seq=2;
   let now=paintTime||6500;const performance={now:()=>now},ROOT={dataset:{}},tasks=new Map([[1,8000],[2,8550]]);
   const clearTimeout=id=>tasks.delete(id);
   const window={setTimeout:(fn,delay)=>{tasks.set(++seq,delay);return seq;}};
   const armPhaseTimeline=()=>phaseArms++;
   const finish=()=>{finished=true;},safeTeardownOverlay=()=>{};
   ${source.slice(a,b)}
   beginSharedPresentationR2799();now=7000;beginSharedPresentationR2799();
   return {startedAt,phaseArms,clock:ROOT.dataset.fxSharedPresentationClockR2799||null,deadlines:[...tasks.values()]};
 `);
 assert.deepEqual(test(true,false),{startedAt:6500,phaseArms:1,clock:'first-painted-frame',deadlines:[11100,11440]});
 assert.deepEqual(test(true,false,13000),{startedAt:0,phaseArms:0,clock:null,deadlines:[8000,8550]});
 for(const args of [[false,false],[true,true]])assert.deepEqual(test(...args),{startedAt:0,phaseArms:0,clock:null,deadlines:[8000,8550]});
 console.log('R2799 shared first-painted presentation clock: PASS opt-in, duplicate, default and finished paths');
}

// R2808: the API can exist before its deferred readiness task executes.
// Do not consume the one shared attach attempt until readiness is true.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-mag-birth-live-r533.js','utf8');
 const start=source.indexOf('  function trySharedIntroR2747(){');
 const end=source.indexOf("    ROOT.dataset.fxSharedIntroR2747='attaching';",start);
 assert.ok(start>=0&&end>start);
 const simulate=new Function('unified','initialReady','elapsed',`
   const SHARED_INTRO_R2747=true,UNIFIED_INTRO_R2800=unified;
   let sharedAttemptedR2747=false,finished=false,filmRendererFallbackStarted=false,filmRenderer=null,filmRendererPromise=null,threeWaitTimer=0,sharedWaitR2747=100;
   const ROOT={dataset:{}},window={FormatXMagGenesisThreeR1280:{attachBorrowed(){}}},performance={now:()=>100+elapsed};
   const coreApi={sharedSceneContextR2727:{},registerIntroScenePassR2739(){},introSceneAdmissionReadyR2808:initialReady};
   let timers=0,finishReason=null;const requestCoreWarmup=()=>{},ensureThreeOwner=()=>{},locateStage=()=>{},sizeCanvas=()=>{},setTimeout=()=>++timers,clearTimeout=()=>{},finish=r=>{finished=true;finishReason=r};
   ${source.slice(start,end)}
    ROOT.dataset.fxSharedIntroR2747='attaching';return true;}
   const result=trySharedIntroR2747();return {result,attempted:sharedAttemptedR2747,phase:ROOT.dataset.fxSharedIntroR2747||null,gate:ROOT.dataset.fxSharedAdmissionGateR2808||null,finishReason,timers};
 `);
 assert.deepEqual(simulate(true,false,650),{result:true,attempted:false,phase:null,gate:'waiting-native-ready-task',finishReason:null,timers:1});
 assert.deepEqual(simulate(true,true,650),{result:true,attempted:true,phase:'attaching',gate:null,finishReason:null,timers:0});
 assert.deepEqual(simulate(true,false,6000),{result:true,attempted:true,phase:'unified-native-admission-expired',gate:'waiting-native-ready-task',finishReason:'unified-native-ready-fail-open',timers:0});
 assert.equal(simulate(false,false,2800).phase,'native-unavailable-private-fallback');
 console.log('R2808 native readiness race: PASS pending, admitted, bounded expiry and private fallback');
}

// R2809: zero-alpha helix materials cannot contribute color/depth.
// Compare every material opacity and transform through the entire film.
{
 const start=engine.indexOf('    updateDNA(t,time){'),end=engine.indexOf('    updateBirthStrands(t,time){',start);
 assert.ok(start>=0&&end>start);
 const source=engine.slice(start,end).replace('updateDNA(t,time){','function updateDNA(t,time){');
 const previous=source.replace('        h.visible=chapterAlpha!==0&&intro!==0;','');
 assert.notEqual(source,previous);
 const make=(s)=>new Function('smooth','mix','ease',s+'return updateDNA;')(
 x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);},(a,b,t)=>a+(b-a)*t,
 x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);});
 const old=make(previous),current=make(source);
 const model=mobileRender=>({mobileRender,dnaGroup:{},dnas:Array.from({length:mobileRender?4:7},(_,i)=>({
   visible:true,position:{},rotation:{},scale:{setScalar(v){this.value=v;}},
   userData:{base:{x:i*.21,y:i*.13,z:.55-i*.1,rz:.32,s:1.48-i*.12,phase:i,armAxis:i%4},
     primary:i===0,baseOpacity:[.90,.88,.080,.070,.88,.50,.46],materials:Array.from({length:7},()=>({}))}
 }))});
 const makeHelix=engine.slice(engine.indexOf('        createHelix('),engine.indexOf('    makeDNAField(){'));
 assert.equal((makeHelix.match(/depthWrite:false/g)||[]).length,7);
 assert.equal((makeHelix.match(/transparent:true/g)||[]).length,7);
 let avoided=0;
 for(const mobile of [false,true])for(let n=0;n<=1000;n++){
   const a=model(mobile),b=model(mobile),t=n/1000*10,time=100+t*1000;
   old.call(a,t,time);current.call(b,t,time);
   assert.equal(a.dnaGroup.visible,b.dnaGroup.visible);
   a.dnas.forEach((h,i)=>{
     const j=b.dnas[i];assert.deepEqual(j.position,h.position);assert.deepEqual(j.rotation,h.rotation);
     assert.equal(j.scale.value,h.scale.value);assert.deepEqual(j.userData.materials,h.userData.materials);
     if(!j.visible){assert.ok(j.userData.materials.every(m=>m.opacity===0));if(b.dnaGroup.visible)avoided+=7;}
   });
 }
 assert.ok(avoided>0);console.log('R2809 exact zero-alpha helix draw culling: PASS '+avoided+' invisible submissions avoided across 2002 scene samples');
}

// R2809 cooperative task scheduler: real task handoffs remain, ordinary
// initial geometry uses its old timer path, closed ports cannot leak callbacks.
{
 const start=permanent.indexOf('      let geometryChannelR2809=null'),end=permanent.indexOf('      runGeometrySlices(',start);
 assert.ok(start>=0&&end>start);
 const priorityStart=permanent.indexOf('    const sharedCriticalR2900='),priorityEnd=permanent.indexOf('    function startGeometry(){',priorityStart);
 assert.ok(priorityStart>=0&&priorityEnd>priorityStart);
 // Execute the actual production admission helper together with its original
 // channel queue, not a replacement or bypass of the task scheduler.
 const create=new Function('root','MessageChannel','setTimeout','scheduler','constrained',
   'const globalThis={scheduler},mobile=false,softwareRenderer=constrained;'+permanent.slice(priorityStart,priorityEnd)+permanent.slice(start,end)+'return {enqueue:enqueueGeometryR2809,close:closeGeometryChannelR2809};');
 function mock(marker,fail=false,priority=false){
   const queue=[],timers=[],calls=[],priorityTasks=[],rejections=[],root={dataset:{fxMagBirthCoreWarmupR618:marker}};
   class Channel{constructor(){
     this.port1={onmessage:null,close:()=>calls.push('close1')};
     this.port2={postMessage:()=>{if(fail)throw Error('post');queue.push(()=>this.port1.onmessage());},
       close:()=>calls.push('close2')};
   }}
   const scheduler=priority?{postTask(fn,options){assert.deepEqual(options,{priority:'user-blocking'});priorityTasks.push(fn);return {catch(callback){rejections.push(callback);}};}}:undefined;
   const api=create(root,Channel,fn=>timers.push(fn),scheduler,priority);
   return {api,queue,timers,calls,root,priorityTasks,rejections};
 }
 let m=mock('shared-intro-r2747'),ran=0;
 m.api.enqueue(()=>{ran++;m.api.enqueue(()=>ran++);});assert.equal(ran,0);assert.equal(m.queue.length,1);
 m.queue.shift()();assert.equal(ran,1);m.queue.shift()();assert.equal(ran,2);
 m.api.close();m.api.close();assert.deepEqual(m.calls,['close1','close2']);
 assert.equal(m.root.dataset.fxMagGeometryTaskR2809,'message-channel');
 m=mock('normal');m.api.enqueue(()=>ran++);assert.equal(m.queue.length,0);assert.equal(m.timers.length,1);
 m.timers.shift()();assert.equal(ran,3);m.api.close();assert.deepEqual(m.calls,[]);
 m=mock('shared-intro-r2747',true);m.api.enqueue(()=>ran++);assert.deepEqual(m.calls,['close1','close2']);assert.equal(m.timers.length,1);
 m.timers.shift()();assert.equal(ran,4);
 m=mock('shared-intro-r2747',false,true);m.api.enqueue(()=>ran++);assert.equal(ran,4);assert.equal(m.priorityTasks.length,1);assert.equal(m.queue.length,0);
 m.priorityTasks.shift()();assert.equal(ran,5);assert.equal(m.root.dataset.fxMagGeometryTaskR2809,'scheduler-user-blocking');
 m.api.enqueue(()=>ran++);m.priorityTasks.shift();m.rejections.pop()(Error('controlled scheduler rejection'));assert.equal(m.queue.length,1);m.queue.shift()();assert.equal(ran,6);assert.equal(m.root.dataset.fxMagGeometryTaskR2809,'message-channel');
 m.api.close();m.api.close();assert.deepEqual(m.calls,['close1','close2']);
 console.log('R2809 shared native geometry task scheduler: PASS cooperative, normal, fallback, priority, rejection and cleanup');
}
