'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const s=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
const a=s.indexOf('    function submitMobileDirectSurfaceFrameR2895('),b=s.indexOf('    function startSurfacePulse(',a);
assert.ok(a>=0&&b>a);
const sim=new Function('opts',`
 const request={source:'r619-shape-control-direct',requestedAt:100},performance={now:()=>opts.time??180};
 let pendingDirectSurfacePulse=opts.consumed?null:request,visible=opts.visible??true,raf=7,scrollTransitPermit=true,burstFrames=1;
 const softwareRenderer=opts.software??true,mobile=opts.mobile??true,readyPublished=true,disposed=false,contextLost=false,paused=!!opts.paused,reduced={matches:!!opts.reduced};
 const scrollY=opts.scroll??0,previousScrollY=0,lastSoftwareScrollY=0,scrollSettleTimer=opts.hold??0,innerWidth=390,innerHeight=844;
 const root={dataset:{fxCoreFirstFrameR1913:'painted',fxArchiveDock:opts.archive?'active':'home'}};
 const document={hidden:!!opts.hidden,querySelector:()=>null},stage={getBoundingClientRect:()=>opts.offscreen?{left:40,right:350,top:1000,bottom:1320,width:310,height:320}:{left:40,right:350,top:200,bottom:520,width:310,height:320}};
 const getComputedStyle=()=>({display:'block',visibility:opts.concealed?'hidden':'visible',opacity:'1'});
 const introOwnsVisibleFrame=()=>!!opts.intro,genomeOwnsVisibleFrame=()=>!!opts.genome,blocked=()=>!visible;
 let starts=0,draws=0,cancels=0;const beginSurfacePulse=(source,now,explicit)=>{if(source===request.source&&explicit)starts++;};
 const render=(now,clock)=>{if(now===clock)draws++;};const cancelAnimationFrame=()=>cancels++;
 ${s.slice(a,b)}
 return {accepted:submitMobileDirectSurfaceFrameR2895(request),starts,draws,cancels,pending:pendingDirectSurfacePulse!==null,visible,burstFrames};
`);
for(const opts of [{consumed:true},{time:2301},{software:false},{mobile:false},{paused:true},{reduced:true},{hidden:true},{intro:true},{genome:true},{archive:true},{hold:1},{scroll:3},{offscreen:true},{concealed:true}]){
 const r=sim(opts);assert.equal(r.accepted,false,JSON.stringify(opts));assert.equal(r.starts,0);assert.equal(r.draws,0);assert.equal(r.cancels,0);
}
for(const visible of [true,false]){
 const r=sim({visible});assert.deepEqual(r,{accepted:true,starts:1,draws:1,cancels:1,pending:false,visible:true,burstFrames:0});
}
assert.match(s,/later\(\(\)=>submitMobileDirectSurfaceFrameR2895\(request\),80\)/);
console.log('R2895 bounded visible mobile native direct admission PASS 14 rejection scenarios and 2 actual one-frame admissions');
