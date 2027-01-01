/* FormatX R1987 — Cinematic Archive native WebGL scene.
   Same context/canvas and original living MAG, no second WebGL renderer.
   Section content remains native HTML. All phases derive from scroll geometry. */
(() => {
  'use strict';
  const root=document.documentElement;
  const VERSION='cinematic-archive-r2309-holographic-assembly-r2319-tail-r2330-studio-transit-r2331-continuous-type-r2332-reading-lane-r2333-active-folio-r2334-uniform-cache-r2335-planar-efficiency-r2336-optical-conduits-r2337-instanced-energy-r2338-settled-perimeter-r2348-transit-ack-r2350-delivery-r2354-physical-view-r2355-immutable-vaos-r2356-program-uniforms-r2377-deferred-ownership-r2395-liveos-host-r2397-native-interaction-r2398-two-host-transition-r2399-hero-lane-owner-r2400-observer-reuse-r2403-ready-before-layout-r2426-room-studio-r2427-volume-phase-r2428-gate-chamfer-r2466-corridor-contrast-r2476-gate-depth-r2477-satin-bevel-r2478-motion-r2479-sync-r2480-room-reflection-r2481-type-r2493-cyan-practicals-r2494-spatial-energy-r2497-dna-transfer-r2498-dna-chamber-r2500-reference-chamber-r2501-circular-projector-r2502-system-hud-r2504-video-reference-optics-r2505-budget-safe-circuit-material-r2506-reference-wall-circuit-r2507-hologram-exact-cache-r2508-lazy-hologram-cache-r2552-allocation-rollback-r2553-host-plan-r2554-exact-mesh-r2555-room-normal-reuse-r2556-bay-edge-cache-r2557-room-stream-r2562-rebind-plan-r2563-cache-identity-r2565-dna-basis-r2568-intent-owner-r2569-shared-optical-endpoints-r2570-reactor-stream-r2602-fullscreen-hotspots-r2603-rack-projection-r2604-rack-guide-r2605-direct-target-r2606-optical-delivery-r2607-lifecycle-r2608-native-arrival-r2609-scene-disclosure-r2611-reversible-disclosure-r2612-continuous-camera-r2613-continuous-light-r2614-rack-energy-r2615-mechanical-handoff-r2616-panel-optical-handoff-r2617-contact-shadow-r2624-spatial-hud-reaction-r2624a-proof-r2625-physical-volume-r2626-gpu-particle-field-r2636-discovery-reuse-r2647-shader-link-order-r2652-vec2-cache-r2674-intro-handoff-r2675-context-rebind-r2680-filament-stream-r2691-admission-task-r2695-transactional-admission-r2753-responsive-reading-r2757-platform-owner-r2760-qr-access-r2761-explicit-qr-demand-r2766-footer-boundary-r2774-version-sync-r2779-mobile-footer-anchor-r2779-desktop-footer-anchor-r2782-native-archive-reaction-r2785-atomic-folio-boundary-r2786-footer-navigation-owner-r2787-atomic-handoff-metadata-r2788-footer-reentry-anchor-r2797-late-reading-anchor-r2798-native-scroll-coexistence-r2800-unified-native-r2801-desktop-reading-anchor-r2802-mini-native-navigation-r2803-late-border-settlement-r2805-intent-bounded-settlement-r2806-reference-optics-r2808-native-folio-r2809-geometry-task-r2812-independent-admission-r2813-mobile-visible-allocation-r2814-force-first-r2823-reading-mutation-r2868-console-owner-r2876-console-reading-r2903-lazy-history-r3010-mobile-home-owner-pricing-intent-qr-landing-folio-native-world-return-reading-shrink';
  if(root.dataset.fxArchiveExperience) return;
  const params=new URLSearchParams(location.search);
  const audit=/Chrome-Lighthouse/i.test(navigator.userAgent||'')||params.get('lighthouse')==='1';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const force=params.get('archive')==='1';
  // R2220: do not jump the hero into archive dock automatically when the
  // native shader becomes ready several seconds after first paint.
  // Explicit archive URLs and deep links keep their existing semantics.
  // Layout anchoring during boot can move scrollY without any user action.
  // Only an explicit deep link, requested archive, or genuine restored
  // history navigation may arm the archive before trusted visitor input.
  const navigationType=performance.getEntriesByType?.('navigation')?.[0]?.type;
  // On fresh navigation the scroll value cannot affect the journey. Avoid
  // synchronously flushing pending styles just to pass an unused scrollY.
  function initialJourney(force,hash,scroll,navigation){
    return force || Boolean(hash&&hash!=='#hero'&&hash!=='#top') ||
      (scroll>32 && navigation==='back_forward');
  }
  let journeyArmed=initialJourney(force,location.hash,navigationType==='back_forward'?scrollY:0,navigationType);
  root.dataset.fxArchiveEngagementR2220=journeyArmed?'deep-link':'awaiting-visitor';
  const requestedHtmlFallback=params.get('archive')==='off';
  const isolatedMagCheck=params.has('r486-optics-energy-check')||params.has('mobileproof');
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const mix=(a,b,t)=>a+(b-a)*t;
  const smooth=t=>{t=clamp(t);return t*t*(3-2*t);};
  // R2478: C2-continuous gate translation, preserving endpoints and reversibility.
  const gateEase=t=>{t=clamp(t);return t*t*t*(10+t*(-15+6*t));};
  const mobileQuery=matchMedia('(max-width: 900px)');
  const mobile=()=>mobileQuery.matches;
  const mobileHudQuery=matchMedia('(max-width: 767.98px)');
  const blueprint=[
    {selector:'#experience',key:'ecosystem',hu:'FORMATX ÖKOSZISZTÉMA',en:'FORMATX ECOSYSTEM',source:'left-shelf',color:[.50,.81,.94]},
    {selector:'#live-os-overview, .fx-category-deck--standalone',key:'systems',hu:'LIVE OS / RENDSZERKATEGÓRIÁK',en:'LIVE OS / SYSTEM CATEGORIES',source:'rotor',color:[.65,.78,.99]},
    {selector:'#capabilities',key:'diagnostics',hu:'DIAGNOSZTIKA',en:'DIAGNOSTICS',source:'bottom-drawer',color:[.48,.95,.87]},
    {selector:'#network',key:'network',hu:'HÁLÓZATI ESZKÖZÖK',en:'NETWORK TOOLS',source:'right-cell',color:[.54,.80,.97]},
    {selector:'#system',key:'security',hu:'RENDSZER ÉS BIZTONSÁG',en:'SYSTEM & SECURITY',source:'sealed-vault',color:[.74,.86,.98]},
    {selector:'#pricing',key:'licensing',hu:'LICENCEK ÉS CSOMAGOK',en:'LICENSING & PLANS',source:'vertical-crystal',color:[.92,.77,.60]},
    {selector:'#fx-mag-ai-scroll-station-r2030 .cards .card, #capabilities .cards .card:last-child',key:'intelligence',hu:'AI SEGÍTSÉG',en:'AI GUIDANCE',source:'inner-chamber',color:[.66,.88,1]},
    {selector:'#resources',key:'final',hu:'FORMATX ERŐFORRÁSOK',en:'FORMATX RESOURCES',source:'assembled',color:[.82,.91,1]}
  ];
  let scenes=[],current=null,drawPass=null,detach=null,stage=null,heroHost=null;
  let lastPanelNode=null;
  let raf=0,domRaf=0,gpuTailTimer=0,lastGpu=0,lastScene=-1,disposed=false,painted=0,archiveActive=false,updates=0,domComposes=0;
  // R2235: the idle home scene has no readable 3D archive chapter. Its
  // initial DOM/ARIA synchronization only needs one composed frame.
  let idleComposed=false,idleFastPathSkips=0;
  const reactorProof={entryFrames:0,corridorFrames:0,chapters:new Set(),peakAlpha:0};
  let lastRenderedGate=false;
  let lastPaintedSelection=null,transitAckTimer=0;
  let sceneObserver=null,mobileReadingSample=null,handoff=null,handoffKey='',paperNodes=[];
  const observedSceneNodes=new Set();
  let registeredCanvas=null,registeredApi=null;
  let cinemaHosts=[],cinemaPrepared=false,lastCinemaKey='',entryReactorHost=null;
  let synchronizingChapterBoundary=false;
  let lastSyncedCinemaHost=undefined;
  const readingIsolation=new Map();
  let isolatedReadingHost=null;
  // R2752: preserve scroll geometry and original inline priorities; only the
  // selected native folio may present document copy on desktop and mobile.
  function syncReadingIsolation(active,host){
    const next=active?host:null;
    if(next===isolatedReadingHost)return;
    for(const [node,properties] of readingIsolation){
      for(const [name,value,priority] of properties){
        if(value)node.style.setProperty(name,value,priority);else node.style.removeProperty(name);
      }
    }
    readingIsolation.clear();isolatedReadingHost=next;
    if(!next)return;
    const main=document.getElementById('main-content');
    if(!main)return;
    for(const node of main.children){
      if(node===next||node.id==='hero'||!(node instanceof HTMLElement))continue;
      if(!node.matches('section,.fx-award-proof'))continue;
      const properties=['visibility','opacity','pointer-events'];
      readingIsolation.set(node,properties.map(name=>[name,node.style.getPropertyValue(name),node.style.getPropertyPriority(name)]));
      for(const name of properties)node.style.setProperty(name,name==='visibility'?'hidden':name==='opacity'?'0':'none','important');
    }
  }
  let aiCardHome=null; // the real sixth module, never a cloned/placeholder AI scene

  let cinemaControlHome=null,finalCtaHome=null,uniqueProofHome=null;
  let platformStatusHome=null;
  // R2757: asynchronous platform-status inserts a DIV, not a scene SECTION.
  // Transfer the original into the systems folio, preserving its DOM identity.
  function attachPlatformStatus(){
    if(platformStatusHome)return;
    const node=document.querySelector('main#main-content > .fx-platform-status-host[data-platform-status-root]');
    const panel=scenes.find(scene=>scene.key==='systems')?.cinemaPanel;
    if(!node||!panel?.isConnected||!node.parentNode)return;
    platformStatusHome={node,parent:node.parentNode,next:node.nextSibling};
    panel.appendChild(node);
  }
  function restorePlatformStatus(){
    if(!platformStatusHome)return;
    const {node,parent,next}=platformStatusHome;
    platformStatusHome=null;
    if(parent.isConnected)parent.insertBefore(node,next?.parentNode===parent?next:null);
  }
  const legacyHeroDisplay=new Map();
  let heroVisualState=null;
  function setHeroCanvasLaneFront(active){
    // Stable active frames need no lookup or new property array. Restore
    // the captured owner even if the original hero has been detached.
    if(!active&&!heroVisualState)return;
    if(active&&heroVisualState?.hero.isConnected){
      const z=mobileHudQuery.matches?'0':'55';
      if(heroVisualState.hero.style.getPropertyValue('z-index')!==z)heroVisualState.hero.style.setProperty('z-index',z,'important');
      return;
    }
    if(heroVisualState){
      for(const [name,value,priority] of heroVisualState.prior){
        if(value)heroVisualState.hero.style.setProperty(name,value,priority);
        else heroVisualState.hero.style.removeProperty(name);
      }
      heroVisualState=null;
    }
    if(!active)return;
    const hero=document.getElementById('hero');
    if(!hero)return;
    const properties=['z-index','pointer-events','background','box-shadow'];
    {
      heroVisualState={hero,prior:properties.map(name=>[
        name,hero.style.getPropertyValue(name),hero.style.getPropertyPriority(name)
      ])};
      // The MAG owns the visual lane without stealing gestures from the
      // active native HTML paper. The original Ask/Pause controls stay live.
      hero.style.setProperty('z-index',mobileHudQuery.matches?'0':'55','important');
      hero.style.setProperty('pointer-events','none','important');
      hero.style.setProperty('background','transparent','important');
      hero.style.setProperty('box-shadow','none','important');
    }
  }
  function setLegacyHeroHidden(hide){
    if(hide){
      // Older hero styles contain high-specificity !important declarations.
      // CSS-only takeover still left the old heading on top of the archive.
      // Inline CSSOM important guarantees one exclusive stage, and can be
      // restored exactly, including the previous inline priority.
      if(legacyHeroDisplay.size)return;
      const hero=document.getElementById('hero');
      if(!hero)return;
      const furniture=[
        ...hero.querySelectorAll(':scope .hero-grid > :not(.hero-space)'),
        ...hero.querySelectorAll(':scope .scroll-cue')
      ];
      for(const node of new Set(furniture)){
        legacyHeroDisplay.set(node,{
          value:node.style.getPropertyValue('display'),
          priority:node.style.getPropertyPriority('display')
        });
        node.style.setProperty('display','none','important');
      }
      root.dataset.fxArchiveLegacyHero='suppressed';
    }else if(legacyHeroDisplay.size){
      for(const [node,old] of legacyHeroDisplay){
        if(old.value)node.style.setProperty('display',old.value,old.priority);
        else node.style.removeProperty('display');
      }
      legacyHeroDisplay.clear();
      root.dataset.fxArchiveLegacyHero='restored';
    }
  }
  function attachExistingProofBlock(){
    if(uniqueProofHome)return;
    const proof=document.querySelector('main#main-content > .fx-award-proof[data-fx-award-proof]');
    const scene=scenes.find(s=>s.key==='final');
    if(!proof||!scene?.cinemaPanel)return;
    uniqueProofHome={node:proof,parent:proof.parentNode,next:proof.nextSibling};
    const holder=document.createElement('div');
    holder.className='fx-archive-canonical-proof-r2033';
    holder.appendChild(proof);
    scene.cinemaPanel.appendChild(holder);
    uniqueProofHome.holder=holder;
    root.dataset.fxArchiveUniqueProof='final-native-folio';
  }
  function restoreExistingProofBlock(){
    if(!uniqueProofHome)return;
    const {node,parent,next,holder}=uniqueProofHome;
    if(parent.isConnected)parent.insertBefore(node,next&&next.parentNode===parent?next:null);
    holder.remove();
    uniqueProofHome=null;
    delete root.dataset.fxArchiveUniqueProof;
  }
  function attachExistingFinalCta(){
    if(finalCtaHome)return;
    const anchor=document.getElementById('hero-download');
    const scene=scenes.find(s=>s.key==='final');
    const panel=scene?.cinemaPanel;
    if(!anchor||!panel||!anchor.parentNode)return;
    finalCtaHome={node:anchor,parent:anchor.parentNode,next:anchor.nextSibling};
    const holder=document.createElement('div');
    holder.className='fx-archive-final-cta-r2032';
    holder.appendChild(anchor);
    panel.appendChild(holder);
    finalCtaHome.holder=holder;
  }
  function restoreExistingFinalCta(){
    if(!finalCtaHome)return;
    const {node,parent,next,holder}=finalCtaHome;
    if(parent.isConnected)parent.insertBefore(node,next&&next.parentNode===parent?next:null);
    holder.remove();
    finalCtaHome=null;
  }
  function keepExistingCinemaControls(){
    // R2038: keep the real SOUND + ASK controls in their original shared
    // .fx-reference-controls-r204 container. Moving the rail alone broke
    // both the original control contract and real pointer hit testing.
    setData(root,'fxCinemaControls','original-shared-live-controls');
  }
  function restoreExistingCinemaControls(){
    if(root.dataset.fxCinemaControls!==undefined)delete root.dataset.fxCinemaControls;
  }
  // Do not displace the original MAG while the first-visit ten-second film owns it.
  let introDone=!(root.dataset.fxMagBirthOwnerR533==='active'||document.getElementById('fx-mag-birth-prepaint-r1606'));
  const paperLast=new WeakMap();
  // Compare actual inline values, not a stale shadow cache: other owners may
  // legitimately change a shared DOM node between two archive frames.
  let styleWrites=0,styleSkips=0;
  function setMotionStyle(node,name,value){
    if(node.style.getPropertyValue(name)===value&&!node.style.getPropertyPriority(name)){
      styleSkips++;return;
    }
    node.style.setProperty(name,value);
    styleWrites++;
  }
  function setData(node,name,value){
    if(node.dataset[name]!==value)node.dataset[name]=value;
  }
  function clearMotionStyle(node,name){
    if(node.style.getPropertyValue(name))node.style.removeProperty(name);
  }
  const memoryGB=Number(navigator.deviceMemory||0);
  const cores=Number(navigator.hardwareConcurrency||0);
  const mobilePerf=mobile()&&Boolean((memoryGB>0&&memoryGB<=4)||(cores>0&&cores<=4));
  const veryLowPower=mobile()&&Boolean((memoryGB>0&&memoryGB<=2)||(cores>0&&cores<=2));
  let quality=mobilePerf?'low':'high';
  // R2227: reuse the ONLY living MAG renderer's already-computed
  // hardware/software classification; no second GPU probe or fingerprint.
  // Keep premium high-detail material on genuine GPU-backed desktops.
  const softwareMagRenderer=()=>root.dataset.fxCoreRendererClassR1541==='software-adaptive';
  root.dataset.fxArchiveExperience='pending';
  function ensureAIScrollStation(){
    if(document.getElementById('fx-mag-ai-scroll-station-r2030'))return;
    const original=document.querySelector('#capabilities .cards .card:last-child');
    const destination=document.getElementById('network')||document.getElementById('pricing');
    if(!(original instanceof HTMLElement)||!destination?.parentNode||!original.parentNode)return;
    const anchor=document.createElement('section');
    anchor.id='fx-mag-ai-scroll-station-r2030';
    anchor.className='scene fx-mag-ai-scroll-station-r2030';
    anchor.dataset.fxArchivePhysicalAi='original-card';
    anchor.setAttribute('aria-label','MAG // AI / AUTOMATION');
    // Preserve the SAME six-module original card and its listeners; only the
    // successful WebGL experience may move this content out of diagnostics.
    aiCardHome={node:original,parent:original.parentNode,next:original.nextSibling};
    const realCards=document.createElement('div');
    realCards.className='cards fx-mag-ai-native-cards-r2046';
    realCards.appendChild(original);
    const ask=document.createElement('button');
    ask.type='button';
    ask.className='fx-mag-ai-real-ask-r2046';
    ask.dataset.hu='Kérdezd a MAG-ot';
    ask.dataset.en='Ask the MAG';
    ask.textContent=root.lang==='en'?ask.dataset.en:ask.dataset.hu;
    ask.addEventListener('click',()=>{
      if(window.FormatXOrganismVoice?.open)window.FormatXOrganismVoice.open();
      else document.querySelector('.fx-reference-ask')?.click();
    });
    realCards.appendChild(ask);
    anchor.appendChild(realCards);
    // Placed after the REAL network chapter and before the final release:
    // the chapter has its own physical source and its own real document.
    destination.after(anchor);
    for(const name of ['height','min-height','max-height'])anchor.style.setProperty(name,'165dvh','important');
    root.dataset.fxArchiveAiOriginal='moved-once';
  }
  function restoreOriginalAI(){
    const prior=aiCardHome;
    if(prior){
      const {node,parent,next}=prior;
      if(parent.isConnected)parent.insertBefore(node,next?.parentNode===parent?next:null);
      aiCardHome=null;
    }
    document.getElementById('fx-mag-ai-scroll-station-r2030')?.remove();
    delete root.dataset.fxArchiveAiOriginal;
  }
  function syncSceneObservation(observer,observed,nextScenes,currentNodes=null){
    if(!observer)return;
    // R2636: rediscovery already owns the exact current node set.
    const next=currentNodes||new Set(nextScenes.map(scene=>scene.node));
    for(const node of observed){
      if(!next.has(node)){observer.unobserve(node);observed.delete(node);}
    }
    for(const node of next){
      if(!observed.has(node)){observer.observe(node);observed.add(node);}
    }
  }
  // R2562: the cache lives for this synchronous rediscovery only.
  // Never reuse a host or panel across DOM changes or subsequent refreshes.
  function rebindCinemaPanels(nextScenes){
    const panels=new Map();
    for(const scene of nextScenes){
      const host=scene.node.closest('main#main-content > section.scene,main#main-content > section.fx-category-deck--standalone,main#main-content > section#live-os-overview');
      scene.cinemaHost=host;
      if(host&&!panels.has(host))panels.set(host,host.querySelector(':scope > .fx-archive-cinema-folio-r2030')||null);
      scene.cinemaPanel=host?panels.get(host):null;
    }
  }
  function discover(){
    lastSyncedCinemaHost=undefined;
    const previous=scenes.map(x=>x.node);
    const retained=new Map(scenes.map(s=>[s.key,s]));
    scenes=blueprint.map(def=>{
      // querySelector() respects DOCUMENT order, not comma-separated selector
      // order. Once the original AI card moves to the final rack, the old
      // capabilities "last-child" is a different diagnostic card. Prefer the
      // original node in its real separate archive; fallback only pre-WebGL.
      const node=def.key==='intelligence'
        ?(document.querySelector('#fx-mag-ai-scroll-station-r2030 .cards .card')
          ||document.querySelector('#capabilities .cards .card:last-child'))
        :document.querySelector(def.selector);
      if(!(node instanceof HTMLElement))return null;
      const prior=retained.get(def.key);
      // Survives readiness/resize/language/locale rediscovery. Newly minted
      // scene objects previously lost cinemaHost and cinemaPanel, leaving
      // native document content invisible after refresh.
      return prior?.node===node?{...prior,...def,node}:{...def,node};
    }).filter(Boolean);
    for(const scene of scenes){
      scene.scrollAnchor=scene.key==='intelligence'
        ? document.getElementById('fx-mag-ai-scroll-station-r2030')||scene.node
        : scene.node;
    }
    scenes.sort((a,b)=>a.scrollAnchor.compareDocumentPosition(b.scrollAnchor)&Node.DOCUMENT_POSITION_PRECEDING?1:-1);
    const currentNodes=new Set(scenes.map(s=>s.node));
    for(const node of previous){if(!currentNodes.has(node)&&node.hasAttribute('data-fx-archive-scene'))node.removeAttribute('data-fx-archive-scene');}
    scenes.forEach((s,i)=>{s.index=i;setData(s.node,'fxArchiveScene',s.key);});
    syncSceneObservation(sceneObserver,observedSceneNodes,scenes,currentNodes);
    setData(root,'fxArchiveSceneCount',String(scenes.length));
    if(!cinemaPrepared&&root.dataset.fxArchiveExperience==='ready'){
      prepareRealContentSheets();
      prepareCinemaHosts();
    }else if(cinemaPrepared){
      // Rebind existing ONLY; no new WebGL context, no second paper or clone.
      rebindCinemaPanels(scenes);
    }
    const distinctFolios=new Set();
    for(const scene of scenes)if(scene.cinemaPanel)distinctFolios.add(scene.cinemaPanel);
    setData(root,'fxArchiveDistinctFolios',String(distinctFolios.size));
  }

  /* R2030 EXCLUSIVE FORMATX ARCHIVE.
     The original live DOM nodes are moved ONCE into a semantic, scrollable
     cinematic folio inside their original section, preserving their identity,
     event handlers, links, IDs and delegated events on the section.
     Every original section remains in the document as a scroll anchor.
     No clones, dummy tiles, canvas text, videos or second 3D renderer. */
  function prepareCinemaHosts(){
    // R2230: measure every unique native section BEFORE moving even one
    // child. Interleaving host.getBoundingClientRect() with prior
    // appendChild()/height writes forced 7 expensive layout flushes.
    // One read phase + one write phase retains all original DOM nodes.
    // R2553: resolve each scene host once, and each unique host's panel once.
    // The following writes only move nodes within their original host.
    const originalHeights=new Map(),sceneHosts=new Map(),hostPanels=new Map();
    for(const scene of scenes){
      const host=scene.node.closest('main#main-content > section.scene,main#main-content > section.fx-category-deck--standalone,main#main-content > section#live-os-overview');
      if(!(host instanceof HTMLElement))continue;
      sceneHosts.set(scene,host);
      if(hostPanels.has(host))continue;
      const panel=host.querySelector(':scope > .fx-archive-cinema-folio-r2030');
      hostPanels.set(host,panel);
      if(!panel)originalHeights.set(host,Math.max(520,host.getBoundingClientRect().height||host.offsetHeight));
    }
    root.dataset.fxArchiveLayoutBatchR2230='read-before-write';
    root.dataset.fxArchiveLayoutReadCountR2230=String(originalHeights.size);
    for(const scene of scenes){
      const host=sceneHosts.get(scene);
      if(!host)continue;
      scene.cinemaHost=host;
      let panel=hostPanels.get(host);
      if(!panel){
        const oldHeight=originalHeights.get(host)||520;
        panel=document.createElement('div');
        panel.className='fx-archive-cinema-folio-r2030';
        panel.setAttribute('role','region');
        panel.setAttribute('aria-label','FormatX MAG cinematic content');
        // Adding one wrapper preserves the source section's layout anchor,
        // its own events and all real interactive descendants.
        const nodes=Array.from(host.childNodes);
        for(const node of nodes)panel.appendChild(node);
        host.appendChild(panel);
        hostPanels.set(host,panel);
        // The actual original HTML is the ONLY readable archive display.
        // One discreet physical source ID lives inside that same document,
        // never as a second overlapping card near the living MAG.
        const sourceMarker=document.createElement('span');
        sourceMarker.className='fx-mag-folio-origin-r2041';
        sourceMarker.setAttribute('aria-hidden','true');
        panel.prepend(sourceMarker);
        // Inline important chapter sizing wins over older high-specificity
        // content-visibility/intrinsic-height rules, which otherwise collapse
        // mobile sections to ~62px during the DOM-to-paper handoff.
        if(!host._fxArchiveOriginalHeights){
          host._fxArchiveOriginalHeights=['min-height','height','max-height'].map(name=>[
            name,host.style.getPropertyValue(name),host.style.getPropertyPriority(name)
          ]);
        }
        host.style.setProperty('min-height','165dvh','important');
        host.style.setProperty('height','165dvh','important');
        host.style.setProperty('max-height','165dvh','important');
        host.dataset.fxCinemaAnchorHeight=String(Math.round(oldHeight));
      }
      if(!cinemaHosts.includes(host))cinemaHosts.push(host);
      scene.cinemaPanel=panel;
    }
    if(cinemaHosts.length){
      // Actual document order, not the blueprint's editorial source order.
      entryReactorHost=cinemaHosts.reduce((first,host)=>
        !first||(host.compareDocumentPosition(first)&Node.DOCUMENT_POSITION_FOLLOWING)?host:first,null);
      cinemaPrepared=true;
      root.dataset.fxArchiveCinemaPrepared=String(cinemaHosts.length);
      // R2377: preparation must not remove interactive content from the
      // idle home layout. Transfer the originals only on archive entry.
    }
  }

  const cinematicAnchorOverrides=[
    ['transform','none'],['translate','none'],['rotate','none'],
    ['scale','none'],['filter','none'],['perspective','none'],
    ['contain','none'],['will-change','auto'],['content-visibility','visible']
  ];
  // An active MAG scroll chapter is an anchor, not a styled page section.
  // Switching these nine geometry overrides every wheel/touch event forced
  // repeated style invalidation and stole CPU time from the one WebGL2 MAG.
  // Apply only on actual scene transitions and restore exact inline priorities.
  function setArchiveAnchorNeutral(host,active){
    if(!(host instanceof HTMLElement))return;
    if(active){
      if(host._fxCinemaOriginalTransform)return;
      host._fxCinemaOriginalTransform=cinematicAnchorOverrides.map(([name])=>
        [name,host.style.getPropertyValue(name),host.style.getPropertyPriority(name)]);
      for(const [name,value] of cinematicAnchorOverrides)
        host.style.setProperty(name,value,'important');
    }else{
      if(!host._fxCinemaOriginalTransform)return;
      for(const [name,value,priority] of host._fxCinemaOriginalTransform){
        if(value)host.style.setProperty(name,value,priority);
        else host.style.removeProperty(name);
      }
      delete host._fxCinemaOriginalTransform;
    }
    root.dataset.fxArchiveAnchorTransitions=String(
      (Number(root.dataset.fxArchiveAnchorTransitions)||0)+1);
  }
  // R2332: fixed reading lane geometry and optical animation have distinct
  // owners. The desktop stylesheet already disables independent translate;
  // measuring the animated bounding box and accumulating a correction was
  // ineffective and could force synchronous layout on every scroll sample.
  function positionCinemaFolio(panel){
    if(!panel||!panel.isConnected)return;
    const h=Math.max(1,innerHeight);
    if(!mobile()){
      // Restore only the inline properties previously owned by mobile.
      if(panel.dataset.fxMobileScreenTop!==undefined){
        panel.style.removeProperty('top');
        panel.style.removeProperty('max-height');
        delete panel.dataset.fxMobileScreenTop;
        delete panel.dataset.fxMobileScreenHeightR2332;
      }
      clearMotionStyle(panel,'translate');
      clearMotionStyle(panel,'--fx-cinema-screen-x');
      clearMotionStyle(panel,'--fx-cinema-screen-y');
      return;
    }
    // R2602: the scene fills the viewport; the reading lane is independent.
    const bottom=h*.45;
    const top=Math.max(h*.51,bottom+Math.min(24,h*.034));
    // Reserve a bottom safe margin even on short/narrow displays. Keep
    // the original scrollable content, including the native checkout.
    const maxHeight=Math.max(0,h-top-h*.03);
    clearMotionStyle(panel,'translate');
    clearMotionStyle(panel,'--fx-cinema-screen-x');
    clearMotionStyle(panel,'--fx-cinema-screen-y');
    const screenTop=top.toFixed(2),screenHeight=maxHeight.toFixed(2);
    if(panel.dataset.fxMobileScreenTop!==screenTop){
      panel.style.setProperty('top',screenTop+'px','important');
      panel.dataset.fxMobileScreenTop=screenTop;
    }
    if(panel.dataset.fxMobileScreenHeightR2332!==screenHeight){
      panel.style.setProperty('max-height',screenHeight+'px','important');
      panel.dataset.fxMobileScreenHeightR2332=screenHeight;
    }
  }

  // R2306: native title, lead and detail copy materialize in the gate transit.
  // Never clone, split or replace native words, links or form controls.
  function typographyHandoff(scene,p,travel=0,limited=false){
    if(scene.key==='licensing'||!scene.cinemaHost||!entryReactorHost)return [1,1,1];
    const first=scene.cinemaHost===entryReactorHost;
    const physical=first?entryTransitProgress(p,travel,limited):corridorTransitProgress(scene,p,travel,limited);
    const start=first?.30:.30,end=first?.78:.64;
    const t=clamp((physical-start)/(end-start));
    // Reading/interaction must never wait for the GPU or a timer.
    const reading=smooth((p-.58)/.12);
    // R2331: a smooth union instead of max() avoids a velocity cusp when
    // the reading deadline overtakes the physical title/body/detail reveal.
    // Exactly the same progress drives both the native text and WebGL folio.
    const merge=phase=>reading+(1-reading)*phase;
    // R2481: match the gate's C2 easing without delaying the reading deadline.
    return [merge(gateEase((t-.05)/.48)),merge(gateEase((t-.28)/.56)),merge(gateEase((t-.42)/.58))];
  }
  // R2307: the native text has its own restrained, physical perspective
  // inside the moving folio. No character splitting or extra animation clock.
  function typographyOptics(title,body,detail,axis,phone){
    const t=1-clamp(title),b=1-clamp(body),d=1-clamp(detail);
    const side=clamp(axis,-1,1);
    const signal=Math.sin(Math.PI*clamp(title))**2;
    return [
      -t*(phone?8:17),side*t*(phone?0:12),-t*(phone?12:38),
      -b*(phone?4:8),-b*(phone?5:15),-d*(phone?3:6),
      .30*signal
    ];
  }
  // R2308: the native text, glass membrane and physical filament share
  // one reversible data-delivery pulse. No independent clock or new mesh.
  function typographyTransfer(title,body,detail){
    const t=clamp(title),b=clamp(body),d=clamp(detail);
    const progress=.42*t+.34*b+.24*d;
    return [progress,Math.sin(Math.PI*progress)**2];
  }
  // R2338: two-axis assembly of the original glass and native reading
  // surface. Retain a restrained studio rim after the transfer pulse so the
  // completed MAG keeps the same lighting character in the page state.
  function holographicAssembly(scene,transmission,phone){
    if(scene.key==='licensing')return [1,1,0,0,0];
    const p=clamp(transmission[0]),pulse=clamp(transmission[1]);
    // R2331: zero velocity AND acceleration at the two glass assembly
    // endpoints. Reverse scrolling follows the same deterministic path.
    const settle=value=>{const t=clamp(value);return t*t*t*(t*(t*6.0-15.0)+10.0);};
    const horizontal=settle(p/.72),vertical=settle((p-.14)/.78);
    const settled=.14*horizontal*vertical;
    return [1-(phone?.08:.18)*(1-horizontal),
      1-(phone?.06:.14)*(1-vertical),pulse,.24+.76*horizontal,
      Math.max(.74*pulse,settled)];
  }
  // R2398: entering/leaving cinema or rediscovery reconciles every region.
  // Between two already synchronized chapters only the old and new hosts
  // change state. During continuous scrub only the active region is visited.
  function cinemaHostsForSync(hosts,previous,active){
    if(previous===active)return active?[active]:[];
    if(!previous||!active||!hosts.includes(previous)||!hosts.includes(active))return hosts;
    return [previous,active];
  }
  function syncFolioInteraction(panel,enabled,active){
    // Outside cinema, native document sections must remain interactive.
    // Only non-selected folios in the exclusive cinema are inert.
    const shouldInert=enabled&&!active;
    if(panel.inert!==shouldInert)panel.inert=shouldInert;
  }
  // R2602: a native, keyboard-operable hotspot inside the full-screen MAG.
  // Never clone commerce, QR images, content, or allocate a second canvas.
  let sceneHotspot=null,hotspotScene=null,sceneLeader=null,rackDelivery=null;
  // R2603: geometry and the accessible hotspot share the same rack center.
  function archiveRackCenter(index){
    const side=index%2===0?-1:1,level=Math.floor(index/2);
    return [side*2.78,1.05-level*.68,-.88-level*.10];
  }
  function projectArchiveRack(index,camera,aspect,portrait){
    let [x,y,z]=archiveRackCenter(index);
    x-=camera[0];y-=camera[1];z-=camera[2];
    if(portrait){x*=.34;y=y*.63-.18;}
    const d=Math.max(2.4,6.2-z);
    return [50+50*x*3.3/Math.max(.6,aspect)/d,50-50*y*3.3/d];
  }
  // R2604: one SVG guide in the same viewport as the native WebGL scene.
  // Its start is the actual projected rack center; its end is the safe label lane.
  function rackGuide(x,y,portrait){
    const limit=(v,min,max)=>Math.max(min,Math.min(max,v));
    return {visible:Number.isFinite(x)&&Number.isFinite(y)&&x>=0&&x<=100&&y>=0&&y<=100,
      x,y,labelX:portrait?limit(x,42,58):limit(x,16,29),
      labelY:portrait?limit(y,23,36):limit(y,26,74)};
  }
  function ensureSceneLeader(){
    if(sceneLeader)return sceneLeader;
    const ns='http://www.w3.org/2000/svg';
    const svg=document.createElementNS(ns,'svg');
    svg.setAttribute('class','fx-mag-rack-guide-r2604');
    svg.setAttribute('viewBox','0 0 100 100');
    svg.setAttribute('preserveAspectRatio','none');
    svg.setAttribute('aria-hidden','true');
    svg.setAttribute('focusable','false');
    const line=document.createElementNS(ns,'line');
    line.setAttribute('vector-effect','non-scaling-stroke');
    const target=document.createElementNS(ns,'ellipse');
    target.setAttribute('vector-effect','non-scaling-stroke');
    svg.append(line,target);
    document.body.appendChild(svg);
    // A real semantic hit target at the projected physical source. The title
    // remains the keyboard entry and fallback if the source is behind a folio.
    const hit=document.createElement('button');
    hit.type='button';
    hit.className='fx-mag-rack-hit-r2605';
    hit.tabIndex=-1;
    hit.hidden=true;
    hit.addEventListener('click',activateCurrentRack);
    document.body.appendChild(hit);
    sceneLeader={svg,line,target,hit};
    return sceneLeader;
  }
  function hideSceneLeader(){
    if(sceneLeader){
      setData(sceneLeader.svg,'fxGuideActive','false');
      sceneLeader.hit.hidden=true;
    }
  }
  function syncSceneLeader(x,y,portrait){
    const g=rackGuide(x,y,portrait);
    if(!g.visible){hideSceneLeader();return;}
    const {svg,line,target,hit}=ensureSceneLeader();
    const set=(node,key,value)=>{
      const next=Number(value).toFixed(2);
      if(node.getAttribute(key)!==next)node.setAttribute(key,next);
    };
    set(line,'x1',g.x);set(line,'y1',g.y);
    set(line,'x2',g.labelX);set(line,'y2',g.labelY);
    set(target,'cx',g.x);set(target,'cy',g.y);
    set(target,'rx',Math.min(3,600/Math.max(1,innerWidth)));
    set(target,'ry',Math.min(3,600/Math.max(1,innerHeight)));
    setData(svg,'fxGuideActive','true');
    setMotionStyle(hit,'--fx-hit-x',g.x.toFixed(2)+'vw');
    setMotionStyle(hit,'--fx-hit-y',g.y.toFixed(2)+'dvh');
    const label=sceneHotspot.textContent;
    if(hit.getAttribute('aria-label')!==label)hit.setAttribute('aria-label',label);
    const controls=sceneHotspot.getAttribute('aria-controls');
    if(controls){
      if(hit.getAttribute('aria-controls')!==controls)hit.setAttribute('aria-controls',controls);
    }else if(hit.hasAttribute('aria-controls'))hit.removeAttribute('aria-controls');
    const expanded=sceneHotspot.getAttribute('aria-expanded');
    if(expanded&&hit.getAttribute('aria-expanded')!==expanded)hit.setAttribute('aria-expanded',expanded);
    hit.hidden=false;
  }
  function syncRackProjection(scene,camera,aspect){
    if(!sceneHotspot||sceneHotspot.hidden||hotspotScene?.key!==scene.key)return;
    if(mobileHudQuery.matches){hideSceneLeader();return;}
    const [x,y]=projectArchiveRack(scene.index,camera,aspect,mobile());
    // Clamp the label to the uncovered reading lane in CSS.
    setMotionStyle(sceneHotspot,'--fx-rack-x',x.toFixed(2)+'vw');
    setMotionStyle(sceneHotspot,'--fx-rack-y',y.toFixed(2)+'dvh');
    setData(sceneHotspot,'fxRackProjection','native-rack-center');
    // The projected guide must never cross the independent reading lane.
    if((!mobile()&&x>=45)||(mobile()&&y>=48)){hideSceneLeader();return;}
    syncSceneLeader(x,y,mobile());
  }
  // Once the visitor opens the pricing folio its own scrollport owns
  // reading. A late stylesheet may still collapse sections above it.
  // Remember the physical anchor, not the current document scroll offset.
  let qrReading=null;
  function releaseQrReading(){
    if(!qrReading)return;
    qrReading.controller.abort();
    qrReading=null;
  }
  function preserveQrReading(panel){
    releaseQrReading();
    if(location.hash!=='#pricing')return;
    const node=document.getElementById('pricing');
    if(!node||!node.contains(panel))return;
    const controller=new AbortController();
    // A visitor may read for longer than the network takes to finish.
    // Keep the anchor for this reading session only. Navigation, a real
    // document scroll, leaving the panel or disposal releases it.
    qrReading={node,controller,origin:scrollY+node.getBoundingClientRect().top};
    // Preserve an already focused, partially visible code when the
    // portrait reading pane shrinks. No change to focus or document scroll.
    if(mobile()&&typeof ResizeObserver==='function'){
      let height=panel.clientHeight;
      const size=new ResizeObserver(()=>{
        const previous=height;
        height=panel.clientHeight;
        if(!height||height>=previous||controller.signal.aborted||
           panel.dataset.fxCinemaPanelActive!=='true')return;
        const link=document.activeElement?.closest?.('.fx-plan-qr-link');
        const image=link&&panel.contains(link)&&link.querySelector('img');
        if(!image)return;
        const bounds=panel.getBoundingClientRect(),box=image.getBoundingClientRect();
        const scale=bounds.height/panel.offsetHeight;
        const end=Math.min(bounds.bottom,innerHeight);
        if(!(scale>0&&box.height>0&&box.height+24<bounds.height&&
             box.top>=bounds.top&&box.top<end&&box.bottom>end-12))return;
        panel.scrollTop+=Math.ceil((box.bottom-end+12)/scale);
      });
      size.observe(panel);
      controller.signal.addEventListener('abort',()=>size.disconnect(),{once:true});
    }
    const releaseOutside=event=>{
      if(!panel.contains(event.target))releaseQrReading();
    };
    const opts={capture:true,passive:true,signal:controller.signal};
    for(const name of ['pointerdown','touchstart','wheel'])addEventListener(name,releaseOutside,opts);
    for(const name of ['keydown','pagehide','hashchange','formatx:sectionnavigation'])addEventListener(name,releaseQrReading,opts);
  }
  function activateSceneHotspot(scene){
    const panel=scene?.cinemaPanel;
    if(!panel?.isConnected)return false;
    if(scene.key==='licensing'){
      const dock=panel.querySelector('#formatx-plan-qr-dock');
      if(dock){
        preserveQrReading(panel);
        // R2761: explicit demand survives late commerce runtime startup.
        if(dock.dataset)dock.dataset.fxQrRequestedR2761='true';
        dock.dispatchEvent?.(new Event('formatx:paymentqrrequest',{bubbles:true}));
        // R2760: offset coordinates are untransformed CSS pixels, unlike
        // getBoundingClientRect() inside the perspective-transformed folio.
        let top=0,node=dock;
        while(node&&node!==panel){top+=node.offsetTop||0;node=node.offsetParent;}
        if(node!==panel)top=panel.scrollTop+dock.getBoundingClientRect().top-panel.getBoundingClientRect().top;
        const max=Number.isFinite(panel.scrollHeight-panel.clientHeight)?Math.max(0,panel.scrollHeight-panel.clientHeight):Infinity;
        panel.scrollTop=Math.min(max,Math.max(0,top-12));
        const first=dock.querySelector('a[href]');
        first?.focus({preventScroll:true});
        // In a short folio the introductory copy can fill the entire lane.
        // Scroll that lane only, by the minimum amount that exposes the
        // first complete code. Never move the document or refocus a link.
        const image=dock.querySelector('[data-plan-qr] img');
        if(image?.isConnected){
          const initial=panel.scrollTop;
          const reveal=()=>{
            if(!image.isConnected||panel.dataset.fxCinemaPanelActive!=='true'||
               Math.abs(panel.scrollTop-initial)>1)return;
            const bounds=panel.getBoundingClientRect(),code=image.getBoundingClientRect();
            const scale=bounds.height/panel.offsetHeight;
            const overflow=code.bottom-Math.min(bounds.bottom,innerHeight)+12;
            if(scale>0&&overflow>0&&code.height>0&&code.height+24<bounds.height){
              panel.scrollTop+=Math.ceil(overflow/scale);
            }
          };
          if(image.complete)requestAnimationFrame(reveal);
          else image.addEventListener('load',()=>requestAnimationFrame(reveal),{once:true});
        }
        return true;
      }
    }
    const trigger=panel.querySelector('.fx-mag-chapter-title');
    // R2611: the physical rack is a two-way native disclosure control.
    if(scene.key!=='licensing'&&trigger&&['false','true'].includes(trigger.getAttribute('aria-expanded'))){
      const chapter=trigger.closest?.('section.fx-mag-chapter');
      // Keep native disclosure state and focus without dispatching a synthetic
      // click that other global gesture handlers may route to the mini MAG.
      const native=chapter?.id&&window.FormatXMagChapters?.toggleChapter?.(chapter.id);
      if(!native)trigger.click();
      trigger.focus({preventScroll:true});
      return true;
    }
    const target=trigger||panel.querySelector('button,a[href],input,select,textarea');
    if(target){target.focus({preventScroll:true});return true;}
    panel.setAttribute('tabindex','-1');
    panel.focus({preventScroll:true});
    return true;
  }
  // R2606: a finite optical transfer from the real projected rack to the
  // original native content. It never gates disclosure, focus or payment.
  function rackDeliveryFrames(from,to){
    const dx=to.x-from.x,dy=to.y-from.y;
    const arc=Math.min(56,Math.hypot(dx,dy)*.13);
    const transform=(x,y,s)=>'translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0) translate(-50%,-50%) scale('+s+')';
    return [
      {transform:transform(from.x,from.y,.65),opacity:0,offset:0},
      {transform:transform(from.x+dx*.12,from.y+dy*.12-arc*.4,1),opacity:1,offset:.12},
      {transform:transform(from.x+dx*.58,from.y+dy*.58-arc,1.35),opacity:1,offset:.55},
      {transform:transform(to.x,to.y,1.8),opacity:0,offset:1}
    ];
  }
  function cancelRackDelivery(){
    if(!rackDelivery)return;
    const old=rackDelivery;rackDelivery=null;
    old.animation?.cancel();
    old.arrival?.cancel();
    old.node.remove();
  }
  function playRackDelivery(scene,returning=false){
    cancelRackDelivery();
    if(reduced.matches||document.hidden||mobileHudQuery.matches||!scene?.cinemaPanel?.isConnected)return false;
    const source=sceneLeader?.svg.dataset.fxGuideActive==='true'?sceneLeader.target:sceneHotspot;
    if(!source?.isConnected)return false;
    const panel=scene.cinemaPanel;
    const a=source.getBoundingClientRect(),b=panel.getBoundingClientRect();
    const destination=scene.key==='licensing'?panel.querySelector('#formatx-plan-qr-dock a[href]'):
      panel.querySelector('.fx-mag-chapter-title,.fx-mag-folio-origin-r2041');
    const d=destination?.getBoundingClientRect()||b;
    if(a.width<=0||a.height<=0||b.width<=0||b.height<=0)return false;
    const from={x:a.left+a.width/2,y:a.top+a.height/2};
    const to={x:Math.max(b.left,Math.min(b.right,d.left+d.width/2)),
      y:Math.max(b.top,Math.min(b.bottom,d.top+d.height/2))};
    if(![from.x,from.y,to.x,to.y].every(Number.isFinite))return false;
    const node=document.createElement('span');
    node.className='fx-mag-optical-delivery-r2606';
    node.setAttribute('aria-hidden','true');
    document.body.appendChild(node);
    const entry={node,animation:null,arrival:null};
    rackDelivery=entry;
    try{
      entry.animation=node.animate(returning?rackDeliveryFrames(to,from):rackDeliveryFrames(from,to),{duration:680,easing:'cubic-bezier(.22,.74,.24,1)'});
      const finish=()=>{
        if(rackDelivery!==entry)return;
        rackDelivery=null;
        entry.arrival?.cancel();
        node.remove();
      };
      entry.animation.addEventListener('finish',finish,{once:true});
      entry.animation.addEventListener('cancel',finish,{once:true});
      // R2608: the actual native content surface receives the arriving
      // light, not a second imitation folio. No geometry, opacity or
      // pointer state changes on the payment/reading panel.
      if(!returning&&typeof panel.animate==='function'){
        try{
          entry.arrival=panel.animate([
            {outline:'2px solid rgba(133,232,255,0)',outlineOffset:'-8px'},
            {outline:'2px solid rgba(184,246,255,.92)',outlineOffset:'-2px',offset:.42},
            {outline:'2px solid rgba(133,232,255,0)',outlineOffset:'2px'}
          ],{delay:360,duration:320,easing:'ease-out'});
        }catch(_){ /* native content and packet remain usable */ }
      }
      return true;
    }catch(_){cancelRackDelivery();return false;}
  }
  function activateCurrentRack(){
    // Same native action from the title or the physical target. Never open
    // a stale scene after scroll selection advances before DOM composition.
    if(!archiveActive||!hotspotScene||current?.s.key!==hotspotScene.key)return false;
    const scene=hotspotScene;
    const returning=scene.key!=='licensing'&&scene.cinemaPanel?.querySelector('.fx-mag-chapter-title')?.getAttribute('aria-expanded')==='true';
    if(!activateSceneHotspot(scene))return false;
    syncSceneDisclosure(scene);
    try{playRackDelivery(scene,returning);}catch(_){ /* native disclosure is already complete */ }
    // The existing chapter trigger drives the real iris / MAG physiology.
    // Commerce remains immediately readable; pulse only its existing core.
    if(scene.key==='licensing'){
      try{window.FormatXLivingCore?.surfacePulse?.('direct-interaction-mag-rack-r2605');}
      catch(_){ /* checkout must not depend on rendering */ }
    }
    const target=sceneLeader?.target;
    if(target&&typeof target.animate==='function'){
      try{target.getAnimations?.().forEach(a=>a.cancel());
        target.animate([{opacity:.25},{opacity:1},{opacity:.75}],{duration:420,easing:'ease-out'});}
      catch(_){ /* visual feedback is optional */ }
    }
    return true;
  }
  // R2609: closed native chapters keep only their headline in the scene.
  // The original chapter controller remains the sole owner of disclosure.
  function sceneDisclosure(scene){
    if(!scene?.cinemaPanel||scene.key==='licensing')return 'always-open';
    const trigger=scene.cinemaPanel.querySelector('.fx-mag-chapter-title');
    if(!trigger)return 'always-open';
    return trigger.getAttribute('aria-expanded')==='false'?'closed':'open';
  }
  function syncSceneDisclosure(scene){
    if(!sceneHotspot||!scene)return;
    const state=sceneDisclosure(scene);
    setData(sceneHotspot,'fxMagDisclosure',state);
    const expanded=state==='closed'?'false':'true';
    if(sceneHotspot.getAttribute('aria-expanded')!==expanded)sceneHotspot.setAttribute('aria-expanded',expanded);
    const hit=sceneLeader?.hit;
    if(hit&&hit.getAttribute('aria-expanded')!==expanded)hit.setAttribute('aria-expanded',expanded);
  }
  function syncSceneHotspot(scene){
    hotspotScene=scene||null;
    if(!scene){
      if(sceneHotspot){sceneHotspot.hidden=true;if(sceneHotspot.parentElement!==document.body)document.body.appendChild(sceneHotspot);}
      hideSceneLeader();
      cancelRackDelivery();
      return;
    }
    if(!sceneHotspot){
      sceneHotspot=document.createElement('button');
      sceneHotspot.type='button';
      sceneHotspot.className='fx-mag-scene-hotspot-r2602';
      sceneHotspot.addEventListener('pointerdown',event=>{
        if(!event.isPrimary||event.button!==0||!archiveActive)return;
        try{sceneHotspot.setPointerCapture(event.pointerId);}catch(_){}
      });
      sceneHotspot.addEventListener('click',activateCurrentRack);
      sceneHotspot.addEventListener('keydown',event=>{
        if(event.defaultPrevented||event.repeat||!['Enter',' '].includes(event.key))return;
        if(!activateCurrentRack())return;
        event.preventDefault();
        event.stopPropagation();
      });

      document.body.appendChild(sceneHotspot);
    }
    if(sceneHotspot.dataset.fxMagChapter!==scene.key){
      clearMotionStyle(sceneHotspot,'--fx-rack-x');
      clearMotionStyle(sceneHotspot,'--fx-rack-y');
      delete sceneHotspot.dataset.fxRackProjection;
      hideSceneLeader();
      cancelRackDelivery();
    }
    const hud=mobileHudQuery.matches&&scene.cinemaPanel?.isConnected;
    const parent=hud?scene.cinemaPanel:document.body;
    if(sceneHotspot.parentElement!==parent){
      if(hud)parent.prepend(sceneHotspot);else parent.appendChild(sceneHotspot);
    }
    setData(sceneHotspot,'fxHudLayout',hud?'stacked':'spatial');
    if(hud){hideSceneLeader();clearMotionStyle(sceneHotspot,'--fx-rack-x');clearMotionStyle(sceneHotspot,'--fx-rack-y');delete sceneHotspot.dataset.fxRackProjection;}
    const english=root.lang==='en';
    const title=english?scene.en:scene.hu;
    const source=(sourceNames[scene.source]||[scene.source,scene.source])[english?1:0];
    const action=scene.key==='licensing'?(english?'PAYMENT QR CODES':'FIZETÉSI QR-KÓDOK'):hud?(english?'SOURCE / ':'FORRÁS / ')+source:title;
    if(sceneHotspot.textContent!==action)sceneHotspot.textContent=action;
    setData(sceneHotspot,'fxMagSource',scene.source);
    setData(sceneHotspot,'fxMagChapter',scene.key);
    if(scene.cinemaHost?.id)sceneHotspot.setAttribute('aria-controls',scene.cinemaHost.id);
    else sceneHotspot.removeAttribute('aria-controls');
    syncSceneDisclosure(scene);
    sceneHotspot.hidden=false;
  }
  function syncCinema(){
    if(!cinemaPrepared)return;
    // Technical dialogs retain the same living MAG stage; only the native
    // interactive paper expands into a focused technical instrument.
    const enabled=Boolean(root.dataset.fxArchiveExperience==='ready'&&archiveActive&&current&&!reduced.matches);
    const sceneMode=enabled?'active':'home';
    const privateNative=enabled&&!mobile()&&innerWidth>=1200&&!reduced.matches&&
      new URLSearchParams(location.search).get('fxReferenceRecoveryNative')!=='off'&&
      new URLSearchParams(location.search).get('fxReferenceRecoveryArchive')!=='off'&&
      (['systems','ecosystem','diagnostics'].includes(current.s.key)||
       ((new URLSearchParams(location.search).get('fxUnifiedMag')==='1'||(root.dataset.fxUnifiedMagPolicy==='r2800'&&new URLSearchParams(location.search).get('fxUnifiedMag')!=='0'))&&!matchMedia('(pointer:coarse)').matches&&current.s.key!=='licensing'));
    if(privateNative){
      if(root.dataset.fxRecoveryArchive!=='active')root.dataset.fxRecoveryArchive='active';
      const beat=String((current.recoveryBeat||0).toFixed(4));
      setData(root,'fxRecoveryBeatPair',current.recoveryPair||'none');
      if(root.dataset.fxRecoveryBeat!==beat)root.dataset.fxRecoveryBeat=beat;
      const transferStrength=Math.pow(Math.sin(Math.PI*Number(beat)),2);
      setMotionStyle(root,'--fx-recovery-text-opacity',(1-.78*transferStrength).toFixed(3));
      setMotionStyle(root,'--fx-recovery-glass-alpha',(.78-.42*transferStrength).toFixed(3));
      setMotionStyle(root,'--fx-recovery-fold-angle',`${(4+6*transferStrength).toFixed(2)}deg`);
    }else{
      if(root.dataset.fxRecoveryArchive)delete root.dataset.fxRecoveryArchive;
      if(root.dataset.fxRecoveryBeat)delete root.dataset.fxRecoveryBeat;
      if(root.dataset.fxRecoveryBeatPair)delete root.dataset.fxRecoveryBeatPair;
      root.style.removeProperty('--fx-recovery-text-opacity');
      root.style.removeProperty('--fx-recovery-glass-alpha');
      root.style.removeProperty('--fx-recovery-fold-angle');
      delete root.dataset.fxRecoveryGlyphTargets;
    }
    if(root.dataset.fxArchiveCinema!==sceneMode)root.dataset.fxArchiveCinema=sceneMode;
    if(enabled){
      keepExistingCinemaControls();
      attachExistingFinalCta();
      attachExistingProofBlock();
      attachPlatformStatus();
    }else{
      restoreExistingFinalCta();
      restoreExistingProofBlock();
      restorePlatformStatus();
    }
    setLegacyHeroHidden(enabled);
    setHeroCanvasLaneFront(enabled);
    const selected=enabled?current.s:null;
    syncSceneHotspot(selected);
    const key=selected?.key||'home';
    if(root.dataset.fxArchiveCinemaChapter!==key)root.dataset.fxArchiveCinemaChapter=key;
    const activeHost=selected?.cinemaHost||null;
    if(!mobile()&&innerWidth>=1200&&!reduced.matches&&new URLSearchParams(location.search).get('fxReferenceRecoveryArchive')!=='off')
      window.FormatXMagChapters?.openPrivateReading?.(privateNative?activeHost?.id:null);
    syncReadingIsolation(enabled,activeHost);
    const hostsToSync=cinemaHostsForSync(cinemaHosts,lastSyncedCinemaHost,activeHost);
    for(const host of hostsToSync){
      const active=Boolean(selected&&selected.cinemaHost===host);
      const hostState=active?'true':'false';
      if(host.dataset.fxCinemaHostActive!==hostState){
        host.dataset.fxCinemaHostActive=hostState;
        setArchiveAnchorNeutral(host,active);
      }
      const panel=host.querySelector(':scope > .fx-archive-cinema-folio-r2030');
      if(panel){
        // Hidden chapters must never remain in tab/screen-reader order.
        // The HTML stays native and focusable again on its own turn.
        syncFolioInteraction(panel,enabled,active);
        if(active&&!privateNative&&enabled&&current.recoveryPair&&selected.key!=='licensing'){
          const weight=Math.sin(Math.PI*current.recoveryBeat)**2;
          setMotionStyle(panel,'--fx-panel-transfer',(1-.78*weight).toFixed(3));
        }else if(panel.style.getPropertyValue('--fx-panel-transfer')){
          panel.style.removeProperty('--fx-panel-transfer');
        }
        const panelState=active?'true':'false';
        if(panel.dataset.fxCinemaPanelActive!==panelState)panel.dataset.fxCinemaPanelActive=panelState;
        if(active){
          const marker=panel.querySelector(':scope > .fx-mag-folio-origin-r2041');
          const english=root.lang==='en';
          const sourceName=(sourceNames[selected.source]||[selected.source,selected.source])[english?1:0];
          const accessibleSource='FormatX MAG: '+String(selected.index+1).padStart(2,'0')+' / '+String(scenes.length).padStart(2,'0')+' · '+sourceName;
          if(panel.getAttribute('aria-label')!==accessibleSource)panel.setAttribute('aria-label',accessibleSource);
          const transfer=reactorHandoff(selected,current.progress);
          if(marker){
            const destination='MAG // '+String(selected.index+1).padStart(2,'0')+' / '+String(scenes.length).padStart(2,'0')+' · '+sourceName;
            const arrival=systemArrivalPhase(selected,current.progress,current.travel,mobile()&&softwareMagRenderer());
            const expected=systemArrivalLabel(arrival,english,destination);
            if(marker.textContent!==expected)marker.textContent=expected;
            setData(marker,'fxArrivalPhaseR2290',arrival);
          }
          setData(root,'fxArchiveVisibleInterface','single-native-folio');
          // Read the fixed MAG aperture before changing the optical transforms.
          positionCinemaFolio(panel);
          const p=clamp(current.progress);
          // R2038: deliver the REAL interactive folio throughout the scroll beat.
          // Previously opacity zero hid all actual content while a small
          // decorative status card remained visible in production screenshots.
          const entry=smooth((p-.035)/.28)*transfer.settle,exit=smooth((p-.94)/.06);
          const materialize=(.83+.17*entry)*(1-.09*exit);
          setMotionStyle(panel,'--fx-cinema-materialize',materialize.toFixed(4));
          setMotionStyle(panel,'--fx-cinema-orbit',(1-materialize).toFixed(4));
          setMotionStyle(panel,'--fx-cinema-depth',Math.round((1-materialize)*-95)+'px');
          // Each original native HTML module physically settles out of the
          // existing source's 3D retrieval trajectory. The small travel range
          // stays INSIDE its reading lane; unlike old hero animation it can
          // never sweep over MAG or cover functional controls.
          const sourceAxis={
            'left-shelf':-1,rotor:1,'bottom-drawer':0,
            'right-cell':1,'sealed-vault':-1,'vertical-crystal':0,
            'inner-chamber':0,assembled:1
          }[selected.source]||0;
          const paperExit=smooth((p-.94)/.06);
          const paperArrival=smooth((p-.08)/.38)*transfer.settle;
          const unresolved=1-paperArrival;
          const phone=mobile();
          const lateral=phone?0:sourceAxis*(unresolved*14-paperExit*9);
          const vertical=(phone?7:12)*unresolved+(phone?5:10)*paperExit;
          const yaw=phone?0:sourceAxis*(unresolved*-5.5+paperExit*3.5);
          const pitch=phone?unresolved*3.5-paperExit*2:unresolved*1.5-paperExit;
          const depth=-(phone?25:48)*unresolved-25*paperExit;
          const scale=1-.025*unresolved-.018*paperExit;
          setMotionStyle(panel,'--fx-cinema-handoff-x',lateral.toFixed(2)+'px');
          setMotionStyle(panel,'--fx-cinema-handoff-y',vertical.toFixed(2)+'px');
          setMotionStyle(panel,'--fx-cinema-handoff-z',depth.toFixed(2)+'px');
          setMotionStyle(panel,'--fx-cinema-handoff-yaw',yaw.toFixed(3)+'deg');
          setMotionStyle(panel,'--fx-cinema-handoff-pitch',pitch.toFixed(3)+'deg');
          setMotionStyle(panel,'--fx-cinema-handoff-scale',scale.toFixed(4));
           const [titleReveal,bodyReveal,detailReveal]=typographyHandoff(selected,p,current.travel,phone&&softwareMagRenderer());
           setMotionStyle(panel,'--fx-type-title-opacity',(.84+.16*titleReveal).toFixed(3));
           setMotionStyle(panel,'--fx-type-body-opacity',(.90+.10*bodyReveal).toFixed(3));
           setMotionStyle(panel,'--fx-type-detail-opacity',(.94+.06*detailReveal).toFixed(3));
           setMotionStyle(panel,'--fx-type-title-y',((1-titleReveal)*(phone?11:22)).toFixed(2)+'px');
           setMotionStyle(panel,'--fx-type-body-y',((1-bodyReveal)*(phone?8:16)).toFixed(2)+'px');
           setMotionStyle(panel,'--fx-type-detail-y',((1-detailReveal)*(phone?6:12)).toFixed(2)+'px');
           setMotionStyle(panel,'--fx-type-signal',titleReveal.toFixed(3));
           const optics=typographyOptics(titleReveal,bodyReveal,detailReveal,sourceAxis,phone);
           // Quantize the single active folio's transform strings. Existing
           // setMotionStyle skips redundant values; no layout reads added.
           setMotionStyle(panel,'--fx-type-title-transform','perspective(650px) translateZ('+optics[2].toFixed(1)+'px) rotateY('+optics[1].toFixed(2)+'deg) rotateX('+optics[0].toFixed(2)+'deg)');
           setMotionStyle(panel,'--fx-type-body-transform','perspective(700px) translateZ('+optics[4].toFixed(1)+'px) rotateX('+optics[3].toFixed(2)+'deg)');
           setMotionStyle(panel,'--fx-type-detail-transform','perspective(750px) rotateX('+optics[5].toFixed(2)+'deg)');
           setMotionStyle(panel,'--fx-type-glow',optics[6].toFixed(3));
           const transmission=typographyTransfer(titleReveal,bodyReveal,detailReveal);
           const signalRGB=selected.color.map(x=>Math.round(clamp(x)*255)).join(',');
           setMotionStyle(panel,'--fx-type-transfer-position',(transmission[0]*100).toFixed(2)+'%');
           setMotionStyle(panel,'--fx-type-transfer-intensity',(transmission[1]*.72).toFixed(3));
           setMotionStyle(panel,'--fx-type-transfer-rgb',signalRGB);
           setData(panel,'fxTypeTransferR2308',transmission.map(x=>x.toFixed(3)).join(','));
           const assembly=holographicAssembly(selected,transmission,phone);
           setMotionStyle(panel,'--fx-assembly-extent',(assembly[3]*100).toFixed(2)+'%');
           setMotionStyle(panel,'--fx-assembly-light',assembly[4].toFixed(3));
           setData(panel,'fxHolographicAssemblyR2338',assembly.map(x=>x.toFixed(3)).join(','));
           setData(panel,'fxTypographyR2306',selected.key==='licensing'?'static':detailReveal>.999?'settled':'materializing');
          setData(panel,'fxCinemaSource',selected.source);
          setData(panel,'fxCinemaHandoff',paperArrival>.99?(paperExit>.02?'archiving':'presented'):'retrieving');
          setData(root,'fxArchiveNativeHandoff','scroll-coupled-real-3d-paper');
        }
      }
    }
    lastSyncedCinemaHost=activeHost;
    if(enabled&&key!==lastCinemaKey){
      const panel=selected.cinemaPanel;
      if(panel)panel.scrollTop=0;
      lastCinemaKey=key;
    }else if(!enabled)lastCinemaKey='';
  }

  // R2026: The real existing HTML content is the handoff destination.
  // Keep DOM elements and their listeners in place: no cloning, portals,
  // duplicated element IDs, fake buttons or canvas-rendered text.
  function prepareRealContentSheets(){
    for(const node of paperNodes){
      if(!node.isConnected){
        node.classList.remove('fx-archive-live-sheet-r2026');
        node.removeAttribute('data-fx-archive-paper-source');
      }
    }
    const mapping={
      systems:[':scope > header',':scope > .section-heading',':scope > *:first-child',':scope > .fx-category-grid > *'],
      ecosystem:[':scope > .section-heading',':scope > .flow .flow-chapters > article'],
      diagnostics:[':scope > .section-heading',':scope > .cards > .card:not(:last-child)'],
      intelligence:[':scope'],
      licensing:[':scope > .section-heading',':scope > .pricing > .price-card',':scope > .payment',':scope > #formatx-plan-qr-dock'],
      security:[':scope > .section-heading',':scope > .system-grid > article'],
      network:[':scope > .fx-net-head',':scope > .fx-net-grid > .fx-net-console'],
      final:[':scope > .release-layout']
    };
    const all=new Set();
    for(const scene of scenes){
      const next=[];
      for(const selector of (mapping[scene.key]||[])){
        const targets=selector===':scope'?[scene.node]:Array.from(scene.node.querySelectorAll(selector));
        for(const target of targets){
          if(!(target instanceof HTMLElement)||next.includes(target))continue;
          next.push(target);
          target.classList.add('fx-archive-live-sheet-r2026');
          target.dataset.fxArchivePaperSource=scene.source;
          all.add(target);
        }
      }
      scene.paperNodes=next;
    }
    paperNodes=Array.from(all);
    root.dataset.fxArchivePhysicalSheetCount=String(paperNodes.length);
  }

  function updateRealContentSheets(){
    if(!archiveActive||reduced.matches)return;
    const vh=Math.max(1,innerHeight),portrait=mobile();
    // R2053: read every source document rectangle BEFORE writing a single
    // transform/opacity. Previously each write invalidated geometry read for
    // the next native HTML card, creating layout thrash on mobile scroll.
    // One deterministic snapshot keeps all original interactive cards and
    // exact reversible scroll coordinates, without blocking native scrolling.
    const nearby=new Set(),writes=[];
    if(current){
      const i=current.s.index;
      for(const scene of scenes){
        if(Math.abs(scene.index-i)<=1)for(const node of scene.paperNodes||[])nearby.add(node);
      }
    }
    for(const node of nearby){
      if(!node.isConnected)continue;
      // R2277: R2030/R2040 already animate the entire real native folio.
      // Its descendants have transform/opacity/animation explicitly reset
      // by the cinematic CSS. Reading their boxes defeats content-visibility
      // for hidden adjacent chapters and writes visually redundant styles.
      // Preserve the legacy path for genuine non-folio sheets.
      if(node.closest('.fx-archive-cinema-folio-r2030'))continue;
      const bounds=node.getBoundingClientRect();
      const entry=clamp((vh*.89-bounds.top)/Math.max(160,vh*.37));
      const last=paperLast.get(node);
      if(last!==undefined&&Math.abs(entry-last)<.007)continue;
      const s=sceneForElement(node);
      writes.push({node,entry,dir:portrait?0:(s?.index%2===0?-1:1)});
    }
    for(const {node,entry,dir} of writes){
      paperLast.set(node,entry);
      const settled=smooth(entry),away=1-settled;
      node.style.setProperty('--fx-archive-paper-x',(away*dir*46).toFixed(1)+'px');
      node.style.setProperty('--fx-archive-paper-y',(away*36).toFixed(1)+'px');
      node.style.setProperty('--fx-archive-paper-rot',(away*dir*-13).toFixed(2)+'deg');
      node.style.setProperty('--fx-archive-paper-scale',(1-away*.075).toFixed(4));
      node.style.setProperty('--fx-archive-paper-opacity',(.66+settled*.34).toFixed(3));
      node.dataset.fxArchivePaperPhase=entry>=.99?'presented':'being-handed';
    }
    setData(root,'fxArchiveRealContent','native-paper-handoff');
  }
  function sceneForElement(node){
    for(const s of scenes)if((s.paperNodes||[]).includes(node))return s;
    return null;
  }

  // Measure the stable document-flow chapter, never its fixed moving folio.
  function physicalScrollAnchor(scene){
    return scene.cinemaHost||scene.scrollAnchor||scene.node;
  }
  // R2766: the real footer and loop bridge own the viewport as soon as the
  // footer enters it; do not keep a fixed Downloads folio across that edge.
  function footerBoundaryReached(rect,vh){
    return Boolean(rect&&rect.height>0&&vh>0&&rect.top<vh);
  }
  class ScrollTimelineController {
    static get(){
      if(!scenes.length)return null;
      // Normal entry returns to the real native home. An explicit archive
      // deep link requests the first original folio even at document top.
      const recoveryEntryParams=new URLSearchParams(location.search);
      // R3010: the actual mobile hero owns the top on return, just as on desktop.
      // Keep explicitly requested archive entry intact.
      if(root.dataset.fxReferenceIntroOwner==='film-r3010'&&mobile()&&scrollY<=2&&recoveryEntryParams.get('archive')!=='1')return null;
      if(recoveryEntryParams.get('fxReferenceRecoveryNative')!=='off'&&recoveryEntryParams.get('archive')!=='1'&&
          !mobile()&&!reduced.matches&&innerWidth>=1200&&scrollY<=2)return null;
      // Absolute layout only, never alter document scroll position.
      let closest=null,score=Infinity;
      const vh=innerHeight,anchor=vh*.52;
      // An explicitly opened, original Live OS auxiliary console is a real
      // reading surface; do not keep a fixed neighbouring licensing folio
      // over its command input. Release when the actual reading line leaves.
      const consoleOwner=root.dataset.fxLiveOsConsoleOwnerR2868;
      if(consoleOwner){
        const consoleSection=document.getElementById('live-operating-system');
        if(consoleSection?.isConnected&&location.hash==='#live-operating-system'){
          if(consoleOwner==='landing')return null;
          if(consoleSection.dataset.fxExpanded==='true'){
            const box=consoleSection.getBoundingClientRect();
            if(box.height>0&&box.top<=anchor&&box.bottom>=anchor)return null;
            if(consoleOwner==='active'&&(consoleSection.contains(document.activeElement)||consoleSection.querySelector('[data-fx-metrics][aria-busy="true"]')))return null;
          }
        }
        delete root.dataset.fxLiveOsConsoleOwnerR2868;
      }
      // R2752: the footer is a real reading region, not an infinite final rack.
      // Both device classes must retire stale fixed content at the footer.
      const footer=document.querySelector('footer.site-footer');
      if(footer&&footerBoundaryReached(footer.getBoundingClientRect(),vh))return null;
      const measured=new Map();
      for(const s of scenes){
        const node=physicalScrollAnchor(s);
        let r=measured.get(node);
        if(!r){r=node.getBoundingClientRect();measured.set(node,r);}
        if(r.height<1||r.width<1)continue;
        const contains=r.top<=anchor&&r.bottom>=anchor;
        const distance=contains ? Math.abs((r.top+r.bottom)*.5-anchor)/Math.max(1,r.height)
          : r.top>anchor ? r.top-anchor : anchor-r.bottom;
        // Prefer the real visible section containing the viewport's reading line.
        // Tall sections must never lose to a neighbour's off-screen quarter point.
        const delta=contains?(distance*.01+Math.min(r.height,vh*5)*.0000003):10+distance;
        if(delta<score){score=delta;closest={s,rect:r};}
      }
      if(!closest)return null;
      const r=closest.rect;
      // R2022: In long chapters the prior scrub saturated at 1 while the
      // section was still on screen. release=1 then made the panel invisible.
      // Hold the physically flattened membrane through the reading interval
      // and only release once the section actually exits the viewport.
      const entering=clamp((vh*.88-r.top)/Math.max(1,vh*1.15));
      // R2032: the old sheet MUST finish its physical return before the
      // reading line advances to the next shelf, not after leaving the screen.
      const exiting=clamp((vh*.94-r.bottom)/Math.max(1,vh*.44));
      const p=Math.min(.78,entering)+.22*exiting;
      // Independent, continuous physical travel through the held reading beat.
      // Do not change the established content disclosure or release progress.
      // Adjacent boundaries own independent actual-source beats. Select the
      // nearest boundary of the current native scene; no clock or fake scroll.
      // Use this frame’s measured source order, including after a reflow.
      // Do not animate over the licence picker or traverse hidden anchors.
      const sequence=scenes.map(s=>({key:s.key,box:measured.get(physicalScrollAnchor(s))}))
        .filter(item=>item.box?.height>=1&&item.box.width>=1)
        .sort((a,b)=>a.box.top-b.box.top);
      const candidates=[];
      for(let i=1;i<sequence.length;i++){
        const left=sequence[i-1],right=sequence[i];
        if(left.key==='licensing'||right.key==='licensing')continue;
        if(closest.s.key!==left.key&&closest.s.key!==right.key)continue;
        const boundary=(right.box.top+left.box.bottom)*.5;
        if(Number.isFinite(boundary))candidates.push({boundary,pair:left.key+'-'+right.key});
      }
      candidates.sort((a,b)=>Math.abs(a.boundary-anchor)-Math.abs(b.boundary-anchor));
      const selectedBoundary=candidates[0];
      const recoveryBeat=selectedBoundary?clamp(.5+(anchor-selectedBoundary.boundary)/Math.max(1,vh*.72)):0;
      return {...closest,progress:clamp(p),travel:readingTravel(r,vh),recoveryBeat,recoveryPair:selectedBoundary?.pair};
    }
  }
  class PerformanceManager {
    // 60 Hz render-request TARGET on capable phones; no device FPS is inferred.
    // The existing MAG renderer remains the sole owner of WebGL presentation.
    static emaMs=0;
    static samples=0;
    static slowSamples=0;
    static fastSamples=0;
    static frameInterval(){
      // Allow for fractional rAF timestamps: using 16.7ms on a 60Hz
      // display can miss every 16.667ms paint and accidentally cap at 30Hz.
      if(!mobile())return softwareMagRenderer()?32:15.5;
      if(veryLowPower)return 48;
      return quality==='low'?32:15.5;
    }
    static setQuality(value){
      const next=value==='low'?'low':'high';
      if(quality===next)return;
      quality=next;
      root.dataset.fxArchiveQuality=quality;
      root.dataset.fxArchiveTargetFrameMs=String(PerformanceManager.frameInterval());
      invalidate();
    }
    static observeSubmission(ms){
      // CPU command submission only: this does not measure GPU swap or FPS.
      if(!Number.isFinite(ms)||ms<0||ms>120)return;
      this.emaMs=this.samples?this.emaMs*.86+ms*.14:ms;
      this.samples++;
      if(this.samples%8===0)root.dataset.fxArchiveCpuSubmitMs=this.emaMs.toFixed(2);
      if(softwareMagRenderer()||!mobile()||mobilePerf||this.samples<20)return;
      // Hysteresis: neither first shader compilation nor one GC pause
      // can permanently reduce MAG's native filament quality.
      if(quality==='high'){
        this.slowSamples=this.emaMs>13.5?this.slowSamples+1:Math.max(0,this.slowSamples-2);
        if(this.slowSamples>=12){
          this.slowSamples=0;this.fastSamples=0;this.setQuality('low');
        }
      }else{
        this.fastSamples=this.emaMs<7?this.fastSamples+1:0;
        if(this.fastSamples>=65){
          this.slowSamples=0;this.fastSamples=0;this.setQuality('high');
        }
      }
    }
  }
  class ResponsiveExperience {
    static dock(){
      if(!stage||archiveActive)return;
      if(!heroHost||!heroHost.isConnected)return;
      // Keep the canonical canvas inside #hero. Moving it would break the
      // original MAG DOM contract and WebGL identity checks. The external
      // archive stylesheet owns docking geometry so strict style-src remains
      // intact and renderer-authored canvas state is never overwritten.
      stage.classList.add('fx-archive-native-docked');
      root.dataset.fxArchiveDock='active';
      archiveActive=true;
      window.FormatXLivingCore?.requestRender?.(1);
    }
    static restore(){
      if(!archiveActive||!stage)return;
      stage.classList.remove('fx-archive-native-docked');
      root.dataset.fxArchiveDock='home';
      archiveActive=false;
      const core=window.FormatXLivingCore;
      // On return, use the existing bounded transit scheduler for the first
      // home redraw. The ordinary settle callback still covers cooldowns.
      if(root.dataset.fxRecoveryNative==='ready'&&typeof core?.requestTransitRender==='function')
        core.requestTransitRender();
      else core?.requestRender?.(1);
    }
  }
  // R2612: the adjacent chapter boundary selects p≈.99 on departure
  // and p≈.313 on arrival. Return to the same absolute-scroll baseline
  // before either join. Quintic easing gives zero velocity and acceleration.
  function cameraApproach(p){
    return gateEase((p-.315)/.535)*(1-gateEase((p-.85)/.12));
  }
  // R2624: a reversible physical dolly towards the selected shelf.
  // C2 envelope is zero at both chapter joins; no camera teleport.
  function rackCameraArc(scene,p,portrait){
    const t=cameraApproach(p);
    const side=scene.index%2===0?-1:1,level=Math.floor(scene.index/2);
    const bend=Math.sin(Math.PI*t)*.14;
    return [side*(portrait?.42:.95)*t+side*bend,
      (1.05-level*.68)*(portrait?.16:.30)*t,
      -(portrait?.42:.86)*t];
  }
  // R2625: exact critically damped unit-mass spring, no Euler instability.
  // Solve x''+2*w*x'+w*w*(x-target)=0 over one real frame interval.
  function springAxis(x,v,target,dt,w){
    const t=Math.max(0,Math.min(.10,dt)),d=x-target;
    const c=v+w*d,e=Math.exp(-w*t);
    return [target+(d+c*t)*e,(v-w*c*t)*e];
  }
  class PhysicalCameraRig {
    constructor(){this.pose=null;this.velocity=[0,0,0];this.last=null;this.moving=false;}
    reset(target,now){this.pose=target.slice();this.velocity.fill(0);this.last=now;this.moving=false;return this.pose;}
    sample(target,now,enabled){
      if(!enabled||!this.pose||!Number.isFinite(now)||this.last===null||now<this.last||now-this.last>350)
        return this.reset(target,now);
      const dt=(now-this.last)*.001;this.last=now;
      let moving=false;
      for(let i=0;i<3;i++){
        const [x,v]=springAxis(this.pose[i],this.velocity[i],target[i],dt,18);
        if(Math.abs(x-target[i])<.0008&&Math.abs(v)<.012){this.pose[i]=target[i];this.velocity[i]=0;}
        else{this.pose[i]=x;this.velocity[i]=v;moving=true;}
      }
      this.moving=moving;return this.pose;
    }
  }
  class CameraDirector {
    static forScene(scene,p,travel=0){
      // The camera lives in ONE archive, so chapter changes must not teleport
      // it. Absolute native document scroll makes the track reversible.
      const distance=scrollY/Math.max(1,innerHeight);
      const approach=cameraApproach(p);
      // One continuous world-space dolly/orbit track. Every component depends
      // on absolute scroll, not discrete chapter indices (no camera teleport).
      const orbit=Math.sin(distance*.18)*.085+Math.sin(distance*.37)*.026;
      const dolly=Math.sin(distance*.13)*.11;
      const lift=Math.sin(distance*.12)*.035;
      const flight=readingFlight(travel);
      // R2289: travel THROUGH the bulkhead, rather than only scaling it.
      // Native HTML progress and the checkout are not moved or retimed.
      const passage=passageFlight(scene,p,mobile());
      const rack=rackCameraArc(scene,p,mobile());
      return [orbit+flight.x+passage.x+rack[0],lift+mix(-.025,.027,approach)+flight.y+passage.y+rack[1],
        dolly+mix(-.035,.085,approach)+flight.z+passage.z+rack[2]];
    }
  }
  function cubeGeometry(){
    const v=[],faces=[
      [[0,0,1],[0,1,2,0,2,3],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],
      [[0,0,-1],[0,2,1,0,3,2],[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1]],
      [[1,0,0],[0,1,2,0,2,3],[1,-1,-1],[1,-1,1],[1,1,1],[1,1,-1]],
      [[-1,0,0],[0,2,1,0,3,2],[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]],
      [[0,1,0],[0,1,2,0,2,3],[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]],
      [[0,-1,0],[0,2,1,0,3,2],[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]]
    ];
    for(const [normal,tri,...corners] of faces){
      for(const i of tri){const p=corners[i];v.push(p[0]*.5,p[1]*.5,p[2]*.5,...normal,0,0);}
    }
    return new Float32Array(v);
  }
  // Three physical octagonal reactor bulkheads, one immutable vertex buffer.
  // Build once, reuse the native archive shader, depth and WebGL context.
  // A true chamfered prism: eight side faces and two closed end caps.
  // Local X/Z bevels produce genuine specular highlights, not texture strips.
  function reactorHousing(width,span,depth,bevel){
    const x=width*.5,z=depth*.5,y=span*.5,b=Math.min(bevel,x*.8,z*.8);
    const corners=[[-x+b,-z],[x-b,-z],[x,-z+b],[x,z-b],[x-b,z],[-x+b,z],[-x,z-b],[-x,-z+b]];
    const data=[];
    const vertex=(i,yy,n)=>{const [xx,zz]=corners[i];data.push(xx,yy,zz,...n,0,0);};
    for(let i=0;i<8;i++){
      const j=(i+1)%8,dx=corners[j][0]-corners[i][0],dz=corners[j][1]-corners[i][1];
      const length=Math.hypot(dx,dz),n=[dz/length,0,-dx/length];
      for(const [k,yy] of [[i,-y],[j,y],[j,-y],[i,-y],[i,y],[j,y]])vertex(k,yy,n);
    }
    for(let i=1;i<7;i++){
      for(const k of [0,i+1,i])vertex(k,y,[0,1,0]);
      for(const k of [0,i,i+1])vertex(k,-y,[0,-1,0]);
    }
    return data;
  }
  function reactorGeometry(){
    const cube=cubeGeometry();
    // R2570: each of the 24 housing/inlay pairs emits 84+36 vertices.
    // Convert directly into the immutable GPU stream, without a growable
    // JS number array or the final full Float32 copy.
    const data=new Float32Array(3*8*(84*8+cube.length));
    let cursor=0;
    const emit=(x,y,z,nx,ny,nz,u,v)=>{
      data[cursor++]=x;data[cursor++]=y;data[cursor++]=z;
      data[cursor++]=nx;data[cursor++]=ny;data[cursor++]=nz;
      data[cursor++]=u;data[cursor++]=v;
    };
    for(let ring=0;ring<3;ring++){
      const radius=2.26+ring*.12,z=-2.3+ring*1.05;
      // R2554: all eight edges of this ring share the exact same housing.
      const length=2*radius*Math.tan(Math.PI/8);
      const housing=reactorHousing(.19,length,.23,.035);
      for(let edge=0;edge<8;edge++){
        const angle=(edge+.5)*Math.PI/4,ca=Math.cos(angle),sa=Math.sin(angle);
        for(let i=0;i<housing.length;i+=8){
          const x=housing[i]+radius,y=housing[i+1];
          emit(x*ca-y*sa,x*sa+y*ca,housing[i+2]+z,
            housing[i+3]*ca-housing[i+4]*sa,housing[i+3]*sa+housing[i+4]*ca,housing[i+5],.25,2+ring+edge/16);
        }
        // Separate emissive inlay, above the entry face of the solid metal.
        for(let i=0;i<cube.length;i+=8){
          const x=cube[i]*.035+radius-.045,y=cube[i+1]*length*.88;
          emit(x*ca-y*sa,x*sa+y*ca,cube[i+2]*.034+z+.13,
            cube[i+3]*ca-cube[i+4]*sa,cube[i+3]*sa+cube[i+4]*ca,cube[i+5],.85,2+ring+edge/16);
        }
      }
    }
    if(cursor!==data.length)throw new Error('Reactor mesh vertex count mismatch');
    return data;
  }
  // Ring 2 fades first, then ring 1, then ring 0. They occupy contiguous
  // vertex ranges in reverse disappearance order. Never submit the rings
  // whose shader visibility has reached exactly zero; retain a small FP32
  // boundary margin to avoid removing even a subpixel visible fragment.
  function reactorVisibleVertices(progress,total){
    let rings=3;
    while(rings>0&&progress>=.68+(3-rings)*.16+.00001)rings--;
    return total*rings/3;
  }
  // Three ring transforms are invariant across each ring's vertices.
  // Compute them once per submitted gate, not thousands of times in GLSL.
  function reactorRingState(progress){
    const scale=[],visibility=[],axisX=[],axisY=[],opening=[];
    for(let ring=0;ring<3;ring++){
      const phase=clamp((progress-(2-ring)*.16)/.68);
      const angle=progress*6.2831853-ring*.76;
      scale.push(mix(.82,3.10,gateEase(phase)));
      visibility.push(1-smooth((phase-.72)/.28));
      axisX.push(Math.cos(angle));axisY.push(Math.sin(angle));
      opening.push(smooth((phase-.035)/.33));
    }
    return {scale,visibility,axisX,axisY,opening};
  }
  // Mobile software GL needs a wider sampling window. Continue the
  // physical gate into the first part of the existing reading interval.
  // Never delay the real content handoff, even on a constrained renderer.
  function entryTransitProgress(p,travel,limited){
    if(!limited||p>.78)return p;
    if(p<.78)return p*.65/.78;
    return .65+.13*clamp((travel||0)/.35);
  }
  function reactorEntry(scene,p){
    // Extend the physical passage to the end of the entry beat, without
    // holding back the native document (its handoff still ends at .62).
    // This gives large touch-wheel steps a wider chance to render a gate.
    if(!entryReactorHost||scene.cinemaHost!==entryReactorHost||p>=.78)return null;
    const t=clamp(p/.78);
    // Reversible scroll track. Near bulkhead expands toward the visitor,
    // the two rear bulkheads follow in depth; preserve MAG's front lane.
    return {progress:t,z:mix(-1.5,1.05,gateEase(t)),alpha:(.42+.58*smooth(t/.25))*(1-smooth((t-.92)/.08))};
  }
  // One reversible cue for the actual native document, not a duplicated
  // loading panel. Keep all checkout and other chapters on their old path.
  function reactorHandoff(scene,p){
    if(!entryReactorHost||scene.cinemaHost!==entryReactorHost||scene.key==='licensing')
      return {settle:1,phase:'clear'};
    const t=clamp(p/.62);
    return {
      settle:.58+.42*smooth((t-.35)/.65),
      phase:t<.34?'approach':t<.82?'traverse':t<1?'arrival':'clear'
    };
  }
  // Short, lower-intensity bulkhead passage at the entrance of every
  // subsequent system. No new document sections, geometry or draw budget.
  // Preserve the full-quality trajectory, but give constrained mobile
  // rasterizers a longer physical sampling interval. The document's
  // reading progress and checkout are deliberately not retimed.
  function corridorTransitProgress(scene,p,travel,limited){
    if(!limited||scene.key==='licensing'||p<=.43||p>.78)return p;
    if(p<.78)return .43+.09*clamp((p-.43)/.35);
    return .52+.12*clamp((travel||0)/.35);
  }
  function corridorEntry(scene,p){
    // The reading line selects a contiguous incoming chapter around
    // (.88-.52)/1.15 = .313. The old 0.. .30 interval had already ended.
    // Allow the bulkhead to arrive AFTER the actual chapter becomes active.
    const start=.30,end=.64;
    if(!entryReactorHost||!scene.cinemaHost||scene.cinemaHost===entryReactorHost||p<start||p>=end)return null;
    const t=clamp((p-start)/(end-start));
    const alpha=(scene.key==='licensing'?.38:.66)*smooth(t/.18)*(1-smooth((t-.65)/.35));
    return {progress:.12+.88*t,z:mix(-1.35,.72,gateEase(t)),alpha};
  }
  // At 165dvh the document's retrieval value remains .78 for about
  // .69 viewport heights. Use the already-measured rectangle to traverse
  // this interval without touching the actual interactive reading panel.
  // R2289: reversible, C1-continuous camera excursion during each real gate.
  // Start after the contiguous chapter-selection boundary (~.313), and
  // return to the baseline before the reading beat. No added draw calls.
  // R2290: describe the same physical track used by the native gate.
  // Never gate focus, visibility or payment behind this presentation cue.
  function systemArrivalPhase(scene,p,travel=0,limited=false){
    if(!entryReactorHost||!scene.cinemaHost||scene.key==='licensing')return 'clear';
    const first=scene.cinemaHost===entryReactorHost;
    const physical=first?entryTransitProgress(p,travel,limited):corridorTransitProgress(scene,p,travel,limited);
    const start=first?0:.30,end=first?.78:.64;
    if(physical<start||physical>=end)return 'clear';
    const t=clamp((physical-start)/(end-start));
    if(t<.18)return first?'approach':'system-approach';
    if(t<.65)return 'traverse';
    if(t<.88)return 'arrival';
    return 'handoff';
  }
  function systemArrivalLabel(phase,english,destination){
    const labels={
      approach:['BELÉPÉS A MAG TÉRBE','ENTER THE CORE'],
      'system-approach':['BELÉPÉS A RENDSZERTÉRBE','ENTER SYSTEM SPACE'],
      traverse:['REAKTOR ÁTJÁRÓ','REACTOR TRANSIT'],
      arrival:['RENDSZER AKTÍV','SYSTEM ONLINE'],
      handoff:['RENDSZERÁTVÉTEL','SYSTEM HANDOFF']
    };
    if(!labels[phase])return destination;
    const phaseLabel='MAG // '+labels[phase][english?1:0];
    return destination.startsWith('MAG // ')?phaseLabel+' · '+destination.slice(7):phaseLabel;
  }
  function passageFlight(scene,p,portrait){
    const first=Boolean(entryReactorHost&&scene.cinemaHost===entryReactorHost);
    if(!scene.cinemaHost||scene.key==='licensing')return {x:0,y:0,z:0};
    const start=first?.315:.325,end=first?.78:.64;
    const t=clamp((p-start)/(end-start));
    // Ease in, pass the near plane, then settle without a camera cut.
    // R2479: use the same C2 motion envelope as the physical gate translation.
    const envelope=gateEase(t/.46)*(1-gateEase((t-.52)/.48));
    const direction=scene.index%2===0?1:-1;
    const lateral=portrait?.07:.23,depth=portrait?.43:.76;
    return {x:direction*lateral*Math.sin(Math.PI*t)*envelope,
      y:(portrait?.035:.09)*envelope,
      z:-depth*envelope};
  }
  // R2299: smooth camera orientation along the same reversible gate track.
  // Keep the native HTML and original MAG framing independent. Rotate the
  // room and gate about the actual eye, not the model or screen center.
  function passageOrientation(scene,p,portrait){
    if(!scene.cinemaHost||scene.key==='licensing')return [0,0,0];
    const first=Boolean(entryReactorHost&&scene.cinemaHost===entryReactorHost);
    const start=first?.315:.325,end=first?.78:.64;
    const t=clamp((p-start)/(end-start));
    const envelope=Math.sin(Math.PI*t)**2;
    const side=scene.index%2===0?1:-1;
    return [side*(portrait?.027:.078)*Math.sin(2*Math.PI*t)*envelope,
      (portrait?.018:.043)*envelope,
      -side*(portrait?.012:.031)*Math.sin(2*Math.PI*t)*envelope];
  }
  function readingTravel(rect,vh){
    const from=-.017*vh,to=.94*vh-rect.height;
    const span=from-to;
    return span>1?clamp((from-rect.top)/span):0;
  }
  function readingFlight(t){
    t=clamp(t);
    const envelope=Math.sin(Math.PI*t)**2;
    return {x:Math.sin(2*Math.PI*t)*.16*envelope,y:.045*envelope,z:-.30*envelope};
  }
  function readingEnergy(t,rack,count){
    t=clamp(t);
    const envelope=Math.sin(Math.PI*t)**2;
    const distance=Math.abs(t*(count+1)-(rack+1));
    return envelope*(1-smooth(distance/1.35));
  }
  // R2614: preserve the eight physical bays; fade only their activation.
  // Both adjacent scroll joins use the same resting metal and strut state.
  function rackActivation(p){
    return gateEase((p-.315)/.13)*(1-gateEase((p-.85)/.12));
  }
  // R2615: moving source assemblies become transparent before changing
  // chapter identity; the permanent racks, room and native content remain.
  // Keep the original first-entry and commerce presentation.
  function sourceHandoffOpacity(scene,p,firstEntry){
    const original=.20+.80*smooth(p/.30)*(1-.78*smooth((p-.86)/.14));
    if(scene.key==='licensing')return original;
    const enter=firstEntry?1:gateEase((p-.315)/.105);
    const leave=1-gateEase((p-.85)/.12);
    return Math.max(0,Math.min(original,original*enter*leave));
  }
  // R2617: the moving assembly's contact penumbra must vanish before its
  // world-space origin switches bays. Retain the original reading plateau,
  // first-entry appearance and isolated commerce rendering path.
  function sourceContactShadow(scene,p,firstEntry){
    if(scene.key==='licensing')return .66;
    const enter=firstEntry?1:gateEase((p-.315)/.105);
    const leave=1-gateEase((p-.85)/.12);
    return .66*Math.max(0,Math.min(1,enter*leave));
  }
  function rackLightMix(active,pulse){
    return active+(1-active)*pulse;
  }
  // R2292: a permanent, genuinely three-dimensional architectural shell.
  // Eight-sided interior, seven deep bays, recessed plates and physical ribs.
  // Material tags use negative UV.y, disjoint from the gate and folio tags.
  // One immutable vertex buffer; no extra context or post-processing.
  // R2294: independent depth excursion of the architectural environment.
  // Native panels, MAG and checkout retain their existing framing.
  // Equivalent to moving the camera along the room axis; no scaling trick.
  // R2613: stable shared architectural light at both scroll joins.
  // Local source colors remain untouched; only the permanent room's
  // illumination returns to its neutral cyan between chapter selections.
  const roomNeutralHue=Object.freeze([.56,.84,.96]);
  function roomLightingHue(scene,p){
    const amount=gateEase((p-.315)/.13)*(1-gateEase((p-.85)/.12));
    if(amount<=0)return roomNeutralHue;
    if(amount>=1)return scene.color;
    return [mix(roomNeutralHue[0],scene.color[0],amount),
      mix(roomNeutralHue[1],scene.color[1],amount),
      mix(roomNeutralHue[2],scene.color[2],amount)];
  }
  // R2624: finite optical response through existing shader/material inputs.
  // No added particles, draw calls, WebGL contexts or perpetual RAF loops.
  function reactiveHue(hue,signal){
    const t=.16*clamp(signal);
    return t>0?[mix(hue[0],.72,t),mix(hue[1],.94,t),mix(hue[2],1,t)]:hue;
  }
  function reactiveRackPulse(pulse,signal){
    return pulse+(1-pulse)*.28*clamp(signal);
  }
  let reactionSignal=0,reactionTimer=0,reactionKey='',reactionOwner=null;
  let reactionEpoch=0;
  function clearArchiveReaction(render=false){
    if(reactionTimer)clearTimeout(reactionTimer);
    reactionTimer=0;reactionEpoch++;reactionOwner=null;reactionKey='';
    const changed=reactionSignal!==0;
    reactionSignal=0;
    if(root.dataset.fxRecoveryArchive==='active')setData(root,'fxArchiveReactionR2624','0.000');
    if(render&&changed)requestArchiveFrame();
  }
  function setArchiveReaction(owner){
    if(disposed||document.hidden||reduced.matches||!archiveActive||!current){clearArchiveReaction();return;}
    const key=current.s.key;
    if(reactionKey!==key){clearArchiveReaction();reactionKey=key;}
    if(owner===reactionOwner)return;
    reactionOwner=owner;
    if(reactionTimer)clearTimeout(reactionTimer);
    const epoch=++reactionEpoch,from=reactionSignal,to=owner?1:0;
    let step=0;
    const advance=()=>{
      reactionTimer=0;
      if(epoch!==reactionEpoch)return;
      if(disposed||document.hidden||reduced.matches||!archiveActive||current?.s.key!==key){clearArchiveReaction();return;}
      reactionSignal=mix(from,to,smooth(++step/4));
      if(root.dataset.fxRecoveryArchive==='active')setData(root,'fxArchiveReactionR2624',reactionSignal.toFixed(3));
      requestArchiveFrame();
      if(step<4)reactionTimer=setTimeout(advance,70);
    };
    advance();
  }
  function reactionTarget(node){
    if(!node||typeof node.closest!=='function')return null;
    const card=node.closest('.fx-mag-scene-hotspot-r2602,.fx-mag-chapter-title,.card,.price-card,article,.system-card');
    return card&&current?.s.cinemaPanel?.contains(card)?card:
      card===sceneHotspot&&!sceneHotspot?.hidden?card:null;
  }
  function onReactionEnter(event){
    const owner=reactionTarget(event.target);
    if(owner)setArchiveReaction(owner);
  }
  function onReactionLeave(event){
    if(!reactionOwner||reactionTarget(event.target)!==reactionOwner)return;
    const next=reactionTarget(event.relatedTarget);
    if(next!==reactionOwner)setArchiveReaction(next);
  }
  function releaseTouchReaction(event){if(event.pointerType!=='mouse')setArchiveReaction(null);}
  function roomDolly(scene,p,portrait){
    if(scene.key==='licensing')return 0;
    const t=clamp((p-.315)/.465);
    return (portrait?1.12:2.05)*Math.sin(Math.PI*t)**2;
  }
  // R2300: a bounded energy packet travels from the nearest bay to the
  // distant reactor, then settles during the existing native reading beat.
  // Driven only by document progress; reversing scroll reverses the wave.
  function roomEnergyTrack(scene,p,travel){
    if(scene.key==='licensing')return [-.4,0];
    const t=.65*clamp((p-.315)/.465)+.35*clamp(travel||0);
    const amplitude=smooth(t/.12)*(1-smooth((t-.86)/.14));
    return [mix(-.4,-12.7,t),amplitude];
  }
  // R2303: arrival at the terminal reactor triggers a reversible mechanical
  // charge cycle. No independent animation clock or idle frame requests.
  function roomCoreState(scene,p,travel){
    if(scene.key==='licensing')return [0,0];
    const t=.65*clamp((p-.315)/.465)+.35*clamp(travel||0);
    const charge=smooth((t-.48)/.34)*(1-smooth((t-.91)/.09));
    return [1.32*charge*Math.sin(Math.PI*t),charge];
  }
  function corridorRoomGeometry(){
    const cube=cubeGeometry();
    // R2557: 8 chamber sectors and 7 corridor bays, each with 8 edges.
    // Allocate the final vertex stream directly; retain the exact emission order.
    const sectorVertices=12+3+2*(cube.length/8)+6;
    const bayVertices=8*(6+2*(cube.length/8))+4*2*(cube.length/8);
    const data=new Float32Array((8*sectorVertices+7*bayVertices)*8);
    let cursor=0;
    const emit=(x,y,z,nx,ny,nz,material,tag)=>{
      if(cursor+8>data.length)throw new Error('Corridor mesh capacity exceeded');
      data[cursor++]=x;data[cursor++]=y;data[cursor++]=z;
      data[cursor++]=nx;data[cursor++]=ny;data[cursor++]=nz;
      data[cursor++]=material;data[cursor++]=tag;
    };
    const corners=[[-3.65,-1.62],[-2.65,-2.62],[2.65,-2.62],[3.65,-1.62],
      [3.65,1.62],[2.65,2.62],[-2.65,2.62],[-3.65,1.62]];
    const quad=(a,b,c,d,n,material)=>{
      for(const v of [a,b,c,a,c,d])emit(v[0],v[1],v[2],n[0],n[1],n[2],material,-1);
    };
    const solid=(center,size,angle,material)=>{
      const ca=Math.cos(angle),sa=Math.sin(angle);
      // R2555: cubeGeometry emits six consecutive vertices per face,
      // with the same normal. Transform that normal once per face.
      for(let face=0;face<cube.length;face+=48){
        const nx=cube[face+3]/size[0],ny=cube[face+4]/size[1],nz=cube[face+5]/size[2];
        const len=Math.hypot(nx,ny,nz);
        const tx=(nx*ca-ny*sa)/len,ty=(nx*sa+ny*ca)/len,tz=nz/len;
        for(let i=face;i<face+48;i+=8){
          const x=cube[i]*size[0],y=cube[i+1]*size[1];
          emit(center[0]+x*ca-y*sa,center[1]+x*sa+y*ca,center[2]+cube[i+2]*size[2],
            tx,ty,tz,material,-1);
        }
      }
    };
    // R2302: a recessed reactor chamber replaces the flat rear closure.
    // The widened intermediate cross-section is joined to a narrower rear
    // bulkhead. All surfaces and the reactor share the original room VBO.
    const sections=[[-13,1],[-15.1,1.12],[-18.4,.78]];
    const point=(edge,section)=>{
      const [z,s]=sections[section],p=corners[edge];
      return [p[0]*s,p[1]*s,z];
    };
    const normal=(a,b,c)=>{
      const u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]);
      const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);
      return n.map(x=>x/l);
    };
    for(let edge=0;edge<8;edge++){
      const next=(edge+1)%8;
      for(let section=0;section<2;section++){
        const a=point(edge,section),b=point(next,section),c=point(next,section+1),d=point(edge,section+1);
        quad(a,b,c,d,normal(a,b,c),.61);
      }
      for(const v of [[0,0,-18.4],point(edge,2),point(next,2)])emit(v[0],v[1],v[2],0,0,1,.12,-1);
      const angle=(edge+.5)*Math.PI/4,ca=Math.cos(angle),sa=Math.sin(angle);
      const radius=1.36,span=2*radius*Math.tan(Math.PI/8);
      solid([ca*radius,sa*radius,-15.65],[span+.04,.25,.48],angle+Math.PI/2,.64);
      // R2304: independent outer rotor behind the first ring.
      const outer=1.86;
      solid([ca*outer,sa*outer,-16.50],[2*outer*Math.tan(Math.PI/8)*.89,.18,.27],angle+Math.PI/2,.67);
      const p=[Math.cos(edge*Math.PI/4)*.69,Math.sin(edge*Math.PI/4)*.69,-16.05];
      const q=[Math.cos(next*Math.PI/4)*.69,Math.sin(next*Math.PI/4)*.69,-16.05];
      for(const tip of [[0,0,-15.32],[0,0,-16.78]]){
        const n=normal(p,q,tip);
        const facing=tip[2]>-16.05?n:n.map(x=>-x);
        for(const v of [p,q,tip])emit(v[0],v[1],v[2],facing[0],facing[1],facing[2],.93,-1);
      }
    }
    // R2556: every bay has the same eight cross-section edges.
    // Reuse their exact normals, lengths, midpoints and angles.
    const bayEdges=corners.map((a,edge)=>{
      const b=corners[(edge+1)%8],dx=b[0]-a[0],dy=b[1]-a[1];
      const length=Math.hypot(dx,dy),nx=-dy/length,ny=dx/length;
      const mx=(a[0]+b[0])*.5,my=(a[1]+b[1])*.5,angle=Math.atan2(dy,dx);
      return {a,b,dx,dy,length,nx,ny,mx,my,angle};
    });
    for(let bay=0;bay<7;bay++){
      const back=-13+bay*1.88,front=back+1.88;
      for(let edge=0;edge<8;edge++){
        const {a,b,dx,dy,length,nx,ny,mx,my,angle}=bayEdges[edge];
        quad([a[0],a[1],back],[b[0],b[1],back],[b[0],b[1],front],[a[0],a[1],front],[nx,ny,0],.14);
        // Recessed structural panel, solid bulkhead rib, flush light rail.
        solid([mx+nx*.036,my+ny*.036,(back+front)*.5],[length*.84,.055,1.50],angle,.25);
        solid([mx+nx*.115,my+ny*.115,front-.10],[length+.04,.34,.30],angle,.42);
        if(edge%2===0){
          solid([mx+nx*.125,my+ny*.125,(back+front)*.5],[.085,.045,1.36],angle,.85);
          // R2297: physical armored conduits staggered across adjacent bays.
          const side=bay%2===0?1:-1,shift=length*.28*side;
          solid([mx+nx*.155+dx/length*shift,my+ny*.155+dy/length*shift,(back+front)*.5],
            [.24,.21,1.48],angle,.53);
        }
      }
    }
    if(cursor!==data.length)throw new Error('Corridor mesh vertex count mismatch');
    return data;
  }
  function panelGeometry(detail,flat=false){
    // R2335: the analytical planar shadow only needs its four UV corners.
    const u=flat?1:detail?20:10,v=flat?1:detail?16:9;
    // R2554: retain the exact non-indexed triangle order and float32
    // conversion while avoiding per-vertex arrays and growable streams.
    const data=new Float32Array(u*v*6*8);
    const columns=Array.from({length:u+1},(_,x)=>{const p=x/u;return [(p-.5)*1.55,p];});
    const rows=Array.from({length:v+1},(_,y)=>{const p=y/v;return [(p-.5)*1.06,p];});
    let i=0;
    const emit=(x,y)=>{
      const c=columns[x],r=rows[y];
      data[i++]=c[0];data[i++]=r[0];data[i++]=0;
      data[i++]=0;data[i++]=0;data[i++]=1;
      data[i++]=c[1];data[i++]=r[1];
    };
    for(let y=0;y<v;y++)for(let x=0;x<u;x++){
      emit(x,y);emit(x+1,y);emit(x+1,y+1);
      emit(x,y);emit(x+1,y+1);emit(x,y+1);
    }
    return data;
  }
  // R2335: strand offsets only affect Y. Share X/Z and the identical
  // photonic envelope across all parallel strands, preserving draw order.
  function filamentSamples(from,to,side,segments,alpha,transmission){
    const bezier=(a,b,d,e,t)=>{
      const q=1-t;
      return q*q*q*a+3*q*q*t*b+3*q*t*t*d+t*t*t*e;
    };
    return Array.from({length:segments+1},(_,k)=>{
      const t=k/segments;
      return {t,x:bezier(from[0],from[0]+side*.38,to[0]-side*.32,to[0],t),
        z:bezier(from[2],from[2]+.33,to[2]-.39,to[2],t),
        opacity:alpha*(.18+.19*Math.sin(Math.PI*t)+.42*transmission[1]*(1-smooth(Math.abs(t-transmission[0])/.34)))};
    });
  }
  // R2336: one immutable, closed optical conduit with smooth radial
  // normals. Local Z is the segment axis; radius is one half unit.
  function filamentTubeGeometry(sides=8){
    // R2680: one radial basis per side and a directly written immutable stream.
    // Keep every original triangle, winding, signed zero, normal and UV.
    const data=new Float32Array(sides*12*8);
    const radial=Array.from({length:sides},(_,i)=>{
      const a=2*Math.PI*i/sides;
      return [Math.cos(a),Math.sin(a)];
    });
    let cursor=0;
    const ring=(i,z,cap=0)=>{
      const [x,y]=radial[i%sides];
      data[cursor++]=x*.5;data[cursor++]=y*.5;data[cursor++]=z;
      data[cursor++]=cap?0:x;data[cursor++]=cap?0:y;data[cursor++]=cap;
      data[cursor++]=0;data[cursor++]=0;
    };
    const center=z=>{
      data[cursor++]=0;data[cursor++]=0;data[cursor++]=z;
      data[cursor++]=0;data[cursor++]=0;data[cursor++]=Math.sign(z);
      data[cursor++]=0;data[cursor++]=0;
    };
    for(let i=0;i<sides;i++){
      ring(i,-.5);ring(i+1,-.5);ring(i+1,.5);
      ring(i,-.5);ring(i+1,.5);ring(i,.5);
      center(-.5);ring(i+1,-.5,-1);ring(i,-.5,-1);
      center(.5);ring(i,.5,1);ring(i+1,.5,1);
    }
    if(cursor!==data.length)throw Error('Optical conduit vertex count mismatch');
    return data;
  }
  function filamentPose(prev,point,thickness){
    const dx=point[0]-prev[0],dy=point[1]-prev[1],dz=point[2]-prev[2];
    const dist=Math.hypot(dx,dy,dz);
    // Tiny seam overlap, bounded by both diameter and segment length.
    const overlap=Math.min(thickness*.60,dist*.10);
    return {midpoint:prev.map((v,i)=>(v+point[i])*.5),
      length:Math.max(dist+overlap,.012),
      rotation:Math.atan2(dx,dz),tilt:-Math.atan2(dy,Math.hypot(dx,dz))};
  }
  function filamentStrandOffset(strand,strands){return (strand-(strands-1)*.5)*.073;}
  // R2494: paired spatial energy waves, reversible with scroll, fixed endpoints.
  function filamentWave(t,phase,strand,strands){
    const envelope=Math.sin(Math.PI*t)**2;
    const angle=2*Math.PI*(t*1.25-phase)+(strands>1?strand*2*Math.PI/strands:0);
    return [Math.sin(angle)*.095*envelope,Math.cos(angle)*.065*envelope];
  }
  // R2497: build paired 3D strands around the physical transfer axis.
  // The helix opens from the MAG and converges on the same native folio.
  // Its phase is driven by document progress, never a competing RAF clock.
  function transferHelix(from,to,t,phase,strand,basis=transferHelixBasis(from,to)){
    const {u,v}=basis;
    const radius=.145*Math.sin(Math.PI*t)**2;
    const angle=2*Math.PI*(t*1.25-phase)+strand*Math.PI;
    const c=Math.cos(angle),sn=Math.sin(angle);
    return from.map((x,j)=>x+(to[j]-x)*t+radius*(u[j]*c+v[j]*sn));
  }
  // R2565: one exact axis basis per transfer frame, shared by both strands
  // and all four bridges. Never retain it across endpoints or scroll frames.
  function transferHelixBasis(from,to){
    const dx=to[0]-from[0],dy=to[1]-from[1],dz=to[2]-from[2];
    const length=Math.hypot(dx,dy,dz)||1;
    const axis=[dx/length,dy/length,dz/length];
    const horizontal=Math.hypot(axis[0],axis[2]);
    const u=horizontal>1e-6?[-axis[2]/horizontal,0,axis[0]/horizontal]:[1,0,0];
    const v=[axis[1]*u[2]-axis[2]*u[1],axis[2]*u[0]-axis[0]*u[2],axis[0]*u[1]-axis[1]*u[0]];
    return {u,v};
  }
  // R2498: an independent holographic DNA chamber, not a short transfer cable.
  // Three-dimensional opposite-phase strands, base bridges and orbital cage
  // share the existing instanced optical tube. Phase is absolute scroll state.
  function hologramChamber(center,phase,detail){
    const steps=detail?18:12,bridgeCount=detail?10:6;
    const point=(q,strand)=>{
      const a=2*Math.PI*(q*1.85+phase)+strand*Math.PI;
      return [center[0]+.48*Math.cos(a),center[1]+(q-.5)*1.94,center[2]+.48*Math.sin(a)];
    };
    const tube=(a,b,width,alpha)=>({pose:filamentPose(a,b,width),width,alpha});
    const batches=[];
    for(let strand=0;strand<2;strand++){
      const tubes=[];
      // R2569: retain exact endpoint arithmetic and seam samples; each
      // adjacent optical tube shares the same immutable endpoint.
      let previous=point(0,strand);
      for(let i=0;i<steps;i++){
        const next=point((i+1)/steps,strand);
        tubes.push(tube(previous,next,.043,.96));
        previous=next;
      }
      batches.push({hue:strand?[.72,.47,1]:[.58,.42,1],tubes});
    }
    const bridges=[];
    for(let i=1;i<=bridgeCount;i++){
      const q=i/(bridgeCount+1);
      bridges.push(tube(point(q,0),point(q,1),.023,.86));
    }
    batches.push({hue:[.72,.60,1],tubes:bridges});
    const sides=18;
    for(let ring=0;ring<2;ring++){
      const tilt=(ring?-.67:.67),r=1.10;
      const ringTubes=[];
      const orbit=q=>{
        const a=2*Math.PI*q+phase*.6,x=r*Math.cos(a),y=r*Math.sin(a);
        return [center[0]+x,center[1]+y*Math.cos(tilt),center[2]+y*Math.sin(tilt)];
      };
      let previous=orbit(0);
      for(let i=0;i<sides;i++){
        const next=orbit((i+1)/sides);
        ringTubes.push(tube(previous,next,.012,.60));
        previous=next;
      }
      batches.push({hue:[.20,.83,1],tubes:ringTubes});
    }
    // R2500: a sparse spherical constellation, deterministic and depth-tested.
    // R2502: one constellation batch plus one physical system HUD. The HUD
    // replaces the second sparkle batch, preserving draw and instance budgets.
    const golden=Math.PI*(3-Math.sqrt(5));
    // R2506: retain the original one-batch constellation budget. Use
    // variable luminous particle sizes and a deterministic spherical distribution.
    const groups=1,total=18;
    for(let group=0;group<groups;group++){
      const sparks=[];
      for(let j=0;j<18;j++){
        const i=group*18+j,y=1-2*(i+.5)/total,r=Math.sqrt(Math.max(0,1-y*y)),a=i*golden+phase*1.2;
        const radius=1.10+.035*Math.sin(i*2.399);
        const p=[center[0]+radius*r*Math.cos(a),center[1]+radius*y,center[2]+radius*r*Math.sin(a)];
        const size=.012+.014*(.5+.5*Math.sin(i*7.19));
        sparks.push(tube(p,[p[0],p[1]+size,p[2]],size,.60+.30*Math.cos(a)**2));
      }
      batches.push({hue:[.25,.87,1],tubes:sparks,role:'constellation'});
    }
    const inward=center[0]<0?1:-1,z=center[2]+.40;
    const x0=center[0]+inward*.64,x1=center[0]+inward*.90,y0=center[1]-.36,y1=center[1]+.36;
    const hud=[
      tube([x0,y0,z],[x1,y0,z],.016,.78),tube([x1,y0,z],[x1,y1,z],.016,.78),
      tube([x1,y1,z],[x0,y1,z],.016,.78),tube([x0,y1,z],[x0,y0,z],.016,.78)
    ];
    const corner=.07;
    for(const [x,y,dx,dy] of [[x0,y0,inward,1],[x1,y0,-inward,1],[x1,y1,-inward,-1],[x0,y1,inward,-1]]){
      hud.push(tube([x,y,z+.012],[x+dx*corner,y,z+.012],.024,.94));
      hud.push(tube([x,y,z+.012],[x,y+dy*corner,z+.012],.024,.94));
    }
    for(let row=0;row<3;row++){
      const y=center[1]+.19-row*.19,pulse=.15+.055*(1+Math.sin(phase*4.2+row*1.7));
      hud.push(tube([x0+inward*.045,y,z+.018],[x0+inward*pulse,y,z+.018],.020,.86));
      hud.push(tube([x1-inward*.052,y-.055,z+.018],[x1-inward*.018,y-.055,z+.018],.030,.96));
    }
    batches.push({hue:[.16,.92,1],tubes:hud,role:'system-hud'});
    return batches;
  }
  // R2501: physical circular hologram projector, based on the 3.62s film frame.
  // One instanced submission replaces the rectangular pedestal; 18 slots max.
  function hologramProjector(center){
    const [x,y,z]=center,base=y-1.17;
    const tube=(a,b,width,alpha)=>({pose:filamentPose(a,b,width),width,alpha});
    const pieces=[
      tube([x,base-.18,z],[x,base-.04,z],1.66,.58),
      tube([x,base-.04,z],[x,base+.045,z],1.18,1)
    ];
    const sides=16,radius=.84;
    const point=i=>[x+radius*Math.cos(i*2*Math.PI/sides),base+.015,z+radius*Math.sin(i*2*Math.PI/sides)];
    let previous=point(0);
    for(let i=0;i<sides;i++){
      const next=point(i+1);
      pieces.push(tube(previous,next,.035,.85));
      previous=next;
    }
    return pieces;
  }
  // R2507: bounded, renderer-local exact geometry cache. Camera, opacity
  // and uniforms remain live; neither the scroll phase nor position is rounded.
  function hologramGeometryCache(){
    let center=null,phase=null,detail=null,batches=null,projector=null;
    return {
      get(x,y,z,nextPhase,nextDetail){
        const moved=!center||center[0]!==x||center[1]!==y||center[2]!==z;
        if(moved){
          center=[x,y,z];
          projector=hologramProjector(center);
        }
        if(moved||phase!==nextPhase||detail!==nextDetail||!batches){
          batches=hologramChamber(center,nextPhase,nextDetail);
          phase=nextPhase;detail=nextDetail;
        }
        return {batches,projector};
      },
      clear(){center=phase=detail=batches=projector=null;}
    };
  }
  // Finite optical envelope: no particles at chapter joins or over checkout.
  function particleField(scene,p,travel,signal,enabled){
    if(!enabled||scene.key==='licensing')return [0,0,0];
    const weight=cameraApproach(p);
    if(weight<=0)return [0,0,0];
    return [p*3+clamp(travel)*1.5,clamp(signal),weight*.58];
  }
  class MAGScene {
    constructor(gl){
      this.gl=gl;
      const previousBuffer=gl.getParameter(gl.ARRAY_BUFFER_BINDING);
      const previousVao=gl.getParameter(gl.VERTEX_ARRAY_BINDING);
      this.meshVaos=new Map();
      const allocated=[];
      const allocate=data=>{const mesh=this.buffer(data);allocated.push(mesh);return mesh;};
      this.program=null;
      // Construct only when a real frame needs a camera; GPU allocation is independent.
      this.physicalCamera=null;
      try{
        this.program=this.programFor(gl);
        this.box=allocate(cubeGeometry());
        this.reactor=allocate(reactorGeometry());
        this.room=allocate(corridorRoomGeometry());
        this.panelDetail=quality==='high';
        this.panel=allocate(panelGeometry(this.panelDetail));
        this.shadowPanel=allocate(panelGeometry(false,true));
        this.filament=allocate(filamentTubeGeometry());
        this.filamentPositions=new Float32Array(18*4);
        this.filamentTransforms=new Float32Array(18*4);
        // R2508: no hologram allocation until the first actual rotor draw.
        this.hologramGeometry=null;
        this.uniform={};
        for(const name of ['uOffset','uScale','uColor','uCamera','uRotation','uTilt','uBend','uOpacity','uPanel','uFiber','uAspect','uMobile','uShadow','uReactorRingScale','uReactorRingVisibility','uReactorAxisX','uReactorAxisY','uReactorOpening','uArchiveCameraAngles','uRoomEnergy','uRoomCoreState','uVolumeDetail','uParticleField','uTypeTransfer','uSourcePanelOpacity','uInstanced','uFilamentPositions[0]','uFilamentTransforms[0]']){
          this.uniform[name]=gl.getUniformLocation(this.program,name);
        }
        // R2355: immutable per-mesh VAOs; R2552: one rollback owner for
        // every allocation, including failures before VAO creation.
        for(const mesh of [this.box,this.reactor,this.room,this.panel,this.shadowPanel,this.filament]){
          const vao=gl.createVertexArray();
          if(!vao)throw new Error('VAO unavailable');
          this.meshVaos.set(mesh,vao);
          gl.bindVertexArray(vao);
          gl.bindBuffer(gl.ARRAY_BUFFER,mesh.buffer);
          gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,32,0);
          gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,32,12);
          gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,2,gl.FLOAT,false,32,24);
        }
      }catch(error){
        for(const vao of this.meshVaos.values())gl.deleteVertexArray(vao);
        this.meshVaos.clear();
        for(const mesh of allocated)gl.deleteBuffer(mesh.buffer);
        if(this.program)gl.deleteProgram(this.program);
        throw error;
      }finally{
        gl.bindVertexArray(previousVao);
        gl.bindBuffer(gl.ARRAY_BUFFER,previousBuffer);
      }
      this.boundMesh=null;
      this.attributeSetups=0;
      this.drawCalls=0;
      this.scalarCache=new Map();
      this.vectorCache=new Map();
      this.vectorWrites=0;this.vectorSkips=0;
      this.scalarWrites=0;
      this.scalarSkips=0;
    }
    scalar(name,value){
      if(this.scalarCache.get(name)===value){this.scalarSkips++;return;}
      this.gl.uniform1f(this.uniform[name],value);
      this.scalarCache.set(name,value);
      this.scalarWrites++;
    }
    // R2652: exact vec2 state owned by the private linked program.
    vector2(name,x,y){
      const previous=this.vectorCache.get(name);
      if(previous&&Object.is(previous[0],x)&&Object.is(previous[1],y)){
        this.vectorSkips++;return;
      }
      this.gl.uniform2f(this.uniform[name],x,y);
      if(previous){previous[0]=x;previous[1]=y;}
      else this.vectorCache.set(name,[x,y]);
      this.vectorWrites++;
    }
    // R2334: exact component comparisons, not array identity. The cache
    // owns copies, so a mutated caller array cannot hide a real update.
    vector3(name,value){
      const previous=this.vectorCache.get(name);
      if(previous&&previous[0]===value[0]&&previous[1]===value[1]&&previous[2]===value[2]){
        this.vectorSkips++;return;
      }
      this.gl.uniform3fv(this.uniform[name],value);
      if(previous){previous[0]=value[0];previous[1]=value[1];previous[2]=value[2];}
      else this.vectorCache.set(name,[value[0],value[1],value[2]]);
      this.vectorWrites++;
    }
    programFor(gl){
      const vert=`#version 300 es
precision highp float;
in vec3 aPosition;in vec3 aNormal;in vec2 aUv;
uniform vec3 uOffset,uScale,uCamera,uArchiveCameraAngles;
uniform vec2 uRoomCoreState;
uniform vec3 uReactorRingScale,uReactorRingVisibility,uReactorAxisX,uReactorAxisY,uReactorOpening;
uniform float uRotation,uTilt,uBend,uAspect,uMobile,uInstanced;
uniform vec3 uParticleField;
uniform vec4 uFilamentPositions[18],uFilamentTransforms[18];
flat out float vInstanceOpacity;
out vec3 vNormal;out vec2 vUv;out float vViewDistance;out float vReactorVisibility;out float vReactorLight;out vec3 vReactorView;out vec3 vMaterialPosition;
vec3 archiveCameraRotate(vec3 v){
  float cy=cos(uArchiveCameraAngles.x),sy=sin(uArchiveCameraAngles.x);
  float cp=cos(uArchiveCameraAngles.y),sp=sin(uArchiveCameraAngles.y);
  float cr=cos(uArchiveCameraAngles.z),sr=sin(uArchiveCameraAngles.z);
  v=vec3(cy*v.x+sy*v.z,v.y,-sy*v.x+cy*v.z);
  v=vec3(v.x,cp*v.y-sp*v.z,sp*v.y+cp*v.z);
  return vec3(cr*v.x-sr*v.y,sr*v.x+cr*v.y,v.z);
}
void main(){
 vec3 p=aPosition*uScale;
 vec3 instanceOffset=uOffset;
 float instanceRotation=uRotation,instanceTilt=uTilt;
 vInstanceOpacity=1.0;
 if(uParticleField.z>0.0){
   // R2626: GPU-evaluated, deterministic particles in physical world space.
   // No CPU instance arrays or extra vertex buffer. Reuse closed tube mesh.
   float id=float(gl_InstanceID);
   float seed=fract(id*.61803398875+.19);
   float seed2=fract(id*.41421356237+.37);
   float theta=6.28318530718*seed+uParticleField.x*.82;
   float z=-1.1-9.6*fract(seed2+uParticleField.x*.055);
   float radius=1.30+1.35*seed2;
   float size=.012+.015*seed;
   p=aPosition*vec3(size,size,.035+.045*seed);
   instanceOffset=vec3(cos(theta)*radius,sin(theta)*radius*.56+.15*sin(theta*2.0+z),z);
   instanceRotation=theta*.45;
   instanceTilt=.35*sin(theta);
   // Continuous fade at wrap boundaries; particles cannot pop at the ends.
   float depthPhase=fract(seed2+uParticleField.x*.055);
   float edgeFade=smoothstep(0.0,.11,depthPhase)*(1.0-smoothstep(.89,1.0,depthPhase));
   vInstanceOpacity=uParticleField.z*edgeFade*(.32+.68*seed)*(1.0+.18*uParticleField.y);
 }else if(uInstanced>.5){
   vec4 position=uFilamentPositions[gl_InstanceID],transform=uFilamentTransforms[gl_InstanceID];
   p=aPosition*vec3(transform.x,transform.x,transform.y);
   instanceOffset=position.xyz;instanceRotation=transform.z;instanceTilt=transform.w;
   vInstanceOpacity=position.w;
 }
 // R2262: UV.y above 1 is reserved for the three real reactor bulkheads.
 // The nearest frame passes first, followed by two independently timed frames.
 bool reactor=aUv.y>1.5;
 bool room=aUv.y<-.5;
 bool core=room&&aUv.x>.90;
 bool rotor=room&&aUv.x>.63&&aUv.x<.69;
 vec3 coreNormal=aNormal;
 if(core){
   // R2303: rotate the actual faceted mesh around its own center and
   // apply a small uniform expansion. Normals follow the same rotation.
   float c=cos(uRoomCoreState.x),s=sin(uRoomCoreState.x);
   vec3 q=(p-vec3(0.0,0.0,-16.05))*(1.0+.12*uRoomCoreState.y);
   p=vec3(c*q.x+s*q.z,q.y,-s*q.x+c*q.z)+vec3(0.0,0.0,-16.05);
   coreNormal=vec3(c*aNormal.x+s*aNormal.z,aNormal.y,-s*aNormal.x+c*aNormal.z);
 }
 if(rotor){
   // Counter-rotating physical rings, sharing the same immutable room VBO.
   bool outer=aUv.x>.66;
   float a=uRoomCoreState.x*(outer?-1.40:1.75);
   float c=cos(a),s=sin(a);
   p.xy=mat2(c,s,-s,c)*p.xy;
   coreNormal.xy=mat2(c,s,-s,c)*aNormal.xy;
 }
 vReactorVisibility=1.0;
 vReactorLight=0.0;
 float ringScale=1.0;
 if(reactor){
   int ring=int(aUv.y-2.0);
   vec2 axis=vec2(uReactorAxisX[ring],uReactorAxisY[ring]);
   vReactorLight=smoothstep(.15,.96,dot(normalize(aPosition.xy),axis));
   ringScale=uReactorRingScale[ring];
   p.xy*=ringScale;
   // R2298: each machined segment and its guide are rigidly translated
   // together. The fractional ring tag stores a constant edge identity.
   float edge=floor(fract(aUv.y)*16.0+.5);
   float angle=(edge+.5)*.7853981634;
   vec2 radial=vec2(cos(angle),sin(angle));
   float delayed=smoothstep(.15*mod(edge,2.0),.85+.15*mod(edge,2.0),uReactorOpening[ring]);
   p.xy+=radial*(.48*delayed);
   p.z-=.32*delayed*(.65+.35*mod(edge,2.0));
   vReactorVisibility=uReactorRingVisibility[ring];
 }
 // Planar geometry has no bend: avoid the trigonometric calculation.
 float bendX=0.0;
 float sinY=0.0;
 if(uBend!=0.0){
   bendX=2.0*aUv.x-1.0;
   sinY=sin(3.14159265*aUv.y);
   p.z+=uBend*bendX*bendX*sinY;
 }
 // Analytic differential normal of the *actual* curved glass membrane:
 // previous lighting used the flat sheet normal after bending vertices.
 // Derivatives divide by physical mesh width/height, so reflections stay
 // stable through the eight different extraction and flattening paths.
 vec3 localNormal=coreNormal;
 // Inverse transpose of the expanding gate's nonuniform world scale.
 // Bevels must not keep the unexpanded face normal as they fly past.
 if(reactor)localNormal=normalize(vec3(aNormal.xy/ringScale,aNormal.z));
 if(abs(uBend)>.00001){
   float dzdx=4.0*uBend*bendX*sinY/max(.001,1.55*uScale.x);
   float dzdy=3.14159265*uBend*bendX*bendX*cos(3.14159265*aUv.y)
              /max(.001,1.06*uScale.y);
   localNormal=normalize(vec3(-dzdx,-dzdy,1.0));
 }
 float st=sin(instanceTilt),ct=cos(instanceTilt);
 p=vec3(p.x,ct*p.y-st*p.z,st*p.y+ct*p.z);
 float s=sin(instanceRotation),c=cos(instanceRotation);
 p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z)+instanceOffset-uCamera;
 // The projection's eye sits at z=6.2 in this camera-relative space.
 // Capture the physical view ray before the portrait framing adjustment.
 // R2354: every reflective solid uses the physical eye, not a fixed view vector.
 vReactorView=room?aPosition:vec3(0.0,0.0,6.2)-p;
 if(core)vReactorView=p-uOffset+uCamera;
 if(rotor)vReactorView=p-uOffset+uCamera;
 // Rotate the room/gate geometry about the physical optical center.
 // World-space normals and light rays remain unrotated, so highlights
 // stay attached to the materials rather than moving with the camera.
 if(room||reactor){
   vec3 eye=vec3(0.0,0.0,6.2);
   p=archiveCameraRotate(p-eye)+eye;
 }
 // Portrait atlas projection: make every physical shelf AND the flexible
 // panel visible in the mobile archive instead of clipping at the sides.
 if(uMobile>.5){
   if(room){p.x*=.58;p.y=p.y*.80-.18;}
    else if(reactor){p.x*=.58;p.y=p.y*.80-.18;}
   else{p.x*=.34;p.y=p.y*.63-.18;}
 }
 float d=max(2.4,6.2-p.z);
 vViewDistance=d;
 // R2035: canonical MAG uses NDC depth close to zero. The old background
 // projection produced negative NDC z for far rack rails, incorrectly placing
 // long horizontal strips in FRONT of the original MAG on desktop and mobile.
 // Keep shelves behind the existing 3D core, while the retrieved sheet alone
 // can approach the audience. No renderer/canvas/geometry replacement.
 float opticalDepth=room?(.56+.37*clamp((4.0-p.z)/24.5,0.0,1.0)):clamp(.33-.15*p.z,-.16,.86);
 gl_Position=vec4(p.x*3.3/max(0.6,uAspect),p.y*3.3,opticalDepth*d,d);
 vec3 n=vec3(localNormal.x,ct*localNormal.y-st*localNormal.z,st*localNormal.y+ct*localNormal.z);
 vNormal=vec3(c*n.x+s*n.z,n.y,-s*n.x+c*n.z);
 vUv=aUv;
 vMaterialPosition=aPosition;
}`;
      const frag=`#version 300 es
precision highp float;
in vec3 vNormal;in vec2 vUv;in float vViewDistance;in float vReactorVisibility;in float vReactorLight;in vec3 vReactorView;in vec3 vMaterialPosition;
uniform vec3 uColor,uCamera,uOffset,uParticleField;uniform vec2 uRoomEnergy,uRoomCoreState,uTypeTransfer;uniform float uOpacity,uPanel,uFiber,uShadow,uMobile,uSourcePanelOpacity,uVolumeDetail;
flat in float vInstanceOpacity;
out vec4 outColor;
// R2296: integrate finite illuminated fog volumes along the camera ray.
// The intersection stops at the room surface; no screen-space overlay,
// ray-marching loop, extra framebuffer or extra draw. The native MAG
// retains its original foreground depth and material.
float roomVolumeLength(vec3 origin,vec3 ray,vec3 center,vec3 invRadius){
  vec3 o=(origin-center)*invRadius;
  vec3 d=ray*invRadius;
  float a=max(dot(d,d),.000001);
  float b=dot(o,d);
  float c=dot(o,o)-1.0;
  float disc=b*b-a*c;
  if(disc<=0.0)return 0.0;
  float h=sqrt(disc);
  float enter=max(0.0,(-b-h)/a);
  float leave=min(1.0,(-b+h)/a);
  float path=max(0.0,leave-enter)*length(ray);
  // R2625: integrate a bounded, world-space heterogeneous density field.
  // Four midpoint samples in the clipped volume, not screen-space noise.
  // Low-power/mobile retains the previous analytic homogeneous integral.
  if(uVolumeDetail<.5||path<=0.0)return path;
  float density=0.0;
  for(int i=0;i<4;i++){
    float t=mix(enter,leave,(float(i)+.5)*.25);
    vec3 p=origin+ray*t;
    float broad=sin(dot(p,vec3(2.1,1.3,1.7)));
    float filament=sin(dot(p,vec3(-3.7,2.4,1.1))+broad*.8);
    density+=1.0+.19*broad+.11*filament;
  }
  return path*density*.25;
}
void main(){
 if(uParticleField.z>0.0){
   // Emissive physical particle, depth-tested by the existing MAG context.
   float rim=1.0-abs(dot(normalize(vNormal+vec3(.0001)),normalize(vReactorView+vec3(.0001))));
   vec3 tint=mix(vec3(.25,.68,.91),vec3(.80,.96,1.0),.35+.40*rim);
   outColor=vec4(tint,clamp(vInstanceOpacity*(.70+.30*rim),0.0,1.0));
   return;
 }
 if(uShadow>.5){
   // Soft analytical contact penumbra underneath the moving archive drawer.
   // No second depth buffer, post-process or fake bloom. Cost: one shared
   // panel mesh. This is a planar approximation, not shadow-map tracing.
   vec2 q=(vUv-vec2(.5))*vec2(2.1,2.5);
   float shadow=exp(-3.8*dot(q,q))*(1.0-smoothstep(.76,1.20,length(q)));
   outColor=vec4(vec3(.003,.010,.018),uOpacity*shadow*.65);
   return;
 }
 vec3 N=normalize(vNormal+vec3(.0001));
  // R2292: opaque architectural materials behind the canonical MAG.
  // Depth cues are from the physical vertices and view distance, not CSS.
  if(vUv.y<-.5){
    // R2294: each physical bay has a pool of light and a contact-shadow
    // envelope near its structural ribs. The lighting is object-space, not
    // a screen overlay, so it remains attached to the architecture.
    vec3 local=vReactorView;
    float bay=fract((local.z+13.0)/1.88);
    float seam=min(bay,1.0-bay);
    float contact=mix(.52,1.0,smoothstep(.04,.25,seam));
    float pool=1.0-smoothstep(.10,.49,abs(bay-.5));
    float distanceFog=smoothstep(7.5,19.5,vViewDistance);
    float key=.30+.70*max(0.0,dot(N,normalize(vec3(-.44,.68,.59))));
    float rib=step(.35,vUv.x);
    vec3 graphite=mix(vec3(.032,.060,.076),vec3(.13,.21,.25),rib)*key*contact;
    // R2300: the moving packet illuminates the actual physical panels,
    // conduits and inlaid light strips, with smooth spatial falloff.
    float packet=uRoomEnergy.y*(1.0-smoothstep(.22,1.45,abs(local.z-uRoomEnergy.x)));
    vec3 bounce=uColor*(.045+.15*pool+.19*packet)*(.48+.52*abs(N.y));
    // Broad reflection response on structural metal; no thin aliasing grids.
    // R2301: use the same physical eye for reflections and scattering.
    vec3 eye=uCamera-uOffset+vec3(0.0,0.0,6.2);
    vec3 V=normalize(eye-local);
    float grazing=1.0-abs(dot(N,V));
    // R2480: restrained Fresnel response on structural ribs, preserving dark seams.
    float rimResponse=grazing*grazing*(.65+.35*grazing);
    vec3 metal=vec3(.12,.17,.22)*rib*rimResponse*contact;
    vec3 tint=graphite+(bounce+metal)*(1.0-distanceFog*.75);
    // R2426: broad photographic reflection on the actual architectural ribs.
    // Keep dark contact seams, and attenuate distant reflections before fog.
    vec3 roomReflection=reflect(-V,N);
    float overheadStudio=smoothstep(.35,.91,dot(roomReflection,vec3(-.6,.8,0.0)));
    float sideStudio=smoothstep(.40,.94,dot(roomReflection,vec3(.8,0.0,.6)));
    vec3 ribStudio=(vec3(.16,.25,.32)*overheadStudio+vec3(.24,.16,.10)*sideStudio)
      *rib*contact*(.32+.68*grazing*grazing)*(1.0-.80*distanceFog);
    tint+=ribStudio/(vec3(1.0)+ribStudio);
    // R2466: distinguish the actual architectural planes with a wider
    // photographic lighting ratio. Floor stays dark; shoulders and rib
    // edges receive a warm/cool reflected accent without neon overlays.
    float upperPlane=clamp(local.y*.23+.5,0.0,1.0);
    float sidePlane=abs(N.x);
    float wallLight=(.76+.24*upperPlane)*(1.0-.65*distanceFog);
    float bayAccent=pool*(.24+.76*contact);
    tint*=.88+.20*upperPlane+.12*sidePlane;
    tint+=mix(vec3(.045,.079,.115),vec3(.105,.082,.054),upperPlane)
      *wallLight*bayAccent*(.36+.64*rib);
    tint+=vec3(.105,.153,.188)*overheadStudio*grazing
      *rib*contact*(1.0-.82*distanceFog);
    // R2297: machined panel seams with derivative-based detail attenuation.
    if(vUv.x>.20&&vUv.x<.30){
      float tangent=dot(local.xy,vec2(-N.y,N.x));
      float grooveCoord=tangent*1.35;
      float groove=abs(fract(grooveCoord+.5)-.5);
      float aa=max(fwidth(grooveCoord),.008);
      float detail=1.0-smoothstep(.04,.22,aa);
      float cut=(1.0-smoothstep(.018,.018+aa,groove))*detail;
      float machinedEdge=(1.0-smoothstep(.035,.035+aa,abs(groove-.065)))*detail;
      tint=tint*(1.0-.28*cut)+vec3(.055,.078,.095)*machinedEdge*key;
    }
    if(vUv.x>.50&&vUv.x<.60){
      float strip=smoothstep(.40,.97,dot(roomReflection,vec3(-.6,.8,0.0)));
      tint=vec3(.075,.104,.128)*(.55+.45*key)+bounce*.75
        +vec3(.22,.31,.38)*strip*(1.0-distanceFog*.65);
    }
    // R2493: cyan practical lights and energy-coupled wall wash in the actual 3D corridor.
    vec3 practical=mix(vec3(.18,.84,1.0),uColor,.13);
    tint+=practical*(.075+.13*packet)*pool*contact*(1.0-.78*distanceFog)*(.40+.60*sidePlane);
    vec3 lamp=mix(practical*(.80+.20*(1.0-distanceFog)),vec3(.75,.95,1.0),.30+.55*packet);
    vec3 material=mix(tint,lamp,step(.70,vUv.x));
    // R2505: inlaid circuit material on the original physical room mesh.
    // The lines follow local X/Z, not viewport pixels. Derivative AA prevents
    // subpixel flicker during the dolly; no additional geometry or draw.
    if(vUv.x<.31 && N.y>.95 && local.y< -2.45){
      float x=abs(local.x),z=bay*1.88;
      float aa=max(max(fwidth(local.x),fwidth(local.z)),.002);
      float bus=abs(x-1.34);
      float branch=min(max(abs(z-.46),max(1.34-x,x-2.42)),
                       max(abs(z-1.40),max(.54-x,x-1.34)));
      float ends=min(max(abs(x-2.42),max(.02-z,z-.46)),
                     max(abs(x-.54),max(1.40-z,z-1.86)));
      float d=min(bus,min(branch,ends));
      float coverage=(1.0-smoothstep(.017,.017+aa,d))*(1.0-smoothstep(.06,.22,aa));
      float halo=(1.0-smoothstep(.025,.11+aa,d))*.22;
      vec3 trace=mix(vec3(.04,.54,.73),vec3(.55,.94,1.0),.42+.40*packet);
      material=mix(material+trace*halo,trace,coverage);
    }
    // R2506: cyan circuit traces on the physical side panels, as in the
    // reference's hologram chamber. Same immutable room mesh and draw call.
    if(vUv.x<.31 && abs(N.x)>.70 && abs(local.y)<1.70){
      float y=local.y,z=bay*1.88;
      float aa=max(max(fwidth(local.y),fwidth(local.z)),.002);
      float bus=min(abs(y-.90),abs(y+.86));
      float riser=max(abs(z-.39),max(-.22-y,y-.90));
      float spur=max(abs(y+.22),max(.39-z,z-1.10));
      float elbow=max(abs(z-1.10),max(-.86-y,y+.22));
      float d=min(bus,min(riser,min(spur,elbow)));
      float dotD=min(length(vec2(y+.22,z-.39)),length(vec2(y+.86,z-1.10)));
      float mask=1.0-smoothstep(.018,.018+aa,d);
      float node=1.0-smoothstep(.040,.040+aa,dotD);
      float fade=1.0-smoothstep(.055,.20,aa);
      vec3 trace=mix(vec3(.025,.39,.53),vec3(.48,.94,1.0),.48+.38*packet);
      material=mix(material+trace*(1.0-smoothstep(.025,.09+aa,d))*.16,trace,max(mask,node)*fade);
    }
    // Suspended light appearance on the existing ceiling panels.
    if(vUv.x<.31 && N.y<-.95 && local.y>2.45){
      float dx=max(0.0,abs(abs(local.x)-1.96)-.41);
      float dz=abs(bay-.5)*1.88;
      float aa=max(fwidth(local.z),.003);
      float lampMask=(1.0-smoothstep(.034,.034+aa,max(dx,dz)))*(1.0-smoothstep(.09,.28,aa));
      material=mix(material,lamp,lampMask);
    }
    // The terminal chamber has a separate alloy and a faceted luminous
    // receiver. Its light is depth-tested, not a floating HUD element.
    if(vUv.x>.60&&vUv.x<.70){
      float rim=1.0-abs(dot(N,V));
      material=vec3(.055,.085,.12)*key+uColor*(.12+.23*rim*rim);
      if(vUv.x>.63&&vUv.x<.69){
        // Illumination travels around the machined rotor as charge builds.
        vec2 axis=vec2(cos(uRoomCoreState.x*3.0),sin(uRoomCoreState.x*3.0));
        float sweep=smoothstep(.15,.96,dot(normalize(local.xy),axis));
        float hot=uRoomCoreState.y*sweep;
        material+=mix(uColor,vec3(.64,.86,1.0),.35)*(.12+.48*hot);
      }
    }
    if(vUv.x>.90){
      float facet=.48+.52*abs(dot(N,normalize(vec3(.32,.68,.66))));
      material=mix(uColor,vec3(.76,.92,1.0),.55)*facet*(1.0+.52*uRoomCoreState.y);
    }
    // Beer-Lambert transmission through two finite, elongated light pools.
    // These are analytic single-scattering approximations, not a path tracer.
    // R2301: a pair of finite fog lobes follow the same object-space
    // energy packet as the physical conduits. At rest they return smoothly
    // to the original stationary pools. No extra ray intersection.
    vec3 ray=local-eye;
    float energy=clamp(uRoomEnergy.y,0.0,1.0);
    float waveZ=clamp(uRoomEnergy.x,-12.7,-.4);
    vec3 primaryCenter=vec3(-1.72,.80,mix(-3.6,waveZ,energy));
    vec3 secondaryCenter=vec3(1.85,.85,mix(-7.2,clamp(waveZ-1.10,-12.7,-.4),energy));
    float path=roomVolumeLength(eye,ray,primaryCenter,vec3(1.45,.52,.65));
    if(uMobile<.5)path+=.80*roomVolumeLength(eye,ray,secondaryCenter,vec3(1.55,.50,.60));
    float scatter=1.0-exp(-.20*path);
    float fogMix=distanceFog*(vUv.x>.90?mix(.42,.18,uRoomCoreState.y):.76);
    vec3 surface=mix(material,vec3(.013,.029,.045),fogMix);
    surface=surface/(vec3(1.0)+max(vec3(0.0),surface-vec3(1.0)));
    vec3 fogLight=mix(vec3(.10,.31,.38),uColor,.29);
    vec3 activeLight=mix(uColor,vec3(.54,.79,.96),.55);
    fogLight=mix(fogLight,activeLight,energy*.52);
    // R2427: bounded directional single scattering. Reuse the existing
    // camera ray and finite volume integral; no extra intersections or pass.
    // A broad forward lobe gives the lit mist depth as the camera travels.
    float fogAngle=clamp(dot(-V,vec3(.0,-.6,-.8)),-1.0,1.0);
    float fogForward=.5+.5*fogAngle;
    float fogPhase=.82+.36*fogForward*fogForward;
    float fogWeight=clamp(scatter*(.62+.14*energy)*fogPhase,0.0,1.0);
    outColor=vec4(mix(surface,fogLight,fogWeight),1.0);
    return;
  }
 bool reactor=vUv.y>1.5;
 vec3 V=normalize(vReactorView);
 vec3 L=normalize(vec3(-.38,.68,1.0));
 vec3 H=normalize(L+V);
 float ndl=max(.06,dot(N,L));
 float facing=clamp(dot(N,V),0.0,1.0);
 // The reactor guide is emissive, not a reflective metal surface.
 // This exactly preserves the final guide color and alpha from the full
 // material path, while bypassing unused GGX, Fresnel and atmosphere work.
 if(reactor&&vUv.x>=.6){
   vec3 emitter=uColor*(.56+.18*facing+.26*vReactorLight);
   float guideAlpha=uOpacity*.80*(.54+.36*ndl)*vReactorVisibility;
   outColor=vec4(emitter,clamp(guideAlpha,0.0,1.0));
   return;
 }
 float fresnel=pow(1.0-facing,5.0);
 // Normalized GGX microfacet reflection and Fresnel-Schlick form a
 // single physically coherent lighting response for the archival glass.
 // R2477: polished bevels and satin axial faces use distinct microfacet widths.
 float roughness=reactor?mix(.36,.24,4.0*abs(N.z)*(1.0-clamp(abs(N.z),0.0,1.0))):(uPanel>.5?.20:.44);
 float a2=roughness*roughness; a2*=a2;
 float ndh=max(.001,dot(N,H));
 float ndv=max(.001,dot(N,V));
 float denom=ndh*ndh*(a2-1.0)+1.0;
 float D=a2/(3.14159265*denom*denom+1e-5);
 float k=pow(roughness+1.0,2.0)*.125;
 float G=(ndl/(ndl*(1.0-k)+k))*(ndv/(ndv*(1.0-k)+k));
 float vh=max(0.0,dot(V,H));
 vec3 F0=reactor?vec3(.48,.53,.58):mix(vec3(.038),uColor*.22,uPanel>.5?.24:.08);
 vec3 F=F0+(1.0-F0)*pow(1.0-vh,5.0);
 vec3 specular=(D*G*F)/max(.02,4.0*ndl*ndv);
 float spec=clamp(dot(specular,vec3(.33)),0.0,1.0);
 vec3 base=mix(vec3(.025,.047,.060),uColor,uPanel>.5?.23:.18);
 vec3 col=base*(.27+.68*ndl)*(1.0-max(F.r,max(F.g,F.b)))+specular*.65+uColor*fresnel*.12;
 float a=uOpacity*(uPanel>.5?.68:.80);
 if(uPanel>.5){
   // Smooth glass-membrane edge, directional internal light guides and
   // antialiased micro-filaments; suppress high-frequency aliasing via fwidth.
   float edge=max(abs(vUv.x-.5)*2.0,abs(vUv.y-.5)*2.0);
   float edgeWidth=max(fwidth(edge)*1.35,.004);
   float rim=smoothstep(.972-edgeWidth,.972+edgeWidth,edge);
   float strand=abs(fract(vUv.x*68.0)-.5);
   float aa=max(fwidth(vUv.x*68.0)*.75,.028);
   float micro=(1.0-smoothstep(.012,.012+aa,strand))*(1.0-smoothstep(.12,.48,aa));
   float rail=abs(fract(vUv.y*13.0)-.5);
   float railAA=max(fwidth(vUv.y*13.0)*.6,.035);
   float guide=(1.0-smoothstep(.015,.015+railAA,rail))*(1.0-smoothstep(.12,.48,railAA))
             *smoothstep(.07,.13,vUv.x)*(1.0-smoothstep(.87,.93,vUv.x));
   col+=uColor*(rim*.31+guide*.060+micro*.037);
   // A broad photonic front travels across the actual curved membrane.
   // Only the retrieved sheet receives the nonzero transfer uniform.
   if(uTypeTransfer.y>.001){
     float front=1.0-smoothstep(.035,.22,abs(vUv.y-uTypeTransfer.x));
     col+=mix(uColor,vec3(.70,.91,1.0),.40)*front*uTypeTransfer.y*(.14+.24*guide);
     a+=front*uTypeTransfer.y*.06;
     // Eight broad, staggered cell bands assemble behind the optical front.
     // A smooth threshold avoids noisy subpixel flicker and never masks text.
     float band=floor(clamp(vUv.y,0.0,.9999)*8.0)/8.0;
     float assembled=smoothstep(band-.08,band+.15,uTypeTransfer.x);
     col+=uColor*assembled*uTypeTransfer.y*(.045+.085*rim);
   }
   col+=vec3(1.0,.98,.91)*spec*.11;
   a=mix(a,.91,rim);
   a+=fresnel*.045;
 }else if(uFiber>.5){
   // Energy threads are hairline solid 3D geometry, not additive 2D strokes.
   col=mix(uColor,vec3(.73,.91,.94),.15+spec*.29);
   a*=.54+.36*ndl;
 }
 // Monotonic, view-distance dependent atmospheric extinction unifies the
 // permanent rear racks into the same deep physical archive. The approaching
 // display and filament remain crisp; no second bloom/post-process pass.
 if(uPanel<.5 && uFiber<.5){
   float aerial=clamp((vViewDistance-5.4)*.095,0.0,.25);
   col=mix(col,vec3(.013,.029,.044),aerial);
 }
 // Restrict the optical boost to the gate; ordinary racks and MAG sheets
 // retain their exact material response. No full-screen flash or bloom.
 if(vUv.y>1.5){
   // Face the viewer with material contrast rather than making the entire
   // chamber glow. Constant per-primitive material tags, no extra texture.
   float guide=step(.6,vUv.x);
   // Controlled cool key and warm rim on the true bevel normals.
   float rimKey=max(0.0,dot(N,normalize(vec3(.72,-.31,.48))));
   // R2476: continuous distance extinction separates successive physical gates.
   float aerial=.32*(1.0-exp(-max(0.0,vViewDistance-3.5)*.16));
   // Soft shoulder keeps moving metallic highlights from clipping.
   vec3 reflection=specular/(vec3(1.0)+specular);
   vec3 titanium=vec3(.10,.15,.19)*(.42+.58*ndl)+reflection*.52;
   titanium+=vec3(.18,.15,.10)*rimKey*.30+uColor*fresnel*.14;
   titanium+=uColor*vReactorLight*.038;
    // R2291: analytic studio strip reflections on the actual chamfer normals.
    // Two broad reflection lobes, one cool and one warm, with a soft shoulder.
    // Unlike screen-space glow, the highlight travels with the metal and eye.
    vec3 reflected=reflect(-V,N);
    float strip=smoothstep(.55,.98,dot(reflected,vec3(-.6,.8,0.0)));
    float fill=smoothstep(.60,.99,dot(reflected,vec3(.8,0.0,.6)));
    float distanceFade=1.0-smoothstep(5.2,9.5,vViewDistance);
    vec3 studio=(vec3(.24,.38,.48)*strip+vec3(.42,.27,.15)*fill)
      *(.32+.68*fresnel)*(.48+.52*distanceFade);
    titanium+=studio/(vec3(1.0)+studio);
    // R2428: distinguish the actual chamfer normals from broad axial faces.
    // Intermediate axial normals identify the bevel, without changing mesh
    // topology or the separately tagged emissive guide.
    float axialFace=clamp(abs(N.z),0.0,1.0);
    float chamferBand=4.0*axialFace*(1.0-axialFace);
    float edgePolish=chamferBand*(.35+.65*max(strip,fill));
    titanium*=1.0-.12*(1.0-axialFace)*(1.0-ndl)*(1.0-chamferBand);
    titanium+=vec3(.17,.22,.25)*edgePolish*(.40+.60*fresnel);
    // R2330: material-space satin finish on the physical gate bevel.
    // The footprint suppresses machining detail before it becomes subpixel.
    // No new geometry, render target, texture or screen-space overlay.
    if(uMobile<.5){
      float phase=dot(vMaterialPosition,vec3(43.0,61.0,17.0));
      float detail=1.0-smoothstep(.55,2.4,fwidth(phase));
      float satin=.5+.5*cos(phase);
      float bevelSheen=(.25+.75*rimKey)*(.15+.50*strip+.35*fill);
      titanium+=vec3(.11,.15,.17)*satin*detail*bevelSheen*.18;
      // Second broad reflection shoulder separates the chamfer from the face.
      float shoulder=pow(max(0.0,dot(N,normalize(vec3(.32,.54,.78)+V))),8.0);
      titanium+=vec3(.12,.17,.19)*shoulder*(.32+.68*fresnel);
    }
   vec3 emitter=uColor*(.56+.18*facing+.26*vReactorLight);
   col=mix(mix(titanium,vec3(.013,.029,.044),aerial),emitter,guide);
   a=mix(a*.96,a,guide)*vReactorVisibility;
 }
 // R2616: attenuate the complete optical result, including glass rim and Fresnel.
 outColor=vec4(col,clamp(a*vInstanceOpacity,0.0,1.0)*uSourcePanelOpacity);
}`;
      // R2552: own partially constructed shader/program objects until link succeeds.
      const shaders=[];
      let p=null,linked=false;
      const shader=(type,source)=>{
        const s=gl.createShader(type);
        if(!s)throw new Error('Shader unavailable');
        shaders.push(s);
        // R2647: submit both original shaders before synchronizing.
        // LINK_STATUS covers compilation failures; inspect logs only on error.
        gl.shaderSource(s,source);gl.compileShader(s);
        return s;
      };
      try{
        const v=shader(gl.VERTEX_SHADER,vert),f=shader(gl.FRAGMENT_SHADER,frag);
        p=gl.createProgram();
        if(!p)throw new Error('Program unavailable');
        gl.attachShader(p,v);gl.attachShader(p,f);
        gl.bindAttribLocation(p,0,'aPosition');gl.bindAttribLocation(p,1,'aNormal');gl.bindAttribLocation(p,2,'aUv');
        gl.linkProgram(p);
        if(!gl.getProgramParameter(p,gl.LINK_STATUS)){
          const logs=[gl.getProgramInfoLog(p),gl.getShaderInfoLog(v),gl.getShaderInfoLog(f)].filter(Boolean);
          throw new Error(logs.join(' | ')||'Archive shader link failed');
        }
        linked=true;return p;
      }finally{
        for(const s of shaders)gl.deleteShader(s);
        if(p&&!linked)gl.deleteProgram(p);
      }
    }
    buffer(data){
      const gl=this.gl,b=gl.createBuffer();
      if(!b)throw new Error('Buffer unavailable');
      try{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);return{buffer:b,count:data.length/8};}
      catch(error){gl.deleteBuffer(b);throw error;}
    }
    mesh(mesh,pos,size,color,rot=0,alpha=1,bend=0,cam=[0,0,0],fiber=false,tilt=0,shadow=false,vertexCount=mesh.count,instances=0){
      const gl=this.gl;
      if(this.boundMesh!==mesh){
        gl.bindVertexArray(this.meshVaos.get(mesh));
        this.scalar('uPanel',mesh===this.panel?1:0);
        this.boundMesh=mesh;
        this.attributeSetups++;
      }
      this.vector3('uOffset',pos);this.vector3('uScale',size);this.vector3('uColor',color);
      this.scalar('uRotation',rot);this.scalar('uTilt',tilt);
      this.scalar('uOpacity',alpha);
      this.scalar('uFiber',fiber?1:0);this.scalar('uBend',bend);
      this.scalar('uShadow',shadow?1:0);
      this.scalar('uInstanced',instances>0?1:0);
      if(instances>0)gl.drawArraysInstanced(gl.TRIANGLES,0,vertexCount,instances);
      else gl.drawArrays(gl.TRIANGLES,0,vertexCount);
      this.drawCalls++;
    }
    // R2337: one submission for up to 18 original closed optical segments.
    // Instance order is the original strand/segment order; alpha is flat
    // per instance, exactly like the previous uniform-controlled draw.
    packFilament(index,pose,thickness,opacity){
      const o=index*4,p=this.filamentPositions,t=this.filamentTransforms;
      p[o]=pose.midpoint[0];p[o+1]=pose.midpoint[1];p[o+2]=pose.midpoint[2];p[o+3]=opacity;
      t[o]=thickness;t[o+1]=pose.length;t[o+2]=pose.rotation;t[o+3]=pose.tilt;
    }
    drawFilaments(count,hue,cam){
      if(!count)return;
      const gl=this.gl;
      gl.uniform4fv(this.uniform['uFilamentPositions[0]'],this.filamentPositions);
      gl.uniform4fv(this.uniform['uFilamentTransforms[0]'],this.filamentTransforms);
      this.mesh(this.filament,[0,0,0],[1,1,1],hue,0,1,0,cam,true,0,false,this.filament.count,count);
    }
    render(frame){
      if(!current||!archiveActive||document.hidden)return;
      // Native glass remains the one rendered body in the private reading lane.
      // The original native folio and input handlers stay alive; only the
      // legacy decorative archive GPU world is suppressed in two safe scenes.
      const unifiedNative=(new URLSearchParams(location.search).get('fxUnifiedMag')==='1'||(root.dataset.fxUnifiedMagPolicy==='r2800'&&new URLSearchParams(location.search).get('fxUnifiedMag')!=='0'))&&!matchMedia('(pointer:coarse)').matches&&!mobile()&&!reduced.matches&&innerWidth>=1200&&root.dataset.fxArchiveDock==='active';
      if((root.dataset.fxRecoveryArchive==='active'&&!unifiedNative)||(unifiedNative&&current.s.key==='licensing')){
        setData(root,'fxArchiveRoomR2292','private-single-native-glass');
        setData(root,'fxArchiveRoomTrianglesR2292','0');
        setData(root,'fxArchiveReactionR2624',(reactionKey===current.s.key?reactionSignal:0).toFixed(3));
        hideSceneLeader();return;
      }
      const start=performance.now();
      const gl=this.gl,scene=current.s,p=current.progress,index=scene.index;
      const detail=quality==='high';
      if(detail!==this.panelDetail){
        // Switch VBO data in-place. No duplicate buffer, VAO, new context or
        // stale high-poly mesh when power-saving switches to lower detail.
        const vertices=panelGeometry(detail);
        gl.bindBuffer(gl.ARRAY_BUFFER,this.panel.buffer);
        gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);
        this.panel.count=vertices.length/8;
        this.panelDetail=detail;
      }
      if(root.dataset.fxArchivePanelTriangles!==String(this.panel.count/3))
        root.dataset.fxArchivePanelTriangles=String(this.panel.count/3);
      const pro=clamp(p),reveal=smooth((pro-.16)/.35),align=smooth((pro-.48)/.31),release=smooth((pro-.84)/.15);
      const travel=current.travel||0;
      const targetCamera=CameraDirector.forScene(scene,pro,travel);
      const physical=!mobile()&&!softwareMagRenderer()&&!reduced.matches&&root.dataset.fxReferenceMotionPaused!=='true';
      if(!this.physicalCamera)this.physicalCamera=new PhysicalCameraRig();
      const cam=this.physicalCamera.sample(targetCamera,frame.now,physical);
      syncRackProjection(scene,cam,frame.aspect);
      const limitedTransit=mobile()&&softwareMagRenderer();
      // The recovered crystal already supplies the mobile world. Do not
      // submit a second metallic room or gate behind its first live frame.
      // Keep the chamber fallback, source mechanics and commerce contract.
      const mobileWorld=mobile()&&scene.key!=='licensing'&&root.dataset.fxRecoveryNative==='ready'&&root.dataset.fxArchiveDock==='active';
      const referenceWorld=mobileWorld||unifiedNative||(!mobile()&&root.dataset.fxProjectedReady==='true'&&root.dataset.fxArchiveCinema==='active'&&innerWidth>=1200);
      const firstIngress=referenceWorld?null:reactorEntry(scene,entryTransitProgress(pro,current.travel,limitedTransit));
      const corridor=referenceWorld||firstIngress?null:corridorEntry(scene,corridorTransitProgress(scene,pro,current.travel,limitedTransit));
      const candidateIngress=firstIngress||corridor;
      const gateVertices=candidateIngress?reactorVisibleVertices(candidateIngress.progress,this.reactor.count):0;
      const ingress=gateVertices>0?candidateIngress:null;
      const transfer=reactorHandoff(scene,pro);
      const signal=reactionKey===scene.key?reactionSignal:0;
      setData(root,'fxArchiveReactionR2624',signal.toFixed(3));
      const hue=reactiveHue(scene.color,signal),metal=[.23,.32,.39],edge=[.56,.71,.77];
      gl.useProgram(this.program);this.boundMesh=null;
      // R2356: uniforms belong to this private linked program, not GL's
      // current program binding. Other native passes cannot invalidate
      // them. New MAGScene instances begin with empty caches.
      // Keep value snapshots across frames; reset only diagnostic counters.
      this.scalarWrites=0;this.scalarSkips=0;
      this.vectorWrites=0;this.vectorSkips=0;
      // Camera is identical for every primitive in this scene frame.
      this.vector3('uCamera',cam);
      this.vector3('uParticleField',[0,0,0]);
      this.vector2('uTypeTransfer',0,0);
      this.scalar('uSourcePanelOpacity',1);
      const orientation=passageOrientation(scene,pro,mobile());
      this.vector3('uArchiveCameraAngles',orientation);
      const energyTrack=roomEnergyTrack(scene,pro,travel);
      this.vector2('uRoomEnergy',energyTrack[0],energyTrack[1]);
      const coreState=roomCoreState(scene,pro,travel);
      if(scene.key!=='licensing'&&signal>0)coreState[1]=Math.max(coreState[1],.23*signal);
      this.vector2('uRoomCoreState',coreState[0],coreState[1]);
      setData(root,'fxArchiveLivingReactorR2303',coreState.map(x=>x.toFixed(3)).join(','));
      setData(root,'fxArchiveRotorsR2304',scene.key==='licensing'?'commerce-original':'two-counterrotating-physical-rings');
      setData(root,'fxArchiveEnergyR2300',energyTrack.map(x=>x.toFixed(3)).join(','));
      setData(root,'fxArchiveReactiveVolumeR2301',scene.key==='licensing'?'commerce-original':'energy-coupled-finite-scattering');
      setData(root,'fxArchiveCameraR2299',orientation.map(x=>x.toFixed(4)).join(','));
      this.scalar('uAspect',frame.aspect);
      this.scalar('uMobile',mobile()?1:0);
      const volumeDetail=physical&&quality==='high'?1:0;
      this.scalar('uVolumeDetail',volumeDetail);
      setData(root,'fxArchiveCameraPhysicsR2625',physical?'critically-damped-spring':'direct-scroll-fallback');
      setData(root,'fxArchiveVolumeFieldR2625',volumeDetail?'heterogeneous-four-sample-glsl':'analytic');
      if(ingress){
        const rings=reactorRingState(ingress.progress);
        this.vector3('uReactorRingScale',rings.scale);
        this.vector3('uReactorRingVisibility',rings.visibility);
        this.vector3('uReactorAxisX',rings.axisX);
        this.vector3('uReactorAxisY',rings.axisY);
        this.vector3('uReactorOpening',scene.key==='licensing'?[0,0,0]:rings.opening);
      }
      gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
      gl.enable(gl.DEPTH_TEST);gl.depthMask(false);gl.disable(gl.CULL_FACE);
      this.drawCalls=0;
      // Source-specific mechanics are attenuated on entry and return, not
      // teleported into view at full intensity when the reading line changes.
      // Architectural geometry below keeps its own stable opacity.
      let sourceOpacity=1;
      const box=(x,y,z,w,h,d,c=metal,rot=0,a=.8,fiber=false,tilt=0)=>
        this.mesh(this.box,[x,y,z],[w,h,d],c,rot,a*sourceOpacity*(unifiedNative?.24:1),0,cam,fiber,tilt);
      const plate=(x,y,z,w,h,c=hue,rot=0,a=1,bend=.2)=>
        this.mesh(this.panel,[x,y,z],[w,h,1],c,rot,a,bend,cam);
      const side=index%2?-1:1;
      const sx=side*2.4,sy=.12*Math.sin(index),sz=-.3;
      // One opaque, depth-tested room draw replaces the disconnected rails.
      // Keep commerce on its original rendering path, preserve MAG depth.
      if(scene.key!=='licensing'&&!referenceWorld){
        gl.disable(gl.BLEND);gl.depthMask(true);
        const roomZ=roomDolly(scene,pro,mobile());
        this.mesh(this.room,[0,0,roomZ],[1,1,1],roomLightingHue(scene,pro),0,1,0,cam);
        setData(root,'fxArchiveRoomDollyR2294',roomZ.toFixed(3));
        setData(root,'fxArchiveChamberR2302','recessed-faceted-energy-receiver');
        setData(root,'fxArchiveAlloyR2297','machined-panels-armored-conduits');
        setData(root,'fxArchiveVolumeR2296',mobile()?'one-analytic-light-volume':'two-analytic-light-volumes');
        gl.depthMask(false);gl.enable(gl.BLEND);
        setData(root,'fxArchiveRoomR2292','seven-bay-eight-sided-native-depth-shell');
        setData(root,'fxArchiveRoomTrianglesR2292',String(this.room.count/3));
      }else{
        setData(root,'fxArchiveRoomR2292',referenceWorld?'reference-space':'commerce-original');
        setData(root,'fxArchiveRoomTrianglesR2292','0');
        setData(root,'fxArchiveRoomDollyR2294','0.000');
        setData(root,'fxArchiveChamberR2302','commerce-original');
        setData(root,'fxArchiveAlloyR2297','commerce-original');
        setData(root,'fxArchiveVolumeR2296','commerce-original');
      }
      // The analytical contact penumbra follows the same reversible handoff
      // as its source. Zero-alpha shadows need no mesh submission.
      const contactAlpha=sourceContactShadow(scene,pro,Boolean(entryReactorHost&&scene.cinemaHost===entryReactorHost));
      if(contactAlpha>0)this.mesh(this.shadowPanel,[sx,sy-.74,-.72],[1.52,.37,1],[.06,.10,.14],
        0,contactAlpha,0,cam,false,0,true);
      // Shared deep archive architectural rails. Fixed in one world, not separate scene backgrounds.
      if(scene.key==='licensing')for(let k=-2;k<=2;k+=(quality==='low'?2:1)){
        const x=k*1.48;
        box(x,-1.60,-1.45,.042,2.65,.035,[.14,.23,.28],0,.24);
        box(x,1.34,-1.45,1.18,.045,.10,[.15,.31,.38],0,.19);
      }
      // Exchange one decorative rail for the batched gate, rather than
      // increasing the number of submitted draw calls on low-power devices.
      lastRenderedGate=Boolean(ingress&&ingress.alpha>.001);
      if(ingress&&ingress.alpha>.001){
        this.mesh(this.reactor,[0,0,ingress.z],[1,1,1],firstIngress?[.36,.73,.86]:hue,0,ingress.alpha,0,cam,true,0,false,gateVertices);
        // Count actual submitted gate geometry, not merely selected chapters.
        if(firstIngress)reactorProof.entryFrames++;
        else{reactorProof.corridorFrames++;reactorProof.chapters.add(scene.key);}
        reactorProof.peakAlpha=Math.max(reactorProof.peakAlpha,ingress.alpha);
      }
      setData(root,'fxArchiveReactorEntryR2261',firstIngress?'ingress':'clear');
      setData(root,'fxArchiveReactorPhaseR2262',firstIngress?(firstIngress.progress<.34?'approach':firstIngress.progress<.82?'traverse':'arrival'):'clear');
      setData(root,'fxArchiveCorridorR2265',corridor&&corridor.alpha>.001?scene.key:'clear');
      if(scene.key==='licensing')for(let k=0;k<3;k++){
        if(ingress&&ingress.alpha>.001&&k===1)continue;
        const y=-.95+k*.91;
        box(0,y,-1.15,7.2,.028,.065,[.18,.31,.38],0,.17);
      }
      // Eight architecturally fixed bays coexist in the SAME WebGL2 world.
      // In the previous release only the current source existed, making each
      // chapter feel like an abrupt environment replacement. A fixed
      // perforated atlas persists while exactly one bay animates its drawer.
      // Keep the hardware budget: 8 low-poly calls on mobile; 16 on desktop.
      const rackCount=Math.min(8,scenes.length),activation=rackActivation(pro);
      for(let rack=0;rack<rackCount;rack++){
        const side=rack%2===0?-1:1;
        const [rx,ry,rz]=archiveRackCenter(rack);
        const active=rack===index?activation:0;
        const rc=scenes[rack].color;
        const pulse=reactiveRackPulse(readingEnergy(travel,rack,rackCount),rack===index?signal:0);
        const strength=rackLightMix(active,pulse);
        const rackColor=strength>=1?rc:strength<=0?metal:[mix(metal[0],rc[0],strength),mix(metal[1],rc[1],strength),mix(metal[2],rc[2],strength)];
        box(rx,ry,rz,.90,.042,.18,rackColor,0,.19+.34*active+pulse*.29);
        // R2229: all eight actual source bays remain visible on every
        // renderer. Thin auxiliary struts cost eight extra GL draw calls
        // on SwiftShader but add almost no readable detail there. Keep
        // every strut on hardware-quality desktop MAG.
        if(!mobile()&&quality==='high'){
          const strutColor=active>=1?rc:active<=0?edge:[mix(edge[0],rc[0],active),mix(edge[1],rc[1],active),mix(edge[2],rc[2],active)];
          box(rx+side*.45,ry-.14,rz-.08,.032,.46,.10,strutColor,0,.13+.32*active);
        }
      }
      setData(root,'fxArchiveReadingTravelR2266',travel.toFixed(3));
      setData(root,'fxArchivePassageFlightR2289',scene.key==='licensing'?'checkout-static':'reversible-dolly');
      setData(root,'fxArchiveGateOpticsR2291','view-dependent-chamfer-studio-reflection');
      setData(root,'fxArchiveGateMechanicsR2298',ingress&&scene.key!=='licensing'?'24-rigid-retracting-segments':'clear');
      setData(root,'fxArchiveReactorSubmittedTrianglesR2279',String(lastRenderedGate?gateVertices/3:0));
      if(root.dataset.fxArchivePersistentRackCount!==String(rackCount))
        root.dataset.fxArchivePersistentRackCount=String(rackCount);
      if(root.dataset.fxArchiveWorldContinuity!=='persistent-one-world-r2044')
        root.dataset.fxArchiveWorldContinuity='persistent-one-world-r2044';
      // Only the selected bay moves; an arriving section gradually energizes
      // its own mechanisms. On reverse-scroll it settles back into storage.
      sourceOpacity=sourceHandoffOpacity(scene,pro,Boolean(entryReactorHost&&scene.cinemaHost===entryReactorHost));
      // Eight distinct physical retrieval sources; geometry and trajectories differ.
      if(scene.source!=='rotor')setData(root,'fxArchiveHologramR2498','clear');
      switch(scene.source){
        case 'left-shelf':
          for(let j=0;j<3;j++){box(-2.15+j*.26,-.17,-.15,.11,1.35,.19,metal,-.13*j,.63);}
          box(-2.30+.32*reveal,-.18,.05,.60,.055,.54,hue,.16,.8);break;
        case 'rotor':
          // The reference film visits a separate DNA instrument chamber.
          // Replace disconnected rack boxes with instanced physical batches
          // and a physical lit pedestal; do not allocate another GL context.
          if(typeof gl.drawArraysInstanced==='function'){
            // R2500: match the reference's left-of-centre, elevated chamber in portrait.
            const cx=mobile()?-.95:side*2.05,cy=mobile()?1.02:.08,cz=.54;
            const phase=pro*.75+travel*.65;
            if(!this.hologramGeometry)this.hologramGeometry=hologramGeometryCache();
            const {batches,projector}=this.hologramGeometry.get(cx,cy,cz,phase,detail);
            for(const batch of (quality==='high'?batches:batches.slice(0,5))){
              let count=0;
              for(const tube of batch.tubes)this.packFilament(count++,tube.pose,tube.width,tube.alpha*sourceOpacity);
              this.drawFilaments(count,batch.hue,cam);
            }
            // The concentric emitter and its cyan ring are world-space solids,
            // not a flat overlay. Reuse the same 18-instance upload and VAO.
            for(let i=0;i<projector.length;i++){
              const part=projector[i];
              this.packFilament(i,part.pose,part.width,part.alpha*sourceOpacity);
            }
            this.drawFilaments(projector.length,[.25,.87,1],cam);
            setData(root,'fxArchiveHologramR2498','paired-dna-orbital-cage-system-hud');
            setData(root,'fxArchiveVideoReferenceR2504','native-world-cyan-circuits-dna-particle-cage');
          }else{
            for(let j=0;j<5;j++){let t=j*Math.PI*.4+pro*1.7;box(sx+Math.sin(t)*.65,Math.cos(t)*.55,sz,.38,.045,.35,metal,t,.82);}
            box(sx,-.9,-.1,.12,2.3,.12,edge,pro*.35,.45);
            setData(root,'fxArchiveHologramR2498','rack-fallback');
          }
          break;
        case 'bottom-drawer':
          box(sx,-1.05,-.45,1.2,.48,.70,metal,.12,.75);
          box(sx,-.94+reveal*.46,.10,1.02,.035,.62,hue,-.08,.9);
          box(sx,-1.0+.43*reveal,.45,.76,.03,.08,edge,0,.83);break;
        case 'right-cell':
          for(let j=0;j<4;j++){let a=j*Math.PI*.5;box(sx+Math.cos(a)*.7,sy+Math.sin(a)*.7,sz,.95,.035,.055,hue,a,.59);}
          box(sx,sy,sz-.4,1.43,1.43,.025,[.18,.38,.47],pro*.24,.28);break;
        case 'sealed-vault':
          box(sx,sy,sz,1.52,1.54,.62,metal,0,.85);
          box(sx-.39-.41*reveal,sy,sz+.36,.64,1.33,.10,hue,0,.9);
          box(sx+.39+.41*reveal,sy,sz+.36,.64,1.33,.10,hue,0,.9);
          for(let j=0;j<3;j++)box(sx,sy-.43+j*.43,sz+.48,.97,.03,.05,edge,0,.8);break;
        case 'vertical-crystal':
          box(sx,sy+1.1-.5*reveal,sz,.9,2.2,.33,metal,pro*.43,.75);
          box(sx,sy+.18,sz+.28,.54,1.65,.03,hue,.16,.84);break;
        case 'inner-chamber':
          for(let j=0;j<12;j+=(quality==='low'?2:1)){const a=j*Math.PI/6+pro*.34;box(Math.cos(a)*.83,Math.sin(a)*.72,.08,.34,.038,.038,hue,a,.4);}
          box(0,0,.16,.40,.40,.40,edge,pro*.24,.5);break;
        case 'assembled':
          // Glass rim and Fresnel are added after uOpacity in the fragment
          // shader. Fade the entire optical output, not just its base alpha.
          if(sourceOpacity>0){
            this.scalar('uSourcePanelOpacity',sourceOpacity);
            for(let j=0;j<7;j+=(quality==='low'?2:1)){const a=j*Math.PI*2/7+pro*.30;plate(Math.cos(a)*1.9,Math.sin(a)*.95,-.3,.36,.57,hue,a*.12,.39,.1);}
          }
          break;
      }
      this.scalar('uSourcePanelOpacity',1);
      sourceOpacity=1;
      // Archive data sheet: bent in storage, follows distinct 3D paths, becomes flat
      // at hand-off. It never contains rasterised application text.
      const sourceX=scene.source==='inner-chamber'?0:sx;
      const phase=scene.source==='bottom-drawer'?-.85:scene.source==='vertical-crystal'?.78:0;
      const wave=scene.index%3===0?Math.sin(reveal*Math.PI)*.62:
        scene.index%3===1?-Math.sin(reveal*Math.PI)*.48:
        Math.sin(reveal*Math.PI*1.2)*.24;
      const y=mix(sy+phase,.05,align)+Math.sin(reveal*Math.PI)*.19;
      const z=mix(.18,2.30,align);
      // In unified desktop mode the real information folio occupies the
      // left reading lane; the persistent native MAG occupies the right.
      // Invert the canonical archive projection to keep the actual flexible
      // optical sheet behind that folio, not across the foreground MAG.
      const opticalX=(ndc,depth)=>cam[0]+ndc*Math.max(.6,frame.aspect)*Math.max(2.4,6.2-(depth-cam[2]))/3.3;
      const x=unifiedNative
        ? opticalX(mix(-.42-.15*Math.abs(Math.sin(index)), -.52,align)+wave*.10*(1-align),z)
        : mix(sourceX,1.05,align)+wave*(1-align);
      const bend=mix(.44,.006,smooth((pro-.46)/.30));
      const rotation=(1-align)*(side*.74)+align*.02;
      const alpha=reveal*(1-release)*transfer.settle;
      if(root.dataset.fxArchiveOptics!=='ggx-curved-normal-analytic-contact-aerial-fwidth')
        root.dataset.fxArchiveOptics='ggx-curved-normal-analytic-contact-aerial-fwidth';
      root.dataset.fxArchiveSheetMotion=pro<.16?'anticipation':
        pro<.48?'retrieval':pro<.78?'delivery':pro<.88?'held':'archiving';
      let filamentCount=0;
      if(alpha>.001){
        const transmission=typographyTransfer(...typographyHandoff(scene,pro,travel,limitedTransit));
        this.vector2('uTypeTransfer',transmission[0],transmission[1]);
        const assembly=holographicAssembly(scene,transmission,mobile());
        plate(x,y,z,(.88+align*.40)*assembly[0],(.78+align*.42)*assembly[1],hue,rotation,unifiedNative?alpha*.43:alpha,bend);
        setData(root,'fxArchiveAssemblyR2309',assembly.map(x=>x.toFixed(3)).join(','));
        this.vector2('uTypeTransfer',0,0);
        setData(root,'fxArchiveTypeTransferR2308',transmission.map(x=>x.toFixed(3)).join(','));
        // Every hardware tier keeps an actual 3D energy filament attached
        // to the SAME MAG. Low-end phones use 2 Bezier segments, not zero
        // filament geometry; higher tiers get subpixel-stable refinement.
        {
          const from=unifiedNative?[opticalX(.318,.56),.02,.56]:[-.16,.02,.56];
          const to=[x+(unifiedNative?.13:-.13),y+.02,z-.06];
          const dnaTransfer=scene.key==='systems'&&quality==='high'&&typeof gl.drawArraysInstanced==='function';
          const segments=dnaTransfer?7:quality==='high'?6:3;
          const strands=dnaTransfer?2:quality==='high'?(mobile()?2:3):1;
          const bezier=(a,b,d,e,t)=>{
            const q=1-t;
            return q*q*q*a+3*q*q*t*b+3*q*t*t*d+t*t*t*e;
          };
          const samples=filamentSamples(from,to,side,segments,alpha,transmission);
          const helixBasis=dnaTransfer?transferHelixBasis(from,to):null;
          const transferPhase=transmission[0]+travel*.35;
          const batched=typeof gl.drawArraysInstanced==='function'&&segments*strands<=18;
          for(let strand=0;strand<strands;strand++){
            const dy=filamentStrandOffset(strand,strands);
            let prev=null;
            for(let k=0;k<=segments;k++){
              const sample=samples[k],t=sample.t;
              let point;
              if(dnaTransfer)point=transferHelix(from,to,t,transferPhase,strand,helixBasis);
              else{
                const wave=filamentWave(t,transferPhase,strand,strands);
                point=[sample.x+wave[0],
                  bezier(from[1]+dy,from[1]+dy+.27,to[1]+dy+.31,to[1]+dy,t)+wave[1],sample.z];
              }
              if(prev){
                const thickness=.010+strand*.001;
                const pose=filamentPose(prev,point,thickness);
                if(batched)this.packFilament(filamentCount,pose,thickness,sample.opacity);
                else this.mesh(this.filament,pose.midpoint,[thickness,thickness,pose.length],
                  hue,pose.rotation,sample.opacity,0,cam,true,pose.tilt);
                filamentCount++;
              }
              prev=point;
            }
          }
          // Four real transverse base bridges complete the double helix.
          // 2*7+4=18 instances: the existing single draw and buffer budget.
          if(dnaTransfer){
            for(const q of [.2,.4,.6,.8]){
              const a=transferHelix(from,to,q,transferPhase,0,helixBasis),b=transferHelix(from,to,q,transferPhase,1,helixBasis);
              this.packFilament(filamentCount++,filamentPose(a,b,.007),.007,alpha*.42);
            }
          }
          if(batched)this.drawFilaments(filamentCount,hue,cam);
          setData(root,'fxArchiveFilamentDrawsR2337',String(batched?1:filamentCount));
        }
      }
      if(!filamentCount){
        setData(root,'fxArchiveFilamentDrawsR2337','0');
        setData(root,'fxArchiveTypeTransferR2308','0.000,0.000');
        setData(root,'fxArchiveAssemblyR2309','1.000,1.000,0.000,0.000');
      }
      // R2626: one extra instanced draw on hardware high tier only.
      // Scroll phase is reversible; no autonomous simulation or RAF owner.
      const field=particleField(scene,pro,travel,signal,physical&&quality==='high'&&typeof gl.drawArraysInstanced==='function');
      if(field[2]>0){
        this.vector3('uParticleField',field);
        this.mesh(this.filament,[0,0,0],[1,1,1],hue,0,1,0,cam,true,0,false,this.filament.count,48);
        this.vector3('uParticleField',[0,0,0]);
      }
      setData(root,'fxArchiveGpuParticlesR2626',field[2]>0?'48':'0');
      root.dataset.fxArchiveFilamentCount=String(filamentCount);
      setData(root,'fxArchiveFilamentGeometryR2336',filamentCount?'radial-optical-conduits':'clear');
      gl.bindVertexArray(null);
      gl.depthMask(true);
      gl.disable(gl.BLEND);
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);
      if(root.dataset.fxArchiveDrawCalls!==String(this.drawCalls))root.dataset.fxArchiveDrawCalls=String(this.drawCalls);
      if(root.dataset.fxArchiveScalarWritesR2239!==String(this.scalarWrites))root.dataset.fxArchiveScalarWritesR2239=String(this.scalarWrites);
      if(root.dataset.fxArchiveScalarSkipsR2239!==String(this.scalarSkips))root.dataset.fxArchiveScalarSkipsR2239=String(this.scalarSkips);
      setData(root,'fxArchiveVaoLayoutsR2355',String(this.meshVaos.size));
      setData(root,'fxArchiveVectorWritesR2334',String(this.vectorWrites));
      setData(root,'fxArchiveVectorSkipsR2334',String(this.vectorSkips));
      if(root.dataset.fxArchiveAttributeSwitchesR2228!==String(this.attributeSetups))
        root.dataset.fxArchiveAttributeSwitchesR2228=String(this.attributeSetups);
      if(root.dataset.fxArchiveDepthPolicyR2035!=='canonical-mag-front-deep-shelves-behind')
        root.dataset.fxArchiveDepthPolicyR2035='canonical-mag-front-deep-shelves-behind';
      if(root.dataset.fxArchiveNativePass!=='shared-webgl2')
        root.dataset.fxArchiveNativePass='shared-webgl2';
       if(filamentCount>0)root.dataset.fxArchiveFilamentOrientation='full-3d-bezier-r2007';
      painted++;
      lastPaintedSelection=current;
      PerformanceManager.observeSubmission(performance.now()-start);
      // Settle finitely on the existing frame scheduler; never create a second RAF loop.
      if(this.physicalCamera.moving&&physical)requestArchiveFrame();
    }
    dispose(){
      const gl=this.gl;
      gl.deleteBuffer(this.box.buffer);gl.deleteBuffer(this.panel.buffer);gl.deleteBuffer(this.reactor.buffer);gl.deleteBuffer(this.room.buffer);
      gl.deleteBuffer(this.shadowPanel.buffer);
      gl.deleteBuffer(this.filament.buffer);
      for(const vao of this.meshVaos.values())gl.deleteVertexArray(vao);
      if(this.hologramGeometry)this.hologramGeometry.clear();
      this.hologramGeometry=null;
      this.meshVaos.clear();this.scalarCache.clear();this.vectorCache.clear();gl.deleteProgram(this.program);
    }
  }

  const sourceNames={
    'left-shelf':['BAL ARCHÍVUMPOLC','LEFT ARCHIVE SHELF'],
    rotor:['FORGÓ ADATÁLLVÁNY','ROTATING DATA RACK'],
    'bottom-drawer':['MECHANIKUS REKESZ','MECHANICAL DRAWER'],
    'right-cell':['HOLOGRAFIKUS CELLA','HOLOGRAPHIC CELL'],
    'sealed-vault':['ZÁRT ARCHÍVUM','SEALED ARCHIVE'],
    'vertical-crystal':['KRISTÁLYTÁROLÓ','CRYSTAL STORAGE'],
    'inner-chamber':['MAG BELSŐ MAG','MAG INNER CORE'],
    assembled:['ÖKOSZISZTÉMA','ECOSYSTEM']
  };
  function createHandoff(){
    if(handoff?.isConnected)return;
    handoff=document.createElement('div');
    handoff.className='fx-archive-telemetry-r2022';
    // This node carries diagnostic fields only. Its lifecycle must not
    // be tied to the visible sheet, even for one frame on return.
    handoff.hidden=true;
    handoff.setAttribute('aria-hidden','true');
    handoff.dataset.active='false';
    // Presentation metadata only. Native HTML owns all readable content
    // and actions; this HUD cannot intercept clicks or keyboard focus.
    // A flexible glass/papyrus display with source-derived real site content,
    // not a telemetry-only status badge. Original controls remain in-place.
    handoff.classList.add('fx-archive-physical-paper-r2026');
    handoff.innerHTML='<span class="fx-archive-physical-paper-r2026__rail" aria-hidden="true"></span>'+
      '<span class="fx-archive-telemetry-r2022__eyebrow">MAG // ARCHIVE INTERFACE</span>'+
      '<span class="fx-archive-physical-paper-r2026__step"></span>'+
      '<strong class="fx-archive-telemetry-r2022__title"></strong>'+
      '<p class="fx-archive-physical-paper-r2026__excerpt"></p>'+
      '<span class="fx-archive-telemetry-r2022__source"></span>'+
      '<span class="fx-archive-telemetry-r2022__foot">FORMATX // LIVE SYSTEM</span>';
    document.body.appendChild(handoff);
  }
  function updateHandoff(){
    if(!handoff?.isConnected)return;
    const showing=Boolean(current&&archiveActive&&!reduced.matches&&!document.body.classList.contains('fx-organism-panel-open'));
    setData(handoff,'active',showing?'true':'false');
    // Legacy R2022 telemetry remains available to nonvisual diagnostics but
    // must never compete with the only ORIGINAL working HTML folio.
    setData(handoff,'fxArchiveScreenVisible','false');
    if(!showing){handoffKey='';return;}
    const english=root.lang==='en',scene=current.s;
    const key=scene.key+':'+(english?'en':'hu');
    if(handoffKey!==key){
      handoffKey=key;
      handoff.querySelector('.fx-archive-telemetry-r2022__title').textContent=english?scene.en:scene.hu;
      handoff.querySelector('.fx-archive-telemetry-r2022__source').textContent=(sourceNames[scene.source]||[scene.source,scene.source])[english?1:0];
      handoff.querySelector('.fx-archive-physical-paper-r2026__step').textContent=
        '0'+(scene.index+1)+' / 0'+scenes.length;
      // Titles and copy come from the current, live DOM (including language).
      const h=scene.node.querySelector('h2,h3')||scene.node;
      const paragraphs=Array.from(scene.node.querySelectorAll('p'));
      const excerpt=paragraphs.find(p=>p.classList.contains('section-index')===false
        && p.textContent.trim().length>=28);
      handoff.querySelector('.fx-archive-telemetry-r2022__title').textContent=
        String(h.textContent||scene[english?'en':'hu']).trim().slice(0,140);
      handoff.querySelector('.fx-archive-physical-paper-r2026__excerpt').textContent=
        String(excerpt?.textContent||'').trim().slice(0,mobile()?100:210);
      const rgb=scene.color.map(x=>Math.round(x*255)).join(',');
      handoff.style.setProperty('--fx-archive-paper-light',rgb);
      handoff.dataset.source=scene.source;
      handoff.dataset.scene=scene.key;
    }
    // Site language/content modules may rerender the original heading within
    // the same cinematic chapter. Do not hold an outdated telemetry copy.
    const actualHeading=scene.node.querySelector('h2,h3')||scene.node;
    const actualTitle=String(actualHeading.textContent||scene[english?'en':'hu']).trim().slice(0,140);
    const liveTitle=handoff.querySelector('.fx-archive-telemetry-r2022__title');
    if(liveTitle.textContent!==actualTitle)liveTitle.textContent=actualTitle;
    const p=current.progress;
    // R2041 hides this duplicate diagnostic panel in the exclusive native
    // folio. Retain its metadata but don't animate a display:none element.
    if(root.dataset.fxArchiveCinema!=='active'||!document.body.classList.contains('living-architecture')){
      // The membrane unfolds from its unique archive location and approaches
      // the reader. After the handoff, the *actual* HTML headings/cards continue
      // the same motion as a native, functional interactive display.
      const push=smooth((p-.06)/.38);
      const settle=smooth((p-.44)/.31);
      const dir=mobile()?0:(scene.index%2===0?-1:1);
      setMotionStyle(handoff,'--fx-folio-translate-x',(dir*(1-push)*95+settle*dir*14).toFixed(1)+'px');
      setMotionStyle(handoff,'--fx-folio-translate-y',((1-push)*42+settle*14).toFixed(1)+'px');
      setMotionStyle(handoff,'--fx-folio-rotate-y',(dir*(1-push)*-24).toFixed(1)+'deg');
      setMotionStyle(handoff,'--fx-folio-rotate-x',((1-push)*12).toFixed(1)+'deg');
      setMotionStyle(handoff,'--fx-folio-scale',(0.82+push*.18-settle*.035).toFixed(3));
      setMotionStyle(handoff,'--fx-folio-bend',(1-push).toFixed(3));
    }
    setData(handoff,'phase',p<.24?'extracting':p<.52?'transferring':'presented');
    setData(root,'fxArchiveVisibleHandoff','physical-paper-active');
  }

  function setPanelState(){
    // R2053: there can only be one presented papyrus. Reset the previous
    // physical source ONCE on chapter change; don't rewrite seven inactive
    // source DOM/style attributes on every native pointer/touch scroll.
    const next=current?.s.node||null;
    if(lastPanelNode&&lastPanelNode!==next){
      lastPanelNode.style.removeProperty('--fx-archive-progress');
      lastPanelNode.removeAttribute('data-fx-archive-active');
    }
    if(next){
      const progress=current.progress.toFixed(4);
      if(next.style.getPropertyValue('--fx-archive-progress')!==progress)
        next.style.setProperty('--fx-archive-progress',progress);
      if(next.dataset.fxArchiveActive!=='true')
        next.dataset.fxArchiveActive='true';
    }
    lastPanelNode=next;
  }
  /* Lightweight selection is synchronous on native scroll. GPU rendering is
     still requestAnimationFrame-budgeted. This prevents stale chapters when
     content-visibility, infinite-scroll or a slow software GPU delays RAF. */
  let pendingFooterRetention=null;
  let footerReturnPending=false;
  // R2786: a real return away from the footer outranks any delayed
  // footer anchoring correction, including when layout height changes.
  function footerNavigationWon(y,lastY,height,lastHeight,footerTop,lastFooterTop,vh){
    const threshold=Math.max(1,vh)*.6;
    if(Math.abs(y-lastY)<=threshold)return false;
    return Math.abs(height-lastHeight)<4||
      (y<lastY&&footerTop>vh&&footerTop-lastFooterTop>threshold);
  }
  function retainFooterScreenPosition(footer,screenTop){
    footerReturnPending=true;
    const owner=new AbortController();
    const settle=()=>{
      if(pendingFooterRetention!==owner)return;
      pendingFooterRetention=null;
      owner.abort();
    };
    pendingFooterRetention=owner;
    let lastY=scrollY,lastHeight=root.scrollHeight,lastFooterTop=footer.getBoundingClientRect().top;
    function observeNavigation(){
      if(owner.signal.aborted||!footer.isConnected)return true;
      const y=scrollY,height=root.scrollHeight,top=footer.getBoundingClientRect().top;
      if(footerNavigationWon(y,lastY,height,lastHeight,top,lastFooterTop,innerHeight)){
        settle();requestAnimationFrame(invalidate);
        return true;
      }
      lastY=y;lastHeight=height;lastFooterTop=top;
      return false;
    }
    addEventListener('scroll',observeNavigation,{passive:true,signal:owner.signal});
    for(const type of ['pointerdown','touchmove','wheel','keydown','hashchange','pagehide']){
      addEventListener(type,settle,{once:true,capture:true,passive:true,signal:owner.signal});
    }
    function reposition(){
      if(owner.signal.aborted||!footer.isConnected)return;
      // The correction RAF/timer may run BEFORE the scroll event caused by
      // scrollIntoView/scrollTo. Inspect actual geometry before any write.
      if(observeNavigation())return;
      const delta=footer.getBoundingClientRect().top-screenTop;
      if(Math.abs(delta)>2){
        scrollTo({top:Math.max(0,scrollY+delta),behavior:'instant'});
        lastY=scrollY;lastHeight=root.scrollHeight;lastFooterTop=footer.getBoundingClientRect().top;
      }
    }
    // Closing fixed folios releases compact mobile layout; keep the exact
    // real footer in the same reading position while that layout settles.
    requestAnimationFrame(()=>requestAnimationFrame(reposition));
    setTimeout(reposition,120);
    setTimeout(()=>{if(!owner.signal.aborted){reposition();settle();}},420);
  }
  // R2788: a real footer return selects a chapter in the expanded home
  // geometry. Docking the native folio can shrink the document immediately.
  // Preserve the selected physical reading point once, not the old scrollY.
  function footerReentryScrollDelta(before,after,anchor){
    if(!before||!after||before.bottom<=before.top||after.bottom<=after.top||
       before.top>anchor||before.bottom<anchor||
       (after.top<=anchor&&after.bottom>=anchor))return 0;
    const fraction=(anchor-before.top)/(before.bottom-before.top);
    return after.top+fraction*(after.bottom-after.top)-anchor;
  }
  function reconcilePricingPosition(){
    // A late expansion above the menu destination can move the physical
    // section by several viewports between two canonical landing passes.
    // Realign before selecting a different scene and resetting its panel.
    const landing=(mobile()||qrReading)&&location.hash==='#pricing'&&!pendingFooterRetention&&
      root.classList.contains('fx-section-navigation-active')&&
      root.dataset.fxSectionNavigationR581?.startsWith('#pricing@');
    if(qrReading&&(location.hash!=='#pricing'||pendingFooterRetention||
        !qrReading.node.isConnected))releaseQrReading();
    if(landing||qrReading){
      const pricing=qrReading?.node||document.getElementById('pricing');
      const box=pricing?.getBoundingClientRect(),line=innerHeight*.52;
      if(box?.height>0){
        const origin=scrollY+box.top;
        const shifted=qrReading&&Math.abs(qrReading.origin-origin)>1;
        if(qrReading)qrReading.origin=origin;
        if(box.top>line||box.bottom<line){
          // Do not pull the reader back after an intentional document scroll.
          if(!landing&&!shifted)releaseQrReading();
          else scrollTo({top:Math.max(0,origin+Math.min(box.height*.5,innerHeight*.45)-line),behavior:'instant'});
        }
      }
    }
  }
  function selectLiveChapter(){
    // Loading WebGL is not a user request to rearrange an already painted
    // document. The native MAG remains a usable hero until a real gesture.
    if(!journeyArmed){
      current=null;
      setData(root,'fxArchiveCurrent','none');
      return false;
    }
    if(!scenes.length)discover();
    // R2403: an unfinished intro or an unavailable archive cannot select
    // a chapter. Avoid layout reads until the real MAG is ready to own it.
    if(!introDone||root.dataset.fxArchiveExperience!=='ready'){
      current=null;
      setData(root,'fxArchiveCurrent','none');
      return false;
    }
    if(root.dataset.fxArchiveCinemaChapter==='licensing'||root.dataset.fxSectionNavigationR581?.startsWith('#pricing@')){
      reconcilePricingPosition();
    }
    const next=pendingFooterRetention?null:ScrollTimelineController.get();
    if(!next&&!pendingFooterRetention&&root.dataset.fxArchiveCinema==='active'){
      const footer=document.querySelector('footer.site-footer');
      const rect=footer?.getBoundingClientRect();
      if(footerBoundaryReached(rect,innerHeight)&&rect.bottom>0&&rect.top>=0){
        retainFooterScreenPosition(footer,rect.top);
      }
    }
    // From the moment the intro ends, the MAG owns the page. Do not leave the
    // old landing page visible for a whole first viewport of scrolling.
    // The same native scrolling and eight source anchors remain intact.
    const inArchive=Boolean(next);
    if(!inArchive&&!pendingFooterRetention&&scrollY<=2)footerReturnPending=false;
    current=inArchive?next:null;
    if(!inArchive){
      // Retire the fixed folio and guide in the same scroll turn, before the
      // queued DOM compositor can expose an outdated final chapter.
      syncCinema();
    }
    if(reactionKey&&reactionKey!==current?.s.key)clearArchiveReaction();
    setData(root,'fxArchiveCurrent',current?.s.key||'none');
    if(current)setData(root,'fxArchivePhase',String(Math.min(9,Math.floor(current.progress*10))));
    return inArchive;
  }
  // Keep mobile and unified desktop readers on the same physical chapter when the two
  // deferred, original showcase sections are inserted ahead of it. A genuine
  // document scroll or viewport resize always owns navigation instead.
  function rememberMobileReading(){
    if((!mobile()&&root.dataset.fxUnifiedMag!=='active')||!archiveActive||!current||root.dataset.fxArchiveCinemaChapter!==current.s.key){
      mobileReadingSample=null;return;
    }
    const node=physicalScrollAnchor(current.s);
    const rect=node.getBoundingClientRect(),line=innerHeight*.52;
    mobileReadingSample=rect.top<=line&&rect.bottom>=line?
      {node,key:current.s.key,y:scrollY,vh:innerHeight,top:rect.top,bottom:rect.bottom}:null;
  }
  function lateReadingCorrection(sample,y,vh,actualTop,insertedHeight){
    // Native scrolling may precede its scroll event in the same chapter.
    // Test the reading line against absolute pre-insertion bounds; a genuine
    // cross-chapter navigation must never be dragged back.
    const line=y+vh*.52;
    if(vh!==sample.vh||line<sample.y+sample.top||line>sample.y+sample.bottom)return 0;
    const delta=actualTop+y-(sample.top+sample.y);
    // Browser anchoring may have already applied the exact displacement.
    if(Math.abs(actualTop-sample.top)<=2&&Math.abs(y-sample.y-delta)<=2)return 0;
    return delta>2&&delta<=insertedHeight+64?delta:0;
  }
  // R2805: two late collapsed nodes may finish styling beyond a fixed
  // wall-clock timer under a slow browser. The ownership is geometry- and
  // intent-bound, never time-bound: observe only their actual border boxes
  // while the same reader stays still. Navigation immediately releases it.
  let lateReadingSettlement=null;
  function cancelLateReadingSettlement(reason){
    const owner=lateReadingSettlement;
    if(!owner)return;
    lateReadingSettlement=null;
    owner.observer.disconnect();
    owner.mutations?.disconnect();
    for(const name of owner.cancelEvents) removeEventListener(name,cancelLateReadingSettlement,true);
    removeEventListener('scroll',owner.scrollGuard,true);
    removeEventListener('resize',owner.resizeGuard,true);
    setData(root,'fxArchiveLateSettlementR2805','released-'+(typeof reason==='string'?reason:reason?.type||'cleanup'));
  }
  function trackLateReadingSettlement(sample,inserts){
    if(typeof ResizeObserver==='undefined')return;
    const previous=lateReadingSettlement;
    const nodes=[...new Set([...(previous?.node===sample.node?previous.nodes:[]),...inserts])];
    cancelLateReadingSettlement('new-insert');
    const geometry=()=>({y:scrollY,top:sample.node.getBoundingClientRect().top,
      height:nodes.reduce((sum,node)=>sum+node.getBoundingClientRect().height,0)});
    const owner={node:sample.node,key:sample.key,vh:innerHeight,vw:innerWidth,nodes,geometry:geometry(),
      cancelEvents:['wheel','touchstart','pointerdown','keydown','hashchange','formatx:sectionnavigation']};
    const valid=()=>!disposed&&archiveActive&&current?.s.key===owner.key&&innerHeight===owner.vh&&innerWidth===owner.vw&&
      owner.node.isConnected&&nodes.every(n=>n.isConnected&&n.dataset.fxExpanded==='false');
    owner.scrollGuard=()=>{
      if(lateReadingSettlement!==owner)return;
      if(!valid()){cancelLateReadingSettlement('chapter-or-viewport');return;}
      const before=owner.geometry,after=geometry();
      const moved=after.y-before.y,growth=after.height-before.height,delta=after.top+after.y-before.top-before.y;
      // Do not release for natural browser anchoring or our own exact
      // correction. Any unrelated native/document scroll relinquishes.
      if(Math.abs(moved)>2&&(Math.abs(moved-delta)>2||Math.abs(growth-delta)>2))
        cancelLateReadingSettlement('navigation');
    };
    owner.resizeGuard=()=>{if(!valid())cancelLateReadingSettlement('viewport');};
    const reconcile=()=>{
      if(lateReadingSettlement!==owner)return;
      if(!valid()){cancelLateReadingSettlement('chapter-or-viewport');return;}
      const before=owner.geometry,after=geometry();
      const growth=after.height-before.height,delta=after.top+after.y-before.top-before.y;
      const moved=after.y-before.y;
      if(Math.abs(moved)>2&&Math.abs(moved-delta)>2){cancelLateReadingSettlement('navigation');return;}
      if(Math.abs(growth)<.5&&Math.abs(delta)<.5)return;
      if(Math.abs(growth-delta)>2||Math.abs(delta)>128){cancelLateReadingSettlement('unrelated-geometry');return;}
      const remaining=after.top-before.top;
      if(Math.abs(remaining)>2){
        scrollTo({top:Math.max(0,scrollY+remaining),behavior:'instant'});
        owner.geometry=geometry();
        setData(root,'fxArchiveLateReadingAnchor','preserved');
        setData(root,'fxArchiveLateSettlementR2805','corrected');
        invalidate();
      }else owner.geometry=geometry();
    };
    owner.observer=new ResizeObserver(reconcile);
    // R2823: an explicit style/class change to either original collapsed late
    // section can move the anchor before a compositor delivers ResizeObserver.
    // Reconcile just those two nodes at the mutation microtask boundary,
    // with the identical geometry and real-user navigation guards. No subtree
    // or global polling, and later box notifications remain idempotent.
    if(typeof MutationObserver!=='undefined')owner.mutations=new MutationObserver(reconcile);
    lateReadingSettlement=owner;
    setData(root,'fxArchiveLateSettlementR2805','watching');
    for(const node of nodes){
      owner.observer.observe(node,{box:'border-box'});
      owner.mutations?.observe(node,{attributes:true,attributeFilter:['style','class']});
    }
    for(const name of owner.cancelEvents)addEventListener(name,cancelLateReadingSettlement,{capture:true,passive:true});
    addEventListener('scroll',owner.scrollGuard,{capture:true,passive:true});
    addEventListener('resize',owner.resizeGuard,{capture:true,passive:true});
  }
  function retainLateMobileReading(event){
    const sample=mobileReadingSample;
    if((!mobile()&&root.dataset.fxUnifiedMag!=='active')||disposed||!archiveActive||!sample||pendingFooterRetention||
       current?.s.key!==sample.key||sample.vh!==innerHeight||
       !sample.node.isConnected)return;
    const main=document.getElementById('main-content');
    const inserts=(event.detail?.sections||[]).filter(node=>
      node instanceof HTMLElement&&node.parentNode===main&&
      (node.id==='product-showcase'||node.id==='live-operating-system')&&
      node.classList.contains('fx-mag-chapter')&&node.dataset.fxExpanded==='false'&&
      Boolean(node.compareDocumentPosition(sample.node)&Node.DOCUMENT_POSITION_FOLLOWING));
    if(!inserts.length)return;
    const actual=sample.node.getBoundingClientRect();
    const insertedHeight=inserts.reduce((sum,node)=>sum+node.getBoundingClientRect().height,0);
    const delta=lateReadingCorrection(sample,scrollY,innerHeight,actual.top,insertedHeight);
    if(delta>0){
      scrollTo({top:Math.max(0,scrollY+delta),behavior:'instant'});
      setData(root,'fxArchiveLateReadingAnchor','preserved');
      invalidate();
    }
    trackLateReadingSettlement(sample,inserts);
  }
  // R2348: accepted scheduling is not proof of a painted gate. A software
  // renderer can lose its queued frame while native scroll settles.
  function samePaintedSelection(a,b){
    return Boolean(a&&b&&a.s.key===b.s.key&&a.progress===b.progress&&a.travel===b.travel);
  }
  function cancelTransitAck(){
    if(transitAckTimer)clearTimeout(transitAckTimer);
    transitAckTimer=0;
  }
  function armTransitAck(){
    cancelTransitAck();
    if(!softwareMagRenderer()||!archiveActive||!current||
       !transitNeedsFrame(current,lastRenderedGate,mobile()))return;
    const requested=current;
    let attempts=0;
    const check=()=>{
      transitAckTimer=0;
      if(disposed||document.hidden||reduced.matches||!archiveActive||
         root.dataset.fxReferenceMotionPaused==='true'||root.dataset.fxArchiveError||
         !samePaintedSelection(requested,current)||samePaintedSelection(requested,lastPaintedSelection))return;
      if(attempts>=2)return;
      attempts++;
      setData(root,'fxArchiveTransitAckR2348','retry-'+attempts);
      requestArchiveFrame();
      transitAckTimer=setTimeout(check,400);
    };
    transitAckTimer=setTimeout(check,400);
  }
  function update(){
    raf=0;if(disposed||document.hidden||reduced.matches)return;
    updates++;
    root.dataset.fxArchiveUpdateCount=String(updates);
    root.dataset.fxArchiveUpdateScroll=String(Math.round(scrollY));
    // R2053: invalidate() has already selected and docked the correct
    // chapter synchronously. Never measure the same eight physical anchors
    // again AFTER CSS writes in a queued GPU rAF: the re-measurement caused
    // forced style/layout and redundant stage docking on native scroll.
    // This frame owns only renderer scheduling and semantic scene events.
    if(current){
      const nextIndex=current.s.index;
      // Chapter identity was committed during synchronous chapter selection.
      if(nextIndex!==lastScene){
        lastScene=nextIndex;
        dispatchEvent(new CustomEvent('formatx:archivechapter',{detail:{key:current.s.key,index:nextIndex,source:current.s.source}}));
      }
    }else{lastScene=-1;}
    requestArchiveFrame();
    armTransitAck();
  }
  // A gate leaving the screen is as important as one appearing: software
  // scroll must not hold its last visible frame over the next reading beat.
  function transitNeedsFrame(selection,previousGate,limited=false){
    const gate=selection&&(reactorEntry(selection.s,entryTransitProgress(selection.progress,selection.travel,limited))||
      corridorEntry(selection.s,corridorTransitProgress(selection.s,selection.progress,selection.travel,limited)));
    return Boolean(previousGate||(gate&&gate.alpha>.001));
  }
  function requestArchiveFrame(){
    if(gpuTailTimer){clearTimeout(gpuTailTimer);gpuTailTimer=0;}
    if(disposed||document.hidden||reduced.matches||!archiveActive)return;
    const now=performance.now(),remaining=PerformanceManager.frameInterval()-(now-lastGpu);
    if(remaining>0){
      // A final scroll event may arrive within the throttle interval.
      // Guarantee one trailing render without restarting a continuous loop.
      gpuTailTimer=setTimeout(()=>{gpuTailTimer=0;requestArchiveFrame();},Math.ceil(remaining));
      return;
    }
    lastGpu=now;
    const api=window.FormatXLivingCore;
    if(transitNeedsFrame(current,lastRenderedGate,mobile()&&softwareMagRenderer())&&typeof api?.requestTransitRender==='function'){
      const retry=api.requestTransitRender();
      // Only a positive cooldown is retryable. Paused/hidden/accepted
      // requests never create a polling loop. Use the existing tail timer
      // so newer scroll samples replace this request and pagehide cancels it.
      if(Number.isFinite(retry)&&retry>0){
        gpuTailTimer=setTimeout(()=>{gpuTailTimer=0;requestArchiveFrame();},Math.max(1,retry));
      }
    }else api?.requestRender?.(1);
  }
  function invalidate(){
    if(disposed||root.dataset.fxArchiveExperience==='context-lost')return;
    // R2236: early module/intro/ResizeObserver readiness events do not own
    // an archive document yet. They were scheduling empty DOM/GPU frames
    // before connect() had built the seven real folios (6 idle commits).
    // The successful native WebGL connect() always invokes invalidate()
    // AFTER prepareCinemaHosts(), so the first real sync is preserved.
    if(!force&&!journeyArmed&&!cinemaPrepared){
      root.dataset.fxArchiveIdlePhaseR2236='awaiting-native-folios';
      return;
    }
    // The first cinematic home render must establish all original folios,
    // inert attributes and legal checkout visibility. Subsequent resize-
    // observer bursts before visitor intent must not trigger the same
    // seven-host style walk plus an empty GPU request every time.
    if(!journeyArmed&&!archiveActive&&!force&&idleComposed&&
       cinemaPrepared&&root.dataset.fxArchiveExperience==='ready'){
      idleFastPathSkips++;
      return;
    }
    if(!disposed&&!document.hidden&&!reduced.matches){
      try{
        // R2022: synchronize the visible archive layer and chapter identity
        // with the native scroll event, not a deferred GPU RAF. A slow WebGL
        // frame must never strand a previous panel/HUD over the next chapter.
        const active=selectLiveChapter();
        const footerEntry=active&&stage&&!archiveActive&&footerReturnPending&&current?current:null;
        if(footerEntry)footerReturnPending=false;
        if(active&&stage)ResponsiveExperience.dock();
        else if(archiveActive)ResponsiveExperience.restore();
        setPanelState();
        // R2785: selection changes and the actual interactive folio must
        // commit in the same native scroll task. Only chapter boundaries
        // need this; within-chapter motion remains coalesced before paint.
        // Guard synchronous chapter-disclosure callbacks against reentry.
        if(cinemaPrepared&&archiveActive&&current&&current.s.key!==lastCinemaKey&&!synchronizingChapterBoundary){
          synchronizingChapterBoundary=true;
          try{
            updateRealContentSheets();
            syncCinema();
            updateHandoff();
            // Correct only the synchronous home-to-archive layout change,
            // never a later wheel/touch movement or another visitor scroll.
            if(footerEntry){
              const actual=physicalScrollAnchor(footerEntry.s).getBoundingClientRect();
              const delta=footerReentryScrollDelta(footerEntry.rect,actual,innerHeight*.52);
              if(Math.abs(delta)>2)scrollTo({top:Math.max(0,scrollY+delta),behavior:'instant'});
            }
          }finally{synchronizingChapterBoundary=false;}
        }
        rememberMobileReading();
        // R2057: keep chapter identity and canonical MAG docking synchronous.
        // Expensive native-document transformations share one pre-paint
        // animation frame, so wheel/touch bursts cannot repeatedly recompute
        // styles in the same 16.7ms visual interval. The GPU pass is separate.
        if(!domRaf){
          domRaf=requestAnimationFrame(()=>{
            domRaf=0;
            if(disposed||document.hidden||reduced.matches)return;
            try{
              updateRealContentSheets();
              syncCinema();
              updateHandoff();
              domComposes++;
              root.dataset.fxArchiveDomComposes=String(domComposes);
              if(!journeyArmed&&!archiveActive&&cinemaPrepared){
                idleComposed=true;
                root.dataset.fxArchiveIdleFirstSyncR2235='complete';
              }
            }catch(e){root.dataset.fxArchiveError=String(e?.message||e);}
          });
        }
      }catch(e){root.dataset.fxArchiveError=String(e?.message||e);}
    }
    if(!raf&&!disposed)raf=requestAnimationFrame(()=>{
      try{update();}catch(e){raf=0;root.dataset.fxArchiveError=String(e?.message||e);console.error('FormatX archive update error',e);}
    });
  }
  // R2691: GPU scene admission must not run inside the native ready-event
  // listener fanout. Coalesce notifications into one cancellable task and
  // resolve the current API at execution, not at notification time.
  function createArchiveConnectQueue(connectNow,allowed,enqueue,cancel){
    let pending=null;
    return {
      request(){
        if(pending||!allowed())return;
        const ticket={id:0};
        pending=ticket;
        ticket.id=enqueue(()=>{
          if(pending!==ticket)return;
          pending=null;
          if(allowed())connectNow();
        });
      },
      cancel(){
        if(!pending)return;
        const ticket=pending;
        pending=null;
        cancel(ticket.id);
      }
    };
  }
  let archiveConnectSuspended=false;
  const archiveConnectQueue=createArchiveConnectQueue(connect,
    ()=>!disposed&&!archiveConnectSuspended&&!reduced.matches&&(force||(!audit&&!isolatedMagCheck)),
    callback=>setTimeout(callback,0),timer=>clearTimeout(timer));
  function connect(){
    if(disposed||reduced.matches||(!force&&(audit||isolatedMagCheck)))return;
    const api=window.FormatXLivingCore;
    if(!api?.registerScenePass||!api.sharedWebGL2||!api.canvas||!api.stage||
       api.renderState?.contextLost||api.renderState?.disposed)return;
    // `formatx:real3dready` may fire again for the same canonical MAG
    // renderer. Never register a duplicate render pass or orphan GPU buffers.
    if(detach&&registeredCanvas===api.canvas&&registeredApi===api)return;
    if(detach){
      detach();
      detach=null;drawPass=null;
      registeredCanvas=null;registeredApi=null;
    }
    stage=api.stage;heroHost=document.querySelector('#hero .hero-space');
    // The canonical organism already identifies software fallback. Its
    // 3D paper shares that renderer and must use a matching lightweight
    // mesh/rail/filament budget, not desktop-high draw calls on SwiftShader.
    if(softwareMagRenderer())quality='low';
    root.dataset.fxArchiveQualityPolicyR2227=softwareMagRenderer()
      ?'software-lite-single-webgl2'
      :'hardware-photographic-full';
    let rollback=null;
    try{
      const gl=api.canvas.getContext('webgl2');
      if(!gl)throw Error('Archive shared WebGL2 context unavailable');
      // R2813: a mobile visitor still reading the home screen needs the
      // registered native pass, not an unused compiled archive scene. Allocate
      // on the first actually visible chapter; deep links, replay and desktop
      // preserve the original eager admission. No geometry/draw changes.
      const deferMobileScene=!force&&!archiveActive&&mobile()&&!journeyArmed;
      let nativeScene=null;
      const ensureNativeScene=()=>{
        if(!nativeScene){
          nativeScene=new MAGScene(gl);
          setData(root,'fxArchiveSceneAllocationR2813','allocated');
        }
        return nativeScene;
      };
      // R2695: one cleanup owner, including a not-yet-allocated scene.
      rollback=onceArchiveDisposal(()=>{nativeScene?.dispose();nativeScene=null;});
      if(deferMobileScene)setData(root,'fxArchiveSceneAllocationR2813','deferred-until-visible');
      else ensureNativeScene();
      const recovering=root.dataset.fxArchiveExperience==='context-lost';
      const onContextLost=()=>{
        if(disposed||registeredCanvas!==api.canvas||registeredApi!==api)return;
        if(archiveActive)ResponsiveExperience.restore();
        root.dataset.fxArchiveExperience='context-lost';
        delete root.dataset.fxRecoveryArchive;
        root.dataset.fxArchiveCinema='home';
        setLegacyHeroHidden(false);
        setHeroCanvasLaneFront(false);
        restoreExistingCinemaControls();
        delete root.dataset.fxArchiveCinemaPrepared;
        // Return all ORIGINAL section nodes to their canonical locations.
        // A lost WebGL renderer must never strand content inside 3D panels.
        queueMicrotask(()=>{
          // The native renderer will publish a fresh API after restoration.
          // Preserve listeners and original HTML, not invalid GPU resources.
          if(!disposed&&registeredApi===api)releaseArchive(true);
        });
      };
      drawPass=frame=>{
        // MAGScene.render already ignores this exact non-visible state.
        // Do not compile/upload its GPU resources to produce no pixels.
        if(!nativeScene&&(!current||!archiveActive||document.hidden))return;
        try{ensureNativeScene().render(frame);}
        catch(error){
          setData(root,'fxArchiveError',String(error?.message||error));
          cancelTransitAck();
          // The core removes a throwing pass. Restore original native HTML
          // instead of leaving a stale cinematic panel with no renderer.
          // A failure from a retired generation must not stop a new owner.
          queueMicrotask(()=>{if(!disposed&&registeredApi===api)stop();});
          throw error;
        }
      };
      // R2675: the core may dispose a pass before the archive detaches it.
      // Both owners converge on one destruction, including context loss.
      const releaseScene=rollback;
      rollback=drawPass.dispose=onceArchiveDisposal(()=>{
        try{api.canvas.removeEventListener?.('webglcontextlost',onContextLost);}
        finally{releaseScene();}
      });
      if(window.FormatXLivingCore!==api||api.renderState?.contextLost||api.renderState?.disposed)
        throw Error('Archive native API retired during admission');
      const previousPassCount=api.renderState?.scenePasses;
      detach=api.registerScenePass(drawPass);
      if(typeof detach!=='function'||(Number.isInteger(previousPassCount)&&api.renderState?.scenePasses!==previousPassCount+1))
        throw Error('Archive native scene registration rejected');
      registeredCanvas=api.canvas;
      registeredApi=api;
      api.canvas.addEventListener('webglcontextlost',onContextLost,{once:true});
      root.dataset.fxArchiveExperience='ready';
      if(recovering)root.dataset.fxArchiveRecoveryR2675='rebound-native-api';
      root.dataset.fxArchiveQuality=quality;
      root.dataset.fxArchiveTargetFrameMs=String(PerformanceManager.frameInterval());
      // Only after one real shared WebGL2 renderer exists may the original
      // website be replaced by the one-chapter cinematic archive. A blocked
      // WebGL context must retain the usable original HTML experience.
      createHandoff();
      ensureAIScrollStation();
      discover();
      invalidate();
    }catch(error){
      // A rejected registration or a failed DOM setup cannot leak a mesh,
      // listener or native HTML relocation. Both cleanup paths are idempotent.
      try{if(typeof detach==='function')detach();}catch(_){}
      try{rollback?.();}catch(_){}
      detach=null;drawPass=null;registeredCanvas=null;registeredApi=null;
      try{releaseArchive(true);}catch(cleanupError){console.warn('FormatX archive admission rollback:',cleanupError);}
      root.dataset.fxArchiveExperience='context-error';
      console.warn('FormatX archive WebGL pass unavailable:',error);
    }
  }
  function onceArchiveDisposal(dispose){
    let released=false;
    return ()=>{if(released)return;released=true;dispose();};
  }
  function stop(){releaseArchive(false);}
  function releaseArchive(recover){
    releaseQrReading();
    if(disposed)return;
    // R2675: recoverable loss is not page teardown. Keep the existing event
    // and observer owners so a restored native API can recreate one pass.
    if(!recover)disposed=true;
    archiveConnectQueue.cancel();
    clearArchiveReaction();
    if(!recover){
      document.removeEventListener('pointerover',onReactionEnter,true);
      document.removeEventListener('pointerout',onReactionLeave,true);
      document.removeEventListener('focusin',onReactionEnter,true);
      document.removeEventListener('focusout',onReactionLeave,true);
      document.removeEventListener('pointerdown',onReactionEnter,true);
      document.removeEventListener('pointerup',releaseTouchReaction,true);
      document.removeEventListener('pointercancel',releaseTouchReaction,true);
    }
    root.dataset.fxArchiveStopReason=recover?'recoverable-context-loss':'lifecycle-stop';
    if(raf)cancelAnimationFrame(raf);
    if(domRaf)cancelAnimationFrame(domRaf);
    if(gpuTailTimer)clearTimeout(gpuTailTimer);
    cancelTransitAck();lastPaintedSelection=null;
    raf=domRaf=gpuTailTimer=0;
    sceneObserver?.disconnect();mobileReadingSample=null;cancelLateReadingSettlement();
    if(!recover){sceneObserver=null;removeEventListener('formatx:late-reading-sections-ready',retainLateMobileReading);}
    observedSceneNodes.clear();
    handoff?.remove();handoff=null;handoffKey='';
    sceneHotspot?.remove();sceneHotspot=null;hotspotScene=null;
    syncReadingIsolation(false,null);
    sceneLeader?.svg.remove();sceneLeader?.hit.remove();sceneLeader=null;
    cancelRackDelivery();
    restoreExistingCinemaControls();
    restoreExistingFinalCta();
    restoreExistingProofBlock();
    restorePlatformStatus();
    setLegacyHeroHidden(false);
    setHeroCanvasLaneFront(false);
    root.dataset.fxArchiveCinema='home';
    delete root.dataset.fxRecoveryArchive;
    delete root.dataset.fxArchiveCinemaPrepared;
    delete root.dataset.fxArchiveCinemaChapter;
    for(const host of cinemaHosts){
      const panel=host.querySelector(':scope > .fx-archive-cinema-folio-r2030');
      if(panel){
        // Synthetic source telemetry is not part of the original product UI:
        // remove it BEFORE restoring exactly the native source DOM children.
        panel.querySelector(':scope > .fx-mag-folio-origin-r2041')?.remove();
        panel.inert=false;
        while(panel.firstChild)host.insertBefore(panel.firstChild,panel);
        panel.remove();
      }
      host.removeAttribute('data-fx-cinema-host-active');
      host.removeAttribute('data-fx-cinema-anchor-height');
      for(const [name,value,priority] of host._fxArchiveOriginalHeights||[]){
        if(value)host.style.setProperty(name,value,priority);
        else host.style.removeProperty(name);
      }
      delete host._fxArchiveOriginalHeights;
      // Idempotent, including WebGL context loss during a scene transition.
      setArchiveAnchorNeutral(host,false);
    }
    restoreOriginalAI();
    cinemaHosts=[];cinemaPrepared=false;entryReactorHost=null;lastRenderedGate=false;
    lastSyncedCinemaHost=undefined;
    delete root.dataset.fxArchiveReactorEntryR2261;
    delete root.dataset.fxArchiveReactorPhaseR2262;
    delete root.dataset.fxArchiveCorridorR2265;
    delete root.dataset.fxArchiveReadingTravelR2266;
    for(const node of paperNodes){
      node.classList.remove('fx-archive-live-sheet-r2026');
      node.removeAttribute('data-fx-archive-paper-source');
      node.removeAttribute('data-fx-archive-paper-phase');
      for(const prop of ['--fx-archive-paper-x','--fx-archive-paper-y','--fx-archive-paper-rot','--fx-archive-paper-scale','--fx-archive-paper-opacity'])node.style.removeProperty(prop);
    }
    ResponsiveExperience.restore();
    detach?.();detach=null;drawPass=null;
    registeredCanvas=null;registeredApi=null;
    scenes.forEach(s=>{s.node.style.removeProperty('--fx-archive-progress');s.node.removeAttribute('data-fx-archive-active');});
    lastPanelNode=null;
    current=null;lastScene=-1;lastCinemaKey='';lastGpu=0;idleComposed=false;
    stage=null;heroHost=null;paperNodes=[];
    setData(root,'fxArchiveCurrent','none');
    if(recover){
      root.dataset.fxArchiveExperience='context-lost';
      root.dataset.fxArchiveRecoveryR2675='waiting-native-api';
    }else root.dataset.fxArchiveExperience='disposed';
  }
  // R2674: the original HTML is safe only when no live or prepaint intro
  // remains. Keep an active film protected even while its GPU loads.
  function reconcileIntroOwnership(){
    if(introDone)return false;
    if(root.getAttribute('data-fx-mag-birth-live')==='active'||
       document.getElementById('fx-mag-birth-prepaint-r1606')||
       document.querySelector('[data-fx-mag-birth-live]'))return false;
    if(root.dataset.fxMagBirthOwnerR533==='active'&&
       (!root.dataset.fxMagBirthLiveR533||root.dataset.fxMagBirthLiveR533==='active'))return false;
    introDone=true;
    idleComposed=false;
    setData(root,'fxArchiveIntroHandoffR2674','settled-no-live-overlay');
    return true;
  }
  function init(){
    if(reduced.matches||requestedHtmlFallback){
      root.dataset.fxArchiveExperience='reduced-html';
      root.dataset.fxArchiveHtmlFallback=requestedHtmlFallback?'user-requested':'reduced-motion';
      return;
    }
    if(!force&&(audit||isolatedMagCheck)){root.dataset.fxArchiveExperience=isolatedMagCheck?'isolated-mag-test':'audit-html';return;}
    // Real user intent activates the cinematic world without a delayed,
    // unsolicited 3D stage relocation (measured CLS 0.17/0.99 at 2-4s).
    // The first scroll still initiates the Igloo-style scene journey.
    const startJourney=event=>{
      if(journeyArmed||(event&&!event.isTrusted))return;
      if(event?.type==='keydown'){
        if(![
          'ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' ','Spacebar'
        ].includes(event.key))return;
        // R2568: native controls own their keys. Typing in ASK or activating
        // a button with Space must never dock the entire cinematic world.
        const target=event.target;
        if(target&&typeof target.closest==='function'){
          if(target.closest('input,textarea,select,[contenteditable="true"],[role="textbox"]'))return;
          if((event.key===' '||event.key==='Spacebar')&&target.closest('button,a,[role="button"]'))return;
        }
      }
      journeyArmed=true;
      idleComposed=false;
      root.dataset.fxArchiveEngagementR2220='visitor-'+(event?.type||'navigation');
      invalidate();
    };
    if(!journeyArmed){
      // Observe genuine visitor gestures before descendant controls can stop
      // propagation. Passive capture neither cancels nor redirects scrolling.
      addEventListener('wheel',startJourney,{passive:true,capture:true});
      addEventListener('touchmove',startJourney,{passive:true,capture:true});
      addEventListener('keydown',startJourney,{passive:true,capture:true});
      addEventListener('pointerdown',event=>{
        // A button is not a scroll gesture. MAG/ASK/menu/language actions
        // keep their original interaction owner; real hash navigation and
        // explicit chapter controls are handled by their dedicated events.
        const target=event.target;
        if(event.isTrusted&&target&&typeof target.closest==='function'&&
           !target.closest('button,a,input,textarea,select,[contenteditable="true"],[role="button"],[role="textbox"]')&&
           event.clientX>=document.documentElement.clientWidth-20)
          startJourney(event);
      },{passive:true});
      addEventListener('hashchange',()=>startJourney(null),{passive:true});
      addEventListener('formatx:mag-chapter-toggle',()=>startJourney(null),{passive:true});
      addEventListener('formatx:sectionnavigation',event=>{
        const {source,hash}=event.detail||{};
        // The canonical menu replaces the hash without firing hashchange.
        if((source==='mini-mag-r459'&&hash!=='#hero')||
           (source==='control-owner-r268'&&hash==='#pricing'&&location.hash===hash))startJourney(null);
      },{passive:true});
    }
    addEventListener('formatx:live-os-console-open',invalidate,{passive:true});
    sceneObserver=new ResizeObserver(()=>invalidate());
    addEventListener('formatx:late-reading-sections-ready',retainLateMobileReading,{passive:true});
    for(const [type,handler] of [['pointerover',onReactionEnter],['pointerout',onReactionLeave],['focusin',onReactionEnter],['focusout',onReactionLeave],['pointerdown',onReactionEnter],['pointerup',releaseTouchReaction],['pointercancel',releaseTouchReaction]])
      document.addEventListener(type,handler,{passive:true,capture:true});
    createHandoff();
    // If the introductory film completed before this deferred module loaded,
    // its overlay will already have been removed. It must never replay here.
    // R2674: defer modules may initialize before the parser removes the
    // skipped intro shell at DOMContentLoaded. Reconcile again after parser
    // ownership settles; skipped intro has no film-completion event.
    reconcileIntroOwnership();
    if(!introDone&&document.readyState!=='complete'){
      document.addEventListener('DOMContentLoaded',()=>{
        if(reconcileIntroOwnership())invalidate();
      },{once:true});
    }
    discover();
    if(scenes.length<2){root.dataset.fxArchiveExperience='no-scenes';return;}
    archiveConnectQueue.request();
    addEventListener('formatx:real3dready',()=>archiveConnectQueue.request(),{passive:true});
    addEventListener('scroll',invalidate,{passive:true});
    addEventListener('resize',()=>{idleComposed=false;invalidate();},{passive:true});
    addEventListener('formatx:cinematicscene',invalidate,{passive:true});
    document.addEventListener('click',event=>{
      const link=event.target?.closest?.('[data-fx-payment-qr-jump-r2760]');
      if(!link||disposed||!archiveActive||current?.s.key!=='licensing')return;
      if(!current.s.cinemaPanel?.contains(link))return;
      if(activateSceneHotspot(current.s))event.preventDefault();
    });
    addEventListener('formatx:platformstatusready',()=>{
      if(!disposed&&archiveActive){attachPlatformStatus();invalidate();}
    },{passive:true});
    // Native title toggles also update the two scene hit targets immediately.
    addEventListener('formatx:mag-chapter-toggle',()=>syncSceneDisclosure(hotspotScene),{passive:true});
    addEventListener('formatx:livingready',()=>{
      if(disposed)return;
      idleComposed=false;
      discover();invalidate();
    },{passive:true});
    document.addEventListener('formatx:magbirthcomplete',()=>{
      introDone=true;
      idleComposed=false;
      setData(root,'fxArchiveIntroHandoffR2674','film-complete');
      invalidate();
    },{passive:true});
    addEventListener('formatx:languagechange',()=>{
      idleComposed=false;
      invalidate();
    },{passive:true});
    // R2288: preserve original folios, controls and native scene pass
    // when the document is put into the browser back/forward cache.
    function onPageHide(event){
      archiveConnectSuspended=true;
      archiveConnectQueue.cancel();
      clearArchiveReaction();
      cancelRackDelivery();
      if(!event.persisted){stop();return;}
      if(raf)cancelAnimationFrame(raf);
      if(domRaf)cancelAnimationFrame(domRaf);
      if(gpuTailTimer)clearTimeout(gpuTailTimer);
      cancelTransitAck();lastPaintedSelection=null;
      raf=domRaf=gpuTailTimer=0;
      root.dataset.fxArchiveLifecycleR2288='suspended';
    }
    function onPageShow(event){
      if(event.persisted){
        archiveConnectSuspended=false;
        archiveConnectQueue.request();
        lastSyncedCinemaHost=undefined;
        lastGpu=0;
        root.dataset.fxArchiveLifecycleR2288='restored';
      }
      idleComposed=false;invalidate();
    }
    addEventListener('pageshow',onPageShow,{passive:true});
    document.addEventListener('visibilitychange',()=>{
      if(document.hidden){clearArchiveReaction();cancelRackDelivery();}
      else{idleComposed=false;invalidate();}
    },{passive:true});
    reduced.addEventListener('change',()=>{if(reduced.matches)stop();},{passive:true});
    addEventListener('pagehide',onPageHide,{passive:true});
    invalidate();
  }
  window.FormatXArchiveExperience={
    version:VERSION,get scenes(){return scenes.map(s=>({key:s.key,source:s.source,id:s.scrollAnchor?.id||s.node.id||s.selector}));},
    get state(){return{active:archiveActive,scene:current?.s.key||null,progress:current?.progress??0,frames:painted,quality,updates,disposed,raf,scrollY,lastUpdateScroll:root.dataset.fxArchiveUpdateScroll||null,error:root.dataset.fxArchiveError||null,
      targetFrameMs:PerformanceManager.frameInterval(),
      idleFastPathSkips,idleComposed,styleWrites,styleSkips,
      cpuSubmitMs:PerformanceManager.samples?Number(PerformanceManager.emaMs.toFixed(2)):null,
      cpuSamples:PerformanceManager.samples,domComposes,
      reactorProof:{entryFrames:reactorProof.entryFrames,corridorFrames:reactorProof.corridorFrames,chapters:Array.from(reactorProof.chapters),peakAlpha:reactorProof.peakAlpha}};},
    refresh:()=>{if(!disposed){discover();invalidate();}},setQuality:value=>{if(!disposed)PerformanceManager.setQuality(value);}
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
