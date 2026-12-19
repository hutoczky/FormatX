(() => {
  const params=new URLSearchParams(location.search);
  if(document.documentElement.dataset.fxReferenceFilmPolicy!=='r2779'&&(params.get('fxReferenceFilm')!=='1'||params.get('intro')!=='0'))return;
  const root=document.documentElement;
  const hero=document.getElementById('hero');
  const desktopHeader=matchMedia('(min-width:901px)');
  const topbar=document.querySelector('header.topbar');
  if(!hero||!topbar)return;
  const sound=document.createElement('button'),ask=document.createElement('button');
  sound.id='fx-reference-header-sound';ask.id='fx-reference-ask-label';
  sound.type=ask.type='button';
  hero.append(ask);document.body.append(sound);
  const exactWide=matchMedia('(min-width:1600px) and (min-aspect-ratio:17/10) and (max-aspect-ratio:19/10)');
  function alignWideReference(){
    if(!exactWide.matches)return;
    const half=Math.max(0,innerWidth-root.clientWidth)*.5+'px';
    if(root.style.getPropertyValue('--fx-reference-scrollbar-half')!==half)root.style.setProperty('--fx-reference-scrollbar-half',half);
  }
  alignWideReference();
  addEventListener('resize',alignWideReference,{passive:true});
  addEventListener('pagehide',()=>removeEventListener('resize',alignWideReference),{once:true});
  const mobilePlateQuery=matchMedia('(max-width:900px)');
  const mobilePlate=hero.querySelector('.fx-reference-mobile-scene img');
  function prepareMobilePlate(){
    if(!mobilePlate||!mobilePlateQuery.matches)return;
    function ready(){
      if(mobilePlate.naturalWidth<=0)return;
      root.dataset.fxReferenceMobilePlate='ready';
      window.FormatXCoreMobileV69?.requestRender?.(1);
    }
    if(mobilePlate.complete)ready();
    else mobilePlate.addEventListener('load',ready,{once:true});
  }
  prepareMobilePlate();
  mobilePlateQuery.addEventListener('change',prepareMobilePlate);
  addEventListener('pagehide',()=>mobilePlateQuery.removeEventListener('change',prepareMobilePlate),{once:true});
  function language(){return root.lang==='en'?'en':'hu';}
  function sync(){
    const inArchive=root.dataset.fxArchiveCinema==='active';
    const owner=inArchive||desktopHeader.matches?document.body:hero;
    if(ask.parentElement!==owner)owner.append(ask);
    const en=language()==='en';
    const mode=root.dataset.fxAudioState;
    const activeFilm=root.dataset.fxReferenceFilmActive==='true';
    const pref=activeFilm?root.dataset.fxReferenceFilmAudio:root.dataset.fxAudioPreference;
    const on=activeFilm?pref!=='muted':mode==='on'||mode==='pending'||pref==='on-awaiting-gesture';
    ask.textContent=en?'ASK':'KÉRDEZZ';
    ask.setAttribute('aria-label',en?'Ask FormatX':'Kérdezz a FormatX-től');
    const soundText=on?(en?'Mute sound':'Hang némítása'):(en?'Enable sound':'Hang bekapcsolása');
    sound.setAttribute('aria-label',soundText);sound.title=soundText;
    sound.setAttribute('aria-pressed',String(!on));sound.dataset.fxAudioState=activeFilm?(pref||'awaiting-gesture'):(mode||'off');sound.textContent=on?'♪':'♪̸';
    const old=document.querySelector('.fx-reference-controls-r204.fx-reference-controls-r264');
    if(old&&!old.inert)old.inert=true;
  }
  sound.addEventListener('click',()=>{
    if(root.dataset.fxReferenceFilmActive==='true')dispatchEvent(new Event('formatx:reference-film-toggle'));
    else document.querySelector('.fx-three-sound')?.click();
    sync();
  });
  let helperRequest=null;
  function loadDialogue(){
    for(const style of document.querySelectorAll('link:is([data-fx-dialogue-open-critical-r1727],[data-fx-dialogue-surface-r475])')) {
      if(!style.hasAttribute('href')&&style.dataset.fxR487Href){
        style.media='all';style.href=style.dataset.fxR487Href;
      }
    }
    if(window.FormatXOrganismVoice)return Promise.resolve(window.FormatXOrganismVoice);
    if(helperRequest)return helperRequest;
    helperRequest=new Promise(resolve=>{
      let timeout;
      const done=()=>{clearTimeout(timeout);removeEventListener('formatx:organismvoiceready',done);resolve(window.FormatXOrganismVoice||null);};
      addEventListener('formatx:organismvoiceready',done,{once:true});
      timeout=setTimeout(done,5500);
      if(!document.querySelector('script[src*="/organism-voice.js"]')){
        const script=document.createElement('script');
        script.src='/scifi-ui/scripts/organism-voice.js?v=20260925-r1728-single-dialogue-owner';
        script.addEventListener('error',done,{once:true});
        document.head.append(script);
      }
    }).finally(()=>{helperRequest=null;});
    return helperRequest;
  }
  async function openDialogue(){
    const api=await loadDialogue();
    if(typeof api?.open==='function'){
      if(root.dataset.fxOrganismDialogueEnabled==='false')api.setEnabled?.(true);
      api.open();
    }
  }
  ask.addEventListener('click',()=>{
    if(root.dataset.fxImmersive!=='active'){
      root.dataset.fxImmersive='active';
      root.dataset.fxImmersiveSource='reference-ask';
      dispatchEvent(new CustomEvent('formatx:immersiveactivate',{detail:{source:'reference-ask'}}));
    }
    if(typeof window.FormatXOrganismVoice?.open==='function'||root.dataset.fxCanonicalAskActivationR477!=='loading-deferred-organism')void openDialogue();
    window.FormatXCoreMobileV69?.pulse?.();
  });
  const heart=hero.querySelector('.fx-mag-heart-hit-r252');
  heart?.addEventListener('click',()=>{void openDialogue();});
  const archiveProjectionMedia=matchMedia('(min-width:1200px) and (prefers-reduced-motion:no-preference)');
  let archiveProjectionRequested=false;
  function requestArchiveProjection(){
    if(archiveProjectionRequested||root.dataset.fxArchiveCinema!=='active'||!archiveProjectionMedia.matches)return;
    archiveProjectionRequested=true;
    const script=document.createElement('script');
    script.type='module';
    script.src='/scifi-ui/scripts/mag-projection-preview.js';
    document.head.append(script);
  }
  archiveProjectionMedia.addEventListener('change',requestArchiveProjection);
  addEventListener('pagehide',()=>archiveProjectionMedia.removeEventListener('change',requestArchiveProjection),{once:true});
  const obs=new MutationObserver(records=>{
    sync();
    if(records.some(record=>record.attributeName==='data-fx-archive-cinema'))requestArchiveProjection();
  });
  requestArchiveProjection();
  obs.observe(root,{attributes:true,attributeFilter:['lang','data-fx-audio-state','data-fx-audio-preference','data-fx-reference-film-active','data-fx-reference-film-audio','data-fx-control-owner-r268','data-fx-archive-cinema']});
  addEventListener('formatx:controlownerready',sync);
  desktopHeader.addEventListener('change',sync);
  addEventListener('pagehide',()=>{obs.disconnect();desktopHeader.removeEventListener('change',sync);removeEventListener('formatx:controlownerready',sync);},{once:true});

  const ns='http://www.w3.org/2000/svg',shortMotion=matchMedia('(prefers-reduced-motion: reduce)');
  let projector=null,projectorTimer=0,projectorTrack=0;
  const projected=new Set();
  function cleanupProjector(){
    clearTimeout(projectorTimer);cancelAnimationFrame(projectorTrack);projectorTrack=0;
    projector?.remove();projector=null;
    for(const node of projected){delete node.dataset.fxProjectArrival;node.style.removeProperty('--fx-project-arrival');}
    projected.clear();
  }
  function projectControls(){
    if(shortMotion.matches||document.hidden||root.dataset.fxArchiveCinema==='active')return;
    cleanupProjector();
    const heart=hero.querySelector('.fx-mag-heart-hit-r252');
    const h=heart?.getBoundingClientRect();
    const sx=h?.width?h.x+h.width/2:innerWidth*.643;
    const sy=h?.height?h.y+h.height/2:innerHeight*.50;
    if(sx<0||sx>innerWidth||sy<0||sy>innerHeight)return;
    const genesis=hero.querySelector('.hero-actions .fx-genesis-entrance');
    const targets=[
      ['hero-title',hero.querySelector('#hero-title')],
      ['hero-kicker',hero.querySelector('.hero-copy .kicker')],
      ['genesis',genesis],
      ...[...hero.querySelectorAll('.hero-actions .button')].filter(node=>node!==genesis).map((node,i)=>['hero-action-'+i,node]),
      ['ask',ask]
    ];
    const svg=document.createElementNS(ns,'svg');
    svg.classList.add('fx-reference-projector');svg.setAttribute('aria-hidden','true');
    svg.setAttribute('focusable','false');svg.setAttribute('viewBox','0 0 '+innerWidth+' '+innerHeight);
    const terminals=[];
    let count=0;
    for(const [key,node] of targets){
      if(!node)continue;
      const visual=node.id==='hero-title'?node.querySelector('.hero-title-main'):node;
      const range=document.createRange();range.selectNodeContents(visual||node);
      const readTarget=()=>{const ink=range.getBoundingClientRect();return (key==='hero-title'||key==='hero-kicker')&&ink.width>0?ink:node.getBoundingClientRect();};
      const r=readTarget();
      if(r.width<1||r.height<1||r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth)continue;
      const edgePad=Math.min(3,r.width*.2),fromRight=sx>r.x+r.width*.5;
      const ex=fromRight?r.right-edgePad:r.left+edgePad,ey=r.top+r.height*.5;
      const dx=ex-sx,dy=ey-sy,span=Math.hypot(dx,dy);
      const bend=Math.min(68,span*.16)*(count%2?1:-1);
      const x=(t,k)=>sx+dx*t-(dy/(span||1))*bend*k;
      const y=(t,k)=>sy+dy*t+(dx/(span||1))*bend*k;
      const v=(t,k)=>x(t,k).toFixed(1)+' '+y(t,k).toFixed(1);
      const curve=document.createElementNS(ns,'path');
      curve.setAttribute('d','M '+v(0,0)+' C '+v(.10,.19)+' '+v(.23,.94)+' '+v(.38,.60)+
        ' S '+v(.60,-.68)+' '+v(.72,-.38)+' S '+v(.91,.18)+' '+v(1,0));
      curve.setAttribute('pathLength','1');
      curve.setAttribute('data-fx-project-to',key);
      const offset=count*58;
      curve.style.animationDelay=offset+'ms';
      node.style.setProperty('--fx-project-arrival',(344+offset)+'ms');
      node.dataset.fxProjectArrival='ready';projected.add(node);
      svg.append(curve);
      terminals.push({curve,readTarget,last:v(1,0)});
      if(span>75){
        for(let branch=0;branch<2;branch++){
          const twig=document.createElementNS(ns,'path');
          const start=branch===0?.34:.53,side=branch===0?1:-1;
          twig.setAttribute('d','M '+v(start,branch===0?.64:-.1)+' Q '+v(start+.13,side*1.1)+' '+v(start+.28,side*.76));
          twig.setAttribute('pathLength','1');
          twig.classList.add('fx-reference-light-branch');
          twig.style.animationDelay=(offset+123+branch*65)+'ms';
          svg.append(twig);
        }
      }
      count++;
    }
    if(!count)return;
    document.body.append(svg);projector=svg;
    root.dataset.fxReferenceLightTargets=String(count);
    // Follow settling target boxes during the half-second intro handoff.
    // Batch the reads, then update only endpoints that actually moved.
    let lastSample=0;
    const trackUntil=performance.now()+820;
    function follow(now){
      if(projector!==svg||now>trackUntil)return;
      if(now-lastSample>=45){
        lastSample=now;
        const next=terminals.map(item=>{
          const r=item.readTarget(),pad=Math.min(3,r.width*.2);
          const x=sx>r.left+r.width*.5?r.right-pad:r.left+pad;
          return x.toFixed(1)+' '+(r.top+r.height*.5).toFixed(1);
        });
        terminals.forEach((item,i)=>{
          if(item.last===next[i])return;
          item.last=next[i];
          item.curve.setAttribute('d',item.curve.getAttribute('d').replace(/-?[\d.]+ -?[\d.]+$/,next[i]));
        });
      }
      projectorTrack=requestAnimationFrame(follow);
    }
    projectorTrack=requestAnimationFrame(follow);
    projectorTimer=setTimeout(cleanupProjector,1550);
  }
  addEventListener('formatx:reference-film-copy-reveal',projectControls);
  addEventListener('scroll',cleanupProjector,{passive:true});
  addEventListener('resize',cleanupProjector,{passive:true});
  addEventListener('pagehide',()=>{
    cleanupProjector();
    removeEventListener('scroll',cleanupProjector);
    removeEventListener('resize',cleanupProjector);
    removeEventListener('formatx:reference-film-copy-reveal',projectControls);
  },{once:true});
  root.dataset.fxReferenceInteractiveLabels='ready';
  sync();
})();
