'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');

(async()=>{
  const executablePath=process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH||process.env.CHROME_BIN||undefined;
  const browser=await chromium.launch({headless:true,...(executablePath?{executablePath}:{}),args:[
    '--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'
  ]});
  try{
    for(const origin of ['https://formatxsuite.com/','https://www.formatxsuite.com/']){
      for(const mobile of [false,true]){
        const context=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1440,height:900},
          deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile,reducedMotion:'no-preference'});
        try{
          // Returning visitor only: the separate live intro gates test first visit.
          // No archive, audit, mobileproof or renderer override URL parameters.
          await context.addInitScript(()=>{
            try{sessionStorage.setItem('formatx:mag-birth-live-r533-seen','1')}catch(_){}
            try{localStorage.setItem('formatx:intro-seen-v1','1')}catch(_){}
          });
          const page=await context.newPage(),errors=[];
          page.on('pageerror',error=>errors.push(String(error.message)));
          await page.goto(origin,{waitUntil:'domcontentloaded',timeout:60000});
          await page.waitForFunction(()=>document.documentElement.dataset.fxArchiveExperience==='ready'&&
            document.documentElement.dataset.fxCoreFirstFrameR1913==='painted',null,{timeout:90000});
          await page.mouse.wheel(0,mobile?120:80);
          await page.waitForFunction(()=>document.documentElement.dataset.fxArchiveCinema==='active',null,{timeout:45000});
          await page.locator('#pricing').evaluate(n=>n.scrollIntoView({block:'center',behavior:'instant'}));
          await page.waitForFunction(()=>document.documentElement.dataset.fxArchiveCinemaChapter==='licensing',null,{timeout:30000});
          await page.waitForFunction(()=>{
            const panel=document.querySelector('#pricing [data-fx-cinema-panel-active="true"]');
            const cards=[...panel?.querySelectorAll('#formatx-plan-qr-dock [data-plan-qr]')||[]];
            return cards.length===3&&cards.every(card=>{
              const image=card.querySelector('[data-plan-qr-image]');
              return image?.complete&&image.naturalWidth>=32&&image.naturalHeight>=32&&card.classList.contains('is-qr-ready');
            });
          },null,{timeout:35000});
          const result=await page.evaluate(()=>{
            const root=document.documentElement;
            const panel=document.querySelector('#pricing [data-fx-cinema-panel-active="true"]');
            const dock=panel.querySelector('#formatx-plan-qr-dock');
            const stage=document.querySelector('#hero .fx-crystal-organism-r326-stage');
            const visible=node=>{
              if(!node||!node.getClientRects().length)return false;
              let opacity=1;
              for(let n=node;n instanceof HTMLElement;n=n.parentElement){
                const style=getComputedStyle(n);
                if(style.display==='none'||style.visibility!=='visible'||style.contentVisibility==='hidden')return false;
                opacity*=Number(style.opacity);
              }
              return opacity>.1;
            };
            const cards=[...dock.querySelectorAll('[data-plan-qr]')].map(card=>{
              const image=card.querySelector('[data-plan-qr-image]');
              const link=card.querySelector('a[href]'),url=new URL(link.href);
              return {plan:card.dataset.planQr,target:url.searchParams.get('plan'),currency:url.searchParams.get('currency'),
                cycle:url.searchParams.get('cycle'),sameOrigin:url.origin===location.origin,
                checkout:/\/checkout\.html$/.test(url.pathname),width:image.naturalWidth,height:image.naturalHeight,
                visible:visible(image),linkVisible:visible(link),pointer:getComputedStyle(link).pointerEvents,
                renderedWidth:image.getBoundingClientRect().width,renderedHeight:image.getBoundingClientRect().height,
                opacity:getComputedStyle(image).opacity,visibility:getComputedStyle(image).visibility,
                display:getComputedStyle(image).display,transition:getComputedStyle(image).transitionDuration,
                placeholderVisible:visible(card.querySelector('.fx-qr-placeholder'))};
            });
            return {chapter:root.dataset.fxArchiveCinemaChapter,contexts:root.dataset.fxCoreContexts,
              canvasCount:stage?.querySelectorAll('canvas').length||0,magVisible:visible(stage),
              dockCount:document.querySelectorAll('#formatx-plan-qr-dock').length,dockVisible:visible(dock),
              owner:root.dataset.fxQrOwner,retired:document.querySelectorAll('script[src*="formatx-living-habitat-r1530.js"],#fx-apex-canvas,#fx-particle-canvas').length,cards};
          });
          assert.equal(result.chapter,'licensing');assert.equal(result.contexts,'1');assert.equal(result.canvasCount,1);
          assert.ok(result.magVisible&&result.dockVisible&&result.dockCount===1&&result.retired===0,JSON.stringify(result));
          assert.equal(result.owner,'living-v3-performance');
          assert.deepEqual(result.cards.map(c=>c.plan).sort(),['business_lite','business_pro','technician_team']);
          for(const card of result.cards)assert.ok(card.plan===card.target&&['HUF','EUR'].includes(card.currency)&&card.cycle==='monthly'&&card.sameOrigin&&card.checkout&&card.width>=32&&card.height>=32&&card.visible&&card.linkVisible&&card.pointer!=='none'&&card.renderedWidth>0&&card.renderedHeight>0&&!card.placeholderVisible,JSON.stringify(card));
          // R2765: no real checkout navigation. Trial clicks prove pointer
          // reachability on both production domains, including touch viewports.
          const qrButton=page.locator('#pricing [data-fx-payment-qr-jump-r2760]');
          await qrButton.click({timeout:5000});
          for(const plan of ['business_lite','business_pro','technician_team']){
            const link=page.locator('#pricing [data-plan-qr="'+plan+'"] .fx-plan-qr-link');
            await link.scrollIntoViewIfNeeded({timeout:5000});
            await link.click({trial:true,timeout:5000});
            const hit=await link.evaluate(a=>{
              const r=a.querySelector('img').getBoundingClientRect();
              const node=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
              return {ok:r.width>=100&&r.height>=100&&!!node&&a.contains(node),rect:{left:r.left,top:r.top,width:r.width,height:r.height},
                top:node?{tag:node.tagName,id:node.id,cls:String(node.className).slice(0,100)}:null};
            });
            assert.ok(hit.ok,'R2765 live QR hit target failed: '+plan+' '+JSON.stringify(hit));
          }
          console.log('R2765_LIVE_QR_ACCESS_PASS '+JSON.stringify({origin,mobile,plans:3}));
          assert.equal(errors.length,0,errors.join(' | '));
          console.log('R2630_LIVE_NATIVE_PAYMENT_PASS '+JSON.stringify({origin,mobile,...result}));
        }finally{await context.close();}
      }
    }
  }finally{await browser.close();}
})().catch(error=>{console.error('R2630_LIVE_NATIVE_PAYMENT_FAIL',error.stack||error);process.exitCode=1;});
