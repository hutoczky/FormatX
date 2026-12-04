'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const s=fs.readFileSync('docs/scifi-ui/scripts/formatx-content-standard.js','utf8');
const a=s.indexOf('  function translateTrustStrip('),b=s.indexOf('  function ensureIndependentOrigin(',a);
assert(a>=0&&b>a);
let lang='hu',writes=0;
const nodes=new Map();
const section={querySelector:key=>{if(!nodes.has(key)){let value='';nodes.set(key,{get textContent(){return value},set textContent(v){value=v;writes++}});}return nodes.get(key);}};
const translate=new Function('language',s.slice(a,b)+'return translateTrustStrip;')(()=>lang);
translate(section);assert.equal(writes,10);
for(let i=0;i<1000;i++)translate(section);
assert.equal(writes,10);
lang='en';translate(section);assert.equal(writes,20);
assert.equal(nodes.get('#fx-trust-title').textContent,'Claims become useful only when they can be opened and checked.');
assert(s.includes('translateTrustStrip(section);\n    if (resource) resource.before(section);'));
assert(s.includes('if (strip) translateTrustStrip(strip);\n    else ensureTrustStrip();'));
console.log('R2315 evidence translation PASS: 1000 repeat reconciliations, zero redundant writes; bilingual content preserved');

 // R2541: the source HTML, category renderer and deferred content owner agree
 // on one bilingual hero message, regardless of readiness event ordering.
{
 const html=fs.readFileSync('docs/scifi-ui/index.html','utf8');
 const category=fs.readFileSync('docs/scifi-ui/scripts/formatx-category-positioning.js','utf8');
 const standard=fs.readFileSync('docs/scifi-ui/scripts/formatx-content-standard.js','utf8');
 const match=html.match(/<p class="hero-lead" data-hu="([^"]+)" data-en="([^"]+)">([^<]+)<\/p>/);
 assert.ok(match);const [,hu,en,initial]=match;assert.equal(initial,hu);
 const ca=category.indexOf('  function setContent('),cb=category.indexOf('  function buildDeck(',ca);
 const sa=standard.indexOf('  function setBilingual('),sb=standard.indexOf('  function ensureCategoryDefinition(',sa);
 assert.ok(ca>=0&&cb>ca&&sa>=0&&sb>sa);
 const leads=[...category.matchAll(/lead: '([^']+)'/g)].map(x=>x[1]);
 assert.deepEqual(leads,[hu,en]);
 let text=initial,lang='hu',writes=0,attributeWrites=0;
 const dataset=new Proxy({hu,en},{set(o,k,v){attributeWrites++;o[k]=v;return true;}});
 const lead={dataset,get textContent(){return text;},set textContent(v){writes++;text=v;}};
 const doc={querySelector:s=>s==='#hero .hero-copy .hero-lead'?lead:null};
 const applyCategory=new Function('language',category.slice(ca,cb)+'return setText;')(()=>lang);
 const applyStandard=new Function('language','document',standard.slice(sa,sb)+'return updateHeroLeadForLanguageChange;')(()=>lang,doc);
 for(let i=0;i<1000;i++){
   if(i%2){applyCategory(lead,...leads);applyStandard();}
   else{applyStandard();applyCategory(lead,...leads);}
 }
 assert.equal(writes,0);assert.equal(attributeWrites,0);
 lang='en';applyStandard();applyCategory(lead,...leads);assert.equal(text,en);assert.equal(writes,1);
 for(let i=0;i<1000;i++){applyCategory(lead,...leads);applyStandard();}
 assert.equal(writes,1);assert.equal(attributeWrites,0);
 lang='hu';applyCategory(lead,...leads);applyStandard();assert.equal(text,hu);assert.equal(writes,2);
 lead.textContent='unexpected';lead.dataset.hu='stale';applyStandard();assert.equal(text,hu);assert.equal(lead.dataset.hu,hu);
 assert.equal(lead.dataset.en,en);
 console.log('R2541 canonical bilingual hero: PASS; 2000 repeated reconciliations, zero redundant text/attribute writes, bilingual round trip and stale repair');
}
