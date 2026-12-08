'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'../..');
const read=rel=>fs.readFileSync(path.join(root,rel),'utf8');
const event=read('docs/scifi-ui/scripts/formatx-event-horizon.js');
const controls=read('docs/scifi-ui/scripts/formatx-control-owner-r268.js');
const shape=read('docs/scifi-ui/scripts/formatx-mag-shape-sync-r476.js');
const governor=read('docs/scifi-ui/scripts/formatx-mobile-render-governor-r426.js');
const mini=read('docs/scifi-ui/scripts/formatx-mini-mag-assistant-r459.js');
const life=read('docs/scifi-ui/scripts/formatx-core-life-r455.js');
for(const [name,source] of Object.entries({event,controls,shape,governor,mini,life})){
  new Function(source);
  assert.doesNotMatch(source,/formatx:referencepause/,`${name}: obsolete manual pause event remains`);
}
assert.doesNotMatch(event,/bindPause\s*\(/,'event owner still binds manual PAUSE');
assert.doesNotMatch(controls,/ensurePause\s*\(/,'control owner still creates manual PAUSE');
assert.doesNotMatch(mini,/togglePause|['"]pause['"]\s*[,\]]/,'Mini MAG still exposes manual motion pause');
// The canonical control health check is intentionally allowed to detect and reject
// stale PAUSE UI. Strip that one exact negative-health probe before enforcing that
// active runtimes do not otherwise read obsolete manual PAUSE state.
const controlsWithoutLegacyHealth=controls.replace("!controls.querySelector('.fx-reference-pause')",'true');
for(const source of [event,controlsWithoutLegacyHealth,mini,life,governor])assert.doesNotMatch(source,/querySelector\([^\n]*fx-reference-pause/,'active runtime still reads manual PAUSE state');
assert.match(event,/fxCanonicalMagMotionR528=['"]living-core-normal-continuous-reduced-background-managed['"]/,'R528 product motion marker missing');
assert.match(shape,/prefers-reduced-motion:\s*reduce/,'reduced-motion ownership missing');
assert.match(shape,/visibilitychange/,'background lifecycle handling missing');
assert.match(shape,/document\.hidden/,'background state check missing');
assert.match(shape,/animation-play-state/,'CSS compositor lifecycle owner missing');
assert.match(shape,/fxPrimaryMagMotionContractR528=['"]living-core-normal-continuous-reduced-background-safe['"]/,'living-core motion contract missing');
assert.doesNotMatch(shape,/animation\.pause\s*\(/,'WAAPI pause lifecycle owner forbidden');
assert.doesNotMatch(shape,/animation\.play\s*\(/,'WAAPI play lifecycle owner forbidden');
assert.match(governor,/fxReferenceMotionPaused/,'automatic zero-idle renderer suspension flag missing');
assert.match(governor,/r528-automatic-idle-flag-no-manual-pause/,'automatic lifecycle marker missing');
assert.match(controls,/!controls\.querySelector\('\.fx-reference-pause'\)/,'control health must reject obsolete PAUSE UI');
assert.match(mini,/reduced-motion-only-no-manual-pause/,'Mini MAG accessibility motion contract missing');
console.log('PASS: R528 living-core contract removes manual MAG pause while preserving reduced-motion and automatic lifecycle suspension.');

 // R2583: run actual synchronization against a reflected-DOM mock.
{
 const source=shape;
 let writes=0,styleWrites=0,queries=0,nextTimer=0;
 const timers=new Map(),events=new Map(),selectors=new Map();
 class Node {
   constructor(){this.dataset=new Proxy({}, {set(o,k,v){writes++;o[k]=String(v);return true;}});
     const values={},priorities={};this.style={getPropertyValue:k=>values[k]||'',getPropertyPriority:k=>priorities[k]||'',setProperty:(k,v,p)=>{styleWrites++;values[k]=v;priorities[k]=p;}};}
 }
 class Canvas extends Node{} class Link extends Node{}
 const root=new Node(),canvas=new Canvas(),reduced={matches:false,addEventListener:(n,f)=>events.set('reduced',f)};
 const keys=['.topbar .fx-reference-mag-button','.fx-mini-mag-launcher-r459','.fx-mini-mag-glyph-r459','.fx-mini-mag-assistant-r459','#hero .fx-crystal-organism-r326-stage'];
 keys.forEach(k=>selectors.set(k,new Node()));selectors.set('#hero .fx-crystal-organism-r326-canvas',canvas);
 const doc={documentElement:root,hidden:false,readyState:'complete',querySelector:k=>{queries++;return selectors.get(k)||null;},createElement:()=>new Link(),head:{appendChild(){}},addEventListener(){}};
 class MO{constructor(f){}observe(){}}
 new Function('document','window','matchMedia','HTMLElement','HTMLCanvasElement','HTMLLinkElement','MutationObserver','addEventListener','setTimeout','clearTimeout',source)(doc,{},()=>reduced,Node,Canvas,Link,MO,(n,f)=>events.set(n,f),f=>{timers.set(++nextTimer,f);return nextTimer;},n=>timers.delete(n));
 const event=n=>events.get(n)();
 const startWrites=writes,startStyle=styleWrites,startQueries=queries;
 for(let i=0;i<1000;i++)event('formatx:real3dready');
 assert.equal(writes,startWrites);assert.equal(styleWrites,startStyle);
 assert.equal(queries-startQueries,6000);
 const replacement=new Node();selectors.set(keys[0],replacement);event('formatx:controlownerready');
 const replacementCanvas=new Canvas();selectors.set('#hero .fx-crystal-organism-r326-canvas',replacementCanvas);event('formatx:real3dready');
 assert.equal(replacementCanvas.dataset.fxMagLife,'breath');assert.equal(replacementCanvas.style.getPropertyValue('animation-play-state'),'running');
 selectors.set('#hero .fx-crystal-organism-r326-canvas',canvas);event('formatx:real3dready');
 assert.equal(replacement.dataset.fxCoreShape,'organism');assert.equal(replacement.dataset.fxMagLife,'breath');
 events.get('formatx:coreinteraction')({detail:{phase:'press'}});
 assert.equal(canvas.dataset.fxMagLife,'pulse');assert.equal(replacement.dataset.fxMagLife,'pulse');
 timers.get(nextTimer)();
 assert.equal(canvas.dataset.fxMagLife,'breath');
 reduced.matches=true;event('reduced');assert.equal(canvas.dataset.fxMagLife,'steady');assert.equal(canvas.style.getPropertyValue('animation-play-state'),'paused');
 reduced.matches=false;event('reduced');assert.equal(canvas.dataset.fxMagLife,'breath');assert.equal(canvas.style.getPropertyValue('animation-play-state'),'running');
 doc.hidden=true;event('visibilitychange');assert.equal(canvas.dataset.fxMagLife,'steady');assert.equal(canvas.style.getPropertyValue('animation-play-state'),'paused');
 doc.hidden=false;event('visibilitychange');assert.equal(canvas.dataset.fxMagLife,'breath');assert.equal(canvas.style.getPropertyValue('animation-play-state'),'running');
 canvas.style.setProperty('animation-play-state','running','');event('formatx:real3dready');assert.equal(canvas.style.getPropertyPriority('animation-play-state'),'important');
 console.log('R2640 MAG sync: PASS 1000 readiness events; 6000 selectors instead of 13000; zero repeated DOM/style writes; replacement canvas/control, pulse, reduced motion and visibility preserved');
}
