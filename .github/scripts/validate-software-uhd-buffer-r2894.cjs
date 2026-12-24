'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
const a=src.indexOf('    function resize(onlyChanged=false){'),b=src.indexOf('    function blocked(){',a);
assert.ok(a>=0&&b>a);
const create=new Function('softwareRenderer','mobile','reducedMatch',`
 let width=0,height=0,aspect=1,qualityScale=.72,devicePixelRatio=1,viewportCalls=0,widthWrites=0,heightWrites=0;
 let innerWidth=3840,innerHeight=2160,rect={width:3825,height:2084,top:76,bottom:2160,left:0,right:3825},cw=300,ch=150;
 const document={documentElement:{clientWidth:3825},querySelector:()=>({offsetHeight:76})};
 const stage={getBoundingClientRect:()=>rect};
 const reduced={matches:reducedMatch};let introPresentationHost=null,deferredNativeResizeR2829=false;const sculptedTrial=false;
 const auditMode=true,constrainedMobile=false,constrained=false;
 const canvas={get width(){return cw;},set width(v){cw=v;widthWrites++},get height(){return ch;},set height(v){ch=v;heightWrites++}};
 const root={dataset:{},getAttribute:()=>null},gl={viewport:()=>viewportCalls++};
 ${src.slice(a,b)}
 return {resize,paint:()=>root.dataset.fxCoreFirstFrameR1913='painted',
 show:(r,archive)=>{rect=r;root.dataset.fxArchiveDock=archive?'active':'home';root.dataset.fxArchiveCinema=archive?'active':'home';},
 stats:()=>({width,height,aspect,widthWrites,heightWrites,viewportCalls,state:root.dataset.fxSoftwareResizeOffscreenR2892,envelope:root.dataset.fxSoftwareResizeEnvelopeR2890})};
`);
const home={width:3825,height:2084,top:76,bottom:2160,left:0,right:3825};
const archive={width:3840,height:2160,top:0,bottom:2160,left:0,right:3840};
const hidden={width:720.484375,height:620,top:-12628,bottom:-12008,left:1852,right:2572};
const x=create(true,false,false);assert.equal(x.resize(true),true);x.paint();
const initial=x.stats();assert.deepEqual([initial.width,initial.height],[729,404]);assert.equal(initial.envelope,'729x404:729x397');
x.show(archive,true);assert.equal(x.resize(true),true);const active=x.stats();assert.equal(active.envelope,'729x404:718x404');assert.equal(active.widthWrites,initial.widthWrites);assert.equal(active.heightWrites,initial.heightWrites);assert.equal(active.aspect,3840/2160);
x.show(hidden,false);assert.equal(x.resize(true),false);const deferred=x.stats();assert.equal(deferred.state,'deferred');assert.equal(deferred.widthWrites,initial.widthWrites);assert.equal(deferred.heightWrites,initial.heightWrites);
for(let i=0;i<1000;i++)assert.equal(x.resize(true),false);assert.deepEqual(x.stats(),deferred);
x.show(home,false);assert.equal(x.resize(true),true);const back=x.stats();assert.equal(back.state,'returned');assert.equal(back.widthWrites,initial.widthWrites);assert.equal(back.heightWrites,initial.heightWrites);assert.equal(back.aspect,3825/2084);assert.equal(x.resize(true),false);
const hw=create(false,false,false);hw.resize();assert.equal(hw.stats().envelope,undefined);
const mobile=create(true,true,false);mobile.resize();assert.equal(mobile.stats().envelope,undefined);
const reduced=create(true,false,true);reduced.resize();assert.equal(reduced.stats().envelope,undefined);
console.log('R2894 actual resize source: stable UHD home/archive, non-lower axes, 1000 offscreen reports, exact return, native/mobile/reduced unchanged PASS');
