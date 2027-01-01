'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto');
const {chromium}=require('playwright');
const source=fs.readFileSync('docs/scifi-ui/index.html','utf8');
const worker=fs.readFileSync('billing-worker/src/production-content-entry.js','utf8');
const css=source.match(/<style data-fx-qr-prepaint-r2836="true">([\s\S]*?)<\/style>/)?.[1];
assert.ok(css,'missing parser geometry');
const hash="'sha256-"+crypto.createHash('sha256').update(css).digest('base64')+"'";
assert.equal(source.split(hash).length,2,'source CSP must contain the exact new hash once');
assert.equal(worker.split(hash).length,3,'worker header and meta must each authorize exactly the parser CSS');
assert.ok(source.indexOf('data-fx-qr-prepaint-r2836')<source.indexOf('data-fx-p0-first-paint-r503'),'guard must be parsed before main stylesheet');
const base=process.env.FORMATX_TEST_URL||'http://127.0.0.1:4178/scifi-ui/index.html';
(async()=>{
 // Exercise the real Worker rewrite with a deterministic local asset binding.
 const adapter=(await import('../../billing-worker/src/production-content-entry.js')).default;
 const env={ASSETS:{fetch:async()=>new Response(source,{headers:{'Content-Type':'text/html; charset=utf-8'}})}};
 const resp=await adapter.fetch(new Request('https://formatxsuite.com/'),env,{});assert.equal(resp.status,200);
 const policy=resp.headers.get('Content-Security-Policy');const stylePolicy=policy.split(';').find(x=>x.trim().startsWith('style-src '));
 assert.ok(stylePolicy.includes(hash)&&!stylePolicy.includes('unsafe-inline'),'strict Worker style policy');
 const edge=await resp.text();assert.equal(edge.match(/<style data-fx-qr-prepaint-r2836="true">([\s\S]*?)<\/style>/)?.[1],css,'Worker must preserve exact parser stylesheet bytes');
 assert.ok(edge.match(/<meta[^>]*Content-Security-Policy[^>]*>/i)?.[0].includes(hash),'edge meta hash must agree');
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 let release,held=false,p0Requested=false,coreRequested=false,layoutRequested=false;
 const gate=new Promise(r=>release=()=>{held=false;r();});held=true;
 try{
  const page=await browser.newPage({viewport:{width:1350,height:940},deviceScaleFactor:1,reducedMotion:'no-preference',locale:'hu-HU'});
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.route(/formatx-(p0-first-paint-r490|critical-core-r227|critical-core-layout-r2841)\.css(?:\?|$)/,async route=>{
   if(route.request().url().includes('p0-first-paint'))p0Requested=true;else if(route.request().url().includes('critical-core-layout'))layoutRequested=true;else coreRequested=true;
   await gate;await route.continue().catch(()=>{});
  });
  const qrPage=new URL(base);qrPage.searchParams.set('intro','0');
  await page.goto(qrPage.href,{waitUntil:'commit',timeout:45000});
  await page.waitForFunction(()=>document.querySelectorAll('#formatx-plan-qr-dock .fx-plan-qr-card').length===3&&document.querySelector('[data-plan-qr=technician_team] .fx-plan-qr-link img'),null,{timeout:30000,polling:50});
  const sample=()=>page.evaluate(()=>{
   const root=document.documentElement,d=document.getElementById('formatx-plan-qr-dock'),g=d.querySelector('.fx-plan-qr-grid'),gr=g.getBoundingClientRect();
   const style=document.querySelector('style[data-fx-qr-prepaint-r2836]');const html=style?.sheet?.cssRules?.length||0;
   return {rules:html,media:matchMedia('(min-width:1181px) and (pointer:fine) and (min-aspect-ratio:27/25) and (prefers-reduced-motion:no-preference)').matches,grid:getComputedStyle(g).display,cols:getComputedStyle(g).gridTemplateColumns,gridWidth:gr.width,
    p0:[...document.styleSheets].some(x=>x.href?.includes('formatx-p0-first-paint-r490.css')&&(!x.media.mediaText||matchMedia(x.media.mediaText).matches)),
    cards:[...g.children].map(c=>{const r=c.getBoundingClientRect(),link=c.querySelector('.fx-plan-qr-link'),q=link.getBoundingClientRect();return {id:c.dataset.planQr,display:getComputedStyle(c).display,w:r.width,h:r.height,x:r.x-gr.x,linkW:q.width,linkH:q.height,href:link.getAttribute('href'),qr:link.querySelector('img')?.getAttribute('src')}})};
  });
  await page.waitForFunction(()=>document.querySelector('link[data-fx-core-layout-first-r2841]'),null,{timeout:1000,polling:10});
  const before=await sample();assert.ok(p0Requested&&layoutRequested&&held,'both actual P0 and external early layout CSS requests must be held');assert.equal(before.p0,false,'P0 must not yet own geometry');assert.ok(before.rules>0&&before.media,'parser-inline hash must apply in desktop media');assert.equal(before.grid,'grid');assert.equal(before.cols.split(' ').length,3);assert.equal(before.cards.length,3);
  for(const c of before.cards){assert.equal(c.display,'grid');assert.ok(c.w>200&&c.w<before.gridWidth/2,JSON.stringify(c));assert.equal(c.h,235);assert.equal(c.linkW,160);assert.equal(c.linkH,160);assert.ok(c.href.includes('checkout.html?plan='+c.id));assert.ok(c.qr.includes(c.id));}
  release();await page.waitForLoadState('domcontentloaded');await page.waitForFunction(()=>[...document.styleSheets].some(x=>x.href?.includes('formatx-critical-core-r227.css')&&(!x.media.mediaText||matchMedia(x.media.mediaText).matches)),null,{timeout:15000,polling:50});
  await page.waitForTimeout(500);const after=await sample();assert.ok(coreRequested&&after.p0,'deferred commerce and P0 must actually settle');assert.equal(after.grid,'grid');
  for(let i=0;i<3;i++){const a=after.cards[i],b=before.cards[i];assert.equal(a.id,b.id);
   // The existing checkout owner expands the relative URL and appends lang/source on boot.
   // Preserve the actual origin, path, original plan/currency/cycle and only that enrichment.
   const ua=new URL(a.href,base),ub=new URL(b.href,base);assert.equal(ua.origin,ub.origin);assert.equal(ua.pathname,ub.pathname);
   for(const [k,v] of ub.searchParams)assert.equal(ua.searchParams.get(k),v);
   for(const [k,v] of ua.searchParams)if(!ub.searchParams.has(k))assert.ok((k==='lang'&&v==='hu')||(k==='source'&&v==='living-qr-dock'),JSON.stringify({k,v}));
   assert.equal(new URL(a.qr,base).href,new URL(b.qr,base).href);for(const k of ['w','h','x','linkW','linkH'])assert.ok(Math.abs(a[k]-b[k])<=1,JSON.stringify({k,a,b}));}
  assert.deepEqual(errors,[]);console.log('R2836_PARSER_QR_PASS',JSON.stringify({before,after}));
 }finally{release();await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
