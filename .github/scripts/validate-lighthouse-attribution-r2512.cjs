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
