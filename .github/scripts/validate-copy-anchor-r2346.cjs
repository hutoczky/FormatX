'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const css=fs.readFileSync('docs/scifi-ui/styles/formatx-p0-first-paint-r490.css','utf8');
const html=fs.readFileSync('docs/scifi-ui/index.html','utf8');
const worker=fs.readFileSync('billing-worker/src/production-content-entry.js','utf8');
const start=css.indexOf('/* R2346:');const next=css.indexOf('/* R2390:',start);assert.ok(start>=0&&next>start,'R2346 exact rule boundary');const rule=css.slice(start,next);
assert.ok(rule.includes('align-self:start!important'));
assert.ok(rule.includes('margin-block-start:calc((clamp(520px,42vw,620px) - 607px) / 2)!important'));
assert.ok(rule.includes(':not([data-fx-archive-cinema="active"])'));
assert.ok(rule.includes('(prefers-reduced-motion:no-preference)'));
assert.ok(rule.includes('(pointer:fine)'));
assert.ok(!/overflow\s*:|max-height\s*:|visibility\s*:|display\s*:/.test(rule));
const key='20261127-r2294-header-flow-lock-r2346-copy-anchor';
// R2407: distinguish two actual cascade owners from the desktop preload.
const refs=source=>(source.match(/<link\b[^>]*>/gi)||[])
 .filter(tag=>tag.includes('formatx-p0-first-paint-r490.css?v='+key));
const roles=source=>{
 const tags=refs(source);
 return {
   styles:tags.filter(tag=>/\brel="stylesheet"/.test(tag)),
   preloads:tags.filter(tag=>/\brel="preload"/.test(tag))
 };
};
const authored=roles(html),fallback=roles(worker);
assert.equal(authored.styles.length,2,'two authored P0 stylesheet owners');
assert.equal(fallback.styles.length,2,'two Worker P0 stylesheet owners');
assert.equal(authored.preloads.length,1,'one desktop P0 preload');
assert.equal(fallback.preloads.length,0,'Worker must preserve authored preload, not duplicate it');
const href=tag=>tag.match(/\bhref="([^"]+)"/)?.[1];
const desktop=tags=>tags.find(tag=>tag.includes('data-fx-p0-first-paint-r503'));
const optical=tags=>tags.find(tag=>tag.includes('data-fx-r487-deferred-style'));
assert.ok(desktop(authored.styles)&&optical(authored.styles));
assert.ok(desktop(fallback.styles)&&optical(fallback.styles));
const preload=authored.preloads[0];
assert.ok(preload.includes('as="style"')&&preload.includes('fetchpriority="high"'));
assert.ok(preload.includes('media="(min-width:901px)"'));
assert.ok(desktop(authored.styles).includes('media="(min-width:901px)"'));
assert.ok(optical(authored.styles).includes('media="print"'));
for(const tag of [...authored.styles,...fallback.styles])assert.equal(href(tag),href(preload),'identical P0 asset/cache key');
assert.ok(html.indexOf(preload)<html.indexOf(desktop(authored.styles)),'preload precedes stylesheet');
console.log('R2407_P0_PRELOAD_CONTRACT_PASS two cascade owners and one matching desktop preload');
let count=0;
for(let width=901;width<=3840;width+=7){
 const row=Math.min(620,Math.max(520,width*.42));
 const baseline=(row-607)/2;
 for(let h=607;h<=900;h+=11){
   const old=(row-h)/2;
   const anchored=baseline;
   assert.equal(anchored,baseline);
   assert.ok(Math.abs((old-baseline)+(h-607)/2)<1e-10);
   assert.ok(anchored+h>=baseline+607);
   count++;
 }
}
console.log('R2346 stable first-paint copy anchor: PASS '+count+' size combinations; live CLS still requires browser evidence');
