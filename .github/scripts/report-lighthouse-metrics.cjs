'use strict';
const fs=require('node:fs');
const dir=process.argv[2];
const profile=process.env.PROFILE||'unknown';
if(!dir) throw new Error('Usage: node report-lighthouse-metrics.cjs <result-dir>');
const files=fs.readdirSync(dir).filter(f=>/^lhr-.*\.json$/.test(f)).sort();
if(!files.length) throw new Error('No Lighthouse LHR files found');
const metric=(lhr,id)=>lhr.audits?.[id]?.numericValue??null;
const rows=files.map((file,index)=>{
  const lhr=JSON.parse(fs.readFileSync(`${dir}/${file}`,'utf8'));
  const row={
    run:index+1,
    performance:lhr.categories?.performance?.score??null,
    accessibility:lhr.categories?.accessibility?.score??null,
    bestPractices:lhr.categories?.['best-practices']?.score??null,
    seo:lhr.categories?.seo?.score??null,
    fcp:metric(lhr,'first-contentful-paint'),
    lcp:metric(lhr,'largest-contentful-paint'),
    tbt:metric(lhr,'total-blocking-time'),
    cls:metric(lhr,'cumulative-layout-shift'),
    speedIndex:metric(lhr,'speed-index'),
    ttfb:metric(lhr,'server-response-time')
  };
  console.log(`LIGHTHOUSE_METRICS profile=${profile} run=${row.run} performance=${row.performance} fcp=${row.fcp} lcp=${row.lcp} tbt=${row.tbt} cls=${row.cls} speedIndex=${row.speedIndex} ttfb=${row.ttfb}`);
  return row;
});

// R2512: preserve Lighthouse's measured attribution. Do not infer script
// ownership for unattributed long tasks, and never turn missing data into zero.
function workAttribution(audits){
  const number=v=>typeof v==='number'&&Number.isFinite(v)?v:null;
  const items=id=>Array.isArray(audits[id]?.details?.items)?audits[id].details.items:[];
  const boot=items('bootup-time').map(x=>({
    url:typeof x.url==='string'?x.url:null,totalMs:number(x.total),
    scriptingMs:number(x.scripting),scriptParseCompileMs:number(x.scriptParseCompile)
  })).sort((a,b)=>(b.totalMs??-1)-(a.totalMs??-1)).slice(0,20);
  const tasks=items('long-tasks').map(x=>({
    url:typeof x.url==='string'?x.url:null,startMs:number(x.startTime),
    durationMs:number(x.duration)
  })).sort((a,b)=>(b.durationMs??-1)-(a.durationMs??-1)).slice(0,20);
  const requests=items('network-requests').map(x=>({
    url:typeof x.url==='string'?x.url:null,
    startMs:number(x.networkRequestTime)??number(x.startTime),
    endMs:number(x.networkEndTime)??number(x.endTime),
    transferBytes:number(x.transferSize),resourceBytes:number(x.resourceSize),
    resourceType:x.resourceType??null
  })).filter(x=>/^(Script|Stylesheet|Document)$/i.test(x.resourceType||''))
    .sort((a,b)=>(b.endMs??-1)-(a.endMs??-1)).slice(0,20);
  return {bootupAuditAvailable:!!audits['bootup-time']?.details,
    longTaskAuditAvailable:!!audits['long-tasks']?.details,
    networkAuditAvailable:!!audits['network-requests']?.details,
    bootup:boot,longTasks:tasks,lateCriticalRequests:requests};
}

// R2530: report measured score loss and actionable asset-level evidence.
function performanceEvidence(lhr){
  const audits=lhr.audits||{};
  const number=v=>typeof v==='number'&&Number.isFinite(v)?v:null;
  const refs=lhr.categories?.performance?.auditRefs||[];
  const weighted=refs.filter(r=>number(r.weight)>0&&number(audits[r.id]?.score)!==null);
  const total=weighted.reduce((sum,r)=>sum+r.weight,0);
  const scoreLoss=weighted.map(r=>({
    id:r.id,weight:r.weight,score:audits[r.id].score,
    pointsLost:100*r.weight*(1-audits[r.id].score)/total
  })).sort((a,b)=>b.pointsLost-a.pointsLost);
  const findNode=details=>{
    const queue=[details];
    while(queue.length){
      const value=queue.shift();
      if(!value||typeof value!=='object')continue;
      if(value.type==='node'&&(typeof value.selector==='string'||typeof value.snippet==='string'))return value;
      if(value.node&&typeof value.node==='object'&&(typeof value.node.selector==='string'||typeof value.node.snippet==='string'))return value.node;
      for(const key of ['items','subItems','details','value'])if(value[key])queue.push(value[key]);
      if(Array.isArray(value))queue.push(...value);
    }
    return null;
  };
  const legacy=audits['largest-contentful-paint-element']?.details;
  const insight=audits['lcp-breakdown-insight']?.details;
  const node=findNode(legacy)||findNode(insight);
  const assetOpportunities=['unused-css-rules','unminified-css','unminified-javascript','unused-javascript','uses-responsive-images'].flatMap(id=>{
    const items=audits[id]?.details?.items;
    if(!Array.isArray(items))return [];
    return items.filter(x=>typeof x.url==='string').map(x=>({
      audit:id,url:x.url,wastedBytes:number(x.wastedBytes),wastedMs:number(x.wastedMs),totalBytes:number(x.totalBytes)
    }));
  }).sort((a,b)=>(b.wastedBytes??-1)-(a.wastedBytes??-1)).slice(0,30);
  return {lighthouseVersion:lhr.lighthouseVersion??null,
    lcpElement:node?.snippet??null,lcpSelector:node?.selector??null,
    lcpNodeLabel:node?.nodeLabel??null,
    lcpAuditError:audits['largest-contentful-paint-element']?.errorMessage??null,
    scoreLoss,assetOpportunities};
}
// R2548: retain raw User Timing entries; absent audits are not zero time.
function magBootTimeline(audits){
  const items=audits['user-timings']?.details?.items;
  const finite=v=>typeof v==='number'&&Number.isFinite(v)?v:null;
  return {available:Array.isArray(items),measures:(Array.isArray(items)?items:[])
    .filter(x=>typeof x.name==='string'&&x.name.startsWith('fx-mag-boot-r2548:'))
    .map(x=>({name:x.name,startMs:finite(x.startTime),durationMs:finite(x.duration),timingType:x.timingType??null}))};
}
// R2551: Lighthouse simulated metrics and observed browser metrics differ.
// Preserve both without silently substituting missing measurements.
function observedPaintMetrics(audits){
  const item=audits.metrics?.details?.items?.[0];
  const finite=v=>typeof v==='number'&&Number.isFinite(v)?v:null;
  return {available:!!item,
    observedFcpMs:finite(item?.observedFirstContentfulPaint),
    observedLcpMs:finite(item?.observedLargestContentfulPaint),
    observedSpeedIndexMs:finite(item?.observedSpeedIndex),
    observedTtfbMs:finite(item?.observedTimeToFirstByte),
    observedCls:finite(item?.observedCumulativeLayoutShift),
    simulatedFcpMs:finite(audits['first-contentful-paint']?.numericValue),
    simulatedLcpMs:finite(audits['largest-contentful-paint']?.numericValue)};
}
// R2559: report the actual audit configuration and early resource ordering.
function earlyNetworkEvidence(lhr){
  const settings=lhr.configSettings||{},throttle=settings.throttling||{};
  const number=v=>typeof v==='number'&&Number.isFinite(v)?v:null;
  const string=v=>typeof v==='string'?v:null;
  const items=lhr.audits?.['network-requests']?.details?.items;
  const requests=(Array.isArray(items)?items:[]).filter(x=>x&&/^(Document|Script|Stylesheet|Font|Image)$/i.test(x.resourceType||''))
    .map(x=>({url:string(x.url),type:string(x.resourceType),
      startMs:number(x.networkRequestTime)??number(x.startTime),
      endMs:number(x.networkEndTime)??number(x.endTime),
      transferBytes:number(x.transferSize),resourceBytes:number(x.resourceSize),
      priority:string(x.priority),protocol:string(x.protocol)}));
  const known=requests.filter(x=>x.startMs!==null).sort((a,b)=>a.startMs-b.startMs);
  return {throttlingMethod:string(settings.throttlingMethod),formFactor:string(settings.formFactor),
    throttling:{rttMs:number(throttle.rttMs),throughputKbps:number(throttle.throughputKbps),cpuSlowdownMultiplier:number(throttle.cpuSlowdownMultiplier),requestLatencyMs:number(throttle.requestLatencyMs),downloadThroughputKbps:number(throttle.downloadThroughputKbps),uploadThroughputKbps:number(throttle.uploadThroughputKbps)},
    networkAuditAvailable:Array.isArray(items),eligibleCount:requests.length,
    unknownStartCount:requests.length-known.length,earlyRequests:known.slice(0,24)};
}
const paintDetails=files.map((file,index)=>{
  const lhr=JSON.parse(fs.readFileSync(`${dir}/${file}`,'utf8'));
  const audits=lhr.audits||{};
  const evidence=performanceEvidence(lhr);
  const opportunities=Object.values(audits).filter(a=>a?.details?.type==='opportunity')
    .map(a=>({id:a.id,title:a.title,ms:a.details?.overallSavingsMs||0,
      bytes:a.details?.overallSavingsBytes||0}))
    .sort((a,b)=>b.ms-a.ms).slice(0,13);
  const failing=Object.values(audits).filter(a=>a&&typeof a.score==='number'
      &&a.score<.92&&a.scoreDisplayMode!=='informative')
    .map(a=>({id:a.id,score:a.score,title:a.title,
      savingsMs:a.details?.overallSavingsMs||0}))
    .sort((a,b)=>(b.savingsMs-a.savingsMs)||(a.score-b.score)).slice(0,13);
  const result={profile,run:index+1,
    ...evidence,
    lcpBreakdown:audits['lcp-breakdown-insight']?.details?.items?.slice(0,3)||[],
    lcpDiscovery:audits['lcp-discovery-insight']?.details?.items?.slice(0,2)||[],
    mainThread:audits['mainthread-work-breakdown']?.details?.items?.slice(0,8)||[],
    blockers:audits['render-blocking-resources']?.details?.items?.slice(0,12)
      .map(x=>({url:x.url,ms:x.wastedMs}))||[],
    visualProgress:audits['screenshot-thumbnails']?.details?.items?.slice(0,16)
      .map(x=>x.timing)||[],
    layout:audits['layout-shift-elements']?.details?.items?.slice(0,8)
      .map(x=>({score:x.score,selector:x.node?.selector}))||[],
    workAttribution:workAttribution(audits),
    magBootTimelineR2548:magBootTimeline(audits),
    observedPaintR2551:observedPaintMetrics(audits),
    earlyNetworkR2559:earlyNetworkEvidence(lhr),
    opportunities,failing
  };
  console.log('LIGHTHOUSE_DIAG '+JSON.stringify(result));
  console.log('LIGHTHOUSE_EARLY_NETWORK '+JSON.stringify({profile,run:index+1,...result.earlyNetworkR2559}));
  console.log('LIGHTHOUSE_OBSERVED_PAINT '+JSON.stringify({profile,run:index+1,...result.observedPaintR2551}));
  console.log('LIGHTHOUSE_MAG_BOOT_TIMELINE '+JSON.stringify({profile,run:index+1,...result.magBootTimelineR2548}));
  console.log('LIGHTHOUSE_WORK_ATTRIBUTION '+JSON.stringify({profile,run:index+1,...result.workAttribution}));
  console.log('LIGHTHOUSE_OPTIMIZATION_EVIDENCE '+JSON.stringify({profile,run:index+1,...evidence}));
  return result;
});
fs.writeFileSync(`${dir}/paint-diagnostics.json`,JSON.stringify({profile,paintDetails},null,2)+'\n');
fs.writeFileSync(`${dir}/metrics-summary.json`,JSON.stringify({profile,runs:rows},null,2)+'\n');

// R2834: LHCI's median can pass a severe individual cold-load regression.
// Keep all reports, then fail closed on every raw sample. No missing metric
// is treated as zero; the existing LHCI assertions remain independently active.
function strictIndividualRuns(rows,profile){
  const failures=[];
  if(rows.length!==3)failures.push('Expected exactly three raw Lighthouse runs; received '+rows.length);
  const number=v=>typeof v==='number'&&Number.isFinite(v);
  for(const row of rows){
    const checks=[
      ['performance',number(row.performance)&&row.performance>=(profile==='mobile'?.99:.95)],
      ['accessibility',row.accessibility===1],
      ['bestPractices',row.bestPractices===1],
      ['seo',row.seo===1],
      ['fcp',number(row.fcp)&&row.fcp>=0&&row.fcp<=1800],
      ['lcp',number(row.lcp)&&row.lcp>=0&&row.lcp<2000],
      ['tbt',number(row.tbt)&&row.tbt>=0&&row.tbt<=150],
      ['cls',number(row.cls)&&row.cls>=0&&row.cls<.05],
      ['ttfb',number(row.ttfb)&&row.ttfb>=0&&row.ttfb<=600]
    ];
    for(const [name,passed] of checks)if(!passed)failures.push('Run '+row.run+' '+name+'='+row[name]);
  }
  return failures;
}
if(profile==='desktop'||profile==='mobile'){
  const failures=strictIndividualRuns(rows,profile);
  fs.writeFileSync(`${dir}/strict-individual-results.json`,JSON.stringify({profile,failures,passed:failures.length===0},null,2)+'\n');
  if(failures.length){console.error('R2834_STRICT_RAW_FAIL '+failures.join('; '));process.exitCode=1;}
  else console.log('R2834_STRICT_RAW_PASS '+profile+' 3/3');
}
