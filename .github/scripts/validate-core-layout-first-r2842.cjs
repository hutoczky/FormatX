'use strict';
// The exact measured desktop geometry derivative is immutable with its source.
// Regenerate with generate-measured-core-layout-r2841.cjs and the retained
// real-browser measured selector manifest if the canonical bundle changes.
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto');
const hash=x=>crypto.createHash('sha256').update(x).digest('hex');
const corePath='docs/scifi-ui/styles/formatx-critical-core-r227.css';
const layoutPath='docs/scifi-ui/styles/formatx-critical-core-layout-r2841.css';
const original=fs.readFileSync(corePath),layout=fs.readFileSync(layoutPath);
const sourceHash=hash(original);
assert.ok(layout.toString().startsWith('/* R2841: parser-first layout declarations extracted in source order from formatx-critical-core-r227.css; source SHA256 '+sourceHash+'.'));
assert.equal(hash(layout),'a307b3293c53de8099bb34bf131483cc8c3d4dda81535e74b8e8e4a32a4a47bb');
assert.ok(layout.length<original.length/4,'early layout derivative must remain bounded');
const selectors=JSON.parse(fs.readFileSync('.github/scripts/core-layout-measured-selectors-r2841.json'));
assert.equal(selectors.length,142); assert.equal(new Set(selectors).size,142);
assert.ok(selectors.includes('.scene')&&selectors.includes('.flow-chapters article')&&selectors.includes('.fx-plan-qr-grid'));
const src=fs.readFileSync('docs/scifi-ui/index.html','utf8');
const readTag=(html,attr)=>html.match(new RegExp('<link\\b[^>]*'+attr+'="true"[^>]*>'))?.[0];
const first=readTag(src,'data-fx-core-layout-first-r2841'),late=readTag(src,'data-fx-critical-core-r227');
assert.ok(first&&late&&src.indexOf(first)<src.indexOf(late));
assert.equal(first.match(/media="([^"]+)"/)[1],'(prefers-reduced-motion: no-preference) and (min-width: 901px)');
assert.ok(first.includes('href="/scifi-ui/styles/formatx-critical-core-layout-r2841.css?v=20261224-r2841"'));
const preload=readTag(src,'data-fx-core-layout-preload-r2858');
assert.ok(preload&&src.indexOf(preload)<src.indexOf(first));
assert.equal(preload.match(/href="([^"]+)"/)[1],first.match(/href="([^"]+)"/)[1]);
assert.equal(preload.match(/media="([^"]+)"/)[1],first.match(/media="([^"]+)"/)[1]);
assert.ok(preload.includes('rel="preload" as="style" fetchpriority="high"'));
assert.ok(!first.includes('data-fx-r487-deferred-style')&&late.includes('data-fx-r487-deferred-style="true"')&&late.includes('media="print"'));
const p0=fs.readFileSync('docs/scifi-ui/styles/formatx-p0-first-paint-r490.css','utf8');
assert.match(p0,/html:root\s*\{\s*scrollbar-gutter:stable;/);
assert.ok(src.includes('html:root{scrollbar-gutter:stable}'));
(async()=>{
  const adapter=(await import('../../billing-worker/src/production-content-entry.js')).default;
  const env={ASSETS:{fetch:async request=>{const u=new URL(request.url||request);return u.pathname.endsWith('.css')?new Response(layout,{headers:{'Content-Type':'text/css'}}):new Response(src,{headers:{'Content-Type':'text/html; charset=utf-8'}});}}};
  const page=await adapter.fetch(new Request('https://formatxsuite.com/'),env,{});
  assert.equal(page.status,200);const edge=await page.text();
  assert.equal(readTag(edge,'data-fx-core-layout-first-r2841'),first,'Worker must preserve exact canonical early layout link');
  assert.equal(readTag(edge,'data-fx-core-layout-preload-r2858'),preload,'Worker must preserve exact desktop measured-layout preload');
  assert.equal(readTag(edge,'data-fx-critical-core-r227'),late.replace('data-fx-r487-href="./styles/','data-fx-r487-href="/scifi-ui/styles/'),'Worker must retain the full original core deferred');
  const css=await adapter.fetch(new Request('https://formatxsuite.com/scifi-ui/styles/formatx-critical-core-layout-r2841.css?v=20261224-r2841'),env,{});
  assert.equal(css.status,200);assert.equal(hash(Buffer.from(await css.arrayBuffer())),hash(layout),'Worker must preserve exact generated CSS bytes');
  console.log('R2842_CORE_LAYOUT_SOURCE_AND_EDGE_PASS',JSON.stringify({sourceHash,layoutHash:hash(layout),bytes:layout.length,selectors:selectors.length}));
})().catch(e=>{console.error(e);process.exitCode=1;});
