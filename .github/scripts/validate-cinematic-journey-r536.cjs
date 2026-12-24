'use strict';

const fs = require('fs');
const assert = require('assert');

const read = p => fs.readFileSync(p,'utf8');
const index = read('docs/scifi-ui/index.html');
const css = read('docs/scifi-ui/styles/formatx-cinematic-journey-r536.css');
const js = read('docs/scifi-ui/scripts/formatx-cinematic-journey-r536.js');
const depth = read('docs/scifi-ui/styles/formatx-desktop-depth-r1958.css');

assert.equal((index.match(/formatx-cinematic-journey-r536\.css/g)||[]).length,1,'R536 CSS must load exactly once');
assert.equal((index.match(/formatx-desktop-depth-r1958\.css/g)||[]).length,1,'R1958 desktop depth CSS must load exactly once');
for(const token of ['photographic depth pass','fx-c536-world','fx-c536-iris','fx-c536-vignette','drop-shadow(0 20px 20px','data-fx-scroll-budget-r1660']) assert.ok(depth.includes(token),`R1958 depth contract missing: ${token}`);
assert.equal((index.match(/formatx-cinematic-journey-r536\.js/g)||[]).length,1,'R536 JS must load exactly once');
assert.ok(!index.includes('data-fx-cinematic-continuity-r535'),'R535 active bootstrap must be retired');
assert.ok(index.includes('data-fx-r487-deferred-style="true"'),'R536 visual CSS must stay post-FCP deferred');
assert.equal((index.match(/data-fx-deferred-css-r487="true"/g)||[]).length,1,'R487 deferred CSS scheduler must load exactly once in source');
assert.ok(index.includes('formatx-deferred-css-r487.js?v=20261126-r2257-single-activation-task-r2351-paint-watchdog-r2538-inflight-css-r2576-pending-watchdog-r2644-shared-style-snapshot-r2779-postpaint-fetch-r2782-native-archive-reaction-r2811-first-gesture'),'R487 updated FCP scheduler revision missing from source');
assert.ok(read('docs/scifi-ui/scripts/formatx-deferred-css-r487.js').includes('visible-tab-fcp-watchdog'),'R487 must activate when the FCP observer fails to fire');

for (const token of [
  '#hero','#live-os-overview','.fx-category-deck--standalone','#experience','#capabilities',
  '#pricing','#system','#network','.fx-origin-proof','.fx-award-proof','#user-feedback','#resources','footer.site-footer'
]) assert.ok(js.includes(token),'R536 scene coverage missing '+token);

for (const token of [
  'window.FormatXLivingCore || window.FormatXCoreMobileV69',
  'surfacePulse?.','requestRender?.',
  'MutationObserver','formatx:magbirthcomplete','formatx:loop',
  'all-content-actions-preserved-one-native-mag',
  'scroll-interaction-driven-no-idle-raf',
  'fxCinematicLivingIdentityR1723',
  'canonical-organism-scene-physiology-only'
]) assert.ok(js.includes(token),'R536 runtime contract missing '+token);

assert.ok(!js.includes('setShape?.'),'R1723 cinematic journey must not request alternate body shapes');
assert.ok(!js.includes('setInterval('),'R536 must not use an idle interval');
assert.ok(!js.includes("createElement('canvas')"),'R536 must not create or duplicate a MAG canvas');
assert.ok(css.includes('pointer-events:none!important'),'R536 film layer must not intercept user input');
assert.ok(css.includes('@media (prefers-reduced-motion:reduce)'),'R536 reduced-motion fail-open missing');
assert.ok(!/animation:[^;]*infinite/.test(css),'R536 must not run infinite CSS animations');

/* R1948 — first viewport progressive disclosure contract. */
for (const token of [
  'fxCinematicDisclosureR1948',
  'hero-core-dormant-global-hud-noncore-scene-open-zero-idle'
]) assert.ok(js.includes(token),'R1948 runtime disclosure contract missing '+token);

for (const token of [
  'production-r1948-hero-progressive-disclosure-zero-idle',
  '[data-fx-cinematic-scene-r536="core"] .fx-c536-hud',
  '[data-fx-cinematic-scene-r536="core"] .fx-c536-track',
  '[data-fx-cinematic-scene-r536="core"] .fx-c536-iris',
  ':not([data-fx-cinematic-scene-r536="core"]) .fx-c536-hud',
  '(min-width:901px)',
  '(prefers-reduced-motion:no-preference)'
]) assert.ok(css.includes(token),'R1948 hero disclosure CSS contract missing '+token);


console.log('PASS: R1948 cinematic journey preserves one canonical organism, keeps the hero optically clean, opens global telemetry after the core scene and remains zero-idle.');


/* R2635 — deferred bootstrap must not read document geometry before actual
   boot. Existing scene nodes retain identity and do not receive no-op writes. */
{
  let layoutReads=0;
  const root={dataset:{},get scrollHeight(){layoutReads++;return 4200;}};
  const document={documentElement:root,readyState:'loading',addEventListener(){}};
  let scrollReads=0;
  // R2834: the original scalar argument hid a real browser scrollY getter.
  const scope={document,matchMedia:()=>({matches:false}),URLSearchParams,
    location:{search:'',hash:''},navigator:{userAgent:'Mozilla/5.0'},
    get scrollY(){scrollReads++;return 0;},innerHeight:900,
    performance:{now:()=>0},addEventListener(){},removeEventListener(){}};
  new Function('scope','with(scope){'+js+'}')(scope);
  assert.equal(scrollReads,0,'Deferred journey registration must never read scrollY before real intent');
  assert.equal(layoutReads,0,'Deferred journey registration must not force document layout');
  assert.equal(root.dataset.fxCinematicJourneyR536,'deferred-first-paint-r1737');
  const start=js.indexOf('  function cacheGeometry('),end=js.indexOf('  function updateHud(',start);
  assert.ok(start>=0&&end>start);
  const measure=new Function('document','root','innerHeight', 'let scrollRange=1;'+js.slice(start,end)+'cacheGeometry("boot");return scrollRange;');
  assert.equal(measure(document,root,900),3300);
  assert.equal(measure(document,root,5000),1);
  assert.equal(layoutReads,2);

  const a=js.indexOf('  function anatomy('),b=js.indexOf('  function discover(',a);
  let writes=0;
  class HTMLElement {}
  const layer=new HTMLElement(),bridge=new HTMLElement(),node=new HTMLElement();
  node.classList={contains:()=>true,add(){writes++;}};
  node.dataset=new Proxy({fxC536Kind:'core'},{set(o,k,v){writes++;o[k]=v;return true;}});
  node.querySelector=s=>s.includes('anatomy')?layer:bridge;
  const anatomy=new Function('HTMLElement','document',js.slice(a,b)+'return anatomy;')(HTMLElement,{});
  assert.strictEqual(anatomy(node,'core'),layer);
  assert.equal(writes,0,'Unchanged scene refresh must not rewrite attributes');
  assert.strictEqual(anatomy(node,'heart'),layer);
  assert.equal(writes,1);
  assert.equal(node.dataset.fxC536Kind,'heart');
  assert.ok(index.includes('r2446-fast-scroll-math-r2635-deferred-layout'));
  console.log('R2635 deferred geometry and scene identity: PASS');
}

/* R2665: frozen discovery, HUD and paint baselines; preserve exact scene values. */
{
 const patches=[["    scenes=next.sort((x,y)=>x.top-y.top).map((item,index)=>({...item,index}));","    // R2665: the unpublished discovery records are already exclusively owned.\n    next.sort((x,y)=>x.top-y.top);\n    for(let i=0;i<next.length;i++)next[i].index=i;\n    scenes=next;"],["    if (hudCode) hudCode.textContent = def.code;\n    if (hudTitle) hudTitle.textContent = def[language()];\n    if (hudMeta) hudMeta.textContent = language()==='en' ? 'LIVING SYSTEM / ONE CONTINUOUS SCENE' : 'ÉLŐ RENDSZER / EGY FOLYAMATOS JELENET';","    // R2665: retain existing text nodes when the HUD content has not changed.\n    const lang=language(),title=def[lang];\n    const meta=lang==='en'?'LIVING SYSTEM / ONE CONTINUOUS SCENE':'ÉLŐ RENDSZER / EGY FOLYAMATOS JELENET';\n    if(hudCode&&hudCode.textContent!==def.code)hudCode.textContent=def.code;\n    if(hudTitle&&hudTitle.textContent!==title)hudTitle.textContent=title;\n    if(hudMeta&&hudMeta.textContent!==meta)hudMeta.textContent=meta;"],["      scenes.forEach(scene=>{\n        if(Math.abs(scene.index-active)>1)return;","      // R2665: discovery maintains sorted contiguous indices; visit only the\n      // three scenes whose optical variables can change in this frame.\n      for(let i=Math.max(0,active-1),end=Math.min(scenes.length,active+2);i<end;i++){\n        const scene=scenes[i];"],["        setPaintVar(scene.node,'--fx-c536-scene-energy',se.toFixed(4));\n      });","        setPaintVar(scene.node,'--fx-c536-scene-energy',se.toFixed(4));\n      }"]];
 let previous=js;
 for(const [old,current] of patches){assert.equal(previous.split(current).length,2);previous=previous.replace(current,old);}
 const pick=(source,a,b)=>{const start=source.indexOf(a),end=source.indexOf(b,start);assert.ok(start>=0&&end>start);return source.slice(start,end);};
 const makeDiscovery=source=>new Function('document','HTMLElement','anatomy','definitions','scrollY','root',
 'let scenes=[],active=0;'+pick(source,'  function discover()','  function cacheGeometry(')+'discover();return scenes;');
 let discoveries=0;
 for(const count of [1,2,3,8,13,32]){
   for(let seed=0;seed<64;seed++){
     class Node{constructor(i){this.dataset={};this.i=i;}getBoundingClientRect(){return {top:(this.i*17+seed*3)%11,height:1+this.i%5};}}
     const nodes=Array.from({length:count},(_,i)=>new Node(i));
     const defs=nodes.map((_,i)=>({selector:String(i),key:'k'+i,code:'c'+i}));
     defs.push({...defs[0],key:'duplicate'});
     const doc={querySelector:k=>nodes[Number(k)]},anatomy=()=>null,root={dataset:{}};
     const a=makeDiscovery(previous)(doc,Node,anatomy,defs,150,root),b=makeDiscovery(js)(doc,Node,anatomy,defs,150,root);
     assert.deepEqual(b.map(x=>[x.node.i,x.index,x.top,x.height,x.bottom]),a.map(x=>[x.node.i,x.index,x.top,x.height,x.bottom]));
     assert.ok(b.every((x,i)=>x.index===i&&x.node===nodes[x.node.i]));
     discoveries++;
   }
 }
 const hud=source=>new Function('hudCode','hudTitle','hudMeta','language',pick(source,'  function updateHud(','  function applyCoreScene(')+'return updateHud;');
 const buildHud=source=>{
   let writes=0,lang='hu';
   const cells=Array.from({length:3},()=>{let value='';return {get textContent(){return value;},set textContent(v){writes++;value=v;}};});
   return {run:hud(source)(...cells,()=>lang),lang:v=>lang=v,values:()=>cells.map(x=>x.textContent),writes:()=>writes};
 };
 const h0=buildHud(previous),h1=buildHud(js);
 const def={code:'MAG',hu:'MAG',en:'CORE'},heart={code:'SYS',hu:'RENDSZER',en:'SYSTEM'};
 for(let i=0;i<1000;i++){const scene={def:i<750?def:heart};const lang=i<500?'hu':'en';h0.lang(lang);h1.lang(lang);h0.run(scene);h1.run(scene);assert.deepEqual(h0.values(),h1.values());}
 assert.equal(h0.writes(),3000);assert.equal(h1.writes(),7);
 const oldStart='      scenes.forEach(scene=>{',newStart='      // R2665: discovery maintains sorted contiguous indices;';
 const makePaint=(source,start)=>new Function('scenes','active','y','innerHeight','clamp','setPaintVar',pick(source,start,'      const progressValue='));
 let samples=0,oldVisits=0,newVisits=0;
 const paint0=makePaint(previous,oldStart),paint1=makePaint(js,newStart);
 for(const count of [1,2,3,8,13,32])for(let active=0;active<count;active++)for(const y of [0,20,900,4500,9000])for(const height of [390,768,2160]){
   const scenes=Array.from({length:count},(_,index)=>({index,node:index,top:index*840,height:500+index*3}));
   const x=[],z=[],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
   paint0(scenes,active,y,height,clamp,(...args)=>x.push(args));paint1(scenes,active,y,height,clamp,(...args)=>z.push(args));
   assert.deepEqual(z,x);oldVisits+=count;newVisits+=z.length/2;samples++;
 }
 console.log('R2665 scene ownership and optical paint: PASS '+JSON.stringify({discoveries,samples,oldVisits,newVisits,hudBefore:h0.writes(),hudAfter:h1.writes()}));
}
