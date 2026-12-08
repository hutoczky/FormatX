'use strict';
/* Read-only browser regression. No POST, no checkout submit, no payment. */
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const ORIGIN=process.env.FORMATX_COMMERCE_BASE||'https://www.formatxsuite.com/scifi-ui/';
const OUTPUT=process.env.FORMATX_COMMERCE_PROOF||'artifacts/commerce-visible-r2211';
const PLANS=['business_lite','business_pro','technician_team'];
const CASES=[
  {name:'desktop',width:1366,height:768,mobile:false,motion:'reduce',archive:'off'},
  {name:'mobile',width:390,height:844,mobile:true,motion:'reduce',archive:'off'},
  {name:'desktop-cinematic',width:1366,height:768,mobile:false,motion:'no-preference',archive:'1'},
  {name:'mobile-cinematic',width:390,height:844,mobile:true,motion:'no-preference',archive:'1'}
];
function isExpectedCheckout(href,plan){
  const url=new URL(href,ORIGIN);
  return ['formatxsuite.com','www.formatxsuite.com'].includes(url.hostname) &&
    url.protocol==='https:' &&
    url.pathname==='/scifi-ui/checkout.html' &&
    url.searchParams.get('plan')===plan;
}
async function observe(page){
  return page.evaluate(()=>{
    const section=document.querySelector('#pricing');
    const visible=node=>{
      if(!(node instanceof HTMLElement))return false;
      const box=node.getBoundingClientRect();
      if(box.width<20||box.height<16)return false;
      for(let p=node;p;p=p.parentElement){
        const style=getComputedStyle(p);
        if(style.display==='none'||style.visibility==='hidden'||
           Number(style.opacity||'1')<.02)return false;
      }
      return true;
    };
    const cards=Array.from(section?.querySelectorAll('.price-card')||[]);
    return {
      archive:document.documentElement.dataset.fxArchiveCinema||'',
      archiveScene:document.documentElement.dataset.fxArchiveCurrent||'',
      mag:document.documentElement.dataset.fxMagChapters||'',
      chapterOpen:section?.dataset.fxExpanded,
      commerceFlag:section?.dataset.fxCommerceVisible||'',
      chapterVisible:visible(section),
      folio:section?.querySelector('.fx-archive-cinema-folio-r2030')?.dataset.fxCinemaPanelActive||'',
      licensingHeadline:(()=>{
        const panel=section?.querySelector(':scope > .fx-archive-cinema-folio-r2030');
        const button=panel?.querySelector('.fx-mag-chapter-title');
        if(!panel||!button)return {present:false};
        const r=button.getBoundingClientRect(),p=panel.getBoundingClientRect();
        const label=button.querySelector('.fx-mag-title-copy');
        const iris=button.querySelector('.fx-mag-iris');
        const i=iris?.getBoundingClientRect();
        return {
          present:true,label:label?.textContent.trim()||'',
          x:Math.round(r.left),right:Math.round(r.right),
          panelX:Math.round(p.left),panelRight:Math.round(p.right),
          inside:r.left>=p.left-8&&r.right<=p.right+8,
          irisInside:!!i&&i.left>=p.left-8&&i.right<=p.right+8,
          boxSizing:getComputedStyle(button).boxSizing
        };
      })(),
      cards:cards.map(card=>{
        const link=card.querySelector('a[href*="checkout.html"]');
        return {plan:card.dataset.planId,visible:visible(card),
          linkVisible:visible(link),href:link?.getAttribute('href')||''};
      }),
      payment:visible(section?.querySelector('.payment')),
      paymentConsole:visible(section?.querySelector('.payment-console')),
      paymentLane:(()=>{
        const folio=section?.querySelector(':scope > .fx-archive-cinema-folio-r2030[data-fx-cinema-panel-active="true"]');
        const panel=folio?.getBoundingClientRect();
        const nodes=[section?.querySelector('.payment'),section?.querySelector('.payment-console'),section?.querySelector('#formatx-sales-readiness')];
        return {active:!!panel,inside:!!panel&&nodes.every(node=>{
          if(!node||!folio.contains(node))return false;
          const r=node.getBoundingClientRect();
          return r.width>=20&&r.left>=panel.left-3&&r.right<=panel.right+3;
        })};
      })(),
      primaryCheckout:visible(section?.querySelector('#preview-checkout-link')),
      primaryHref:section?.querySelector('#preview-checkout-link')?.getAttribute('href')||'',
      qr:visible(section?.querySelector('#formatx-plan-qr-dock')),
      salesStatus:(()=>{
        const badge=section?.querySelector('#formatx-sales-readiness');
        return {
          state:badge?.dataset.fxSalesState||'missing',
          visible:visible(badge),
          text:badge?.textContent.trim()||'',
          liveRole:badge?.getAttribute('role')||'',
          ancestors:(()=>{
            const nodes=[];
            for(let p=badge;p;p=p.parentElement){
              const r=p.getBoundingClientRect(),c=getComputedStyle(p);
              nodes.push({tag:p.tagName,id:p.id,cls:String(p.className||'').slice(0,100),
                width:r.width,height:r.height,display:c.display,visibility:c.visibility,
                opacity:c.opacity,contentVisibility:c.contentVisibility,contain:c.contain});
              if(p===section)break;
            }
            return nodes;
          })()
        };
      })(),
      horizontalOverflow:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)-
        document.documentElement.clientWidth,
      horizontalPagePan:(()=>{
        const x=scrollX, y=scrollY;
        window.scrollTo({left:99999,top:y,behavior:'instant'});
        const actual=scrollX;
        window.scrollTo({left:x,top:y,behavior:'instant'});
        return actual;
      })(),
      sensoryRect:(()=>{
        const el=document.querySelector('.fx-site-sensory-field-r1755');
        const r=el?.getBoundingClientRect();
        const cs=el?getComputedStyle(el):null;
        return {present:!!el,x:Math.round(r?.x||0),width:Math.round(r?.width||0),
          inset:cs?.inset,clip:cs?.overflowX};
      })(),
      overflowOffenders:Array.from(document.querySelectorAll('body *')).map(node=>{
        const c=getComputedStyle(node),r=node.getBoundingClientRect();
        if(c.display==='none'||c.visibility==='hidden'||r.width<3)return null;
        if(r.right<=document.documentElement.clientWidth+3&&r.left>=-3)return null;
        return {tag:node.tagName,id:node.id,cls:String(node.className||'').slice(0,95),
          left:Math.round(r.left),right:Math.round(r.right),width:Math.round(r.width),
          position:c.position,overflow:c.overflow};
      }).filter(Boolean).slice(0,22)
    };
  });
}
async function runCase(browser,spec){
  const context=await browser.newContext({
    viewport:{width:spec.width,height:spec.height},isMobile:spec.mobile,
    hasTouch:spec.mobile,deviceScaleFactor:1,
    reducedMotion:spec.motion,locale:'hu-HU'
  });
  await context.addInitScript(()=>{
    try{
      localStorage.setItem('formatx:intro-seen-v1','1');
      sessionStorage.setItem('formatx:mag-birth-live-r533-seen','1');
    }catch(_){}
  });
  const page=await context.newPage();
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  let firstState=null;
  const url=new URL(ORIGIN);
  url.searchParams.set('archive',spec.archive);
  url.searchParams.set('commerce-visibility-check','r2211');
  url.hash='pricing';
  try{
    await page.goto(url.toString(),{waitUntil:'domcontentloaded',timeout:60000});
    await page.locator('#pricing .price-card').first().waitFor({state:'attached',timeout:30000});
    // Trigger the deferred chapter stylesheet through a genuine input event.
    await page.mouse.wheel(0,360);
    await page.waitForFunction(()=>
      document.documentElement.dataset.fxMagChapters==='r2217',
      null,{timeout:30000});
    await page.evaluate(()=>{
      const section=document.getElementById('pricing');
      section?.scrollIntoView({behavior:'instant',block:'center'});
      document.dispatchEvent(new CustomEvent('formatx:livingready'));
      window.dispatchEvent(new CustomEvent('formatx:livingready'));
    });
    await page.waitForTimeout(spec.archive==='1'?1300:150);
    await page.waitForFunction(()=>{
      const s=document.getElementById('pricing');
      return s?.dataset.fxExpanded==='true'&&s.dataset.fxCommerceVisible==='true';
    },null,{timeout:15000});
    // Archive has its own scene scheduler. Give the real document one more
    // chance to select the pricing chapter after its layout is settled.
    if(spec.archive==='1'){
      await page.evaluate(()=>document.getElementById('pricing')?.scrollIntoView({
        behavior:'instant',block:'center'
      }));
      await page.waitForTimeout(650);
    }
    // R2667: wait for the real, active legal notice, not just its fetch state.
    // Keep the 15 s deadline, the original strict final assertions and all
    // checkout actionability checks. No forced visibility or DOM mutation.
    await page.waitForFunction(({cinematic})=>{
      const node=document.getElementById('formatx-sales-readiness');
      if(!node||!['blocked','ready'].includes(node.dataset.fxSalesState)||
         node.textContent.trim().length<=28||node.getAttribute('role')!=='status')return false;
      const section=node.closest('#pricing');
      if(section?.dataset.fxExpanded!=='true'||section.dataset.fxCommerceVisible!=='true')return false;
      if(cinematic&&(document.documentElement.dataset.fxArchiveCinema!=='active'||
        section.dataset.fxCinemaHostActive!=='true'||
        !node.closest('.fx-archive-cinema-folio-r2030[data-fx-cinema-panel-active="true"]')))return false;
      const box=node.getBoundingClientRect();
      if(box.width<20||box.height<16)return false;
      for(let p=node;p;p=p.parentElement){
        const style=getComputedStyle(p);
        if(style.display==='none'||style.visibility==='hidden'||
           Number(style.opacity||'1')<.02||style.contentVisibility==='hidden')return false;
      }
      return true;
    },{cinematic:spec.archive==='1'},{timeout:15000});
    const state=await observe(page);
    // Persist the original failing snapshot rather than replacing it with
    // a later successful measurement in the catch block.
    firstState=state;
    assert(['blocked','ready'].includes(state.salesStatus.state)&&
      state.salesStatus.visible&&state.salesStatus.text.length>28&&
      state.salesStatus.liveRole==='status',
      spec.name+' missing verified public sales status: '+JSON.stringify(state.salesStatus));
    assert.equal(state.chapterOpen,'true',spec.name+' pricing is closed: '+JSON.stringify(state));
    assert.equal(state.commerceFlag,'true',spec.name+' pricing flag missing');
    assert(state.chapterVisible,spec.name+' section invisible: '+JSON.stringify(state));
    if(spec.archive==='1'){
      assert(state.licensingHeadline.present&&
        state.licensingHeadline.inside&&state.licensingHeadline.irisInside&&
        state.licensingHeadline.label.length>0,
        spec.name+' licensing MAG headline is clipped by cinematic folio: '+
        JSON.stringify(state.licensingHeadline));
    }
    assert.equal(state.cards.length,3,spec.name+' missing plan cards: '+JSON.stringify(state));
    for(const plan of PLANS){
      const card=state.cards.find(x=>x.plan===plan);
      assert(card&&card.visible&&card.linkVisible,spec.name+' hidden plan '+plan+': '+JSON.stringify(state));
      assert(isExpectedCheckout(card.href,plan),spec.name+' invalid checkout link '+plan+': '+card.href);
    }
    if(spec.archive==='1')assert(state.paymentLane.active&&state.paymentLane.inside,
      spec.name+' payment lane exceeds active folio: '+JSON.stringify(state));
    assert(state.payment&&state.paymentConsole&&state.primaryCheckout&&state.qr,
      spec.name+' payment console or QR is hidden: '+JSON.stringify(state));
    assert(isExpectedCheckout(state.primaryHref,'business_pro'),
      spec.name+' primary checkout points to wrong page: '+state.primaryHref);
    assert(state.horizontalPagePan<=3,
      spec.name+' actual sideways panning: '+JSON.stringify(state));
    // Browser actionability, not a real click: no order, no payment, no POST.
    for(const plan of PLANS){
      const link=page.locator('#pricing .price-card[data-plan-id="'+plan+'"] a[href*="checkout.html"]');
      await link.click({trial:true,timeout:15000});
    }
    await page.locator('#pricing #preview-checkout-link').click({trial:true,timeout:15000});
    fs.mkdirSync(OUTPUT,{recursive:true});
    await page.screenshot({path:path.join(OUTPUT,spec.name+'.jpg'),type:'jpeg',quality:72,timeout:30000});
    assert.equal(errors.length,0,spec.name+' browser errors: '+JSON.stringify(errors));
    console.log('COMMERCE_VISIBLE_PASS '+spec.name+' '+JSON.stringify(state));
  }catch(e){
    fs.mkdirSync(OUTPUT,{recursive:true});
    const state=await observe(page).catch(()=>({}));
    await page.screenshot({path:path.join(OUTPUT,spec.name+'-FAIL.jpg'),type:'jpeg',
      quality:72,timeout:8000}).catch(()=>{});
    const diagnostic={initial:firstState,recheck:state,errors};
    fs.writeFileSync(path.join(OUTPUT,spec.name+'-FAIL.json'),JSON.stringify(diagnostic,null,2)+'\n');
    console.error('COMMERCE_VISIBLE_FAIL '+spec.name+' '+JSON.stringify(diagnostic));
    throw e;
  }finally{await context.close();}
}
async function verifyCheckout(browser){
  const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  try{
    const page=await ctx.newPage();
    const readinessUrl=new URL('/api/checkout-readiness',ORIGIN);
    const readinessResponse=await ctx.request.get(readinessUrl.toString(),{
      headers:{Accept:'application/json'},timeout:25000
    });
    assert.equal(readinessResponse.status(),200,'Read-only checkout readiness endpoint unavailable');
    const readiness=await readinessResponse.json();
    assert.equal(readiness.provider,'bank_transfer','Payment provider policy changed');
    assert.equal(readiness.business_checkout_only,true,'Checkout must remain business-only');
    assert.equal(readiness.legal_acceptance_required,true,'Legal acceptance must remain mandatory');
    const url=new URL('checkout.html?plan=business_pro&cycle=monthly&currency=HUF',ORIGIN);
    const response=await page.goto(url.toString(),{waitUntil:'domcontentloaded',timeout:60000});
    const ready=readiness.sales_ready===true&&readiness.live_ready===true;
    if(ready){
      assert.equal(response?.status(),200,'Legally approved checkout should be publicly available');
      await page.locator('.checkout-summary').waitFor({state:'visible',timeout:15000});
      assert.match(await page.locator('#summary-plan').innerText(),/Business Pro/i,
        'Selected plan missing from checkout summary');
      console.log('CHECKOUT_READ_ONLY_PASS sales_ready=true '+url.pathname);
    }else{
      // This is a deliberate legal/sales gate, never bypass it by changing
      // payment flags or faking a successful HTTP response.
      assert.equal(response?.status(),503,
        'Incomplete merchant/legal verification must block new paid orders');
      const body=await response.text();
      const contentType=response.headers()['content-type']||'';
      const gateExplained=/licencvásárlás|licence purchase|sales_temporarily_unavailable|új fizetős/i.test(body);
      assert(gateExplained,
        'Unexpected checkout 503 response instead of legal sales gate: '+
        JSON.stringify({contentType,bodyStart:body.slice(0,650),url:response.url()}));
      console.log('CHECKOUT_LEGAL_SALES_GATE_PASS sales_ready=false '+url.pathname+
        ' content-type='+contentType);
    }
  }finally{await ctx.close();}
}
(async()=>{
  fs.mkdirSync(OUTPUT,{recursive:true});
  const browser=await chromium.launch({headless:true,args:[
    '--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader',
    '--ignore-gpu-blocklist','--enable-webgl'
  ]});
  try{
    for(const spec of CASES)await runCase(browser,spec);
    await verifyCheckout(browser);
  }finally{await browser.close();}
})().catch(e=>{console.error(e.stack||e);process.exit(1);});
