'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const s=fs.readFileSync('billing-worker/src/production-content-entry.js','utf8');
const html=fs.readFileSync('docs/scifi-ui/index.html','utf8');
const layout=fs.readFileSync('docs/scifi-ui/scripts/formatx-mobile-reference-layout-v1.js','utf8');
const a=s.indexOf('function injectReferenceModeBoot('),b=s.indexOf('function injectCriticalFirstPaint(',a);
const constant=s.split('\n').find(l=>l.startsWith('const REFERENCE_MODE_BOOT_SCRIPT ='));
const inject=new Function(constant+'\n'+s.slice(a,b)+'return injectReferenceModeBoot;')();
assert.equal(inject(html),html,'canonical source must not fetch a duplicate boot script');
const legacy='<html><head><title>legacy</title></head><body></body></html>';
const fallback=inject(legacy);
assert.ok(fallback.includes('data-fx-reference-mode-boot-r504="true"'));
assert.equal(inject(fallback),fallback);
const partial='<html><head><script data-fx-intro-bootstrap-r1629="true">r.dataset.fxReferenceProductionR244="desktop";</script></head></html>';
assert.ok(inject(partial).includes('data-fx-reference-mode-boot-r504="true"'));
const inline=html.match(/<script data-fx-intro-bootstrap-r1629="true">([\s\S]*?)<\/script>/)[1];
const dataset={};
for(const mobile of [false,true]){
 for(const key of Object.keys(dataset))delete dataset[key];
 const doc={documentElement:{dataset},head:{},readyState:'loading',addEventListener(){}};
 new Function('document','location','matchMedia','sessionStorage','navigator',inline)(doc,{search:''},()=>({matches:mobile}),{getItem:()=>null},{webdriver:false,userAgent:'normal-browser'});
 assert.equal(dataset.fxReferenceProductionR244,mobile?'ready':'desktop');
 assert.equal(dataset.fxReferenceComposition,mobile?'reference-frame-r244':'desktop-reference-r244');
 assert.equal(dataset.fxReferencePrepaintR1620,mobile?'mobile-ready-first-byte':'desktop-first-byte');
}
console.log('R2340 redundant synchronous reference boot removed; desktop/mobile and legacy fallback: PASS');

// R2509: exercise the real observer, including unchanged reflected writes.
const controls=fs.readFileSync('docs/scifi-ui/scripts/formatx-control-owner-r268.js','utf8');
const audioStart=controls.indexOf('function audioControlDecision('),audioEnd=controls.indexOf('function reconcile(',audioStart);
assert.ok(audioStart>=0&&audioEnd>audioStart);
const callbacks=[],scheduled=[];
class Observer{constructor(cb){callbacks.push(cb);}observe(){}}
const audioRoot={dataset:{fxAudioOwner:'initial',fxAudioState:'off'}};
const bindAudio=new Function('root','MutationObserver','schedule','let audioObserver=null;'+controls.slice(audioStart,audioEnd)+'return bindAudioObserver;')(audioRoot,Observer,x=>scheduled.push(x));
bindAudio();bindAudio();assert.equal(callbacks.length,1);
for(let i=0;i<1000;i++)callbacks[0]([]);
assert.equal(scheduled.length,0);
audioRoot.dataset.fxAudioState='on';callbacks[0]([]);assert.equal(scheduled.pop(),false);
audioRoot.dataset.fxAudioOwner='replacement';callbacks[0]([]);assert.equal(scheduled.pop(),true);
audioRoot.dataset.fxAudioState='off';audioRoot.dataset.fxAudioOwner='new';callbacks[0]([]);assert.equal(scheduled.pop(),true);
for(let i=0;i<1000;i++)callbacks[0]([]);
assert.equal(scheduled.length,0);
assert.ok(controls.includes('&&healthy(hero,mobile)'));
assert.ok(controls.includes('visibleControl(mag)'));
assert.ok(controls.includes('visibleControl(currentMenu)'));
assert.ok(layout.includes("script[data-fx-control-owner-r268]"));
assert.ok(layout.includes("desktop-canonical-owner-r2524"));
const restoreStart=layout.indexOf('function restoreDesktopMenu()'),restoreEnd=layout.indexOf('function adoptLegacyMenu()',restoreStart);
assert.ok(restoreStart>=0&&restoreEnd>restoreStart);
class Button{}
const reference=new Button(),layoutRoot={dataset:{}},queries=[];
const layoutDocument={querySelector(selector){queries.push(selector);return selector==='.fx-reference-menu-button'?reference:selector==='script[data-fx-control-owner-r268]'?{}:null;}};
const restoreDesktop=new Function('document','root','HTMLButtonElement','HTMLElement','let legacyMenu=null;'+layout.slice(restoreStart,restoreEnd)+'return restoreDesktopMenu;')(layoutDocument,layoutRoot,Button,Button);
assert.equal(restoreDesktop(),true);
assert.equal(layoutRoot.dataset.fxReferenceHeaderScope,'desktop-canonical-owner-r2524');
assert.deepEqual(queries,['.fx-reference-menu-button','script[data-fx-control-owner-r268]']);
assert.ok(!controls.includes('bindHeaderObserver'), 'Header owner must not install a style-observing reconciliation loop');
console.log('R2524 canonical desktop header guard and visible owner health; R2509 audio observer PASS');

// R2529: compare the previous and current health predicate without weakening
// visibility, size, parent ownership or retired-control requirements.
{
const from=controls.indexOf('function visibleControl(node)'),to=controls.indexOf('function bindControlObserver(',from);
assert.ok(from>=0&&to>from);
const before="function visibleControl(node){if(!(node instanceof HTMLElement)||node.hidden||node.getAttribute('aria-hidden')==='true')return false;const style=getComputedStyle(node),rect=node.getBoundingClientRect();return style.display!=='none'&&style.visibility!=='hidden'&&Number(style.opacity||1)>.02&&rect.width>=40&&rect.height>=40;}\nfunction healthy(hero,mobile){const topbar=canonicalTopbar(),currentMenu=document.getElementById('menu-toggle'),mag=topbar?.querySelector(':scope > .fx-reference-mag-button'),lang=topbar?.querySelector(':scope > .fx-language-toggle'),controls=hero.querySelector('.fx-reference-controls-r204.fx-reference-controls-r264'),grid=hero.querySelector(':scope > .hero-grid'),space=grid?.querySelector(':scope > .hero-space'),sound=controls?.querySelector(':scope > .fx-three-sound'),ask=controls?.querySelector('.fx-reference-ask');return topbar instanceof HTMLElement&&Boolean(topbar.querySelector('.brand'))&&mag instanceof HTMLButtonElement&&mag.parentElement===topbar&&visibleControl(mag)&&lang instanceof HTMLButtonElement&&lang.parentElement===topbar&&visibleControl(lang)&&currentMenu instanceof HTMLButtonElement&&currentMenu.classList.contains('fx-reference-menu-button')&&currentMenu.parentElement===topbar&&visibleControl(currentMenu)&&controls instanceof HTMLElement&&controls.parentElement===space&&(mobile||visibleControl(sound))&&visibleControl(ask)&&!controls.querySelector('.fx-reference-pause');}\n";
const after=controls.slice(from,to);
let styleReads=0,rectReads=0;
class E{
 constructor(){this.hidden=false;this.parentElement=null;this.styleState={display:'block',visibility:'visible',opacity:'1'};this.rect={width:44,height:44};this.attrs={};this.nodes={};this.classList={contains:()=>true};}
 querySelector(key){return this.nodes[key]||null;}
 getAttribute(key){return this.attrs[key]??null;}
 getBoundingClientRect(){rectReads++;return this.rect;}
}
class B extends E{}
function setup(){
 const topbar=new E(),hero=new E(),grid=new E(),space=new E(),group=new E(),mag=new B(),lang=new B(),menu=new B(),sound=new B(),ask=new B();
 topbar.nodes={'.brand':new E(),':scope > .fx-reference-mag-button':mag,':scope > .fx-language-toggle':lang};
 mag.parentElement=lang.parentElement=menu.parentElement=topbar;
 hero.nodes={'.fx-reference-controls-r204.fx-reference-controls-r264':group,':scope > .hero-grid':grid};
 grid.nodes[':scope > .hero-space']=space;group.parentElement=space;
 group.nodes={':scope > .fx-three-sound':sound,'.fx-reference-ask':ask};
 return {topbar,hero,grid,space,group,mag,lang,menu,sound,ask};
}
function run(source,state,mobile){
 styleReads=rectReads=0;
 const fn=new Function('HTMLElement','HTMLButtonElement','canonicalTopbar','document','getComputedStyle',source+'return healthy;')(E,B,()=>state.topbar,{getElementById:()=>state.menu},node=>{styleReads++;return node.styleState;});
 const result=fn(state.hero,mobile);
 return {result,styleReads,rectReads};
}
let cases=0,saved=0;
const mutations=[s=>{},s=>{s.menu.parentElement=null;},s=>{s.group.parentElement=null;},s=>{s.group.nodes['.fx-reference-pause']=new E();},s=>{s.mag.hidden=true;},s=>{s.lang.attrs['aria-hidden']='true';},s=>{s.menu.styleState.display='none';},s=>{s.sound.styleState.visibility='hidden';},s=>{s.ask.styleState.opacity='.01';},s=>{s.ask.rect.width=39;},s=>{s.mag.styleState.opacity='bad';},s=>{s.topbar.nodes['.brand']=null;},s=>{s.group.nodes['.fx-reference-ask']=null;}];
for(const mobile of [false,true])for(const mutate of mutations){
 const state=setup();mutate(state);
 const a=run(before,state,mobile),b=run(after,state,mobile);
 assert.equal(a.result,b.result);assert.ok(b.styleReads<=a.styleReads);assert.ok(b.rectReads<=a.rectReads);
 saved+=a.rectReads-b.rectReads;cases++;
}
assert.ok(saved>0);
const missing=setup();missing.group.nodes['.fx-reference-pause']=new E();
assert.deepEqual(run(after,missing,false),{result:false,styleReads:0,rectReads:0});
console.log('R2529 equivalent header health: PASS '+cases+' scenarios, '+saved+' unnecessary rect reads eliminated in fixture');
}

/* R2561: canonical class repair, exact order and no redundant writes. */
{
 const start=controls.indexOf('function addClasses('),end=controls.indexOf('function canonicalMenu(',start);
 assert.ok(start>=0&&end>start);
 const add=new Function(controls.slice(start,end)+'return addClasses;')();
 function fixture(initial){
   const values=[...initial];let writes=0;
   return {values,get writes(){return writes;},classList:{contains:token=>values.includes(token),add(...tokens){writes++;for(const token of tokens)if(!values.includes(token))values.push(token);}}};
 }
 let cases=0;
 for(const tokens of [['fx-reference-menu-button','fx-control-owner-r264'],['fx-control-owner-r264'],['fx-reference-controls-r264'],['fx-reference-rail-r264']]){
   for(const initial of [[],['custom'],[tokens[0],'custom'],['custom',...tokens],['custom',...tokens.slice().reverse()]]){
     const old=fixture(initial),current=fixture(initial);
     for(let i=0;i<1000;i++){old.classList.add(...tokens);add(current,...tokens);}
     assert.deepEqual(current.values,old.values);
     assert.equal(old.writes,1000);
     assert.equal(current.writes,tokens.every(t=>initial.includes(t))?0:1);
     const missing=tokens[0],at=current.values.indexOf(missing);current.values.splice(at,1);
     old.values.splice(old.values.indexOf(missing),1);
     old.classList.add(...tokens);add(current,...tokens);
     assert.deepEqual(current.values,old.values);
     cases++;
   }
 }
 for(const token of ["addClasses(current,'fx-reference-menu-button','fx-control-owner-r264')","addClasses(lang,'fx-control-owner-r264')","addClasses(mag,'fx-control-owner-r264')","addClasses(controls,'fx-reference-controls-r264')","addClasses(rail,'fx-reference-rail-r264')","addClasses(sound,'fx-control-owner-r264')"])assert.ok(controls.includes(token));
 assert.ok(controls.includes('&&healthy(hero,mobile)'));
 console.log('R2561 canonical class no-op: PASS '+cases+' scenarios, 20000 reconciliation calls, missing class repair and exact token order');
}

 // R2658: compare the real topbar and health selectors with the previous logic.
{
 const oldTop="function canonicalTopbar(){const bars=Array.from(document.querySelectorAll('.topbar')).filter(node=>node instanceof HTMLElement);if(!bars.length)return null;return bars.find(bar=>bar.querySelector(':scope > .brand'))||bars.find(bar=>bar.querySelector('.brand'))||bars[0];}",oldHealth="function healthy(hero,mobile){\n  const topbar=canonicalTopbar(),currentMenu=document.getElementById('menu-toggle'),mag=topbar?.querySelector(':scope > .fx-reference-mag-button'),lang=topbar?.querySelector(':scope > .fx-language-toggle'),controls=hero.querySelector('.fx-reference-controls-r204.fx-reference-controls-r264'),grid=hero.querySelector(':scope > .hero-grid'),space=grid?.querySelector(':scope > .hero-space'),sound=controls?.querySelector(':scope > .fx-three-sound'),ask=controls?.querySelector('.fx-reference-ask');\n  if(!(topbar instanceof HTMLElement&&Boolean(topbar.querySelector('.brand'))&&mag instanceof HTMLButtonElement&&mag.parentElement===topbar&&lang instanceof HTMLButtonElement&&lang.parentElement===topbar&&currentMenu instanceof HTMLButtonElement&&currentMenu.classList.contains('fx-reference-menu-button')&&currentMenu.parentElement===topbar&&controls instanceof HTMLElement&&controls.parentElement===space&&!controls.querySelector('.fx-reference-pause')))return false;\n  return visibleControl(mag)&&visibleControl(lang)&&visibleControl(currentMenu)&&(mobile||visibleControl(sound))&&visibleControl(ask);\n}";
 const topStart=controls.indexOf('function canonicalTopbar()'),topEnd=controls.indexOf('\nfunction retireLegacyTopbars',topStart);
 const healthStart=controls.indexOf('function healthy(hero,mobile)'),healthEnd=controls.indexOf('\n// R2588:',healthStart);
 assert.ok(topStart>=0&&topEnd>topStart&&healthStart>=0&&healthEnd>healthStart);
 const newTop=controls.slice(topStart,topEnd),newHealth=controls.slice(healthStart,healthEnd);
 let reads=0,styleReads=0,rectReads=0;
 class E{
   constructor(){this.nodes={};this.parentElement=null;this.hidden=false;this.attrs={};this.classList={contains:()=>true};this.styleState={display:'block',visibility:'visible',opacity:'1'};this.rect={width:44,height:44};}
   querySelector(key){reads++;return this.nodes[key]||null;}
   getAttribute(key){return this.attrs[key]??null;}
   getBoundingClientRect(){rectReads++;return this.rect;}
 }
 class B extends E{}
 const topFn=(code,bars)=>new Function('document','HTMLElement',code+'return canonicalTopbar;')({querySelectorAll:()=>bars},E);
 let topCases=0;
 for(let len=0;len<=5;len++){
   for(let mask=0;mask<4**len;mask++){
     const bars=Array.from({length:len},(_,i)=>{const mode=(mask>>(2*i))&3;if(mode===0)return {};const bar=new E();if(mode>=2)bar.nodes['.brand']=new E();if(mode===3)bar.nodes[':scope > .brand']=bar.nodes['.brand'];return bar;});
     assert.equal(topFn(newTop,bars)(),topFn(oldTop,bars)());topCases++;
   }
 }
 const setup=()=>{const topbar=new E(),hero=new E(),grid=new E(),space=new E(),group=new E(),mag=new B(),lang=new B(),menu=new B(),sound=new B(),ask=new B();topbar.nodes={'.brand':new E(),':scope > .fx-reference-mag-button':mag,':scope > .fx-reference-language-toggle':lang};mag.parentElement=lang.parentElement=menu.parentElement=topbar;hero.nodes={'.fx-reference-controls-r204.fx-reference-controls-r264':group,':scope > .hero-grid':grid};grid.nodes[':scope > .hero-space']=space;group.parentElement=space;group.nodes={':scope > .fx-three-sound':sound,'.fx-reference-ask':ask};return {topbar,hero,grid,space,group,mag,lang,menu,sound,ask};};
 const visibleStart=controls.indexOf('function visibleControl(');
 const visible=controls.slice(visibleStart,healthStart);
 const run=(source,s,mobile)=>{reads=styleReads=rectReads=0;const fn=new Function('HTMLElement','HTMLButtonElement','canonicalTopbar','document','getComputedStyle',visible+source+'return healthy;')(E,B,()=>s.topbar,{getElementById:()=>{reads++;return s.menu;}},node=>{styleReads++;return node.styleState;});const result=fn(s.hero,mobile);return {result,reads,styleReads,rectReads};};
 const mutations=[s=>{},s=>{s.topbar=null;},s=>{s.topbar.nodes['.brand']=null;},s=>{s.mag.parentElement=null;},s=>{s.lang.parentElement=null;},s=>{s.menu=null;},s=>{s.menu.parentElement=null;},s=>{s.hero.nodes['.fx-reference-controls-r204.fx-reference-controls-r264']=null;},s=>{s.group.parentElement=null;},s=>{s.group.nodes['.fx-reference-pause']=new E();},s=>{s.mag.hidden=true;},s=>{s.lang.styleState.display='none';},s=>{s.sound.rect.width=39;},s=>{s.ask.rect.height=39;},s=>{s.group.nodes['.fx-reference-ask']=null;}];
 let cases=0,saved=0;
 for(const mobile of [false,true])for(const mutate of mutations){const s=setup();mutate(s);const a=run(oldHealth,s,mobile),b=run(newHealth,s,mobile);assert.equal(a.result,b.result);assert.equal(a.styleReads,b.styleReads);assert.equal(a.rectReads,b.rectReads);assert.ok(b.reads<=a.reads);saved+=a.reads-b.reads;cases++;}
 assert.ok(saved>0);
 console.log('R2658 canonical header selection: PASS '+JSON.stringify({topCases,healthCases:cases,avoidedQueries:saved}));
}
