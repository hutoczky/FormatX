'use strict';

const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '../..');
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
const requiredQrFiles = [
  'docs/scifi-ui/assets/qr/business_lite-huf.svg',
  'docs/scifi-ui/assets/qr/business_lite-eur.svg',
  'docs/scifi-ui/assets/qr/business_pro-huf.svg',
  'docs/scifi-ui/assets/qr/business_pro-eur.svg',
  'docs/scifi-ui/assets/qr/technician_team-huf.svg',
  'docs/scifi-ui/assets/qr/technician_team-eur.svg',
];

for (const relative of requiredQrFiles) {
  if (!fs.existsSync(path.join(root, relative))) {
    throw new Error(`Missing local pricing QR fallback: ${relative}`);
  }
  const svg = read(relative);
  if (!svg.includes('<svg') || !svg.includes('<path') || !svg.includes('fill="#000"')) {
    throw new Error(`Invalid pricing QR SVG: ${relative}`);
  }
}

const living = read('docs/scifi-ui/scripts/living-architecture.js');
const loader = read('docs/scifi-ui/scripts/igloo-parity.js');
const api = read('billing-worker/src/pricing-v100-api.js');

for (const [name, source] of [['living architecture', living], ['safe loader', loader]]) {
  if (!source.includes('/api/checkout-qr?')) throw new Error(`${name}: checkout QR API route missing`);
  if (!source.includes('./assets/qr/')) throw new Error(`${name}: local QR fallback missing`);
  if (!source.includes('fxQrFallback')) throw new Error(`${name}: fallback state handling missing`);
  if (!source.includes('20260730-qr1')) throw new Error(`${name}: QR cache version missing`);
}

if (!api.includes("url.pathname === '/api/checkout-qr'")) {
  throw new Error('Pricing Worker checkout QR route missing');
}
if (!api.includes("headers.set('Content-Type', 'image/png')")) {
  throw new Error('Pricing Worker QR image response type missing');
}

console.log('PASS: pricing QR API delivery and six local HUF/EUR fallbacks are present.');

/* R2388: exercise the real QR request function with deterministic image
   events. Prices, checkout destinations and the six fallback assets are
   deliberately not changed by this test. */
const assert = require('node:assert/strict');
function extract(source, start, end) {
  const a=source.indexOf(start),b=source.indexOf(end,a);
  assert.ok(a>=0&&b>a,'Missing QR runtime contract: '+start);
  return source.slice(a,b);
}
const delivery=extract(living,'  function qrApiUrl(','  function loadThreeExperience()');
// R2672: use the real production cache declaration and supported plan list.
const qrCache=extract(living,'  const checkoutStrings=','  function checkoutHref(');
const plans=extract(living,'  const PLAN_IDS =','  const PLANS =');
const load=extract(living,'  function loadQrImage(','  function updateCommerce()');
const makeQr=new Function(`
  const ROOT={dataset:{}},qrRequests=new WeakMap();
  ${plans}
  ${qrCache}
  ${delivery}
  ${load}
  return {load:loadQrImage,api:qrApiUrl,local:qrLocalUrl,root:ROOT};
`);
function makeStyle() {
  const values=new Map();let writes=0;
  return {getPropertyValue:p=>values.get(p)?.value||'',
    getPropertyPriority:p=>values.get(p)?.priority||'',
    setProperty(p,value,priority){values.set(p,{value,priority});writes++},
    get writes(){return writes}};
}
function makeCard() {
  const classes=new Set(),placeholder={style:makeStyle()};
  return {placeholder,querySelector:s=>s==='.fx-qr-placeholder'?placeholder:null,classList:{add:(...names)=>names.forEach(n=>classes.add(n)),
    remove:(...names)=>names.forEach(n=>classes.delete(n)),
    contains:name=>classes.has(name)}};
}
function makeImage() {
  let src=null,writes=0;
  return {dataset:{},style:makeStyle(),complete:false,naturalWidth:0,naturalHeight:0,
    getAttribute:name=>name==='src'?src:null,
    get src(){return src},
    set src(value){src=value;writes++;this.complete=false;this.naturalWidth=0;this.naturalHeight=0},
    get writes(){return writes},
    succeed(size=160){this.complete=true;this.naturalWidth=size;this.naturalHeight=size;this.onload()},
    fail(){this.complete=true;this.naturalWidth=0;this.naturalHeight=0;this.onerror()}};
}
const runtime=makeQr(),card=makeCard(),image=makeImage(),plan='business_pro';
const refresh=(currency='HUF')=>runtime.load(card,image,plan,currency);
function presentation(ready,target=image,owner=card){
  for(const [node,properties] of [[target,{transition:'none',display:'block',visibility:ready?'visible':'hidden',opacity:ready?'1':'0'}],
    [owner.placeholder,{visibility:ready?'hidden':'visible',opacity:ready?'0':'1'}]]){
    for(const [property,value] of Object.entries(properties)){
      assert.equal(node.style.getPropertyValue(property),value);
      assert.equal(node.style.getPropertyPriority(property),'important');
    }
  }
}
refresh();
presentation(false);
assert.equal(image.src,runtime.api(plan,'HUF'));
assert.equal(image.writes,1);
const oldLoad=image.onload,oldError=image.onerror;
for(let i=0;i<20;i++)refresh();
assert.equal(image.writes,1);
assert.equal(image.onload,oldLoad);
image.succeed();
assert.ok(card.classList.contains('is-qr-ready'));
presentation(true);
const readyStyleWrites=image.style.writes+card.placeholder.style.writes;
for(let i=0;i<20;i++)refresh();
assert.equal(image.writes,1);
assert.equal(image.style.writes+card.placeholder.style.writes,readyStyleWrites);
refresh('EUR');
assert.equal(image.src,runtime.api(plan,'EUR'));
assert.equal(image.writes,2);
oldLoad();oldError();
presentation(false);
assert.ok(card.classList.contains('is-qr-loading'));
assert.equal(image.writes,2);
image.fail();
assert.equal(image.src,runtime.local(plan,'EUR'));
assert.equal(image.writes,3);
refresh('EUR');
assert.equal(image.writes,3);
image.succeed();
assert.ok(card.classList.contains('is-qr-ready'));
assert.equal(runtime.root.dataset.fxQrDelivery,'local-fallback');
presentation(true);
for(let i=0;i<20;i++)refresh('EUR');
assert.equal(image.writes,3);

const other=makeImage(),otherCard=makeCard();
runtime.load(otherCard,other,'business_lite','EUR');
refresh('HUF');
other.succeed();
assert.ok(otherCard.classList.contains('is-qr-ready'));
presentation(true,other,otherCard);
presentation(false);
image.succeed(16);
assert.equal(image.src,runtime.local(plan,'HUF'));
image.fail();
assert.ok(card.classList.contains('is-qr-error'));
assert.equal(runtime.root.dataset.fxQrDelivery,'failed');
presentation(false);
refresh();
assert.equal(image.src,runtime.api(plan,'HUF'));
assert.ok(card.classList.contains('is-qr-loading'));
image.succeed();
assert.ok(card.classList.contains('is-qr-ready'));
presentation(true);
console.log('R2631_QR_PRESENTATION_PASS loading, ready, stale events, currency, fallback, error, retry, no redundant writes');

const activeOwner=new Function('root','document',
  extract(loader,'  function refreshQrImages()','  function requestGenomeWebgl()')+'refreshQrImages();');
activeOwner({dataset:{fxQrOwner:'living-v3-performance'}},{
  querySelector(){throw new Error('Legacy loader touched live QR ownership')},
  querySelectorAll(){throw new Error('Legacy loader touched live QR nodes')}
});
console.log('R2388 QR request reuse, currency isolation, fallback, retry and single ownership: PASS');

/* R2627: native chapter entry must bypass an already-armed intersection
   observer, without duplicating requests or waiting for manual scrolling. */
{
 const code=extract(living,'  function activateQrDock()','  function syncScene()');
 const root={dataset:{}};let updates=0,disconnects=0,observed=0;
 const observer={observe(){observed++},disconnect(){disconnects++}};
 const dock={};
 const api=new Function('ROOT','document','window','IntersectionObserver','revealQrDock','updateCommerce',
 'let qrDockActivated=false,qrDockObserver=null;'+code+'return {prepareQrDock,get active(){return qrDockActivated}};')(
 root,{getElementById:()=>dock},{IntersectionObserver:true},function(){return observer},()=>{},()=>updates++);
 api.prepareQrDock();assert.equal(observed,1);assert.equal(updates,0);
 root.dataset.fxArchiveCinemaChapter='licensing';api.prepareQrDock();
 assert.equal(api.active,true);assert.equal(disconnects,1);assert.equal(updates,1);
 for(let i=0;i<20;i++)api.prepareQrDock();
 assert.equal(updates,1);assert.equal(observed,1);
 console.log('R2627_QR_CHAPTER_ACTIVATION_PASS one request owner; prior intersection observer disconnected');
}
