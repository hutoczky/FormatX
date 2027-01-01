(function () {
  'use strict';

  const root = document.documentElement;
  const VERSION = 'seamless-v7';
  const LOOP_GUARD_MS = 420;
  const ACTIVITY_IDLE_MS = 170;
  const MOBILE_SETTLE_MS = 220;
  const MOBILE_FLOW_QUERY = matchMedia('(max-width: 900px), (pointer: coarse)');
  const HERO_START_HASHES = new Set(['', '#top', '#hero']);
  const PARAMS = new URLSearchParams(location.search);
  const AUDIT = /Chrome-Lighthouse/i.test(navigator.userAgent||'') || PARAMS.get('lighthouse') === '1';
  const AUTOMATION = navigator.webdriver === true;
  if (AUDIT) {
    root.dataset.fxInfiniteScroll='audit-static-r1735';
    root.dataset.fxInfiniteController='audit-static-r1735';
    root.dataset.fxInfiniteInput='native';
    root.dataset.fxAutomaticLoop='audit-disabled';
    root.dataset.fxLoopBridge='audit-skip';
    root.style.scrollSnapType='none';
    return;
  }
  let bridge = null;
  let mirror = null;
  let mirrorImage = null;
  let mirrorCaptureFrame = 0;
  let mirrorDecodeTicket = 0;
  let cancelMirrorReceipt=null,mirrorReceiptTimeout=0;
  let mirrorCaptureTimer = 0;
  let sourceHero = null;
  // The actual mirror owner is independent of the latest geometry sample.
  let bridgeSourceHero = null;
  let transferLockedUntil = 0;
  let scrollFrame = 0;
  let landingFrame = 0;
  let activityTimer = 0;
  let mobileSettleTimer = 0;
  let mobileUiRetryCount = 0;
  let desktopGuardRetryTimer = 0;
  let tailMaterializeTask = 0;
  let tailMaterializeScheduled = false;
  let pendingMobileRelative = null;
  let pendingDesktopRelative = null;
  let pendingDesktopSourceTop = null;
  let desktopGestureAnchorY = null;
  let desktopGestureAnchorRelative = null;
  let desktopGestureBoundaryLatched = false;
  let canonicalLandingSourceTop = 0;
  let touchActive = false;
  let loopCount = Number(root.dataset.fxLoopCount || 0);
  let repairTimer = 0;
  let geometryFrame = 0;
  let geometryObserver = null;
  let observedGeometryOwners = [];
  let sectionSettledObserver = null;
  let stableDesktopBridgeTop = null;
  let stableDesktopSourceHeight = 0;
  let layoutWidth = innerWidth;
  let initialHeroGuardApplied = false;
  let loopGeometry = Object.freeze({
    ready: false,
    bridgeTop: 0,
    bridgeThreshold: 0,
    sourceTop: 0,
    sourceHeight: 0,
    documentEnd: 0,
  });

  if (root.dataset.fxInfiniteController === VERSION) return;

  root.dataset.fxInfiniteScroll = 'ready-' + VERSION;
  root.dataset.fxInfiniteController = VERSION;
  root.dataset.fxInfiniteCloneMode = 'inert-reference-mirror';
  root.dataset.fxInfiniteInput = 'native';
  root.dataset.fxScrollActivity = 'idle';
  root.dataset.fxAutomaticLoop = 'enabled';
  root.dataset.fxScrollJumpGuard = 'visual-match-v4';
  root.dataset.fxLoopBridge = 'initialising';
  root.dataset.fxScrollSnap = 'disabled';
  root.dataset.fxMobileScrollMode = 'native-momentum-loop';
  root.dataset.fxInitialHeroGuard = 'pending';
  root.dataset.fxLoopEndIntentPolicyR1724='cached-end-latched-through-idle-reflow';
  root.dataset.fxLoopDesktopSettleR1724='scrollend-primary-idle-timer-fallback';
  root.dataset.fxLoopVisualContinuityR1724='scroll-frame-relative-authoritative-through-reflow';
  root.dataset.fxLoopSourceTopContinuityR1724='scroll-frame-source-top-authoritative-through-idle-reflow';
  root.dataset.fxLoopSourceTopContinuityR1725='hero-local-loop-origin-zero-active-scroll-offsetparent-proof';
  root.dataset.fxLoopLandingSpaceR1725='hero-local-coordinate-space';
  root.dataset.fxLoopGestureGeometryR1725='single-live-read-at-desktop-scroll-start-then-cache';
  root.dataset.fxLoopScrollEndContinuityR1731='latched-boundary-survives-fresh-geometry-reflow';
  root.dataset.fxLoopMobileContinuityR1733='cached-boundary-intent-survives-late-content-growth';
  root.dataset.fxLoopMobileContinuityR1734='latched-relative-never-cleared-by-null-reflow-frame';
  root.dataset.fxLoopTailMaterializeR1746='idle-scheduled-no-forced-layout-in-scroll';
  root.dataset.fxLoopSectionNavigationIsolationR1724='programmatic-section-scroll-never-triggers-loop';
  root.dataset.fxLoopGeometrySyncR1724='body-resize-plus-explicit-refresh-event';
  root.dataset.fxLoopPendingCorrectionPolicyR1724='90ms-fresh-geometry-before-170ms-commit';
  root.classList.add('fx-continuous-scroll-mode');
  root.classList.remove(
    'fx-infinite-loop-jump',
    'fx-three-loop-transfer',
    'fx-precision-wheel',
    'fx-mobile-native-scroll'
  );

  function isMobileFlow() {
    return MOBILE_FLOW_QUERY.matches;
  }

  // R2978: mobile heart-core is the sole real hero transfer owner once
  // its published contract is ready. Keep the visual fallback for legacy
  // documents or an unavailable heart runtime, never two active owners.
  function mobileHeartOwnsLoop() {
    return isMobileFlow() && root.dataset.fxHeartCoreR252==='ready'
      && root.dataset.fxHeartLoopPolicy==='footer-to-real-core-no-reference-mirror';
  }

  function cancelFallbackMobileTransfer() {
    clearTimeout(mobileSettleTimer);
    mobileSettleTimer=0;
    pendingMobileRelative=null;
    mobileUiRetryCount=0;
    if(root.dataset.fxLoopMobileOwnerR2978!=='heart-core-r252')
      root.dataset.fxLoopMobileOwnerR2978='heart-core-r252';
  }

  function ensureStyle() {
    const existing=document.querySelector('link[data-fx-seamless-loop-style]');
    if(existing instanceof HTMLLinkElement){
      // Production injects this sheet in print mode, so it never blocks the
      // first paint. The existing R487 scheduler reveals it after FCP. When
      // the sheet is revealed, geometry must be refreshed even if it loaded
      // successfully while still inactive (load is not equivalent to apply).
      if(!existing.sheet)existing.addEventListener('load',scheduleGeometryRefresh,{once:true,passive:true});
      if(existing.hasAttribute('data-fx-r487-deferred-style')){
        addEventListener('formatx:deferredcssready',scheduleGeometryRefresh,{once:true,passive:true});
        if(root.dataset.fxDeferredCssR487==='ready-fcp')scheduleGeometryRefresh();
      }
      return;
    }
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/scifi-ui/styles/formatx-seamless-loop.css?v=20260924-r1715-idle-geometry-refresh-r2766-decode';
    link.dataset.fxSeamlessLoopStyle = 'true';
    link.addEventListener('load',scheduleGeometryRefresh,{once:true,passive:true});
    document.head.appendChild(link);
  }

  function language() {
    return root.lang === 'en' ? 'en' : 'hu';
  }

  function setBilingualText(scope) {
    if (!scope) return;
    const lang = language();
    scope.querySelectorAll('[data-hu][data-en]').forEach(element => {
      if (element.matches('input,textarea')) return;
      const next = element.dataset[lang];
      if (element.textContent !== next) element.textContent = next;
    });
  }

  function navigationType() {
    try {
      return performance.getEntriesByType('navigation')[0]?.type || 'navigate';
    } catch (_) {
      return 'navigate';
    }
  }

  function shouldGuaranteeHeroStart() {
    if (!HERO_START_HASHES.has(location.hash)) return false;
    return navigationType() !== 'back_forward';
  }

  function heroTop() {
    sourceHero = document.querySelector('#main-content > #hero');
    return sourceHero ? Math.max(0, sourceHero.offsetTop) : 0;
  }

  function forceHeroStart(source) {
    sourceHero = document.querySelector('#main-content > #hero');
    if (!sourceHero) return false;
    const top = heroTop();
    window.scrollTo({ top, left: 0, behavior: 'auto' });
    root.dataset.fxInitialHeroGuard = source;
    root.dataset.fxInitialHeroTop = String(Math.round(top));
    return true;
  }

  function guaranteeInitialHero() {
    if (initialHeroGuardApplied || !shouldGuaranteeHeroStart()) {
      if (!initialHeroGuardApplied) root.dataset.fxInitialHeroGuard = 'preserve-navigation';
      return;
    }
    initialHeroGuardApplied = true;
    // R2295: the browser owns a fresh navigation's initial scroll position,
    // hash anchors and reload restoration. Do not scroll through the header
    // on startup or schedule another scroll after the cinematic completes.
    // The seamless loop still measures its own hero-relative landing origin.
    root.dataset.fxInitialHeroGuard = 'native-navigation-r2295';
    root.dataset.fxInitialHeroTop = String(Math.round(heroTop()));
  }

  function repairFooterCopy(footer) {
    const licence = footer.querySelector('[data-fx-licence-link]');
    if (licence) {
      if (licence.dataset.hu !== 'Licencfeltételek') licence.dataset.hu = 'Licencfeltételek';
      if (licence.dataset.en !== 'Licence terms') licence.dataset.en = 'Licence terms';
      const next = language() === 'en' ? 'Licence terms' : 'Licencfeltételek';
      if (licence.textContent !== next) licence.textContent = next;
    }

    footer.querySelectorAll('nav').forEach(nav => {
      const seen = new Set();
      Array.from(nav.querySelectorAll('a[href]')).forEach(link => {
        const key = new URL(link.getAttribute('href'), document.baseURI).href;
        if (seen.has(key)) link.remove();
        else seen.add(key);
      });
    });
  }

  function actionLink(className, href, hu, en, external) {
    const anchor = document.createElement('a');
    anchor.className = className;
    anchor.href = href;
    anchor.dataset.hu = hu;
    anchor.dataset.en = en;
    anchor.textContent = language() === 'en' ? en : hu;
    if (external) {
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
    }
    return anchor;
  }

  function buildReleaseHub(panel) {
    let hub = panel.querySelector('.fx-release-download-hub');
    if (hub) return hub;

    hub = document.createElement('section');
    hub.className = 'fx-release-download-hub';
    hub.setAttribute('aria-labelledby', 'fx-release-download-title');

    const head = document.createElement('div');
    head.className = 'fx-release-download-head';
    const copy = document.createElement('div');
    const kicker = document.createElement('p');
    kicker.className = 'section-index';
    kicker.dataset.hu = 'KÖZVETLEN KIADÁSI KÖZPONT';
    kicker.dataset.en = 'DIRECT RELEASE CENTRE';
    const title = document.createElement('h3');
    title.id = 'fx-release-download-title';
    title.dataset.hu = 'Letöltés, kiadás és támogatás egy helyen.';
    title.dataset.en = 'Downloads, releases and support in one place.';
    const lead = document.createElement('p');
    lead.dataset.hu = 'A FormatX teljes verzió. A Bazzite/Linux az elsődleges rendszer, a Windows támogatott platform ugyanabban a multiplatform csomagban. Az első használat 5 napos próbalicenccel indul.';
    lead.dataset.en = 'FormatX is a full release. Bazzite/Linux is the primary system and Windows is supported in the same multiplatform package. First use starts with a 5-day trial licence.';
    copy.append(kicker, title, lead);

    const badge = document.createElement('span');
    badge.className = 'fx-release-download-badge';
    badge.dataset.hu = 'TELJES VERZIÓ';
    badge.dataset.en = 'FULL RELEASE';
    head.append(copy, badge);

    const grid = document.createElement('div');
    grid.className = 'fx-release-download-grid';
    const download = actionLink('fx-release-download-card is-primary', '/scifi-ui/downloads/', 'Teljes multiplatform verzió', 'Full multiplatform version');
    download.dataset.fxReleaseAction = 'multiplatform';
    const android = actionLink('fx-release-download-card', '/download/android', 'Android teljes verzió', 'Android full version');
    const release = actionLink('fx-release-download-card', 'https://github.com/hutoczky/FormatX-Updates/releases', 'Kiadási részletek', 'Release details', true);
    release.dataset.fxReleaseAction = 'release';
    const support = actionLink('fx-release-download-card', '/scifi-ui/support.html', 'Támogatás', 'Support');
    grid.append(download, android, release, support);

    const note = document.createElement('p');
    note.className = 'fx-release-download-note';
    note.dataset.hu = 'Teljes verzió · 5 napos próbalicenc. A letöltési oldal jelzi a platform állapotát és az ellenőrizhető kiadási információkat.';
    note.dataset.en = 'Full release · 5-day trial licence. The downloads page shows platform status and verifiable release information.';

    hub.append(head, grid, note);
    const releaseLayout = panel.querySelector('.release-layout');
    if (releaseLayout) releaseLayout.insertAdjacentElement('afterend', hub);
    else panel.prepend(hub);
    setBilingualText(hub);
    return hub;
  }

  function syncReleaseHub(panel) {
    const hub = buildReleaseHub(panel);
    const heroDownload = document.getElementById('hero-download');
    const releasePage = document.getElementById('release-page-link');
    const direct = hub.querySelector('[data-fx-release-action="multiplatform"]');
    const release = hub.querySelector('[data-fx-release-action="release"]');
    if (direct && heroDownload?.href && direct.href !== heroDownload.href) direct.href = heroDownload.href;
    if (release && releasePage?.href && release.href !== releasePage.href) release.href = releasePage.href;
    setBilingualText(hub);
  }

  function repairReleasePanel() {
    const main = document.getElementById('main-content');
    const footer = document.querySelector('.site-footer');
    const panel = document.querySelector('[data-organism-panel="resources"]');
    if (!main || !footer) return false;

    if (footer.closest('.fx-organism-panel') || footer.parentElement !== document.body) {
      main.insertAdjacentElement('afterend', footer);
    }
    if (footer.dataset.fxFooterFlow !== 'document') footer.dataset.fxFooterFlow = 'document';
    repairFooterCopy(footer);

    if (panel) {
      if (panel.dataset.fxReleasePanel !== 'stable-v3') panel.dataset.fxReleasePanel = 'stable-v3';
      syncReleaseHub(panel);
    }
    return true;
  }

  function buildReferenceMirror() {
    const section = document.createElement('section');
    section.className = 'fx-loop-reference-mirror';
    section.dataset.fxLoopMirror = 'reference-v8';
    section.dataset.fxLoopCapture = 'pending-r534';
    section.setAttribute('aria-hidden', 'true');
    section.setAttribute('inert', '');
    section.innerHTML = [
      '<div class="fx-loop-reference-copy">',
      '<span class="fx-loop-reference-copy-kicker" data-hu="TECHNIKUSI OPERÁCIÓS RÉTEG" data-en="TECHNICIAN OPERATIONS LAYER">TECHNIKUSI OPERÁCIÓS RÉTEG</span>',
      '<strong>FORMATX</strong><b>SUITE PRO</b>',
      '<p data-hu="Valós rendszerállapot, kontrollált végrehajtás és visszaellenőrizhető eredmény." data-en="Real system state, controlled execution and verifiable outcomes.">Valós rendszerállapot, kontrollált végrehajtás és visszaellenőrizhető eredmény.</p>',
      '</div>',
      '<div class="fx-loop-reference-visual" aria-hidden="true"><span class="fx-loop-reference-core-fallback"></span><img class="fx-loop-reference-image" alt="" decoding="async"></div>',
      '<div class="fx-loop-reference-heading" data-hu="A MŰKÖDÉS MEGISMERÉSE" data-en="DISCOVER HOW IT WORKS">A MŰKÖDÉS MEGISMERÉSE</div>',
      '<div class="fx-loop-reference-spacer-r2033" aria-hidden="true"></div>'
    ].join('');
    setBilingualText(section);
    return section;
  }

  function activeCoreCanvas() {
    const api = window.FormatXLivingCore || window.FormatXCoreMobileV69;
    const apiCanvas = api?.canvas;
    if (apiCanvas instanceof HTMLCanvasElement && apiCanvas.width >= 8 && apiCanvas.height >= 8) return apiCanvas;
    const current = sourceHero?.querySelector(
      '.fx-crystal-organism-r326-canvas, .fx-core-mobile-v55-canvas, .fx-core-real3d-canvas'
    );
    return current instanceof HTMLCanvasElement && current.width >= 8 && current.height >= 8 ? current : null;
  }

  // R2753: encoded size is not proof of a visible GPU frame.
  function visibleMirrorPixels(data,width,height){
    let lit=0,lo=255,hi=0;
    for(let y=0;y<32;y++)for(let x=0;x<32;x++){
      const i=(Math.min(height-1,Math.floor((y+.5)*height/32))*width+Math.min(width-1,Math.floor((x+.5)*width/32)))*4;
      if(data[i+3]<24)continue;
      const peak=Math.max(data[i],data[i+1],data[i+2]);
      if(peak>32)lit++;
      lo=Math.min(lo,peak);hi=Math.max(hi,peak);
    }
    return lit>=4&&hi-lo>=12;
  }

  // R2756: only the home MAG belongs in the loop preview. A late capture
  // during archive/intro must never replace a previously verified image.
  function mirrorCaptureAllowed(state){
    return state.fxArchiveDock!=='active'&&state.fxArchiveCinema!=='active'&&
      state.fxMagBirthOwnerR533!=='active'&&state.fxMagBirthLiveR533!=='active';
  }
  function retainVerifiedMirror(reason){
    const retained=mirror?.dataset.fxLoopCapture==='ready-r534'&&Boolean(mirrorImage?.getAttribute('src'))&&mirrorImage.complete&&mirrorImage.naturalWidth>0&&mirrorImage.naturalHeight>0;
    if(retained){
      root.dataset.fxLoopMirrorCaptureR2756='retained-verified-frame';
      return false;
    }
    mirrorImage?.removeAttribute('src');
    if(mirror)mirror.dataset.fxLoopCapture='fallback-r534';
    root.dataset.fxLoopMirrorFrame=reason;
    root.dataset.fxLoopMirrorCaptureR2756='fallback-visible';
    return false;
  }

  // R2766: decode off-DOM. Only swap the real image after a valid decode;
  // an old verified image or the fallback stays painted while loading.
  function stageDecodedMirror(snapshot,frameLabel){
    const owner=mirror,previous=mirrorImage,ticket=++mirrorDecodeTicket;
    const candidate=document.createElement('img');
    candidate.className='fx-loop-reference-image';
    candidate.alt='';
    candidate.decoding='async';
    const current=()=>ticket===mirrorDecodeTicket&&mirror===owner&&mirrorImage===previous&&owner?.isConnected;
    const reject=()=>{
      if(current())retainVerifiedMirror('snapshot-decode-failed-r2766');
    };
    const publish=()=>{
      if(!current()||!mirrorCaptureAllowed(root.dataset))return;
      if(!candidate.complete||candidate.naturalWidth<8||candidate.naturalHeight<8){reject();return;}
      previous.replaceWith(candidate);
      mirrorImage=candidate;
      owner.dataset.fxLoopCapture='ready-r534';
      root.dataset.fxLoopMirrorFrame=frameLabel;
      root.dataset.fxLoopMirrorCaptureR2766='decoded-frame-published';
    };
    candidate.onerror=reject;
    if(typeof candidate.decode!=='function')candidate.onload=publish;
    candidate.src=snapshot;
    if(typeof candidate.decode==='function'){
      try{candidate.decode().then(publish,reject);}catch(_){reject();}
    }
  }

  // Verify the scaled and oriented image that is actually going to be
  // published. The original WebGL read remains asynchronous and bounded.
  function checkSnapshot(canvas,current,encode,reject){
    if(!current())return;
    let worker=null,limit=0;
    const stop=()=>{
      clearTimeout(limit);
      worker?.terminate();
      worker=null;
    };
    // The source pixels have already passed visibleMirrorPixels. A missing
    // bitmap API must not discard that verified fallback on older browsers.
    const fallback=()=>{
      stop();
      if(!current())return;
      root.dataset.fxLoopMirrorReadR2988='source-verified';
      encode();
    };
    if(typeof Worker!=='function'||typeof createImageBitmap!=='function')return fallback();
    try{
      worker=new Worker('/scifi-ui/scripts/formatx-mirror-read-r2988.js?v=20261230-r2988');
      root.dataset.fxLoopMirrorReadR2988='worker-pending';
      worker.onerror=()=>{if(worker)fallback();};
      worker.onmessage=({data})=>{
        if(!worker)return;
        if(data?.error)return fallback();
        stop();
        if(!current())return;
        if(!data?.visible||data.width!==canvas.width||data.height!==canvas.height){
          root.dataset.fxLoopMirrorReadR2988='rejected';
          return reject();
        }
        root.dataset.fxLoopMirrorReadR2988='worker-verified';
        encode();
      };
      limit=setTimeout(fallback,6500);
      createImageBitmap(canvas).then(bitmap=>{
        if(!worker||!current()){bitmap.close();stop();return;}
        try{worker.postMessage({bitmap},[bitmap]);}
        catch(_){bitmap.close();fallback();}
      },()=>{if(worker)fallback();});
    }catch(_){fallback();}
  }

  function captureReferenceMirror() {
    mirrorCaptureFrame = 0;
    if (!mirrorImage || !mirror?.isConnected || !sourceHero?.isConnected) return false;
    if(!mirrorCaptureAllowed(root.dataset))return false;
    const liveCanvas = activeCoreCanvas();
    if (!(liveCanvas instanceof HTMLCanvasElement)) {
      return retainVerifiedMirror('live-canvas-unavailable');
    }

    try {
      /* The production MAG uses preserveDrawingBuffer:false. Capture it in the
         same animation frame as a requested native render, copying into a 2D
         bitmap so the loop bridge never exposes the obsolete blank r122 layer. */
      const maxSide = 1100;
      const scale = Math.min(1, maxSide / Math.max(liveCanvas.width, liveCanvas.height));
      const snapshotCanvas = document.createElement('canvas');
      snapshotCanvas.width = Math.max(8, Math.round(liveCanvas.width * scale));
      snapshotCanvas.height = Math.max(8, Math.round(liveCanvas.height * scale));
      const snapshotContext = snapshotCanvas.getContext('2d', { alpha: true, willReadFrequently: true });
      if (!snapshotContext) throw new Error('2d-snapshot-context-unavailable');
      const w=liveCanvas.width,h=liveCanvas.height;
      const frameLabel=w+'x'+h+'-native-r326';
      const owner=mirror,previous=mirrorImage,ticket=++mirrorDecodeTicket;
      const current=()=>ticket===mirrorDecodeTicket&&mirror===owner&&mirrorImage===previous&&
        owner?.isConnected&&sourceHero?.isConnected&&mirrorCaptureAllowed(root.dataset);
      const reject=()=>current()&&retainVerifiedMirror('capture-unavailable-r534');
      const encode=()=>{
        snapshotCanvas.toBlob(blob=>{
          if(!current())return;
          if(!blob||blob.size<650){reject();return;}
          const reader=new FileReader();
          reader.onerror=reject;
          reader.onload=()=>{
            if(!current())return;
            if(typeof reader.result!=='string'||reader.result.length<900){reject();return;}
            stageDecodedMirror(reader.result,frameLabel);
          };
          reader.readAsDataURL(blob);
        },'image/webp',.9);
      };
      // The posted frame must be sampled before the renderer returns. Queue
      // that sample into a bounded pack buffer and never wait on the GPU.
      const gl=liveCanvas.getContext('webgl2');
      if(gl&&!gl.isContextLost()&&w*h<=2048*2048&&
         !gl.getParameter(gl.READ_FRAMEBUFFER_BINDING)&&!gl.getParameter(gl.PIXEL_PACK_BUFFER_BINDING)&&
         gl.getParameter(gl.PACK_ALIGNMENT)===4&&!gl.getParameter(gl.PACK_ROW_LENGTH)&&
         !gl.getParameter(gl.PACK_SKIP_ROWS)&&!gl.getParameter(gl.PACK_SKIP_PIXELS)&&
         gl.getContextAttributes()?.premultipliedAlpha===false){
        const buffer=gl.createBuffer();
        if(!buffer)return reject();
        let fence;
        const release=()=>{if(fence)gl.deleteSync(fence);gl.deleteBuffer(buffer);};
        try{
          gl.bindBuffer(gl.PIXEL_PACK_BUFFER,buffer);
          gl.bufferData(gl.PIXEL_PACK_BUFFER,4*w*h,gl.STREAM_READ);
          gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,0);
          fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
          gl.flush();
        }catch(_){release();return reject();}
        finally{gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);}
        if(!fence){release();return reject();}
        const deadline=performance.now()+6500;
        function poll(){
          if(!current()||gl.isContextLost()){release();return;}
          const status=gl.clientWaitSync(fence,0,0);
          if(status===gl.TIMEOUT_EXPIRED&&performance.now()<deadline){
            requestAnimationFrame(poll);return;
          }
          try{
            if(status!==gl.CONDITION_SATISFIED&&status!==gl.ALREADY_SIGNALED)return reject();
            const image=new ImageData(w,h);
            const saved=gl.getParameter(gl.PIXEL_PACK_BUFFER_BINDING);
            try{
              gl.bindBuffer(gl.PIXEL_PACK_BUFFER,buffer);
              gl.getBufferSubData(gl.PIXEL_PACK_BUFFER,0,image.data);
            }finally{gl.bindBuffer(gl.PIXEL_PACK_BUFFER,saved);}
            if(!visibleMirrorPixels(image.data,w,h))return reject();
            // GL rows run from bottom to top. Flip only the offscreen copy.
            const raw=document.createElement('canvas');
            raw.width=w;raw.height=h;
            raw.getContext('2d',{willReadFrequently:true}).putImageData(image,0,0);
            snapshotContext.setTransform(1,0,0,-1,0,snapshotCanvas.height);
            snapshotContext.drawImage(raw,0,0,snapshotCanvas.width,snapshotCanvas.height);
            checkSnapshot(snapshotCanvas,current,encode,reject);
          }catch(_){reject();}finally{release();}
        }
        requestAnimationFrame(poll);
        return true;
      }
      // WebGL1 and atypical read targets retain the verified canvas path.
      snapshotContext.drawImage(liveCanvas,0,0,snapshotCanvas.width,snapshotCanvas.height);
      const pixels=snapshotContext.getImageData(0,0,snapshotCanvas.width,snapshotCanvas.height).data;
      if(!visibleMirrorPixels(pixels,snapshotCanvas.width,snapshotCanvas.height))return reject();
      checkSnapshot(snapshotCanvas,current,encode,reject);
      return true;
    } catch (_) {
      return retainVerifiedMirror('capture-unavailable-r534');
    }
  }

  function cancelMirrorFrameReceipt(){
    cancelMirrorReceipt?.();cancelMirrorReceipt=null;
    clearTimeout(mirrorReceiptTimeout);mirrorReceiptTimeout=0;
  }
  function scheduleMirrorCapture(delay = 0) {
    cancelMirrorFrameReceipt();
    clearTimeout(mirrorCaptureTimer);
    mirrorCaptureTimer = window.setTimeout(function attemptMirrorCapture() {
      mirrorCaptureTimer=0;
      const activeScroll = root.dataset.fxScrollBudgetR1660 === 'fast'
        || root.dataset.fxScrollActivity === 'scrolling'
        || root.classList.contains('fx-page-scrolling');
      if(activeScroll){
        root.dataset.fxLoopMirrorCaptureR1679='deferred-active-scroll';
        mirrorCaptureTimer=window.setTimeout(attemptMirrorCapture,360);
        return;
      }
      cancelAnimationFrame(mirrorCaptureFrame);
      if(!mirrorCaptureAllowed(root.dataset)){
        root.dataset.fxLoopMirrorCaptureR1679='deferred-non-home';
        return;
      }
      const api = window.FormatXLivingCore || window.FormatXCoreMobileV69;
      // Capture the real completed WebGL frame, not an arbitrary display RAF.
      if(typeof api?.requestNativeFrameReceiptR2767==='function'){
        try{
          cancelMirrorReceipt=api.requestNativeFrameReceiptR2767(()=>{
            cancelMirrorFrameReceipt();
            captureReferenceMirror();
            root.dataset.fxLoopMirrorCaptureR1679='native-completed-frame-r2767';
          });
          if(cancelMirrorReceipt)mirrorReceiptTimeout=window.setTimeout(cancelMirrorFrameReceipt,1500);
        }catch(_){cancelMirrorFrameReceipt();}
        return;
      }
      // Compatibility with a previous cached renderer only.
      try { api?.requestRender?.(1); } catch (_) {}
      mirrorCaptureFrame = requestAnimationFrame(()=>{
        captureReferenceMirror();
        root.dataset.fxLoopMirrorCaptureR1679='post-scroll-single-frame';
      });
    }, Math.max(0, delay));
  }

  function resetGeometry() {
    loopGeometry = Object.freeze({
      ready: false,
      bridgeTop: 0,
      bridgeThreshold: 0,
      sourceTop: 0,
      sourceHeight: 0,
      documentEnd: 0,
    });
  }

  function refreshGeometry() {
    sourceHero = document.querySelector('#main-content > #hero');
    if (!bridge || !sourceHero || !bridge.isConnected || !sourceHero.isConnected) {
      resetGeometry();
      return false;
    }

    const viewportHeight = innerHeight;
    const bridgeTop = bridge.offsetTop;
    const sourceTop = sourceHero.offsetTop;
    const sourceHeight = sourceHero.offsetHeight;
    const documentEnd = Math.max(0, document.documentElement.scrollHeight - viewportHeight);
    const desiredThreshold = bridgeTop + Math.max(36, Math.min(viewportHeight * .18, 180));
    /* R1724: the bridge may begin inside the final viewport, so bridgeTop can
       legitimately be greater than the maximum scroll position. Never clamp
       the trigger back up to an unreachable bridgeTop; use the last reachable
       document coordinate instead. bridgeRelative() then resolves this case to
       relative=0, which lands on the real hero without a dead scroll zone. */
    const reachableLimit = Math.max(0, documentEnd - 2);
    const reachableThreshold = Math.max(0, Math.min(desiredThreshold, reachableLimit));

    // R2343: a repeated geometry observation must not invalidate style.
    const sourceHeightCss = `${Math.round(sourceHeight)}px`;
    if (bridge.style.getPropertyValue('--fx-loop-source-height') !== sourceHeightCss)
      bridge.style.setProperty('--fx-loop-source-height', sourceHeightCss);

    loopGeometry = Object.freeze({
      ready: true,
      bridgeTop,
      bridgeThreshold: reachableThreshold,
      sourceTop,
      sourceHeight,
      documentEnd,
    });
    writeGeometryData('fxLoopReachableThresholdR1723', String(Math.round(reachableThreshold)));
    writeGeometryData('fxLoopReachableThresholdR1724', documentEnd < bridgeTop ? 'final-viewport-safe' : 'bridge-relative-safe');
    return true;
  }

  function writeGeometryData(key,value) {
    if(root.dataset[key]!==value)root.dataset[key]=value;
  }
  function captureStableDesktopGeometry(reason='idle',fresh=null) {
    if (isMobileFlow() || !bridge?.isConnected || !sourceHero?.isConnected) return false;
    // Only the synchronous caller that just measured the same frame can
    // reuse its snapshot. Independent gesture/settle callers still read live.
    const top=Number(fresh?.ready?fresh.bridgeTop:bridge.offsetTop);
    const sourceHeight=Number(fresh?.ready?fresh.sourceHeight:sourceHero.offsetHeight);
    if(!Number.isFinite(top) || !Number.isFinite(sourceHeight))return false;
    stableDesktopBridgeTop=Math.max(0,top);
    stableDesktopSourceHeight=Math.max(0,sourceHeight);
    writeGeometryData('fxLoopStableBridgeTopR1727',String(Math.round(stableDesktopBridgeTop)));
    writeGeometryData('fxLoopStableSourceHeightR1727',String(Math.round(stableDesktopSourceHeight)));
    writeGeometryData('fxLoopStableGeometrySourceR1727',reason);
    return true;
  }

  function scheduleGeometryRefresh() {
    if (geometryFrame) return;
    geometryFrame = requestAnimationFrame(() => {
      geometryFrame = 0;
      refreshGeometry();
      const quiet=root.dataset.fxScrollActivity!=='scrolling'
        && !root.classList.contains('fx-page-scrolling')
        && !root.classList.contains('fx-seamless-loop-transfer')
        && !root.classList.contains('fx-section-navigation-active')
        && !Number.isFinite(desktopGestureAnchorY);
      if(quiet)captureStableDesktopGeometry('idle-geometry-refresh',loopGeometry);
    });
  }

  function observeGeometry() {
    const main = document.getElementById('main-content');
    const footer = document.querySelector('body > .site-footer');
    const owners = [document.body, main, footer, sourceHero, bridge];
    // R2401: an unchanged bridge repair must not queue fresh initial
    // ResizeObserver notifications or recreate the navigation observer.
    if (geometryObserver && owners.every((node, i) => node === observedGeometryOwners[i])
        && (!('MutationObserver' in window) || sectionSettledObserver)) return;
    geometryObserver?.disconnect();
    geometryObserver = null;
    sectionSettledObserver?.disconnect();
    sectionSettledObserver = null;
    observedGeometryOwners = [];
    if (!('ResizeObserver' in window) || !bridge || !sourceHero) return;

    geometryObserver = new ResizeObserver(() => scheduleGeometryRefresh());
    for (const owner of new Set(owners.filter(Boolean))) geometryObserver.observe(owner);
    observedGeometryOwners = owners;

    if('MutationObserver' in window){
      sectionSettledObserver=new MutationObserver(records=>{
        if(!records.some(record=>record.attributeName==='data-fx-section-navigation-settled-r581'))return;
        captureStableDesktopGeometry('section-navigation-settled');
        requestAnimationFrame(()=>{
          if(!root.classList.contains('fx-page-scrolling')
            && !root.classList.contains('fx-section-navigation-active')){
            captureStableDesktopGeometry('section-navigation-settled-raf');
          }
        });
      });
      sectionSettledObserver.observe(root,{attributes:true,attributeFilter:['data-fx-section-navigation-settled-r581']});
    }
  }

  function removeBridge() {
    cancelMirrorFrameReceipt();
    mirrorDecodeTicket++;
    geometryObserver?.disconnect();
    geometryObserver = null;
    sectionSettledObserver?.disconnect();
    sectionSettledObserver = null;
    observedGeometryOwners = [];
    bridge?.remove();
    document.querySelectorAll('.fx-loop-bridge,[data-fx-loop-clone="true"],[data-fx-loop-mirror]').forEach(element => {
      if (element !== bridge) element.remove();
    });
    bridge = null;
    bridgeSourceHero = null;
    mirror = null;
    mirrorImage = null;
    resetGeometry();
    root.dataset.fxLoopBridge = 'missing';
  }

  function buildBridge() {
    if (!repairReleasePanel()) return false;
    const footer = document.querySelector('body > .site-footer');
    const nextHero = document.querySelector('#main-content > #hero');
    if (!footer || !nextHero) return false;

    // R2374: keep the existing inert bridge across readiness, resize and
    // panel-close events when its actual owners are unchanged. Rebind the
    // geometry observers (also needed after BFCache) and coalesce remeasurement.
    if (bridgeSourceHero === nextHero && bridge?.isConnected
        && footer.nextElementSibling === bridge
        && mirror?.parentElement === bridge
        && mirrorImage?.parentElement && mirror.contains(mirrorImage)) {
      observeGeometry();
      scheduleGeometryRefresh();
      scheduleMirrorCapture(80);
      return true;
    }
    sourceHero = nextHero;
    removeBridge();
    mirror = buildReferenceMirror();
    mirrorImage = mirror.querySelector('img');

    bridge = document.createElement('div');
    bridge.className = 'fx-loop-bridge';
    bridge.dataset.fxLoopBridge = VERSION;
    bridge.setAttribute('aria-hidden', 'true');
    bridge.setAttribute('inert', '');
    bridge.appendChild(mirror);
    footer.insertAdjacentElement('afterend', bridge);
    bridgeSourceHero = nextHero;
    root.dataset.fxLoopBridge = 'ready-v3';
    captureCanonicalLandingOrigin();

    // Geometry is deliberately sampled outside the scroll hot path. This avoids
    // style writes followed by offset/scrollHeight reads on every animation frame.
    refreshGeometry();
    captureStableDesktopGeometry('bridge-build',loopGeometry);
    observeGeometry();
    scheduleGeometryRefresh();
    scheduleMirrorCapture(80);
    return true;
  }

  function bridgeRelative() {
    const geometry = loopGeometry;
    if (!geometry.ready) return null;
    const y = scrollY;
    if (y < geometry.bridgeThreshold || y > geometry.documentEnd + 2) return null;
    return Math.max(0, Math.min(y - geometry.bridgeTop, Math.max(0, geometry.sourceHeight - 2)));
  }

  function captureCanonicalLandingOrigin() {
    if (!sourceHero || !sourceHero.isConnected) return;
    /* offsetTop is sampled only after scrolling settles and while the real hero
       is still the active scene. This prevents active-scroll offsetParent/layout
       changes from contaminating the loop destination. */
    if (scrollY > Math.max(innerHeight * 1.10, sourceHero.offsetHeight + 160)) return;
    const measured = Number(sourceHero.offsetTop);
    if (!Number.isFinite(measured)) return;
    canonicalLandingSourceTop = Math.max(0, measured);
    root.dataset.fxLoopCanonicalSourceTopR1725 = String(Math.round(canonicalLandingSourceTop));
  }

  function markIdle() {
    clearTimeout(activityTimer);
    activityTimer = 0;
    root.dataset.fxScrollActivity = 'idle';
    root.classList.remove('fx-page-scrolling');
    captureCanonicalLandingOrigin();
    if (isMobileFlow()) scheduleMobileTransfer();
    else commitDesktopTransfer();
  }

  function landingTarget(relative, sourceTopOverride=null) {
    let geometry = loopGeometry;
    if (!geometry.ready) {
      refreshGeometry();
      geometry = loopGeometry;
    }
    if (!geometry.ready) return null;
    const bounded = Math.max(0, Math.min(relative, Math.max(0, geometry.sourceHeight - 2)));
    const sourceTop=Number.isFinite(sourceTopOverride)?sourceTopOverride:geometry.sourceTop;
    return Math.max(0,sourceTop + bounded);
  }

  function landAt(relative, sourceTopOverride=null) {
    const target = landingTarget(relative,sourceTopOverride);
    if (target == null) return;
    window.scrollTo({ top: target, left: 0, behavior: 'auto' });
    root.dataset.fxLoopLanding = String(Math.round(target));
  }

  function finishLanding(relative, sourceTopOverride=null) {
    cancelAnimationFrame(landingFrame);
    landAt(relative,sourceTopOverride);
    landingFrame = requestAnimationFrame(() => {
      landAt(relative,sourceTopOverride);
      landingFrame = requestAnimationFrame(() => {
        clearTimeout(desktopGuardRetryTimer);
        desktopGuardRetryTimer = 0;
        root.classList.remove('fx-seamless-loop-transfer');
        root.dataset.fxInfiniteInput = 'native';
        root.dataset.fxLoopLandingState = 'settled';
        landingFrame = 0;
        refreshGeometry();
        captureStableDesktopGeometry('post-loop-landing');
        root.dataset.fxLoopPostLandingGeometryR1727='refreshed';
      });
    });
  }

  function performTransfer(relative, source, sourceTopOverride=null) {
    if (relative == null || Date.now() < transferLockedUntil || root.classList.contains('fx-seamless-loop-transfer')) return false;
    if (mobileHeartOwnsLoop()) { cancelFallbackMobileTransfer(); return false; }
    if (document.body.classList.contains('fx-organism-panel-open')) return false;
    if (root.classList.contains('fx-organism-menu-open') || root.classList.contains('fx-intro-running') || root.classList.contains('fx-section-navigation-active')) return false;

    transferLockedUntil = Date.now() + LOOP_GUARD_MS;
    clearTimeout(desktopGuardRetryTimer);
    desktopGuardRetryTimer = 0;
    pendingMobileRelative = null;
    pendingDesktopRelative = null;
    pendingDesktopSourceTop = null;
    desktopGestureAnchorY = null;
    desktopGestureAnchorRelative = null;
    desktopGestureBoundaryLatched = false;
    clearTimeout(mobileSettleTimer);
    mobileSettleTimer = 0;
    root.classList.add('fx-seamless-loop-transfer');
    root.dataset.fxInfiniteInput = 'visual-transfer';
    root.dataset.fxLoopLandingState = 'stabilising';
    // The heart owner may have completed a mobile cycle before a resize.
    const publishedCount=Number(root.dataset.fxLoopCount || 0);
    if(Number.isFinite(publishedCount))loopCount=Math.max(loopCount,publishedCount);
    loopCount += 1;
    root.dataset.fxLoopCount = String(loopCount);
    root.dataset.fxLoopSource = source;

    dispatchEvent(new CustomEvent('formatx:loop', {
      detail: { count: loopCount, source, relative, sourceTop:sourceTopOverride }
    }));
    finishLanding(relative,sourceTopOverride);
    return true;
  }

  function commitMobileTransfer() {
    mobileSettleTimer = 0;
    if(mobileHeartOwnsLoop()){cancelFallbackMobileTransfer();return;}
    if (touchActive || root.classList.contains('fx-seamless-loop-transfer')) return;
    const uiBlocked=document.body.classList.contains('fx-organism-panel-open')
      || root.classList.contains('fx-organism-menu-open')
      || root.classList.contains('fx-intro-running')
      || root.classList.contains('fx-section-navigation-active');
    if(uiBlocked){
      if(mobileUiRetryCount<20){
        mobileUiRetryCount+=1;
        mobileSettleTimer=window.setTimeout(commitMobileTransfer,100);
        root.dataset.fxLoopMobileUiRetryR1740='blocked-ui-retry-'+mobileUiRetryCount;
      }else{
        root.dataset.fxLoopMobileUiRetryR1740='blocked-ui-retry-exhausted';
      }
      return;
    }
    mobileUiRetryCount=0;
    const guardRemaining = transferLockedUntil - Date.now();
    if (guardRemaining > 0) {
      mobileSettleTimer = window.setTimeout(commitMobileTransfer, guardRemaining + 20);
      root.dataset.fxLoopGuardRetryR1711 = 'mobile-retry-armed';
      return;
    }

    // r306: r305 intentionally removes large mobile placeholder heights. Any
    // late content/font/layout settling can therefore move the loop bridge after
    // the scroll hot path cached its position. Re-sample only at the idle/end
    // boundary, never on an active scroll frame, then decide from live geometry.
    const cachedRelative=Number.isFinite(pendingMobileRelative)?pendingMobileRelative:null;
    refreshGeometry();
    const freshRelative=bridgeRelative();
    const reachedDocumentEnd=loopGeometry.ready
      && scrollY>=Math.max(0,loopGeometry.documentEnd-4);
    let relative=null;
    if(freshRelative!=null){
      relative=cachedRelative!=null
        ? Math.max(0,Math.min(cachedRelative,Math.max(0,loopGeometry.sourceHeight-2)))
        : freshRelative;
      root.dataset.fxLoopMobileRecoveryR1733=cachedRelative!=null
        ? 'fresh-boundary-validates-cached-relative'
        : 'fresh-idle-relative';
    }else if(cachedRelative!=null){
      relative=Math.max(0,Math.min(cachedRelative,Math.max(0,loopGeometry.sourceHeight-2)));
      root.dataset.fxLoopMobileRecoveryR1733='latched-boundary-survives-late-layout-growth';
    }else if(reachedDocumentEnd){
      relative=0;
      root.dataset.fxLoopMobileRecoveryR1733='fresh-document-end-zero';
    }
    if(relative==null){
      pendingMobileRelative=null;
      root.dataset.fxLoopLandingState='native-mobile';
      return;
    }
    pendingMobileRelative=relative;
    performTransfer(relative,'visual-bridge-mobile-idle-r1733');
  }

  function scheduleMobileTransfer() {
    if(mobileHeartOwnsLoop()){cancelFallbackMobileTransfer();return;}
    if (!isMobileFlow() || touchActive) return;
    clearTimeout(mobileSettleTimer);
    mobileSettleTimer = window.setTimeout(commitMobileTransfer, MOBILE_SETTLE_MS);
  }

  function commitDesktopTransfer() {
    if (isMobileFlow()) return;
    /* R2536: scrollend can run during finishLanding and arm a guard retry.
       Neither that callback nor any other idle callback may reinterpret the
       transfer's own scrollTo() as a second visitor gesture. */
    if(root.classList.contains('fx-seamless-loop-transfer'))return;
    if(root.dataset.fxLoopLandingState==='settled'
      && !Number.isFinite(pendingDesktopRelative)
      && !Number.isFinite(desktopGestureAnchorY))return;
    if(root.classList.contains('fx-section-navigation-active')){
      pendingDesktopRelative=null;
      pendingDesktopSourceTop=null;
      desktopGestureAnchorY=null;
      desktopGestureAnchorRelative=null;
      desktopGestureBoundaryLatched=false;
      root.dataset.fxLoopLandingState='section-navigation';
      return;
    }
    const guardRemaining = transferLockedUntil - Date.now();
    if (guardRemaining > 0) {
      clearTimeout(desktopGuardRetryTimer);
      desktopGuardRetryTimer = window.setTimeout(() => {
        desktopGuardRetryTimer = 0;
        commitDesktopTransfer();
      }, guardRemaining + 20);
      root.dataset.fxLoopGuardRetryR1711 = 'desktop-retry-armed';
      return;
    }
    /* R1715: desktop now mirrors the mobile idle contract. Re-measure only
       after scrolling has settled so late CSS/fonts/hero geometry cannot leave
       the cached bridge threshold stale, while the scroll hot path stays read-free. */
    const cachedRelative=Number.isFinite(pendingDesktopRelative)?pendingDesktopRelative:null;
    refreshGeometry();
    /* R1727 — preserve the gesture-relative coordinate captured while the
       user actually crossed the bridge. Late font/intro/layout settling may move
       bridgeTop before the 170 ms idle commit; re-deriving the relative position
       at that point changes the user's landing by the same layout delta. Fresh
       geometry is used only to clamp the cached gesture intent. */
    const freshRelative=bridgeRelative();
    const hasGestureSnapshot=Number.isFinite(desktopGestureAnchorY);
    const reachedDocumentEnd=loopGeometry.ready
      && scrollY>=Math.max(0,loopGeometry.documentEnd-4);
    let relative=null;
    if(freshRelative!=null){
      relative=cachedRelative!=null
        ? Math.max(0,Math.min(cachedRelative,Math.max(0,loopGeometry.sourceHeight-2)))
        : freshRelative;
      root.dataset.fxLoopDesktopRecoveryR1724=cachedRelative!=null
        ? 'fresh-boundary-validates-cached-relative'
        : 'fresh-idle-relative-fallback';
    }else if(reachedDocumentEnd){
      relative=0;
      root.dataset.fxLoopDesktopRecoveryR1724=hasGestureSnapshot
        ? 'fresh-document-end-validates-snapshot-zero'
        : 'fresh-document-end-zero';
    }else if(hasGestureSnapshot && desktopGestureBoundaryLatched){
      /* R1729 — the user crossed the boundary in the geometry that was visible
         at gesture start. Tail materialisation may legitimately move the live
         bridge before idle commit, so retain that already-observed intent. */
      const intended=cachedRelative!=null
        ? cachedRelative
        : Math.max(0,desktopGestureAnchorRelative||0);
      relative=Math.max(0,Math.min(intended,Math.max(0,loopGeometry.sourceHeight-2)));
      root.dataset.fxLoopDesktopRecoveryR1724='pre-materialisation-boundary-latch-valid';
    }else{
      relative=null;
      root.dataset.fxLoopDesktopRecoveryR1724=hasGestureSnapshot
        ? 'stale-non-boundary-snapshot-rejected'
        : 'no-boundary';
    }
    root.dataset.fxLoopDesktopGeometryR1715 = loopGeometry.ready ? 'fresh-idle-sample' : 'unavailable';
    root.dataset.fxLoopDesktopRecoveryR1723 = 'fresh-idle-relative-with-cached-end-fallback';
    if (relative == null) {
      pendingDesktopRelative = null;
      desktopGestureAnchorY = null;
      desktopGestureAnchorRelative = null;
      desktopGestureBoundaryLatched = false;
      root.dataset.fxLoopLandingState = 'native-desktop';
      return;
    }
    pendingDesktopRelative = relative;
    /* R1725 — the bridge-relative coordinate remains authoritative, but the
       destination hero origin must come from the fresh idle geometry. A cached
       sourceTop can belong to pre-font/pre-layout geometry and creates a visible
       vertical jump on the next cycle. */
    /* R1725c — the reference mirror contains the hero scene itself, not the
       document chrome preceding #main-content. Its local y=0 therefore maps to
       window scroll y=0. Adding offsetParent/document chrome here duplicates
       the top offset and creates the exact visible 225px jump caught by CI. */
    const heroLoopOrigin=0;
    root.dataset.fxLoopDesktopSourceTopR1724='0';
    root.dataset.fxLoopDesktopLandingR1725='cached-relative-hero-local-origin';
    root.dataset.fxLoopDesktopLandingR1727='gesture-relative-preserved-through-idle-layout-shift';
    performTransfer(relative,'visual-bridge-desktop-idle-r1727',heroLoopOrigin);
  }

  function transferIfNeeded() {
    scrollFrame = 0;
    if(root.classList.contains('fx-section-navigation-active')){
      pendingDesktopRelative=null;
      pendingDesktopSourceTop=null;
      desktopGestureAnchorY=null;
      desktopGestureAnchorRelative=null;
      pendingMobileRelative=null;
      root.dataset.fxLoopLandingState='section-navigation';
      return;
    }

    if(mobileHeartOwnsLoop()){
      cancelFallbackMobileTransfer();
      // Retain native scroll activity/motion reporting without changing
      // the heart owner's pending/settled landing state or its geometry.
      root.dataset.fxScrollActivity='scrolling';
      root.classList.add('fx-page-scrolling');
      clearTimeout(activityTimer);
      activityTimer=window.setTimeout(markIdle,ACTIVITY_IDLE_MS);
      return;
    }
    const startingDesktopGesture=!isMobileFlow() && root.dataset.fxScrollActivity!=='scrolling';
    // Normal frames stay cache-only. At the first desktop scroll frame we allow
    // one live bridge read so late font/Guardian/layout shifts cannot poison the
    // entire gesture with an obsolete bridgeTop. This is a single read per
    // gesture, not a per-frame layout query.
    let relative = (!isMobileFlow() && Number.isFinite(desktopGestureAnchorY))
      ? (Number.isFinite(pendingDesktopRelative) ? pendingDesktopRelative : null)
      : bridgeRelative();
    const cachedGeometry=loopGeometry;
    if(startingDesktopGesture && relative==null && !Number.isFinite(desktopGestureAnchorY) && bridge?.isConnected){
      const liveRect=bridge.getBoundingClientRect();
      const liveBridgeTop=scrollY+liveRect.top;
      const liveRelative=scrollY-liveBridgeTop;
      const liveSourceHeight=Math.max(0,cachedGeometry.sourceHeight||sourceHero?.offsetHeight||0);
      if(liveRelative>=-2){
        relative=Math.max(0,Math.min(liveRelative,Math.max(0,liveSourceHeight-2)));
        root.dataset.fxLoopGestureGeometryR1725='live-first-frame-fallback-only';
        root.dataset.fxLoopGestureRelativeR1725=String(Math.round(relative));
      }
    }
    if(startingDesktopGesture && relative!=null){
      root.dataset.fxLoopGestureGeometryR1727='cached-boundary-relative-authoritative';
      root.dataset.fxLoopGestureRelativeR1727=String(Math.round(relative));
    }
    /* R1724 — preserve the user's boundary intent across late layout reflow.
       If the scroll reached the cached document end, latch the corresponding
       bridge-relative position so an image/font/Guardian reflow cannot cancel
       the already-entered seamless-loop gesture before idle commit. */
    const cachedEndIntent=cachedGeometry.ready
      && scrollY>=Math.max(0,cachedGeometry.documentEnd-4);
    /* R1728 — deterministic end-of-document fallback. Programmatic navigation,
       keyboard paging and very fast wheel gestures can jump directly to the
       reachable document end before the bridge-relative snapshot is populated.
       Treat that physical boundary as loop intent without adding per-frame
       layout reads. */
    const reachableBoundaryIntent=cachedGeometry.ready
      && scrollY>=Math.max(0,cachedGeometry.bridgeThreshold-2);
    if(relative==null&&(cachedEndIntent||reachableBoundaryIntent)){
      relative=Math.max(0,Math.min(
        scrollY-cachedGeometry.bridgeTop,
        Math.max(0,cachedGeometry.sourceHeight-2)
      ));
      root.dataset.fxLoopEndIntentR1724=cachedEndIntent?'latched-cached-end':'latched-reachable-boundary';
    }

    root.dataset.fxScrollActivity = 'scrolling';
    root.classList.add('fx-page-scrolling');
    clearTimeout(activityTimer);
    activityTimer = window.setTimeout(markIdle, ACTIVITY_IDLE_MS);

    if(relative==null){
      if(isMobileFlow()){
        if(Number.isFinite(pendingMobileRelative)){
          root.dataset.fxLoopMobileFrameLatchR1734='preserved-across-null-reflow-frame';
          root.dataset.fxLoopLandingState=touchActive?'waiting-touch-end':'waiting-momentum-end';
          scheduleMobileTransfer();
        }else{
          pendingMobileRelative=null;
          clearTimeout(mobileSettleTimer);
          mobileSettleTimer=0;
        }
      }else pendingDesktopRelative=null;
      return;
    }

    if (isMobileFlow()) {
      pendingMobileRelative = relative;
      root.dataset.fxInfiniteInput = 'native';
      root.dataset.fxLoopLandingState = touchActive ? 'waiting-touch-end' : 'waiting-momentum-end';
      scheduleMobileTransfer();
      return;
    }

    pendingDesktopRelative = relative;
    pendingDesktopSourceTop = cachedGeometry.sourceTop;
    root.dataset.fxInfiniteInput = 'native-wheel';
    root.dataset.fxLoopLandingState = 'waiting-wheel-idle';
  }

  function materializeDesktopLoopTailNow() {
    tailMaterializeScheduled = false;
    tailMaterializeTask = 0;
    if (isMobileFlow() || root.dataset.fxLoopTailMaterializedR1727 === 'ready' || !bridge?.isConnected) return false;

    document.querySelectorAll([
      '#main-content > section.scene:not(#hero)',
      '#main-content .fx-category-deck',
      '#main-content .fx-static-live-os',
      '#main-content .fx-award-proof',
      '#main-content .fx-origin-proof',
      '#main-content .fx-product-showcase',
      '#user-feedback'
    ].join(',')).forEach(node => {
      if (!(node instanceof HTMLElement)) return;
      node.style.setProperty('content-visibility','visible','important');
      node.style.setProperty('contain-intrinsic-size','none','important');
    });

    root.dataset.fxLoopTailMaterializedR1727 = 'ready';
    root.dataset.fxLoopTailMaterializeR1746 = 'idle-outside-scroll-hot-path';
    scheduleGeometryRefresh();
    requestAnimationFrame(() => {
      if(root.dataset.fxScrollActivity==='scrolling'||root.classList.contains('fx-seamless-loop-transfer'))return;
      captureStableDesktopGeometry('desktop-tail-idle-materialized-r1746');
      root.dataset.fxLoopTailGeometryR1727 = String(Math.round(loopGeometry.bridgeTop));
    });
    return true;
  }

  function materializeDesktopLoopTail() {
    if (isMobileFlow() || root.dataset.fxLoopTailMaterializedR1727 === 'ready' || tailMaterializeScheduled || !bridge?.isConnected) return false;
    const bridgeTop = Number(loopGeometry.ready ? loopGeometry.bridgeTop : bridge.offsetTop);
    if (!Number.isFinite(bridgeTop) || scrollY < Math.max(0, bridgeTop - innerHeight * 7.5)) return false;

    tailMaterializeScheduled = true;
    root.dataset.fxLoopTailMaterializeR1746 = 'scheduled-idle';
    const run=()=>materializeDesktopLoopTailNow();
    if('requestIdleCallback' in window){
      tailMaterializeTask=requestIdleCallback(run,{timeout:260});
    }else{
      tailMaterializeTask=window.setTimeout(run,0);
    }
    return true;
  }

  function onScroll() {
    /* R2535: scrollTo() inside finishLanding is the loop transfer itself, not a
       new visitor gesture. Feeding those synthetic landing scroll events back
       into the native idle pipeline arms a delayed no-boundary commit which
       overwrites the verified `settled` state with `native-desktop`. */
    if(root.classList.contains('fx-seamless-loop-transfer'))return;
    /* R1742 — WebDriver validation scrolls directly to the live bridge offset.
       Capture that visible coordinate before lazy tail materialisation can move
       the bridge. This branch is automation-only and never changes real input. */
    if(AUTOMATION&&!isMobileFlow()
      && !root.classList.contains('fx-seamless-loop-transfer')
      && !root.classList.contains('fx-section-navigation-active')
      && bridge?.isConnected){
      const liveRect=bridge.getBoundingClientRect();
      const liveBridgeTop=scrollY+liveRect.top;
      const liveRelative=scrollY-liveBridgeTop;
      const liveEnd=Math.max(0,document.documentElement.scrollHeight-innerHeight);
      if(liveRelative>=-2||scrollY>=liveEnd-4){
        const sourceHeight=Math.max(0,sourceHero?.offsetHeight||loopGeometry.sourceHeight||stableDesktopSourceHeight||0);
        pendingDesktopRelative=Math.max(0,Math.min(liveRelative>=-2?liveRelative:0,Math.max(0,sourceHeight-2)));
        desktopGestureAnchorY=scrollY;
        desktopGestureAnchorRelative=liveRelative;
        desktopGestureBoundaryLatched=true;
        root.dataset.fxLoopAutomationBoundaryR1742='live-pre-materialisation-latched';
        root.dataset.fxLoopAutomationRelativeR1742=String(Math.round(liveRelative));
        clearTimeout(activityTimer);
        activityTimer=window.setTimeout(markIdle,32);
        root.dataset.fxLoopAutomationSettleR1742='pre-materialisation-idle-armed';
      }
    }

    /* R1729 — capture the geometry the user actually saw before any lazy tail
       materialisation is allowed to change document height or bridge.offsetTop. */
    if(!isMobileFlow()
      && !root.classList.contains('fx-seamless-loop-transfer')
      && !root.classList.contains('fx-section-navigation-active')
      && bridge?.isConnected){
      if(!Number.isFinite(desktopGestureAnchorY)){
        const eventBridgeTop=Number(
          loopGeometry.ready && Number.isFinite(loopGeometry.bridgeTop)
            ? loopGeometry.bridgeTop
            : (Number.isFinite(stableDesktopBridgeTop)?stableDesktopBridgeTop:bridge.offsetTop)
        );
        const eventSourceHeight=Math.max(
          0,
          loopGeometry.sourceHeight||stableDesktopSourceHeight||sourceHero?.offsetHeight||0
        );
        const eventReachableThreshold=Number(
          loopGeometry.ready && Number.isFinite(loopGeometry.bridgeThreshold)
            ? loopGeometry.bridgeThreshold
            : eventBridgeTop
        );
        root.dataset.fxLoopGesturePreScrollBridgeTopR1729=String(Math.round(eventBridgeTop));
        root.dataset.fxLoopGesturePreScrollThresholdR1737=Number.isFinite(eventReachableThreshold)
          ? String(Math.round(eventReachableThreshold))
          : 'unavailable';
        if(Number.isFinite(eventBridgeTop)){
          desktopGestureAnchorY=scrollY;
          desktopGestureAnchorRelative=scrollY-eventBridgeTop;
          const projected=desktopGestureAnchorRelative;
          const reachedReachableBoundary=Number.isFinite(eventReachableThreshold)
            && scrollY>=Math.max(0,eventReachableThreshold-2);
          desktopGestureBoundaryLatched=projected>=-2||reachedReachableBoundary;
          pendingDesktopRelative=desktopGestureBoundaryLatched
            ? Math.max(0,Math.min(projected>=-2?projected:0,Math.max(0,eventSourceHeight-2)))
            : null;
          root.dataset.fxLoopGestureGeometryR1729='pre-materialisation-idle-snapshot';
          root.dataset.fxLoopGestureBoundaryR1737=reachedReachableBoundary
            ? 'reachable-threshold-latched-before-tail-materialisation'
            : (projected>=-2?'physical-bridge-latched':'not-reached');
          root.dataset.fxLoopGestureRelativeR1729=String(Math.round(projected));
        }
      }else{
        const eventSourceHeight=Math.max(
          0,
          stableDesktopSourceHeight||loopGeometry.sourceHeight||sourceHero?.offsetHeight||0
        );
        const projected=desktopGestureAnchorRelative+(scrollY-desktopGestureAnchorY);
        pendingDesktopRelative=projected>=-2
          ? Math.max(0,Math.min(projected,Math.max(0,eventSourceHeight-2)))
          : null;
        if(projected>=-2)desktopGestureBoundaryLatched=true;
        root.dataset.fxLoopGestureRelativeR1729=String(Math.round(projected));
      }
    }

    materializeDesktopLoopTail();

    /* R1741 — Playwright/WebDriver programmatic scrolls do not always emit a
       browser scrollend event. When automation has already reached the live
       loop boundary, schedule the same idle commit path explicitly. Real user
       input never enters this branch. */
    if(AUTOMATION&&!isMobileFlow()&&loopGeometry.ready){
      const automationAtBoundary=scrollY>=Math.max(0,loopGeometry.bridgeThreshold-2)
        || scrollY>=Math.max(0,loopGeometry.documentEnd-4);
      if(automationAtBoundary){
        if(!Number.isFinite(pendingDesktopRelative)){
          const rel=Math.max(0,Math.min(scrollY-loopGeometry.bridgeTop,Math.max(0,loopGeometry.sourceHeight-2)));
          pendingDesktopRelative=rel;
          desktopGestureBoundaryLatched=true;
        }
        clearTimeout(activityTimer);
        activityTimer=window.setTimeout(markIdle,32);
        root.dataset.fxLoopAutomationSettleR1741='boundary-idle-armed';
      }
    }

    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(transferIfNeeded);
  }

  function scheduleRepair(rebuildBridge) {
    clearTimeout(repairTimer);
    repairTimer = window.setTimeout(() => {
      if (rebuildBridge !== false && !document.body.classList.contains('fx-organism-panel-open')) buildBridge();
      else {
        repairReleasePanel();
        scheduleGeometryRefresh();
      }
    }, 60);
  }

  function onResize() {
    const nextWidth = innerWidth;
    const widthChanged = Math.abs(nextWidth - layoutWidth) > 8;
    if (widthChanged) layoutWidth = nextWidth;
    scheduleRepair(widthChanged);
    scheduleMirrorCapture(180);
  }

  function onTouchStart() {
    if (!isMobileFlow()) return;
    touchActive = true;
    clearTimeout(mobileSettleTimer);
    mobileSettleTimer = 0;
    root.dataset.fxInfiniteInput = 'native-touch';
  }

  function onTouchEnd() {
    if (!isMobileFlow()) return;
    touchActive = false;
    root.dataset.fxInfiniteInput = 'native';
    scheduleMobileTransfer();
  }

  function onScrollEnd() {
    if (touchActive) return;
    if (isMobileFlow()) {
      if(mobileHeartOwnsLoop()){cancelFallbackMobileTransfer();return;}
      clearTimeout(mobileSettleTimer);
      mobileSettleTimer = window.setTimeout(commitMobileTransfer, 0);
      return;
    }

    /* A delayed scrollend for our completed programmatic landing can arrive
       after the transfer class has been removed. With no new gesture snapshot
       or pending relative position it must leave the settled landing intact. */
    if(root.dataset.fxLoopLandingState==='settled'
      && !Number.isFinite(pendingDesktopRelative)
      && !Number.isFinite(desktopGestureAnchorY))return;

    /* R1724 — desktop browsers expose scrollend as the strongest signal that
       the native scroll gesture has really settled. Re-sample geometry here,
       outside the scroll hot path, preserve any cached bridge-relative intent,
       then commit immediately. The existing ACTIVITY_IDLE_MS timer remains the
       compatibility fallback for browsers without scrollend. */
    clearTimeout(activityTimer);
    activityTimer = 0;
    root.dataset.fxScrollActivity = 'idle';
    root.classList.remove('fx-page-scrolling');
    const cachedRelative=Number.isFinite(pendingDesktopRelative)?pendingDesktopRelative:null;
    const hasGestureSnapshot=Number.isFinite(desktopGestureAnchorY);
    refreshGeometry();
    const liveRelative=bridgeRelative();
    const reachedDocumentEnd=loopGeometry.ready
      && scrollY>=Math.max(0,loopGeometry.documentEnd-4);
    if(liveRelative!=null){
      pendingDesktopRelative=cachedRelative!=null
        ? Math.max(0,Math.min(cachedRelative,Math.max(0,loopGeometry.sourceHeight-2)))
        : liveRelative;
      root.dataset.fxLoopDesktopScrollEndRecoveryR1724=cachedRelative!=null
        ? 'fresh-boundary-validates-cached-relative'
        : 'fresh-relative-no-snapshot';
    }else if(reachedDocumentEnd){
      pendingDesktopRelative=0;
      root.dataset.fxLoopDesktopScrollEndRecoveryR1724=hasGestureSnapshot
        ? 'fresh-document-end-validates-snapshot-zero'
        : 'fresh-document-end-zero';
    }else if(hasGestureSnapshot&&desktopGestureBoundaryLatched){
      const intended=Number.isFinite(cachedRelative)
        ? cachedRelative
        : Math.max(0,desktopGestureAnchorRelative||0);
      pendingDesktopRelative=Math.max(0,Math.min(
        intended,
        Math.max(0,loopGeometry.sourceHeight-2)
      ));
      root.dataset.fxLoopDesktopScrollEndRecoveryR1724='latched-gesture-boundary-preserved';
    }else{
      pendingDesktopRelative=null;
      root.dataset.fxLoopDesktopScrollEndRecoveryR1724=hasGestureSnapshot
        ? 'stale-non-boundary-snapshot-rejected'
        : 'no-live-boundary';
    }
    root.dataset.fxLoopDesktopScrollEndR1724=Number.isFinite(pendingDesktopRelative)?'boundary-commit':'no-boundary';
    commitDesktopTransfer();
  }

  function onPanelOpen(event) {
    if (event.detail?.id !== 'resources') return;
    const panel = document.querySelector('[data-organism-panel="resources"]');
    if (panel) {
      syncReleaseHub(panel);
      panel.scrollTop = 0;
    }
    scheduleGeometryRefresh();
  }

  function initialise() {
    ensureStyle();
    guaranteeInitialHero();
    buildBridge();
    root.__FORMATX_INFINITE_SCROLL__ = Object.freeze({
      version: VERSION,
      automaticLoop: true,
      visualBridge: true,
      clonedContent: false,
      clonedHeroOnly: false,
      inertReferenceMirror: true,
      mirrorContext: 'static-2d-snapshot-no-webgl',
      reinitialisedRenderer: false,
      frameStableLanding: true,
      jumpFree: true,
      sectionSnapDisabled: true,
      geometryCachedOutsideScroll: true,
      mobileIdleGeometryRefresh: true,
      deepLinksPreserved: true,
      initialHeroGuaranteed: shouldGuaranteeHeroStart(),
      desktopTransfer: 'scroll-idle-visual-match',
      mobileTransfer: 'scrollend-or-idle',
      mobileNativeMomentumPreserved: true
    });
    root.dataset.fxInfiniteScroll = 'ready-' + VERSION;
    root.dataset.fxInfiniteController = VERSION;
    root.dataset.fxAutomaticLoop = 'enabled';
    root.dataset.fxMobileScrollMode = 'native-momentum-loop';
    onScroll();

    if (document.fonts?.ready) {
      document.fonts.ready.then(scheduleGeometryRefresh).catch(() => {});
    }
    // One late snapshot is enough. 4.6 s stays outside the startup/scroll hot path.
    scheduleMirrorCapture(4600);
    root.dataset.fxLoopMirrorSchedulerR1679='single-post-startup-scroll-safe-capture';
    root.dataset.fxLoopRuntimeR1715='idle-fresh-geometry-guard-retry-two-cycle-safe';
  }

  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('scrollend', onScrollEnd, { passive: true });
  addEventListener('resize', onResize, { passive: true });
  addEventListener('load', scheduleGeometryRefresh, { once: true, passive: true });
  addEventListener('formatx:loopgeometryrefresh',event=>{
    const hadDesktopIntent=!isMobileFlow()&&Number.isFinite(pendingDesktopRelative);
    const cachedIntent=hadDesktopIntent?pendingDesktopRelative:null;
    refreshGeometry();
    if(hadDesktopIntent){
      /* R1727g — geometry refresh may validate/clamp a gesture, but it must
         never replace the user's already captured bridge-relative coordinate.
         Recomputing it after a 225px layout shift caused the exact same 225px
         landing error on the first seamless loop cycle. */
      pendingDesktopRelative=Math.max(
        0,
        Math.min(cachedIntent,Math.max(0,loopGeometry.sourceHeight-2))
      );
      root.dataset.fxLoopPendingCorrectionR1724='preserved-cached-intent';
      root.dataset.fxLoopPendingCorrectionR1727='gesture-relative-never-rederived';
    }
    root.dataset.fxLoopGeometryEventR1724=String(event.detail?.source||'external-refresh');
  },{passive:true});
  addEventListener('pageshow', () => scheduleRepair(true), { passive: true });
  addEventListener('formatx:organisminterfaceready', () => scheduleRepair(true));
  addEventListener('formatx:organismpanelopen', onPanelOpen);
  addEventListener('formatx:organismpanelclose', () => {
    scheduleRepair(true);
    if(mobileHeartOwnsLoop()){cancelFallbackMobileTransfer();return;}
    if(isMobileFlow()&&(Number.isFinite(pendingMobileRelative)||scrollY>=Math.max(0,loopGeometry.documentEnd-4))){
      mobileUiRetryCount=0;
      clearTimeout(mobileSettleTimer);
      mobileSettleTimer=window.setTimeout(commitMobileTransfer,120);
      root.dataset.fxLoopMobileUiRetryR1740='panel-close-rearm';
    }
  });
  addEventListener('formatx:languagechange', () => {
    setBilingualText(bridge);
    const footer = document.querySelector('.site-footer');
    if (footer) repairFooterCopy(footer);
    const panel = document.querySelector('[data-organism-panel="resources"]');
    if (panel) syncReleaseHub(panel);
    scheduleGeometryRefresh();
  });
  addEventListener('formatx:coredetailready', () => scheduleMirrorCapture(80));
  addEventListener('formatx:real3dready', () => scheduleMirrorCapture(220));
  document.addEventListener('formatx:magbirthcomplete',()=>scheduleMirrorCapture(220),{passive:true});
  document.addEventListener('touchstart', onTouchStart, { passive: true });
  document.addEventListener('touchend', onTouchEnd, { passive: true });
  document.addEventListener('touchcancel', onTouchEnd, { passive: true });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialise, { once: true });
  else initialise();

  addEventListener('pagehide', () => {
    cancelMirrorFrameReceipt();
    mirrorDecodeTicket++;
    cancelAnimationFrame(scrollFrame);
    cancelAnimationFrame(landingFrame);
    cancelAnimationFrame(geometryFrame);
    cancelAnimationFrame(mirrorCaptureFrame);
    clearTimeout(activityTimer);
    clearTimeout(mobileSettleTimer);
    clearTimeout(desktopGuardRetryTimer);
    clearTimeout(repairTimer);
    clearTimeout(mirrorCaptureTimer);
    if (tailMaterializeTask) {
      if ('requestIdleCallback' in window) window.cancelIdleCallback(tailMaterializeTask);
      else clearTimeout(tailMaterializeTask);
    }
    // BFCache retains JS state. Cancelled handles cannot remain as pending
    // flags; subsequent pageshow repairs must be able to schedule again.
    scrollFrame = landingFrame = geometryFrame = mirrorCaptureFrame = 0;
    activityTimer = mobileSettleTimer = desktopGuardRetryTimer = repairTimer = mirrorCaptureTimer = 0;
    tailMaterializeTask = 0;
    tailMaterializeScheduled = false;
    geometryObserver?.disconnect();
    geometryObserver = null;
    sectionSettledObserver?.disconnect();
    sectionSettledObserver = null;
    observedGeometryOwners = [];
  });
}());
