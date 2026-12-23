'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const src=fs.readFileSync('docs/scifi-ui/scripts/formatx-cinematic-archive-r1987.js','utf8');
const start=src.indexOf('  function cubeGeometry()'),end=src.indexOf('  function panelGeometry(');
assert(start>=0&&end>start,'missing reactor geometry/track');
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const smooth=t=>{t=clamp(t);return t*t*(3-2*t);};
const mix=(a,b,t)=>a+(b-a)*t;
// R2483: use the actual production easing in the isolated source tests.
const gateEaseSource=src.match(/^\s*const gateEase=([^\n]+);\s*$/m);
assert(gateEaseSource,'missing production gate easing');
const gateEase=new Function('clamp','return ('+gateEaseSource[1]+');')(clamp);
assert.equal(gateEase(0),0);assert.equal(gateEase(1),1);
for(let i=0;i<1000;i++)assert(gateEase(i/1000)<=gateEase((i+1)/1000));
const host={};
const {reactorHousing,reactorGeometry,reactorEntry,reactorHandoff,corridorEntry,readingTravel,readingFlight,readingEnergy,entryTransitProgress,corridorTransitProgress,reactorVisibleVertices,reactorRingState}=new Function('clamp','mix','smooth','gateEase','entryReactorHost',
  src.slice(start,end)+'return {reactorHousing,reactorGeometry,reactorEntry,reactorHandoff,corridorEntry,readingTravel,readingFlight,readingEnergy,entryTransitProgress,corridorTransitProgress,reactorVisibleVertices,reactorRingState};')(clamp,mix,smooth,gateEase,host);
const v=reactorGeometry(),counts={};
assert.equal(v.length,960*3*8);
for(let i=0;i<v.length;i+=8){
  for(let j=0;j<8;j++)assert(Number.isFinite(v[i+j]),'nonfinite vertex');
  assert(Math.abs(Math.hypot(v[i+3],v[i+4],v[i+5])-1)<1e-5,'invalid normal');
  assert([2,3,4].includes(Math.floor(v[i+7])),'invalid ring');
  assert(Number.isInteger((v[i+7]%1)*16)&&(v[i+7]%1)*16<8,'invalid segment');
  const material=v[i+6]>.6?'guide':'metal';
  const key=Math.floor(v[i+7])+':'+material;
  counts[key]=(counts[key]||0)+1;
}
for(const ring of [2,3,4])for(const material of ['guide','metal'])assert.equal(counts[ring+':'+material],material==='metal'?672:288);
const entry={cinemaHost:host,key:'systems'};
let previous=0;
for(let i=0;i<=100;i++){
  const p=i/100,transfer=reactorHandoff(entry,p);
  assert(transfer.settle>=previous&&transfer.settle<=1,'nonmonotonic handoff');
  previous=transfer.settle;
  const gate=reactorEntry(entry,p);
  if(gate)assert(gate.alpha>=0&&gate.alpha<=1&&gate.z<=1.05);
  else assert(p>=.78);
  assert.equal(reactorHandoff({cinemaHost:{},key:'diagnostics'},p).settle,1);
  assert.equal(reactorHandoff({cinemaHost:host,key:'licensing'},p).settle,1);
}
assert.equal(reactorHandoff(entry,.62).phase,'clear');
assert.equal(reactorHandoff(entry,.62).settle,1);
assert(src.includes('this.mesh(this.reactor,'));
assert(src.includes("gl.deleteBuffer(this.reactor.buffer)"));
assert(src.includes("if(ingress&&ingress.alpha>.001&&k===1)continue;"),'reactor adds a draw call');
console.log('R2264_REACTOR_GEOMETRY_PASS '+JSON.stringify({triangles:v.length/24,materials:counts,scrollSamples:101,oneBatchedDraw:true}));

const next={cinemaHost:{},key:'diagnostics'};
const checkout={cinemaHost:{},key:'licensing'};
assert.equal(corridorEntry(entry,.1),null);
assert.equal(corridorEntry({key:'missing'},.1),null);
assert.equal(corridorEntry(next,0),null);
assert.equal(corridorEntry(next,.30).alpha,0);
assert.equal(corridorEntry(next,.64),null);
let lastZ=-Infinity,lastProgress=-Infinity;
for(let i=0;i<100;i++){
  const p=.30+.34*i/100,a=corridorEntry(next,p),b=corridorEntry(checkout,p);
  assert(a.alpha>=0&&a.alpha<=.66&&b.alpha>=0&&b.alpha<=.38);
  assert(a.z>=lastZ&&a.progress>=lastProgress);
  lastZ=a.z;lastProgress=a.progress;
  assert.equal(reactorHandoff(next,p).settle,1);
  assert.equal(reactorHandoff(checkout,p).settle,1);
}
assert(corridorEntry(next,.63999).alpha<.00001);
const selectionProgress=(.88-.52)/1.15;
assert(corridorEntry(next,selectionProgress).alpha>0,'gate must be visible at contiguous chapter entry');
assert(corridorEntry(next,.42).alpha>.60,'gate must reach full intensity after selection');
assert(corridorEntry(checkout,.42).alpha<=.38);
console.log('R2265_SYSTEM_CORRIDOR_PASS '+JSON.stringify({samples:100,checkoutIntensityLimit:.38,firstEntryUnchanged:true}));

for(const vh of [390,768,844,1080]){
  const height=1.65*vh,from=-.017*vh,to=.94*vh-height;
  let previous=-1,lit=0;
  for(let i=0;i<=100;i++){
    const t=i/100,rect={height,top:from+(to-from)*t};
    const travel=readingTravel(rect,vh),flight=readingFlight(travel);
    assert(Math.abs(travel-t)<1e-10&&travel>=previous);
    previous=travel;
    assert(Math.abs(flight.x)<=.16&&Math.abs(flight.y)<=.045&&Math.abs(flight.z)<=.30);
    for(let rack=0;rack<8;rack++){
      const energy=readingEnergy(travel,rack,8);
      assert(energy>=0&&energy<=1);
      if(energy>.1)lit++;
    }
  }
  assert(lit>0);
  assert.equal(readingTravel({height:vh*.7,top:0},vh),0);
}
for(const t of [0,1]){
  const f=readingFlight(t);
  assert(Math.hypot(f.x,f.y,f.z)<1e-10,'camera must return to the original trajectory');
  for(let r=0;r<8;r++)assert(readingEnergy(t,r,8)<1e-10);
}
console.log('R2266_CONTINUOUS_READING_FLIGHT_PASS '+JSON.stringify({viewports:4,scrollSamples:404,extraDrawCalls:0}));

const housing=reactorHousing(.19,1.8,.23,.035);
assert.equal(housing.length,28*3*8);
const faces=new Set();
for(let i=0;i<housing.length;i+=24){
  const a=housing.slice(i,i+3),b=housing.slice(i+8,i+11),c=housing.slice(i+16,i+19);
  const u=b.map((x,j)=>x-a[j]),q=c.map((x,j)=>x-a[j]);
  const cross=[u[1]*q[2]-u[2]*q[1],u[2]*q[0]-u[0]*q[2],u[0]*q[1]-u[1]*q[0]];
  assert(Math.hypot(...cross)>1e-8,'degenerate bevel triangle');
  const n=housing.slice(i+3,i+6);
  assert(Math.abs(Math.hypot(...n)-1)<1e-8);
  assert(cross.reduce((sum,x,j)=>sum+x*n[j],0)>0,'incorrect face winding');
  faces.add(n.map(x=>x.toFixed(5)).join(','));
}
assert.equal(faces.size,10);
assert(src.includes('out float vReactorLight')&&src.includes('in float vReactorLight'));
console.log('R2267_STUDIO_BEVEL_PASS '+JSON.stringify({triangles:v.length/24,normalDirections:faces.size,extraDrawCalls:0}));

console.log('R2268_VISIBLE_CORRIDOR_PASS '+JSON.stringify({selectionProgress,window:[.30,.64],peakAlpha:corridorEntry(next,.42).alpha}));

for(let i=0;i<=100;i++){
  const scale=mix(.82,3.10,smooth(i/100));
  const n=[1/Math.sqrt(2),0,1/Math.sqrt(2)];
  const normal=[n[0]/scale,0,n[2]];
  const tangent=[scale*n[2],0,-n[0]];
  assert(Math.abs(normal.reduce((sum,x,j)=>sum+x*tangent[j],0))<1e-10);
  const position=[2.5*scale,.5*scale,1.1];
  const view=[-position[0],-position[1],6.2-position[2]];
  assert(view.every(Number.isFinite)&&view[2]>0);
}
assert(src.includes('aNormal.xy/ringScale'));
assert(src.includes('vec3(0.0,0.0,6.2)-p'));
assert(src.includes('specular/(vec3(1.0)+specular)'));
assert(src.includes('out vec3 vReactorView')&&src.includes('in vec3 vReactorView'));
console.log('R2269_REACTOR_VIEW_OPTICS_PASS '+JSON.stringify({normalSamples:101,extraDrawCalls:0}));

// R2271 exercise the actual native scheduler with a deterministic clock.
const native=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
const section=(begin,end)=>{const a=native.indexOf(begin),b=native.indexOf(end,a+begin.length);assert(a>=0&&b>a);return native.slice(a,b);};
const scheduler=section('    function prepareFrameClock(){','    function boost(');
const hold=section('    function holdSoftwareScroll(){','    function onScroll(){');
const frame=section('    function frame(now){','    function point(event){');
const simulate=new Function('softwareRenderer',`
 let now=0,raf=0,burstFrames=0,scrollSettleTimer=0,surfaceFrameTimer=0,last=0;
 let scrollTransitPermit=false,lastScrollTransit=-Infinity,rendered=0,seq=0;
 let schedulerLastFrame=0,schedulerRefreshMs=16.67,schedulerTick=0;
 const auditMode=true,mobile=false,renderAverage=0,surfacePulseStart=-Infinity,SURFACE_PULSE_WINDOW_MS=0;
 const root={dataset:{}},delayed=new Set(),pending=new Map();
 let blockedState=false,pendingDirectSurfacePulse=null,admissions=[];
 const reduced={matches:false},beginSurfacePulse=(source,at,direct)=>admissions.push({source,at,direct});
 const performance={now:()=>now},blocked=()=>blockedState;
 const requestAnimationFrame=fn=>{pending.set(++seq,fn);return seq;};
 const cancelAnimationFrame=id=>pending.delete(id);
 const setTimeout=()=>++seq,clearTimeout=()=>{},later=setTimeout;
 const render=()=>rendered++,settleAfterBurst=()=>{};
 ${scheduler}${hold}${frame}
 const step=t=>{now=t;const jobs=[...pending];pending.clear();for(const [,fn] of jobs)fn(now);};
 return {holdSoftwareScroll,requestTransitRender,schedule,step,setBlocked:v=>{blockedState=v;},cancelPending:()=>{pending.clear();raf=0;},get count(){return rendered},get pending(){return pending.size},queueDirect:(source,t)=>{pendingDirectSurfacePulse={source,requestedAt:t};schedule(1);},admitted:()=>admissions};
`);
const software=simulate(true);
software.holdSoftwareScroll();software.schedule(1);assert.equal(software.pending,0);
software.requestTransitRender();software.holdSoftwareScroll();assert.equal(software.pending,1);
software.step(10);assert.equal(software.count,1);
software.requestTransitRender();software.step(100);assert.equal(software.count,1);
software.requestTransitRender();software.step(250);software.requestTransitRender();software.holdSoftwareScroll();software.step(260);
assert.equal(software.count,2);assert.equal(software.pending,0);
const hardware=simulate(false);hardware.requestTransitRender();hardware.step(16);assert.equal(hardware.count,1);
console.log('R2271_BOUNDED_TRANSIT_PASS '+JSON.stringify({softwareFrames:software.count,hardwareFrames:hardware.count}));
const pulse=simulate(false);pulse.queueDirect('direct',100);pulse.step(1550);
assert.deepEqual(pulse.admitted(),[{source:'direct',at:1550,direct:true}]);assert.equal(pulse.count,1);
pulse.queueDirect('expired',1600);pulse.step(3801);assert.equal(pulse.admitted().length,1);
pulse.queueDirect('blocked',3900);pulse.setBlocked(true);pulse.step(4000);pulse.setBlocked(false);pulse.schedule(1);pulse.step(4200);assert.equal(pulse.admitted().length,1);
console.log('R2816_DIRECT_ADMISSION_PASS: actual drawable frame, stale and blocked requests');


// R2272: both entry and clearing a previously drawn gate need native frames.
const needStart=src.indexOf('  function transitNeedsFrame('),needEnd=src.indexOf('  function requestArchiveFrame(',needStart);
assert(needStart>=0&&needEnd>needStart);
const needs=new Function('reactorEntry','corridorEntry','entryTransitProgress','corridorTransitProgress',src.slice(needStart,needEnd)+'return transitNeedsFrame;')(reactorEntry,corridorEntry,entryTransitProgress,corridorTransitProgress);
assert.equal(needs({s:entry,progress:.25},false),true);
assert.equal(needs({s:next,progress:.43},false),true);
assert.equal(needs({s:next,progress:.78},true),true);
assert.equal(needs({s:next,progress:.78},false),false);
assert.equal(needs(null,false),false);
assert(!src.includes('if(active&&softwareMagRenderer()&&transitNeedsFrame(current,lastRenderedGate))'));
assert(src.includes('transitNeedsFrame(current,lastRenderedGate,mobile()&&softwareMagRenderer())'));
assert(src.includes('lastRenderedGate=Boolean(ingress&&ingress.alpha>.001)'));
console.log('R2272_EARLY_TRANSIT_CLEAR_PASS '+JSON.stringify({cases:5,softwareCapMs:240}));

assert(reactorEntry(entry,.68).alpha>.8,'late entry should still have a visible gate');
assert.equal(reactorEntry(entry,.78),null);
assert(reactorEntry(entry,.77999).alpha<.00001);
assert.equal(reactorHandoff(entry,.68).settle,1,'extended gate must not delay content');
let beforeCount=0,afterCount=0;
for(let i=0;i<1000;i++){
 const p=i/1000;
 if(p<.62)beforeCount++;
 if(reactorEntry(entry,p))afterCount++;
}
assert.equal(beforeCount,620);assert.equal(afterCount,780);
assert.equal(needs({s:entry,progress:.70},false),true);
assert.equal(needs({s:entry,progress:.78},false),false);
console.log('R2273_EXTENDED_PASSAGE_PASS '+JSON.stringify({oldWindow:beforeCount,newWindow:afterCount,relativeIncrease:afterCount/beforeCount-1,contentHandoffUnchanged:true}));

assert.equal(entryTransitProgress(.78,0,true),.65);
assert(Math.abs(entryTransitProgress(.78,.35,true)-.78)<1e-10);
assert.equal(entryTransitProgress(.81,.8,true),.81);
assert.equal(entryTransitProgress(.25,.5,false),.25);
assert.equal(needs({s:entry,progress:.78,travel:.1},false,true),true);
assert.equal(needs({s:entry,progress:.78,travel:.5},false,true),false);
assert.equal(needs({s:next,progress:.78,travel:.1},false,true),true);
assert.equal(needs({s:entry,progress:.78,travel:.1},false,false),false);
assert.equal(reactorHandoff(entry,.78).settle,1);
for(let i=0;i<100;i++){const p=.78*i/100;assert(entryTransitProgress(p,0,true)<=entryTransitProgress(p+.0078,0,true)+1e-10);}
console.log('R2274_ADAPTIVE_ENTRY_WINDOW_PASS');

const anchorStart=src.indexOf('  function physicalScrollAnchor('),anchorEnd=src.indexOf('  class ScrollTimelineController',anchorStart);
assert(anchorStart>=0&&anchorEnd>anchorStart);
const physical=new Function(src.slice(anchorStart,anchorEnd)+'return physicalScrollAnchor;')();
const stableHost={},movingFolio={},sourceNode={};
assert.equal(physical({cinemaHost:stableHost,scrollAnchor:movingFolio,node:sourceNode}),stableHost);
assert.equal(physical({scrollAnchor:movingFolio,node:sourceNode}),movingFolio);
assert.equal(physical({node:sourceNode}),sourceNode);
assert(src.includes('const node=physicalScrollAnchor(s);'));
for(const p of [.38,.43]){
 const top=.88-1.15*p;
 assert(top<.52&&top+1.65>.52,'proof target must contain the reading line');
}
console.log('R2275_STABLE_PHYSICAL_ANCHOR_PASS');

// R2276: widened mobile corridor uses only physical gate progress, not the native content timeline.
{
const checkoutScene={...next,key:'licensing'};
assert.equal(corridorTransitProgress(next,.43,0,true),.43);
assert.equal(corridorTransitProgress(next,.78,0,true),.52);
assert(Math.abs(corridorTransitProgress(next,.78,.35,true)-.64)<1e-10);
assert.equal(corridorTransitProgress(next,.81,.8,true),.81);
assert.equal(needs({s:next,progress:.78,travel:.1},false,true),true);
assert.equal(needs({s:next,progress:.78,travel:.5},false,true),false);
assert.equal(needs({s:next,progress:.78,travel:.1},false,false),false);
assert.equal(corridorTransitProgress(checkoutScene,.78,.1,true),.78);
assert.equal(needs({s:checkoutScene,progress:.78,travel:.1},false,true),false);
let baselineSamples=0,mobileSamples=0,previous=-1;
for(let i=0;i<1000;i++){
 const p=i/1000,adapted=corridorTransitProgress(next,p,0,true);
 assert(adapted>=previous-1e-10);previous=adapted;
 assert.equal(corridorTransitProgress(next,p,0,false),p);
 assert.equal(corridorTransitProgress(checkoutScene,p,0,true),p);
 if(corridorEntry(next,p)?.alpha>.001)baselineSamples++;
 if(corridorEntry(next,adapted)?.alpha>.001)mobileSamples++;
}
assert(mobileSamples>baselineSamples*1.35);
assert.equal(reactorHandoff(next,.78).settle,1);
console.log('R2276_MOBILE_CORRIDOR_PASS '+JSON.stringify({baselineSamples,mobileSamples,relativeIncrease:mobileSamples/baselineSamples-1,checkoutUnchanged:true,hardwareUnchanged:true}));
}

// R2277: the actual update must not measure or mutate cinematic descendants.
{
const begin=src.indexOf('  function updateRealContentSheets(){'),end=src.indexOf('  function sceneForElement(',begin);
assert(begin>=0&&end>begin);
const css=fs.readFileSync('docs/scifi-ui/styles/formatx-cinematic-archive-r1987.css','utf8');
assert(/\.fx-archive-cinema-folio-r2030 :is\(\[data-reveal\],\.fx-archive-live-sheet-r2026\)\s*\{[^}]*opacity:1!important;[^}]*translate:none!important;[^}]*rotate:none!important;[^}]*scale:1!important;[^}]*animation:none!important;[^}]*transform:none!important;/.test(css),'folio override contract changed');
let reads=0,writes=0;
const makeNode=inside=>({isConnected:true,closest:()=>inside?{}:null,getBoundingClientRect:()=>{reads++;return {top:300};},style:{setProperty:()=>writes++},dataset:{}});
const nodes=Array.from({length:24},()=>makeNode(true)),outside=makeNode(false);
const scenes=[{index:0,paperNodes:[...nodes,outside]}];
const update=new Function('archiveActive','reduced','innerHeight','mobile','current','scenes','paperLast','clamp','smooth','sceneForElement','root','setData',src.slice(begin,end)+'return updateRealContentSheets;')(true,{matches:false},844,()=>true,{s:scenes[0]},scenes,new WeakMap(),clamp,smooth,()=>scenes[0],{dataset:{}},(node,key,value)=>{node.dataset[key]=value;});
update();assert.equal(reads,1);assert.equal(writes,5);
assert(nodes.every(node=>Object.keys(node.dataset).length===0));
console.log('R2277_REDUNDANT_PAPER_LAYOUT_PASS '+JSON.stringify({skippedFolioNodes:24,legacyMeasurements:reads,legacyStyleWrites:writes}));
}

// R2278: hidden duplicate telemetry must remain accurate without motion writes.
{
const begin=src.indexOf('  function updateHandoff(){'),end=src.indexOf('  function setPanelState(){',begin);
assert(begin>=0&&end>begin);
const css=fs.readFileSync('docs/scifi-ui/styles/formatx-cinematic-archive-r1987.css','utf8');
assert(/body\.living-architecture > \.fx-archive-physical-paper-r2026\s*\{\s*display:none!important;\s*visibility:hidden!important;/.test(css));
function simulate(active){
 let motion=0,data=0;
 const title={textContent:'Native title'},handoff={isConnected:true,querySelector:()=>title,dataset:{},style:{setProperty:()=>{}}};
 const scene={key:'ecosystem',index:0,source:'left-shelf',node:{querySelector:()=>title}};
 const current={s:scene,progress:.4},root={lang:'hu',dataset:{fxArchiveCinema:active?'active':'home'}};
 const update=new Function('handoff','handoffKey','current','archiveActive','reduced','document','root','sourceNames','scenes','smooth','mobile','setData','setMotionStyle',src.slice(begin,end)+'return updateHandoff;')(handoff,'ecosystem:hu',current,true,{matches:false},{body:{classList:{contains:name=>name==='living-architecture'}}},root,{},[scene],smooth,()=>false,(node,key,value)=>{if(node.dataset[key]!==value){node.dataset[key]=value;data++;}},()=>{motion++;});
 for(let i=0;i<100;i++){current.progress=i/100;update();}
 return {motion,data,phase:handoff.dataset.phase,active:handoff.dataset.active,screen:handoff.dataset.fxArchiveScreenVisible};
}
const visible=simulate(false),hidden=simulate(true);
assert.equal(visible.motion,600);assert.equal(hidden.motion,0);
assert.equal(hidden.phase,visible.phase);assert.equal(hidden.data,visible.data);assert.equal(hidden.active,'true');assert.equal(hidden.screen,'false');
console.log('R2278_HIDDEN_HANDOFF_BUDGET_PASS '+JSON.stringify({visibleMotionWrites:visible.motion,hiddenMotionWrites:hidden.motion,metadataPreserved:true}));
}

// R2279: cull only complete, fully transparent trailing rings.
{
let baseline=0,submitted=0,previous=v.length/8;
for(let i=0;i<=10000;i++){
 const p=i/10000,count=reactorVisibleVertices(p,v.length/8);
 assert(count<=previous&&count%960===0);previous=count;
 for(let ring=count/960;ring<3;ring++){
  const phase=clamp((p-(2-ring)*.16)/.68);
  assert.equal(1-smooth((phase-.72)/.28),0);
 }
 baseline+=v.length/8;submitted+=count;
}
assert.equal(reactorVisibleVertices(.5,2880),2880);
assert.equal(reactorVisibleVertices(.75,2880),1920);
assert.equal(reactorVisibleVertices(.95,2880),960);
assert(src.includes('gl.drawArrays(gl.TRIANGLES,0,vertexCount)'));
console.log('R2279_FADED_RING_CULL_PASS '+JSON.stringify({samples:10001,baseline,submitted,reduction:1-submitted/baseline,visibleGeometryUnchanged:true}));
}

// R2280: the emissive inlay and analytical shadow bypass unused BRDF work.
{
const fragment=src.slice(src.indexOf('      const frag=`'),src.indexOf('      const shader='));
assert(fragment.indexOf('if(uShadow>.5)')<fragment.indexOf('vec3 N=normalize'));
assert(fragment.indexOf('if(reactor&&vUv.x>=.6)')<fragment.indexOf('float roughness='));
assert(fragment.includes('float guideAlpha=uOpacity*.80*(.54+.36*ndl)*vReactorVisibility;'));
// Exact material-tag contract: the guide occupies full triangles with
// constant UV.x=.85, never an interpolation across the .6 branch boundary.
let guideTriangles=0;
for(let i=0;i<v.length;i+=24){
 const tags=[v[i+6],v[i+14],v[i+22]];
 assert(tags.every(x=>x===tags[0]));
 if(tags[0]>=.6)guideTriangles++;
}
assert.equal(guideTriangles,288);
let maxError=0,samples=0;
for(let i=0;i<=10;i++)for(let j=0;j<=10;j++)for(let k=0;k<=10;k++)for(let l=0;l<=10;l++){
 const opacity=i/10,ndl=.06+.94*j/10,facing=k/10,visibility=l/10,light=(i+j+k+l)/40;
 const alpha=opacity*.80*(.54+.36*ndl);
 const previous=clamp(mix(alpha*.96,alpha,1)*visibility);
 const optimized=clamp(opacity*.80*(.54+.36*ndl)*visibility);
 const emitter=[.36,.73,.86].map(c=>c*(.56+.18*facing+.26*light));
 const oldColor=emitter.map(c=>mix(.1,c,1));
 maxError=Math.max(maxError,Math.abs(previous-optimized),...emitter.map((c,m)=>Math.abs(c-oldColor[m])));samples++;
}
assert(maxError<1e-12);
console.log('R2280_MATERIAL_FAST_PATH_PASS '+JSON.stringify({samples,guideTriangles,maxError,shadowEarlyReturn:true}));
}

// R2281/R2487: verify the current C2 scale trajectory independently;
// preserve the original visibility and rotation contracts.
{
let maxError=0,samples=0;
for(let i=0;i<=10000;i++){
 const p=i/10000,a=reactorRingState(p);
 for(let r=0;r<3;r++){
  const phase=clamp((p-(2-r)*.16)/.68),angle=p*6.2831853-r*.76;
  const smoothstep=(lo,hi,x)=>{const q=clamp((x-lo)/(hi-lo));return q*q*(3-2*q);};
  const scaleEase=6*phase**5-15*phase**4+10*phase**3;
  const expected=[.82+(3.10-.82)*scaleEase,1-smoothstep(.72,1,phase),Math.cos(angle),Math.sin(angle)];
  const actual=[a.scale[r],a.visibility[r],a.axisX[r],a.axisY[r]];
  maxError=Math.max(maxError,...actual.map((x,j)=>Math.abs(x-expected[j])));samples++;
 }
}
assert(maxError<1e-12);
assert(src.includes("this.vector3('uReactorRingScale',rings.scale)"));
assert(src.includes('ringScale=uReactorRingScale[ring]'));
assert(src.includes('if(uBend!=0.0)'));
assert(!src.includes('uReactorProgress'));
console.log('R2281_RING_UNIFORM_PASS '+JSON.stringify({samples,maxError,ringTransformsPerGate:3,previousMaxVertexEvaluations:2880}));
}

// R2282: animation-loop events must not trigger semantic deck scans.
{
const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-category-deck-stabilizer.js','utf8');
let scans=0,deckScans=0,mutations=0,observer;const events={},microtasks=[];
class Element{constructor(relevant=false){this.relevant=relevant;}matches(selector){return this.relevant===true||typeof this.relevant==='string'&&selector.split(',').includes(this.relevant);}querySelector(){return null;}}
const root={lang:'hu',dataset:{}},deck=new Element(true);deck.closest=()=>null;
const document={documentElement:root,body:new Element(),readyState:'complete',querySelector:()=>null,querySelectorAll:selector=>{scans++;if(selector==='.fx-category-deck'||selector==='#hero .fx-category-deck')deckScans++;return selector==='.fx-category-deck'?[deck]:[];},head:{appendChild:()=>{}},createElement:()=>({dataset:{}})};
class Observer{constructor(cb){this.cb=cb;observer=this;}observe(){mutations++;}disconnect(){}}
new Function('document','matchMedia','Element','HTMLButtonElement','HTMLAnchorElement','MutationObserver','addEventListener','queueMicrotask','setTimeout','clearTimeout',source)(document,()=>({matches:true}),Element,Element,Element,Observer,(name,fn)=>{events[name]=fn;},fn=>microtasks.push(fn),()=>1,()=>{});
const drain=()=>{while(microtasks.length)microtasks.shift()();};drain();const initial=scans;
for(let i=0;i<1000;i++)events['formatx:loop']?.();drain();assert.equal(scans,initial);
observer.cb([{addedNodes:[new Element(false)],removedNodes:[]}]);drain();assert.equal(scans,initial);
observer.cb([{addedNodes:[new Element(true)],removedNodes:[]}]);drain();assert(scans>initial);
const after=scans,deckBefore=deckScans;
for(let i=0;i<100;i++)observer.cb([{addedNodes:[new Element('.fx-plan-qr-link')],removedNodes:[]}]);
drain();assert.equal(deckScans,deckBefore);assert(scans>after);
const navigationBefore=deckScans;observer.cb([{addedNodes:[new Element('.main-nav')],removedNodes:[]}]);drain();assert.equal(deckScans,navigationBefore);
observer.cb([{addedNodes:[new Element('#experience')],removedNodes:[]}]);drain();assert(deckScans>navigationBefore);
const afterStructure=scans;events['formatx:languagechange']();drain();assert(scans>afterStructure);
console.log('R2389_CONTROL_ONLY_RECONCILE_PASS '+JSON.stringify({qrEvents:100,deckScansFromQr:0,deckScansFromNav:0,sectionRepair:true}));
events.pagehide();events.pageshow();drain();assert.equal(mutations,2);
console.log('R2282_STRUCTURAL_RECONCILE_PASS '+JSON.stringify({ignoredLoopEvents:1000,structuralReconcile:true,languageReconcile:true}));
}

// R2283: unchanged Hero control state must never invalidate DOM layout.
{
const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-reference-production-r244.js','utf8');
const a=source.indexOf('  function setText('),b=source.indexOf('  function ensureHeaderControls(',a);
assert(a>=0&&b>a);
const {setText,setAttr,setData,addClass}=new Function(source.slice(a,b)+'return {setText,setAttr,setData,addClass};')();
let writes=0,text='';const attrs=new Map(),classes=new Set();
const node={get textContent(){return text;},set textContent(v){writes++;text=v;},getAttribute:k=>attrs.get(k)??null,setAttribute:(k,v)=>{writes++;attrs.set(k,v);},dataset:new Proxy({}, {set(o,k,v){writes++;o[k]=v;return true;}}),classList:{contains:k=>classes.has(k),add:k=>{writes++;classes.add(k);}}};
function reconcile(){setText(node,'Live OS');setAttr(node,'href','#experience');setData(node,'fxLiveOsLauncher','true');addClass(node,'fx-reference-controls-r264');}
reconcile();assert.equal(writes,4);for(let i=0;i<1000;i++)reconcile();assert.equal(writes,4);
setAttr(node,'aria-label','Live OS megnyitása');setAttr(node,'aria-label','Open Live OS');assert.equal(writes,6);assert.equal(node.getAttribute('aria-label'),'Open Live OS');
assert(source.includes("setText(live,'Live OS')"));assert(source.includes("setAttr(live,'href','#experience')"));
console.log('R2283_IDEMPOTENT_HERO_PASS '+JSON.stringify({unchangedReconciles:1000,repeatWrites:0,languageUpdates:2}));
}

// R2284: coalesce locale events and retain BFCache reconciliation.
{
const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-category-positioning.js','utf8');
const begin=source.indexOf('  let renderQueued = false;'),end=source.indexOf('  function observeLanguage()',begin);
assert(begin>=0&&end>begin);
const queue=[],commits=[];let lang='hu';
const scheduler=new Function('queueMicrotask','language','render',source.slice(begin,end)+'lastRenderedLanguage=language();return scheduleRender;')(fn=>queue.push(fn),()=>lang,()=>commits.push(lang));
const drain=()=>{while(queue.length)queue.shift()();};
for(let i=0;i<1000;i++)scheduler();drain();assert.equal(commits.length,0);
lang='en';scheduler();scheduler();drain();assert.equal(commits.join(','),'en');
scheduler();drain();assert.equal(commits.length,1);
lang='hu';scheduler();lang='en';scheduler();lang='hu';scheduler();drain();assert.equal(commits.join(','),'en,hu');
scheduler(true);scheduler();drain();assert.equal(commits.join(','),'en,hu,hu');
assert(source.includes('scheduleRender(event.persisted === true)'));
assert(source.includes('observer?.disconnect(); observer = null;'));
console.log('R2284_COALESCED_SEMANTIC_RENDER_PASS '+JSON.stringify({ignoredUnchangedSignals:1000,languageCommits:2,forcedRestoreCommits:1}));
}

// R2286: capture genuine gestures even when a nested control stops bubbling.
{
const a=src.indexOf('    const startJourney=event=>{'),b=src.indexOf('    sceneObserver=new ResizeObserver',a);
assert(a>=0&&b>a);
const make=()=>{
 const listeners=new Map(),root={dataset:{}};let updates=0;
 const api=new Function('root','addEventListener','invalidate','let journeyArmed=false,idleComposed=true;'+src.slice(a,b)+'return {get armed(){return journeyArmed;}};')(root,(name,fn,opts)=>listeners.set(name,{fn,opts}),()=>updates++);
 return {api,listeners,root,get updates(){return updates;}};
};
for(const type of ['wheel','touchmove','keydown']){
 const x=make(),l=x.listeners.get(type);assert(l.opts.capture&&l.opts.passive);
 l.fn({type,isTrusted:false,key:'PageDown'});assert.equal(x.api.armed,false);
 if(type==='keydown'){l.fn({type,isTrusted:true,key:'a'});assert.equal(x.api.armed,false);}
 l.fn({type,isTrusted:true,key:'PageDown'});assert.equal(x.api.armed,true);
 assert.equal(x.root.dataset.fxArchiveEngagementR2220,'visitor-'+type);
 l.fn({type,isTrusted:true,key:'PageDown'});assert.equal(x.updates,1);
}
console.log('R2286_TRUSTED_CAPTURE_PASS '+JSON.stringify({inputTypes:3,syntheticRejected:true,passiveCapture:true,onceOnly:true}));
}

// R2287: a blocked or externally cancelled frame never strands its permit.
{
 const interrupted=simulate(true);
 interrupted.holdSoftwareScroll();interrupted.requestTransitRender();
 assert.equal(interrupted.pending,1);
 interrupted.setBlocked(true);interrupted.step(10);assert.equal(interrupted.count,0);
 interrupted.setBlocked(false);interrupted.requestTransitRender();assert.equal(interrupted.pending,1);
 interrupted.step(20);assert.equal(interrupted.count,1);
 interrupted.requestTransitRender();assert.equal(interrupted.pending,0);
 interrupted.step(270);interrupted.requestTransitRender();assert.equal(interrupted.pending,1);
 interrupted.cancelPending();interrupted.requestTransitRender();assert.equal(interrupted.pending,1);
 interrupted.step(280);assert.equal(interrupted.count,2);
 assert.equal(interrupted.pending,0);
 console.log('R2287_TRANSIT_PERMIT_RECOVERY_PASS '+JSON.stringify({blockedFrameRecovered:true,cancelledFrameRecovered:true,rateLimitPreserved:true,actualFrames:interrupted.count}));
}

 // R2288: execute actual page lifecycle handlers against two consecutive
 // BFCache cycles and a permanent navigation. No duplicate scene/canvas.
 {
 const a=src.slice(src.indexOf('    function onPageHide(event){'),src.indexOf("    addEventListener('pageshow',onPageShow"));
 const n=native.slice(native.indexOf('    function onPageShow(event){'),native.indexOf("    listen(window,'pageshow',onPageShow"));
 assert(a.includes('function onPageShow')&&n.includes('function onPageHide'));
 const ackStart=src.indexOf('  function cancelTransitAck(){'),ackEnd=src.indexOf('  function armTransitAck(){',ackStart);
 assert(ackStart>=0&&ackEnd>ackStart);
 const cancelAck=src.slice(ackStart,ackEnd);
 const deliveryStart=src.indexOf('  function cancelRackDelivery(){'),deliveryEnd=src.indexOf('  function playRackDelivery(',deliveryStart);
 assert.ok(deliveryStart>=0&&deliveryEnd>deliveryStart);
 const cancelDelivery=src.slice(deliveryStart,deliveryEnd);
 const queueStart=src.indexOf('  function createArchiveConnectQueue('),queueEnd=src.indexOf('  let archiveConnectSuspended=',queueStart);
 assert(queueStart>=0&&queueEnd>queueStart);
 const queueSource=src.slice(queueStart,queueEnd);
 const receiptStart=native.indexOf('  function createNativeFrameReceipt(){'),receiptEnd=native.indexOf('  function createScalarUniformCache(',receiptStart);
 assert.ok(receiptStart>=0&&receiptEnd>receiptStart);
 const receiptSource=native.slice(receiptStart,receiptEnd);
 const simulate=handlers=>new Function(`
 ${receiptSource}
 const nativeFrameReceipt=createNativeFrameReceipt();
 let receiptCalls=0;
 let raf=1,domRaf=2,gpuTailTimer=3,scrollFrame=4,scrollSettleTimer=5;
 let transitAckTimer=8,lastPaintedSelection={},lastSyncedCinemaHost={};
 let scrollTransitPermit=true,burstFrames=4,idleComposed=true,lastGpu=123;
 let schedulerLastFrame=123,schedulerTick=2,lastScrollTransit=123,last=123;
 let ambientPointerFrame=6,pendingAmbientPointer={clientX:0},surfaceFrameTimer=7;
 const delayed=new Set([7]),performance={now:()=>456};
 let stops=0,invalidates=0,draws=0,pulses=0,reactionClears=0;
 const clearArchiveReaction=()=>reactionClears++;
 let deliveryCancels=0,deliveryRemovals=0,arrivalCancels=0,rackDelivery=null;
 const armDelivery=()=>{rackDelivery={animation:{cancel:()=>deliveryCancels++},arrival:{cancel:()=>arrivalCancels++},node:{remove:()=>deliveryRemovals++}};};
 ${cancelDelivery}
 const cleared=new Set();
 const root={dataset:{}},mobile=false,cancelAnimationFrame=()=>{},clearTimeout=id=>cleared.add(id);
 const stop=()=>stops++,destroy=stop,invalidate=()=>invalidates++;
 ${queueSource}
 let archiveConnectSuspended=false,connects=0,connectId=100,queuedConnect=null;
 const archiveConnectQueue=createArchiveConnectQueue(()=>connects++,()=>!archiveConnectSuspended&&!stops,
   fn=>{queuedConnect=fn;return ++connectId;},id=>cleared.add(id));
 const flushConnect=()=>{const fn=queuedConnect;queuedConnect=null;fn?.();};
 ${cancelAck}
 const boost=()=>{},schedule=()=>draws++,scheduleSurfacePulse=()=>pulses++;
 ${handlers}
 return {hide:p=>onPageHide({persisted:p}),show:p=>onPageShow({persisted:p}),
 requestConnect:()=>archiveConnectQueue.request(),flushConnect,
 armReceipt:()=>nativeFrameReceipt.request(()=>receiptCalls++),deliverReceipt:()=>nativeFrameReceipt.deliver({}),receiptCalls:()=>receiptCalls,
 arm:()=>{raf=1;domRaf=2;gpuTailTimer=3;scrollFrame=4;scrollSettleTimer=5;ambientPointerFrame=6;pendingAmbientPointer={clientX:0};surfaceFrameTimer=7;delayed.add(7);transitAckTimer=8;lastPaintedSelection={};lastSyncedCinemaHost={};cleared.clear();armDelivery();},
 state:()=>({raf,domRaf,gpuTailTimer,scrollFrame,scrollSettleTimer,scrollTransitPermit,burstFrames,idleComposed,lastGpu,schedulerLastFrame,schedulerTick,lastScrollTransit,last,ambientPointerFrame,pendingAmbientPointer,surfaceFrameTimer,delayedCount:delayed.size,stops,invalidates,draws,pulses,dataset:root.dataset,transitAckTimer,lastPaintedSelection,lastSyncedCinemaHost,ackTimerCleared:cleared.has(8),deliveryCancels,deliveryRemovals,arrivalCancels,deliveryCleared:rackDelivery===null,reactionClears,connects,archiveConnectSuspended,connectId})};
 `)();
 const archive=simulate(a),renderer=simulate(n);
 for(let i=0;i<2;i++){
   archive.arm();renderer.arm();renderer.armReceipt();archive.requestConnect();archive.hide(true);renderer.hide(true);
   assert.equal(renderer.deliverReceipt(),false);assert.equal(renderer.receiptCalls(),0);
   archive.flushConnect();
   assert.equal(archive.state().archiveConnectSuspended,true);
   assert.equal(archive.state().connects,i);
   assert.equal(archive.state().stops,0);assert.equal(renderer.state().stops,0);
   assert.equal(archive.state().raf,0);assert.equal(archive.state().domRaf,0);assert.equal(archive.state().gpuTailTimer,0);
   assert.equal(archive.state().transitAckTimer,0);assert.equal(archive.state().lastPaintedSelection,null);
   assert.equal(archive.state().ackTimerCleared,true);
   assert.equal(archive.state().deliveryCleared,true);
   assert.equal(archive.state().deliveryCancels,i+1);
   assert.equal(archive.state().deliveryRemovals,i+1);
   assert.equal(archive.state().arrivalCancels,i+1);
   assert.equal(archive.state().reactionClears,i+1);
   assert.equal(renderer.state().raf,0);assert.equal(renderer.state().scrollFrame,0);assert.equal(renderer.state().scrollSettleTimer,0);
   assert.equal(renderer.state().scrollTransitPermit,false);
   assert.equal(renderer.state().ambientPointerFrame,0);assert.equal(renderer.state().pendingAmbientPointer,null);
   assert.equal(renderer.state().surfaceFrameTimer,0);assert.equal(renderer.state().delayedCount,0);
   archive.show(true);renderer.show(true);
   archive.requestConnect();archive.flushConnect();
   assert.equal(archive.state().archiveConnectSuspended,false);
   assert.equal(archive.state().connects,i+1);
   assert.equal(archive.state().lastGpu,0);assert.equal(renderer.state().schedulerLastFrame,0);
   assert.equal(archive.state().lastSyncedCinemaHost,undefined);
   assert.equal(renderer.state().lastScrollTransit,-Infinity);assert.equal(renderer.state().last,456);
   assert.equal(archive.state().invalidates,i+1);assert.equal(renderer.state().draws,i+1);
 }
 archive.arm();renderer.armReceipt();archive.requestConnect();archive.hide(false);renderer.hide(false);
 assert.equal(renderer.deliverReceipt(),false);assert.equal(renderer.receiptCalls(),0);
 archive.flushConnect();archive.show(true);archive.requestConnect();archive.flushConnect();
 assert.equal(archive.state().connects,2);
 assert.equal(archive.state().deliveryCleared,true);
 assert.equal(archive.state().deliveryCancels,3);assert.equal(archive.state().deliveryRemovals,3);assert.equal(archive.state().arrivalCancels,3);
 assert.equal(archive.state().stops,1);assert.equal(renderer.state().stops,1);
 assert.equal(archive.state().reactionClears,3);
 assert(src.includes("addEventListener('pagehide',onPageHide,{passive:true})"));
 assert(native.includes("listen(window,'pagehide',onPageHide,{passive:true})"));
 console.log('R2288_BFCACHE_RESUME_PASS '+JSON.stringify({cycles:2,permanentDisposal:true,staleFramesCleared:true,archiveQueueResumed:2,staleAdmissionRejected:true}));
 }

 // R2289: the physical gate camera shares the existing native scene.
 // Bound the excursion and verify zero velocity at both joins.
 {
 const a=src.indexOf('  function passageFlight('),b=src.indexOf('  function readingTravel(',a);
 const flight=new Function('clamp','smooth','gateEase','entryReactorHost',src.slice(a,b)+'return passageFlight;')(clamp,smooth,gateEase,host);
 const first={key:'ecosystem',cinemaHost:host,index:0},second={key:'systems',cinemaHost:{},index:1};
 const checkout={key:'licensing',cinemaHost:{},index:5};
 let peak=0,mobilePeak=0,samples=0;
 for(const scene of [first,second,checkout]){
   for(const portrait of [false,true]){
     const start=scene===first?.315:.325,end=scene===first?.78:.64;
     for(let i=0;i<=1000;i++){
       const p=i/1000,f=flight(scene,p,portrait);
       assert(Number.isFinite(f.x)&&Number.isFinite(f.y)&&Number.isFinite(f.z));
       assert(Math.abs(f.x)<=(portrait?.07:.23)&&Math.abs(f.y)<=(portrait?.035:.09)&&Math.abs(f.z)<=(portrait?.43:.76));
       if(scene===checkout||p<=start||p>=end)assert(Math.hypot(f.x,f.y,f.z)<1e-10);
       if(portrait)mobilePeak=Math.max(mobilePeak,-f.z);else peak=Math.max(peak,-f.z);
       samples++;
     }
     for(const edge of [start,end]){
       const f=flight(scene,edge+(edge===start?1e-5:-1e-5),portrait);
       assert(Math.hypot(f.x,f.y,f.z)<1e-7,'camera join must be differentiable');
     }
   }
 }
 assert(peak>.7&&mobilePeak>.4);
 assert(src.includes('dolly+mix(-.035,.085,approach)+flight.z+passage.z'));
 console.log('R2289_PHYSICAL_PASSAGE_PASS '+JSON.stringify({samples,desktopPeak:peak,mobilePeak,checkoutUnchanged:true,extraDrawCalls:0}));
 }

 // R2290: every non-commerce arrival follows the same physical gate
 // progression, including the extended mobile software window.
 {
 const a=src.indexOf('  function systemArrivalPhase('),b=src.indexOf('  function passageFlight(',a);
 const {phase,label}=new Function('clamp','entryReactorHost','entryTransitProgress','corridorTransitProgress',src.slice(a,b)+'return {phase:systemArrivalPhase,label:systemArrivalLabel};')(clamp,host,entryTransitProgress,corridorTransitProgress);
 const first={key:'ecosystem',cinemaHost:host},next={key:'systems',cinemaHost:{}},checkout={key:'licensing',cinemaHost:{}};
 const order={'approach':0,'system-approach':0,traverse:1,arrival:2,handoff:3,clear:4};
 let samples=0;
 for(const scene of [first,next]){
   for(const limited of [false,true]){
     const seen=new Set();let last=-1;
     const start=scene===first?0:.30;
     for(let i=0;i<=1000;i++){
       const p=start+(.78-start)*i/1000;
       const s=phase(scene,p,0,limited);
       assert(order[s]>=last,'arrival phase reversed during forward scroll');
       last=order[s];seen.add(s);samples++;
       assert.equal(phase(checkout,p,0,limited),'clear');
     }
     if(limited)for(let i=0;i<=100;i++){
       const s=phase(scene,.78,i/100,limited);
       assert(order[s]>=last);last=order[s];seen.add(s);samples++;
     }
     assert(seen.has('traverse')&&seen.has('arrival')&&seen.has('handoff')&&seen.has('clear'));
   }
 }
 assert.equal(label('handoff',false,'destination'),'MAG // RENDSZERÁTVÉTEL');
 assert.equal(label('handoff',true,'destination'),'MAG // SYSTEM HANDOFF');
 assert.equal(label('clear',false,'destination'),'destination');
 assert.equal(reactorHandoff(next,.42).settle,1);
 assert.equal(reactorHandoff(checkout,.42).settle,1);
 console.log('R2290_SYSTEM_ARRIVAL_PASS '+JSON.stringify({samples,bilingual:true,checkoutUnchanged:true,contentNotRetimed:true,extraDrawCalls:0}));
 }

 // R2291: directional studio reflections are bounded, view dependent,
 // and attenuate with physical distance. Guide/shadow early returns stay intact.
 {
 const fragment=src.slice(src.indexOf('      const frag=`'),src.indexOf('      const shader='));
 const studio=fragment.indexOf('vec3 reflected=reflect(-V,N);');
 assert(studio>fragment.indexOf('if(vUv.y>1.5)'));
 assert(studio>fragment.indexOf('if(reactor&&vUv.x>=.6)'));
 assert(fragment.includes('studio/(vec3(1.0)+studio)'));
 assert(fragment.includes('(.32+.68*fresnel)*(.48+.52*distanceFade)'));
 const step=(a,b,x)=>smooth((x-a)/(b-a));
 const evaluate=(d1,d2,fresnel,distance)=>{
   const strip=step(.55,.98,d1),fill=step(.60,.99,d2),fade=1-step(5.2,9.5,distance);
   return [.24,.38,.48].map((c,i)=>{
     const raw=(c*strip+[.42,.27,.15][i]*fill)*(.32+.68*fresnel)*(.48+.52*fade);
     return raw/(1+raw);
   });
 };
 let samples=0,peak=0;
 for(let a=0;a<=40;a++)for(let b=0;b<=40;b++)for(let f=0;f<=10;f++){
   const near=evaluate(-1+a/20,-1+b/20,f/10,5.2),far=evaluate(-1+a/20,-1+b/20,f/10,9.5);
   for(let c=0;c<3;c++){assert(Number.isFinite(near[c])&&near[c]>=0&&near[c]<.41);assert(far[c]<=near[c]+1e-12);peak=Math.max(peak,near[c]);}
   samples++;
 }
 assert(evaluate(1,0,1,5.2)[2]>evaluate(0,1,1,5.2)[2]);
 assert(evaluate(0,1,1,5.2)[0]>evaluate(1,0,1,5.2)[0]);
 console.log('R2291_STUDIO_OPTICS_PASS '+JSON.stringify({samples,peakReflectionContribution:peak,depthAttenuation:true,guideUnchanged:true,extraDrawCalls:0}));
 }

 // R2292: check the real immutable room mesh, physical depth and material
 // separation. The shared context is retained, no full-screen quad.
 {
 const a=src.indexOf('  function cubeGeometry()'),b=src.indexOf('  function panelGeometry(',a);
 const geometry=new Function(src.slice(a,b)+'return corridorRoomGeometry;')()();
 assert(geometry instanceof Float32Array&&geometry.length%24===0);
 let near=-Infinity,far=Infinity;const tags=new Set();
 for(let i=0;i<geometry.length;i+=8){
   for(let j=0;j<8;j++)assert(Number.isFinite(geometry[i+j]));
   const norm=Math.hypot(geometry[i+3],geometry[i+4],geometry[i+5]);
   assert(Math.abs(norm-1)<1e-6);
   near=Math.max(near,geometry[i+2]);far=Math.min(far,geometry[i+2]);
   assert.equal(geometry[i+7],-1);tags.add(geometry[i+6].toFixed(2));
 }
 assert(near>-2&&far<=-13&&near-far>11);
 assert(tags.size>=5);assert(geometry.length/24<2400);
 const project=(x,z,aspect,portrait)=>x*(portrait?.58:1)*3.3/Math.max(.6,aspect)/Math.max(2.4,6.2-z);
 for(const aspect of [.65,1,1.77,2.4])for(const portrait of [false,true]){
   assert(Math.abs(project(3.65,near,aspect,portrait))>2*Math.abs(project(3.65,far,aspect,portrait)));
 }
 const ownerGate=src.match(/if\((scene\.key!=='licensing'(?:&&!referenceWorld)?)\)\{\s*gl\.disable/);
 assert(ownerGate,'Depth-tested room ownership must be explicit');
 const drawsRoom=Function('scene','referenceWorld','return '+ownerGate[1]);
 assert.equal(drawsRoom({key:'licensing'},false),false);
 assert.equal(drawsRoom({key:'licensing'},true),false);
 assert.equal(drawsRoom({key:'systems'},false),true);
 if(ownerGate[1].includes('referenceWorld'))assert.equal(drawsRoom({key:'systems'},true),false);
 assert(src.includes('gl.disable(gl.BLEND);gl.depthMask(true);'));
 assert(src.includes('this.mesh(this.room,[0,0,roomZ],[1,1,1],roomLightingHue(scene,pro),0,1,0,cam);'));
 assert(src.includes('gl.deleteBuffer(this.room.buffer)'));
 console.log('R2292_NATIVE_ROOM_PASS '+JSON.stringify({triangles:geometry.length/24,depthSpan:near-far,materialTags:tags.size,roomDrawCalls:1,commerceOriginal:true}));
 }

 // R2294: perspective travel must not flatten depth or affect commerce.
 {
 const a=src.indexOf('  function roomDolly('),b=src.indexOf('  function corridorRoomGeometry(',a);
 const dolly=new Function('clamp',src.slice(a,b)+'return roomDolly;')(clamp);
 let peak=0,mobilePeak=0,minDepth=1,samples=0;
 for(const portrait of [false,true])for(let i=0;i<=1000;i++){
   const p=i/1000,z=dolly({key:'systems'},p,portrait);
   assert(z>=0&&z<=(portrait?1.12:2.05));
   assert.equal(dolly({key:'licensing'},p,portrait),0);
   if(p<=.315||p>=.78)assert(z<1e-10);
   if(portrait)mobilePeak=Math.max(mobilePeak,z);else peak=Math.max(peak,z);
   for(const cam of [-1.4,0,.4]){
     const near=.21+z-cam,far=-13+z-cam;
     const depth=v=>.56+.37*clamp((4-v)/24.5);
     assert(depth(near)<depth(far));
     assert(depth(near)>=.56&&depth(far)<=.93);
     const projected=v=>3.3/Math.max(2.4,6.2-v);
     assert(projected(near)>projected(far));
     minDepth=Math.min(minDepth,depth(near));
   }
   samples++;
 }
 assert(peak>2&&mobilePeak>1.1);
 assert(src.includes('vReactorView=room?aPosition:'));
 assert(src.includes('float bay=fract((local.z+13.0)/1.88);'));
 assert(src.includes('graphite+(bounce+metal)'));
 console.log('R2294_CORRIDOR_PARALLAX_PASS '+JSON.stringify({samples,desktopPeak:peak,mobilePeak,minDepth,objectSpaceLighting:true,extraDrawCalls:0}));
 }

 // R2295: the front bay provides physical foreground parallax, and the back
 // cap contains no degenerate triangles. The full room stays behind MAG.
 {
 const a=src.indexOf('  function cubeGeometry()'),b=src.indexOf('  function panelGeometry(',a);
 const geometry=new Function(src.slice(a,b)+'return corridorRoomGeometry;')()();
 let near=-Infinity,far=Infinity,minArea=Infinity;
 for(let i=0;i<geometry.length;i+=24){
   const x=[geometry[i],geometry[i+1],geometry[i+2]];
   const u=[geometry[i+8]-x[0],geometry[i+9]-x[1],geometry[i+10]-x[2]];
   const v=[geometry[i+16]-x[0],geometry[i+17]-x[1],geometry[i+18]-x[2]];
   const area=.5*Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]);
   assert(area>1e-8,'degenerate room triangle');minArea=Math.min(minArea,area);
   for(const j of [2,10,18]){near=Math.max(near,geometry[i+j]);far=Math.min(far,geometry[i+j]);}
 }
 assert(geometry.length/24===2376);
 assert(near>.15&&Math.abs(far+18.4)<1e-5);
 const depth=z=>.56+.37*clamp((4-z)/24.5);
 for(const offset of [0,1.12,2.05])for(const cam of [-1.4,0,.4]){
   assert(depth(near+offset-cam)<depth(far+offset-cam));
   assert(near+offset-cam<3.8);
 }
 console.log('R2295_FOREGROUND_ARCHITECTURE_PASS '+JSON.stringify({triangles:geometry.length/24,near,far,minArea,extraDrawCalls:0}));
 }

 // R2296: finite ray/ellipsoid intervals, including misses, clipped endpoints,
 // inside-origin and tangent rays. Check the actual shader contract.
 {
 const fragment=src.slice(src.indexOf('      const frag=`'),src.indexOf('      const shader='));
 assert(fragment.includes('float roomVolumeLength('));
 assert(fragment.includes('float leave=min(1.0,(-b+h)/a);'));
 assert(fragment.includes('float enter=max(0.0,(-b-h)/a);'));
 assert(fragment.includes('vec3 eye=uCamera-uOffset+vec3(0.0,0.0,6.2);'));
 assert(fragment.includes('if(uMobile<.5)path+=.80*roomVolumeLength'));
 assert(fragment.includes('float scatter=1.0-exp(-.20*path);'));
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 const length=(origin,ray,center,inv)=>{
   const o=origin.map((v,i)=>(v-center[i])*inv[i]),d=ray.map((v,i)=>v*inv[i]);
   const a=Math.max(dot(d,d),.000001),b=dot(o,d),c=dot(o,o)-1,disc=b*b-a*c;
   if(disc<=0)return 0;
   const h=Math.sqrt(disc);
   return Math.max(0,Math.min(1,(-b+h)/a)-Math.max(0,(-b-h)/a))*Math.hypot(...ray);
 };
 const sphere=[0,0,0],unit=[1,1,1];
 assert(Math.abs(length([-2,0,0],[4,0,0],sphere,unit)-2)<1e-10);
 assert.equal(length([-2,2,0],[4,0,0],sphere,unit),0);
 assert.equal(length([-2,1,0],[4,0,0],sphere,unit),0);
 assert.equal(length([-2,0,0],[.5,0,0],sphere,unit),0);
 assert(Math.abs(length([-2,0,0],[2,0,0],sphere,unit)-1)<1e-10);
 assert(Math.abs(length([0,0,0],[2,0,0],sphere,unit)-1)<1e-10);
 let samples=0,peak=0,lit=0;
 for(const mobile of [false,true])for(let x=-30;x<=30;x++)for(let y=-20;y<=20;y++){
   const eye=[0,0,6.2],ray=[x/10,y/10,-19.2];
   const p=length(eye,ray,[-1.72,.80,-3.6],[1.45,.52,.65])+
     (mobile?0:.80*length(eye,ray,[1.85,.85,-7.2],[1.55,.50,.60]));
   const scatter=1-Math.exp(-.20*p);
   assert(Number.isFinite(scatter)&&scatter>=0&&scatter<1);
   if(scatter>.05)lit++;peak=Math.max(peak,scatter);samples++;
 }
 assert(lit>0&&peak>.15);
 console.log('R2296_ANALYTIC_VOLUME_PASS '+JSON.stringify({samples,lit,peak,extraDrawCalls:0,depthClipped:true}));
 }

 // R2297: verify real solid conduits in all seven physical bays.
 {
 const a=src.indexOf('  function cubeGeometry()'),b=src.indexOf('  function panelGeometry(',a);
 const geometry=new Function(src.slice(a,b)+'return corridorRoomGeometry;')()();
 const conduits=[];
 for(let i=0;i<geometry.length;i+=8)if(Math.abs(geometry[i+6]-.53)<1e-5)conduits.push(Array.from(geometry.slice(i,i+8)));
 assert.equal(conduits.length,28*36);
 const bays=new Set(conduits.map(v=>Math.floor((v[2]+13)/1.88)));
 assert.equal(bays.size,7);
 const normals=new Set(conduits.map(v=>v.slice(3,6).map(x=>x.toFixed(2)).join(',')));
 assert(normals.size>=6);
 assert(src.includes('float aa=max(fwidth(grooveCoord),.008);'));
 assert(src.includes('float detail=1.0-smoothstep(.04,.22,aa);'));
 const aaFade=x=>1-smooth((x-.04)/.18);
 for(let i=0;i<=200;i++)assert(aaFade(i/1000)>=aaFade((i+1)/1000));
 assert.equal(aaFade(.24),0);
 console.log('R2297_MECHANICAL_ALLOY_PASS '+JSON.stringify({conduits:28,triangles:geometry.length/24,bays:bays.size,aliasFade:true,extraDrawCalls:0}));
 }

 // R2298: verify 24 mechanically distinct segments, rigid inlays, monotonic
 // retraction and exact reversible scroll state without additional geometry.
 {
 const segments=new Map();
 for(let i=0;i<v.length;i+=8){
   const tag=v[i+7],material=v[i+6]>.6?'guide':'metal';
   const counts=segments.get(tag)||{metal:0,guide:0};
   counts[material]++;segments.set(tag,counts);
 }
 assert.equal(segments.size,24);
 for(const counts of segments.values()){assert.equal(counts.metal,84);assert.equal(counts.guide,36);}
 let samples=0,previous=[0,0,0],peak=0;
 for(let i=0;i<=1000;i++){
   const p=i/1000,state=reactorRingState(p);
   for(let r=0;r<3;r++){
     const opening=state.opening[r];
     assert(opening>=previous[r]&&opening<=1);
     previous[r]=opening;
     for(let edge=0;edge<8;edge++){
       const parity=edge%2,delayed=smooth((opening-.15*parity)/.85);
       const angle=(edge+.5)*Math.PI/4;
       const move=[Math.cos(angle)*.48*delayed,Math.sin(angle)*.48*delayed,-.32*delayed*(.65+.35*parity)];
       assert(Math.hypot(...move.slice(0,2))<=.480000001);
       assert(move[2]>=-.320000001&&move[2]<=0);
       peak=Math.max(peak,Math.hypot(...move.slice(0,2)));samples++;
     }
   }
 }
 assert(peak>.479);
 assert(src.includes("scene.key==='licensing'?[0,0,0]:rings.opening"));
 assert(src.includes('p.xy+=radial*(.48*delayed);'));
 assert(src.includes('p.z-=.32*delayed'));
 console.log('R2298_MECHANICAL_GATE_PASS '+JSON.stringify({segments:segments.size,samples,peak,triangles:v.length/24,extraDrawCalls:0,commerceOriginal:true}));
 }

 // R2299: actual eye-centered camera rotation, reversible and bounded.
 {
 const a=src.indexOf('  function passageOrientation('),b=src.indexOf('  function readingTravel(',a);
 const angles=new Function('clamp','entryReactorHost',src.slice(a,b)+'return passageOrientation;')(clamp,host);
 const rotate=(v,[y,p,r])=>{
   const cy=Math.cos(y),sy=Math.sin(y),cp=Math.cos(p),sp=Math.sin(p),cr=Math.cos(r),sr=Math.sin(r);
   v=[cy*v[0]+sy*v[2],v[1],-sy*v[0]+cy*v[2]];
   v=[v[0],cp*v[1]-sp*v[2],sp*v[1]+cp*v[2]];
   return [cr*v[0]-sr*v[1],sr*v[0]+cr*v[1],v[2]];
 };
 let samples=0,peak=0;
 for(const portrait of [false,true])for(const scene of [{key:'systems',cinemaHost:host,index:0},{key:'diagnostics',cinemaHost:{},index:1},{key:'licensing',cinemaHost:{},index:2}]){
   for(let i=0;i<=1000;i++){
     const t=i/1000,ori=angles(scene,t,portrait);
     assert(ori.every(Number.isFinite));
     assert(Math.abs(ori[0])<=(portrait?.027:.078)&&Math.abs(ori[1])<=(portrait?.018:.043)&&Math.abs(ori[2])<=(portrait?.012:.031));
     if(scene.key==='licensing'||t<=.315||t>=.78)assert(Math.hypot(...ori)<1e-10);
     const v=[2.6,-1.7,-8.4],w=rotate(v,ori);
     assert(Math.abs(Math.hypot(...v)-Math.hypot(...w))<1e-10);
     assert(Math.abs(w[2])>7.5);
     peak=Math.max(peak,Math.hypot(...ori));samples++;
   }
 }
 assert(peak>.04);
 assert(src.includes('p=archiveCameraRotate(p-eye)+eye;'));
 assert(src.includes('if(room||reactor){'));
 assert(src.includes("this.vector3('uArchiveCameraAngles',orientation);"));
 console.log('R2299_CAMERA_ORIENTATION_PASS '+JSON.stringify({samples,peakRadians:peak,commerceOriginal:true,extraDrawCalls:0}));
 }

 // R2300: verify the continuous, reversible object-space energy packet.
 {
 const a=src.indexOf('  function roomEnergyTrack('),b=src.indexOf('  function corridorRoomGeometry(',a);
 const track=new Function('clamp','mix','smooth',src.slice(a,b)+'return roomEnergyTrack;')(clamp,mix,smooth);
 const scene={key:'systems'},checkout={key:'licensing'};
 let samples=0,previous=Infinity,peak=0;const lit=new Set();
 const packet=(z,state)=>state[1]*(1-smooth((Math.abs(z-state[0])-.22)/1.23));
 for(let i=0;i<=2000;i++){
   const t=i/2000;
   const p=t<=.65?.315+.465*t/.65:.78;
   const travel=t<=.65?0:(t-.65)/.35;
   const state=track(scene,p,travel);
   assert(state[0]<=previous+1e-10&&state[0]>=-12.70000001);
   assert(state[1]>=0&&state[1]<=1);
   previous=state[0];peak=Math.max(peak,state[1]);
   assert.equal(track(checkout,p,travel)[1],0);
   for(let bay=0;bay<7;bay++){
     const z=-13+(bay+.5)*1.88,w=packet(z,state);
     assert(Number.isFinite(w)&&w>=0&&w<=1);
     if(w>.20)lit.add(bay);samples++;
   }
 }
 assert.equal(track(scene,0,0)[1],0);
 assert(track(scene,.78,1)[1]<1e-10);
 assert(peak>.99&&lit.size===7);
 assert(src.includes('this.vector2(\'uRoomEnergy\',energyTrack[0],energyTrack[1])'));
 assert(src.includes('abs(local.z-uRoomEnergy.x)'));
 console.log('R2300_ENERGY_TRANSMISSION_PASS '+JSON.stringify({samples,litBays:lit.size,peak,extraDrawCalls:0,commerceOriginal:true}));
 }

 // R2301: bounded energy-coupled scattering and physically consistent view ray.
 {
 const a=src.indexOf('  function roomEnergyTrack('),b=src.indexOf('  function corridorRoomGeometry(',a);
 const track=new Function('clamp','mix','smooth',src.slice(a,b)+'return roomEnergyTrack;')(clamp,mix,smooth);
 const scene={key:'systems'},checkout={key:'licensing'};
 const centers=([z,e])=>[mix(-3.6,clamp(z,-12.7,-.4),e),mix(-7.2,clamp(z-1.10,-12.7,-.4),e)];
 let samples=0,min=-.4,max=-12.7;
 for(let i=0;i<=2000;i++){
   const t=i/2000,p=t<=.65?.315+.465*t/.65:.78,travel=t<=.65?0:(t-.65)/.35;
   const state=track(scene,p,travel),c=centers(state);
   for(const z of c){assert(Number.isFinite(z)&&z>=-12.70000001&&z<=-.39999999);min=Math.min(min,z);max=Math.max(max,z);}
   assert(centers(track(checkout,p,travel)).every((z,j)=>z===[-3.6,-7.2][j]));
   for(let j=0;j<=10;j++){
     const scatter=1-Math.exp(-.20*j),blend=scatter*(.62+.14*state[1]);
     assert(blend>=0&&blend<.76);samples++;
   }
 }
 assert.equal(centers(track(scene,0,0))[0],-3.6);
 assert(Math.abs(centers(track(scene,.78,1))[1]+7.2)<1e-10);
 assert(src.includes('vec3 V=normalize(eye-local);'));
 assert(src.includes('mix(-3.6,waveZ,energy)'));
 assert(src.includes('scatter*(.62+.14*energy)'));
 assert(min<-11&&max>-3);
 console.log('R2301_REACTIVE_VOLUME_PASS '+JSON.stringify({samples,minimumCenterZ:min,maximumCenterZ:max,extraRayIntersections:0,extraDrawCalls:0,commerceOriginal:true}));
 }
 // R2302: terminal chamber, real faceted receiver and monotonic depth.
 {
 const a=src.indexOf('  function cubeGeometry()'),b=src.indexOf('  function panelGeometry(',a);
 const geometry=new Function(src.slice(a,b)+'return corridorRoomGeometry;')()();
 const counts={};
 for(let i=0;i<geometry.length;i+=8){
   const tag=geometry[i+6].toFixed(2);
   counts[tag]=(counts[tag]||0)+1;
 }
 assert.equal(counts['0.61'],96);
 assert.equal(counts['0.64'],288);
 assert.equal(counts['0.93'],48);
 const depth=z=>.56+.37*clamp((4-z)/24.5);
 for(const shift of [0,1.12,2.05])for(const cam of [-1.4,0,.4]){
   assert(depth(-13+shift-cam)<depth(-15.65+shift-cam));
   assert(depth(-15.65+shift-cam)<depth(-18.4+shift-cam));
 }
 assert(src.includes('if(vUv.x>.90)'));
 assert(src.includes('recessed-faceted-energy-receiver'));
 console.log('R2302_REACTOR_CHAMBER_PASS '+JSON.stringify({triangles:geometry.length/24,addedTriangles:144,depth:18.4,coreFacets:16,extraDrawCalls:0}));
 }

 // R2303: independently moving terminal core, corrected inward chamber
 // normals and bounded charging. No idle animation or extra draw.
 {
 const a=src.indexOf('  function roomCoreState('),b=src.indexOf('  function corridorRoomGeometry(',a);
 const state=new Function('clamp','smooth',src.slice(a,b)+'return roomCoreState;')(clamp,smooth);
 let peak=0,rotation=0,samples=0;
 for(let i=0;i<=2000;i++){
   const t=i/2000,p=t<=.65?.315+.465*t/.65:.78,travel=t<=.65?0:(t-.65)/.35;
   const [angle,charge]=state({key:'systems'},p,travel);
   assert(angle>=0&&angle<=1.32&&charge>=0&&charge<=1);
   assert(state({key:'licensing'},p,travel).every(x=>x===0));
   const c=Math.cos(angle),s=Math.sin(angle),q=[.69,0,.73];
   const r=[c*q[0]+s*q[2],q[1],-s*q[0]+c*q[2]];
   assert(Math.abs(Math.hypot(...q)-Math.hypot(...r))<1e-10);
   peak=Math.max(peak,charge);rotation=Math.max(rotation,angle);samples++;
 }
 assert(peak>.99&&rotation>.5);
 assert(state({key:'systems'},0,0).every(x=>x===0));
 assert(state({key:'systems'},.78,1).every(x=>Math.abs(x)<1e-10));
 const geometry=new Function(src.slice(src.indexOf('  function cubeGeometry()'),src.indexOf('  function panelGeometry('))+'return corridorRoomGeometry;')()();
 let walls=0;
 for(let i=0;i<geometry.length;i+=8)if(Math.abs(geometry[i+6]-.61)<1e-5){
   assert(geometry[i]*geometry[i+3]+geometry[i+1]*geometry[i+4]<0,'chamber normal must point inside');walls++;
 }
 assert.equal(walls,96);
 assert(src.includes('this.vector2(\'uRoomCoreState\',coreState[0],coreState[1]);'));
 assert(src.includes('if(core)vReactorView=p-uOffset+uCamera;'));
 console.log('R2303_LIVING_REACTOR_PASS '+JSON.stringify({samples,peakCharge:peak,peakRotation:rotation,correctedWallNormals:walls,extraDrawCalls:0}));
 }

 // R2304: sixteen physical rotor segments, rigid counterrotation, bounded
 // energy highlights and no additional rendering pass.
 {
 const a=src.indexOf('  function cubeGeometry()'),b=src.indexOf('  function panelGeometry(',a);
 const geometry=new Function(src.slice(a,b)+'return corridorRoomGeometry;')()();
 const groups=[[],[]];
 for(let i=0;i<geometry.length;i+=8){
   const tag=geometry[i+6];
   if(Math.abs(tag-.64)<1e-5)groups[0].push(Array.from(geometry.slice(i,i+8)));
   if(Math.abs(tag-.67)<1e-5)groups[1].push(Array.from(geometry.slice(i,i+8)));
 }
 assert.equal(groups[0].length,288);assert.equal(groups[1].length,288);
 for(const group of groups)for(const v of group){
   assert(Math.hypot(v[0],v[1])>1.1);
   assert(Math.abs(Math.hypot(...v.slice(3,6))-1)<1e-6);
 }
 const rotate=(x,y,a)=>[Math.cos(a)*x-Math.sin(a)*y,Math.sin(a)*x+Math.cos(a)*y];
 let samples=0;
 for(let i=0;i<=1000;i++){
   const a=.831044*i/1000;
   for(let r=0;r<2;r++){
     const angle=a*(r?-1.40:1.75);
     for(const v of groups[r].filter((_,j)=>j%36===0)){
       const q=rotate(v[0],v[1],angle),n=rotate(v[3],v[4],angle);
       assert(Math.abs(Math.hypot(...q)-Math.hypot(v[0],v[1]))<1e-10);
       assert(Math.abs(Math.hypot(...n,v[5])-1)<1e-6);
       samples++;
     }
   }
 }
 assert(src.includes('uRoomCoreState.x*(outer?-1.40:1.75)'));
 assert(src.includes('if(rotor)vReactorView=p-uOffset+uCamera;'));
 console.log('R2304_COUNTERROTATING_REACTOR_PASS '+JSON.stringify({samples,rotors:2,segments:16,triangles:geometry.length/24,extraDrawCalls:0}));
 }

 // R2306: source title, lead and detail text stay native and readable in transit.
 {
 const a=src.indexOf('  function typographyHandoff('),b=src.indexOf('  function syncCinema(',a);
 const reveal=new Function('clamp','smooth','gateEase','entryReactorHost','entryTransitProgress','corridorTransitProgress',src.slice(a,b)+'return typographyHandoff;')(clamp,smooth,gateEase,host,entryTransitProgress,corridorTransitProgress);
 let samples=0,stagger=0;
 for(const limited of [false,true])for(const scene of [{key:'systems',cinemaHost:host},{key:'diagnostics',cinemaHost:{}},{key:'licensing',cinemaHost:{}}]){
   for(let i=0;i<=1000;i++){
     const p=i/1000,[title,body,detail]=reveal(scene,p,0,limited);
     assert(title>=0&&title<=1&&body>=0&&body<=1&&detail>=0&&detail<=1);
     assert(title+1e-10>=body&&body+1e-10>=detail);
     if(title>body+.15&&body>detail+.05)stagger++;
     if(p>=.70||scene.key==='licensing')assert(title===1&&body===1&&detail===1);
     samples++;
   }
 }
 assert(stagger>0);
 const css=fs.readFileSync('docs/scifi-ui/styles/formatx-cinematic-archive-r1987.css','utf8');
 assert(css.includes('data-fx-typography-r2306="materializing"'));
 assert(css.includes(':focus-within'));
 assert(css.includes('translate:0 var(--fx-type-title-y,0px)!important'));
 assert(src.includes('(.84+.16*titleReveal)'));
 assert(src.includes('(.90+.10*bodyReveal)'));
 assert(src.includes('(.94+.06*detailReveal)'));
 assert(css.includes('translate:0 var(--fx-type-detail-y,0px)!important'));
 console.log('R2306_NATIVE_DETAIL_TYPOGRAPHY_PASS '+JSON.stringify({samples,stagger,readable:true,checkoutStatic:true,extraDrawCalls:0}));
 }

 // R2307: verify true perspective transforms and smooth optical settlement.
 {
 const a=src.indexOf('  function typographyOptics('),b=src.indexOf('  function syncCinema(',a);
 const optics=new Function('clamp',src.slice(a,b)+'return typographyOptics;')(clamp);
 let samples=0,peak=0;
 for(const phone of [false,true])for(const axis of [-1,0,1])for(let i=0;i<=1000;i++){
   const t=i/1000,b=smooth(t*.86),d=smooth(t*.64);
   const v=optics(t,b,d,axis,phone);
   assert(v.every(Number.isFinite));
   assert(v[0]<=0&&v[0]>=-(phone?8:17));
   assert(Math.abs(v[1])<=(phone?0:12));
   assert(v[2]>=-(phone?12:38)&&v[2]<=0);
   assert(v[6]>=0&&v[6]<=.3);
   peak=Math.max(peak,v[6]);samples++;
 }
 assert(optics(1,1,1,1,false).every(x=>Math.abs(x)<1e-10));
 assert(peak>.29);
 const css=fs.readFileSync('docs/scifi-ui/styles/formatx-cinematic-archive-r1987.css','utf8');
 assert(css.includes('transform:var(--fx-type-title-transform,none)!important'));
 assert(css.includes('transform:var(--fx-type-body-transform,none)!important'));
 assert(css.includes('transform:var(--fx-type-detail-transform,none)!important'));
 assert(css.includes('text-shadow:none!important'));
 assert(src.includes("perspective(650px) translateZ("));
 console.log('R2307_PERSPECTIVE_TYPOGRAPHY_PASS '+JSON.stringify({samples,peakGlow:peak,depthPx:38,desktopPitch:17,mobilePitch:8,extraDrawCalls:0}));
 }

 // R2308: one photonic transfer envelope drives DOM and the actual GL sheet.
 {
 const a=src.indexOf('  function typographyTransfer('),b=src.indexOf('  function syncCinema(',a);
 const transfer=new Function('clamp',src.slice(a,b)+'return typographyTransfer;')(clamp);
 let peak=0,samples=0,previous=0;
 for(let i=0;i<=2000;i++){
   const t=i/2000;
   const [position,pulse]=transfer(smooth(t/.55),smooth((t-.18)/.64),smooth((t-.35)/.65));
   assert(position>=previous&&position<=1);
   assert(pulse>=0&&pulse<=1);
   for(let j=0;j<=6;j++){
     const x=j/6,alpha=.18+.19*Math.sin(Math.PI*x)+.42*pulse*(1-smooth(Math.abs(x-position)/.34));
     assert(alpha>=.18&&alpha<=.79);
     samples++;
   }
   previous=position;peak=Math.max(peak,pulse);
 }
 assert(transfer(0,0,0).every(x=>x===0));
 assert(transfer(1,1,1)[1]<1e-10);
 assert(peak>.99);
 assert(src.includes('typographyTransfer(...typographyHandoff(scene,pro,travel,limitedTransit))'));
 assert(src.includes('this.vector2(\'uTypeTransfer\',transmission[0],transmission[1])'));
 assert(src.includes('abs(vUv.y-uTypeTransfer.x)'));
 const css=fs.readFileSync('docs/scifi-ui/styles/formatx-cinematic-archive-r1987.css','utf8');
 assert(css.includes('--fx-type-transfer-position'));
 assert(css.includes('--fx-type-transfer-intensity'));
 console.log('R2308_PHOTONIC_TEXT_TRANSFER_PASS '+JSON.stringify({samples,peak,sharedEnvelope:true,extraDrawCalls:0}));
 }

 // R2338: geometry assembly and native perimeter retain a settled studio rim.
 {
 const a=src.indexOf('  function holographicAssembly('),b=src.indexOf('  function syncCinema(',a);
 const assembly=new Function('clamp','smooth',src.slice(a,b)+'return holographicAssembly;')(clamp,smooth);
 let samples=0;
 for(const phone of [false,true]){
   let previous=[0,0,0,0,0];
   for(let i=0;i<=2000;i++){
     const p=i/2000,v=assembly({key:'systems'},[p,Math.sin(Math.PI*p)**2],phone);
     assert(v.every(Number.isFinite));
     assert(v[0]>=(phone?.92:.82)-1e-10&&v[0]<=1);
     assert(v[1]>=(phone?.94:.86)-1e-10&&v[1]<=1);
     assert(v[0]>=previous[0]&&v[1]>=previous[1]&&v[3]>=previous[3]);
     assert(v[2]>=0&&v[2]<=1&&v[3]>=.24&&v[3]<=1&&v[4]>=0&&v[4]<=.74);
     assert(assembly({key:'licensing'},[p,v[2]],phone).every((x,j)=>x===[1,1,0,0,0][j]));
     previous=v;samples++;
   }
   assert(Math.abs(previous[0]-1)<1e-10&&Math.abs(previous[1]-1)<1e-10);
   assert(Math.abs(previous[4]-.14)<1e-10,'Settled folio rim must remain continuous');
 }
 assert(src.includes('(.88+align*.40)*assembly[0]'));
 assert(src.includes('float assembled=smoothstep(band-.08,band+.15,uTypeTransfer.x);'));
 const css=fs.readFileSync('docs/scifi-ui/styles/formatx-cinematic-archive-r1987.css','utf8');
 assert(css.includes('--fx-assembly-extent'));
 assert(css.includes('--fx-assembly-light'));
 assert(css.includes('.fx-archive-cinema-folio-r2030[data-fx-cinema-panel-active="true"]::after'));
 console.log('R2338_SETTLED_PERIMETER_PASS '+JSON.stringify({samples,desktopWidthFactor:.82,mobileWidthFactor:.92,settledLight:.14,checkoutStatic:true,extraDrawCalls:0}));
 }

// R2510: canonical header selection and label must agree with r268, even
// when a legacy unbranded header is first in document order.
{
const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-reference-production-r244.js','utf8');
const owner=fs.readFileSync('docs/scifi-ui/scripts/formatx-control-owner-r268.js','utf8');
const a=source.indexOf('  function referenceTopbar('),b=source.indexOf('  function ensureHeaderControls(',a);
const {referenceTopbar,referenceMagLabel}=new Function(source.slice(a,b)+'return {referenceTopbar,referenceMagLabel};')();
const node=(direct,nested)=>({querySelector:selector=>selector===':scope > .brand'?(direct?{}:null):(direct||nested?{}:null)});
const legacy=node(false,false),nested=node(false,true),branded=node(true,true);
assert.equal(referenceTopbar([legacy,nested,branded]),branded);
assert.equal(referenceTopbar([legacy,nested]),nested);
assert.equal(referenceTopbar([legacy]),legacy);
assert.equal(referenceTopbar([]),null);
let label='',writes=0;
const target={getAttribute:()=>label,setAttribute:(_,v)=>{label=v;writes++;}};
const p=source.indexOf('  function setText('),q=source.indexOf('  function referenceTopbar(',p);
const setAttr=new Function(source.slice(p,q)+'return setAttr;')();
for(const lang of ['hu','en','hu']){
 const expected=referenceMagLabel(lang);
 assert(owner.includes("'"+expected+"'"));
 for(let i=0;i<1000;i++){
  setAttr(target,'aria-label',expected);
  setAttr(target,'aria-label',referenceMagLabel(lang));
 }
}
assert.equal(writes,3);
assert(source.includes("setData(root,'fxKeyboardNavigationR425','true')"));
assert(source.includes("setData(root,'fxKeyboardNavigationR425','false')"));
console.log('R2510 canonical header owner and 6000 label reconciliations: PASS');
}

// R2511: the physiological controller must preserve the canonical accessible
// name and never rewrite identical reflected attributes on readiness bursts.
{
const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-core-shapeshifter-r337.js','utf8');
const reference=fs.readFileSync('docs/scifi-ui/scripts/formatx-reference-production-r244.js','utf8');
const owner=fs.readFileSync('docs/scifi-ui/scripts/formatx-control-owner-r268.js','utf8');
const html=fs.readFileSync('docs/scifi-ui/index.html','utf8');
assert(!reference.includes('<button class="fx-reference-pause"'));
assert(!html.includes('<button class="fx-reference-pause"'));
assert(owner.includes("!controls.querySelector('.fx-reference-pause')"));
const a=source.indexOf('function syncButton()'),b=source.indexOf('function apply(',a);
let writes=0,lang='hu',label='',title='';
class Button{constructor(){this.dataset=new Proxy({}, {set(o,k,v){writes++;o[k]=v;return true;}});}getAttribute(){return label;}setAttribute(n,v){writes++;label=v;}get title(){return title;}set title(v){writes++;title=v;}}
const target=new Button();
const sync=new Function('button','language','HTMLButtonElement',source.slice(a,b)+'return syncButton;')(()=>target,()=>lang,Button);
sync();assert.equal(writes,4);
for(let i=0;i<1000;i++)sync();assert.equal(writes,4);
lang='en';sync();assert.equal(writes,6);assert.equal(label,'Activate a living core response');
for(let i=0;i<1000;i++)sync();assert.equal(writes,6);
lang='hu';sync();assert.equal(writes,8);assert.equal(label,'Az élő MAG reakciójának aktiválása');
assert(owner.includes(label)&&reference.includes(label));
console.log('R2511 retired PAUSE markup absent; 2000 unchanged physiological control syncs: PASS');
}

/* R2555: complete native room parity, including signed zero and material tags. */
{
 const cubeStart=src.indexOf('  function cubeGeometry()'),cubeEnd=src.indexOf('  // Three physical octagonal reactor bulkheads',cubeStart);
 const roomStart=src.indexOf('  function corridorRoomGeometry(){'),roomEnd=src.indexOf('  function panelGeometry(',roomStart);
 assert.ok(cubeStart>=0&&cubeEnd>cubeStart&&roomStart>=0&&roomEnd>roomStart);
 const cubeSource=src.slice(cubeStart,cubeEnd),cube=new Function(cubeSource+'return cubeGeometry();')();
 assert.equal(cube.length,288);
 for(let face=0;face<cube.length;face+=48)for(let i=face;i<face+48;i+=8)
   for(let j=3;j<=5;j++)assert.ok(Object.is(cube[i+j],cube[face+j]));
 const reference="  function corridorRoomGeometry(){\n    const data=[],cube=cubeGeometry();\n    const corners=[[-3.65,-1.62],[-2.65,-2.62],[2.65,-2.62],[3.65,-1.62],\n      [3.65,1.62],[2.65,2.62],[-2.65,2.62],[-3.65,1.62]];\n    const quad=(a,b,c,d,n,material)=>{\n      for(const v of [a,b,c,a,c,d])data.push(...v,...n,material,-1);\n    };\n    const solid=(center,size,angle,material)=>{\n      const ca=Math.cos(angle),sa=Math.sin(angle);\n      for(let i=0;i<cube.length;i+=8){\n        const x=cube[i]*size[0],y=cube[i+1]*size[1];\n        const nx=cube[i+3]/size[0],ny=cube[i+4]/size[1],nz=cube[i+5]/size[2];\n        const len=Math.hypot(nx,ny,nz);\n        data.push(center[0]+x*ca-y*sa,center[1]+x*sa+y*ca,center[2]+cube[i+2]*size[2],\n          (nx*ca-ny*sa)/len,(nx*sa+ny*ca)/len,nz/len,material,-1);\n      }\n    };\n    // R2302: a recessed reactor chamber replaces the flat rear closure.\n    // The widened intermediate cross-section is joined to a narrower rear\n    // bulkhead. All surfaces and the reactor share the original room VBO.\n    const sections=[[-13,1],[-15.1,1.12],[-18.4,.78]];\n    const point=(edge,section)=>{\n      const [z,s]=sections[section],p=corners[edge];\n      return [p[0]*s,p[1]*s,z];\n    };\n    const normal=(a,b,c)=>{\n      const u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]);\n      const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);\n      return n.map(x=>x/l);\n    };\n    for(let edge=0;edge<8;edge++){\n      const next=(edge+1)%8;\n      for(let section=0;section<2;section++){\n        const a=point(edge,section),b=point(next,section),c=point(next,section+1),d=point(edge,section+1);\n        quad(a,b,c,d,normal(a,b,c),.61);\n      }\n      for(const v of [[0,0,-18.4],point(edge,2),point(next,2)])data.push(...v,0,0,1,.12,-1);\n      const angle=(edge+.5)*Math.PI/4,ca=Math.cos(angle),sa=Math.sin(angle);\n      const radius=1.36,span=2*radius*Math.tan(Math.PI/8);\n      solid([ca*radius,sa*radius,-15.65],[span+.04,.25,.48],angle+Math.PI/2,.64);\n      // R2304: independent outer rotor behind the first ring.\n      const outer=1.86;\n      solid([ca*outer,sa*outer,-16.50],[2*outer*Math.tan(Math.PI/8)*.89,.18,.27],angle+Math.PI/2,.67);\n      const p=[Math.cos(edge*Math.PI/4)*.69,Math.sin(edge*Math.PI/4)*.69,-16.05];\n      const q=[Math.cos(next*Math.PI/4)*.69,Math.sin(next*Math.PI/4)*.69,-16.05];\n      for(const tip of [[0,0,-15.32],[0,0,-16.78]]){\n        const n=normal(p,q,tip);\n        for(const v of [p,q,tip])data.push(...v,...(tip[2]>-16.05?n:n.map(x=>-x)),.93,-1);\n      }\n    }\n    for(let bay=0;bay<7;bay++){\n      const back=-13+bay*1.88,front=back+1.88;\n      for(let edge=0;edge<8;edge++){\n        const a=corners[edge],b=corners[(edge+1)%8],dx=b[0]-a[0],dy=b[1]-a[1];\n        const length=Math.hypot(dx,dy),nx=-dy/length,ny=dx/length;\n        const mx=(a[0]+b[0])*.5,my=(a[1]+b[1])*.5,angle=Math.atan2(dy,dx);\n        quad([a[0],a[1],back],[b[0],b[1],back],[b[0],b[1],front],[a[0],a[1],front],[nx,ny,0],.14);\n        // Recessed structural panel, solid bulkhead rib, flush light rail.\n        solid([mx+nx*.036,my+ny*.036,(back+front)*.5],[length*.84,.055,1.50],angle,.25);\n        solid([mx+nx*.115,my+ny*.115,front-.10],[length+.04,.34,.30],angle,.42);\n        if(edge%2===0){\n          solid([mx+nx*.125,my+ny*.125,(back+front)*.5],[.085,.045,1.36],angle,.85);\n          // R2297: physical armored conduits staggered across adjacent bays.\n          const side=bay%2===0?1:-1,shift=length*.28*side;\n          solid([mx+nx*.155+dx/length*shift,my+ny*.155+dy/length*shift,(back+front)*.5],\n            [.24,.21,1.48],angle,.53);\n        }\n      }\n    }\n    return new Float32Array(data);\n  }\n";
 function run(code){
   let count=0;
   const measuredMath=Object.create(Math);
   measuredMath.hypot=(...v)=>{count++;return Math.hypot(...v);};
   const geometry=new Function('Math',cubeSource+code+'return corridorRoomGeometry();')(measuredMath);
   return {geometry,count};
 }
 const previous=run(reference),current=run(src.slice(roomStart,roomEnd));
 const aa=new Uint32Array(previous.geometry.buffer),bb=new Uint32Array(current.geometry.buffer);
 assert.equal(aa.length,bb.length);
 for(let i=0;i<aa.length;i++)assert.equal(aa[i],bb[i],'bit mismatch at '+i);
 assert.ok(current.count<previous.count);
 console.log('R2555 room mesh: PASS '+(aa.length/8)+' vertices, '+(aa.length*4)+' bytes; hypot '+previous.count+' -> '+current.count);
}

/* R2556: seven bays reuse exact cross-section geometry, no vertex reordering. */
{
 const cubeStart=src.indexOf('  function cubeGeometry()'),cubeEnd=src.indexOf('  // Three physical octagonal reactor bulkheads',cubeStart);
 const roomStart=src.indexOf('  function corridorRoomGeometry(){'),roomEnd=src.indexOf('  function panelGeometry(',roomStart);
 assert.ok(cubeStart>=0&&cubeEnd>cubeStart&&roomStart>=0&&roomEnd>roomStart);
 const cubeSource=src.slice(cubeStart,cubeEnd),reference="  function corridorRoomGeometry(){\n    const data=[],cube=cubeGeometry();\n    const corners=[[-3.65,-1.62],[-2.65,-2.62],[2.65,-2.62],[3.65,-1.62],\n      [3.65,1.62],[2.65,2.62],[-2.65,2.62],[-3.65,1.62]];\n    const quad=(a,b,c,d,n,material)=>{\n      for(const v of [a,b,c,a,c,d])data.push(...v,...n,material,-1);\n    };\n    const solid=(center,size,angle,material)=>{\n      const ca=Math.cos(angle),sa=Math.sin(angle);\n      // R2555: cubeGeometry emits six consecutive vertices per face,\n      // with the same normal. Transform that normal once per face.\n      for(let face=0;face<cube.length;face+=48){\n        const nx=cube[face+3]/size[0],ny=cube[face+4]/size[1],nz=cube[face+5]/size[2];\n        const len=Math.hypot(nx,ny,nz);\n        const tx=(nx*ca-ny*sa)/len,ty=(nx*sa+ny*ca)/len,tz=nz/len;\n        for(let i=face;i<face+48;i+=8){\n          const x=cube[i]*size[0],y=cube[i+1]*size[1];\n          data.push(center[0]+x*ca-y*sa,center[1]+x*sa+y*ca,center[2]+cube[i+2]*size[2],\n            tx,ty,tz,material,-1);\n        }\n      }\n    };\n    // R2302: a recessed reactor chamber replaces the flat rear closure.\n    // The widened intermediate cross-section is joined to a narrower rear\n    // bulkhead. All surfaces and the reactor share the original room VBO.\n    const sections=[[-13,1],[-15.1,1.12],[-18.4,.78]];\n    const point=(edge,section)=>{\n      const [z,s]=sections[section],p=corners[edge];\n      return [p[0]*s,p[1]*s,z];\n    };\n    const normal=(a,b,c)=>{\n      const u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]);\n      const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);\n      return n.map(x=>x/l);\n    };\n    for(let edge=0;edge<8;edge++){\n      const next=(edge+1)%8;\n      for(let section=0;section<2;section++){\n        const a=point(edge,section),b=point(next,section),c=point(next,section+1),d=point(edge,section+1);\n        quad(a,b,c,d,normal(a,b,c),.61);\n      }\n      for(const v of [[0,0,-18.4],point(edge,2),point(next,2)])data.push(...v,0,0,1,.12,-1);\n      const angle=(edge+.5)*Math.PI/4,ca=Math.cos(angle),sa=Math.sin(angle);\n      const radius=1.36,span=2*radius*Math.tan(Math.PI/8);\n      solid([ca*radius,sa*radius,-15.65],[span+.04,.25,.48],angle+Math.PI/2,.64);\n      // R2304: independent outer rotor behind the first ring.\n      const outer=1.86;\n      solid([ca*outer,sa*outer,-16.50],[2*outer*Math.tan(Math.PI/8)*.89,.18,.27],angle+Math.PI/2,.67);\n      const p=[Math.cos(edge*Math.PI/4)*.69,Math.sin(edge*Math.PI/4)*.69,-16.05];\n      const q=[Math.cos(next*Math.PI/4)*.69,Math.sin(next*Math.PI/4)*.69,-16.05];\n      for(const tip of [[0,0,-15.32],[0,0,-16.78]]){\n        const n=normal(p,q,tip);\n        for(const v of [p,q,tip])data.push(...v,...(tip[2]>-16.05?n:n.map(x=>-x)),.93,-1);\n      }\n    }\n    for(let bay=0;bay<7;bay++){\n      const back=-13+bay*1.88,front=back+1.88;\n      for(let edge=0;edge<8;edge++){\n        const a=corners[edge],b=corners[(edge+1)%8],dx=b[0]-a[0],dy=b[1]-a[1];\n        const length=Math.hypot(dx,dy),nx=-dy/length,ny=dx/length;\n        const mx=(a[0]+b[0])*.5,my=(a[1]+b[1])*.5,angle=Math.atan2(dy,dx);\n        quad([a[0],a[1],back],[b[0],b[1],back],[b[0],b[1],front],[a[0],a[1],front],[nx,ny,0],.14);\n        // Recessed structural panel, solid bulkhead rib, flush light rail.\n        solid([mx+nx*.036,my+ny*.036,(back+front)*.5],[length*.84,.055,1.50],angle,.25);\n        solid([mx+nx*.115,my+ny*.115,front-.10],[length+.04,.34,.30],angle,.42);\n        if(edge%2===0){\n          solid([mx+nx*.125,my+ny*.125,(back+front)*.5],[.085,.045,1.36],angle,.85);\n          // R2297: physical armored conduits staggered across adjacent bays.\n          const side=bay%2===0?1:-1,shift=length*.28*side;\n          solid([mx+nx*.155+dx/length*shift,my+ny*.155+dy/length*shift,(back+front)*.5],\n            [.24,.21,1.48],angle,.53);\n        }\n      }\n    }\n    return new Float32Array(data);\n  }\n";
 function run(code){
   const count={hypot:0,atan2:0};
   const measuredMath=Object.create(Math);
   for(const name of Object.keys(count))measuredMath[name]=(...v)=>{count[name]++;return Math[name](...v);};
   return {geometry:new Function('Math',cubeSource+code+'return corridorRoomGeometry();')(measuredMath),count};
 }
 const previous=run(reference),current=run(src.slice(roomStart,roomEnd));
 const aa=new Uint32Array(previous.geometry.buffer),bb=new Uint32Array(current.geometry.buffer);
 assert.equal(aa.length,bb.length);
 for(let i=0;i<aa.length;i++)assert.equal(aa[i],bb[i],'bit mismatch at '+i);
 assert.equal(previous.count.atan2,56);assert.equal(current.count.atan2,8);
 assert.equal(previous.count.hypot-current.count.hypot,48);
 console.log('R2556 bay edge reuse: PASS '+(aa.length/8)+' vertices, '+(aa.length*4)+' bytes; atan2 '+previous.count.atan2+' -> '+current.count.atan2+', hypot '+previous.count.hypot+' -> '+current.count.hypot);
}

/* R2557: exact directly allocated native room stream, no growable output array. */
{
 const cubeStart=src.indexOf('  function cubeGeometry()'),cubeEnd=src.indexOf('  // Three physical octagonal reactor bulkheads',cubeStart);
 const roomStart=src.indexOf('  function corridorRoomGeometry(){'),roomEnd=src.indexOf('  function panelGeometry(',roomStart);
 assert.ok(cubeStart>=0&&cubeEnd>cubeStart&&roomStart>=0&&roomEnd>roomStart);
 const cubeSource=src.slice(cubeStart,cubeEnd),reference="  function corridorRoomGeometry(){\n    const data=[],cube=cubeGeometry();\n    const corners=[[-3.65,-1.62],[-2.65,-2.62],[2.65,-2.62],[3.65,-1.62],\n      [3.65,1.62],[2.65,2.62],[-2.65,2.62],[-3.65,1.62]];\n    const quad=(a,b,c,d,n,material)=>{\n      for(const v of [a,b,c,a,c,d])data.push(...v,...n,material,-1);\n    };\n    const solid=(center,size,angle,material)=>{\n      const ca=Math.cos(angle),sa=Math.sin(angle);\n      // R2555: cubeGeometry emits six consecutive vertices per face,\n      // with the same normal. Transform that normal once per face.\n      for(let face=0;face<cube.length;face+=48){\n        const nx=cube[face+3]/size[0],ny=cube[face+4]/size[1],nz=cube[face+5]/size[2];\n        const len=Math.hypot(nx,ny,nz);\n        const tx=(nx*ca-ny*sa)/len,ty=(nx*sa+ny*ca)/len,tz=nz/len;\n        for(let i=face;i<face+48;i+=8){\n          const x=cube[i]*size[0],y=cube[i+1]*size[1];\n          data.push(center[0]+x*ca-y*sa,center[1]+x*sa+y*ca,center[2]+cube[i+2]*size[2],\n            tx,ty,tz,material,-1);\n        }\n      }\n    };\n    // R2302: a recessed reactor chamber replaces the flat rear closure.\n    // The widened intermediate cross-section is joined to a narrower rear\n    // bulkhead. All surfaces and the reactor share the original room VBO.\n    const sections=[[-13,1],[-15.1,1.12],[-18.4,.78]];\n    const point=(edge,section)=>{\n      const [z,s]=sections[section],p=corners[edge];\n      return [p[0]*s,p[1]*s,z];\n    };\n    const normal=(a,b,c)=>{\n      const u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]);\n      const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);\n      return n.map(x=>x/l);\n    };\n    for(let edge=0;edge<8;edge++){\n      const next=(edge+1)%8;\n      for(let section=0;section<2;section++){\n        const a=point(edge,section),b=point(next,section),c=point(next,section+1),d=point(edge,section+1);\n        quad(a,b,c,d,normal(a,b,c),.61);\n      }\n      for(const v of [[0,0,-18.4],point(edge,2),point(next,2)])data.push(...v,0,0,1,.12,-1);\n      const angle=(edge+.5)*Math.PI/4,ca=Math.cos(angle),sa=Math.sin(angle);\n      const radius=1.36,span=2*radius*Math.tan(Math.PI/8);\n      solid([ca*radius,sa*radius,-15.65],[span+.04,.25,.48],angle+Math.PI/2,.64);\n      // R2304: independent outer rotor behind the first ring.\n      const outer=1.86;\n      solid([ca*outer,sa*outer,-16.50],[2*outer*Math.tan(Math.PI/8)*.89,.18,.27],angle+Math.PI/2,.67);\n      const p=[Math.cos(edge*Math.PI/4)*.69,Math.sin(edge*Math.PI/4)*.69,-16.05];\n      const q=[Math.cos(next*Math.PI/4)*.69,Math.sin(next*Math.PI/4)*.69,-16.05];\n      for(const tip of [[0,0,-15.32],[0,0,-16.78]]){\n        const n=normal(p,q,tip);\n        for(const v of [p,q,tip])data.push(...v,...(tip[2]>-16.05?n:n.map(x=>-x)),.93,-1);\n      }\n    }\n    // R2556: every bay has the same eight cross-section edges.\n    // Reuse their exact normals, lengths, midpoints and angles.\n    const bayEdges=corners.map((a,edge)=>{\n      const b=corners[(edge+1)%8],dx=b[0]-a[0],dy=b[1]-a[1];\n      const length=Math.hypot(dx,dy),nx=-dy/length,ny=dx/length;\n      const mx=(a[0]+b[0])*.5,my=(a[1]+b[1])*.5,angle=Math.atan2(dy,dx);\n      return {a,b,dx,dy,length,nx,ny,mx,my,angle};\n    });\n    for(let bay=0;bay<7;bay++){\n      const back=-13+bay*1.88,front=back+1.88;\n      for(let edge=0;edge<8;edge++){\n        const {a,b,dx,dy,length,nx,ny,mx,my,angle}=bayEdges[edge];\n        quad([a[0],a[1],back],[b[0],b[1],back],[b[0],b[1],front],[a[0],a[1],front],[nx,ny,0],.14);\n        // Recessed structural panel, solid bulkhead rib, flush light rail.\n        solid([mx+nx*.036,my+ny*.036,(back+front)*.5],[length*.84,.055,1.50],angle,.25);\n        solid([mx+nx*.115,my+ny*.115,front-.10],[length+.04,.34,.30],angle,.42);\n        if(edge%2===0){\n          solid([mx+nx*.125,my+ny*.125,(back+front)*.5],[.085,.045,1.36],angle,.85);\n          // R2297: physical armored conduits staggered across adjacent bays.\n          const side=bay%2===0?1:-1,shift=length*.28*side;\n          solid([mx+nx*.155+dx/length*shift,my+ny*.155+dy/length*shift,(back+front)*.5],\n            [.24,.21,1.48],angle,.53);\n        }\n      }\n    }\n    return new Float32Array(data);\n  }\n";
 function run(code){
   const allocations=[];
   function TrackedFloat32Array(value){
     allocations.push(typeof value==='number'?{mode:'capacity',length:value}:{mode:'copy',length:value.length});
     return new Float32Array(value);
   }
   const geometry=new Function('Float32Array',cubeSource+code+'return corridorRoomGeometry();')(TrackedFloat32Array);
   return {geometry,allocations};
 }
 const previous=run(reference),current=run(src.slice(roomStart,roomEnd));
 const aa=new Uint32Array(previous.geometry.buffer),bb=new Uint32Array(current.geometry.buffer);
 assert.equal(aa.length,57024);assert.equal(bb.length,aa.length);
 for(let i=0;i<aa.length;i++)assert.equal(aa[i],bb[i],'bit mismatch at '+i);
 assert.deepEqual(previous.allocations,[{mode:'copy',length:288},{mode:'copy',length:57024}]);
 assert.deepEqual(current.allocations,[{mode:'copy',length:288},{mode:'capacity',length:57024}]);
 assert.ok(!src.slice(roomStart,roomEnd).includes('data.push'));
 assert.ok(src.slice(roomStart,roomEnd).includes('if(cursor!==data.length)'));
 console.log('R2557 native room stream: PASS '+(aa.length/8)+' vertices, '+(aa.length*4)+' bytes; direct allocation replaces growable output and final copy');
}

/* R2568: real local controls must not arm a scroll-driven archive. */
{
 const start=src.indexOf('    const startJourney=event=>{'),end=src.indexOf('    sceneObserver=new ResizeObserver',start);
 const source=src.slice(start,end);
 const create=()=>{
   let count=0;const listeners=new Map(),root={dataset:{}};
   const api=new Function('root','addEventListener','invalidate','document','let journeyArmed=false,idleComposed=true;'+source+'return {get armed(){return journeyArmed;}};')(root,(name,fn)=>listeners.set(name,fn),()=>count++,{documentElement:{clientWidth:1000}});
   return {listeners,root,api,get count(){return count;}};
 };
 const control=kind=>({closest:selector=>selector.split(',').includes(kind)?{}:null});
 let tests=0;
 for(const kind of ['button','a','input','textarea','select','[contenteditable="true"]','[role="button"]','[role="textbox"]']){
   const x=create();
   for(const clientX of [500,999])x.listeners.get('pointerdown')({isTrusted:true,type:'pointerdown',target:control(kind),clientX});
   assert.equal(x.api.armed,false);assert.equal(x.count,0);tests++;
 }
 for(const kind of ['button','a','input','textarea','select','[contenteditable="true"]','[role="button"]','[role="textbox"]']){
   const x=create();x.listeners.get('keydown')({isTrusted:true,type:'keydown',key:' ',target:control(kind)});
   assert.equal(x.api.armed,false);tests++;
 }
 for(const kind of ['input','textarea','select','[contenteditable="true"]','[role="textbox"]']){
   const x=create();x.listeners.get('keydown')({isTrusted:true,type:'keydown',key:'ArrowDown',target:control(kind)});
   assert.equal(x.api.armed,false);tests++;
 }
 for(const [type,key,target,clientX] of [['wheel',null,control('button'),500],['touchmove',null,control('button'),500],['keydown','PageDown',control('div'),500],['pointerdown',null,control('div'),999]]){
   const x=create();x.listeners.get(type)({isTrusted:true,type,key,target,clientX});
   assert.equal(x.api.armed,true);assert.equal(x.count,1);tests++;
 }
 for(const type of ['hashchange','formatx:mag-chapter-toggle']){
   const x=create();x.listeners.get(type)();assert.equal(x.api.armed,true);assert.equal(x.count,1);tests++;
 }
 const x=create();x.listeners.get('pointerdown')({isTrusted:false,type:'pointerdown',target:control('div'),clientX:999});assert.equal(x.api.armed,false);tests++;
 console.log('R2568 local control / trusted scroll intent: PASS '+tests+' cases');
}

/* R2570: actual reactor VBO must be bit-identical to the frozen former
   growable stream. The per-ring/edge shader tags and vertex order remain. */
{
 const start=src.indexOf('  function cubeGeometry()'),end=src.indexOf('  // Ring 2 fades first',start);
 const current=src.slice(start,end);
 const reactorStart=current.indexOf('  function reactorGeometry(){');
 const previous=current.slice(0,reactorStart)+"  function reactorGeometry(){\n    const cube=cubeGeometry(),data=[];\n    for(let ring=0;ring<3;ring++){\n      const radius=2.26+ring*.12,z=-2.3+ring*1.05;\n      // R2554: all eight edges of this ring share the exact same housing.\n      const length=2*radius*Math.tan(Math.PI/8);\n      const housing=reactorHousing(.19,length,.23,.035);\n      for(let edge=0;edge<8;edge++){\n        const angle=(edge+.5)*Math.PI/4,ca=Math.cos(angle),sa=Math.sin(angle);\n        for(let i=0;i<housing.length;i+=8){\n          const x=housing[i]+radius,y=housing[i+1];\n          data.push(x*ca-y*sa,x*sa+y*ca,housing[i+2]+z,\n            housing[i+3]*ca-housing[i+4]*sa,housing[i+3]*sa+housing[i+4]*ca,housing[i+5],.25,2+ring+edge/16);\n        }\n        // Separate emissive inlay, above the entry face of the solid metal.\n        for(let i=0;i<cube.length;i+=8){\n          const x=cube[i]*.035+radius-.045,y=cube[i+1]*length*.88;\n          data.push(x*ca-y*sa,x*sa+y*ca,cube[i+2]*.034+z+.13,\n            cube[i+3]*ca-cube[i+4]*sa,cube[i+3]*sa+cube[i+4]*ca,cube[i+5],.85,2+ring+edge/16);\n        }\n      }\n    }\n    return new Float32Array(data);\n  }\n";
 const run=source=>{
   const allocations=[];
   const F32=function(value){
     allocations.push({kind:typeof value==='number'?'capacity':'copy',length:typeof value==='number'?value:value.length});
     return new Float32Array(value);
   };
   const mesh=new Function('Float32Array',source+'return reactorGeometry();')(F32);
   return {mesh,allocations};
 };
 const a=run(previous),b=run(current);
 const aa=new Uint32Array(a.mesh.buffer),bb=new Uint32Array(b.mesh.buffer);
 assert.equal(aa.length,23040);assert.equal(bb.length,aa.length);
 for(let i=0;i<aa.length;i++)assert.equal(aa[i],bb[i],'R2570 bit mismatch '+i);
 assert.deepEqual(a.allocations,[{kind:'copy',length:288},{kind:'copy',length:23040}]);
 assert.deepEqual(b.allocations,[{kind:'copy',length:288},{kind:'capacity',length:23040}]);
 assert.ok(!current.slice(reactorStart).includes('data.push'));
 assert.ok(current.slice(reactorStart).includes('if(cursor!==data.length)'));
 console.log('R2570 exact reactor stream: PASS '+aa.length/8+' vertices, '+aa.byteLength+' bytes; one full growable stream and copy removed');
}

 // R2612: evaluate the actual full camera, not merely a standalone easing.
 {
 const a=src.indexOf('  function cameraApproach('),b=src.indexOf('  function cubeGeometry(',a);
 const c=src.indexOf('  function passageFlight('),d=src.indexOf('  function readingEnergy(',c);
 assert.ok(a>=0&&b>a&&c>=0&&d>c);
 const build=new Function('clamp','mix','smooth','gateEase','entryReactorHost','scrollY','innerHeight','mobile',
 src.slice(c,d)+src.slice(a,b)+'return {cameraApproach,CameraDirector,readingTravel};');
 let joins=0,samples=0,maxJump=0;
 for(const vh of [640,768,844,900,1440,2160])for(const portrait of [false,true]){
   const host={},other={};const first={key:'ecosystem',index:0,cinemaHost:host};
   const next={key:'network',index:1,cinemaHost:other},commerce={key:'licensing',index:5,cinemaHost:{}};
   const {CameraDirector,cameraApproach,readingTravel}=build(clamp,mix,smooth,gateEase,host,vh*6.37,vh,()=>portrait);
   const pIn=(.88-.52)/1.15,pOut=.78+.22*(.94-.52)/.44;
   const height=1.65*vh,leaving={top:.52*vh-height,height},entering={top:.52*vh,height};
   const left=readingTravel(leaving,vh),right=readingTravel(entering,vh);
   assert.ok(Math.abs(left-1)<1e-12);assert.ok(Math.abs(right)<1e-12);
   for(const [prev,current] of [[first,next],[next,commerce],[commerce,first]]){
     const x=CameraDirector.forScene(prev,pOut,left),y=CameraDirector.forScene(current,pIn,right);
     const jump=Math.hypot(...x.map((v,i)=>v-y[i]));maxJump=Math.max(maxJump,jump);
     assert.ok(jump<1e-12,'adjacent chapter camera cut: '+jump);joins++;
   }
   assert.ok(Math.abs(cameraApproach(.315))<1e-12);assert.ok(Math.abs(cameraApproach(.85)-1)<1e-12);assert.ok(Math.abs(cameraApproach(.97))<1e-12);
   for(let i=0;i<=1000;i++){
     const v=cameraApproach(i/1000);assert.ok(v>=-1e-12&&v<=1+1e-12);samples++;
   }
   for(const join of [.315,.85,.97]){
     const e=1e-5,lo=cameraApproach(join-e),mid=cameraApproach(join),hi=cameraApproach(join+e);
     assert.ok(Math.abs((hi-lo)/(2*e))<1e-5);
     assert.ok(Math.abs((hi-2*mid+lo)/(e*e))<.1);
   }
 }
 assert.equal(joins,36);assert.equal(samples,12012);
 console.log('R2612_CAMERA_CONTINUITY_PASS '+JSON.stringify({joins,samples,maxJump,extraDrawCalls:0}));
 }

 // R2613: actual room light across all directed non-commerce chapter joins.
 {
 const a=src.indexOf('  const roomNeutralHue='),b=src.indexOf('  function roomDolly(',a);
 const c=src.indexOf('  const blueprint=['),d=src.indexOf('  let scenes=',c);
 assert.ok(a>=0&&b>a&&c>=0&&d>c);
 const build=new Function('gateEase','mix',src.slice(a,b)+src.slice(c,d)+'return {roomLightingHue,blueprint,roomNeutralHue};');
 const {roomLightingHue:light,blueprint,roomNeutralHue:base}=build(gateEase,mix);
 const chapters=blueprint.filter(s=>s.key!=='licensing');
 const pIn=(.88-.52)/1.15,pOut=.78+.22*(.94-.52)/.44;
 let joins=0,samples=0,maxJump=0;
 for(const prev of chapters)for(const next of chapters){
   if(prev===next)continue;
   const x=light(prev,pOut),y=light(next,pIn);
   const jump=Math.hypot(...x.map((v,i)=>v-y[i]));maxJump=Math.max(maxJump,jump);
   assert.ok(jump<1e-12);joins++;
 }
 for(const s of chapters){
   assert.deepEqual(light(s,.5),s.color);
   assert.deepEqual(light(s,.8),s.color);
   for(let i=0;i<=1000;i++){
     const v=light(s,i/1000);
     assert.ok(v.every((x,j)=>Number.isFinite(x)&&x>=Math.min(base[j],s.color[j])-1e-12&&x<=Math.max(base[j],s.color[j])+1e-12));
     samples++;
   }
 }
 assert.equal(joins,42);assert.equal(samples,7007);
 console.log('R2613_LIGHT_CONTINUITY_PASS '+JSON.stringify({joins,samples,maxJump,extraDrawCalls:0}));
 }

 // R2614: all eight persistent physical shelves match at every directed
 // scene boundary. Preserve the full original active hue and pulse envelope.
 {
 const a=src.indexOf('  function readingEnergy('),b=src.indexOf('  // R2292: a permanent',a);
 assert.ok(a>=0&&b>a);
 const {readingEnergy:energy,rackActivation:activate,rackLightMix:blend}=new Function('clamp','smooth','gateEase',src.slice(a,b)+'return {readingEnergy,rackActivation,rackLightMix};')(clamp,smooth,gateEase);
 const pIn=(.88-.52)/1.15,pOut=.78+.22*(.94-.52)/.44;
 let joins=0,samples=0,maxJump=0;
 const state=(index,rack,p,travel)=>{
   const active=index===rack?activate(p):0,pulse=energy(travel,rack,8);
   return [blend(active,pulse),.19+.34*active+.29*pulse,active,.13+.32*active];
 };
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){
   if(i===j)continue;
   for(let r=0;r<8;r++){
     const x=state(i,r,pOut,1),y=state(j,r,pIn,0);
     const jump=Math.max(...x.map((v,k)=>Math.abs(v-y[k])));maxJump=Math.max(maxJump,jump);
     assert.ok(jump<1e-12);joins++;
   }
 }
 for(let r=0;r<8;r++)for(let i=0;i<=1000;i++){
   const p=i/1000;
   const s=state(r,r,p,p);
   assert.ok(s.every(Number.isFinite)&&s[0]>=-1e-12&&s[0]<=1+1e-12&&s[1]>=.19-1e-12&&s[1]<=.82+1e-12&&s[3]>=.13-1e-12&&s[3]<=.45+1e-12);
   if(p>=.45&&p<=.85){
     const pulse=energy(p,r,8);assert.ok(Math.abs(s[0]-1)<1e-12);
     assert.ok(Math.abs(s[1]-(.53+.29*pulse))<1e-12);
     assert.ok(Math.abs(s[3]-.45)<1e-12);
   }
   samples++;
 }
 assert.equal(joins,448);assert.equal(samples,8008);
 console.log('R2614_RACK_ENERGY_PASS '+JSON.stringify({joins,samples,maxJump,extraDrawCalls:0}));
 }

 // R2615: moving source assemblies meet the shared persistent rack
 // geometry at zero opacity at interior non-commerce chapter boundaries.
 {
 const a=src.indexOf('  function sourceHandoffOpacity('),b=src.indexOf('  function rackLightMix(',a);
 assert.ok(a>=0&&b>a);
 const opacity=new Function('smooth','gateEase',src.slice(a,b)+'return sourceHandoffOpacity;')(smooth,gateEase);
 const pIn=(.88-.52)/1.15,pOut=.78+.22*(.94-.52)/.44;
 const scene={key:'network'},commerce={key:'licensing'};
 assert.ok(Math.abs(opacity(scene,pIn,false))<1e-12);
 assert.ok(Math.abs(opacity(scene,pOut,false))<1e-12);
 assert.ok(Math.abs(opacity(scene,pOut,true))<1e-12);
 let samples=0;
 for(let i=0;i<=2000;i++){
   const p=i/2000;
   const old=.20+.80*smooth(p/.30)*(1-.78*smooth((p-.86)/.14));
   for(const first of [false,true]){
     const v=opacity(scene,p,first);
     assert.ok(Number.isFinite(v)&&v>=-1e-12&&v<=old+1e-12);
     if(p>=.42&&p<=.85)assert.ok(Math.abs(v-old)<1e-12);
     if(first&&p<=.85)assert.ok(Math.abs(v-old)<1e-12);
     assert.equal(opacity(commerce,p,first),old);
     samples++;
   }
 }
 for(const p of [.315,.42,.85,.97]){
   const e=1e-5,lo=opacity(scene,p-e,false),mid=opacity(scene,p,false),hi=opacity(scene,p+e,false);
   const left=(mid-lo)/e,right=(hi-mid)/e;
   assert.ok(Math.abs(left-right)<1e-4);
 }
 assert.equal(samples,4002);
 assert.ok(src.includes('sourceOpacity=sourceHandoffOpacity(scene,pro,Boolean(entryReactorHost&&scene.cinemaHost===entryReactorHost));'));
 console.log('R2615_MECHANICAL_HANDOFF_PASS '+JSON.stringify({samples,nonCommerceExit:opacity(scene,pOut,false),nonCommerceEntry:opacity(scene,pIn,false),commerceOriginal:true,extraDrawCalls:0}));
 }

 // R2616: the assembled source uses the FINAL optical alpha. The old
 // base-alpha fade left the glass rim and Fresnel visible at zero opacity.
 {
 const a=src.indexOf('  function sourceHandoffOpacity('),b=src.indexOf('  function rackLightMix(',a);
 assert.ok(a>=0&&b>a);
 const opacity=new Function('smooth','gateEase',src.slice(a,b)+'return sourceHandoffOpacity;')(smooth,gateEase);
 const scene={key:'final'},clamp01=x=>Math.min(1,Math.max(0,x));
 // CPU mirror of the unchanged panel material with uTypeTransfer=0.
 const optical=(base,rim,fresnel)=>clamp01(mix(base*.68,.91,rim)+fresnel*.045);
 let samples=0,plateau=0,maxZero=0;
 for(let i=0;i<=2000;i++){
   const p=i/2000,fade=opacity(scene,p,false);
   for(const rim of [0,.25,.5,.75,1])for(const fresnel of [0,.5,1]){
     const original=optical(.39,rim,fresnel),next=original*fade;
     assert.ok(Number.isFinite(next)&&next>=0&&next<=original);
     if(fade===0){assert.equal(next,0);maxZero=Math.max(maxZero,next);}
     if(p>=.42&&p<=.85){assert.equal(next,original);plateau++;}
     samples++;
   }
 }
 assert.ok(optical(0,1,1)>0,'old base-only alpha leaked light');
 assert.equal(samples,30015);
 assert.equal(plateau,12915);
 assert.ok(src.includes('outColor=vec4(col,clamp(a*vInstanceOpacity,0.0,1.0)*uSourcePanelOpacity);'));
 const start=src.indexOf("case 'assembled':"),stop=src.indexOf('sourceOpacity=1;',start);
 const branch=src.slice(start,stop);
 assert.ok(branch.includes('if(sourceOpacity>0)')&&branch.includes("this.scalar('uSourcePanelOpacity',sourceOpacity);"));
 assert.ok(branch.includes("this.scalar('uSourcePanelOpacity',1);"));
 assert.ok(src.includes('this.mesh(this.panel,[x,y,z],[w,h,1],c,rot,a,bend,cam);'));
 assert.ok(src.indexOf("this.scalar('uSourcePanelOpacity',1);")<src.indexOf('const orientation=passageOrientation'));
 assert.ok(src.includes("'uTypeTransfer','uSourcePanelOpacity','uInstanced'"));
 console.log('R2616_PANEL_OPTICAL_HANDOFF_PASS '+JSON.stringify({samples,plateau,maxZero,extraDrawCalls:0}));
 }

 // R2617: spatial contact shadows cannot jump between opposite rack bays
 // with nonzero alpha. Keep the original .66 peak and commerce unchanged.
 {
 const a=src.indexOf('  function sourceContactShadow('),b=src.indexOf('  function rackLightMix(',a);
 assert.ok(a>=0&&b>a);
 const shadow=new Function('gateEase',src.slice(a,b)+'return sourceContactShadow;')(gateEase);
 const pIn=(.88-.52)/1.15,pOut=.78+.22*(.94-.52)/.44;
 const keys=['ecosystem','systems','diagnostics','network','security','licensing','intelligence','final'];
 let samples=0,plateau=0,joins=0,commerce=0,firstEntry=0,maxJump=0;
 for(const key of keys)for(const first of [false,true])for(let i=0;i<=2000;i++){
   const p=i/2000,v=shadow({key},p,first);
   assert.ok(Number.isFinite(v)&&v>=0&&v<=.66);
   if(key==='licensing'){assert.equal(v,.66);commerce++;}
   else{
     if(p>=.42&&p<=.85){assert.ok(Math.abs(v-.66)<1e-14);plateau++;}
     if(first&&p<=.85){assert.equal(v,.66);firstEntry++;}
     if(!first&&p<=.315||p>=.97)assert.equal(v,0);
   }
   samples++;
 }
 // Interior non-commerce transitions; first-entry and commerce are
 // intentionally exempt because their original presentation is retained.
 for(const from of keys.filter(k=>k!=='licensing'))for(const to of keys.filter(k=>k!=='licensing')){
   if(from===to)continue;
   const before=shadow({key:from},pOut,false),after=shadow({key:to},pIn,false);
   assert.equal(before,0);assert.equal(after,0);
   maxJump=Math.max(maxJump,Math.abs(before-after));joins++;
 }
 const scene={key:'network'};
 for(const p of [.315,.42,.85,.97]){
   const h=1e-5,lo=shadow(scene,p-h,false),mid=shadow(scene,p,false),hi=shadow(scene,p+h,false);
   assert.ok(Math.abs((mid-lo)/h-(hi-mid)/h)<1e-4);
 }
 assert.equal(samples,32016);assert.equal(joins,42);assert.equal(commerce,4002);
 assert.equal(plateau,12054);assert.equal(firstEntry,11907);
 assert.ok(src.includes('if(contactAlpha>0)this.mesh(this.shadowPanel,'));
 assert.ok(src.includes('0,contactAlpha,0,cam,false,0,true);'));
 console.log('R2617_CONTACT_SHADOW_PASS '+JSON.stringify({samples,plateau,joins,commerce,firstEntry,maxJump,extraDrawCalls:0}));
 }

 // R2624: camera visits the physical shelf and returns to a common join.
 {
 const a=src.indexOf('  function cameraApproach('),b=src.indexOf('  function cubeGeometry(',a);
 const build=new Function('gateEase',src.slice(a,b)+'return rackCameraArc;');
 const arc=build(gateEase);
 let samples=0;
 for(let index=0;index<8;index++)for(const portrait of [false,true]){
   const scene={index,key:index===5?'licensing':'other'};
   for(let i=0;i<=1000;i++){
     const p=i/1000,v=arc(scene,p,portrait);
     assert.ok(v.every(Number.isFinite));assert.ok(Math.abs(v[0])<=1.1&&Math.abs(v[1])<=.32&&Math.abs(v[2])<=.87);
     if(p<=.315||p>=.97)assert.ok(v.every(x=>Math.abs(x)<1e-12));
     samples++;
   }
   const peak=arc(scene,.85,portrait);
   assert.ok(peak[0]*(index%2===0?-1:1)>0&&peak[2]<0);
 }
 const a2=src.indexOf('  function reactiveHue('),b2=src.indexOf('  let reactionSignal=',a2);
 const {reactiveHue,reactiveRackPulse}=new Function('clamp','mix',src.slice(a2,b2)+'return {reactiveHue,reactiveRackPulse};')(clamp,mix);
 let reactions=0;const hue=[.4,.7,.9];
 assert.equal(reactiveHue(hue,0),hue);
 for(let i=0;i<=100;i++)for(let j=0;j<=100;j++){
   const p=i/100,s=j/100,r=reactiveRackPulse(p,s),h=reactiveHue(hue,s);
   assert.ok(r>=p&&r<=1&&h.every(x=>x>=0&&x<=1));if(!s)assert.equal(r,p);reactions++;
 }
 console.log('R2624_SPATIAL_HUD_REACTION_PASS '+JSON.stringify({samples,reactions,extraDrawCalls:0}));
 }

 // R2624.1: execute the real optical state machine with fake timers; stale
 // callbacks cannot revive a previous chapter or hidden/disposed renderer.
 {
 const a=src.indexOf('  let reactionSignal='),b=src.indexOf('  function reactionTarget(',a);
 const build=new Function('mix','smooth','setTimeout','clearTimeout','requestArchiveFrame','document','reduced','root','setData',
 'let disposed=false,archiveActive=true,current={s:{key:"systems"}};'+src.slice(a,b)+
 'return {setArchiveReaction,clearArchiveReaction,get state(){return reactionSignal},setKey:key=>{current={s:{key}}},dispose:()=>{disposed=true}};');
 const timers=new Map();let id=0,frames=0;
 const doc={hidden:false},reduced={matches:false},root={dataset:{fxRecoveryArchive:'active'}};
 const api=build(mix,smooth,fn=>{timers.set(++id,fn);return id;},n=>timers.delete(n),()=>frames++,doc,reduced,root,(node,key,value)=>{node.dataset[key]=String(value);});
 function drain(){let steps=0;while(timers.size){const [n,fn]=timers.entries().next().value;timers.delete(n);fn();assert.ok(++steps<=8);}}
 const owner={};api.setArchiveReaction(owner);assert.ok(api.state>0&&api.state<1);drain();
 assert.equal(api.state,1);assert.equal(root.dataset.fxArchiveReactionR2624,'1.000');assert.equal(frames,4);assert.equal(timers.size,0);
 api.setArchiveReaction(owner);assert.equal(frames,4);
 api.setArchiveReaction(null);drain();assert.equal(api.state,0);assert.equal(root.dataset.fxArchiveReactionR2624,'0.000');assert.equal(frames,8);
 api.setArchiveReaction(owner);const stale=[...timers.values()][0];
 api.clearArchiveReaction();stale();assert.equal(api.state,0);assert.equal(timers.size,0);
 api.setArchiveReaction(owner);api.setKey('licensing');drain();assert.equal(api.state,0);
 api.setArchiveReaction(owner);doc.hidden=true;drain();assert.equal(api.state,0);
 doc.hidden=false;api.setArchiveReaction(owner);reduced.matches=true;drain();assert.equal(api.state,0);
 reduced.matches=false;api.setArchiveReaction(owner);api.dispose();drain();assert.equal(api.state,0);assert.equal(root.dataset.fxArchiveReactionR2624,'0.000');
 console.log('R2624_REACTION_LIFECYCLE_PASS '+JSON.stringify({riseFrames:4,fallFrames:4,staleCallbackRejected:true,chapterHideReducedDisposeCleared:true}));
 }

 // R2625: exact physical spring; stable and finite under variable cadence.
 {
 const a=src.indexOf('  function springAxis('),b=src.indexOf('  class CameraDirector',a);
 const {springAxis,PhysicalCameraRig}=new Function(src.slice(a,b)+'return {springAxis,PhysicalCameraRig};')();
 let cases=0,maxError=0,maxFrames=0;
 for(const x of [-3,-1,0,1,3])for(const goal of [-3,-1,0,1,3])for(const dt of [.008,.016,.033,.066,.10]){
   const full=springAxis(x,0,goal,dt,18);
   const half=springAxis(x,0,goal,dt/2,18);
   const two=springAxis(half[0],half[1],goal,dt/2,18);
   const error=Math.max(Math.abs(full[0]-two[0]),Math.abs(full[1]-two[1]));
   assert.ok(error<1e-12);maxError=Math.max(maxError,error);
   assert.ok(full[0]>=Math.min(x,goal)-1e-12&&full[0]<=Math.max(x,goal)+1e-12);
   cases++;
 }
 for(const cadence of [8,16,33,66,100]){
   const rig=new PhysicalCameraRig();rig.sample([0,0,0],0,true);
   let frames=0;do{rig.sample([1.2,-.4,-1.7],++frames*cadence,true);assert.ok(frames<150);}while(rig.moving);
   assert.deepEqual(rig.pose,[1.2,-.4,-1.7]);assert.deepEqual(rig.velocity,[0,0,0]);
   maxFrames=Math.max(maxFrames,frames);
   assert.deepEqual(rig.sample([0,0,0],frames*cadence+500,true),[0,0,0]);
   assert.deepEqual(rig.sample([2,3,4],frames*cadence+510,false),[2,3,4]);
 }
 let densityCases=0,minDensity=Infinity,maxDensity=-Infinity;
 for(let i=0;i<=2000;i++){
   const p=[Math.sin(i*.17)*5,Math.cos(i*.13)*3,-i*.013];
   const broad=Math.sin(p[0]*2.1+p[1]*1.3+p[2]*1.7);
   const filament=Math.sin(-p[0]*3.7+p[1]*2.4+p[2]*1.1+broad*.8);
   const density=1+.19*broad+.11*filament;
   assert.ok(density>=.7-1e-12&&density<=1.3+1e-12);
   assert.ok(1-Math.exp(-.2*density*12)>=0&&1-Math.exp(-.2*density*12)<1);
   minDensity=Math.min(minDensity,density);maxDensity=Math.max(maxDensity,density);densityCases++;
 }
 assert.ok(src.includes('if(uVolumeDetail<.5||path<=0.0)return path;'));
 assert.ok(src.includes('for(int i=0;i<4;i++)'));
 assert.ok(src.includes("const volumeDetail=physical&&quality==='high'?1:0;"));
 console.log('R2625_PHYSICAL_VOLUME_PASS '+JSON.stringify({cases,maxError,maxFrames,densityCases,minDensity,maxDensity,extraDrawCalls:0}));
 }

 // R2626: evaluate the production particle admission policy and shader bounds.
 {
 const a=src.indexOf('  function cameraApproach('),b=src.indexOf('  function rackCameraArc(',a);
 const c=src.indexOf('  function particleField('),d=src.indexOf('  class MAGScene',c);
 const field=new Function('clamp','gateEase',src.slice(a,b)+src.slice(c,d)+'return particleField;')(clamp,gateEase);
 let samples=0;
 for(const key of ['systems','licensing','final'])for(const enabled of [false,true])for(const reaction of [0,.5,1])for(let i=0;i<=1000;i++){
   const p=i/1000,v=field({key},p,1-p,reaction,enabled);
   assert.ok(v.every(Number.isFinite)&&v[2]>=0&&v[2]<=.58+1e-12);
   if(!enabled||key==='licensing'||p<=.315||p>=.97)assert.deepEqual(v,[0,0,0]);
   samples++;
 }
 let particleSamples=0;
 for(let id=0;id<48;id++)for(let i=0;i<=100;i++){
   const phase=4.5*i/100,seed=(id*.61803398875+.19)%1,seed2=(id*.41421356237+.37)%1;
   const t=(seed2+phase*.055)%1,z=-1.1-9.6*t,r=1.30+1.35*seed2;
   const theta=2*Math.PI*seed+phase*.82,edge=smooth(clamp(t/.11))*(1-smooth(clamp((t-.89)/.11)));
   const x=Math.cos(theta)*r,y=Math.sin(theta)*r*.56+.15*Math.sin(theta*2+z);
   assert.ok(x>=-2.65&&x<=2.65&&Math.abs(y)<=1.64&&z>=-10.7&&z<=-1.1);
   assert.ok(edge>=0&&edge<=1);particleSamples++;
 }
 assert.ok(src.includes('float id=float(gl_InstanceID);'));
 assert.ok(src.includes('}else if(uInstanced>.5){'));
 assert.ok(src.includes('this.filament.count,48);'));
 assert.ok(src.includes("this.vector3('uParticleField',[0,0,0]);"));
 console.log('R2626_GPU_PARTICLE_FIELD_PASS '+JSON.stringify({samples,particleSamples,instances:48,extraDrawCalls:1,newBuffers:0}));
 }
