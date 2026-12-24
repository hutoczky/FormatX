'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const s=fs.readFileSync('docs/scifi-ui/scripts/formatx-control-owner-r268.js','utf8');
assert.ok(s.includes("if(root.dataset.fxControlOwnerR268==='ready'||root.dataset.fxControlOwnerR268==='booting')return;"));
const start=s.indexOf('function boot(){'),end=s.indexOf('let sectionLandingTimer',start);
assert.ok(start>=0&&end>start);
const boot=s.slice(start,end);
const build=new Function('scenario',`
 let applying=false,initialGeometryPending=false,queuedForce=false,bootObserver=null,bootTimer=0,repairs=0,health=0,observer=null,timers=[];
 class HTMLElement{};const hero=new HTMLElement(),document={getElementById:()=>scenario==='missing'?null:hero,body:hero,documentElement:hero};
 const ensureShapeshifter=()=>{},bindAudioObserver=()=>{},ensureReferenceStyle=()=>{};
 const matchMedia=()=>({matches:!['mobile','reduced'].includes(scenario)});
 const canonicalHeader=()=>{repairs++;return true},canonicalControls=()=>scenario!=='unprepared';
 const reconcile=force=>{if(force)health++;return true;},schedule=()=>{};
 const setTimeout=(f,delay)=>{const h={f,delay,active:true};timers.push(h);return h;},clearTimeout=h=>{h.active=false;};
 class ResizeObserver{constructor(cb){this.cb=cb;this.closed=false;observer=this;}observe(e){this.target=e;}disconnect(){this.closed=true;}}
 class MutationObserver{observe(){} disconnect(){}}
 ${boot}
 boot();
 const before={repairs,health,pending:initialGeometryPending};
 if(scenario==='natural'||scenario==='deadline'){
   if(scenario==='natural')observer.cb();else timers.find(x=>x.delay===250).f();
   observer.cb();
 }
 return {before,after:{repairs,health,pending:initialGeometryPending},closed:observer?.closed??null};
`);
for(const mode of ['natural','deadline']){
 const r=build(mode);assert.deepEqual(r.before,{repairs:1,health:0,pending:true});assert.deepEqual(r.after,{repairs:1,health:1,pending:false});assert.equal(r.closed,true);
}
assert.equal(build('missing').after.health,1);assert.equal(build('unprepared').after.health,1);
for(const mode of ['mobile','reduced']){const r=build(mode);assert.deepEqual(r.before,{repairs:0,health:1,pending:false});assert.equal(r.closed,null);}
console.log('R2862_CONTROL_NATURAL_LAYOUT_PASS immediate structural binding, actual health on natural layout or 250ms fallback, no duplicate verification');
