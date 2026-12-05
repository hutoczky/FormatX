'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const ROOT=process.env.FORMATX_TEST_URL||'http://127.0.0.1:4178/scifi-ui/index.html';
(async()=>{
 const browser=await chromium.launch({headless:true,args:[
  '--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist',
  '--enable-unsafe-swiftshader','--disable-dev-shm-usage'
 ]});
 try{
  for(const c of [{label:'mobile-390',w:390,h:844,mobile:true},
                  {label:'mobile-412-lighthouse-geometry',w:412,h:823,mobile:true},
                  {label:'mobile-320-narrow',w:320,h:640,mobile:true},
                  {label:'desktop',w:1440,h:900,mobile:false}]){
   const context=await browser.newContext({
    viewport:{width:c.w,height:c.h},isMobile:c.mobile,hasTouch:c.mobile,
    reducedMotion:'no-preference',locale:'hu-HU'
   });
   try{
    await context.addInitScript(()=>{
      try{sessionStorage.setItem('formatx:mag-birth-live-r533-seen','1')}catch(_){}
      try{localStorage.setItem('formatx:intro-seen-v1','1')}catch(_){}
    });
    const page=await context.newPage();
    const faults=[];
    page.on('pageerror',e=>faults.push(String(e)));
    // Real normal URL: preserve the painted home until trusted visitor intent
    // (R2220), then verify the original native folio through a real wheel input.
    // No forced archive, synthetic DOM event or Lighthouse bypass.
    await page.goto(ROOT+'?r2054-normal-entry='+c.label,{
      waitUntil:'domcontentloaded',timeout:60000
    });
    try {
      await page.waitForFunction(()=>{
        const data=document.documentElement.dataset;
        return data.fxArchiveExperience==='ready'&&data.fxArchiveCinema==='home'&&data.fxArchiveIdleFirstSyncR2235==='complete';
      },null,{timeout:48000});
      const home=await page.evaluate(()=>({
        engagement:document.documentElement.dataset.fxArchiveEngagementR2220,
        active:document.querySelectorAll('[data-fx-cinema-panel-active="true"]').length,
        heroVisible:!!document.querySelector('#hero .hero-copy')?.getClientRects().length
      }));
      assert.equal(home.engagement,'awaiting-visitor');
      assert.equal(home.active,0,'No unsolicited cinematic takeover');
      assert.ok(home.heroVisible,'Original hero must remain visible before intent');
      await page.mouse.move(Math.floor(c.w/2),Math.floor(c.h/2));
      await page.mouse.wheel(0,Math.round(c.h*.65));
      await page.waitForFunction(()=>document.documentElement.dataset.fxArchiveCinema==='active',
        null,{timeout:48000});
    } catch (error) {
      const state=await page.evaluate(()=>({
        archive:Object.fromEntries(Object.entries(document.documentElement.dataset).filter(([key])=>/^fxArchive|^fxCoreFirstFrame|^fxCrystalOrganism|^fxMagBirth/.test(key))),
        scrollY, visibility:document.visibilityState,
        renderer:window.FormatXCoreMobileV69?.renderState||null,
        folios:document.querySelectorAll('.fx-archive-cinema-folio-r2030').length
      })).catch(()=>null);
      console.error('R2564_DEFAULT_ENTRY_DIAGNOSTIC',JSON.stringify({viewport:c.label,state,faults}));
      throw error;
    }
    await page.waitForTimeout(500);
    const sample=await page.evaluate(()=>{
      const root=document.documentElement;
      const panel=document.querySelector('[data-fx-cinema-panel-active="true"]');
      const rect=panel?.getBoundingClientRect();
      const style=panel?getComputedStyle(panel):null;
      const children=panel?[...panel.querySelectorAll('h2,h3,a[href],button')]:[];
      const visible=children.filter(node=>node.getBoundingClientRect().height>0&&
        getComputedStyle(node).display!=='none');
      const hero=document.querySelector('#hero .hero-copy');
      return {
        mode:root.dataset.fxArchiveCinema,scene:root.dataset.fxArchiveCurrent,
        error:root.dataset.fxArchiveError||'',shelves:root.dataset.fxArchiveSceneCount,
        folios:document.querySelectorAll('.fx-archive-cinema-folio-r2030').length,
        activeCount:document.querySelectorAll('[data-fx-cinema-panel-active="true"]').length,
        scrollY,visibleChildren:visible.length,
        panel:rect?{x:rect.x,y:rect.y,w:rect.width,h:rect.height}:null,
        style:style?{display:style.display,visibility:style.visibility,opacity:style.opacity}:null,
        legacyHidden:hero?hero.getClientRects().length===0:false,
        originalCTA:!!document.getElementById('hero-download')
      };
    });
    assert.equal(sample.mode,'active','Normal URL must show MAG cinema '+JSON.stringify(sample));
    assert.equal(sample.activeCount,1,'One original native panel visible at a time');
    assert.ok(sample.folios>=7&&Number(sample.shelves)===8,'Eight real MAG shelves required');
    assert.ok(sample.panel&&sample.panel.w>250&&sample.panel.h>100,
      'Readable folio never arrived: '+JSON.stringify(sample));
    assert.ok(sample.panel.y<c.h-110&&sample.panel.y+sample.panel.h>120,
      'Original folio is outside actual viewport: '+JSON.stringify(sample));
    assert.ok(sample.visibleChildren>=1,'Original functioning HTML is not presented');
    assert.ok(sample.legacyHidden,'Old hero competes with delivered MAG folio');
    assert.ok(sample.originalCTA,'Original CTA was replaced or lost');
    assert.ok(!sample.error,'MAG threw during default entry: '+sample.error);
    assert.equal(faults.length,0,'Browser JS error: '+faults.join(' | '));
    console.log('R2054_NORMAL_ENTRY_PASS',JSON.stringify({viewport:c.label,...sample}));
   }finally{await context.close();}
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e.stack||e);process.exit(1)});
