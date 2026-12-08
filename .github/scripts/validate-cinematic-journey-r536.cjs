'use strict';

const fs = require('fs');
const assert = require('assert');

const read = p => fs.readFileSync(p,'utf8');
const index = read('docs/scifi-ui/index.html');
const css = read('docs/scifi-ui/styles/formatx-cinematic-journey-r536.css');
const js = read('docs/scifi-ui/scripts/formatx-cinematic-journey-r536.js');
const depth = read('docs/scifi-ui/styles/formatx-desktop-depth-r1958.css');

assert.equal((index.match(/formatx-cinematic-journey-r536\.css/g)||[]).length,1,'R536 CSS must load exactly once');
assert.equal((index.match(/formatx-desktop-depth-r1958\.css/g)||[]).length,1,'R1958 desktop depth CSS must load exactly once');
for(const token of ['photographic depth pass','fx-c536-world','fx-c536-iris','fx-c536-vignette','drop-shadow(0 20px 20px','data-fx-scroll-budget-r1660']) assert.ok(depth.includes(token),`R1958 depth contract missing: ${token}`);
assert.equal((index.match(/formatx-cinematic-journey-r536\.js/g)||[]).length,1,'R536 JS must load exactly once');
assert.ok(!index.includes('data-fx-cinematic-continuity-r535'),'R535 active bootstrap must be retired');
assert.ok(index.includes('data-fx-r487-deferred-style="true"'),'R536 visual CSS must stay post-FCP deferred');
assert.equal((index.match(/data-fx-deferred-css-r487="true"/g)||[]).length,1,'R487 deferred CSS scheduler must load exactly once in source');
assert.ok(index.includes('formatx-deferred-css-r487.js?v=20261126-r2257-single-activation-task-r2351-paint-watchdog-r2538-inflight-css-r2576-pending-watchdog-r2644-shared-style-snapshot'),'R487 updated FCP scheduler revision missing from source');
assert.ok(read('docs/scifi-ui/scripts/formatx-deferred-css-r487.js').includes('visible-tab-fcp-watchdog'),'R487 must activate when the FCP observer fails to fire');

for (const token of [
  '#hero','#live-os-overview','.fx-category-deck--standalone','#experience','#capabilities',
  '#pricing','#system','#network','.fx-origin-proof','.fx-award-proof','#user-feedback','#resources','footer.site-footer'
]) assert.ok(js.includes(token),'R536 scene coverage missing '+token);

for (const token of [
  'window.FormatXLivingCore || window.FormatXCoreMobileV69',
  'surfacePulse?.','requestRender?.',
  'MutationObserver','formatx:magbirthcomplete','formatx:loop',
  'all-content-actions-preserved-one-native-mag',
  'scroll-interaction-driven-no-idle-raf',
  'fxCinematicLivingIdentityR1723',
  'canonical-organism-scene-physiology-only'
]) assert.ok(js.includes(token),'R536 runtime contract missing '+token);

assert.ok(!js.includes('setShape?.'),'R1723 cinematic journey must not request alternate body shapes');
assert.ok(!js.includes('setInterval('),'R536 must not use an idle interval');
assert.ok(!js.includes("createElement('canvas')"),'R536 must not create or duplicate a MAG canvas');
assert.ok(css.includes('pointer-events:none!important'),'R536 film layer must not intercept user input');
assert.ok(css.includes('@media (prefers-reduced-motion:reduce)'),'R536 reduced-motion fail-open missing');
assert.ok(!/animation:[^;]*infinite/.test(css),'R536 must not run infinite CSS animations');

/* R1948 — first viewport progressive disclosure contract. */
for (const token of [
  'fxCinematicDisclosureR1948',
  'hero-core-dormant-global-hud-noncore-scene-open-zero-idle'
]) assert.ok(js.includes(token),'R1948 runtime disclosure contract missing '+token);

for (const token of [
  'production-r1948-hero-progressive-disclosure-zero-idle',
  '[data-fx-cinematic-scene-r536="core"] .fx-c536-hud',
  '[data-fx-cinematic-scene-r536="core"] .fx-c536-track',
  '[data-fx-cinematic-scene-r536="core"] .fx-c536-iris',
  ':not([data-fx-cinematic-scene-r536="core"]) .fx-c536-hud',
  '(min-width:901px)',
  '(prefers-reduced-motion:no-preference)'
]) assert.ok(css.includes(token),'R1948 hero disclosure CSS contract missing '+token);


console.log('PASS: R1948 cinematic journey preserves one canonical organism, keeps the hero optically clean, opens global telemetry after the core scene and remains zero-idle.');


/* R2635 — deferred bootstrap must not read document geometry before actual
   boot. Existing scene nodes retain identity and do not receive no-op writes. */
{
  let layoutReads=0;
  const root={dataset:{},get scrollHeight(){layoutReads++;return 4200;}};
  const document={documentElement:root,readyState:'loading',addEventListener(){}};
  const run=new Function('document','matchMedia','URLSearchParams','location','navigator','scrollY','innerHeight','performance','addEventListener','removeEventListener',js);
  run(document,()=>({matches:false}),URLSearchParams,{search:'',hash:''},{userAgent:'Mozilla/5.0'},0,900,{now:()=>0},()=>{},()=>{});
  assert.equal(layoutReads,0,'Deferred journey registration must not force document layout');
  assert.equal(root.dataset.fxCinematicJourneyR536,'deferred-first-paint-r1737');
  const start=js.indexOf('  function cacheGeometry('),end=js.indexOf('  function updateHud(',start);
  assert.ok(start>=0&&end>start);
  const measure=new Function('document','root','innerHeight', 'let scrollRange=1;'+js.slice(start,end)+'cacheGeometry("boot");return scrollRange;');
  assert.equal(measure(document,root,900),3300);
  assert.equal(measure(document,root,5000),1);
  assert.equal(layoutReads,2);

  const a=js.indexOf('  function anatomy('),b=js.indexOf('  function discover(',a);
  let writes=0;
  class HTMLElement {}
  const layer=new HTMLElement(),bridge=new HTMLElement(),node=new HTMLElement();
  node.classList={contains:()=>true,add(){writes++;}};
  node.dataset=new Proxy({fxC536Kind:'core'},{set(o,k,v){writes++;o[k]=v;return true;}});
  node.querySelector=s=>s.includes('anatomy')?layer:bridge;
  const anatomy=new Function('HTMLElement','document',js.slice(a,b)+'return anatomy;')(HTMLElement,{});
  assert.strictEqual(anatomy(node,'core'),layer);
  assert.equal(writes,0,'Unchanged scene refresh must not rewrite attributes');
  assert.strictEqual(anatomy(node,'heart'),layer);
  assert.equal(writes,1);
  assert.equal(node.dataset.fxC536Kind,'heart');
  assert.ok(index.includes('r2446-fast-scroll-math-r2635-deferred-layout'));
  console.log('R2635 deferred geometry and scene identity: PASS');
}
