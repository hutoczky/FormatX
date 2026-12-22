(() => {
  const section = document.getElementById('pricing');
  const root = document.documentElement;
  // Record genuine input while the heavier chapter and WebGL modules load.
  // Never infer intent from scrollY changes during initial layout.
  const hash=location.hash;
  const deep=new URLSearchParams(location.search).get('archive')==='1' ||
    Boolean(hash&&hash!=='#hero'&&hash!=='#top') ||
    (scrollY>32&&performance.getEntriesByType('navigation')[0]?.type==='back_forward');
  if(!root.dataset.fxArchiveEngagementR2220)
    root.dataset.fxArchiveEngagementR2220=deep?'deep-link':'awaiting-visitor';
  const listen=new AbortController();
  const remember=event=>{
    if(!event.isTrusted||event.ctrlKey||event.metaKey||event.altKey)return;
    if(event.type==='wheel'&&!event.deltaY)return;
    if(event.type==='keydown'){
      if(event.repeat||event.defaultPrevented||!['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' ','Spacebar'].includes(event.key))return;
      if(event.target?.closest?.('input,textarea,select,button,a,[contenteditable="true"],[role="textbox"]'))return;
    }
    root.dataset.fxInitialChapterIntent=event.type;
    listen.abort();
  };
  for(const name of ['wheel','touchmove','keydown'])
    addEventListener(name,remember,{capture:true,passive:true,signal:listen.signal});
  addEventListener('pagehide',()=>listen.abort(),{once:true});
  if (!section) return;
  let frame=0, token=0;
  const clear=()=>{token++;cancelAnimationFrame(frame);frame=0;};
  for (const type of ['wheel','touchstart','pointerdown','pagehide']) {
    addEventListener(type,clear,{passive:true,capture:true});
  }
  addEventListener('keydown',event=>{
    if (['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' ','Escape','Tab'].includes(event.key)) clear();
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
  document.addEventListener('click',event=>{
    const a=event.target?.closest?.('a[href]');
    if(!event.isTrusted||event.defaultPrevented||event.button!==0||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||!a)return;
    const url=new URL(a.href);
    if(url.origin===location.origin&&url.pathname===location.pathname&&url.search===location.search&&url.hash==='#pricing') followUntilComposed();
  },{capture:true});
})();
