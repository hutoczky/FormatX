'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const menu=fs.readFileSync('docs/scifi-ui/scripts/formatx-menu-owner-r1956.js','utf8');
const wda=fs.readFileSync('docs/scifi-ui/scripts/formatx-wda-controls-r198.js','utf8');
const start=menu.indexOf("window.addEventListener('click',event=>{"),end=menu.indexOf("document.addEventListener('pointerdown'",start);
assert(start>=0&&end>start);
const simulate=new Function(`
 let listener,blocked=0,loads=0,active=null;
 class Element{closest(){return this;}}
 class HTMLButtonElement extends Element{constructor(){super();this.dataset={};this.isConnected=true;}setAttribute(){}}
 class HTMLScriptElement{constructor(){this.dataset={};}addEventListener(n,f){this[n]=f;}remove(){active=null;}}
 const target=new HTMLButtonElement();
 const root={dataset:{}},window={addEventListener:(n,f)=>listener=f};
 const document={querySelector:()=>active,createElement:()=>new HTMLScriptElement(),head:{appendChild:s=>{active=s;loads++;}}};
 ${menu.slice(start,end)}
 return {root,click:(trusted=true)=>listener({isTrusted:trusted,target,preventDefault:()=>blocked++,stopImmediatePropagation:()=>{}}),fail:()=>active.error(),state:()=>({blocked,loads,active:!!active,target:target.dataset.fxAudioState})};
`);
const t=simulate();t.click(false);assert.equal(t.state().loads,0);
t.click();assert.equal(t.state().loads,1);assert.equal(t.state().blocked,1);
t.fail();assert.equal(t.state().active,false);assert.equal(t.state().target,'blocked');
t.click();assert.equal(t.state().loads,2);
t.root.dataset.fxWdaHardening='r263';t.click();assert.equal(t.state().blocked,2);
t.root.dataset.fxAudioOwner='professional-v6';t.click();assert.equal(t.state().blocked,2);
const a=wda.indexOf('  function requestProfessionalAudio()'),b=wda.indexOf('  // r423:',a);
assert(a>=0&&b>a);
const engine=new Function(`
 let loadingAudio=false,pendingToggleAfterLoad=true,active=null,loads=0;
 const root={dataset:{}},button={dataset:{}},AUDIO_SRC='engine.js';
 const document={querySelector:()=>active,createElement:()=>({dataset:{},addEventListener(n,f){this[n]=f;},remove(){active=null;}}),head:{appendChild:s=>{active=s;loads++;}}};
 const ensureButton=()=>button,sync=()=>{},scheduleLayout=()=>{},replayPendingToggle=()=>{};
 ${wda.slice(a,b)}
 return {request:requestProfessionalAudio,fail:()=>active.error(),state:()=>({loads,active:!!active,loadingAudio,pendingToggleAfterLoad,root:root.dataset.fxAudioState,button:button.dataset.fxAudioState})};
`)();
engine.request();engine.fail();assert.equal(engine.state().active,false);assert.equal(engine.state().root,'blocked');assert.equal(engine.state().button,'blocked');
engine.request();assert.equal(engine.state().loads,2);
console.log('R2318 sound ownership handoff and two failed-load retry paths: PASS');

 // R2584: real navigation owner, burst reconciliation and live node replacement.
{
 let writes=0,queries=0;const emitted=[],tasks=[],listeners=new Map(),docListeners=new Map();
 class Element{
   constructor(){
     const attrs=new Map(),classes=new Set();
     this.classList={contains:k=>classes.has(k),add:k=>{writes++;classes.add(k);},remove:k=>{writes++;classes.delete(k);},toggle:(k,on)=>{writes++;if(on)classes.add(k);else classes.delete(k);}};
     this.dataset=new Proxy({}, {set(o,k,v){writes++;o[k]=v;return true;}});
     this.getAttribute=k=>attrs.get(k)??null;this.hasAttribute=k=>attrs.has(k);
     this.setAttribute=(k,v)=>{writes++;attrs.set(k,v);};
     this.removeAttribute=k=>{writes++;attrs.delete(k);};
     Object.defineProperty(this,'hidden',{get:()=>attrs.has('hidden'),set:v=>{writes++;if(v)attrs.set('hidden','');else attrs.delete('hidden');}});
     let type='submit';Object.defineProperty(this,'type',{get:()=>type,set:v=>{writes++;type=v;}});
   }
   closest(){return this;}
 }
 class Button extends Element{}
 const root=new Element(),body=new Element();body.appendChild=n=>{writes++;n.parentElement=body;};
 let button=new Button(),nav=new Element();
 const doc={documentElement:root,body,readyState:'complete',getElementById:k=>{queries++;return k==='menu-toggle'?button:k==='main-nav'?nav:null;},addEventListener:(k,f)=>docListeners.set(k,f)};
 const event=(n,f)=>listeners.set(n,f);
 new Function('document','window','Element','HTMLElement','HTMLButtonElement','addEventListener','queueMicrotask','dispatchEvent','CustomEvent',menu)(doc,{addEventListener(){}},Element,Element,Button,event,f=>tasks.push(f),e=>emitted.push(e.detail),function(n,o){this.detail=o.detail;});
 const burst=()=>{for(let i=0;i<1000;i++)listeners.get(['formatx:controlownerready','formatx:organisminterfaceready','formatx:mobilelayoutready','formatx:languagechange'][i%4])();};
 let before=writes,q=queries;
 burst();assert.equal(tasks.length,1);tasks.shift()();assert.equal(writes,before);assert.equal(queries-q,2);
 const click=()=>docListeners.get('click')({target:button,preventDefault(){},stopImmediatePropagation(){}});
 click();assert.equal(nav.classList.contains('open'),true);assert.equal(button.getAttribute('aria-expanded'),'true');
 button=new Button();nav=new Element();burst();assert.equal(tasks.length,1);tasks.shift()();
 assert.equal(nav.classList.contains('open'),true);assert.equal(button.getAttribute('aria-expanded'),'true');assert.equal(nav.parentElement,body);
 before=writes;q=queries;burst();tasks.shift()();assert.equal(writes,before);assert.equal(queries-q,2);
 click();assert.equal(nav.classList.contains('open'),false);assert.equal(button.getAttribute('aria-expanded'),'false');
 assert.equal(root.dataset.fxMenuOwnerR1956,'closed');
 assert.equal(emitted.filter(e=>e.open).length,2);
 console.log('R2584 menu ownership: PASS 3000 ready events, three reconciliations, zero stable writes, replacement open-state recovery');
}
