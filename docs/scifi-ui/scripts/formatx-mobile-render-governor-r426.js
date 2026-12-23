/* FormatX R1383 — mobile WebGL resource governor. This is automatic lifecycle/
   zero-idle management, not a user-facing MAG pause feature. */
(function(){
'use strict';
const root=document.documentElement;
const MOBILE=matchMedia('(max-width:900px),(pointer:coarse),(max-aspect-ratio:27/25)');
if(!MOBILE.matches){root.dataset.fxMobileRenderGovernorR426='desktop-skip';return;}
if(root.dataset.fxMobileRenderGovernorR426==='ready')return;
root.dataset.fxMobileRenderGovernorR426='booting';
let settleTimer=0,surfaceDeadline=0,armed=false,surfaceSettleDue=0;
const activeWindowMs=240,shapeProbeMs=150,shapeSettleDeadlineMs=2400;
function renderer(){return window.FormatXCoreMobileV69;}
// R2582: identical passive state must not invalidate CSS or restart a timer.
function setData(key,value){if(root.dataset[key]!==value)root.dataset[key]=value;}
function setRendererSuspended(suspended,source){const value=suspended?'true':'false';setData('fxReferenceMotionPaused',value);setData('fxMobileRenderPauseSourceR465',String(source||'governor-r528'));return true;}
function clearSettle(){if(settleTimer)clearTimeout(settleTimer);settleTimer=0;surfaceSettleDue=0;}
// R2357: the native archive owns bounded frame scheduling while docked.
function archiveOwnsFrames(){return !document.hidden&&root.dataset.fxArchiveDock==='active';}
function yieldToArchive(){
 if(!archiveOwnsFrames())return false;
 const wasSuspended=root.dataset.fxReferenceMotionPaused==='true';
 setRendererSuspended(false,'archive-active-r2357');
 setData('fxMobileRenderGovernorR426','archive-frame-owner-r2357');
 if(wasSuspended)renderer()?.requestRender?.(1);
 return true;
}
function idle(source='idle-r528'){
 if(archiveOwnsFrames()){clearSettle();yieldToArchive();return;}
 const remaining=surfaceDeadline-performance.now();
 if(remaining>0&&settleTimer&&surfaceSettleDue===surfaceDeadline)return;
 clearSettle();
 if(remaining>0){surfaceSettleDue=surfaceDeadline;settleTimer=setTimeout(()=>idle('surface-settled-r528'),remaining);return;}
 if(root.dataset.fxReferenceMotionPaused!=='true')setRendererSuspended(true,source);
 setData('fxMobileRenderGovernorR426','idle-zero-frame');
 setData('fxCoreMobileIdlePolicyR426','periodic-surface-bursts-between-zero-idle');
}
function shapeState(){const core=renderer();const target=root.dataset.fxCoreTargetShape||root.dataset.fxCoreShapeR337||core?.shape||'';const settled=root.dataset.fxCoreShape||'';const morph=Number(core?.morph);const targetMorph=target==='sphere'?1:(target==='crystal'||target==='organism'?0:NaN);return{core,target,settled,morph,targetMorph,ready:Boolean(core)&&Number.isFinite(morph)&&Number.isFinite(targetMorph)&&settled===target&&Math.abs(morph-targetMorph)<.015};}
function userShapeSource(source){return /core-tap|mag-button|controller|keyboard|pointer|touch|user|api-(?:set|morph|toggle|rotate)/i.test(String(source||''));}
function settleShape(source='shape-change-r528'){clearSettle();const started=performance.now();root.dataset.fxMobileRenderGovernorSettleR433='waiting-user-shape-r528';const probe=()=>{settleTimer=0;const state=shapeState();if(state.ready){root.dataset.fxMobileRenderGovernorSettleR433=`settled-${state.target}-r528`;idle('shape-settled-r528');return;}if(performance.now()-started>=shapeSettleDeadlineMs){root.dataset.fxMobileRenderGovernorSettleR433='deadline-idle-r528';idle('shape-deadline-r528');return;}setRendererSuspended(false,source);state.core?.requestRender?.(2);settleTimer=setTimeout(probe,shapeProbeMs);};settleTimer=setTimeout(probe,shapeProbeMs);}
function active(source='interaction-r528',frames=4,delay=activeWindowMs,waitForShape=false){clearSettle();setRendererSuspended(false,source);renderer()?.requestRender?.(frames);root.dataset.fxMobileRenderGovernorR426='explicit-interaction-burst-r528';if(waitForShape){settleShape(source);return;}const protectedSweep=Math.max(0,surfaceDeadline-performance.now());const hold=Math.max(delay,protectedSweep);settleTimer=setTimeout(()=>idle('settled-r528'),hold);}
function guardPassiveState(source){if(!armed)return;if(archiveOwnsFrames()){idle(source);return;}if(root.dataset.fxReferenceMotionPaused==='true')return;idle(source);}
function arm(){if(armed)return;armed=true;root.dataset.fxMobileRenderGovernorR426='ready';root.dataset.fxCoreMobileIdlePolicyR426='periodic-surface-bursts-between-zero-idle';root.dataset.fxMobileRenderGovernorRevisionR433='r528-automatic-idle-flag-no-manual-pause';root.dataset.fxMobileRenderGovernorOrganismR1723='fixed-organism-morph-zero-settle';root.dataset.fxMobileSurfaceBudgetR484='full-1160ms-sweep-then-zero-idle';requestAnimationFrame(()=>idle('startup-painted-r528'));}
addEventListener('formatx:real3dready',arm,{passive:true});
addEventListener('formatx:coresurfacesweep',event=>{if(document.hidden)return;if(event.detail?.phase==='request'){const wake=Math.min(2200,Math.max(0,Number(event.detail.duration)||0));surfaceDeadline=performance.now()+wake;active('surface-admission-r2816',1,wake);return;}if(event.detail?.phase!=='start')return;const duration=Math.min(1600,Math.max(0,Number(event.detail.duration)||0));surfaceDeadline=performance.now()+duration+120;active('surface-energy-r528',1,duration+120);},{passive:true});
addEventListener('formatx:coreshapechange',event=>{const source=event.detail?.source||'';if(userShapeSource(source))active(`shape-${source||'user'}-r528`,3,0,true);else guardPassiveState(`passive-shape-${source||'site'}-r528`);},{passive:true});
addEventListener('formatx:coreinteraction',event=>{const phase=event.detail?.phase||'interaction';active(`core-${phase}-r528`,phase==='drag'?2:4,phase==='drag'?120:240);},{passive:true});
for(const eventName of ['formatx:menustatechange','formatx:languagechange','pageshow','resize','orientationchange','scroll','formatx:organismpanelopen','formatx:organismresponse','formatx:open-live-os','formatx:loop'])addEventListener(eventName,()=>guardPassiveState(`passive-${eventName}-r528`),{passive:true});
document.addEventListener('pointerdown',event=>{if(!event.isTrusted)return;const target=event.target instanceof Element?event.target:null;if(target?.closest('#hero .hero-space,.fx-reference-mag-button'))active('pointer-r528',4,240);},{capture:true,passive:true});
document.addEventListener('keydown',event=>{if(!event.isTrusted)return;const target=event.target instanceof Element?event.target:null;const onMag=Boolean(target?.closest?.('#hero .hero-space,.fx-reference-mag-button'));if(onMag&&(event.key==='Enter'||event.key===' '||event.key.startsWith('Arrow')))active('keyboard-r528',3,220);},{passive:true});
// Observe only ownership changes, never every telemetry mutation.
const dockObserver=new MutationObserver(()=>{if(armed)idle('archive-dock-change-r2357');});
dockObserver.observe(root,{attributes:true,attributeFilter:['data-fx-archive-dock']});
document.addEventListener('visibilitychange',()=>{if(document.hidden||archiveOwnsFrames())idle('visibility-r2357');},{passive:true});
if(root.dataset.fxCoreReal3d==='ready-v69'||root.dataset.fxCrystalOrganismR326==='ready')arm();else setTimeout(()=>{if(renderer())arm();},900);
}());

// production-r1383-surface-window-cannot-be-shortened-by-secondary-bursts
