/* R2440: light startup compatibility bridge. Keep R531 on demand only. */
(function(){
'use strict';
const ROOT=document.documentElement;
if(!ROOT.dataset.fxMagBirthOwnerR533){
  // The canonical parser normally publishes R533 ownership before defer.
  // Legacy or recovered documents retain the original independent preloader.
  const legacy=document.currentScript?.dataset.fxLegacySrc;
  if(!legacy||ROOT.dataset.fxLegacyPreloaderR2440)return;
  ROOT.dataset.fxLegacyPreloaderR2440='loading';
  // R2461: the retired overlay stylesheet is inert on the canonical page.
  // Recover it only for the actual legacy runtime, before loading that runtime.
  const legacyStyle=document.querySelector('template[data-fx-legacy-intro-style-r2461]');
  if(legacyStyle?.content)document.head.appendChild(legacyStyle.content.cloneNode(true));
  const script=document.createElement('script');
  script.src=legacy;
  script.async=false;
  script.addEventListener('load',()=>{ROOT.dataset.fxLegacyPreloaderR2440='loaded';},{once:true});
  script.addEventListener('error',()=>{ROOT.dataset.fxLegacyPreloaderR2440='load-failed';},{once:true});
  document.head.appendChild(script);
  return;
}
const MOBILE=matchMedia('(max-width:900px),(pointer:coarse),(max-aspect-ratio:27/25)').matches;
const REDUCED=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!ROOT.dataset.fxReferenceProductionR244)ROOT.dataset.fxReferenceProductionR244=MOBILE?'ready':'desktop';
ROOT.dataset.fxReferenceComposition=MOBILE?'reference-frame-r244':'desktop-reference-r244';
ROOT.dataset.fxLivingCopyGuard='ready';
ROOT.dataset.fxLivingCopyGuardPolicyR293='static-content-normalized-no-document-scan';
ROOT.dataset.fxHeroLcpOwnerR411='static-html-no-reparent';
ROOT.dataset.fxStartupOwnerR461='single-current-runtime-no-postdom-repair-stack';
ROOT.dataset.fxAwardRuntimeMode='retired-from-first-load-r461';
ROOT.dataset.fxMobileRegressionR310='retired-from-first-load-r461';
ROOT.dataset.fxCoreReal3dCssR310='retired-r461-r326-owner';
ROOT.dataset.fxCanonicalMagClockOwnerR507='mag-shape-sync-r476-only';
ROOT.dataset.fxCanonicalMagMotionR528='living-core-normal-continuous-reduced-background-managed';
ROOT.dataset.fxPreloaderContractR531='visual-only-mag-independent-bounded';
ROOT.dataset.fxPreloaderEffectsR531=REDUCED?'reduced-static':'compositor-glow-scan-pulse';

/* R1730 — R533 is the only startup cinematic owner.
   Keep this legacy source and its contract markers for compatibility, but never
   let it create/reparent hero controls or proof content after the R533 bootstrap
   has already published ownership in the parser head. */
if(ROOT.dataset.fxMagBirthOwnerR533){
  ROOT.dataset.fxPreloaderR531='retired-by-r533-r1730';
  ROOT.dataset.fxPreloaderReleaseR531='r533-exclusive-owner';
  return;
}


}());
