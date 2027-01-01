'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const source=fs.readFileSync('billing-worker/src/production-content-entry-r529.js','utf8');
const html=fs.readFileSync('docs/scifi-ui/index.html','utf8');
const tag=html.match(/<link\b[^>]*data-fx-critical-core-r227="true"[^>]*>/)[0];
assert.ok(tag.includes('data-fx-r487-deferred-style="true"'));
assert.ok(tag.includes('media="print"'));
const a=source.indexOf('    let html = await response.text();'),b=source.indexOf('    // R2421: canonical production',a);
assert.ok(a>=0&&b>a);
const run=new Function('response','HOMEPAGE_PATHS','url','restoreCriticalCoreFirstPaint','return (async()=>{'+source.slice(a,b)+'return html;})()');
const aliases=new Set(['/','/index.html','/scifi-ui','/scifi-ui/','/scifi-ui/index.html']);
(async()=>{
 let restored=0;
 const legacy=x=>{restored++;return x.replace('media="print"','media="all"');};
 for(const pathname of aliases){
   assert.equal(await run({text:async()=>tag},aliases,{pathname},legacy),tag);
 }
 assert.equal(restored,0);
 assert.ok((await run({text:async()=>tag},aliases,{pathname:'/other'},legacy)).includes('media="all"'));
 assert.equal(restored,1);
 // The modern homepage used to deliver one inert R250 declaration plus
 // a render-blocking legacy duplicate. Only the exact pair can change.
 const oa=source.indexOf('const NATIVE_ORB_URL ='),ob=source.indexOf('function injectStaticHeart',oa);assert.ok(oa>=0&&ob>oa);
 const dedupe=new Function(source.slice(oa,ob)+'return dedupeNativeOrbReference;')();
 const orb='/scifi-ui/styles/formatx-native-orb-reference-r250.css?v=20260824-native-orb-r250';
 const stub='<link rel="stylesheet" data-fx-native-orb-reference-r250="true" data-fx-postpaint-href="'+orb+'" data-fx-deferred-media-r300="(max-width: 900px)" media="not all">';
 const orbLegacy='<link rel="stylesheet" media="(max-width: 900px)" data-fx-native-orb-reference-r250="true" href="'+orb+'">';
 const sole='<link rel="stylesheet" data-fx-native-orb-reference-r250="true" data-fx-r487-deferred-style="true" data-fx-r487-media="(max-width: 900px)" media="print" data-fx-postpaint-href="'+orb+'">';
 const before='<html data-fx-unified-mag-policy="r2800"><head>'+stub+'<script src="/unchanged.js"></script>'+orbLegacy+'</head></html>';
 const after='<html data-fx-unified-mag-policy="r2800"><head><script src="/unchanged.js"></script>'+sole+'</head></html>';
 assert.equal(dedupe(before),after);assert.equal(dedupe(after),after);assert.equal(dedupe(stub+orbLegacy),stub+orbLegacy);assert.equal(dedupe(before.replace(orbLegacy,'')),before.replace(orbLegacy,''));
 const adapter=(await import('../../billing-worker/src/production-content-entry-r529.js')).default;
 const env={ASSETS:{fetch:async()=>new Response(html,{headers:{'content-type':'text/html'}})}};
 const edge=await adapter.fetch(new Request('https://formatxsuite.com/'),env,{});assert.equal(edge.status,200);const delivered=await edge.text();
 const tags=[...delivered.matchAll(/<link\b[^>]*\bdata-fx-native-orb-reference-r250=["']true["'][^>]*>/gi)].map(m=>m[0]);assert.deepEqual(tags,[sole]);
 // The exact public Worker should not admit already-deferred legacy
 // styles to the parser. Keep their media and input URL for R487.
 const postpaint=[...delivered.matchAll(/<link\b[^>]*\bdata-fx-postpaint-href=["'][^"']+["'][^>]*>/gi)].map(m=>m[0]);
 const delayed=['formatx-continuous-scroll.css','formatx-seamless-loop.css','platform-status.css','formatx-copy-polish.css','formatx-feedback.css','single-language-toggle.css','formatx-content-standard.css'];
 for(const filename of delayed){
   const tag=postpaint.find(t=>t.includes(filename));
   assert.ok(tag&&tag.includes('data-fx-r487-deferred-style="true"')&&tag.includes('media="print"')&&!/\shref=/.test(tag),'R3022 actual edge admission: '+filename);
 }
 assert.ok(delivered.match(/<link\b[^>]*data-fx-r529-desktop-preserved=["']true["'][^>]*>/gi)?.some(t=>/\shref=/.test(t)),'R3022 active desktop copy must be preserved');
 const legacyHtml='<html><head><title>legacy</title></head><body>legacy</body></html>';
 const legacyEdge=await adapter.fetch(new Request('https://formatxsuite.com/'),{ASSETS:{fetch:async()=>new Response(legacyHtml,{headers:{'content-type':'text/html'}})}},{});
 const legacyDelivered=await legacyEdge.text();
 assert.ok(legacyDelivered.includes('data-fx-critical-shell="v56"')&&!legacyDelivered.includes('data-fx-postpaint-href="/scifi-ui/styles/formatx-critical-shell-v56.css'),'R3022 legacy source untouched');
 console.log('R3022 actual Worker deferred network admission and legacy fallback: PASS');
 assert.ok(delivered.includes('href="/#experience"'),'Worker guide canonical href was unexpected');
 const guide=fs.readFileSync('docs/scifi-ui/scripts/formatx-early-chapter-anchor-v1.js','utf8');assert.ok(guide.includes("a.getAttribute('href')==='#experience'||a.getAttribute('href')==='/#experience'"),'both canonical and runtime fragment forms must be accepted');
 console.log('R2882 exact Worker R250 single FCP owner, legacy preservation and canonical guide href: PASS');
 console.log('R2342 production homepage preserves canonical deferred critical-core CSS: PASS');
})().catch(e=>{console.error(e);process.exitCode=1;});
