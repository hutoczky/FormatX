'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const s=fs.readFileSync('docs/scifi-ui/scripts/formatx-cinematic-archive-r1987.js','utf8');
assert.doesNotThrow(()=>new Function(s));
const a=s.indexOf('  function cinemaHostsForSync('),b=s.indexOf('  function syncCinema(',a);
const {select,syncInteraction}=new Function(s.slice(a,b)+'return {select:cinemaHostsForSync,syncInteraction:syncFolioInteraction};')();
const hosts=Array.from({length:8},(_,i)=>({id:i,inert:false}));
let previous,visits=0;
function step(active){
 const list=select(hosts,previous,active);
 for(const host of list){syncInteraction(host,active!==null,host===active);visits++;}
 previous=active;
 assert.ok(hosts.every(h=>h.inert===(active!==null&&h!==active)));
 return list.length;
}

/* R2700: the permanent renderer may compile during the Three intro, but it
   cannot submit concealed frames until the authored titanium crossfade. */
{
 const native=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
 const from=native.indexOf('    function introOwnsVisibleFrame(){');
 const to=native.indexOf('    function blocked(){',from);
 assert.ok(from>=0&&to>from,'native intro lease bounds');
 const make=new Function('root','stage',native.slice(from,to)+'return introOwnsVisibleFrame;');
 const state=(attribute,live,concealed)=>make({
   getAttribute:()=>attribute,dataset:{fxMagBirthLiveR533:live}
 },{dataset:{fxBirthConcealedR2174:concealed}})();
 assert.equal(state('active','active','true'),true);
 assert.equal(state('active','active','post-assembly-reveal'),false);
 assert.equal(state(null,'complete','true'),false);
 assert.equal(state(null,'active','true'),true);
 const complete=native.match(/listen\(document,'formatx:magbirthcomplete',(\(\)=>\{[^\n]*\}),\{passive:true\}\);/);assert.ok(complete,'native completion must wake after early skip');
 const invoke=new Function('pending','let deferredNativeResizeR2829=pending,steps=[];const resize=()=>steps.push(\"resize\"),schedule=n=>steps.push(n);('+complete[1]+')();return steps;');
 assert.deepEqual(invoke(false),[2]);assert.deepEqual(invoke(true),['resize',2]);
 console.log('R2700 intro/native visible-frame lease: PASS 5 assertions');
}
assert.equal(step(null),8);
for(let i=0;i<1000;i++)assert.equal(step(null),0);
let transitions=0;
for(const host of [...hosts,...hosts.slice().reverse()]){
 const old=previous,initial=step(host);
 assert.equal(initial,old===null?8:old===host?1:2);
 if(old&&old!==host)transitions++;
 for(let i=0;i<1000;i++)assert.equal(step(host),1);
}
assert.equal(transitions,14);
assert.equal(select(hosts,{id:'removed'},hosts[0]).length,8);
assert.equal(select(hosts,undefined,hosts[0]).length,8);
console.log('R2398_TWO_HOST_TRANSITIONS_PASS '+JSON.stringify({transitions,hostsBefore:8,hostsAfter:2,fullResyncPreserved:true}));
assert.equal(step(null),8);
previous=undefined;assert.equal(step(null),8);
assert.ok(s.includes('lastSyncedCinemaHost=activeHost;'));
assert.ok(s.includes('function discover(){\n    lastSyncedCinemaHost=undefined;'));
// R2693: execute the actual restore handler rather than requiring adjacent
// source lines. R2691 legitimately resumes admission before folio resync.
{
 const start=s.indexOf('    function onPageShow(event){'),end=s.indexOf("    addEventListener('pageshow',onPageShow",start);
 assert.ok(start>=0&&end>start);
 const simulate=new Function('persisted',`
 let archiveConnectSuspended=true,lastSyncedCinemaHost={},lastGpu=123,idleComposed=true,requests=0,invalidates=0;
 const root={dataset:{}},archiveConnectQueue={request(){requests++;}},invalidate=()=>invalidates++;
 `+s.slice(start,end)+`
 onPageShow({persisted});
 return {archiveConnectSuspended,hostReset:lastSyncedCinemaHost===undefined,lastGpu,idleComposed,requests,invalidates,state:root.dataset.fxArchiveLifecycleR2288};
 `);
 assert.deepEqual(simulate(true),{archiveConnectSuspended:false,hostReset:true,lastGpu:0,idleComposed:false,requests:1,invalidates:1,state:'restored'});
 assert.deepEqual(simulate(false),{archiveConnectSuspended:true,hostReset:false,lastGpu:123,idleComposed:false,requests:0,invalidates:1,state:undefined});
}

console.log('R2333 active folio traversal: PASS; '+visits+' visits');

let inertWrites=0,stored=false;
const panel={get inert(){return stored},set inert(v){stored=v;inertWrites++}};
for(let i=0;i<1000;i++)syncInteraction(panel,false,false);
assert.equal(inertWrites,0);
syncInteraction(panel,true,false);assert.equal(panel.inert,true);
for(let i=0;i<1000;i++)syncInteraction(panel,true,false);
assert.equal(inertWrites,1);
syncInteraction(panel,true,true);assert.equal(panel.inert,false);
syncInteraction(panel,true,false);syncInteraction(panel,false,false);
assert.equal(panel.inert,false);assert.equal(inertWrites,4);
console.log('R2397_NATIVE_FOLIO_INTERACTION_PASS home, selected and hidden states; 2000 unchanged samples without extra writes');

/* R2399: exact original inline priorities survive an owner detachment. */
const laneStart=s.indexOf('  function setHeroCanvasLaneFront('),laneEnd=s.indexOf('  function setLegacyHeroHidden(',laneStart);
assert.ok(laneStart>=0&&laneEnd>laneStart);
let lookups=0,currentHero;
function makeHero(){
 const values=new Map([['z-index',['7','important']],['background',['navy','']]]);
 let writes=0;
 return {isConnected:true,values,get writes(){return writes},style:{
 getPropertyValue:k=>values.get(k)?.[0]||'',
 getPropertyPriority:k=>values.get(k)?.[1]||'',
 setProperty:(k,v,p='')=>{writes++;values.set(k,[v,p])},
 removeProperty:k=>{writes++;values.delete(k)}
 }};
}
const hud={matches:false};
const lane=new Function('document','mobileHudQuery','let heroVisualState=null;'+s.slice(laneStart,laneEnd)+'return setHeroCanvasLaneFront;')({getElementById:()=>{lookups++;return currentHero}},hud);
for(let i=0;i<1000;i++)lane(false);
assert.equal(lookups,0);
const first=currentHero=makeHero();
lane(true);assert.equal(lookups,1);assert.equal(first.writes,4);
for(let i=0;i<1000;i++)lane(true);
assert.equal(lookups,1);assert.equal(first.writes,4);
// R2624: a live breakpoint change must reconcile only the z-index.
hud.matches=true;lane(true);assert.deepEqual(first.values.get('z-index'),['0','important']);assert.equal(first.writes,5);
for(let i=0;i<1000;i++)lane(true);assert.equal(first.writes,5);
hud.matches=false;lane(true);assert.deepEqual(first.values.get('z-index'),['55','important']);assert.equal(first.writes,6);assert.equal(lookups,1);
first.isConnected=false;
const second=currentHero=makeHero();
lane(true);assert.equal(lookups,2);
assert.deepEqual([...first.values],[['z-index',['7','important']],['background',['navy','']]]);
second.isConnected=false;currentHero=null;
lane(false);assert.equal(lookups,2);
assert.deepEqual([...second.values],[['z-index',['7','important']],['background',['navy','']]]);
console.log('R2399_HERO_LANE_OWNER_PASS 2000 stable samples without lookups; detached owners restored');

/* R2400: preserve actual ResizeObserver subscriptions across rediscovery. */
const obsStart=s.indexOf('  function syncSceneObservation('),obsEnd=s.indexOf('  function discover(',obsStart);
assert.ok(obsStart>=0&&obsEnd>obsStart);
const reconcile=new Function(s.slice(obsStart,obsEnd)+'return syncSceneObservation;')();
const observed=new Set(),live=new Set();let adds=0,removes=0;
const observer={observe(node){assert(!live.has(node));live.add(node);adds++},unobserve(node){assert(live.delete(node));removes++}};
const nodes=Array.from({length:8},()=>({}));
const wrap=nodes=>nodes.map(node=>({node}));
reconcile(null,observed,wrap(nodes));assert.equal(adds,0);
reconcile(observer,observed,wrap(nodes));assert.equal(adds,8);
for(let i=0;i<1000;i++)reconcile(observer,observed,wrap(i%2?nodes:nodes.slice().reverse()));
assert.equal(adds,8);assert.equal(removes,0);
const replacement={},next=[...nodes.slice(1),replacement];
reconcile(observer,observed,wrap(next));assert.equal(adds,9);assert.equal(removes,1);
assert.deepEqual(observed,live);assert(!live.has(nodes[0]));assert(live.has(replacement));
reconcile(observer,observed,[]);assert.equal(removes,9);assert.equal(observed.size,0);
assert.ok(s.includes('observedSceneNodes.clear();'));
console.log('R2400_RESIZE_OBSERVER_REUSE_PASS 1000 rediscoveries without resubscription; replacement and removal verified');

/* R2403: use the actual selection function, without a DOM or GPU. */
const selectStart=s.indexOf('  let pendingFooterRetention=null;');
assert.ok(s.indexOf('  function selectLiveChapter(){')>selectStart);
const selectEnd=s.indexOf('  function samePaintedSelection(',selectStart);
assert.ok(selectStart>=0&&selectEnd>selectStart);
let geometryReads=0;
const selection=new Function('get',
  'let journeyArmed=false,introDone=false,current=null,scenes=[{}],reactionKey="";'+
  'function clearArchiveReaction(){reactionKey="";}'+
  'const root={dataset:{fxArchiveExperience:"pending"}};'+
  'const setData=(node,k,v)=>{node.dataset[k]=v};'+
  'const ScrollTimelineController={get};function discover(){scenes=[{}]}'+
  s.slice(selectStart,selectEnd)+
  'return {step(armed,intro,ready){journeyArmed=armed;introDone=intro;root.dataset.fxArchiveExperience=ready?"ready":"pending";return selectLiveChapter()},state(){return {current,phase:root.dataset.fxArchiveCurrent}}};'
)(()=>{geometryReads++;return {s:{key:'ecosystem'},progress:.4}});
for(let i=0;i<1000;i++){
  assert.equal(selection.step(false,true,true),false);
  assert.equal(selection.step(true,false,true),false);
  assert.equal(selection.step(true,true,false),false);
}
assert.equal(geometryReads,0);
assert.deepEqual(selection.state(),{current:null,phase:'none'});
assert.equal(selection.step(true,true,true),true);
assert.equal(geometryReads,1);
assert.equal(selection.state().phase,'ecosystem');
assert.equal(selection.step(true,true,false),false);
assert.equal(geometryReads,1);
assert.deepEqual(selection.state(),{current:null,phase:'none'});
console.log('R2403_READY_BEFORE_LAYOUT_PASS 3000 pre-ready selections without geometry reads');

/* R2553: actual folio preparation versus frozen previous implementation. */
{
 const start=s.indexOf('  function prepareCinemaHosts(){'),end=s.indexOf('  const cinematicAnchorOverrides=',start);
 assert.ok(start>=0&&end>start);
 const reference="  function prepareCinemaHosts(){\n    // R2230: measure every unique native section BEFORE moving even one\n    // child. Interleaving host.getBoundingClientRect() with prior\n    // appendChild()/height writes forced 7 expensive layout flushes.\n    // One read phase + one write phase retains all original DOM nodes.\n    const originalHeights=new Map();\n    for(const scene of scenes){\n      const host=scene.node.closest('main#main-content > section.scene,main#main-content > section.fx-category-deck--standalone,main#main-content > section#live-os-overview');\n      if(!(host instanceof HTMLElement)||originalHeights.has(host))continue;\n      if(!host.querySelector(':scope > .fx-archive-cinema-folio-r2030')){\n        originalHeights.set(host,Math.max(520,host.getBoundingClientRect().height||host.offsetHeight));\n      }\n    }\n    root.dataset.fxArchiveLayoutBatchR2230='read-before-write';\n    root.dataset.fxArchiveLayoutReadCountR2230=String(originalHeights.size);\n    for(const scene of scenes){\n      const host=scene.node.closest('main#main-content > section.scene,main#main-content > section.fx-category-deck--standalone,main#main-content > section#live-os-overview');\n      if(!(host instanceof HTMLElement))continue;\n      scene.cinemaHost=host;\n      let panel=host.querySelector(':scope > .fx-archive-cinema-folio-r2030');\n      if(!panel){\n        const oldHeight=originalHeights.get(host)||520;\n        panel=document.createElement('div');\n        panel.className='fx-archive-cinema-folio-r2030';\n        panel.setAttribute('role','region');\n        panel.setAttribute('aria-label','FormatX MAG cinematic content');\n        // Adding one wrapper preserves the source section's layout anchor,\n        // its own events and all real interactive descendants.\n        const nodes=Array.from(host.childNodes);\n        for(const node of nodes)panel.appendChild(node);\n        host.appendChild(panel);\n        // The actual original HTML is the ONLY readable archive display.\n        // One discreet physical source ID lives inside that same document,\n        // never as a second overlapping card near the living MAG.\n        const sourceMarker=document.createElement('span');\n        sourceMarker.className='fx-mag-folio-origin-r2041';\n        sourceMarker.setAttribute('aria-hidden','true');\n        panel.prepend(sourceMarker);\n        // Inline important chapter sizing wins over older high-specificity\n        // content-visibility/intrinsic-height rules, which otherwise collapse\n        // mobile sections to ~62px during the DOM-to-paper handoff.\n        if(!host._fxArchiveOriginalHeights){\n          host._fxArchiveOriginalHeights=['min-height','height','max-height'].map(name=>[\n            name,host.style.getPropertyValue(name),host.style.getPropertyPriority(name)\n          ]);\n        }\n        host.style.setProperty('min-height','165dvh','important');\n        host.style.setProperty('height','165dvh','important');\n        host.style.setProperty('max-height','165dvh','important');\n        host.dataset.fxCinemaAnchorHeight=String(Math.round(oldHeight));\n      }\n      if(!cinemaHosts.includes(host))cinemaHosts.push(host);\n      scene.cinemaPanel=panel;\n    }\n    if(cinemaHosts.length){\n      // Actual document order, not the blueprint's editorial source order.\n      entryReactorHost=cinemaHosts.reduce((first,host)=>\n        !first||(host.compareDocumentPosition(first)&Node.DOCUMENT_POSITION_FOLLOWING)?host:first,null);\n      cinemaPrepared=true;\n      root.dataset.fxArchiveCinemaPrepared=String(cinemaHosts.length);\n      // R2377: preparation must not remove interactive content from the\n      // idle home layout. Transfer the originals only on archive entry.\n    }\n  }\n\n";
 function simulate(code){
   let closestCalls=0,queryCalls=0,layoutReads=0,writes=0,lateReads=0;
   let serial=0;
   const detach=node=>{if(node.parent){const i=node.parent.childNodes.indexOf(node);if(i>=0)node.parent.childNodes.splice(i,1);node.parent=null;}};
   class Element{
     constructor(name){this.name=name;this.id=++serial;this.parent=null;this.childNodes=[];this.dataset={};this.className='';this.attrs={};this.values=new Map();
       this.style={getPropertyValue:k=>this.values.get(k)?.[0]||'',getPropertyPriority:k=>this.values.get(k)?.[1]||'',setProperty:(k,v,p)=>{writes++;this.values.set(k,[v,p]);}};
     }
     appendChild(node){writes++;detach(node);this.childNodes.push(node);node.parent=this;return node;}
     prepend(node){writes++;detach(node);this.childNodes.unshift(node);node.parent=this;}
     setAttribute(k,v){writes++;this.attrs[k]=v;}
     querySelector(){queryCalls++;return this.childNodes.find(x=>x.className==='fx-archive-cinema-folio-r2030')||null;}
     closest(){closestCalls++;let p=this;while(p&&!p.isHost)p=p.parent;return p;}
     getBoundingClientRect(){layoutReads++;if(writes)lateReads++;return {height:this.height};}
     compareDocumentPosition(other){return this.order<other.order?4:2;}
   }
   const hosts=[0,1,2].map(i=>{const h=new Element('host'+i);h.isHost=true;h.order=i;h.height=500+100*i;h.values.set('height',['33px','']);return h;});
   const originals=hosts.map((h,i)=>[new Element('a'+i),new Element('b'+i)]);
   for(let i=0;i<hosts.length;i++)for(const child of originals[i])hosts[i].appendChild(child);
   const existing=new Element('existing');existing.className='fx-archive-cinema-folio-r2030';
   for(const node of originals[2])existing.appendChild(node);
   hosts[2].appendChild(existing);
   const detached=new Element('detached');
   const scenes=[{node:originals[1][0]},{node:originals[0][0]},{node:originals[1][1]},{node:originals[2][0]},{node:originals[2][1]},{node:detached}];
   const root={dataset:{}},document={createElement:n=>new Element(n)},Node={DOCUMENT_POSITION_FOLLOWING:4};
   writes=0;
   const run=new Function('scenes','root','document','HTMLElement','Node','let cinemaHosts=[],entryReactorHost=null,cinemaPrepared=false;'+code+'prepareCinemaHosts();return {cinemaHosts,entryReactorHost,cinemaPrepared};');
   const result=run(scenes,root,document,Element,Node);
   for(let i=0;i<hosts.length;i++){
     const panel=hosts[i].childNodes[0];
     assert.ok(originals[i].every(node=>panel.childNodes.includes(node)));
     assert.equal(panel===existing,i===2);
   }
   const snapshot=node=>({name:node.name,className:node.className,dataset:node.dataset,attrs:node.attrs,values:[...node.values],originalHeights:node._fxArchiveOriginalHeights||null,children:node.childNodes.map(snapshot)});
   return {closestCalls,queryCalls,layoutReads,lateReads,writes,root:root.dataset,hosts:hosts.map(snapshot),
     sceneHosts:scenes.map(scene=>scene.cinemaHost?.name||null),
     scenePanels:scenes.map(scene=>scene.cinemaPanel?.name||null),
     entry:result.entryReactorHost?.name,prepared:result.cinemaPrepared,order:result.cinemaHosts.map(h=>h.name)};
 }
 const previous=simulate(reference),current=simulate(s.slice(start,end));
 for(const key of ['layoutReads','lateReads','writes','root','hosts','sceneHosts','scenePanels','entry','prepared','order'])assert.deepEqual(current[key],previous[key],key);
 assert.equal(current.lateReads,0);
 assert.equal(current.closestCalls,6);assert.equal(current.queryCalls,3);
 assert.ok(current.closestCalls<previous.closestCalls&&current.queryCalls<previous.queryCalls);
 console.log('R2553 folio host plan: PASS; closest '+previous.closestCalls+' -> '+current.closestCalls+', panel queries '+previous.queryCalls+' -> '+current.queryCalls+', identical layout reads, native node identities, DOM and state');
}

/* R2562: rebind shared hosts only within one refresh, including replacement and null panels. */
{
 const from=s.indexOf('  function rebindCinemaPanels('),to=s.indexOf('  function discover()',from);
 assert.ok(from>=0&&to>from);
 const rebind=new Function(s.slice(from,to)+'return rebindCinemaPanels;')();
 const previous=new Function('scenes',"      // Rebind existing ONLY; no new WebGL context, no second paper or clone.\n      for(const scene of scenes){\n        const host=scene.node.closest('main#main-content > section.scene,main#main-content > section.fx-category-deck--standalone,main#main-content > section#live-os-overview');\n        scene.cinemaHost=host;\n        scene.cinemaPanel=host?.querySelector(':scope > .fx-archive-cinema-folio-r2030')||null;\n      }");
 let queries=0,closest=0;
 const host=panel=>({panel,querySelector(selector){assert.equal(selector,':scope > .fx-archive-cinema-folio-r2030');queries++;return this.panel;}});
 const a=host({id:'a'}),b=host(null),c=host({id:'c'});
 const node=h=>({host:h,closest(){closest++;return this.host;}});
 const nodes=[node(a),node(a),node(b),node(b),node(c),node(null),node(a)];
 const make=()=>nodes.map(node=>({node,cinemaHost:{stale:true},cinemaPanel:{stale:true}}));
 function compare(){
   const prior=make(),current=make();queries=closest=0;previous(prior);
   const oldQueries=queries,oldClosest=closest;queries=closest=0;rebind(current);
   for(let i=0;i<prior.length;i++){
     assert.equal(current[i].cinemaHost,prior[i].cinemaHost);
     assert.equal(current[i].cinemaPanel,prior[i].cinemaPanel);
   }
   assert.equal(closest,oldClosest);assert.ok(queries<=oldQueries);
   return {oldQueries,newQueries:queries};
 }
 const first=compare();assert.deepEqual(first,{oldQueries:6,newQueries:3});
 a.panel={id:'replacement'};b.panel={id:'new'};nodes[4].host=a;nodes[6].host=null;
 const second=compare();assert.deepEqual(second,{oldQueries:5,newQueries:2});
 const current=make();rebind(current);assert.equal(current[0].cinemaPanel,a.panel);assert.equal(current[2].cinemaPanel,b.panel);assert.equal(current[6].cinemaPanel,null);
 const retire=new Function('previous','scenes',"    const currentNodes=new Set(scenes.map(s=>s.node));\n    for(const node of previous){if(!currentNodes.has(node)&&node.hasAttribute('data-fx-archive-scene'))node.removeAttribute('data-fx-archive-scene');}");
 let writes=0;const oldNode={present:true,hasAttribute(){return this.present;},removeAttribute(){writes++;this.present=false;}};
 const live={present:true,hasAttribute(){return true;},removeAttribute(){throw Error('live node removed');}};
 retire([oldNode,live,oldNode],[{node:live}]);assert.equal(writes,1);
 retire([oldNode,live],[{node:live}]);assert.equal(writes,1);
 console.log('R2562 native folio rebind: PASS '+first.oldQueries+' -> '+first.newQueries+' panel queries, replacement and detached nodes, stale attribute cleanup');
}


/* R2636 — rediscovery shares its already calculated current-node set with
   observer reconciliation; it must not iterate scene records again. */
{
 const start=s.indexOf('  function syncSceneObservation('),end=s.indexOf('  function discover(',start);
 const sync=new Function(s.slice(start,end)+'return syncSceneObservation;')();
 const live=new Set(),seen=new Set();let adds=0,removes=0,maps=0;
 const observer={observe(n){live.add(n);adds++;},unobserve(n){live.delete(n);removes++;}};
 const nodes=Array.from({length:8},()=>({}));
 const list={map(fn){maps++;return nodes.map(node=>fn({node}));}};
 const set=new Set(nodes);
 for(let i=0;i<1000;i++)sync(observer,seen,list,set);
 assert.equal(maps,0);assert.equal(adds,8);assert.equal(removes,0);
 const replacement={},next=new Set([...nodes.slice(1),replacement]);
 sync(observer,seen,list,next);assert.equal(adds,9);assert.equal(removes,1);
 assert.deepEqual(seen,next);assert.deepEqual(live,next);
 sync(observer,seen,list,new Set());assert.equal(removes,9);assert.equal(seen.size,0);
 const before=s.indexOf('    const distinctFolios=new Set();'),after=s.indexOf('\n  }',before);
 assert.ok(before>=0&&after>before);
 const publish=new Function('scenes','root','setData',s.slice(before,after));
 let writes=0;const root={dataset:{}},a={},b={};
 const data=(node,key,value)=>{if(node.dataset[key]!==value){node.dataset[key]=value;writes++;}};
 const scenes=[{cinemaPanel:a},{cinemaPanel:b},{cinemaPanel:a},{cinemaPanel:null}];
 for(let i=0;i<1000;i++)publish(scenes,root,data);
 assert.equal(root.dataset.fxArchiveDistinctFolios,'2');assert.equal(writes,1);
 publish([{cinemaPanel:a}],root,data);assert.equal(root.dataset.fxArchiveDistinctFolios,'1');assert.equal(writes,2);
 console.log('R2636 discovery reuse: PASS 1000 reconciliations, replacement/removal, folio identity and idempotent telemetry');
}

/* R2674: actual intro ownership transition, including parser skip,
   late loading, completed film and real recovery. */
{
 const from=s.indexOf('  function reconcileIntroOwnership(){'),to=s.indexOf('  function init(){',from);
 assert.ok(from>=0&&to>from);
 const build=new Function('root','document','setData',
   'let introDone=false,idleComposed=true;'+s.slice(from,to)+'return {step:reconcileIntroOwnership,state:()=>({introDone,idleComposed})};');
 let scenarios=0;
 for(const owner of ['automation-skip','explicit-skip','active','intro-startup-timeout-r2237',undefined])
 for(const live of [undefined,'active','completed','automation-skip'])
 for(const shell of [false,true])for(const overlay of [false,true])for(const attr of [null,'active']){
   const state={shell,overlay,attr},root={dataset:{fxMagBirthOwnerR533:owner,fxMagBirthLiveR533:live},getAttribute:()=>state.attr};
   const document={getElementById:()=>state.shell?{}:null,querySelector:()=>state.overlay?{}:null};
   const api=build(root,document,(n,k,v)=>{n.dataset[k]=v;});
   const expected=!shell&&!overlay&&attr!=='active'&&!(owner==='active'&&(!live||live==='active'));
   assert.equal(api.step(),expected);
   assert.equal(api.state().introDone,expected);
   assert.equal(api.state().idleComposed,!expected);
   assert.equal(api.step(),false);
   if(!expected){
     state.shell=false;state.overlay=false;state.attr=null;
     root.dataset.fxMagBirthOwnerR533='automation-skip';
     root.dataset.fxMagBirthLiveR533='automation-skip';
     assert.equal(api.step(),true);
     assert.equal(api.state().introDone,true);
   }
   scenarios++;
 }
 const init=s.slice(to,s.indexOf('  window.FormatXArchiveExperience=',to));
 assert.ok(init.includes("document.addEventListener('DOMContentLoaded',()=>{\n        if(reconcileIntroOwnership())invalidate();"));
 assert.ok(init.includes("document.addEventListener('formatx:magbirthcomplete'"));
 console.log('R2674 intro ownership handoff: PASS '+scenarios+' state combinations and exact-once transition');
}

/* R2675: same disposer and exact recovery/terminal release implementation. */
{
 const from=s.indexOf('  function onceArchiveDisposal('),to=s.indexOf('  // R2674: the original HTML',from);
 assert.ok(from>=0&&to>from);
 const code=s.slice(from,to);
 const once=new Function(code.slice(0,code.indexOf('  function stop()'))+'return onceArchiveDisposal;')();
 let calls=0;const cleanup=once(()=>calls++);cleanup();cleanup();assert.equal(calls,1);
 let throws=0;const throwing=once(()=>{throws++;throw Error('disposed');});
 try{throwing();}catch(_){}throwing();assert.equal(throws,1);
 const connectStart=s.indexOf('  function connect(){'),connectEnd=s.indexOf('  function onceArchiveDisposal(',connectStart);
 const build=new Function('root','document','window','queueMicrotask','reduced','MAGScene','ResponsiveExperience','setData',
 'let disposed=false,force=true,audit=false,isolatedMagCheck=false,detach=null,registeredApi=null,registeredCanvas=null,drawPass=null,stage=null,heroHost=null,quality="high",archiveActive=false;'+
 'const PerformanceManager={frameInterval:()=>16};function softwareMagRenderer(){return false}function cancelTransitAck(){}function setLegacyHeroHidden(){}function setHeroCanvasLaneFront(){}function restoreExistingCinemaControls(){}function createHandoff(){}function ensureAIScrollStation(){}function discover(){}function invalidate(){}'+
 'let recoveries=0,stops=0;function releaseArchive(recover){if(recover){recoveries++;detach?.();detach=null;registeredApi=registeredCanvas=null;root.dataset.fxArchiveExperience="context-lost";}else{stops++;disposed=true;}}function stop(){releaseArchive(false)}'+
 code.slice(0,code.indexOf('  function stop()'))+s.slice(connectStart,connectEnd)+
 'return {connect,state:()=>({recoveries,stops,registeredApi})};');
 let scenes=0,disposals=0;class Scene{constructor(){scenes++;}dispose(){disposals++;}render(){}}
 let queued=[];const root={dataset:{}},win={},document={querySelector:()=>({})};
 const make=()=>{let handler=null,pass=null,registered=0;const api={sharedWebGL2:true,stage:{},renderState:{contextLost:false,disposed:false},
 canvas:{getContext:()=>({}),addEventListener:(name,fn)=>{handler=fn;}},
 registerScenePass(p){pass=p;registered++;return()=>p.dispose();}};
 return {api,lost:()=>handler(),dispose:()=>pass.dispose(),count:()=>registered};};
 const r=build(root,document,win,fn=>queued.push(fn),{matches:false},Scene,{restore(){}},(node,k,v)=>{node.dataset[k]=v;});
 const a=make();win.FormatXLivingCore=a.api;r.connect();r.connect();assert.equal(a.count(),1);
 a.api.renderState.contextLost=true;a.lost();a.dispose();queued.shift()();
 assert.equal(disposals,1);assert.equal(r.state().recoveries,1);
 r.connect();assert.equal(a.count(),1);
 const b=make();win.FormatXLivingCore=b.api;r.connect();r.connect();assert.equal(b.count(),1);
 assert.equal(root.dataset.fxArchiveRecoveryR2675,'rebound-native-api');
 a.lost();assert.equal(queued.length,0);assert.equal(r.state().registeredApi,b.api);
 assert.equal(scenes,2);assert.equal(r.state().stops,0);
 console.log('R2675 archive context generation and exactly-once disposal: PASS');
}

/* R2677: actual canonical registry, not a mock replacement. */
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
 const start=source.indexOf('    function createScenePassRegistry('),end=source.indexOf('    const scenePasses=createScenePassRegistry',start);
 assert.ok(start>=0&&end>start);
 const create=new Function(source.slice(start,end)+'return createScenePassRegistry;')();
 let allowed=true,wakes=0,releases=0,cases=0;
 const reg=create(()=>allowed,()=>wakes++);
 const check=(a,b)=>{assert.strictEqual(a,b);cases++;};
 const pass=()=>{};pass.dispose=()=>releases++;
 const first=reg.register(pass);
 check(reg.size,1);check(wakes,1);check(reg.register(pass),first);check(wakes,1);
 first();first();check(reg.size,0);check(releases,1);
 const second=reg.register(pass);first();check(reg.size,1);check(releases,1);
 reg.remove(pass);second();check(reg.size,0);check(releases,2);
 const bad=()=>{throw Error('draw');};bad.dispose=()=>{releases++;throw Error('dispose');};
 const other=()=>{};other.dispose=()=>releases++;
 const badLease=reg.register(bad),otherLease=reg.register(other);
 for(const fn of reg){try{fn();}catch(_){reg.remove(fn);}}
 check(reg.size,1);check(releases,3);badLease();check(releases,3);
 allowed=false;reg.clear();otherLease();reg.clear();check(reg.size,0);check(releases,4);
 reg.register(pass)();check(reg.size,0);check(releases,4);
 allowed=true;reg.register(pass);check(reg.size,1);check(wakes,5);
 allowed=false;reg.clear();check(releases,5);check(reg.size,0);
 assert.match(source,/catch\(error\)\{\s*scenePasses\.remove\(pass,lease\);/);
 assert.ok(source.includes('registerScenePass:pass=>scenePasses.register(pass)'));
 console.log('R2677 canonical scene pass lease: PASS '+cases+' assertions');
}

/* R2688: frame ownership snapshots and reentrant disposal. */
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
 const start=source.indexOf('    function createScenePassRegistry('),end=source.indexOf('    const scenePasses=createScenePassRegistry',start);
 const make=new Function(source.slice(start,end)+'return createScenePassRegistry;')();
 let checks=0;
 const eq=(actual,expected)=>{assert.strictEqual(actual,expected);checks++;};
 let wakes=0,removed=0;
 const reg=make(()=>true,()=>wakes++);
 const late=()=>{},b=()=>{};
 let oldLease,newLease;
 const a=()=>{oldLease();newLease=reg.register(a);reg.register(late);throw Error('old generation');};
 a.dispose=()=>removed++;
 oldLease=reg.register(a);reg.register(b);
 let calls=[];
 for(const [pass,lease] of reg.entries()){
   calls.push(pass===a?'a':pass===b?'b':'late');
   if(pass===a){try{pass();}catch(_){eq(reg.remove(pass,lease),false);}}
 }
 eq(calls.join(','),'a,b');eq(reg.size,3);eq(removed,1);
 eq(reg.register(a),newLease);eq(wakes,4);
 eq([...reg].map(p=>p===a?'a':p===b?'b':'late').join(','),'b,a,late');
 let disposedB=0;
 b.dispose=()=>{disposedB++;reg.register(b);};
 reg.remove(b);eq(disposedB,1);eq(reg.size,2);
 const reg2=make(()=>true,()=>{});
 let cRemoved=0,dRemoved=0;
 const c=()=>{},d=()=>{},z=()=>{};
 c.dispose=()=>{cRemoved++;reg2.register(z);reg2.register(c);reg2.clear();};
 d.dispose=()=>dRemoved++;
 reg2.register(c);reg2.register(d);reg2.clear();
 eq(cRemoved,1);eq(dRemoved,1);eq(reg2.size,0);
 reg2.register(z);eq(reg2.size,1);
 const reg3=make(()=>true,()=>{});
 const p=()=>{},q=()=>{};
 reg3.register(p);reg3.register(q);
 const iterator=reg3.entries();eq(iterator.next().value[0],p);
 reg3.remove(q);reg3.register(q);
 eq(iterator.next().done,true);
 eq([...reg3].length,2);
 assert.ok(source.includes('for(const [pass,lease] of scenePasses.entries())'));
 assert.match(source,/catch\(error\)\{\s*scenePasses\.remove\(pass,lease\);/);
 console.log('R2688 frame generation isolation: PASS '+checks+' assertions');
}

/* R2691: verify actual shared-archive admission queue, including stale tasks. */
{
 const from=s.indexOf('  function createArchiveConnectQueue('),to=s.indexOf('  let archiveConnectSuspended=',from);
 assert.ok(from>=0&&to>from);
 const create=new Function(s.slice(from,to)+'return createArchiveConnectQueue;')();
 let checks=0,allowed=true,api='A',id=0;
 const jobs=new Map(),cancelled=[],connected=[];
 const queue=create(()=>connected.push(api),()=>allowed,callback=>{jobs.set(++id,callback);return id;},timer=>cancelled.push(timer));
 const eq=(actual,expected)=>{assert.strictEqual(actual,expected);checks++;};
 for(let i=0;i<100;i++)queue.request();
 eq(id,1);eq(connected.length,0);
 api='B';jobs.get(1)();jobs.get(1)();
 eq(connected.join(','),'B');
 queue.request();eq(id,2);queue.cancel();queue.cancel();
 eq(cancelled.join(','),'2');
 queue.request();eq(id,3);
 jobs.get(2)();eq(connected.join(','),'B');
 api='C';jobs.get(3)();eq(connected.join(','),'B,C');
 allowed=false;queue.request();eq(id,3);
 allowed=true;queue.request();eq(id,4);allowed=false;
 jobs.get(4)();eq(connected.join(','),'B,C');
 allowed=true;queue.request();eq(id,5);api='D';jobs.get(5)();
 eq(connected.join(','),'B,C,D');
 assert.ok(s.includes("addEventListener('formatx:real3dready',()=>archiveConnectQueue.request(),{passive:true});"));
 assert.ok(s.includes('archiveConnectSuspended=true;\n      archiveConnectQueue.cancel();'));
 assert.ok(s.includes('archiveConnectSuspended=false;\n        archiveConnectQueue.request();'));
 assert.ok(s.includes('queueMicrotask(()=>{if(!disposed&&registeredApi===api)stop();});'));
 console.log('R2691 archive admission queue: PASS '+checks+' assertions; 100 ready notifications coalesced');
}

/* R2695: actual transactional admission, including partial GPU/DOM failure. */
{
 const start=s.indexOf('  function connect(){'),end=s.indexOf('  function stop(){',start);
 assert.ok(start>=0&&end>start);
 const simulate=new Function('mode',`
 let disposed=false,force=true,audit=false,isolatedMagCheck=false,detach=null,registeredApi=null,registeredCanvas=null,drawPass=null,stage=null,heroHost=null,quality='high',archiveActive=false;
 let count=0,allocated=0,freed=0,listeners=0,restores=0,warnings=0,detaches=0,dom=0;
 const root={dataset:{}},reduced={matches:false},document={querySelector:()=>({})},window={};
 const console={warn(){warnings++;}},PerformanceManager={frameInterval:()=>16};
 const softwareMagRenderer=()=>false,queueMicrotask=()=>{},setData=()=>{},cancelTransitAck=()=>{};
 const setLegacyHeroHidden=()=>{},setHeroCanvasLaneFront=()=>{},restoreExistingCinemaControls=()=>{},ResponsiveExperience={restore(){}};
 const createHandoff=()=>{dom++;if(mode==='dom-error')throw Error('DOM fixture');};
 const ensureAIScrollStation=()=>{},discover=()=>{},invalidate=()=>{};
 function releaseArchive(recover){restores++;dom=0;}
 function stop(){disposed=true;}
 const api={sharedWebGL2:true,stage:{},get renderState(){return {contextLost:false,disposed:false,scenePasses:count};},
 canvas:{getContext:()=>mode==='missing-context'?null:{},
 addEventListener(){if(mode==='listener-error')throw Error('listener fixture');listeners++;},
 removeEventListener(){if(listeners)listeners--;}},
 registerScenePass(pass){
   if(mode==='throw-registration')throw Error('registration fixture');
   if(mode==='reject-registration')return()=>{detaches++;};
   count++;return()=>{detaches++;count--;pass.dispose();};
 }};
 window.FormatXLivingCore=api;
 class MAGScene{constructor(){allocated++;if(mode==='retired')window.FormatXLivingCore={};}dispose(){freed++;}render(){}}
 `+s.slice(start,end)+`
 connect();
 if(mode==='success'){connect();detach();}
 return {count,allocated,freed,listeners,restores,warnings,detaches,dom,status:root.dataset.fxArchiveExperience};
 `);
 const cases=[
 ['success', {count:0,allocated:1,freed:1,listeners:0,restores:0,warnings:0,detaches:1,dom:1,status:'ready'}],
 ['missing-context',{count:0,allocated:0,freed:0,listeners:0,restores:1,warnings:1,detaches:0,dom:0,status:'context-error'}],
 ['retired',{count:0,allocated:1,freed:1,listeners:0,restores:1,warnings:1,detaches:0,dom:0,status:'context-error'}],
 ['throw-registration',{count:0,allocated:1,freed:1,listeners:0,restores:1,warnings:1,detaches:0,dom:0,status:'context-error'}],
 ['reject-registration',{count:0,allocated:1,freed:1,listeners:0,restores:1,warnings:1,detaches:1,dom:0,status:'context-error'}],
 ['listener-error',{count:0,allocated:1,freed:1,listeners:0,restores:1,warnings:1,detaches:1,dom:0,status:'context-error'}],
 ['dom-error',{count:0,allocated:1,freed:1,listeners:0,restores:1,warnings:1,detaches:1,dom:0,status:'context-error'}]
 ];
 for(const [mode,expected] of cases)assert.deepEqual(simulate(mode),expected,mode);
 console.log('R2695 transactional archive admission: PASS '+cases.length+' scenarios');
}

// R2785: selection and native reading host must become observable together
// even while the next animation-frame callback is still queued. Exercise
// the production invalidate body, keeping its ordinary per-frame coalescing.
{
  const start=s.indexOf('  function invalidate(){');
  const end=s.indexOf('  // R2691:',start);
  assert.ok(start>=0&&end>start,'R2785 invalidate bounds');
  const readingStart=s.indexOf('  function rememberMobileReading(){');
  const readingEnd=s.indexOf('  function retainLateMobileReading(',readingStart);
  assert.ok(readingStart>=0&&readingEnd>readingStart,'R2797 reading helper bounds');
  const build=new Function(`
    let disposed=false,force=true,journeyArmed=true,cinemaPrepared=true;
    let archiveActive=true,idleComposed=false,idleFastPathSkips=0;
    let current=null,lastCinemaKey='',synchronizingChapterBoundary=false,domRaf=0,raf=0,domComposes=0,footerReturnPending=false;
    let next='systems',committed='',sheet='',title='',boundaryCalls=0,queued=[],reenter=false;
    const root={dataset:{fxArchiveExperience:'ready'}},document={hidden:false},reduced={matches:false};
    const stage={},ResponsiveExperience={dock(){},restore(){}};
    function selectLiveChapter(){current={s:{key:next}};return true;}
    function setPanelState(){}
    function syncCinema(){boundaryCalls++;if(reenter){reenter=false;invalidate();}committed=current.s.key;lastCinemaKey=committed;}
    function requestAnimationFrame(fn){queued.push(fn);return queued.length;}
    function update(){}
    function updateRealContentSheets(){sheet=current.s.key;}
    function updateHandoff(){title=current.s.key;}
    const mobile=()=>false;let mobileReadingSample=null;
    ${s.slice(readingStart,readingEnd)}
    ${s.slice(start,end)}
    return {go(key,nested=false){next=key;reenter=nested;invalidate();return {selected:current.s.key,committed,sheet,title,calls:boundaryCalls,queued:queued.length};}};
  `);
  const fixture=build();
  assert.deepEqual(fixture.go('systems'),{selected:'systems',committed:'systems',sheet:'systems',title:'systems',calls:1,queued:2});
  assert.deepEqual(fixture.go('systems'),{selected:'systems',committed:'systems',sheet:'systems',title:'systems',calls:1,queued:2});
  assert.deepEqual(fixture.go('ecosystem',true),{selected:'ecosystem',committed:'ecosystem',sheet:'ecosystem',title:'ecosystem',calls:2,queued:2});
  assert.deepEqual(fixture.go('diagnostics'),{selected:'diagnostics',committed:'diagnostics',sheet:'diagnostics',title:'diagnostics',calls:3,queued:2});
  assert.deepEqual(fixture.go('systems'),{selected:'systems',committed:'systems',sheet:'systems',title:'systems',calls:4,queued:2});
  console.log('R2785 synchronous original-folio boundary, reentry and frame coalescing: PASS');
}

// R2786: a scheduled footer correction may precede the browser's real
// scroll event. Replay exact observed return coordinates before correction.
{
  const a=s.indexOf('  function footerNavigationWon('),b=s.indexOf('  function retainFooterScreenPosition(',a);
  assert.ok(a>=0&&b>a);
  const won=new Function(s.slice(a,b)+'return footerNavigationWon;')();
  assert.equal(won(6974,13809,14709,14709,7213,378,900),true);
  assert.equal(won(6974,13809,14909,14709,7413,378,900),true);
  assert.equal(won(8300,14724,15569,15569,6779,355,844),true);
  assert.equal(won(13809,13388,14709,14288,378,378,900),false);
  assert.equal(won(14724,12625,15569,13469,355,355,844),false);
  assert.equal(won(13790,13809,14709,14709,397,378,900),false);
  const retention=s.slice(b,s.indexOf('  function selectLiveChapter(){',b));
  assert.ok(retention.indexOf('if(observeNavigation())return;')<retention.indexOf("scrollTo({top:Math.max(0,scrollY+delta)"));
  console.log('R2786 pending footer correction cannot override earlier chapter return: PASS');
}

// R2788: replay the measured document shrink after actual pricing navigation.
{
 const a=s.indexOf('  function footerReentryScrollDelta('),b=s.indexOf('  function selectLiveChapter(){',a);
 assert.ok(a>=0&&b>a);
 const delta=new Function(s.slice(a,b)+'return footerReentryScrollDelta;')();
 const before={top:-212.546875,bottom:1272.453125},after={top:-1285.328125,bottom:199.671875};
 const correction=delta(before,after,468);
 assert.ok(Math.abs(correction+1072.78125)<.001);
 assert.equal(delta(before,{top:-200,bottom:1285},468),0);
 assert.equal(delta({top:700,bottom:1200},after,468),0);
 assert.equal(delta(before,{top:100,bottom:100},468),0);
 assert.equal(delta({top:50,bottom:650},{top:900,bottom:1500},400),850);
 assert.equal(delta(null,after,468),0);
 const inv=s.slice(s.indexOf('  function invalidate(){'),s.indexOf('  function createArchiveConnectQueue('));
 assert.ok(inv.indexOf('if(footerEntry)footerReturnPending=false;')<inv.indexOf('ResponsiveExperience.dock();'));
 assert.ok(inv.indexOf('syncCinema();')<inv.indexOf('footerReentryScrollDelta('));
 console.log('R2788 real footer return preserves selected physical reading point once: PASS');
}

// R2798: late mount after an actual scroll but before scroll-event sampling.
// Exact absolute geometry protects movement inside a chapter, not across it.
{
  const a=s.indexOf('  function lateReadingCorrection('),b=s.indexOf('  function retainLateMobileReading(',a);
  assert.ok(a>=0&&b>a);
  const correction=new Function(s.slice(a,b)+'return lateReadingCorrection;')();
  const prior={y:5130,vh:844,top:-196.59375,bottom:1196};
  assert.equal(correction(prior,5130,844,-3.59375,175),193);
  assert.equal(correction(prior,4565,844,561.40625,175),193);
  assert.equal(correction(prior,4300,844,826.40625,175),0);
  assert.equal(correction(prior,7200,844,-2073.59375,175),0);
  assert.equal(correction(prior,5323,844,-196.59375,175),0);
  assert.equal(correction(prior,5130,844,2195.40625,175),0);
  assert.equal(correction(prior,5130,800,-3.59375,175),0);
  console.log('R2798 late reading correction: PASS unchanged, intra-chapter, prior/next chapter, native browser anchoring, raw-height rejection, resize');
}
