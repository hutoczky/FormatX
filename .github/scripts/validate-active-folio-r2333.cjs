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
assert.ok(s.includes('if(event.persisted){\n        lastSyncedCinemaHost=undefined;'));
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
const lane=new Function('document','let heroVisualState=null;'+s.slice(laneStart,laneEnd)+'return setHeroCanvasLaneFront;')({getElementById:()=>{lookups++;return currentHero}});
for(let i=0;i<1000;i++)lane(false);
assert.equal(lookups,0);
const first=currentHero=makeHero();
lane(true);assert.equal(lookups,1);assert.equal(first.writes,4);
for(let i=0;i<1000;i++)lane(true);
assert.equal(lookups,1);assert.equal(first.writes,4);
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
const selectStart=s.indexOf('  function selectLiveChapter(){');
const selectEnd=s.indexOf('  function samePaintedSelection(',selectStart);
assert.ok(selectStart>=0&&selectEnd>selectStart);
let geometryReads=0;
const selection=new Function('get',
  'let journeyArmed=false,introDone=false,current=null,scenes=[{}];'+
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
