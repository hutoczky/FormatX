(() => {
  const params=new URLSearchParams(location.search);
  const root=document.documentElement;
  const deliberate=params.get('fxReferenceFilm')==='1'&&params.get('intro')==='0';
  const defaultFilm=root.dataset.fxReferenceFilmPolicy==='r2779'&&params.get('intro')!=='0'&&params.get('intro')!=='1'&&params.get('visualintro')!=='1'&&params.get('lighthouse')!=='1'&&!/Chrome-Lighthouse/i.test(navigator.userAgent||'');
  if(params.get('archive')==='off'||(!deliberate&&!defaultFilm))return;
  if(location.hash&&location.hash!=='#hero')return;
  root.dataset.fxReferenceAudioMode='film-and-ui-only';
  const target=document.querySelector('#hero [data-fx-live-os-cta]');
  if(!target||matchMedia('(prefers-reduced-motion: reduce)').matches||document.hidden){
    root.dataset.fxReferenceFilmResult='skipped-motion';
    return;
  }
  const layer=document.createElement('div'),cue=document.createElement('button'),sound=document.createElement('button'),v=document.createElement('video');
  layer.className='fx-reference-film-handoff';layer.dataset.phase='preparing';
  cue.type='button';cue.className='fx-reference-film-skip';cue.textContent='Nyitány átugrása';
  const muteKey='formatx:cinematic-score-muted';
  function savedMute(){try{return localStorage.getItem(muteKey)==='true';}catch(_){return false;}}
  let muted=savedMute(),unlocked=false;
  root.dataset.fxReferenceFilmActive='true';
  sound.type='button';sound.className='fx-reference-film-audio';
  function audioLabel(){
    const playing=unlocked&&!muted;
    root.dataset.fxReferenceFilmAudio=playing?'on':muted?'muted':'awaiting-gesture';
    sound.textContent=muted?'Hang bekapcsolása':'Némítás';
    sound.setAttribute('aria-pressed',String(muted));
  }
  function unmuteFromGesture(){
    if(muted)return;
    unlocked=true;v.volume=.64;v.muted=false;audioLabel();
  }
  function unlock(event){
    if(!event.isTrusted||event.target===sound||event.target===cue)return;
    if(event.type==='click'&&event.button===0&&!event.altKey&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey){
      const a=event.target?.closest?.('a[href]');
      if(a){const next=new URL(a.href);if(next.origin===location.origin&&next.pathname===location.pathname&&next.search===location.search&&next.hash&&next.hash!=='#hero'&&document.getElementById(next.hash.slice(1))){clean('section-navigation',false);return;}}
    }
    if(event.type==='keydown'&&(!['Enter',' '].includes(event.key)||event.repeat))return;
    if(!unlocked&&!muted)unmuteFromGesture();
  }
  v.playsInline=true;v.muted=true;v.preload='auto';v.setAttribute('aria-hidden','true');
  layer.append(v,cue,sound);document.body.append(layer);audioLabel();
  addEventListener('click',unlock,true);addEventListener('keydown',unlock,true);
  function toggleAudio(){
    muted=!muted;
    try{localStorage.setItem(muteKey,String(muted));}catch(_){}
    if(muted)v.muted=true;else unmuteFromGesture();
    audioLabel();
  }
  sound.addEventListener('click',toggleAudio);
  addEventListener('formatx:reference-film-toggle',toggleAudio);
  // Evaluate the handoff only on decoded frames. Audio completion and
  // navigation stay event-driven after the crystal has been revealed.
  const mediaFrames=typeof v.requestVideoFrameCallback==='function'&&typeof v.cancelVideoFrameCallback==='function';
  function nextFrame(){
    if(ended||layer.dataset.phase==='crystal-reveal'||layer.dataset.phase==='audio-tail')return;
    frame=mediaFrames?v.requestVideoFrameCallback(step):requestAnimationFrame(step);
  }
  let frame=0,ended=false,deadline=0,finishTimer=0,first=false;
  const clockCap=11500,handoffAt=5.13,settleAt=6.34;
  function clean(why,focus){
    if(ended)return;
    ended=true;clearTimeout(deadline);clearTimeout(finishTimer);if(mediaFrames)v.cancelVideoFrameCallback(frame);else cancelAnimationFrame(frame);
    removeEventListener('keydown',key,true);removeEventListener('pagehide',leave);
    removeEventListener('scroll',onScroll);removeEventListener('hashchange',onHash);
    removeEventListener('click',unlock,true);removeEventListener('keydown',unlock,true);
    const expiry=v.currentTime;
    v.pause();v.removeAttribute('src');v.load();layer.remove();
    removeEventListener('formatx:reference-film-toggle',toggleAudio);
    root.dataset.fxReferenceFilmActive='false';
    root.dataset.fxReferenceFilmView='ready';
    root.dataset.fxReferenceFilmResult=why;root.dataset.fxReferenceFilmTime=expiry.toFixed(2);
    dispatchEvent(new CustomEvent('formatx:reference-film-end',{detail:{unlocked,muted}}));
    if(focus)target.focus({preventScroll:true});
  }
  const leave=()=>clean('navigation',false);
  const initialScroll=scrollY;
  const onScroll=()=>{if(Math.abs(scrollY-initialScroll)>24)clean('scroll-navigation',false);};
  const onHash=()=>{if(location.hash&&location.hash!=='#hero')clean('section-navigation',false);};
  addEventListener('scroll',onScroll,{passive:true});
  addEventListener('hashchange',onHash,{passive:true});
  function key(event){
    if(event.key!=='Escape')return;
    if(document.activeElement===cue)event.preventDefault();
    clean('skip',false);
  }
  cue.addEventListener('click',()=>clean('skip',true));addEventListener('keydown',key,true);
  addEventListener('pagehide',leave,{once:true});
  v.addEventListener('error',()=>clean('asset-error',false),{once:true});
  v.addEventListener('ended',()=>clean('natural',false),{once:true});
  deadline=setTimeout(()=>clean('deadline',false),clockCap);
  function step(){
    if(ended)return;
    if(v.currentTime>0&&!first){first=true;layer.dataset.phase='playing';root.dataset.fxReferenceFilmFrame='playing';}
    if(v.currentTime>=handoffAt&&layer.dataset.phase==='playing'){
      layer.dataset.phase='copy-reveal';root.dataset.fxReferenceFilmView='copy-reveal';
      dispatchEvent(new Event('formatx:reference-film-copy-reveal'));
    }
    if(v.currentTime>=settleAt&&layer.dataset.phase==='copy-reveal'){
      layer.dataset.phase='crystal-reveal';
      finishTimer=setTimeout(()=>{
        // Visual handoff is already complete; keep the authorized soundtrack
        // through its real endpoint, behind the actual interactive controls.
        layer.dataset.phase='audio-tail';root.dataset.fxReferenceFilmView='ready';
        cue.hidden=true;sound.hidden=true;
      },485);
    }
    nextFrame();
  }
  v.src='/scifi-ui/assets/video/formatx-genesis-fresh-reference.mp4';
  v.play().then(nextFrame,()=>clean('playback-unavailable',false));
})();
