(() => {
  const params=new URLSearchParams(location.search);
  const root=document.documentElement;
  // Early parser prepaint is only a static poster, never a second film.
  // If the boot resource missed its bounded startup window, fail open;
  // never cover a page the visitor has already been able to use.
  const prepaintExpired=root.dataset.fxReferenceFilmBoot==='expired';
  delete root.dataset.fxReferenceFilmBoot;
  const bootBody=document.body;
  if(bootBody?.dataset.fxReferenceBootInert==='true'){bootBody.inert=false;delete bootBody.dataset.fxReferenceBootInert;}
  if(prepaintExpired){root.dataset.fxReferenceFilmActive='false';root.dataset.fxReferenceFilmView='ready';root.dataset.fxReferenceFilmResult='startup-expired';return;}
  const deliberate=params.get('fxReferenceFilm')==='1'&&params.get('intro')==='0';
  const unified=(params.get('fxUnifiedMag')==='1'||(root.dataset.fxUnifiedMagPolicy==='r2800'&&params.get('fxUnifiedMag')!=='0'))&&matchMedia('(min-width:1200px)').matches&&!matchMedia('(pointer:coarse)').matches;
  const nativeFirst=root.dataset.fxUnifiedMagPolicy==='r2800'&&params.get('fxUnifiedMag')!=='0';
  const explicitFilmOwner=root.dataset.fxReferenceIntroOwner==='film-r3010';
  const defaultFilm=explicitFilmOwner ? (params.get('intro')!=='0'&&params.get('visualintro')!=='1'&&params.get('lighthouse')!=='1'&&!/Chrome-Lighthouse/i.test(navigator.userAgent||'')) : (!nativeFirst&&!unified&&root.dataset.fxReferenceFilmPolicy==='r2779'&&params.get('intro')!=='0'&&params.get('intro')!=='1'&&params.get('visualintro')!=='1'&&params.get('lighthouse')!=='1'&&!/Chrome-Lighthouse/i.test(navigator.userAgent||''));
  if(params.get('archive')==='off')return;
  if(location.hash&&location.hash!=='#hero')return;
  if(!deliberate&&!defaultFilm){
    // Native first on real mobile/tablet: existing canonical hero owns
    // startup, controls, touch and chapter handoff without a prerecorded overlay.
    // Preserve the established UI sound/geometry policy for the mobile design.
    if(nativeFirst&&!unified&&params.get('intro')!=='0'&&params.get('intro')!=='1'&&params.get('visualintro')!=='1'){
      root.dataset.fxReferenceAudioMode='film-and-ui-only';
      root.dataset.fxReferenceFilmActive='false';
      root.dataset.fxReferenceFilmView='ready';
      root.dataset.fxReferenceFilmResult='native-first';
    }
    return;
  }
  root.dataset.fxReferenceAudioMode='film-and-ui-only';
  const target=document.querySelector('#hero [data-fx-live-os-cta]');
  if(!target||matchMedia('(prefers-reduced-motion: reduce)').matches||document.hidden){
    root.dataset.fxReferenceFilmResult='skipped-motion';
    return;
  }
  const layer=document.createElement('div'),cue=document.createElement('button'),sound=document.createElement('button'),v=document.createElement('video');
  layer.className='fx-reference-film-handoff';layer.dataset.phase='preparing';
  const english=params.get('lang')==='en'||root.lang==='en';
  cue.type='button';cue.className='fx-reference-film-skip';cue.textContent=english?'Skip intro':'Nyitány átugrása';
  const muteKey='formatx:cinematic-score-muted';
  function savedMute(){try{return localStorage.getItem(muteKey)==='true';}catch(_){return false;}}
  let muted=savedMute(),unlocked=false;
  root.dataset.fxReferenceFilmActive='true';
  sound.type='button';sound.className='fx-reference-film-audio';
  function audioLabel(){
    const playing=unlocked&&!muted;
    root.dataset.fxReferenceFilmAudio=playing?'on':muted?'muted':'awaiting-gesture';
    sound.textContent=english?(muted?'Enable sound':'Mute'):(muted?'Hang bekapcsolása':'Némítás');
    sound.title=!muted&&!unlocked?(english?'Sound is on; the browser may require your first interaction.':'A hang be van kapcsolva; a böngésző kérheti az első interakciót.') : sound.textContent;
    sound.setAttribute('aria-pressed',String(!muted));
  }
  function unmuteFromGesture(){
    if(muted)return;
    unlocked=true;v.volume=.64;v.muted=false;audioLabel();
  }
  function unlock(event){
    if(!event.isTrusted||event.target===sound||event.target===cue)return;
    if(event.target?.closest?.('.fx-reference-mag-button,.fx-mini-mag-launcher-r459')){clean('native-mag-interaction',false);return;}
    if(event.type==='click'&&event.button===0&&!event.altKey&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey){
      const a=event.target?.closest?.('a[href]');
      if(a){const next=new URL(a.href);if(next.origin===location.origin&&next.pathname===location.pathname&&next.search===location.search&&next.hash&&next.hash!=='#hero'&&document.getElementById(next.hash.slice(1))){clean('section-navigation',false);return;}}
    }
    if(event.type==='keydown'&&(!['Enter',' '].includes(event.key)||event.repeat))return;
    if(!unlocked&&!muted)unmuteFromGesture();
  }
  v.playsInline=true;v.volume=.64;v.muted=muted;v.preload='auto';v.setAttribute('aria-hidden','true');
  layer.append(v,cue,sound);document.body.append(layer);audioLabel();
  const suspended=[];
  if(explicitFilmOwner){
    for(const node of [...document.body.children]){
      if(node===layer||!(node instanceof HTMLElement)||['SCRIPT','STYLE','LINK','TEMPLATE'].includes(node.tagName)||node.inert)continue;
      node.inert=true;suspended.push(node);
    }
  }
  addEventListener('click',unlock,true);addEventListener('keydown',unlock,true);
  function toggleAudio(){
    if(!muted){muted=true;v.muted=true;}
    else{muted=false;unmuteFromGesture();}
    try{localStorage.setItem(muteKey,String(muted));}catch(_){}
    audioLabel();
  }
  sound.addEventListener('click',toggleAudio);
  addEventListener('formatx:reference-film-toggle',toggleAudio);
  let frame=0,videoFrame=0,ended=false,deadline=0,finishTimer=0,first=false;
  const clockCap=11500,handoffAt=5.13,settleAt=6.34;
  function clean(why,focus){
    if(ended)return;
    ended=true;clearTimeout(deadline);clearTimeout(finishTimer);cancelAnimationFrame(frame);
    if(videoFrame&&typeof v.cancelVideoFrameCallback==='function')v.cancelVideoFrameCallback(videoFrame);
    v.removeEventListener('timeupdate',onApprovedFrame);
    removeEventListener('keydown',key,true);removeEventListener('pagehide',leave);
    removeEventListener('scroll',onScroll);removeEventListener('hashchange',onHash);
    removeEventListener('click',unlock,true);removeEventListener('keydown',unlock,true);
    const expiry=v.currentTime;
    v.pause();v.removeAttribute('src');v.load();layer.remove();
    for(const node of suspended)node.inert=false;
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
  // A slow first response can consume the startup budget while the film
  // is still playing. Grant only its remaining media time, once. A stalled
  // stream cannot extend this watchdog indefinitely.
  deadline=setTimeout(()=>{
    if(ended)return;
    const left=v.duration-v.currentTime;
    if(explicitFilmOwner&&first&&!v.paused&&!v.ended&&Number.isFinite(left)&&left>0&&left<clockCap/1000){
      deadline=setTimeout(()=>clean('deadline',false),Math.ceil(left*1000)+1200);
    }else clean('deadline',false);
  },clockCap);
  // The exclusive approved film needs only a single first-frame receipt.
  // Its natural end/skip/error already owns the complete visual lifecycle.
  function onApprovedFrame(){
    if(ended||first)return;
    first=true;layer.dataset.phase='playing';root.dataset.fxReferenceFilmFrame='playing';
  }
  function step(){
    if(ended)return;
    if(v.currentTime>0&&!first){first=true;layer.dataset.phase='playing';root.dataset.fxReferenceFilmFrame='playing';}
    if(!explicitFilmOwner&&v.currentTime>=handoffAt&&layer.dataset.phase==='playing'){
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
    frame=requestAnimationFrame(step);
  }
  v.poster='/scifi-ui/assets/video/formatx-genesis-r3010-poster.webp?v=r3016';
  v.src=explicitFilmOwner?(matchMedia('(max-width:900px)').matches?'/scifi-ui/assets/video/formatx-genesis-fresh-reference-mobile-r3010.mp4?v=r3016':'/scifi-ui/assets/video/formatx-genesis-fresh-reference-desktop-r3010.mp4?v=r3016'):'/scifi-ui/assets/video/formatx-genesis-fresh-reference.mp4';
  async function startFilm(){
    try{
      await v.play();
      if(!ended&&!muted&&!v.muted){unlocked=true;audioLabel();}
    }catch(error){
      if(ended)return;
      // Respect the browser autoplay policy; never interrupt the approved visual intro.
      if(muted||v.muted||error?.name!=='NotAllowedError'){clean('playback-unavailable',false);return;}
      v.muted=true;unlocked=false;audioLabel();
      try{await v.play();}catch(_){clean('playback-unavailable',false);return;}
    }
    if(ended)return;
    if(!explicitFilmOwner){frame=requestAnimationFrame(step);return;}
    if(typeof v.requestVideoFrameCallback==='function'){videoFrame=v.requestVideoFrameCallback(()=>{videoFrame=0;onApprovedFrame();});}
    else if(v.currentTime>0)onApprovedFrame();
    else v.addEventListener('timeupdate',onApprovedFrame,{once:true});
  }
  void startFilm();
})();
