'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-early-chapter-anchor-v1.js','utf8');
function scenario(mode){
 const root={dataset:{fxArchiveCinema:mode==='pre-admission'?'home':'active',fxArchiveCinemaChapter:'systems',fxRecoveryNative:'ready'}},listeners={},timers=new Map(),scrolls=[];
 let next=0,now=0,scrollY=100,top=1200,bottom=3600,prevented=false;
 const location={origin:'https://formatxsuite.com',pathname:'/scifi-ui/index.html',search:'',hash:''};
 const target={getBoundingClientRect:()=>({top,bottom,height:bottom-top})};
 const document={documentElement:root,getElementById:id=>id==='experience'?target:{},addEventListener:(type,cb)=>listeners['doc:'+type]=cb};
 const ctx={document,location,URL,innerHeight:1440,performance:{now:()=>now},get scrollY(){return scrollY;},matchMedia:()=>({matches:mode!=='reduced'}),addEventListener:(type,cb)=>listeners[type]=cb,setTimeout:cb=>{timers.set(++next,cb);return next;},clearTimeout:id=>timers.delete(id),requestAnimationFrame:cb=>{timers.set(++next,cb);return next;},cancelAnimationFrame:id=>timers.delete(id),scrollTo:arg=>{scrolls.push(arg);scrollY=arg.top;top=100;bottom=2476;root.dataset.fxArchiveCinemaChapter='ecosystem';}};
 vm.runInNewContext(source,ctx);
 const a={href:'https://formatxsuite.com/scifi-ui/#experience',getAttribute:()=> '#experience',matches:()=>true};
 listeners['doc:click']({target:{closest:()=>a},isTrusted:mode!=='synthetic',defaultPrevented:false,button:0,preventDefault:()=>{prevented=true;}});
 const tick=t=>{now=t;const jobs=[...timers.values()];timers.clear();for(const f of jobs)f(t);};
 if(mode==='reduced'||mode==='synthetic'){assert.equal(prevented,false);assert.equal(timers.size,0);return;}
 assert.equal(prevented,true);assert.equal(location.hash,'#experience');assert.equal(root.dataset.fxEarlyExperience,'pending');
 if(mode==='cancel'){listeners.wheel({isTrusted:true});tick(500);assert.equal(scrolls.length,0);assert.equal(timers.size,0);return;}
 tick(100);assert.equal(scrolls.length,1);assert.equal(root.dataset.fxEarlyExperience,'aligned');
 if(mode==='normal'||mode==='late-drift'||mode==='pre-admission'){
  if(mode==='pre-admission')root.dataset.fxArchiveCinema='active';
  tick(200);tick(300);tick(800);assert.equal(root.dataset.fxEarlyExperience,'tracking-stable');
  if(mode==='late-drift'){root.dataset.fxArchiveCinemaChapter='licensing';top=-3600;bottom=-1200;tick(2500);assert.equal(scrolls.length,2);tick(2600);tick(3200);assert.equal(root.dataset.fxEarlyExperience,'tracking-stable');}
  tick(8200);assert.equal(root.dataset.fxEarlyExperience,'settled');
 }else{if(mode==='wrong'){root.dataset.fxArchiveCinemaChapter='systems';top=1200;bottom=3600;}tick(8200);assert.equal(root.dataset.fxEarlyExperience,mode==='wrong'?'expired':'verified-at-deadline');}
 assert.equal(scrolls.length,mode==='late-drift'?2:1,'no correction after hard deadline');assert.equal(timers.size,0);
}
for(const mode of ['normal','deadline','wrong','cancel','reduced','synthetic','late-drift','pre-admission'])scenario(mode);
console.log('R2860_DEADLINE_REAL_GEOMETRY_CONTRACT_PASS eight scenarios, no post-deadline correction');
