'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const origin=process.env.FORMATX_R2797_TEST_URL||'http://127.0.0.1:4178/scifi-ui/index.html';
(async()=>{
  const browser=await chromium.launch({headless:true,
    ...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{}),
    args:['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
  try{
    for(const viewport of [{width:390,height:844},{width:360,height:800},{width:1440,height:900}]){
      const context=await browser.newContext({viewport,deviceScaleFactor:1,isMobile:viewport.width<=900,hasTouch:viewport.width<=900,reducedMotion:'no-preference'});
      let releaseLate;const gate=new Promise(resolve=>{releaseLate=resolve});
      try{
        await context.route(/formatx-(?:product-showcase|live-os-core)\.js(?:\?|$)/,async route=>{await gate;await route.continue()});
        await context.addInitScript(()=>{try{sessionStorage.setItem('formatx:mag-birth-live-r533-seen','1');localStorage.setItem('formatx:intro-seen-v1','1')}catch(_){};const Native=window.ResizeObserver;window.ResizeObserver=class extends Native{constructor(cb){super((entries,observer)=>{if(window.__r2823HoldLateResize&&entries.some(e=>['product-showcase','live-operating-system'].includes(e.target.id)))setTimeout(()=>cb(entries,observer),1200);else cb(entries,observer);});}};});
        const page=await context.newPage(),errors=[];
        page.on('pageerror',e=>errors.push(String(e.message)));
        await page.goto(origin,{waitUntil:'domcontentloaded',timeout:60000});
        await page.waitForFunction(()=>document.documentElement.dataset.fxArchiveExperience==='ready'&&document.documentElement.dataset.fxCoreFirstFrameR1913==='painted',null,{timeout:90000});
        await page.mouse.wheel(0,120);
        await page.waitForFunction(()=>document.documentElement.dataset.fxArchiveCinema==='active',null,{timeout:45000});
        await page.locator('#pricing').evaluate(n=>n.scrollIntoView({block:'center',behavior:'instant'}));
        await page.waitForFunction(()=>document.documentElement.dataset.fxArchiveCinemaChapter==='licensing',null,{timeout:30000});
        await page.evaluate(()=>{const r=document.getElementById('pricing').getBoundingClientRect();scrollTo({top:scrollY+r.top-innerHeight*.52+70,behavior:'instant'});});
        await page.waitForFunction(()=>document.documentElement.dataset.fxArchiveCinemaChapter==='licensing'&&Math.abs(document.getElementById('pricing').getBoundingClientRect().top-(innerHeight*.52-70))<=2);
        const snapshot=()=>page.evaluate(()=>({y:scrollY,top:document.getElementById('pricing').getBoundingClientRect().top,chapter:document.documentElement.dataset.fxArchiveCinemaChapter,settlement:document.documentElement.dataset.fxArchiveLateSettlementR2805||'',late:!!document.getElementById('product-showcase')}));
        if(viewport.width>900){
          const secondary=await page.evaluate(()=>[...document.querySelectorAll('main#main-content > :is(section.fx-category-deck--standalone,#user-feedback):not([data-fx-cinema-anchor-height])')].map(n=>({id:n.id||n.className,visibility:getComputedStyle(n).contentVisibility,intrinsic:getComputedStyle(n).containIntrinsicSize,height:n.getBoundingClientRect().height})));
          const publicOrigin=!['127.0.0.1','localhost'].includes(new URL(origin).hostname);
          assert(secondary.length>0&&(!publicOrigin||secondary.length===2),'R2802 missing expected native reading sections '+JSON.stringify(secondary));
          assert(secondary.every(n=>n.visibility==='visible'&&n.intrinsic==='none'&&n.height>0),'R2802 secondary geometry still uses lazy placeholder '+JSON.stringify(secondary));
          console.log('R2802_SECONDARY_GEOMETRY_PASS '+JSON.stringify(secondary));
        }
        const before=await snapshot();
        assert.equal(before.late,false,'Late sections must not already exist before controlled release');
        releaseLate();
        await page.waitForFunction(()=>['product-showcase','live-operating-system'].every(id=>document.getElementById(id)?.classList.contains('fx-mag-chapter')),null,{timeout:30000});
        // R2803: reproduce the exact 30px deferred border-box growth
        // independently of network timing. A real mobile reading anchor must
        // remain fixed despite padding applied AFTER initial mount.
        let restorePadding=null;
        if(viewport.width<=900){
          await page.waitForTimeout(1500);
          const beforePadding=await snapshot();
          assert.ok(Math.abs(beforePadding.top-before.top)<=3,JSON.stringify({before,beforePadding}));
          restorePadding=await page.evaluate(()=>{
            // Deliver the same actual resize notification after the existing
            // strict 500ms pixel-displacement check, as on a busy compositor.
            window.__r2823HoldLateResize=true;
            const e=document.getElementById('live-operating-system');
            const prior=[e.style.getPropertyValue('padding-bottom'),e.style.getPropertyPriority('padding-bottom')];
            const before=e.getBoundingClientRect().height;
            e.style.setProperty('padding-bottom',(parseFloat(getComputedStyle(e).paddingBottom)+30)+'px','important');
            return {prior,growth:e.getBoundingClientRect().height-before};
          });
          assert.equal(Math.round(restorePadding.growth),30,'Delayed border-box growth was not exercised');
          console.log('R2805_BEFORE_DELAYED_PADDING '+JSON.stringify({viewport,beforePadding,restorePadding}));
          await page.waitForTimeout(500);
        }else await page.waitForTimeout(600);
        const after=await snapshot();await page.evaluate(()=>window.__r2823HoldLateResize=false);
        assert.equal(after.chapter,'licensing','Deferred sections displaced the selected reading chapter: '+JSON.stringify({before,after}));
        assert.ok(Math.abs(after.top-before.top)<=3,JSON.stringify({before,after}));
        assert.ok(after.y-before.y>100,'Expected genuine inserted document height');
        if(restorePadding){
          await page.evaluate(({prior})=>{
            const e=document.getElementById('live-operating-system');
            if(prior[0])e.style.setProperty('padding-bottom',prior[0],prior[1]);
            else e.style.removeProperty('padding-bottom');
          },restorePadding);
          await page.waitForFunction(top=>Math.abs(document.getElementById('pricing').getBoundingClientRect().top-top)<=3,before.top,{timeout:5000});
          console.log('R2803_DELAYED_BORDER_GROWTH_PASS '+JSON.stringify({viewport,growth:restorePadding.growth,drift:after.top-before.top}));
          // A genuine wheel input abandons the correction owner even when
          // reading stays inside pricing. Another delayed resize must not
          // reclaim the reader's position.
          await page.mouse.wheel(0,24);
          await page.waitForFunction(()=>document.documentElement.dataset.fxArchiveLateSettlementR2805==='released-wheel',null,{timeout:5000});
          console.log('R2805_GENUINE_INPUT_RELEASE_PASS '+JSON.stringify({viewport,settlement:(await snapshot()).settlement}));
        }
        await page.waitForFunction(()=>[...document.querySelectorAll('#pricing [data-plan-qr]')].length===3&&[...document.querySelectorAll('#pricing [data-plan-qr]')].every(c=>c.querySelector('img')?.naturalWidth>=32&&c.classList.contains('is-qr-ready')),null,{timeout:35000});
        await page.locator('#pricing [data-fx-payment-qr-jump-r2760]').click({timeout:5000});
        for(const plan of ['business_lite','business_pro','technician_team']){
          const link=page.locator('#pricing [data-plan-qr="'+plan+'"] .fx-plan-qr-link');
          await link.scrollIntoViewIfNeeded({timeout:5000});
          await link.click({trial:true,timeout:5000});
        }
        // A genuine document navigation must not remain locked to pricing.
        await page.locator('#system').evaluate(n=>n.scrollIntoView({block:'center',behavior:'instant'}));
        await page.waitForFunction(()=>document.documentElement.dataset.fxArchiveCinemaChapter==='security',null,{timeout:30000});
        assert.equal(errors.length,0,errors.join(' | '));
        console.log('R2797_LATE_READING_PASS '+JSON.stringify({viewport,before,after,qr:3,normalNavigation:true}));
      }finally{releaseLate();await context.close();}
    }
  }finally{await browser.close();}
})().catch(error=>{console.error(error.stack||error);process.exitCode=1;});
