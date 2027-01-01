'use strict';
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const URL=process.env.FORMATX_ARCHIVE_TEST_URL||'http://127.0.0.1:4178/scifi-ui/index.html?archive=1&r486-optics-energy-check=1';
const out='.archive-artifacts';
fs.mkdirSync(out,{recursive:true});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const jsSource=fs.readFileSync('docs/scifi-ui/scripts/formatx-cinematic-archive-r1987.js','utf8');
// R2058: film lighting follows the actual flexible membrane geometry,
 // rather than shading a curled display with a permanently flat surface
 // normal. Aerial depth haze is in the same shader and adds no draw calls.
 assert.match(jsSource,/localNormal=normalize\(vec3\(-dzdx,-dzdy,1\.0\)\)/,
   'R2058 missing physically curved glass normals');
 assert.match(jsSource,/in float vViewDistance;/,
   'R2058 missing interpolated archive depth for stable atmospheric extinction');
 assert.match(jsSource,/uPanel<\.5 && uFiber<\.5/,
   'R2058 depth treatment must never blur readable glass or energy filaments');
 const r2057Invalidate=jsSource.split('function invalidate(){')[1]?.split('function connect(){')[0]||'';
assert.match(r2057Invalidate,/if\(!domRaf\)/,
  'R2057 must coalesce repeated touch/wheel DOM transformations before next paint');
assert.match(r2057Invalidate,/requestAnimationFrame\(\(\)=>/,
  'R2057 must compose native HTML before the following browser paint');
assert.ok(r2057Invalidate.indexOf('setPanelState();')<r2057Invalidate.indexOf('if(!domRaf)'),
  'R2057 must keep source change and MAG selection synchronous for rapid reversing');
const rafUpdate=jsSource.split('function update(){')[1]?.split('function invalidate(){')[0]||'';
assert.ok(rafUpdate.length>180,'Missing canonical archive RAF update function');
assert.doesNotMatch(rafUpdate,/\b(?:setPanelState|updateRealContentSheets|syncCinema|updateHandoff|selectLiveChapter|ResponsiveExperience\.dock|ResponsiveExperience\.restore)\s*\(/,
  'R2053 must not remeasure eight live chapter anchors in the GPU RAF after synchronous scroll composition');
const folioUpdate=jsSource.split('function updateRealContentSheets(){')[1]?.split('function sceneForElement(')[0]||'';
const readStart=folioUpdate.indexOf('for(const node of nearby)');
const writeStart=folioUpdate.indexOf('for(const {node,entry,dir} of writes)');
assert.ok(readStart>=0&&writeStart>readStart,'R2053 missing measure-first/native-HTML-write-second passes');
assert.ok(folioUpdate.slice(readStart,writeStart).includes('node.getBoundingClientRect()'),
  'R2053 geometry snapshot no longer samples the actual original HTML documents');
assert.doesNotMatch(folioUpdate.slice(readStart,writeStart),/\.style\.setProperty\(/,
  'R2053 prohibits interleaving geometry reads with native HTML style writes');
assert.doesNotMatch(folioUpdate.slice(writeStart),/\.getBoundingClientRect\(/,
  'R2053 prohibits reading geometry after applying per-card layout transforms');
const panelState=jsSource.split('function setPanelState(){')[1]?.split('function selectLiveChapter(){')[0]||'';
assert.ok(panelState.includes('lastPanelNode')&&panelState.includes('lastPanelNode!==next'),
  'R2053 must clear only the previous physical paper when changing chapters');
assert.doesNotMatch(panelState,/for\s*\(const s of scenes\)/,
  'R2053 inactive archive sections must not receive redundant style writes per scroll');


// R2754: execute actual reading isolation and restore, not duplicated logic.
{
 const start=jsSource.indexOf('  const readingIsolation=new Map();');
 const end=jsSource.indexOf('  let aiCardHome=',start);
 assert.ok(start>=0&&end>start);
 class ElementStub{
   constructor(id){this.id=id;this.values=new Map();this.style={
     getPropertyValue:k=>this.values.get(k)?.[0]||'',
     getPropertyPriority:k=>this.values.get(k)?.[1]||'',
     setProperty:(k,v,p='')=>this.values.set(k,[v,p]),
     removeProperty:k=>this.values.delete(k)
   };}
   matches(){return true;}
 }
 const hero=new ElementStub('hero'),pricing=new ElementStub('pricing'),resources=new ElementStub('resources'),proof=new ElementStub('proof');
 proof.style.setProperty('opacity','.75','important');
 const document={getElementById:()=>({children:[hero,pricing,resources,proof]})};
 const sync=new Function('document','HTMLElement',jsSource.slice(start,end)+'return syncReadingIsolation;')(document,ElementStub);
 for(const active of [pricing,resources,pricing]){
   sync(true,active);
   for(const node of [pricing,resources,proof]){
     assert.equal(node.style.getPropertyValue('visibility'),node===active?'':'hidden');
     assert.equal(node.style.getPropertyValue('pointer-events'),node===active?'':'none');
   }
   assert.equal(hero.values.size,0);
 }
 sync(false,null);
 assert.equal(pricing.values.size,0);assert.equal(resources.values.size,0);
 assert.equal(proof.style.getPropertyValue('opacity'),'.75');
 assert.equal(proof.style.getPropertyPriority('opacity'),'important');
 assert.equal(proof.values.size,1);
 console.log('R2754 reading isolation, reverse transitions and original priorities: PASS');
}


// R2757: real late-inserted platform DIV must move once and restore exactly.
{
 const start=jsSource.indexOf('  let platformStatusHome=null;'),end=jsSource.indexOf('  const legacyHeroDisplay=',start);
 assert.ok(start>=0&&end>start);
 let node=null,moves=0,restores=0;
 const parent={isConnected:true,insertBefore(n,next){restores++;n.parentNode=this;assert.equal(next,anchor);}};
 const anchor={parentNode:parent};
 const panel={isConnected:true,appendChild(n){moves++;n.parentNode=this;}};
 const document={querySelector:()=>node?.parentNode===parent?node:null};
 const scenes=[{key:'systems',cinemaPanel:panel}];
 const api=new Function('document','scenes',jsSource.slice(start,end)+'return {attachPlatformStatus,restorePlatformStatus};')(document,scenes);
 api.attachPlatformStatus();assert.equal(moves,0);
 node={parentNode:parent,nextSibling:anchor};
 api.attachPlatformStatus();api.attachPlatformStatus();assert.equal(moves,1);assert.equal(node.parentNode,panel);
 api.restorePlatformStatus();api.restorePlatformStatus();assert.equal(restores,1);assert.equal(node.parentNode,parent);
 api.attachPlatformStatus();assert.equal(moves,2);api.restorePlatformStatus();assert.equal(restores,2);
 console.log('R2757 late platform owner and reversible original node: PASS');
}


// R2758: the parser owns the only platform-status target before AJAX.
{
 const html=fs.readFileSync('docs/scifi-ui/index.html','utf8');
 const start=html.indexOf('<section id="live-os-overview"'),end=html.indexOf('</section>',start);
 const slot='<div class="fx-platform-status-host" data-platform-status-root="true"></div>';
 assert.ok(start>=0&&end>start);
 assert.equal(html.split(slot).length,2);
 assert.ok(html.slice(start,end).includes(slot));
 const platform=fs.readFileSync('docs/scifi-ui/scripts/platform-status.js','utf8');
 assert.ok(platform.includes("!document.querySelector('[data-platform-status-root]')"));
 console.log('R2758 parser-owned singleton platform target: PASS');
}


// R2759: native projection stays identity at home and reserves a reading lane
// at commerce. Exercise actual runtime helper, not a duplicated projection.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
 const a=source.indexOf('  function commerceReadingFrame('),b=source.indexOf('  function createScalarUniformCache(',a);
 assert.ok(a>=0&&b>a);
 const frame=new Function(source.slice(a,b)+'return commerceReadingFrame;')();
 let cases=0;
 for(const aspect of [.4,.56,.75,1,1.3,1.6,1.78,2.4,3.55,NaN,Infinity,-1]){
   for(const portrait of [false,true]){
     assert.deepEqual(frame(false,portrait,aspect),[1,0,0]);
     const [scale,x,y]=frame(true,portrait,aspect);
     assert.ok(Number.isFinite(scale)&&scale>0&&scale<=.62);
     assert.equal(x,portrait?0:-.53);assert.equal(y,portrait?.54:.02);
     cases++;
   }
 }
 assert.equal(cases,24);
 console.log('R2759 native commerce projection: PASS 24 profiles');
}


// R2766: footer boundary and actual off-DOM image publication transactions.
{
 const start=jsSource.indexOf('  function footerBoundaryReached('),end=jsSource.indexOf('  class ScrollTimelineController',start);
 assert.ok(start>=0&&end>start);
 const reached=new Function(jsSource.slice(start,end)+'return footerBoundaryReached;')();
 for(const vh of [320,480,844,900,1440,2160]){
   for(const top of [-vh,0,vh*.52,vh-1,vh,vh+1])assert.equal(reached({height:180,top},vh),top<vh);
   assert.equal(reached({height:0,top:0},vh),false);
 }
 const loop=fs.readFileSync('docs/scifi-ui/scripts/formatx-infinite-scroll-desktop-v7.js','utf8');
 const a=loop.indexOf('  function stageDecodedMirror('),b=loop.indexOf('  function captureReferenceMirror(',a);
 assert.ok(a>=0&&b>a);
 const candidates=[],state={dataset:{}},owner={dataset:{fxLoopCapture:'pending-r534'},isConnected:true};
 let swaps=0,failures=0;
 const prior={replaceWith(){swaps++;}};
 const document={createElement(){const node={complete:false,naturalWidth:0,naturalHeight:0,decode(){return {then(resolve,reject){node.resolve=resolve;node.reject=reject;}}},replaceWith(){swaps++;}};candidates.push(node);return node;}};
 const api=new Function('document','root','owner','prior','retainVerifiedMirror','mirrorCaptureAllowed','let mirror=owner,mirrorImage=prior,mirrorDecodeTicket=0;'+loop.slice(a,b)+'return {stageDecodedMirror,get image(){return mirrorImage}};')(document,state,owner,prior,()=>failures++,s=>s.fxArchiveDock!=='active');
 const load=n=>{n.complete=true;n.naturalWidth=400;n.naturalHeight=300;n.resolve();};
 api.stageDecodedMirror('data:one','one');
 assert.equal(swaps,0);assert.equal(owner.dataset.fxLoopCapture,'pending-r534');
 api.stageDecodedMirror('data:two','two');load(candidates[0]);assert.equal(swaps,0);
 load(candidates[1]);assert.equal(swaps,1);assert.equal(api.image,candidates[1]);assert.equal(owner.dataset.fxLoopCapture,'ready-r534');
 api.stageDecodedMirror('data:bad','bad');candidates[2].reject();assert.equal(failures,1);assert.equal(swaps,1);assert.equal(api.image,candidates[1]);
 api.stageDecodedMirror('data:archive','archive');state.dataset.fxArchiveDock='active';load(candidates[3]);assert.equal(swaps,1);
 state.dataset.fxArchiveDock='home';api.stageDecodedMirror('data:detached','detached');owner.isConnected=false;load(candidates[4]);assert.equal(swaps,1);
 console.log('R2766 footer exclusion and transactional decoded mirror: PASS');
}


// R2767: actual one-shot native receipt is replaceable, cancellable,
// consumed before invocation and cannot retain a stale callback.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
 const a=source.indexOf('  function createNativeFrameReceipt('),b=source.indexOf('  function createScalarUniformCache(',a);
 assert.ok(a>=0&&b>a);
 const create=new Function(source.slice(a,b)+'return createNativeFrameReceipt;')();
 const receipt=create(),canvas={id:'one'};let first=0,second=0;
 assert.equal(receipt.request(null),null);
 assert.equal(receipt.deliver(canvas),false);
 const old=receipt.request(()=>first++);
 const cancel=receipt.request(c=>{assert.equal(c,canvas);second++;});
 old();assert.equal(receipt.deliver(canvas),true);assert.equal(first,0);assert.equal(second,1);
 cancel();assert.equal(receipt.deliver(canvas),false);
 const c1=receipt.request(()=>first++);c1();assert.equal(receipt.deliver(canvas),false);
 receipt.request(()=>first++);receipt.clear();assert.equal(receipt.deliver(canvas),false);
 receipt.request(()=>{second++;receipt.request(()=>first++);});
 assert.equal(receipt.deliver(canvas),true);assert.equal(receipt.deliver(canvas),true);
 assert.equal(first,1);assert.equal(second,2);assert.equal(receipt.deliver(canvas),false);
 console.log('R2767 native completed frame receipt: PASS');
}


// R2768: actual receipt eligibility must reject every non-presentable owner,
// including a failed post-process and a lost or suspended context.
{
 const source=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
 const a=source.indexOf('  function nativeFrameReceiptEligible('),b=source.indexOf('  function createNativeFrameReceipt(',a);
 assert.ok(a>=0&&b>a);
 const accept=new Function(source.slice(a,b)+'return nativeFrameReceiptEligible;')();
 const keys=['disposed','contextLost','hidden','intro','exclusive','archive','presentationFailed'];
 let profiles=0;
 for(let mask=0;mask<128;mask++){
   const state=Object.fromEntries(keys.map((key,i)=>[key,Boolean(mask&(1<<i))]));
   assert.equal(accept(state),mask===0,JSON.stringify(state));profiles++;
 }
 assert.equal(profiles,128);
 assert.ok(source.includes('event.preventDefault();contextLost=true;nativeFrameReceipt.clear();'));
 assert.ok(source.includes('function onPageHide(event){\n      nativeFrameReceipt.clear();'));
 assert.ok(source.includes('if(document.hidden){\n        nativeFrameReceipt.clear();'));
 console.log('R2768 native receipt owner and lifecycle admission: PASS 128 profiles');
}

async function evaluate(viewport,isMobile,browser){
  const context=await browser.newContext({
    viewport,deviceScaleFactor:isMobile?2:1,
    isMobile,hasTouch:isMobile,
    reducedMotion:'no-preference'
  });
  const page=await context.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(String(e.message)));
  await page.goto(URL,{waitUntil:'domcontentloaded',timeout:60000});
  await page.waitForFunction(()=>Boolean(window.FormatXArchiveExperience),null,{timeout:60000});
  await page.waitForFunction(()=>{
    const s=document.documentElement.dataset.fxArchiveExperience;
    return s==='ready'||s==='context-error'||s==='no-scenes';
  },null,{timeout:90000});
  const init=await page.evaluate(()=>({
    status:document.documentElement.dataset.fxArchiveExperience,
    shared:window.FormatXLivingCore?.sharedWebGL2||false,
    sceneCount:window.FormatXArchiveExperience.scenes.length,
    contextCount:document.documentElement.dataset.fxCoreContexts
  }));
  assert.equal(init.status,'ready',JSON.stringify(init));
  // The renderer can re-announce readiness after a restored tab or a
  // responsive layout change. This MUST NOT allocate duplicate WebGL passes.
  const rendererProbe=await page.evaluate(()=>{
    const root=document.documentElement;
    const before=root.dataset.fxArchiveExperience;
    const canvas=window.FormatXLivingCore?.canvas;
    const refBefore=window.FormatXArchiveExperience?.version;
    window.dispatchEvent(new CustomEvent('formatx:real3dready'));
    window.dispatchEvent(new CustomEvent('formatx:real3dready'));
    return {before,after:root.dataset.fxArchiveExperience,
      stable:canvas===window.FormatXLivingCore?.canvas,
      version:refBefore};
  });
  assert.ok(rendererProbe.stable&&rendererProbe.after==='ready',
    'Repeated MAG readiness must retain the exact native renderer: '+JSON.stringify(rendererProbe));
  
  assert.equal(init.shared,true,JSON.stringify(init));
  assert.ok(init.sceneCount>=6,'Expected at least six real source sections');
  assert.equal(init.contextCount,'1','Original MAG owns the sole WebGL context');
  const prepared=await page.evaluate(()=>document.documentElement.dataset.fxArchiveCinemaPrepared);
  assert.ok(Number(prepared)>=6,'Cinematic archival DOM panels were not constructed: '+prepared);
  await page.waitForFunction(()=>document.documentElement.dataset.fxArchiveCinema==='active',null,{timeout:12000});
  const first=await page.evaluate(()=>{
    const root=document.documentElement;
    const hero=document.querySelector('#hero .hero-copy');
    const p=document.querySelector('main#main-content > [data-fx-cinema-host-active="true"] > .fx-archive-cinema-folio-r2030');
    return {mode:root.dataset.fxArchiveCinema,firstScene:root.dataset.fxArchiveCurrent,
      heroVisibility:hero?getComputedStyle(hero).visibility:null,
      heroDisplay:hero?getComputedStyle(hero).display:null,
      heroRectCount:hero?.getClientRects().length??-1,
      firstCssLoaded:!!document.querySelector('link[data-fx-mag-exclusive-first-frame-r2032]')?.sheet,
      bodyClass:document.body.className,
      panel:!!p&&getComputedStyle(p).visibility==='visible',
      source:root.dataset.fxArchiveSheetMotion||null};
  });
  assert.equal(first.mode,'active','MAG must take over on first frame after intro');
  assert.ok(first.heroDisplay==='none'||first.heroVisibility==='hidden'||first.heroRectCount===0,
    'Old landing text is visibly competing with MAG: '+JSON.stringify(first));
  assert.ok(first.panel,'The first archival papyrus must be on screen: '+JSON.stringify(first));
  // R2623: reject old background canvas, redundant navigation and static MAG
  // even when a deferred owner inserts them after the archive is active.
  const legacyFurniture=await page.evaluate(()=>{
    const selectors=['.fx-apex-canvas','.fx-atmosphere','.fx-living-habitat-r1530','.fx-rail','.fx-organism-status',
      '#hero .hero-label','#hero .hero-ring','#hero .fx-organism-map','#hero .fx-immersive-launch','#hero .fx-mag-first-paint-r1756'];
    const visible=n=>{const s=getComputedStyle(n);return s.display!=='none'&&s.visibility!=='hidden'&&Number(s.opacity)>.01;};
    const leaks=selectors.flatMap(s=>Array.from(document.querySelectorAll(s)).filter(visible).map(()=>s));
    const native=document.querySelector('#hero .fx-crystal-organism-r326-canvas');
    return {leaks,nativeVisible:!!native&&visible(native),nav:!!document.querySelector('#menu-toggle'),
      ask:!!document.querySelector('#hero .fx-reference-ask'),sound:!!document.querySelector('#hero .fx-three-sound')};
  });
  assert.deepEqual(legacyFurniture.leaks,[],'Legacy overlays compete with native 3D world');
  assert.equal(await page.locator('script[src*="formatx-living-habitat-r1530.js"],#fx-apex-canvas,#fx-particle-canvas').count(),0,'Retired renderers and empty canvases must not exist');
  assert.ok(legacyFurniture.nativeVisible&&legacyFurniture.nav&&legacyFurniture.ask&&legacyFurniture.sound,
    'Legacy suppression must preserve canonical controls and native MAG: '+JSON.stringify(legacyFurniture));
  const proofContract=await page.evaluate(()=>{
    const all=[...document.querySelectorAll('.fx-award-proof[data-fx-award-proof]')];
    const loopCopy=document.querySelectorAll('.fx-loop-reference-proof').length;
    const oldHero=document.querySelector('#hero .fx-reference-proof');
    const oldVisible=oldHero?getComputedStyle(oldHero).display!=='none'&&oldHero.getClientRects().length>0:false;
    const canonical=all[0];
    const inFinal=canonical?.closest('[data-fx-archive-scene="final"] .fx-archive-cinema-folio-r2030');
    return {count:all.length,loopCopy,oldVisible,inFinal:!!inFinal,links:canonical?.querySelectorAll('a[href]').length||0};
  });
  assert.equal(proofContract.count,1,'Expected one canonical visual-proof block: '+JSON.stringify(proofContract));
  assert.equal(proofContract.loopCopy,0,'Infinite loop duplicates visible proof content: '+JSON.stringify(proofContract));
  assert.ok(!proofContract.oldVisible,'Duplicate legacy hero proof block still visible: '+JSON.stringify(proofContract));
  assert.ok(proofContract.inFinal&&proofContract.links>=2,'Original public proof must be in final MAG folio with real links: '+JSON.stringify(proofContract));

  const scenes=await page.evaluate(()=>window.FormatXArchiveExperience.scenes);
  assert.equal(scenes.length,8,'Exactly eight original MAG shelf sources required');
  assert.equal(new Set(scenes.map(s=>s.key)).size,8,'MAG shelf keys must be unique');
  const uniquePapers=await page.evaluate(()=>{
    const scenes=window.FormatXArchiveExperience.scenes;
    const records=scenes.map(s=>{
      const node=document.querySelector('[data-fx-archive-scene="'+s.key+'"]');
      const host=node?.closest('main#main-content > section.scene, main#main-content > section.fx-category-deck--standalone, main#main-content > section#live-os-overview');
      const panel=host?.querySelector(':scope > .fx-archive-cinema-folio-r2030');
      return {key:s.key,source:s.source,host:host?.id||host?.className||null,
        panel:!!panel,aiNative:node?.closest('#fx-mag-ai-scroll-station-r2030')!==null};
    });
    const hostElements=scenes.map(s=>document.querySelector('[data-fx-archive-scene="'+s.key+'"]')
      ?.closest('main#main-content > section.scene, main#main-content > section.fx-category-deck--standalone, main#main-content > section#live-os-overview'));
    const ai=document.querySelector('#fx-mag-ai-scroll-station-r2030 .fx-mag-ai-native-cards-r2046 > .card');
    const diag=document.querySelector('#capabilities .fx-archive-cinema-folio-r2030');
    const aiPanel=document.querySelector('#fx-mag-ai-scroll-station-r2030 > .fx-archive-cinema-folio-r2030');
    return {records,uniqueHosts:new Set(hostElements.filter(Boolean)).size,
      nativeAi:!!ai,aiDistinct:!!aiPanel&&aiPanel!==diag,
      legacyAiCardCount:document.querySelectorAll('#capabilities .cards > .card').length,
      interactiveAi:!!aiPanel?.querySelector('.fx-mag-ai-real-ask-r2046'),
      originalMoved:document.documentElement.dataset.fxArchiveAiOriginal,
      eightFolios:document.documentElement.dataset.fxArchiveDistinctFolios};
  });
  assert.equal(uniquePapers.uniqueHosts,8,'Two MAG shelf scenes illegally share a native paper: '+JSON.stringify(uniquePapers));
  assert.equal(Number(uniquePapers.eightFolios),8,'Renderer lost its eight original semantic folios: '+JSON.stringify(uniquePapers));
  assert.ok(uniquePapers.records.every(r=>r.panel),'Every source needs a real original HTML folio: '+JSON.stringify(uniquePapers));
  assert.ok(uniquePapers.nativeAi&&uniquePapers.aiDistinct&&uniquePapers.interactiveAi
    &&uniquePapers.originalMoved==='moved-once','AI still a false eighth scene: '+JSON.stringify(uniquePapers));
  await page.evaluate(()=>{
    const real=document.querySelector('#fx-mag-ai-scroll-station-r2030 .card');
    window.__fxAICardReferenceR2046=real;
    window.FormatXArchiveExperience.refresh();
    window.dispatchEvent(new CustomEvent('formatx:livingready'));
  });
  await page.waitForTimeout(180);
  const refreshContract=await page.evaluate(()=>{
    const root=document.documentElement;
    const ai=document.querySelector('#fx-mag-ai-scroll-station-r2030 .card');
    const scenes=window.FormatXArchiveExperience.scenes;
    const unique=new Set(scenes.map(s=>document.querySelector('[data-fx-archive-scene="'+s.key+'"]')
      ?.closest('main#main-content > section.scene, main#main-content > section.fx-category-deck--standalone, main#main-content > section#live-os-overview')));
    return {sameAi:window.__fxAICardReferenceR2046===ai,hostCount:unique.size,
      panelCount:Number(root.dataset.fxArchiveDistinctFolios||0),
      sceneCount:scenes.length};
  });
  assert.ok(refreshContract.sameAi&&refreshContract.hostCount===8
    &&refreshContract.panelCount===8&&refreshContract.sceneCount===8,
    'Ready/refresh erased real MAG native paper identity: '+JSON.stringify(refreshContract));
  console.log('ARCHIVE_EIGHT_UNIQUE_NATIVE_FOLIOS_PASS',JSON.stringify({uniquePapers,refreshContract}));
  const platformOwner=await page.evaluate(()=>{
    const nodes=[...document.querySelectorAll('[data-platform-status-root]')],slot=nodes[0];
    return {count:nodes.length,systems:!!slot?.closest('#live-os-overview > .fx-archive-cinema-folio-r2030'),standalone:document.querySelectorAll('main#main-content > .fx-platform-status-host').length};
  });
  assert.deepEqual(platformOwner,{count:1,systems:true,standalone:0},'R2758 platform target escaped the native systems folio');
  console.log('R2758_PLATFORM_OWNER_PASS',JSON.stringify({viewport,isMobile,...platformOwner}));

  // R2048: native wheel/touch events within the SAME chapter must not
  // reapply nine ancestor CSSOM transform overrides on every scroll tick.
  // Test actual DOM state; do not turn this into an invented FPS metric.
  const anchorChanges=await page.evaluate(()=>{
    const before=Number(document.documentElement.dataset.fxArchiveAnchorTransitions||0);
    const chapter=document.documentElement.dataset.fxArchiveCinemaChapter||'';
    for(let i=0;i<7;i++)window.dispatchEvent(new Event('scroll'));
    const after=Number(document.documentElement.dataset.fxArchiveAnchorTransitions||0);
    return {before,after,chapter,afterChapter:document.documentElement.dataset.fxArchiveCinemaChapter};
  });
  assert.ok(anchorChanges.after<=anchorChanges.before+1
      &&anchorChanges.chapter===anchorChanges.afterChapter,
    'R2048 regressed into per-scroll CSSOM ancestor overrides: '+JSON.stringify(anchorChanges));
  console.log('ARCHIVE_TRANSITION_ONLY_STYLE_PASS',JSON.stringify(anchorChanges));

  let passed=0;
  const coverage=[];
  for(const scene of scenes){
    const selector=/^[#.]/.test(scene.id)?scene.id:'#'+scene.id;
    await page.locator(selector).first().evaluate(n=>n.scrollIntoView({block:'center',behavior:'instant'}));
    // Some FormatX sections have independent content-visibility sizing and
    // smooth-loop reconciliation. Use a native document scroll when a section
    // remains entirely outside the viewport after scrollIntoView.
    await page.evaluate(sel=>{
      const n=document.querySelector(sel),r=n?.getBoundingClientRect();
      if(r&&(r.top>innerHeight*.92||r.bottom<0)){
        window.scrollTo({top:scrollY+r.top-innerHeight*.32,behavior:'instant'});
      }
    },selector);
    await page.waitForFunction(key=>{
      const state=window.FormatXArchiveExperience?.state;
      return state?.active&&state?.scene===key;
    },scene.key,{timeout:8000}).catch(()=>{});
    const state=await page.evaluate(()=>window.FormatXArchiveExperience.state);
    let postRefresh=null;
    if(state.scene!==scene.key){
      await page.evaluate(()=>window.FormatXArchiveExperience.refresh());
      await page.waitForTimeout(240);
      postRefresh=await page.evaluate(()=>window.FormatXArchiveExperience.state);
    }
    const diagnostics=await page.evaluate(sel=>{
      const node=document.querySelector(sel),r=node?.getBoundingClientRect();
      return {scrollY,scrollHeight:document.documentElement.scrollHeight,innerHeight,
        target:r?{top:r.top,bottom:r.bottom,height:r.height,display:getComputedStyle(node).display}:null,
        archive:document.documentElement.dataset.fxArchiveDock,
        nearby:[...document.querySelectorAll('[data-fx-archive-scene]')].map(n=>{const b=n.getBoundingClientRect();return{key:n.dataset.fxArchiveScene,top:Math.round(b.top),bottom:Math.round(b.bottom)};}).slice(0,12)};
    },selector);
    console.log('ARCHIVE_SCENE_PROBE',JSON.stringify({expected:scene.key,actual:state.scene,active:state.active,progress:state.progress,postRefresh,diagnostics}));
    if(state.scene===scene.key&&state.active){

      // R2026: a status label alone cannot satisfy the requested cinematic
      // archival handoff. The active folio must use actual section copy, and
      // the ORIGINAL semantic content must itself receive a 3D arrival.
      const physical=await page.evaluate(key=>{
        const folio=document.querySelector('.fx-archive-physical-paper-r2026');
        const live=[...document.querySelectorAll('.fx-archive-live-sheet-r2026')];
        const current=document.querySelector('[data-fx-archive-scene="'+key+'"]');
        const headings=current?.querySelector('h2,h3');
        const folioTitle=folio?.querySelector('.fx-archive-telemetry-r2022__title')?.textContent?.trim()||'';
        return {folio:!!folio,liveCount:live.length,currentLive:(current?.classList.contains('fx-archive-live-sheet-r2026')?1:0)+(current?.querySelectorAll('.fx-archive-live-sheet-r2026').length||0),
          actualContent:!!headings&&folioTitle===headings.textContent.trim().slice(0,140),
          mode:document.documentElement.dataset.fxArchiveRealContent||null};
      },scene.key);
      assert.ok(physical.folio,'Missing physical MAG paper for '+scene.key);
      assert.ok(physical.liveCount>=8,'Native content sheets were not prepared: '+JSON.stringify(physical));
      assert.ok(physical.currentLive>=1,'Real HTML lacks MAG-delivered elements for '+scene.key+': '+JSON.stringify(physical));
      // R2030: old site surfaces must be invisible, with ONE original working
      // HTML folio presented at a time. Geometry must reserve a separate
      // MAG camera lane, never paint the living core on top of actual text.
      const cinema=await page.evaluate(()=>{
        const root=document.documentElement;
        const hosts=[...document.querySelectorAll('main#main-content > [data-fx-cinema-host-active]')];
        const visibleHosts=hosts.filter(h=>h.dataset.fxCinemaHostActive==='true');
        const panel=visibleHosts[0]?.querySelector(':scope > .fx-archive-cinema-folio-r2030');
        const mag=document.querySelector('#hero .fx-crystal-organism-r326-stage.fx-archive-native-docked');
        const mr=mag?.getBoundingClientRect(),pr=panel?.getBoundingClientRect();
        const active=panel?getComputedStyle(panel):null;
        const hostRect=visibleHosts[0]?.getBoundingClientRect();
        const old=hosts.filter(h=>h!==visibleHosts[0]).map(h=>getComputedStyle(h).visibility);
        const hasActualInputs=Boolean(panel?.querySelector('a[href],button,input,select,textarea'));
        return {
          mode:root.dataset.fxArchiveCinema,
          count:visibleHosts.length,
          paperVisible:active?.visibility,
          paperPosition:active?.position,
          paperPointer:active?.pointerEvents,
          paperText:(panel?.textContent||'').trim().length,
          oldHidden:old.every(v=>v==='hidden'),
          hasActualInputs,
          mag:mr?{x:mr.x,y:mr.y,w:mr.width,h:mr.height}:null,
          paper:pr?{x:pr.x,y:pr.y,w:pr.width,h:pr.height,
            top:active?.top,translate:active?.translate,
            shift:panel?.dataset.fxMobileScreenTop||null}:null,
          hostTop:hostRect?.top,
          hostTransform:visibleHosts[0]?getComputedStyle(visibleHosts[0]).transform:null,
          mainTransform:getComputedStyle(document.getElementById('main-content')).transform
        };
      });
      if(scene.key==='final'){
        const existingCTA=await page.evaluate(()=>{
          const p=document.querySelector('[data-fx-archive-scene="final"] .fx-archive-cinema-folio-r2030');
          const link=p?.querySelector('#hero-download');
          return {exists:!!link,href:link?.getAttribute('href'),inPaper:link?.closest('.fx-archive-cinema-folio-r2030')===p};
        });
        assert.ok(existingCTA.exists&&existingCTA.inPaper&&existingCTA.href==='/download/multiplatform',
          'Final scene must deliver the original functional primary CTA: '+JSON.stringify(existingCTA));
      }
      const real3D=await page.evaluate(()=>{
        const panel=document.querySelector('main#main-content > [data-fx-cinema-host-active="true"] > .fx-archive-cinema-folio-r2030[data-fx-cinema-panel-active="true"]');
        return {bridge:document.documentElement.dataset.fxArchiveNativeHandoff,
          pricing:panel?.parentElement?.id==='pricing',
          scale:panel?.style && getComputedStyle(panel).scale,
          rotate:panel?.style && getComputedStyle(panel).rotate,
          source:panel?.dataset.fxCinemaSource,phase:panel?.dataset.fxCinemaHandoff,
          transform:panel?getComputedStyle(panel).transform:'none',
          overflowY:panel?getComputedStyle(panel).overflowY:'',
          position:panel?getComputedStyle(panel).position:'',
          opacity:panel?Number(getComputedStyle(panel).opacity):0};
      });
      const tabSafety=await page.evaluate(()=>{
        const panels=[...document.querySelectorAll('main#main-content > [data-fx-cinema-host-active] > .fx-archive-cinema-folio-r2030')];
        const active=panels.filter(p=>p.dataset.fxCinemaPanelActive==='true');
        const inactive=panels.filter(p=>p.dataset.fxCinemaPanelActive==='false');
        return {count:panels.length,active:active.length,
          activeInert:active.some(p=>p.inert),hiddenFocus:inactive.filter(p=>!p.inert).length,
          activeContentVisibility:active.map(p=>getComputedStyle(p).contentVisibility),
          archivedContentVisibility:inactive.map(p=>getComputedStyle(p).contentVisibility),
          remainingNativeNodes:inactive.every(p=>p.querySelectorAll('*').length>1)};
      });
      assert.ok(tabSafety.count===8&&tabSafety.active===1&&!tabSafety.activeInert&&!tabSafety.hiddenFocus,
        'Hidden native papers stole keyboard focus: '+JSON.stringify(tabSafety));
      assert.ok(tabSafety.activeContentVisibility.every(v=>v==='visible')
          &&tabSafety.archivedContentVisibility.every(v=>v==='hidden')
          &&tabSafety.remainingNativeNodes,
        'Inactive archived native HTML must skip expensive offscreen layout without deleting original content: '+JSON.stringify(tabSafety));
      console.log('ARCHIVE_SINGLE_LIVE_LAYOUT_PASS',JSON.stringify({scene:scene.key,active:tabSafety.activeContentVisibility,archived:tabSafety.archivedContentVisibility.length}));
            assert.equal(real3D.bridge,'scroll-coupled-real-3d-paper','Native HTML was not coupled to actual MAG retrieval');
      assert.equal(real3D.source,scene.source,'The handed-off folio does not originate from the scene shelf');
      // R2764 keeps checkout flat at both sizes so QR modules stay square.
      assert.equal(real3D.pricing,scene.key==='licensing','Wrong active checkout host');
      if(real3D.pricing){
        assert.equal(real3D.scale,'none');
        assert.equal(real3D.rotate,'none');
      }
      assert.ok(real3D.phase&&((isMobile||real3D.pricing)?(real3D.transform==='none'&&real3D.position==='fixed'&&real3D.opacity===1&&real3D.overflowY==='auto'):real3D.transform.startsWith('matrix3d(')),
        'Native folio violates desktop 3D or flat checkout/portrait reading lane contract: '+JSON.stringify(real3D));
      assert.equal(cinema.mode,'active','MAG did not replace legacy site');
      assert.equal(cinema.count,1,'More than one original content folio is visible: '+JSON.stringify(cinema));
      assert.equal(cinema.paperVisible,'visible','Current paper is not visible: '+JSON.stringify(cinema));
      assert.equal(cinema.paperPosition,'fixed','Original HTML module is not physically presented in front of visitor');
      assert.equal(cinema.paperPointer,'auto','Interactive original controls are disabled');
      assert.ok(cinema.paperText>70,'Original functional content is not present in MAG folio');
      assert.ok(cinema.oldHidden,'Other legacy sections remain visible behind MAG');
      assert.ok(cinema.mag&&cinema.paper,'Missing two cinematic lanes');
      // R2038 screenshot regression: a GPU draw-call and 8 scene labels are
      // insufficient if the original working HTML pane is invisible behind
      // the full-width old hero's z-index, as seen on an actual 1660px desktop.
      const painted=await page.evaluate(()=>{
        const panel=document.querySelector('main#main-content > [data-fx-cinema-host-active="true"] > .fx-archive-cinema-folio-r2030[data-fx-cinema-panel-active="true"]');
        const hero=document.getElementById('hero');
        const host=panel?.parentElement;
        const pr=panel?.getBoundingClientRect();
        const st=panel?getComputedStyle(panel):null;
        const point=pr?{x:pr.x+pr.width*.55,y:pr.y+Math.min(pr.height*.52,innerHeight*.42)}:null;
        const topmost=point?document.elementFromPoint(point.x,point.y):null;
        return {exists:!!panel,paperOpacity:Number(st?.opacity||0),
          paperVisibility:st?.visibility,hit:!!topmost&&panel.contains(topmost),
          paperWidth:pr?.width||0,paperHeight:pr?.height||0,
          heroZ:Number(getComputedStyle(hero).zIndex)||0,hostZ:Number(getComputedStyle(host).zIndex)||0,
          obstruction:topmost?.className?.toString().slice(0,80)||topmost?.tagName||'none'};
      });
      assert.ok(painted.paperOpacity>=.7&&painted.paperVisibility==='visible',
        'User screenshot defect: handed-off original HTML paper invisible: '+JSON.stringify(painted));
      assert.ok(painted.paperWidth>=viewport.width*(isMobile?.78:.43)&&painted.paperHeight>=viewport.height*(isMobile?.35:.61),
        'User screenshot defect: original interactive paper is thumbnail-sized: '+JSON.stringify(painted));
      assert.ok(painted.hostZ>painted.heroZ,
        'User screenshot defect: full-width legacy hero masks the handed-off page: '+JSON.stringify(painted));
      assert.ok(painted.hit,
        'User screenshot defect: something else covers the native paper at reading center: '+JSON.stringify(painted));

      // R2603: intentional full-screen background overlap is valid ONLY
      // when the original reading panel and the scene hotspot own real hits.
      assert.ok(Math.abs(cinema.mag.x)<=2&&Math.abs(cinema.mag.y)<=2&&
        cinema.mag.w>=viewport.width*.94&&cinema.mag.h>=viewport.height*.94,
        'Full viewport MAG not retained: '+JSON.stringify(cinema));
      const interaction=await page.evaluate(()=>{
        const stage=document.querySelector('#hero .fx-archive-native-docked');
        const canvas=stage?.querySelector('canvas');
        const hotspot=document.querySelector('.fx-mag-scene-hotspot-r2602:not([hidden])');
        const r=hotspot?.getBoundingClientRect();
        const hit=r?document.elementFromPoint(r.x+r.width/2,r.y+r.height/2):null;
        return {stagePointer:getComputedStyle(stage).pointerEvents,canvasPointer:getComputedStyle(canvas).pointerEvents,
          key:hotspot?.dataset.fxMagChapter,visible:!!r&&r.width>0&&r.height>=44,
          hit:!!hotspot&&!!hit&&hotspot.contains(hit)};
      });
      assert.equal(interaction.stagePointer,'none');
      assert.equal(interaction.canvasPointer,'none');
      assert.equal(interaction.key,scene.key);
      assert.ok(interaction.visible&&interaction.hit,'Native hotspot must be clickable: '+JSON.stringify(interaction));
      if(viewport.width<768){
        const hud=await page.evaluate(()=>{
          const panel=document.querySelector('[data-fx-cinema-panel-active="true"]');
          const button=panel?.querySelector(':scope > .fx-mag-scene-hotspot-r2602');
          const marker=panel?.querySelector(':scope > .fx-mag-folio-origin-r2041');
          const a=button?.getBoundingClientRect(),b=marker?.getBoundingClientRect();
          return {owner:!!button,position:button?getComputedStyle(button).position:null,
            markerPosition:marker?getComputedStyle(marker).position:null,
            nonoverlap:!!a&&!!b&&a.bottom<=b.top+1,
            width:panel?.clientWidth||0,scrollWidth:panel?.scrollWidth||0,
            overflowNodes:panel?Array.from(panel.querySelectorAll('*')).filter(n=>{
              const r=n.getBoundingClientRect(),p=panel.getBoundingClientRect();
              return r.width>0&&r.right>p.right+1&&getComputedStyle(n).display!=='none';
            }).slice(0,12).map(n=>({tag:n.tagName,id:n.id,cls:String(n.className).slice(0,90),width:Math.round(n.getBoundingClientRect().width)})):[]};
        });
        assert.ok(hud.owner&&hud.position==='static'&&hud.markerPosition==='static'&&hud.nonoverlap&&hud.scrollWidth<=hud.width+2,
          'R2624 mobile HUD must remain readable and stacked: '+JSON.stringify({scene:scene.key,...hud}));
      }
      if(passed===0){
        const hotspot=page.locator('.fx-mag-scene-hotspot-r2602:not([hidden])');
        await hotspot.dispatchEvent('pointerover',{pointerType:isMobile?'touch':'mouse',bubbles:true});
        await page.waitForFunction(()=>Number(document.documentElement.dataset.fxArchiveReactionR2624)>=.95,null,{timeout:10000});
        await hotspot.dispatchEvent('pointerout',{pointerType:isMobile?'touch':'mouse',bubbles:true});
        await page.waitForFunction(()=>document.documentElement.dataset.fxArchiveReactionR2624==='0.000',null,{timeout:10000});
        console.log('R2624_NATIVE_OPTICAL_RESPONSE_PASS',isMobile?'mobile':'desktop');
      }
      // R2755: actual computed layout and browser hit test on both viewport classes.
      if(scene.key==='licensing'||scene.key==='final'){
        const reading=await page.evaluate(()=>{
          const panel=document.querySelector('[data-fx-cinema-panel-active="true"]');
          const rect=panel.getBoundingClientRect(),style=getComputedStyle(panel);
          const host=panel.parentElement;
          const others=[...document.querySelectorAll('main#main-content > section')].filter(n=>n!==host&&n.id!=='hero');
          const footer=document.querySelector('footer.site-footer');
          const hits=[.25,.5,.75].map(x=>{
            const n=document.elementFromPoint(rect.left+rect.width*x,rect.top+rect.height*.5);
            return !!n&&panel.contains(n);
          });
          const overflowNodes=[...panel.querySelectorAll('*')].filter(node=>{
            const nodeRect=node.getBoundingClientRect(),nodeStyle=getComputedStyle(node);
            return nodeRect.width>0&&nodeRect.right>rect.right+1&&nodeStyle.display!=='none'&&nodeStyle.visibility!=='hidden';
          }).slice(0,12).map(node=>{const r=node.getBoundingClientRect();return {tag:node.tagName,id:node.id,cls:String(node.className).slice(0,100),left:Math.round(r.left),right:Math.round(r.right),width:Math.round(r.width)};});
          return {opacity:Number(style.opacity),background:style.backgroundImage,within:rect.left>=-2&&rect.right<=innerWidth+2&&rect.top>=-2&&rect.bottom<=innerHeight+2,
            overflow:panel.scrollWidth-panel.clientWidth,hidden:others.every(n=>getComputedStyle(n).visibility==='hidden'||getComputedStyle(n).display==='none'),
            footerHidden:!footer||getComputedStyle(footer).visibility==='hidden',
            platformLeak:[...document.querySelectorAll('main#main-content > .fx-platform-status-host')].some(n=>getComputedStyle(n).visibility!=='hidden'&&Number(getComputedStyle(n).opacity)>.01),overflowNodes,hits};
        });
        assert.equal(reading.opacity,1,'R2755 reading panel is translucent');
        assert.ok(reading.within&&reading.hidden&&reading.footerHidden,'R2755 visible competing layer or out-of-viewport panel '+JSON.stringify(reading));
        assert.ok(!reading.platformLeak,'R2757 asynchronous platform status overlaps active panel '+JSON.stringify(reading));
        assert.ok(reading.hits.every(Boolean),'R2755 reading surface obstructed '+JSON.stringify(reading));
        assert.ok(reading.overflow<=2,'R2755 horizontal reading overflow '+JSON.stringify(reading));
        console.log('R2755_READING_VIEWPORT_PASS',JSON.stringify({viewport,isMobile,scene:scene.key,...reading}));
      }
      if(scene.key==='licensing'){
        await page.waitForFunction(()=>{
          const panel=document.querySelector('[data-fx-cinema-panel-active="true"]');
          const cards=[...panel?.querySelectorAll('#formatx-plan-qr-dock [data-plan-qr]')||[]];
          return cards.length===3&&cards.every(card=>{
            const image=card.querySelector('[data-plan-qr-image]'),link=card.querySelector('a[href]');
            return image?.complete&&image.naturalWidth>=32&&image.naturalHeight>=32&&
              card.classList.contains('is-qr-ready')&&Number(getComputedStyle(image).opacity)>.95&&
              getComputedStyle(image).visibility==='visible'&&new URL(link.href).searchParams.get('plan')===card.dataset.planQr;
          });
        },null,{timeout:25000});
        console.log('R2627_NATIVE_PAYMENT_QR_PASS',isMobile?'mobile':'desktop');
        // R2760: click actual visible QR button, not programmatic scroll.
        const qrJump=page.locator('#pricing [data-fx-payment-qr-jump-r2760]');
        await qrJump.click({timeout:5000});
        await page.waitForFunction(()=>{
          const panel=document.querySelector('#pricing [data-fx-cinema-panel-active="true"]');
          const dock=panel?.querySelector('#formatx-plan-qr-dock');
          const p=panel?.getBoundingClientRect(),d=dock?.getBoundingClientRect();
          const first=dock?.querySelector('.fx-plan-qr-link'),code=first?.querySelector('img')?.getBoundingClientRect();
          // The portrait reveal scrolls past the dock heading when necessary.
          // Require the entire first payment code, not just its section heading.
          return p&&d&&code&&d.bottom>p.top&&d.top<p.bottom-30&&panel.scrollTop>0&&
            code.width>=100&&code.height>=100&&code.top>=p.top-2&&code.bottom<=Math.min(p.bottom,innerHeight)+2&&
            first.contains(document.activeElement);
        },null,{timeout:5000});
        console.log('R2760_NATIVE_QR_JUMP_PASS',isMobile?'mobile':'desktop');
        // R2765: exercise the native payment links with browser hit-testing,
        // never navigate to checkout or submit a transaction in this audit.
        for(const plan of ['business_lite','business_pro','technician_team']){
          const qr=page.locator('#pricing [data-plan-qr="'+plan+'"] .fx-plan-qr-link');
          await qr.scrollIntoViewIfNeeded({timeout:5000});
          const access=await qr.evaluate(link=>{
            const panel=link.closest('.fx-archive-cinema-folio-r2030'),image=link.querySelector('img');
            const r=image.getBoundingClientRect(),p=panel.getBoundingClientRect();
            const x=r.left+r.width/2,y=r.top+r.height/2,hit=document.elementFromPoint(x,y);
            const url=new window.URL(link.href);
            return {plan:url.searchParams.get('plan'),currency:url.searchParams.get('currency'),
              cycle:url.searchParams.get('cycle'),sameOrigin:url.origin===location.origin,
              checkout:/\/checkout\.html$/.test(url.pathname),
              inside:x>=p.left&&x<=p.right&&y>=p.top&&y<=p.bottom,
              hit:!!hit&&link.contains(hit),width:r.width,height:r.height,
              opacity:Number(getComputedStyle(image).opacity)};
          });
          assert.equal(access.plan,plan);
          assert.ok(access.inside&&access.hit&&access.sameOrigin&&access.checkout&&access.cycle==='monthly'&&
            ['HUF','EUR'].includes(access.currency)&&access.width>=100&&access.height>=100&&access.opacity>.95,
            'R2765 unreachable or clipped payment QR '+JSON.stringify({viewport,isMobile,plan,...access}));
          await qr.click({trial:true,timeout:5000});
          console.log('R2765_QR_HIT_TARGET_PASS',JSON.stringify({viewport,isMobile,plan,...access}));
        }
        await page.evaluate(()=>{const p=document.querySelector('#pricing [data-fx-cinema-panel-active="true"]');if(p)p.scrollTop=0;});

      }
      if(scene.key==='network'||scene.key==='licensing'){
        assert.ok(cinema.hasActualInputs,'Original functional controls not transferred with '+scene.key);
      }

      assert.ok(physical.actualContent,'The MAG paper is not connected to the real section copy: '+JSON.stringify(physical));
      assert.equal(physical.mode,'native-paper-handoff','Native document transfer missing');
      // R2022: all eight sources must present their own visible chapter label,
      // rather than a permanently docked opaque overlay or stale HUD.
      const chapterHandoff=await page.evaluate(()=>{
        const el=document.querySelector('.fx-archive-telemetry-r2022');
        const live=document.querySelector('[data-fx-cinema-panel-active="true"]');
        const marker=live?.querySelector(':scope > .fx-mag-folio-origin-r2041');
        const style=el?getComputedStyle(el):null;
        const markerStyle=marker?getComputedStyle(marker):null;
        return {key:el?.dataset.scene,active:el?.dataset.active,
          label:el?.querySelector('.fx-archive-telemetry-r2022__title')?.textContent||'',
          duplicateHidden:style?.display==='none'||style?.visibility==='hidden',
          marker:marker?.textContent||'',
          markerVisible:!!marker&&markerStyle?.display!=='none'&&markerStyle?.visibility!=='hidden',
          realCount:document.querySelectorAll('.fx-archive-cinema-folio-r2030[data-fx-cinema-panel-active="true"]').length
        };
      });
      assert.equal(chapterHandoff.key,scene.key,'MAG handoff not updated for '+scene.key+': '+JSON.stringify(chapterHandoff));
      assert.equal(chapterHandoff.active,'true','MAG handoff not active for '+scene.key);
      assert.ok(chapterHandoff.label.length>5,'No semantic chapter label for '+scene.key);
      assert.ok(chapterHandoff.duplicateHidden,'Decorative second papyrus competes with MAG: '+JSON.stringify(chapterHandoff));
      assert.equal(chapterHandoff.realCount,1,'Exactly ONE original, functional folio must be visible: '+JSON.stringify(chapterHandoff));
      assert.ok(chapterHandoff.markerVisible&&chapterHandoff.marker.startsWith('MAG // ')
        &&chapterHandoff.marker.includes('/ 08'),
        'The genuine folio must identify its source without a second overlay: '+JSON.stringify(chapterHandoff));
      passed++;
      coverage.push({key:scene.key,progress:state.progress,frames:state.frames});
      const inside=await page.locator(selector).first().evaluate(n=>{
        const focusable=n.querySelector('a[href],button,input,select,textarea');
        return{nativeText:((n.textContent||'').trim().length>10),focusable:!!focusable,tag:n.tagName};
      });
      assert.ok(inside.nativeText,'Native semantic content is missing: '+scene.key);
    }
  }
  assert.equal(passed,scenes.length,'Every real archive scene must activate: '+JSON.stringify({passed,total:scenes.length,coverage}));
  const one=scenes.find(s=>s.key==='capabilities')||scenes[0];
  const selector=/^[#.]/.test(one.id)?one.id:'#'+one.id;
  await page.locator(selector).first().evaluate(n=>n.scrollIntoView({block:'center',behavior:'instant'}));
  await sleep(150);
  const center=await page.evaluate(()=>window.FormatXArchiveExperience.state);
  await page.evaluate(()=>scrollBy({top:-Math.max(60,Math.round(innerHeight*.2)),behavior:'instant'}));
  await sleep(140);
  const back=await page.evaluate(()=>window.FormatXArchiveExperience.state);
  if(back.scene===center.scene)assert.ok(back.progress<=center.progress+.03,'Reverse scroll must reverse the timeline');
  const native=await page.evaluate(()=>({
    renderer:document.documentElement.dataset.fxArchiveNativePass,
    drawCalls:Number(document.documentElement.dataset.fxArchiveDrawCalls||0),
    filamentCount:Number(document.documentElement.dataset.fxArchiveFilamentCount||0),
    permanentRacks:Number(document.documentElement.dataset.fxArchivePersistentRackCount||0),
    continuity:document.documentElement.dataset.fxArchiveWorldContinuity||'',
    optics:document.documentElement.dataset.fxArchiveOptics||'',
    frames:window.FormatXArchiveExperience.state.frames,
    controls:document.querySelectorAll('#menu-toggle,.fx-language-toggle,.fx-reference-ask').length,
    scrollHeight:document.documentElement.scrollHeight,
    viewport:innerHeight,
    magDomCanonical:!!document.querySelector('#hero .hero-space > .fx-crystal-organism-r326-stage'),
    canvasRect:(()=>{const r=document.querySelector('#hero .fx-crystal-organism-r326-stage')?.getBoundingClientRect();return r?{x:r.x,y:r.y,w:r.width,h:r.height}:null;})()
  }));
  assert.ok(native.frames>0,'Native WebGL archive never drew');
  assert.ok(native.magDomCanonical,'Native MAG must remain inside the original hero DOM');
  assert.ok(native.canvasRect?.w>110&&native.canvasRect?.h>110,'Archive canvas must have usable viewport geometry');
  if(isMobile){
    assert.ok(native.canvasRect.w>=viewport.width*.88,'Mobile archive must use the available screen width rather than a thumbnail: '+JSON.stringify(native.canvasRect));
    assert.ok(native.canvasRect.h>=viewport.height*.94&&native.canvasRect.h<=viewport.height*1.05,
      'R2602 mobile MAG world must occupy the full viewport: '+JSON.stringify(native.canvasRect));
  }
  assert.ok(native.drawCalls>0,'Archive WebGL geometry did not render');
  assert.equal(native.permanentRacks,8,
    'The cinematic world must retain all eight physical archive bays: '+JSON.stringify(native));
  assert.equal(native.continuity,'persistent-one-world-r2044',
    'The archive background must be a persistent 3D world, not a section swap');
  assert.ok(native.filamentCount>=1,
    'Every quality tier must render actual 3D MAG energy filaments, including low-power mobile: '+JSON.stringify(native));

  // The old suite merely counted GPU draw calls, so an entirely hidden archive
  // could still PASS. Prove the native MAG stage is layered over opaque chapters
  // and that scroll produces a visible, legible live chapter identifier.
  const handoff=await page.evaluate(()=>{
    const el=document.querySelector('.fx-archive-telemetry-r2022');
    const hero=document.querySelector('#hero');
    const stage=document.querySelector('#hero .fx-crystal-organism-r326-stage.fx-archive-native-docked');
    const hStyle=el?getComputedStyle(el):null;
    const heroStyle=hero?getComputedStyle(hero):null;
    const stageStyle=stage?getComputedStyle(stage):null;
    const rect=el?.getBoundingClientRect();
    const folio=document.querySelector('.fx-archive-cinema-folio-r2030[data-fx-cinema-panel-active="true"]');
    const nativeStyle=folio?getComputedStyle(folio):null;
    const paperRect=folio?.getBoundingClientRect();
    const marker=folio?.querySelector(':scope > .fx-mag-folio-origin-r2041');
    return {
      nativeVisible:!!folio&&nativeStyle?.visibility==='visible'&&nativeStyle?.display!=='none',
      nativeTag:marker?.textContent||'',
      nativeRect:paperRect?{left:paperRect.left,top:paperRect.top,width:paperRect.width,height:paperRect.height}:null,
      exists:!!el,
      active:el?.dataset.active,
      name:el?.querySelector('.fx-archive-telemetry-r2022__title')?.textContent||'',
      opacity:Number(hStyle?.opacity||0),
      visibility:hStyle?.visibility,
      heroZ:Number(heroStyle?.zIndex||0),
      heroOpacity:Number(heroStyle?.opacity||0),
      stageZ:Number(stageStyle?.zIndex||0),
      stageOpacity:Number(stageStyle?.opacity||0),
      stageVisibility:stageStyle?.visibility,
      rect:rect?{left:rect.left,top:rect.top,width:rect.width,height:rect.height}:null
    };
  });
  assert.ok(handoff.exists&&handoff.active==='true','Visible MAG handoff missing: '+JSON.stringify(handoff));
  assert.ok(handoff.name.length>5,'MAG handoff lacks native chapter identity: '+JSON.stringify(handoff));
  assert.ok(handoff.visibility==='hidden'||handoff.opacity<.1,
    'Old duplicate telemetry must NOT be visible above original native paper: '+JSON.stringify(handoff));
  assert.ok(handoff.nativeVisible&&handoff.nativeTag.startsWith('MAG // '),
    'Single original functional native papyrus must replace redundant overlay: '+JSON.stringify(handoff));
  if(viewport.width<768){
    assert.equal(handoff.heroZ,0,'Mobile background owner must use z-index 0');
    assert.equal(handoff.stageZ,0,'Mobile native stage must use z-index 0');
    assert.ok(handoff.stageOpacity>=.70&&handoff.stageOpacity<=.74,'Mobile background opacity outside contract');
  }else assert.ok(handoff.heroZ>4&&handoff.stageZ>4,'MAG WebGL stage is hidden below opaque section stacking contexts: '+JSON.stringify(handoff));
  assert.ok(handoff.heroOpacity>.35&&handoff.stageOpacity>.35&&handoff.stageVisibility==='visible',
    'MAG scene is invisible despite GPU draw calls: '+JSON.stringify(handoff));
  assert.ok(handoff.nativeRect&&handoff.nativeRect.left>=-1
    &&handoff.nativeRect.left+handoff.nativeRect.width<=viewport.width+3,
    'Original folio outside mobile/desktop reading corridor: '+JSON.stringify(handoff));
  console.log('ARCHIVE_VISIBLE_HANDOFF_PASS',JSON.stringify({mode:isMobile?'mobile':'desktop',handoff}));

  assert.equal(native.renderer,'shared-webgl2');
  assert.equal(native.optics,'ggx-curved-normal-analytic-contact-aerial-fwidth',
    'The actual shared WebGL renderer did not activate R2058 curved glass optics');
  // Existing organism technical panels remain genuine working UI; opening
  // pricing must keep the same MAG renderer visible behind its glass console.
  await page.evaluate(()=>window.scrollTo({top:document.querySelector('#pricing')?.offsetTop||0,behavior:'instant'}));
  await page.waitForTimeout(350);
  const pricingTrigger=page.locator('[data-organism-open="pricing"]').first();
  if(await pricingTrigger.count()){
    await pricingTrigger.evaluate(el=>el.click());
    await page.waitForFunction(()=>document.body.classList.contains('fx-organism-panel-open'),null,{timeout:6000});
    const technical=await page.evaluate(()=>{
      const modal=document.querySelector('#fx-organism-console');
      const panel=modal?.querySelector('[data-organism-panel="pricing"]');
      return {on:!!modal&&!modal.hidden,mag:document.documentElement.dataset.fxArchiveCinema,
        controls:panel?.querySelectorAll('a[href],button,input,select').length||0};
    });
    assert.ok(technical.on&&technical.controls>=2&&technical.mag==='active',
      'Real licensing tech console must open inside MAG environment: '+JSON.stringify(technical));
    await page.locator('#fx-organism-console [data-organism-close]').first().evaluate(el=>el.click());
  }
    const renderBudget=await page.evaluate(()=>{
    const api=window.FormatXArchiveExperience;
    const original=document.documentElement.dataset.fxArchiveQuality||'high';
    const active=api.state;
    api.setQuality('low');
    const low=api.state.targetFrameMs;
    api.setQuality('high');
    const high=api.state.targetFrameMs;
    api.setQuality(original);
    const restored=api.state.targetFrameMs;
    return {before:active.targetFrameMs,low,high,restored,
      cpuSamples:active.cpuSamples,cpuSubmitMs:active.cpuSubmitMs,
      domComposes:active.domComposes,
      memoryGB:navigator.deviceMemory||null,cores:navigator.hardwareConcurrency||null};
  });
  assert.ok(Number.isInteger(renderBudget.domComposes)&&renderBudget.domComposes>=1,
    'Archive must synchronously compose the real original HTML folio: '+JSON.stringify(renderBudget));
    assert.ok(renderBudget.cpuSamples>=1,'Archive never recorded actual WebGL CPU submissions: '+JSON.stringify(renderBudget));
  assert.ok(renderBudget.low>=renderBudget.high&&renderBudget.high>0,
    'Adaptive renderer fails low/high quality cadence contract: '+JSON.stringify(renderBudget));
  if(isMobile&&!(renderBudget.memoryGB&&renderBudget.memoryGB<=2)
      &&!(renderBudget.cores&&renderBudget.cores<=2)){
    assert.ok(renderBudget.high<16.7&&renderBudget.low>=30,
      'High-capability mobile should allow 60Hz request pacing: '+JSON.stringify(renderBudget));
  }
  console.log('ARCHIVE_ADAPTIVE_CADENCE_PASS',JSON.stringify({mode:isMobile?'mobile':'desktop',...renderBudget}));

  assert.ok(native.scrollHeight>native.viewport,'Native scrolling was lost');
  // Software WebGL readback can stall screenshots in CI even after all
  // native scroll/WebGL assertions pass. Capture is evidence, not a substitute
  // for functional testing; report incomplete captures explicitly.
  try {
    await page.screenshot({
      path:`${out}/archive-${isMobile?'mobile':'desktop'}.png`,
      fullPage:false,animations:'disabled',timeout:12000
    });
  } catch(error) {
    console.warn('ARCHIVE_CAPTURE_UNAVAILABLE',JSON.stringify({
      mode:isMobile?'mobile':'desktop',reason:String(error?.message||error).slice(0,400)
    }));
  }
  await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
  await sleep(200);
  const restored=await page.evaluate(()=>({dock:document.documentElement.dataset.fxArchiveDock,stage:!!document.querySelector('#hero .fx-crystal-organism-r326-stage')}));
  assert.ok(restored.stage,'MAG was not returned to original hero');
  assert.ok(errors.length===0,'Uncaught script errors: '+errors.join(' | '));
  // R2053: quantitative input-path time on this CI Chromium instance only.
  // No synthetic FPS claim: this records synchronous native scroll dispatch
  // and original HTML folio layout composition, not GPU paint time.
  const scrollMetrics=await page.evaluate(()=>{
    const y=scrollY,start=performance.now(),samples=[];
    const base=Math.max(0,document.querySelector('#experience')?.offsetTop||0);
    for(let i=0;i<32;i++){
      window.scrollTo({top:base+(i%2?18:58),behavior:'instant'});
      const t=performance.now();
      window.dispatchEvent(new Event('scroll'));
      samples.push(performance.now()-t);
    }
    window.scrollTo({top:y,behavior:'instant'});
    window.dispatchEvent(new Event('scroll'));
    samples.sort((a,b)=>a-b);
    const mean=samples.reduce((a,b)=>a+b,0)/samples.length;
    return {sampleCount:samples.length,meanMs:Number(mean.toFixed(3)),
      p95Ms:Number(samples[Math.floor(samples.length*.95)].toFixed(3)),
      totalWallMs:Number((performance.now()-start).toFixed(2)),
      contextCount:document.documentElement.dataset.fxCoreContexts||null};
  });
  assert.equal(scrollMetrics.sampleCount,32,'Scroll input benchmark must exercise real synchronous composition');
  console.log('ARCHIVE_SCROLL_INPUT_PROFILE_R2053',JSON.stringify({mode:isMobile?'mobile':'desktop',...scrollMetrics}));
  const bootTiming=await page.evaluate(()=>{
    const d=document.documentElement.dataset;
    const keys=['fxMagShaderSubmitMsR2516','fxMagShaderReadyMsR2516','fxMagGeometryBuildMsR2516','fxMagBufferSetupMsR2516','fxMagFirstDrawSubmitMsR2516','fxMagGeometryCpuMsR2523','fxMagGeometryMaxSliceMsR2525','fxMagGeometrySliceCountR2525','fxMagGeometryHandoffMsR2526'];
    return Object.fromEntries(keys.map(key=>[key,d[key]===undefined?null:Number(d[key])]));
  });
  assert.ok(Object.values(bootTiming).every(value=>Number.isFinite(value)&&value>=0),'Native MAG boot timing missing or invalid: '+JSON.stringify(bootTiming));
  assert.ok(Number.isInteger(bootTiming.fxMagGeometrySliceCountR2525)&&bootTiming.fxMagGeometrySliceCountR2525>=1,'Invalid slice count');
  assert.ok(bootTiming.fxMagGeometryMaxSliceMsR2525<=bootTiming.fxMagGeometryCpuMsR2523+.01,'Slice exceeds accumulated CPU duration');
  console.log('MAG_BOOT_STAGE_TIMING_R2517',JSON.stringify({mode:isMobile?'mobile':'desktop',...bootTiming}));
  // R2755: the footer must own its actual visible region, and returning
  // to pricing must re-enable the same original interactive folio.
  await page.evaluate(()=>{
    const f=document.querySelector('footer.site-footer');
    window.scrollTo({top:Math.max(0,scrollY+f.getBoundingClientRect().top-innerHeight*.35),behavior:'instant'});
  });
  await page.waitForFunction(()=>{
    const f=document.querySelector('footer.site-footer'),root=document.documentElement;
    return f&&f.getBoundingClientRect().top<=innerHeight*.52&&f.getBoundingClientRect().bottom>0&&
      root.dataset.fxArchiveCinema==='home'&&getComputedStyle(f).visibility==='visible';
  },null,{timeout:10000});
  const footerState=await page.evaluate(()=>({
    active:document.querySelectorAll('[data-fx-cinema-panel-active="true"]').length,
    guide:!!document.querySelector('.fx-mag-rack-guide-r2604[data-fx-guide-active="true"]'),
    hotspot:!!document.querySelector('.fx-mag-scene-hotspot-r2602:not([hidden])'),
    dock:document.documentElement.dataset.fxArchiveDock
  }));
  assert.deepEqual(footerState,{active:0,guide:false,hotspot:false,dock:'home'},'R2755 stale footer overlay');
  await page.locator('#pricing').evaluate(n=>n.scrollIntoView({block:'center',behavior:'instant'}));
  await page.waitForFunction(()=>document.documentElement.dataset.fxArchiveCinemaChapter==='licensing'&&
    document.querySelector('#pricing [data-fx-cinema-panel-active="true"]')?.inert===false,null,{timeout:15000});
  console.log('R2755_FOOTER_RETURN_PASS',JSON.stringify({viewport,isMobile,footerState}));
  console.log('ARCHIVE_PASS',JSON.stringify({mode:isMobile?'mobile':'desktop',init,passed,coverage,native,restored}));
  await context.close();
}
async function verifyMobileLivingPulse(browser){
  const context=await browser.newContext({
    viewport:{width:390,height:844},isMobile:true,hasTouch:true,
    reducedMotion:'no-preference'
  });
  await context.addInitScript(()=>{
    try{sessionStorage.setItem('formatx:mag-birth-live-r533-seen','1')}catch(_){}
    try{localStorage.setItem('formatx:intro-seen-v1','1')}catch(_){}
  });
  const page=await context.newPage();
  await page.goto(URL,{waitUntil:'domcontentloaded',timeout:60000});
  await page.waitForFunction(()=>{
    const root=document.documentElement;
    const canvas=document.querySelector('#hero .fx-crystal-organism-r326-canvas');
    return root.dataset.fxCoreRenderer==='single-webgl-crystal-organism-r326'
      && !!canvas&&getComputedStyle(canvas).animationName.includes('fx-primary-mag');
  },null,{timeout:65000});
  const samples=[];
  for(let i=0;i<5;i++){
    samples.push(await page.evaluate(()=>{
      const canvas=document.querySelector('#hero .fx-crystal-organism-r326-canvas');
      const style=getComputedStyle(canvas);
      return {opacity:Number(style.opacity),animation:style.animationName,
        state:style.animationPlayState,
        registered:style.getPropertyValue('--fx-mag-life-opacity').trim()};
    }));
    await sleep(540);
  }
  const span=Math.max(...samples.map(x=>x.opacity))-Math.min(...samples.map(x=>x.opacity));
  assert.ok(samples.every(x=>x.state==='running'),
    'Living MAG unexpectedly paused on a normal visit: '+JSON.stringify(samples));
  assert.ok(span>.004,
    'MAG life animation masked by !important; no visible heartbeat: '+JSON.stringify({span,samples}));
  console.log('ARCHIVE_MOBILE_LIVING_PULSE_PASS',JSON.stringify({span,samples}));
  await context.close();
}
async function verifyNormalEntry(browser,isMobile){
  const address=new (require('node:url').URL)(URL);
  for(const key of ['archive','r486-optics-energy-check','mobileproof','lighthouse','visualintro'])
    address.searchParams.delete(key);
  const context=await browser.newContext({
    viewport:isMobile?{width:390,height:844}:{width:1440,height:900},
    isMobile,hasTouch:isMobile,reducedMotion:'no-preference'
  });
  await context.addInitScript(()=>{
    try{sessionStorage.setItem('formatx:mag-birth-live-r533-seen','1')}catch(_){}
    try{localStorage.setItem('formatx:intro-seen-v1','1')}catch(_){}
  });
  const page=await context.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(String(e.message)));
  await page.goto(address.href,{waitUntil:'domcontentloaded',timeout:60000});
  await page.waitForFunction(()=>{
    const root=document.documentElement;
    return root.dataset.fxArchiveExperience==='ready'
      && root.dataset.fxArchiveCinema==='home';
  },null,{timeout:65000});
  const beforeIntent=await page.evaluate(()=>{
    const download=document.getElementById('hero-download');
    const proof=document.querySelector('[data-fx-award-proof]');
    window.__fxArchiveOwnershipR2379={download,proof};
    return {
      mode:document.documentElement.dataset.fxArchiveCinema,
      engagement:document.documentElement.dataset.fxArchiveEngagementR2220,
      scene:document.documentElement.dataset.fxArchiveCurrent,
      downloadCount:document.querySelectorAll('#hero-download').length,
      downloadInHero:!!download&&download.parentElement===document.querySelector('#hero .hero-actions'),
      proofInMain:!!proof&&proof.parentElement===document.getElementById('main-content')
    };
  });
  assert.equal(beforeIntent.mode,'home','Plain cold entry must not jump into the archive: '+JSON.stringify(beforeIntent));
  assert.equal(beforeIntent.engagement,'awaiting-visitor','Cold entry must wait for genuine visitor intent: '+JSON.stringify(beforeIntent));
  assert.ok(beforeIntent.downloadCount===1&&beforeIntent.downloadInHero&&beforeIntent.proofInMain,
    'Archive preloading must retain canonical home download and proof: '+JSON.stringify(beforeIntent));
  await page.mouse.wheel(0,isMobile?120:80);
  await page.waitForFunction(()=>{
    const root=document.documentElement;
    return root.dataset.fxArchiveExperience==='ready'
      && root.dataset.fxArchiveCinema==='active';
  },null,{timeout:65000});
  const result=await page.evaluate(()=>{
    const root=document.documentElement;
    const folio=document.querySelector('[data-fx-cinema-panel-active="true"]');
    const hero=document.querySelector('#hero .hero-copy');
    const canvas=document.querySelector('#hero .fx-crystal-organism-r326-canvas');
    const folioStyle=folio&&getComputedStyle(folio);
    return {
      version:window.FormatXArchiveExperience?.version,
      experience:root.dataset.fxArchiveExperience,
      mode:root.dataset.fxArchiveCinema,
      scene:root.dataset.fxArchiveCurrent,
      activeFolio:!!folio&&folioStyle.visibility==='visible'
        &&folioStyle.display!=='none'&&folio.getBoundingClientRect().width>90,
      legacyVisible:!!hero&&getComputedStyle(hero).display!=='none'
        &&getComputedStyle(hero).visibility!=='hidden'&&hero.getClientRects().length>0,
      originalMAG:!!canvas,
      accessibleSource:folio?.getAttribute('aria-label')||'',
      nativeLinkCount:folio?.querySelectorAll('a[href],button').length||0,
      source:location.search,
      canonicalDownloadCount:document.querySelectorAll('#hero-download').length,
      originalDownloadInFinal:!!window.__fxArchiveOwnershipR2379?.download&&
        document.querySelector('.fx-archive-final-cta-r2032 > #hero-download')===window.__fxArchiveOwnershipR2379.download,
      originalProofInFinal:!!window.__fxArchiveOwnershipR2379?.proof&&
        document.querySelector('.fx-archive-canonical-proof-r2033 > [data-fx-award-proof]')===window.__fxArchiveOwnershipR2379.proof
    };
  });
  assert.ok(result.canonicalDownloadCount===1&&result.originalDownloadInFinal&&result.originalProofInFinal,
    'Visitor entry must transfer the original nodes, never clone or lose them: '+JSON.stringify(result));
  assert.equal(result.mode,'active','Plain public URL must enter exclusive MAG archive: '+JSON.stringify(result));
  assert.ok(result.activeFolio&&!result.legacyVisible&&result.originalMAG,
    'Normal returning visitor must see the real MAG and ONE interactive original papyrus, not the old UI: '+JSON.stringify(result));
  assert.ok(/^FormatX MAG: \d{2} \/ 08 · .+/.test(result.accessibleSource),
    'Active native folio must expose its physical source to assistive technology: '+JSON.stringify(result));
  assert.equal(errors.length,0,'Uncaught normal-entry errors '+errors.join(' | '));
  console.log('ARCHIVE_NORMAL_ENTRY_PASS',JSON.stringify({mode:isMobile?'mobile':'desktop',...result}));
  if(isMobile){
    // Lighthouse's authentic filmstrip found that the first native folio
    // could DISAPPEAR after ~14s despite passing immediate-entry assertions.
    // Keep this NORMAL browser session alive beyond all late intro/idle timers.
    await page.waitForTimeout(14800);
    const late=await page.evaluate(()=>{
      const root=document.documentElement;
      const p=document.querySelector('[data-fx-cinema-panel-active="true"]');
      const b=p?.getBoundingClientRect(),cs=p&&getComputedStyle(p);
      const mag=document.querySelector('#hero .fx-crystal-organism-r326-stage')?.getBoundingClientRect();
      const x=b?Math.max(4,Math.min(innerWidth-4,b.left+b.width/2)):0;
      const y=b?Math.max(4,Math.min(innerHeight-4,b.top+Math.min(b.height/2,140))):0;
      const overlay=p&&document.elementFromPoint(x,y);
      return {state:root.dataset.fxArchiveExperience,mode:root.dataset.fxArchiveCinema,
        chapter:root.dataset.fxArchiveCinemaChapter,
        p:!!p,box:b?{x:b.x,y:b.y,w:b.width,h:b.height}:null,
        display:cs?.display,visibility:cs?.visibility,opacity:cs?.opacity,
        ancestor:getComputedStyle(p?.parentElement||document.body).transform,
        hit:overlay?.tagName,withinPaper:!!p&&p.contains(overlay),
        magBottom:mag?.bottom||0,viewport:{w:innerWidth,h:innerHeight},
        error:root.dataset.fxArchiveError||null};
    });
    assert.ok(late.mode==='active'&&late.p&&late.display!=='none'&&late.visibility==='visible'
      &&Number(late.opacity)>.4&&late.box?.w>300&&late.box.y<late.viewport.h
      &&late.box.y>=0&&late.withinPaper,
      'Mobile MAG native paper disappeared after 14s (Lighthouse filmstrip regression): '+JSON.stringify(late));
    console.log('ARCHIVE_MOBILE_LATE_15S_VISIBLE_PASS',JSON.stringify(late));
  }
  await context.close();
}
async function verifyFirstVisitIntroHandoff(browser){
  // The normal-entry suite above uses a returning visitor. Production must
  // ALSO deliver a real paper on the FIRST visit after the full 10s genesis.
  // Guard against a late intro teardown blanking the actual interactive UI.
  const u=new (require('node:url').URL)(URL);
  for(const k of ['r486-optics-energy-check','lighthouse','visualintro','mobileproof'])u.searchParams.delete(k);
  u.searchParams.set('archive','1');
  u.searchParams.set('intro','1');
  u.searchParams.set('visualintro','1');
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,
    reducedMotion:'no-preference'});
  const page=await context.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(String(e.message)));
  await page.goto(u.href,{waitUntil:'domcontentloaded',timeout:65000});
  await page.waitForFunction(()=>{
    const root=document.documentElement;
    return root.dataset.fxMagBirthOwnerR533==='active';
  },null,{timeout:30000});
  await page.waitForFunction(()=>{
    const root=document.documentElement;
    return root.dataset.fxArchiveCinema==='active'
      && root.dataset.fxArchiveExperience==='ready'
      && !document.querySelector('.fx-mag-birth-r533:not([hidden])');
  },null,{timeout:45000});
  await page.waitForTimeout(1800);
  const state=await page.evaluate(()=>{
    const root=document.documentElement;
    const stage=document.querySelector('#hero .fx-crystal-organism-r326-stage');
    const folio=document.querySelector('[data-fx-cinema-panel-active="true"]');
    const rect=folio?.getBoundingClientRect();
    const style=folio&&getComputedStyle(folio);
    const magRect=stage?.getBoundingClientRect();
    const buttons=[...folio?.querySelectorAll('a[href],button')||[]]
      .filter(x=>x.getBoundingClientRect().width>30).length;
    return {intro:root.dataset.fxMagBirthOwnerR533,mode:root.dataset.fxArchiveCinema,
      chapter:root.dataset.fxArchiveCurrent,folio:!!folio,
      visible:style?.display!=='none'&&style?.visibility!=='hidden'&&Number(style?.opacity)>.4,
      rect:rect?{x:rect.x,y:rect.y,w:rect.width,h:rect.height}:null,
      mag:magRect?{y:magRect.y,h:magRect.height,bottom:magRect.bottom}:null,
      validOriginal:folio?.textContent?.trim().length>100,buttons,
      errors:root.dataset.fxArchiveError||''};
  });
  assert.ok(state.folio&&state.visible&&state.validOriginal&&state.rect?.w>260
    &&state.rect.y>=0
    &&state.rect.y<844&&state.rect.h>230,
    'First-ever user must see real interactive MAG paper after 10s cinematic intro: '+JSON.stringify(state));
  assert.deepEqual(errors,[],'First-visit intro JavaScript error');
  console.log('ARCHIVE_FIRST_VISIT_MAG_HANDOFF_PASS',JSON.stringify(state));
  await context.close();
}

async function missingGpuFallback(browser){
  const context=await browser.newContext({
    viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'no-preference'
  });
  await context.addInitScript(()=>{
    const nativeGet=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(type,...args){
      if(typeof type==='string'&&/^(webgl|webgl2|experimental-webgl)$/i.test(type))return null;
      return nativeGet.call(this,type,...args);
    };
  });
  const page=await context.newPage();
  await page.goto(URL,{waitUntil:'domcontentloaded',timeout:60000});
  await page.waitForFunction(()=>Boolean(window.FormatXArchiveExperience),null,{timeout:20000});
  await page.waitForTimeout(1300);
  const state=await page.evaluate(()=>{
    const root=document.documentElement;
    const experience=document.querySelector('#experience');
    const css=experience?getComputedStyle(experience):null;
    return {status:root.dataset.fxArchiveExperience,
      cinema:root.dataset.fxArchiveCinema||'home',
      prepared:root.dataset.fxArchiveCinemaPrepared||'',
      wrapperCount:document.querySelectorAll('.fx-archive-cinema-folio-r2030').length,
      stationCount:document.querySelectorAll('#fx-mag-ai-scroll-station-r2030').length,
      readable:!!experience&&experience.textContent.trim().length>80,
      visibility:css?.visibility,
      height:experience?.getBoundingClientRect().height};
  });
  assert.notEqual(state.cinema,'active','GPU-less browser hijacked into cinematic mode: '+JSON.stringify(state));
  assert.equal(state.wrapperCount,0,'No GPU: native HTML may not be reparented: '+JSON.stringify(state));
  assert.equal(state.stationCount,0,'No GPU: invisible scroll station must not be inserted: '+JSON.stringify(state));
  assert.ok(state.readable&&state.visibility==='visible','No GPU: semantic HTML unavailable: '+JSON.stringify(state));
  console.log('ARCHIVE_NO_WEBGL_FALLBACK_PASS',JSON.stringify(state));
  await context.close();
}
async function fallback(browser){
  const ctx=await browser.newContext({viewport:{width:1024,height:768},reducedMotion:'reduce'});
  const page=await ctx.newPage();
  await page.goto(URL,{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>Boolean(window.FormatXArchiveExperience),null,{timeout:30000});
  const v=await page.evaluate(()=>({
    state:document.documentElement.dataset.fxArchiveExperience,
    scene:document.querySelector('#experience')?.tagName,
    text:document.querySelector('#experience')?.textContent?.trim().length||0
  }));
  assert.equal(v.state,'reduced-html');
  assert.ok(v.text>20,'Reduced motion must preserve native HTML');
  console.log('ARCHIVE_REDUCED_PASS',JSON.stringify(v));
  await ctx.close();
}

async function verifyExperimentalPost(browser){
  const context=await browser.newContext({viewport:{width:320,height:240}});
  const page=await context.newPage();
  const native=fs.readFileSync('docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
  const start=native.indexOf('  function createMagPostPipeline('),end=native.indexOf('  function boot(attempt=0)',start);
  assert.ok(start>=0&&end>start);
  const proof=await page.evaluate(code=>{
    const make=new Function(code+'return createMagPostPipeline;')();
    const unsupported=make({getExtension:()=>null})===null;
    const canvas=document.createElement('canvas');canvas.width=64;canvas.height=64;
    const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,preserveDrawingBuffer:true,premultipliedAlpha:false});
    if(!gl)return {unsupported,reason:'no-webgl2'};
    const pipe=make(gl);if(!pipe)return {unsupported,reason:'no-float'};
    const sample=()=>{
      const data=new Uint8Array(4);gl.readPixels(24,24,1,1,gl.RGBA,gl.UNSIGNED_BYTE,data);return Array.from(data);
    };
    const draw=(w,h,rgba)=>{
      if(!pipe.begin(w,h))throw Error('post target rejected');
      gl.depthMask(true);gl.clearBufferfv(gl.COLOR,0,new Float32Array(rgba));gl.clear(gl.DEPTH_BUFFER_BIT);
      pipe.present(w,h);return sample();
    };
    const bright=draw(64,64,[3,1.3,.15,1]),empty=draw(64,64,[0,0,0,0]);
    const resized=draw(48,48,[.2,.3,.4,1]);
    const oversized=pipe.begin(4000,4000)===false;
    pipe.dispose();pipe.dispose();
    const dead=pipe.begin(64,64)===false;
    return {unsupported,bright,empty,resized,oversized,dead,error:gl.getError(),defaultFramebuffer:gl.getParameter(gl.FRAMEBUFFER_BINDING)===null};
  },native.slice(start,end));
  assert.ok(proof.unsupported&&proof.bright&&proof.bright[0]>=245&&proof.bright[3]===255&&
    proof.empty.every(x=>x===0)&&proof.resized[3]===255&&proof.oversized&&proof.dead&&proof.error===0&&proof.defaultFramebuffer,
    'Experimental RGBA16F post process proof failed '+JSON.stringify(proof));
  console.log('R2628_REAL_WEBGL_POST_PASS',JSON.stringify(proof));
  await context.close();
}

async function verifyIntegratedPost(browser){
  const context=await browser.newContext({viewport:{width:1280,height:800},deviceScaleFactor:1});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(String(e.message)));
  const address=new globalThis.URL(URL);
  address.searchParams.set('mag-hdr','1');
  address.searchParams.set('r486-optics-energy-check','1');
  await page.goto(address.href,{waitUntil:'domcontentloaded',timeout:60000});
  await page.waitForFunction(()=>window.FormatXLivingCore?.renderState?.postFrames>0,null,{timeout:90000});
  await page.waitForFunction(()=>document.documentElement.dataset.fxArchiveExperience==='ready',null,{timeout:90000});
  await page.locator('#pricing').evaluate(n=>n.scrollIntoView({block:'center',behavior:'instant'}));
  await page.waitForFunction(()=>document.documentElement.dataset.fxArchiveCinemaChapter==='licensing',null,{timeout:30000});
  const before=await page.evaluate(()=>window.FormatXLivingCore.renderState.postFrames);
  await page.evaluate(()=>window.FormatXLivingCore.requestRender(2));
  await page.waitForFunction(n=>window.FormatXLivingCore?.renderState?.postFrames>n,before,{timeout:15000});
  const state=await page.evaluate(()=>{
    const api=window.FormatXLivingCore,canvas=api.canvas,gl=canvas.getContext('webgl2');
    const rgba=new Uint8Array(4);let visible=0,colored=0;
    for(let y=1;y<10;y++)for(let x=1;x<10;x++){
      gl.readPixels(Math.floor(canvas.width*x/10),Math.floor(canvas.height*y/10),1,1,gl.RGBA,gl.UNSIGNED_BYTE,rgba);
      if(rgba[3]>15)visible++;
      if(rgba[3]>15&&Math.max(rgba[0],rgba[1],rgba[2])>20)colored++;
    }
    return {post:api.renderState.postState,frames:api.renderState.postFrames,passes:api.renderState.scenePasses,
      visible,colored,chapter:document.documentElement.dataset.fxArchiveCinemaChapter,
      contexts:document.documentElement.dataset.fxCoreContexts,canvas:document.querySelectorAll('#hero .fx-crystal-organism-r326-stage canvas').length,
      error:gl.getError(),defaultFramebuffer:gl.getParameter(gl.FRAMEBUFFER_BINDING)===null};
  });
  assert.ok(state.post==='rgba16f-bloom-shoulder'&&state.frames>before&&state.passes>=1&&state.visible>0&&state.colored>0&&state.contexts==='1'&&state.canvas===1&&state.chapter==='licensing'&&state.error===0&&state.defaultFramebuffer&&!errors.length,
    'R2629 integrated MAG post failed '+JSON.stringify({state,errors}));
  console.log('R2629_INTEGRATED_MAG_POST_PASS',JSON.stringify(state));
  await context.close();
}

// R2675: real WebGL context loss and restoration, not a synthetic event.
async function verifyArchiveContextRecovery(browser){
  const context=await browser.newContext({viewport:{width:1280,height:800},deviceScaleFactor:1});
  try{
    const page=await context.newPage(),errors=[];
    page.on('pageerror',e=>errors.push(String(e.message)));
    const address=new globalThis.URL(URL);
    address.searchParams.set('intro','0');
    address.searchParams.set('archive','1');
    await page.goto(address.href,{waitUntil:'domcontentloaded',timeout:60000});
    await page.waitForFunction(()=>document.documentElement.dataset.fxArchiveExperience==='ready'&&
      window.FormatXLivingCore?.renderState?.scenePasses===1,null,{timeout:90000});
    await page.locator('#pricing').evaluate(n=>n.scrollIntoView({block:'center',behavior:'instant'}));
    await page.waitForFunction(()=>document.documentElement.dataset.fxArchiveCinemaChapter==='licensing',null,{timeout:30000});
    const supported=await page.evaluate(()=>{
      const api=window.FormatXLivingCore,gl=api.canvas.getContext('webgl2'),ext=gl.getExtension('WEBGL_lose_context');
      if(!ext)return false;
      window.__archiveRecoveryProof={api,ext,card:document.querySelector('#pricing .price-card')};
      ext.loseContext();return true;
    });
    assert.ok(supported,'Real WEBGL_lose_context extension is required for archive recovery proof');
    await page.waitForFunction(()=>{
      const root=document.documentElement;
      return root.dataset.fxArchiveRecoveryR2675==='waiting-native-api'&&
        root.dataset.fxArchiveCinema==='home'&&
        !document.querySelector('#pricing .fx-archive-cinema-folio-r2030')&&
        window.__archiveRecoveryProof.card===document.querySelector('#pricing .price-card');
    },null,{timeout:20000});
    await page.evaluate(()=>window.__archiveRecoveryProof.ext.restoreContext());
    await page.waitForFunction(()=>{
      const api=window.FormatXLivingCore,root=document.documentElement;
      return api&&api!==window.__archiveRecoveryProof.api&&
        !api.renderState.contextLost&&api.renderState.scenePasses===1&&
        root.dataset.fxArchiveExperience==='ready'&&root.dataset.fxArchiveRecoveryR2675==='rebound-native-api';
    },null,{timeout:90000});
    await page.locator('#pricing').evaluate(n=>n.scrollIntoView({block:'center',behavior:'instant'}));
    await page.waitForFunction(()=>document.documentElement.dataset.fxArchiveCinemaChapter==='licensing'&&
      document.querySelector('#pricing .fx-archive-cinema-folio-r2030[data-fx-cinema-panel-active="true"]'),null,{timeout:30000});
    const proof=await page.evaluate(()=>{
      const api=window.FormatXLivingCore;
      window.dispatchEvent(new CustomEvent('formatx:real3dready'));
      return {passes:api.renderState.scenePasses,contexts:document.documentElement.dataset.fxCoreContexts,
        canvas:document.querySelectorAll('#hero .fx-crystal-organism-r326-stage canvas').length,
        sameCard:window.__archiveRecoveryProof.card===document.querySelector('#pricing .price-card'),
        chapter:document.documentElement.dataset.fxArchiveCinemaChapter};
    });
    assert.deepEqual(proof,{passes:1,contexts:'1',canvas:1,sameCard:true,chapter:'licensing'});
    assert.deepEqual(errors,[]);
    console.log('R2675_REAL_ARCHIVE_CONTEXT_RECOVERY_PASS',JSON.stringify(proof));
  }finally{await context.close();}
}

(async()=>{
  const browser=await chromium.launch({headless:true,args:[
    '--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader',
    '--enable-unsafe-swiftshader','--disable-dev-shm-usage'
  ]});
  try{
    await verifyExperimentalPost(browser);
    await verifyIntegratedPost(browser);
    await verifyArchiveContextRecovery(browser);
    await evaluate({width:1440,height:900},false,browser);
    await evaluate({width:390,height:844},true,browser);
    await verifyNormalEntry(browser,false);
    await verifyNormalEntry(browser,true);
    await verifyFirstVisitIntroHandoff(browser);
    await verifyMobileLivingPulse(browser);
    await missingGpuFallback(browser);
    await fallback(browser);
  }finally{await browser.close();}
})().catch(e=>{console.error('ARCHIVE_FAIL',e.stack||String(e));process.exitCode=1;});

// R2602: exercise the exact scene hotspot action using real action targets.
{
 const a=jsSource.indexOf('  let qrReading=null;'),b=jsSource.indexOf('  // R2606: a finite optical transfer',a);
 assert.ok(a>=0&&b>a);
 let nativeCount=0,chapter=null;
 const activate=new Function('window','location',jsSource.slice(a,b)+'return activateSceneHotspot;')({FormatXMagChapters:{toggleChapter(id){assert.equal(id,'ecosystem');nativeCount++;return true;}}},{hash:''});
 let clicks=0,focus=0;const trigger={getAttribute:()=> 'false',closest:()=>chapter,click:()=>clicks++,focus:()=>focus++};
 const panel={isConnected:true,querySelector:s=>s==='.fx-mag-chapter-title'?trigger:null};
 assert.equal(activate({key:'ecosystem',cinemaPanel:panel}),true);
 assert.equal(clicks,1);assert.equal(focus,1);
 chapter={id:'ecosystem'};
 assert.equal(activate({key:'ecosystem',cinemaPanel:panel}),true);
 assert.equal(nativeCount,1);assert.equal(clicks,1);assert.equal(focus,2);
 let qrFocus=0;const dock={getBoundingClientRect:()=>({top:500}),querySelector:()=>({focus:()=>qrFocus++})};
 const payment={isConnected:true,scrollTop:100,getBoundingClientRect:()=>({top:200}),querySelector:s=>s==='#formatx-plan-qr-dock'?dock:null};
 assert.equal(activate({key:'licensing',cinemaPanel:payment}),true);
 assert.equal(payment.scrollTop,388);assert.equal(qrFocus,1);
 // The transformed rectangle is deliberately wrong; native offset coordinates
 // must win. A deep target must also clamp to the actual scroll range.
 const nativePanel={isConnected:true,scrollTop:0,scrollHeight:1400,clientHeight:400,querySelector:()=>nativeDock};
 let requests=0;const nativeDock={dataset:{},dispatchEvent:e=>{assert.equal(e.type,'formatx:paymentqrrequest');assert.equal(e.bubbles,true);requests++;},offsetTop:620,offsetParent:nativePanel,querySelector:()=>({focus:()=>qrFocus++})};
 assert.equal(activate({key:'licensing',cinemaPanel:nativePanel}),true);
 assert.equal(nativePanel.scrollTop,608);
 nativeDock.offsetTop=1700;
 assert.equal(activate({key:'licensing',cinemaPanel:nativePanel}),true);
 assert.equal(nativePanel.scrollTop,1000);
 nativeDock.offsetTop=4;
 assert.equal(activate({key:'licensing',cinemaPanel:nativePanel}),true);
 assert.equal(nativePanel.scrollTop,0);
 assert.equal(qrFocus,4);assert.equal(requests,3);assert.equal(nativeDock.dataset.fxQrRequestedR2761,'true');
 assert.equal(activate({key:'network',cinemaPanel:{isConnected:false}}),false);
 console.log('R2602 native scene hotspot disclosure, QR navigation, detached fallback: PASS');
}

// R2603: verify real rack centers and exact shader-equivalent projection.
{
 const a=jsSource.indexOf('  function archiveRackCenter(index){'),b=jsSource.indexOf('  function syncRackProjection(',a);
 const {archiveRackCenter,projectArchiveRack}=new Function(jsSource.slice(a,b)+'return {archiveRackCenter,projectArchiveRack};')();
 let cases=0;
 for(let i=0;i<8;i++){
   const [x,y,z]=archiveRackCenter(i);
   assert.equal(x,(i%2===0?-1:1)*2.78);
   assert.equal(y,1.05-Math.floor(i/2)*.68);
   assert.equal(z,-.88-Math.floor(i/2)*.10);
   for(const portrait of [false,true])for(const cam of [[0,0,0],[.1,-.05,.2],[-.2,.1,-.3]]){
     const aspect=portrait?390/844:1440/900;
     let px=x-cam[0],py=y-cam[1],pz=z-cam[2];
     if(portrait){px*=.34;py=py*.63-.18;}
     const d=Math.max(2.4,6.2-pz);
     const expected=[(px*3.3/Math.max(.6,aspect)/d+1)*50,(1-py*3.3/d)*50];
     const actual=projectArchiveRack(i,cam,aspect,portrait);
     assert.ok(actual.every((v,k)=>Number.isFinite(v)&&Math.abs(v-expected[k])<1e-10));
     cases++;
   }
 }
 assert.equal(cases,48);
 console.log('R2603 48 native rack projection cases: PASS');
}

// R2604: exact rack target remains distinct from constrained reading label.
{
 const a=jsSource.indexOf('  function rackGuide('),b=jsSource.indexOf('  function ensureSceneLeader(',a);
 const guide=new Function(jsSource.slice(a,b)+'return rackGuide;')();
 let cases=0;
 for(const portrait of [false,true])for(const x of [0,18,50,82,100])for(const y of [0,30,50,80,100]){
  const g=guide(x,y,portrait);assert.equal(g.visible,true);assert.equal(g.x,x);assert.equal(g.y,y);
  assert.ok(g.labelX>=(portrait?42:16)&&g.labelX<=(portrait?58:29));
  assert.ok(g.labelY>=(portrait?23:26)&&g.labelY<=(portrait?36:74));cases++;
 }
 for(const [x,y] of [[-1,50],[101,50],[50,-1],[50,101],[NaN,20]])assert.equal(guide(x,y,false).visible,false);
 assert.equal(cases,50);
 console.log('R2604 50 visible rack guides, five invalid/offscreen targets: PASS');
}

 // R2605: both entry points share current selection; stale targets are inert.
 {
 const a=jsSource.indexOf('  function activateCurrentRack(){'),b=jsSource.indexOf('  // R2609: closed native chapters',a);
 const build=new Function('archiveActive','hotspotScene','current','activateSceneHotspot','window','sceneLeader','playRackDelivery','syncSceneDisclosure',jsSource.slice(a,b)+'return activateCurrentRack;');
 let opens=0,pulses=0,animations=0,cancels=0;
 const scene={key:'licensing'};
 const win={FormatXLivingCore:{surfacePulse:()=>pulses++}};
 const leader={target:{getAnimations:()=>[{cancel:()=>cancels++}],animate:()=>animations++}};
 const run=(active,hot,current,ok=true)=>build(active,hot,current,()=>{opens++;return ok;},win,leader,()=>{},()=>{})();
 assert.equal(run(false,scene,{s:scene}),false);
 assert.equal(run(true,scene,{s:{key:'network'}}),false);
 assert.equal(run(true,null,{s:scene}),false);
 assert.equal(opens,0);
 assert.equal(run(true,scene,{s:scene},false),false);
 assert.equal(pulses,0);assert.equal(animations,0);
 assert.equal(run(true,scene,{s:scene}),true);
 assert.equal(pulses,1);assert.equal(animations,1);assert.equal(cancels,1);
 const network={key:'network'};
 assert.equal(run(true,network,{s:network}),true);
 assert.equal(pulses,1);assert.equal(animations,2);
 assert.equal(opens,3);
 console.log('R2605 six direct target cases, stale guard and immediate commerce: PASS');
 }

 // R2606: compositor path endpoints and bounded arch, including reverse and zero distance.
 {
 const a=jsSource.indexOf('  function rackDeliveryFrames('),b=jsSource.indexOf('  function cancelRackDelivery(',a);
 const frames=new Function(jsSource.slice(a,b)+'return rackDeliveryFrames;')();
 let cases=0;
 for(const from of [{x:0,y:0},{x:190,y:422},{x:1440,y:900}])
 for(const to of [{x:0,y:0},{x:700,y:600},{x:1440,y:900}]){
   const f=frames(from,to);
   assert.equal(f.length,4);assert.equal(f[0].opacity,0);assert.equal(f[3].opacity,0);
   assert.ok(f[0].transform.startsWith('translate3d('+from.x.toFixed(2)+'px,'+from.y.toFixed(2)+'px,0)'));
   assert.ok(f[3].transform.startsWith('translate3d('+to.x.toFixed(2)+'px,'+to.y.toFixed(2)+'px,0)'));
   assert.ok(f.every((k,i)=>!k.transform.includes('NaN')&&(!i||k.offset>f[i-1].offset)));cases++;
 }
 assert.equal(cases,9);
 const c=jsSource.indexOf('  function cancelRackDelivery('),d=jsSource.indexOf('  function activateCurrentRack(){',c);
 // Supply local state in the same scope as the extracted production functions.
 const factory=new Function('reduced','document','sceneLeader','sceneHotspot','mobileHudQuery','let rackDelivery=null;'+jsSource.slice(a,d)+'return {playRackDelivery,cancelRackDelivery};');
 let created=0,removed=0,cancels=0,arrivals=0,arrivalCancels=0;const listeners={};
 const rect={left:0,top:0,right:100,bottom:100,width:100,height:100};
 const source={isConnected:true,getBoundingClientRect:()=>rect};
 const panel={isConnected:true,getBoundingClientRect:()=>rect,querySelector:()=>null,
 animate(frames,options){arrivals++;assert.equal(options.delay+options.duration,680);
 assert.equal(frames.length,3);assert.ok(frames.every(frame=>!('opacity' in frame)&&!('transform' in frame)));
 return {cancel:()=>arrivalCancels++};}};
 const doc={hidden:false,body:{appendChild:()=>created++},createElement:()=>({setAttribute(){},remove(){removed++},animate(){return {cancel(){cancels++},addEventListener(n,f){listeners[n]=f}}}})};
 const mode={matches:false};
 const hud={matches:false};
 const api=factory(mode,doc,null,source,hud);
 assert.equal(api.playRackDelivery({key:'network',cinemaPanel:panel}),true);
 assert.equal(api.playRackDelivery({key:'network',cinemaPanel:panel}),true);
 assert.equal(cancels,1);assert.equal(removed,1);assert.equal(arrivals,2);assert.equal(arrivalCancels,1);
 listeners.finish();assert.equal(removed,2);api.cancelRackDelivery();assert.equal(cancels,1);assert.equal(arrivalCancels,2);
 mode.matches=true;assert.equal(api.playRackDelivery({key:'licensing',cinemaPanel:panel}),false);
 mode.matches=false;doc.hidden=true;assert.equal(api.playRackDelivery({key:'network',cinemaPanel:panel}),false);
 doc.hidden=false;hud.matches=true;assert.equal(api.playRackDelivery({key:'network',cinemaPanel:panel}),false);
 assert.equal(created,2);assert.equal(arrivals,2);
 console.log('R2608 nine optical trajectories, native arrival synchronization and paired cleanup: PASS');
 }

 // R2609: read the real disclosure owner, preserve pricing, and synchronize both targets.
 {
 const a=jsSource.indexOf('  function sceneDisclosure('),b=jsSource.indexOf('  function syncSceneHotspot(',a);
 const make=new Function('sceneHotspot','sceneLeader','setData',jsSource.slice(a,b)+'return {sceneDisclosure,syncSceneDisclosure};');
 const button=()=>({dataset:{},attrs:{},getAttribute(k){return this.attrs[k]||null},setAttribute(k,v){this.attrs[k]=v}});
 const title=button(),hit=button();let value='false';
 const scene={key:'network',cinemaPanel:{querySelector:()=>({getAttribute:()=>value})}};
 const api=make(title,{hit},(n,k,v)=>{n.dataset[k]=v});
 api.syncSceneDisclosure(scene);assert.equal(title.dataset.fxMagDisclosure,'closed');assert.equal(title.attrs['aria-expanded'],'false');assert.equal(hit.attrs['aria-expanded'],'false');
 value='true';api.syncSceneDisclosure(scene);assert.equal(title.dataset.fxMagDisclosure,'open');assert.equal(hit.attrs['aria-expanded'],'true');
 api.syncSceneDisclosure({...scene,key:'licensing'});assert.equal(title.dataset.fxMagDisclosure,'always-open');assert.equal(title.attrs['aria-expanded'],'true');
 assert.equal(api.sceneDisclosure({key:'intelligence',cinemaPanel:{querySelector:()=>null}}),'always-open');
 assert.equal(api.sceneDisclosure(null),'always-open');api.syncSceneDisclosure(null);
 console.log('R2609 native disclosure, two hit targets, commerce and heading-free fallback: PASS');
 }

 // R2611: the actual production handler opens, closes and reopens the same
 // native chapter, while commerce always retains its non-closing behavior.
 {
 const a=jsSource.indexOf('  function activateSceneHotspot('),b=jsSource.indexOf('  // R2606: a finite optical transfer',a);
 const activate=new Function(jsSource.slice(a,b)+'return activateSceneHotspot;')();
 let expanded='false',clicks=0,focus=0;
 const trigger={getAttribute:()=>expanded,click:()=>{clicks++;expanded=expanded==='true'?'false':'true';},focus:()=>focus++};
 const panel={isConnected:true,querySelector:s=>s==='.fx-mag-chapter-title'?trigger:null};
 const scene={key:'network',cinemaPanel:panel};
 for(const value of ['true','false','true']){assert.equal(activate(scene),true);assert.equal(expanded,value);}
 assert.equal(clicks,3);assert.equal(focus,3);
 assert.equal(activate({...scene,key:'licensing'}),true);assert.equal(expanded,'true');assert.equal(clicks,3);
 const c=jsSource.indexOf('  function rackDeliveryFrames('),d=jsSource.indexOf('  function activateCurrentRack(){',c);
 const factory=new Function('reduced','document','sceneLeader','sceneHotspot','mobileHudQuery','let rackDelivery=null;'+jsSource.slice(c,d)+'return {playRackDelivery,cancelRackDelivery};');
 let lastFrames,arrivals=0;
 const source={isConnected:true,getBoundingClientRect:()=>({left:10,top:20,width:20,height:20})};
 const target={isConnected:true,getBoundingClientRect:()=>({left:100,right:200,top:200,bottom:300,width:100,height:100}),querySelector:()=>null,animate(){arrivals++;return {cancel(){}}}};
 const doc={hidden:false,body:{appendChild(){}},createElement:()=>({setAttribute(){},remove(){},animate(f){lastFrames=f;return {cancel(){},addEventListener(){}}}})};
 const hud={matches:false};
 const api=factory({matches:false},doc,null,source,hud);
 assert.equal(api.playRackDelivery({key:'network',cinemaPanel:target}),true);
 assert.ok(lastFrames[0].transform.startsWith('translate3d(20.00px,30.00px'));
 assert.ok(lastFrames[3].transform.startsWith('translate3d(150.00px,250.00px'));
 assert.equal(api.playRackDelivery({key:'network',cinemaPanel:target},true),true);
 assert.ok(lastFrames[0].transform.startsWith('translate3d(150.00px,250.00px'));
 assert.ok(lastFrames[3].transform.startsWith('translate3d(20.00px,30.00px'));
 assert.equal(arrivals,1);api.cancelRackDelivery();
 hud.matches=true;assert.equal(api.playRackDelivery({key:'network',cinemaPanel:target}),false);assert.equal(arrivals,1);
 console.log('R2611 open-close-reopen, protected commerce and reverse optical endpoints: PASS');
 }
