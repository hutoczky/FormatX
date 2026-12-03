'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('.github/scripts/report-lighthouse-metrics.cjs','utf8');
const a=src.indexOf('function workAttribution('),b=src.indexOf('const paintDetails=',a);
assert.ok(a>=0&&b>a);
const work=new Function(src.slice(a,b)+'return workAttribution;')();
const empty=work({});
assert.equal(empty.bootupAuditAvailable,false);
assert.equal(empty.longTaskAuditAvailable,false);
assert.equal(empty.networkAuditAvailable,false);
assert.deepEqual(empty.longTasks,[]);
const detail=items=>({details:{items}});
const result=work({
 'bootup-time':detail([{url:'a.js',total:25,scripting:20},{url:'b.js',total:100,scripting:80,scriptParseCompile:15}]),
 'long-tasks':detail([{url:'a.js',duration:55,startTime:12},{duration:500,startTime:70}]),
 'network-requests':detail([{url:'font',resourceType:'Font',endTime:999},{url:'page',resourceType:'Document',endTime:90},{url:'late.css',resourceType:'Stylesheet',endTime:200}])
});
assert.equal(result.bootup[0].url,'b.js');
assert.equal(result.bootup[1].scriptParseCompileMs,null);
assert.equal(result.longTasks[0].url,null);
assert.equal(result.longTasks[0].durationMs,500);
assert.deepEqual(result.lateCriticalRequests.map(x=>x.url),['late.css','page']);
assert.ok(result.bootupAuditAvailable&&result.longTaskAuditAvailable&&result.networkAuditAvailable);
const many=work({'long-tasks':detail(Array.from({length:100},(_,i)=>({duration:i,startTime:i})))});
assert.equal(many.longTasks.length,20);
assert.equal(many.longTasks[0].durationMs,99);
console.log('R2512 Lighthouse attribution: missing audits, ranking, null attribution, resource filtering and bounded output PASS');

// R2530: current and legacy network timing fields, explicit zero and missing.
const network=work({'network-requests':detail([
 {url:'modern.css',resourceType:'Stylesheet',networkRequestTime:0,networkEndTime:245,startTime:19,endTime:20},
 {url:'legacy.js',resourceType:'Script',startTime:10,endTime:90},
 {url:'unknown.js',resourceType:'Script',networkRequestTime:'20',networkEndTime:null},
 {url:'invalid.js',resourceType:'Script',networkRequestTime:NaN,networkEndTime:Infinity,startTime:0,endTime:40}
])}).lateCriticalRequests;
assert.deepEqual(network.map(x=>[x.url,x.startMs,x.endMs]),[['modern.css',0,245],['legacy.js',10,90],['invalid.js',0,40],['unknown.js',null,null]]);
const evidence=new Function(src.slice(src.indexOf('function performanceEvidence('),b)+'return performanceEvidence;')();
const missing=evidence({});assert.deepEqual(missing.scoreLoss,[]);assert.deepEqual(missing.assetOpportunities,[]);assert.equal(missing.lcpSelector,null);
const e=evidence({lighthouseVersion:'test',categories:{performance:{auditRefs:[{id:'lcp',weight:25},{id:'tbt',weight:30},{id:'missing',weight:10},{id:'debug',weight:0}]}},audits:{
 lcp:{score:.6},tbt:{score:1},missing:{score:null},debug:{score:0},
 'largest-contentful-paint-element':{details:{items:[{subItems:{items:[{node:{selector:'#hero h1',snippet:'<h1>',nodeLabel:'Heading'}}]}}]}},
 'unused-css-rules':detail([{url:'big.css',wastedBytes:70000,totalBytes:90000},{url:'small.css',wastedBytes:1000}]),
 'unminified-javascript':detail([{url:'app.js',wastedBytes:20000,wastedMs:0},{wastedBytes:100000}])
}});
assert.equal(e.lcpSelector,'#hero h1');assert.equal(e.lcpNodeLabel,'Heading');assert.equal(e.scoreLoss[0].id,'lcp');assert.ok(Math.abs(e.scoreLoss[0].pointsLost-100*25*.4/55)<1e-10);assert.equal(e.scoreLoss[1].pointsLost,0);assert.deepEqual(e.assetOpportunities.map(x=>x.url),['big.css','app.js','small.css']);assert.equal(e.assetOpportunities[1].wastedMs,0);
const modern=evidence({audits:{'lcp-breakdown-insight':{details:{items:[{type:'node',selector:'#image'}]}},'largest-contentful-paint-element':{errorMessage:'unavailable'}}});assert.equal(modern.lcpSelector,'#image');assert.equal(modern.lcpAuditError,'unavailable');
console.log('R2530 Lighthouse network schema, nested LCP node, score loss and ranked assets: PASS');
