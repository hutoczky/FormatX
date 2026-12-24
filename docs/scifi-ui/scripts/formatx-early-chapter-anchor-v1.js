(() => {
  const section = document.getElementById('pricing');
  const root = document.documentElement;
  if (!section) return;
  let frame=0, token=0, experienceTimer=0;
  const clear=()=>{delete root.dataset.fxLiveOsGuideRouteR2866;token++;cancelAnimationFrame(frame);frame=0;if(experienceTimer){clearTimeout(experienceTimer);experienceTimer=0;}};
  for (const type of ['wheel','touchstart','pointerdown','pagehide']) {
    addEventListener(type,event=>{if(type==='pagehide'||event.isTrusted)clear();},{passive:true,capture:true});
  }
  addEventListener('keydown',event=>{
    if(event.isTrusted&&(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' ','Escape','Tab','Enter'].includes(event.key)||((event.ctrlKey||event.metaKey)&&String(event.key).toLowerCase()==='k')))clear();
  },{capture:true});
  function followUntilComposed() {
    clear();
    const id=token, until=performance.now()+8000;
    root.dataset.fxEarlyPricing='pending';
    let stableSince=null, lastPosition=null, nextCheck=0;
    const frameCheck=now=>{
      if(id!==token)return;
      if(now>until){root.dataset.fxEarlyPricing='expired';return;}
      if(now<nextCheck){frame=requestAnimationFrame(frameCheck);return;}
      nextCheck=now+95;
      if(location.hash!=='#pricing'){frame=requestAnimationFrame(frameCheck);return;}
      if(root.dataset.fxEarlyPricing==='pending')root.dataset.fxEarlyPricing='tracking';
      if(root.dataset.fxArchiveCinema==='active'){
        const r=section.getBoundingClientRect(), cut=innerHeight*.52;
        if(r.height>0&&(r.top>cut||r.bottom<cut)){
          if(root.dataset.fxEarlyPricing!=='aligned')root.dataset.fxEarlyPricing='aligned';
          scrollTo({top:scrollY+r.top+Math.min(r.height/2,innerHeight*.45)-cut,behavior:'instant'});
          stableSince=null;
        }else{
          const position=Math.round(scrollY/4)+'/'+Math.round(r.top/4)+'/'+Math.round(r.height/4);
          const panel=section.querySelector('[data-fx-cinema-panel-active="true"]');
          const settled=root.dataset.fxArchiveCinemaChapter==='licensing'&&panel?.querySelectorAll('[data-plan-qr].is-qr-ready').length===3;
          if(!settled||lastPosition!==position)stableSince=null;
          if(settled&&stableSince===null)stableSince=now;
          lastPosition=position;
          if(stableSince!==null&&now-stableSince>=1500){root.dataset.fxEarlyPricing='settled';return;}
        }
      }
      frame=requestAnimationFrame(frameCheck);
    };
    frame=requestAnimationFrame(frameCheck);
  }
  // R2851: a genuine desktop home guide link must retain its selected
  // ecosystem chapter when the native archive replaces the home geometry.
  // Never run this for reduced motion, synthetic input, a different URL,
  // or after an intervening genuine user scroll/keyboard/pointer action.
  function followTallExperienceUntilComposed(liveOsGuide=false) {
    const target=document.getElementById('experience');
    if(!target||!matchMedia('(min-width:1440px) and (min-height:820px) and (prefers-reduced-motion:no-preference)').matches)return;
    clear();
    const id=token,until=performance.now()+8000;
    let seenHash=false,stableSince=null,lastPosition=null;
    root.dataset.fxEarlyExperience='pending';
    if(liveOsGuide)root.dataset.fxLiveOsGuideRouteR2866='ecosystem';
    // R2854: use a bounded timer independent of slow UHD render cadence.
    // Original 8s correction limit, actual geometry and 500ms stability remain.
    const frameCheck=()=>{
      experienceTimer=0;
      const now=performance.now();
      if(id!==token)return;
      if(now>until){
        // No corrective scroll after the original hard deadline. A busy
        // compositor/task queue can miss the 500ms sample even though the
        // genuine selected reading line is already correct. Record that
        // observed state distinctly, without claiming sampled stability.
        const r=target.getBoundingClientRect(),cut=innerHeight*.52;
        const correct=location.hash==='#experience'&&root.dataset.fxArchiveCinema==='active'&&
          root.dataset.fxArchiveCinemaChapter==='ecosystem'&&root.dataset.fxRecoveryNative==='ready'&&
          r.height>0&&r.top<=cut&&r.bottom>=cut;
        const finalPosition=Math.round(scrollY/4)+'/'+Math.round(r.top/4)+'/'+Math.round(r.height/4);
        const sampled=correct&&stableSince!==null&&now-stableSince>=500&&lastPosition===finalPosition;
        root.dataset.fxEarlyExperience=correct?(sampled?'settled':'verified-at-deadline'):'expired';
        return;
      }
      if(location.hash!=='#experience'){
        if(seenHash)return;
        experienceTimer=setTimeout(frameCheck,95);return;
      }
      seenHash=true;
      // The physical source anchor is available before archive admission.
      // Do not wait behind a slow WebGL first composed folio to align it.
      {
        const r=target.getBoundingClientRect(),cut=innerHeight*.52;
        if(r.height>0&&(r.top>cut||r.bottom<cut)){
          root.dataset.fxEarlyExperience='aligned';
          scrollTo({top:Math.max(0,scrollY+r.top+Math.min(r.height/2,innerHeight*.45)-cut),behavior:'instant'});
          stableSince=null;
        }else{
          const position=Math.round(scrollY/4)+'/'+Math.round(r.top/4)+'/'+Math.round(r.height/4);
          const settled=root.dataset.fxArchiveCinema==='active'&&root.dataset.fxArchiveCinemaChapter==='ecosystem'&&root.dataset.fxRecoveryNative==='ready';
          if(!settled||lastPosition!==position)stableSince=null;
          if(settled&&stableSince===null)stableSince=now;
          lastPosition=position;
          // The initial correct chapter may still be displaced by late native
          // document composition (observed at UHD). Retain only this genuine
          // destination through the unchanged hard bound; stop on real input.
          if(stableSince!==null&&now-stableSince>=500)root.dataset.fxEarlyExperience='tracking-stable';
        }
      }
      experienceTimer=setTimeout(frameCheck,95);
    };
    experienceTimer=setTimeout(frameCheck,95);
  }
  addEventListener('hashchange',()=>{if(location.hash!=='#experience')delete root.dataset.fxLiveOsGuideRouteR2866;},{passive:true});
  document.addEventListener('click',event=>{
    const a=event.target?.closest?.('a[href]');
    if(!event.isTrusted||event.defaultPrevented||event.button!==0||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||!a)return;
    const url=new URL(a.href);
    // The source page has a /scifi-ui/ base URL. A fragment-only link from
    // /scifi-ui/index.html (or canonical /) must not reload the native world.
    // Keep the genuine user click, current homepage path and browser history.
    // The shallow desktop Live OS button is the actual console launcher.
    // Only the explicit heading owns the shallow ecosystem guide; preserve
    // the original UHD Live OS guide route and do not steal console focus.
    const tallLiveOsGuide=a.matches('#hero a.fx-reference-liveos')&&matchMedia('(min-width:1600px) and (min-height:1100px) and (prefers-reduced-motion:no-preference)').matches;
    if((a.getAttribute('href')==='#experience'||a.getAttribute('href')==='/#experience')&&(a.matches('#hero a.fx-reference-heading')||tallLiveOsGuide)&&
       url.origin===location.origin&&['/','/scifi-ui/','/scifi-ui/index.html'].includes(location.pathname)&&
       matchMedia('(min-width:1440px) and (min-height:820px) and (prefers-reduced-motion:no-preference)').matches){
      event.preventDefault();
      followTallExperienceUntilComposed(a.matches('#hero a.fx-reference-liveos'));
      if(location.hash!=='#experience')location.hash='#experience';
      else document.getElementById('experience')?.scrollIntoView({block:'start',behavior:'instant'});
      return;
    }
    if(url.origin!==location.origin||url.pathname!==location.pathname||url.search!==location.search)return;
    if(url.hash==='#pricing') followUntilComposed();
  },{capture:true});
})();
