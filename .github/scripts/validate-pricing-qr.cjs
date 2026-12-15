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
  if (!source.includes('/scifi-ui/assets/qr/')) throw new Error(`${name}: local QR fallback missing`);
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
assert.equal(image.src,runtime.local(plan,'HUF'));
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
assert.equal(image.src,runtime.local(plan,'EUR'));
assert.equal(image.writes,2);
oldLoad();oldError();
presentation(false);
assert.ok(card.classList.contains('is-qr-loading'));
assert.equal(image.writes,2);
image.fail();
assert.equal(image.src,runtime.api(plan,'EUR'));
assert.equal(image.writes,3);
refresh('EUR');
assert.equal(image.writes,3);
image.succeed();
assert.ok(card.classList.contains('is-qr-ready'));
assert.equal(runtime.root.dataset.fxQrDelivery,'api-fallback');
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
assert.equal(image.src,runtime.api(plan,'HUF'));
image.fail();
assert.ok(card.classList.contains('is-qr-error'));
assert.equal(runtime.root.dataset.fxQrDelivery,'failed');
presentation(false);
refresh();
assert.equal(image.src,runtime.local(plan,'HUF'));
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
 const dock={dataset:{}};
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

// R2762: verify the actual encoded destination and all Reed-Solomon syndromes.
function verifyMatrixQr(svg){
 const n=45,path=svg.match(/<path d="([^"]+)"/)[1],q=Array.from({length:n},()=>Array(n).fill(0));
 for(const m of path.matchAll(/M(\d+) (\d+)h(\d+)v1h-\d+z/g))for(let k=0;k<+m[3];k++)q[+m[2]-4][+m[1]-4+k]=1;
 const get=(x,y)=>q[y][x];let fmt=0;
 const pos=[...Array.from({length:6},(_,i)=>[8,i]),[8,7],[8,8],[7,8],...Array.from({length:6},(_,i)=>[5-i,8])];pos.forEach(([x,y],i)=>fmt|=get(x,y)<<i);
 let mask=-1;for(let i=0;i<8;i++){let rem=i;for(let j=0;j<10;j++)rem=(rem<<1)^((rem>>>9)*0x537);if((((i<<10)|rem)^0x5412)===fmt)mask=i;}if(mask<0)throw Error("QR format not M");
 const skip=Array.from({length:n},()=>Array(n).fill(false));
 const mark=(x,y)=>{skip[y][x]=true};
 const rect=(x,y,w,h)=>{for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++)mark(xx,yy);};
 rect(0,0,9,9);rect(n-8,0,8,9);rect(0,n-8,9,8);for(let i=0;i<n;i++){mark(6,i);mark(i,6);}
 for(const y of [6,22,38])for(const x of [6,22,38]){if((x===6&&y===6)||(x===6&&y===38)||(y===6&&x===38))continue;rect(x-2,y-2,5,5);}
 rect(n-11,0,3,6);rect(0,n-11,6,3);
 const masks=[(x,y)=>(x+y)%2===0,(x,y)=>y%2===0,(x,y)=>x%3===0,(x,y)=>(x+y)%3===0,(x,y)=>(Math.floor(y/2)+Math.floor(x/3))%2===0,(x,y)=>(x*y%2+x*y%3)===0,(x,y)=>(x*y%2+x*y%3)%2===0,(x,y)=>((x+y)%2+x*y%3)%2===0];
 const bits=[];let up=true;for(let r=n-1;r>=1;r-=2){if(r===6)r--;for(let k=0;k<n;k++){const y=up?n-1-k:k;for(let x=r;x>=r-1;x--)if(!skip[y][x])bits.push(get(x,y)^Number(masks[mask](x,y)));}up=!up;}
 if(bits.length!==196*8)throw Error("QR codeword length");
 const bytes=[];for(let i=0;i+8<=bits.length;i+=8)bytes.push(bits.slice(i,i+8).reduce((a,b)=>a*2+b,0));
 const blocks=Array.from({length:4},()=>[]);for(let i=0;i<49;i++)for(let k=0;k<4;k++)blocks[k].push(bytes[i*4+k]);
 // Each M block has 31 data and 18 error-correction bytes. Check all syndromes.
 const mul=(a,b)=>{let r=0;while(b){if(b&1)r^=a;b>>=1;a=(a<<1)^((a&128)?285:0);}return r;};
 for(const block of blocks){let alpha=1;for(let j=0;j<18;j++){let v=0;for(const byte of block)v=mul(v,alpha)^byte;if(v)throw Error("QR Reed-Solomon syndrome "+j);alpha=mul(alpha,2);}}
 const data=blocks.flatMap(b=>b.slice(0,31)).flatMap(v=>Array.from({length:8},(_,i)=>(v>>(7-i))&1));let p=0;const read=k=>{if(p+k>data.length)throw Error("QR data length");let x=0;while(k--)x=x*2+data[p++];return x;};
 let url="";while(p+4<=data.length){const mode=read(4);if(!mode)break;if(mode!==4)throw Error("QR unexpected mode "+mode);let count=read(8);while(count--)url+=String.fromCharCode(read(8));}return url;
}
for(const relative of requiredQrFiles){
 const id=relative.split('/').pop().replace('.svg','');
 const [plan,currency]=id.split('-');
 assert.equal(verifyMatrixQr(read(relative)),`https://www.formatxsuite.com/scifi-ui/checkout.html?plan=${plan}&cycle=monthly&currency=${currency.toUpperCase()}&source=pricing-qr`,relative);
}
console.log('R2762_QR_PAYLOAD_AND_ECC_PASS 6/6');

// R2763: both public entry paths and domains must select the same new asset.
{
 const localCode=extract(living,'  function qrLocalUrl(','  function loadThreeExperience()');
 const urlFor=new Function(localCode+'return qrLocalUrl;')();
 let cases=0;
 for(const host of ['formatxsuite.com','www.formatxsuite.com'])for(const page of ['/','/scifi-ui/']){
   for(const plan of ['business_lite','business_pro','technician_team'])for(const currency of ['HUF','EUR']){
     const expected='/scifi-ui/assets/qr/'+plan+'-'+currency.toLowerCase()+'.svg';
     const base='https://'+host+page;
     const actual=new URL(urlFor(plan,currency),base);
     assert.equal(actual.origin,'https://'+host);
     assert.equal(actual.pathname,expected);
     assert.equal(actual.searchParams.get('v'),'20261215-r2762-verified-qr-payloads');
     cases++;
   }
 }
 assert.equal(cases,24);
 console.log('R2763_QR_CACHE_AND_PATH_PASS 24 cases');
}

// R2764: the original HTML exposes all three verified QR images ahead of
// the pricing cards, before any asynchronous payment or cinematic runtime.
{
 const html=read('docs/scifi-ui/index.html');
 const start=html.indexOf('<section id="pricing"'),end=html.indexOf('<section id="system"',start);
 const pricing=html.slice(start,end);
 assert.ok(pricing.indexOf('id="formatx-plan-qr-dock"')<pricing.indexOf('<div class="pricing">'));
 assert.equal((pricing.match(/id="formatx-plan-qr-dock"/g)||[]).length,1);
 for(const id of ['business_lite','business_pro','technician_team']){
   assert.ok(pricing.includes('src="/scifi-ui/assets/qr/'+id+'-huf.svg?v=20261215-r2762-verified-qr-payloads"'),id);
 }
 const native=makeQr(),nativeCard=makeCard(),nativeImage=makeImage();
 nativeImage.src=native.local('business_lite','HUF');
 nativeImage.complete=true;nativeImage.naturalWidth=530;nativeImage.naturalHeight=530;
 native.load(nativeCard,nativeImage,'business_lite','HUF');
 assert.equal(nativeImage.writes,1);
 assert.ok(nativeCard.classList.contains('is-qr-ready'));
 assert.equal(native.root.dataset.fxQrDelivery,'local-verified-primary');
 console.log('R2764_NATIVE_QR_FIRST_PASS parser sources, one dock, local adoption and no duplicate fetch');
}
