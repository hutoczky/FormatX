'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const s=fs.readFileSync('docs/scifi-ui/scripts/living-architecture.js','utf8');
const segment=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i);return s.slice(i,j);};
const formatCode=segment('  const moneyFormatters =','  function checkoutHref(');
let created=0,lang='hu';
const money=new Function('language','Intl',formatCode+'return money;')(()=>lang,{NumberFormat:class {constructor(...args){created++;this.f=new Intl.NumberFormat(...args);}format(v){return this.f.format(v);}}});
for(const language of ['hu','en']){lang=language;for(const currency of ['HUF','EUR'])for(let i=0;i<100;i++){
 const expected=new Intl.NumberFormat(lang==='hu'?'hu-HU':'en-GB',{style:'currency',currency,minimumFractionDigits:0,maximumFractionDigits:0}).format(7900+i);
 assert.equal(money(7900+i,currency),expected);
}}
assert.equal(created,4);
const sceneCode=segment('  function syncScene()','  function loadQrImage(');
let writes=0;const style=new Map();
const ROOT={dataset:{fxScene:'0'},style:{getPropertyValue:k=>style.get(k)||'',setProperty:(k,v)=>{writes++;style.set(k,v);}}};
const makeNode=()=>{let value='',active=false,aria=null;return {get textContent(){return value},set textContent(v){value=v;writes++},classList:{contains:()=>active,toggle:(k,v)=>{active=v;writes++}},getAttribute:()=>aria,hasAttribute:()=>aria!==null,setAttribute:(k,v)=>{aria=v;writes++},removeAttribute:()=>{aria=null;writes++}}};
const nodes=[makeNode(),makeNode()],statusIndex=makeNode(),statusName=makeNode();
const sync=new Function('ROOT','SCENES','nodes','statusIndex','statusName','language',sceneCode+'return syncScene;')(ROOT,[{hu:'MAG',en:'CORE',progress:0},{hu:'RENDSZER',en:'SYSTEM',progress:.2}],nodes,statusIndex,statusName,()=>lang);
lang='hu';sync();const first=writes;for(let i=0;i<1000;i++)sync();assert.equal(writes,first);
ROOT.dataset.fxScene='1';sync();assert.equal(statusName.textContent,'RENDSZER');assert.equal(nodes[0].getAttribute('aria-current'),null);assert.equal(nodes[1].getAttribute('aria-current'),'step');
lang='en';sync();assert.equal(statusName.textContent,'SYSTEM');
console.log('R2312 living scene regression: PASS (400 formatting samples, 4 formatters, 1000 unchanged scene updates, zero repeated writes)');


 // R2645: real commerce reconciliation with reflected DOM and counted formatting.
 {
 const code=segment('  function updateCommerce()','  function bind()');
 const PLANS={business_lite:{name:'Business Lite',HUF:7900,EUR:22},business_pro:{name:'Business Pro',HUF:15900,EUR:44},technician_team:{name:'Technician Team',HUF:29900,EUR:83}};
 const PLAN_IDS=Object.keys(PLANS);
 let lang='hu',selected='HUF',active=false,formats=0,urls=0,writes=0,requests=[];
 const field=()=>{let value='';return {get textContent(){return value},set textContent(v){value=v;writes++}};};
 const anchor=()=>{let href='',aria='';return {get href(){return href},set href(v){href=v;writes++},getAttribute:()=>aria,setAttribute:(k,v)=>{aria=v;writes++}};};
 const priceCard=id=>{const fields={'.price strong':field(),'.price small':field(),':scope > a':anchor()};return {dataset:{planId:id},querySelector:k=>fields[k]||null,fields};};
 const qrCard=id=>{const fields={'.fx-plan-qr-link':anchor(),'[data-plan-qr-image]':{loading:'lazy',decoding:'async',alt:''},'[data-plan-qr-price]':field()};return {id,querySelector:k=>fields[k]||null,fields};};
 const prices=PLAN_IDS.map(priceCard),qrs=new Map(PLAN_IDS.map(id=>[id,qrCard(id)]));
 const document={querySelectorAll:()=>prices,querySelector:k=>qrs.get(k.split('"')[1])||null};
 const format=(value,currency)=>lang+':'+currency+':'+value;
 const href=(id,currency)=>'checkout:'+id+':'+currency+':'+lang;
 // updateCommerce closes over a mutable activation getter via its outer scope.
 const actual=new Function('document','PLANS','PLAN_IDS','currency','language','money','checkoutHref','revealQrDock','loadQrImage','active',
 'return ()=>{const qrDockActivated=active();'+code+'updateCommerce();};');
 const update=actual(document,PLANS,PLAN_IDS,()=>selected,()=>lang,(v,c)=>{formats++;return format(v,c);},(id,c)=>{urls++;return href(id,c);},()=>{},(card,image,id,c)=>requests.push([id,c]),()=>active);
 let cases=0;
 for(const language of ['hu','en'])for(const currency of ['HUF','EUR'])for(const activated of [false,true]){
   lang=language;selected=currency;active=activated;formats=urls=0;requests=[];
   update();assert.equal(formats,6);assert.equal(urls,3);
   const other=selected==='HUF'?'EUR':'HUF',month=lang==='hu'?' / hó':' / month';
   for(const id of PLAN_IDS){
     const p=PLANS[id],price=prices.find(x=>x.dataset.planId===id).fields,qr=qrs.get(id).fields;
     assert.equal(price['.price strong'].textContent,format(p[selected],selected));
     assert.equal(price['.price small'].textContent,format(p[other],other)+month);
     assert.equal(price[':scope > a'].href,href(id,selected));
     assert.equal(qr['[data-plan-qr-price]'].textContent,format(p[selected],selected)+month);
     assert.equal(qr['.fx-plan-qr-link'].href,href(id,selected));
     assert.equal(qr['.fx-plan-qr-link'].getAttribute('aria-label'),p.name+' — '+(lang==='hu'?'fizetési oldal megnyitása':'open payment'));
     assert.equal(qr['[data-plan-qr-image]'].alt,p.name+' — '+(lang==='hu'?'fizetési oldal QR-kódja':'payment page QR code'));
     assert.equal(qr['[data-plan-qr-image]'].loading,active?'eager':'lazy');
   }
   assert.deepEqual(requests,active?PLAN_IDS.map(id=>[id,selected]):[]);
   const previousWrites=writes;update();assert.equal(writes,previousWrites);
   cases++;
 }
 prices.push(priceCard(PLAN_IDS[0]));qrs.set(PLAN_IDS[1],qrCard(PLAN_IDS[1]));formats=urls=0;update();
 assert.equal(formats,6);assert.equal(urls,3);
 assert.equal(prices[3].fields['.price strong'].textContent,format(PLANS[PLAN_IDS[0]][selected],selected));
 assert.equal(qrs.get(PLAN_IDS[1]).fields['[data-plan-qr-price]'].textContent,format(PLANS[PLAN_IDS[1]][selected],selected)+' / month');
 console.log('R2645 shared plan quote: PASS '+cases+' locale/currency/activation combinations; 9 -> 6 formatting calls and 6 -> 3 checkout constructions; dynamic replacement and unchanged writes preserved');
 }

 // R2661: exact Intl output, bounded cache and native handling of unusual input.
{
 let locale='hu',created=0,calls=0;
 const make=source=>new Function('language','Intl',source+'return money;')(()=>locale,{NumberFormat:class {
   constructor(...args){created++;this.f=new Intl.NumberFormat(...args);}
   format(v){calls++;return this.f.format(v);}
 }});
 const native=(value,currency)=>new Intl.NumberFormat(locale==='hu'?'hu-HU':'en-GB',{style:'currency',currency,minimumFractionDigits:0,maximumFractionDigits:0}).format(value);
 const current=make(formatCode);
 let samples=0;
 for(const lang of ['hu','en'])for(const currency of ['HUF','EUR']){
   locale=lang;
   const values=currency==='HUF'?[7900,15900,29900]:[22,44,83];
   for(let i=0;i<1000;i++)for(const value of values){assert.equal(current(value,currency),native(value,currency));samples++;}
 }
 assert.equal(created,4);assert.equal(calls,12);
 const cachedCalls=calls;
 for(const lang of ['hu','en'])for(const currency of ['HUF','EUR']){
   locale=lang;
   for(const v of [0,-0,-1,1.25,NaN,Infinity,'7900',1n])assert.equal(current(v,currency),native(v,currency));
   // Existing three prices plus five additional integers fill each cache.
   for(let i=1;i<=5;i++)assert.equal(current(i,currency),native(i,currency));
   const before=calls;
   for(let i=1;i<=5;i++)assert.equal(current(i,currency),native(i,currency));
   assert.equal(calls,before);
   for(let i=0;i<2;i++)assert.equal(current(6,currency),native(6,currency));
   assert.equal(calls,before+2);
 }
 console.log('R2661 exact bounded price strings: PASS '+JSON.stringify({samples,formatters:created,oldFormattingCalls:samples,newFormattingCalls:cachedCalls,capacity:8}));
}

/* R2671: exact URLs and bounded base-sensitive caches, including native
   escaping, fallback inputs and all 12 supported checkout combinations. */
{
 const former="  function checkoutHref(planId, selectedCurrency) {\n    const url = new URL('./checkout.html', document.baseURI);\n    url.searchParams.set('plan', planId);\n    url.searchParams.set('cycle', 'monthly');\n    url.searchParams.set('currency', selectedCurrency);\n    url.searchParams.set('lang', language());\n    url.searchParams.set('source', 'living-qr-dock');\n    return url.href;\n  }\n\n  function qrApiUrl(planId, selectedCurrency) {\n    const params = new URLSearchParams({\n      plan: planId,\n      cycle: 'monthly',\n      currency: selectedCurrency,\n      v: '20260730-qr1'\n    });\n    return '/api/checkout-qr?' + params.toString();\n  }\n\n",current="  // R2671: immutable checkout and QR request strings, no cached DOM nodes.\n  // The checkout cache is scoped to the current document base and bounded\n  // by three supported plans, two currencies and two languages.\n  let checkoutBase=null;\n  const checkoutStrings=new Map(),qrApiStrings=new Map();\n  function checkoutHref(planId, selectedCurrency) {\n    const base=document.baseURI;\n    const cacheable=PLAN_IDS.includes(planId)&&(selectedCurrency==='HUF'||selectedCurrency==='EUR');\n    if(cacheable){\n      if(checkoutBase!==base){checkoutStrings.clear();checkoutBase=base;}\n      const lang=language(),key=planId+':'+selectedCurrency+':'+lang;\n      if(checkoutStrings.has(key))return checkoutStrings.get(key);\n      const url = new URL('./checkout.html', base);\n      url.searchParams.set('plan', planId);\n      url.searchParams.set('cycle', 'monthly');\n      url.searchParams.set('currency', selectedCurrency);\n      url.searchParams.set('lang', lang);\n      url.searchParams.set('source', 'living-qr-dock');\n      const href=url.href;\n      checkoutStrings.set(key,href);\n      return href;\n    }\n    const url = new URL('./checkout.html', base);\n    url.searchParams.set('plan', planId);\n    url.searchParams.set('cycle', 'monthly');\n    url.searchParams.set('currency', selectedCurrency);\n    url.searchParams.set('lang', language());\n    url.searchParams.set('source', 'living-qr-dock');\n    return url.href;\n  }\n\n  function qrApiUrl(planId, selectedCurrency) {\n    const cacheable=PLAN_IDS.includes(planId)&&(selectedCurrency==='HUF'||selectedCurrency==='EUR');\n    const key=cacheable?planId+':'+selectedCurrency:null;\n    if(cacheable&&qrApiStrings.has(key))return qrApiStrings.get(key);\n    const params = new URLSearchParams({\n      plan: planId,\n      cycle: 'monthly',\n      currency: selectedCurrency,\n      v: '20260730-qr1'\n    });\n    const href='/api/checkout-qr?' + params.toString();\n    if(cacheable)qrApiStrings.set(key,href);\n    return href;\n  }\n\n";
 assert.equal(s.split(current).length,2);
 const PLAN_IDS=['business_lite','business_pro','technician_team'];
 const doc={baseURI:'https://formatx.example/scifi-ui/'};
 let locale='hu',urlCalls=0,qrCalls=0;
 const build=(source,counted)=>new Function('PLAN_IDS','document','language','URL','URLSearchParams',source+
  'return {checkoutHref,qrApiUrl'+(counted?',sizes:()=>[checkoutStrings.size,qrApiStrings.size]':'')+'};')
  (PLAN_IDS,doc,()=>locale,counted?class extends URL{constructor(...a){super(...a);urlCalls++;}}:URL,
   counted?class extends URLSearchParams{constructor(...a){super(...a);qrCalls++;}}:URLSearchParams);
 const before=build(former,false),after=build(current,true);
 let samples=0;
 for(const lang of ['hu','en'])for(const currency of ['HUF','EUR']){
   locale=lang;
   for(let i=0;i<1000;i++)for(const id of PLAN_IDS){
     assert.equal(after.checkoutHref(id,currency),before.checkoutHref(id,currency));
     assert.equal(after.qrApiUrl(id,currency),before.qrApiUrl(id,currency));
     samples++;
   }
 }
 assert.equal(urlCalls,12);assert.equal(qrCalls,6);assert.deepEqual(after.sizes(),[12,6]);
 for(const base of ['https://formatx.example/other/path/','https://backup.example/scifi-ui/','https://formatx.example/scifi-ui/']){
   doc.baseURI=base;
   for(const id of PLAN_IDS)for(const currency of ['HUF','EUR'])for(const lang of ['hu','en']){
     locale=lang;assert.equal(after.checkoutHref(id,currency),before.checkoutHref(id,currency));
     assert.equal(after.qrApiUrl(id,currency),before.qrApiUrl(id,currency));
   }
   assert.deepEqual(after.sizes(),[12,6]);
 }
 assert.equal(urlCalls,48);assert.equal(qrCalls,6);
 for(const id of ['custom & plan','x+y','ő/ű',null,7])for(const currency of ['USD','HUF',null]){
   assert.equal(after.checkoutHref(id,currency),before.checkoutHref(id,currency));
   assert.equal(after.qrApiUrl(id,currency),before.qrApiUrl(id,currency));
 }
 assert.deepEqual(after.sizes(),[12,6]);
 console.log('R2671 exact checkout/QR URL cache: PASS '+JSON.stringify({samples,oldCheckoutConstructions:samples,newCheckoutConstructions:12,oldQrConstructions:samples,newQrConstructions:6,baseChanges:3,capacity:18}));
}

/* R2672: the old on-demand visual engine cannot race the canonical owner.
   Test the actual queue loader, retaining its original legacy-only path. */
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/igloo-parity.js','utf8');
 const start=source.indexOf('  function load(index)'),end=source.indexOf('  load(0);',start);
 assert.ok(start>=0&&end>start);
 const build=new Function('root','document','queue','matchMedia','setTimeout','clearTimeout','console',
   source.slice(start,end)+'return load;');
 const legacy=['./scripts/formatx-apex-scene-stability.js','./scripts/formatx-apex-native.js','./scripts/formatx-three-host-safe.js'];
 const queue=['./scripts/organism-voice.js',...legacy,'./scripts/interaction-genome.js','./scripts/formatx-accessibility-finalizer.js'];
 let cases=0;
 for(const state of ['', 'booting','ready-v69','shader-failed','context-lost','context-unavailable'])for(const canonical of [false,true])for(const reduced of [false,true]){
   const root={dataset:{fxCoreReal3d:state}},loaded=[],callbacks=new Map();
   const doc={querySelector:q=>canonical&&q.includes('data-fx-motion-runtime-loader-r239')?{}:null,
     createElement:()=>({dataset:{},addEventListener:(name,fn)=>callbacks.set(name,fn)}),
     head:{appendChild(node){loaded.push(node.src);callbacks.get('load')();}}};
   build(root,doc,queue,()=>({matches:reduced}),()=>1,()=>{},{warn(){}})(0);
   const settled=['ready-v69','shader-failed','context-lost','context-unavailable'].includes(state);
   const expected=queue.filter(src=>canonical?!legacy.includes(src):
     (settled&&(src===legacy[1]||src===legacy[2]))||(reduced&&src===legacy[1])?false:true);
   assert.deepEqual(loaded,expected);assert.equal(root.dataset.fxTranscendLoader,'safe-ready-v28');
   assert.equal(root.dataset.fxTranscendProgress,'100');
   if(canonical)assert.equal(root.dataset.fxLegacy3dAdmissionR2672,'retired-canonical-mag-reserved');
   cases++;
 }
 console.log('R2672 canonical 3D admission: PASS '+cases+' startup/recovery/accessibility combinations');
}

// R2761: actual lazy QR admission honors a click received before runtime startup.
{
 const source=segment('  function activateQrDock()','  function syncScene()');
 for(const mode of ['ordinary','chapter','requested','no-observer','intersection']){
   const dock={dataset:mode==='requested'?{fxQrRequestedR2761:'true'}:{}};
   const ROOT={dataset:{fxArchiveCinemaChapter:mode==='chapter'?'licensing':'home'}};
   let updates=0,observes=0,disconnects=0,callback=null;
   const document={getElementById:()=>dock};
   const window=mode==='no-observer'?{}:{IntersectionObserver:true};
   class IO{constructor(fn){callback=fn;}observe(n){assert.equal(n,dock);observes++;}disconnect(){disconnects++;}}
   const api=new Function('ROOT','document','window','IntersectionObserver','revealQrDock','updateCommerce','let qrDockActivated=false,qrDockObserver=null;'+source+'return {prepareQrDock,activateQrDock};')(ROOT,document,window,IO,()=>{},()=>updates++);
   api.prepareQrDock();api.prepareQrDock();
   if(mode==='intersection')callback([{isIntersecting:true}]);
   assert.equal(updates,mode==='ordinary'?0:1,mode);
   assert.equal(observes,mode==='ordinary'||mode==='intersection'?1:0,mode);
   assert.equal(disconnects,mode==='intersection'?1:0,mode);
   api.activateQrDock();api.activateQrDock();assert.equal(updates,1,mode);
 }
 console.log('R2761 QR demand admission: PASS 5 scenarios');
}
