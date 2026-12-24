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
 const matchMedia=query=>{if(query!=='(min-width:901px) and (prefers-reduced-motion:no-preference)')throw new Error('viewport contract '+query);return {matches:!['mobile','reduced'].includes(scenario)};};
 const canonicalHeader=()=>{repairs++;return true},canonicalControls=()=>scenario!=='unprepared';
 const reconcile=force=>{if(force)health++;return true;},schedule=()=>{};
 const setTimeout=(f,delay)=>{const h={f,delay,active:true};timers.push(h);return h;},clearTimeout=h=>{h.active=false;};
 class ResizeObserver{constructor(cb){this.cb=cb;this.closed=false;observer=this;}observe(e){this.target=e;}disconnect(){this.closed=true;}}
 class MutationObserver{observe(){} disconnect(){}}
 ${boot}
 boot();
 const before={repairs,health,pending:initialGeometryPending};
 if(['natural','deadline','wide-coarse','wide-no-pointer'].includes(scenario)){
   if(scenario!=='deadline')observer.cb();else timers.find(x=>x.delay===250).f();
   observer.cb();
 }
 return {before,after:{repairs,health,pending:initialGeometryPending},closed:observer?.closed??null};
`);
for(const mode of ['natural','deadline','wide-coarse','wide-no-pointer']){
 const r=build(mode);assert.deepEqual(r.before,{repairs:1,health:0,pending:true});assert.deepEqual(r.after,{repairs:1,health:1,pending:false});assert.equal(r.closed,true);
}
assert.equal(build('missing').after.health,1);assert.equal(build('unprepared').after.health,1);
for(const mode of ['mobile','reduced']){const r=build(mode);assert.deepEqual(r.before,{repairs:0,health:1,pending:false});assert.equal(r.closed,null);}
console.log('R2862_CONTROL_NATURAL_LAYOUT_PASS immediate structural binding, actual health on natural layout or 250ms fallback, no duplicate verification');

;(()=>{
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const s=fs.readFileSync('docs/scifi-ui/scripts/formatx-control-owner-r268.js','utf8');const a=s.indexOf('function visibleControl('),b=s.indexOf('// R2588:',a);assert.ok(a>=0&&b>a);
const make=new Function('mode',`class HTMLElement{constructor(){this.hidden=false;this.inert=false;this.parentElement=null;this.classList={contains:()=>true};this.style={display:'grid',visibility:'visible',opacity:'1'};}getAttribute(){return null}getBoundingClientRect(){return {width:this.style.display==='none'?0:44,height:this.style.display==='none'?0:44}}}class HTMLButtonElement extends HTMLElement{};const root={dataset:{}},topbar=new HTMLElement(),hero=new HTMLElement(),grid=new HTMLElement(),space=new HTMLElement(),controls=new HTMLElement(),mag=new HTMLButtonElement(),lang=new HTMLButtonElement(),menu=new HTMLButtonElement(),sound=new HTMLButtonElement(),ask=new HTMLButtonElement(),publicSound=new HTMLButtonElement(),publicAsk=new HTMLButtonElement();mag.parentElement=lang.parentElement=menu.parentElement=topbar;controls.parentElement=space;topbar.querySelector=s=>s==='.brand'?{}:s.includes('mag-button')?mag:lang;hero.querySelector=s=>s.includes('controls-r204')?controls:grid;grid.querySelector=()=>space;controls.querySelector=s=>s.includes('pause')?null:s.includes('sound')?sound:ask;const canonicalTopbar=()=>topbar,getComputedStyle=e=>e.style,document={getElementById:id=>id==='menu-toggle'?menu:id==='fx-reference-header-sound'?publicSound:publicAsk};if(mode!=='legacy'){root.dataset.fxReferenceInteractiveLabels='ready';controls.inert=true;sound.style.display=ask.style.display='none';}if(mode==='hidden-label')publicAsk.style.display='none';if(mode==='non-inert')controls.inert=false;if(mode==='hidden-sound')publicSound.style.visibility='hidden';if(mode==='hidden-legacy'){delete root.dataset.fxReferenceInteractiveLabels;controls.inert=false;}${s.slice(a,b)};return healthy(hero,false);`);
for(const [mode,ok] of [['legacy',true],['active',true],['hidden-label',false],['hidden-sound',false],['non-inert',false],['hidden-legacy',false]])assert.equal(make(mode),ok,mode);
console.log('R2868_ACTUAL_ACTIVE_CONTROL_HEALTH_PASS six actual source cases');

})();
