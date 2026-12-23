'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('docs/scifi-ui/scripts/formatx-deferred-css-r487.js','utf8');
const html=fs.readFileSync('docs/scifi-ui/index.html','utf8');
const worker=fs.readFileSync('billing-worker/src/production-content-entry.js','utf8');
const key='formatx-deferred-css-r487.js?v=20261126-r2257-single-activation-task-r2351-paint-watchdog-r2538-inflight-css-r2576-pending-watchdog-r2644-shared-style-snapshot-r2779-postpaint-fetch-r2782-native-archive-reaction-r2811-first-gesture';
assert.ok(html.includes(key)&&worker.includes(key));
class Link{
 constructor(){this.media='print';this.dataset={fxR487Media:'all'};this._sheet={};this.sheetReads=0;this.handlers={};}
 get sheet(){this.sheetReads++;return this._sheet;}
 set sheet(v){this._sheet=v;}
 addEventListener(n,f){this.handlers[n]=f;}
 hasAttribute(){return false;}
}
function run({buffered=false,hidden=false,missing=false,inactive=false,copies=0}={}){
 let now=0,id=0,paintObserver=null,disconnects=0,events=0,queries=0;
 const jobs=new Map(),frames=new Map(),listeners=new Map(),link=new Link(),root={dataset:{}};
 if(missing)link.sheet=null;if(inactive)link.dataset.fxR487Media='not all';
 const links=[link,...Array.from({length:copies},()=>{const l=new Link();l.sheet=link.sheet;return l;})];let mediaChecks=0;
 let completed=[];let retries=0;
 Object.defineProperty(link,'href',{get(){return this._href||'https://formatx.example/style.css';},set(v){this._href=v;retries++;}});
 const doc={documentElement:root,visibilityState:hidden?'hidden':'visible',readyState:'complete',
  querySelectorAll:()=>{queries++;return links;},addEventListener:(n,f)=>listeners.set(n,f),removeEventListener:n=>listeners.delete(n)};
 class PO{static supportedEntryTypes=['paint'];constructor(f){paintObserver=f;}observe(){}disconnect(){disconnects++;}}
 const perf={getEntriesByName:(name,type)=>type==='resource'?completed:(buffered?[{}]:[])};
 new Function('document','navigator','location','window','PerformanceObserver','performance','HTMLLinkElement','requestAnimationFrame','cancelAnimationFrame','setTimeout','clearTimeout','addEventListener','dispatchEvent','CustomEvent','URLSearchParams','URL',src)(doc,{userAgent:''},{search:''},{PerformanceObserver:PO,matchMedia:()=>{mediaChecks++;return {matches:true};}},PO,perf,Link,
  f=>{frames.set(++id,f);return id;},i=>frames.delete(i),
  (f,ms)=>{jobs.set(++id,{f,at:now+ms});return id;},i=>jobs.delete(i),()=>{},()=>events++,class{},class{get(){return null;}},URL);
 return {root,link,doc,links,queries:()=>queries,newLink:()=>new Link(),pending:()=>jobs.size,mediaChecks:()=>mediaChecks,retries:()=>retries,complete:end=>{completed=[{responseEnd:end}];},events:()=>events,disconnects:()=>disconnects,
  paint:()=>paintObserver?.({getEntries:()=>[{name:'first-contentful-paint'}]}),
  show:()=>{doc.visibilityState='visible';buffered=true;listeners.get('visibilitychange')?.();},
  step:t=>{now=t;for(const [i,j] of [...jobs])if(j.at<=now){jobs.delete(i);j.f();}},
  frame:()=>{for(const [i,f] of [...frames]){frames.delete(i);f();}},
  active:()=>link.media==='all'};
}
let x=run({buffered:true});x.frame();x.step(0);assert.equal(x.active(),true);x.step(2000);assert.equal(x.events(),1);
x=run();x.step(1199);assert.equal(x.active(),false);x.step(1200);assert.equal(x.active(),false);x.frame();x.step(1200);assert.equal(x.active(),true);assert.equal(x.disconnects(),1);
x=run();x.paint();x.frame();x.step(10);x.step(1200);assert.equal(x.events(),1);assert.equal(x.root.dataset.fxDeferredCssReasonR526,'observed-fcp');
x=run({hidden:true});x.step(1200);assert.equal(x.active(),true);assert.equal(x.root.dataset.fxDeferredCssReasonR526,'hidden-tab-fail-open');
x=run({hidden:true});x.show();x.frame();x.step(0);assert.equal(x.active(),true);assert.equal(x.events(),1);assert.equal(x.root.dataset.fxDeferredCssReasonR526,'visibility-buffered-fcp');
console.log('R2351 five paint watchdog paths and exact Worker delivery: PASS');

 // R2538: late successful CSS must not restart; completed failures recover once.
 x=run({buffered:true,missing:true});x.frame();x.step(0);x.step(1600);x.step(3200);assert.equal(x.retries(),0);x.complete(3500);x.link.sheet={};x.step(4800);assert.equal(x.retries(),0);
 x=run({buffered:true,missing:true});x.frame();x.step(0);x.complete(100);x.step(1600);assert.equal(x.retries(),0);x.step(3200);assert.equal(x.retries(),1);assert.equal(x.link.dataset.fxCssRecoveryReasonR2054,'completed-response-without-stylesheet');x.step(4800);assert.equal(x.retries(),1);
 x=run({buffered:true,missing:true});x.frame();x.step(0);x.link.handlers.error();assert.equal(x.retries(),1);x.link.handlers.load();assert.equal(x.link.dataset.fxCssRetryR2054,'loaded');x.step(1600);assert.equal(x.retries(),1);
 x=run({buffered:true,missing:true,inactive:true});x.frame();x.step(0);x.complete(100);x.step(1600);x.step(3200);assert.equal(x.retries(),0);
 x=run({buffered:true,missing:true});x.frame();x.step(0);x.step(1600);x.step(3200);x.step(4800);x.step(6400);assert.equal(x.retries(),0);x.link.handlers.error();assert.equal(x.retries(),1);
 console.log('R2538 slow in-flight, completed failure, explicit error, inactive media, bounded unknown state: PASS');

 // R2576: attached styles never start recovery; shared media is checked once.
 x=run({buffered:true,copies:19});x.frame();x.step(0);assert.equal(x.pending(),0);assert.equal(x.mediaChecks(),0);assert.equal(x.events(),1);
 x=run({buffered:true,missing:true,copies:19});x.frame();x.step(0);assert.equal(x.pending(),1);assert.equal(x.mediaChecks(),0);
 x.step(1600);assert.equal(x.mediaChecks(),1);assert.equal(x.pending(),1);
 for(const link of x.links)link.sheet={};x.step(3200);assert.equal(x.pending(),0);assert.equal(x.mediaChecks(),1);
 x=run({buffered:true,missing:true,inactive:true});x.frame();x.step(0);assert.equal(x.pending(),1);x.step(1600);assert.equal(x.pending(),0);assert.equal(x.mediaChecks(),0);
 x=run({buffered:true,missing:true,inactive:true});x.frame();x.step(0);x.link.media='all';x.complete(100);x.step(1600);x.step(3200);assert.equal(x.retries(),1);assert.equal(x.pending(),0);
 x=run({buffered:true,missing:true});x.frame();x.step(0);x.link.isConnected=false;x.step(1600);assert.equal(x.pending(),0);assert.equal(x.retries(),0);
 console.log('R2576 recovery watchdog: PASS zero loaded-sheet timers, 20 shared media queries -> 1, viewport change and detached cleanup');

// R2644: a fresh activation snapshot preserves late stylesheet insertion.
// No duplicate activation selector and no second eligibility read.
x=run({buffered:true,copies:19});
const late=x.newLink();x.links.push(late);
assert.equal(x.queries(),1);
x.frame();x.step(0);
assert.equal(x.queries(),2);
assert.equal(late.media,'all');
assert.equal(typeof late.handlers.error,'function');
assert.equal(x.root.dataset.fxDeferredCssCountR487,'21');
assert.equal(x.pending(),0);
x=run({buffered:true,missing:true,copies:19});
x.frame();x.step(0);
for(const link of x.links)link.sheetReads=0;
x.step(1600);
assert.equal(x.links.reduce((sum,link)=>sum+link.sheetReads,0),20);
assert.equal(x.mediaChecks(),1);
assert.equal(x.pending(),1);
for(const link of x.links){link.sheet={};link.sheetReads=0;}
x.step(3200);
assert.equal(x.links.reduce((sum,link)=>sum+link.sheetReads,0),20);
assert.equal(x.pending(),0);
console.log('R2644 shared style snapshot: PASS two total selectors, late insertion, 20 eligibility reads instead of 40, all recovery paths retained');
