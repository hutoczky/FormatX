'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require('playwright');
const repo=path.resolve(__dirname,'../..');
const root=path.join(repo,'docs'),styleRoot=path.join(root,'scifi-ui','styles');
const candidateCss=fs.readFileSync(path.join(styleRoot,'formatx-cinematic-archive-r1987.css'),'utf8');
const marker='/* R2810: native commerce hit targets';
const offset=candidateCss.indexOf(marker);
assert.ok(offset>0&&offset===candidateCss.lastIndexOf(marker),'R2810 scoped rule missing or duplicated');
// Regression control: remove only the appended R2810 rule, not previous product CSS.
const baseCss=candidateCss.slice(0,offset);
const legacy=['payment-qr-apex.css','payment-qr.css','living-architecture.css'].map(n=>fs.readFileSync(path.join(styleRoot,n),'utf8')).join('\n');
const launch={headless:true,executablePath:process.env.CHROME_BIN||undefined,args:['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']};

const worker=fs.readFileSync(path.join(repo,'billing-worker/src/production-content-entry.js'),'utf8');
const candidateHtml=fs.readFileSync(path.join(root,'scifi-ui/index.html'),'utf8');
const workerCode=worker.slice(0,worker.indexOf('export default {')).replace(/^import productionBase[^\n]*\n/m,'');
const workerFns=new Function(workerCode+'\nreturn {optimizeHomepage,R502_ASSET_REWRITES};')();
const delivered=workerFns.optimizeHomepage(candidateHtml);
const tag=delivered.match(/<link[^>]*formatx-cinematic-archive-r1987\.css[^>]*>/g)||[];
assert.equal(tag.length,1,'Worker duplicated/removed canonical archive CSS reference');
assert.ok(tag[0].includes('r2802-stable-secondary-geometry-r2810-qr-stable-hit-targets'),'Worker overwrote R2810 archive CSS cache revision');
assert.ok(!workerFns.R502_ASSET_REWRITES.has('/scifi-ui/styles/formatx-cinematic-archive-r1987.css'),'Worker rewrites archive CSS directly');
console.log('R2810_WORKER_CSS_CACHE_PARITY_PASS');

const selector='#pricing [data-plan-qr="business_lite"] .fx-plan-qr-link';
function fixture(css){
 return '<!doctype html><html data-fx-archive-cinema="active" data-fx-archive-experience="ready"><head><meta charset=utf-8><style>'+legacy+'\n'+css+
 '\n/* Fixture positioning only: use actual QR classes and active folio. */ html,body{height:100%;margin:0} #pricing>.fx-archive-cinema-folio-r2030{position:fixed!important;left:300px!important;top:80px!important;width:640px!important;max-height:740px!important;overflow:auto!important} #formatx-plan-qr-dock{margin:0!important} </style></head>'+
 '<body class="living-architecture reference-commerce"><main id="main-content"><section id="pricing" data-fx-cinema-host-active="true"><div class="fx-archive-cinema-folio-r2030" data-fx-cinema-panel-active="true"><section id="formatx-plan-qr-dock"><div class="fx-plan-qr-grid"><article class="fx-plan-qr-card is-qr-ready" data-plan-qr="business_lite"><div class="fx-plan-qr-copy"><strong>Business Lite</strong><span>7 900 Ft</span></div><a class="fx-plan-qr-link" href="#fixture-only" aria-label="Business Lite"><img width="160" height="160" src="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27160%27 height=%27160%27%3E%3Crect width=%27160%27 height=%27160%27 fill=%27white%27/%3E%3C/svg%3E"></a></article></div></section></div></section></main></body></html>';
}
async function sample(page){
 return page.locator(selector).evaluate(a=>{
  const c=a.closest('.fx-plan-qr-card'),r=a.getBoundingClientRect(),q=c.getBoundingClientRect(),s=getComputedStyle(a),cs=getComputedStyle(c);
  return {x:r.x,y:r.y,w:r.width,h:r.height,cx:q.x,cy:q.y,cw:q.width,ch:q.height,transform:s.transform,cardTransform:cs.transform,translate:s.translate,cardTranslate:cs.translate,transition:s.transitionProperty,cardTransition:cs.transitionProperty,hover:a.matches(':hover'),cardHover:c.matches(':hover'),outline:s.outlineStyle,href:a.getAttribute('href')};
 });
}
const variation=(a,b)=>Math.max(...['x','y','w','h','cx','cy','cw','ch'].map(k=>Math.abs(a[k]-b[k])));
async function settle(page){await page.waitForTimeout(500)}
async function sampleFrames(page){
 return page.locator(selector).evaluate(a=>new Promise(resolve=>{
  const out=[],c=a.closest('.fx-plan-qr-card');
  function frame(t){const r=a.getBoundingClientRect(),q=c.getBoundingClientRect();out.push({t,x:r.x,y:r.y,w:r.width,h:r.height,cx:q.x,cy:q.y,cw:q.width,ch:q.height,hover:a.matches(':hover')});if(out.length>=18)resolve(out);else requestAnimationFrame(frame)}
  requestAnimationFrame(frame);
 }));
}
async function geometryFixture(browser) {
 const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'no-preference'});
 try{
  for(const [name,style] of [['baseline',baseCss],['candidate',candidateCss]]){
   await page.mouse.move(20,20);await page.setContent(fixture(style));
   await page.locator(selector).waitFor({state:'visible'});await settle(page);
   const idle=await sample(page);assert(idle.w>=100&&idle.h>=100,JSON.stringify(idle));
   await page.mouse.move(idle.x+idle.w/2,idle.y+idle.h/2);await settle(page);
   const center=await sample(page);assert(center.hover&&center.cardHover,'pointer did not hit intended QR '+JSON.stringify(center));
   if(name==='baseline'){assert(variation(idle,center)>1,'baseline did not exercise original hover lift '+JSON.stringify({idle,center}));console.log('R2810_BASELINE_REAL_HOVER_MOVES '+JSON.stringify({movement:variation(idle,center),idle,center}));}
   else{
    assert.equal(center.transform,'none');assert.equal(center.cardTransform,'none');assert.ok(variation(idle,center)<.25,JSON.stringify({idle,center}));
    assert(!center.transition.includes('transform')&&!center.cardTransition.includes('transform'),JSON.stringify(center));
    await page.mouse.move(idle.x+idle.w/2,idle.y+idle.h-1);
    const boundary=await sampleFrames(page);assert(boundary.every(v=>variation(idle,v)<.25),JSON.stringify({idle,boundary}));
    await page.mouse.move(20,20);
    await page.locator(selector).focus();const focus=await sample(page);assert(variation(idle,focus)<.25,JSON.stringify({idle,focus}));
    assert.equal(focus.href,'#fixture-only');
    console.log('R2810_HOVER_FOCUS_GEOMETRY_PASS '+JSON.stringify({maxBoundaryDrift:Math.max(...boundary.map(v=>variation(idle,v))),idle,center,focus,frames:boundary.length}));
   }
  }
 }finally{await page.close();}
}

(async()=>{const browser=await chromium.launch(launch);try{await geometryFixture(browser)}finally{await browser.close()}})().catch(e=>{console.error(e.stack||e);process.exitCode=1});
