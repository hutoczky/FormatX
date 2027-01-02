'use strict';
/* FormatX R2201 - real GENESIS cinematic contract.
 * A reload must begin with the user's reference DNA, then a saturated
 * cyan/coral biological cell, then the physically assembled four-arm MAG.
 * The visual screenshots remain authoritative for appearance. */
const fs=require('node:fs');
const crypto=require('node:crypto');
const assert=require('node:assert/strict');
const read=path=>fs.readFileSync(path,'utf8');
const html=read('docs/scifi-ui/index.html');
const intro=read('docs/scifi-ui/scripts/formatx-mag-birth-live-r533.js');
const renderer=read('docs/scifi-ui/scripts/formatx-mag-genesis-three-r1280.js');
const worker=read('billing-worker/src/production-content-entry.js');
assert.doesNotThrow(()=>new Function(intro),'R533 must parse');
assert.doesNotThrow(()=>new Function(renderer),'R1280 must parse');
const match=html.match(/<script data-fx-intro-bootstrap-r1629="true">([\s\S]*?)<\/script>/);
assert(match,'Inline parser-owned GENESIS bootstrap missing');
const hash="'sha256-"+crypto.createHash('sha256').update(match[1]).digest('base64')+"'";
const meta=html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/);
assert(meta?.[1]?.includes(hash),'The exact new GENESIS inline hash must appear in HTML CSP');
const binding=[...worker.matchAll(/const (INLINE_[A-Z0-9_]+)\s*=\s*"([^"]+)";/g)].find(m=>m[2]===hash);
assert(binding,'Worker must define the exact parser-owned hash');
const interpolation='${'+binding[1]+'}';
const metaPolicy=worker.match(/const META_CSP = `([^`]+)`/);
const headerPolicy=worker.split('\n').find(line=>line.trim().startsWith('`script-src '));
assert(metaPolicy?.[1]?.includes(interpolation)&&headerPolicy?.includes(interpolation),
  'Both Worker meta and header CSP must authorize the exact current hash');
const referenceDefault=html.includes('data-fx-reference-film-policy="r2779"');
if(referenceDefault){
  const film=read('docs/scifi-ui/scripts/formatx-reference-film-handoff.js');
  assert.doesNotThrow(()=>new Function(film),'The new default film must parse');
  assert(match[1].includes("p.get('intro')!=='0'&&(r.dataset.fxReferenceFilmPolicy!=='r2779'||u)"),
    'The native intro takes eligible desktop ownership only, never covers the retained mobile reference film');
  assert(html.includes('src="/scifi-ui/scripts/formatx-reference-film-handoff.js?v=r3010-approved-film-owner-r3011-budget-r3012-inert-r3013-audio-r3015-frame-receipt-r3020-explicit-native-diagnostic-r3021-inert-shell-r3046-a56d962399c0"'));
  assert(html.includes('data-fx-reference-intro-owner="film-r3010"'));
  assert(match[1].includes('const v=!filmOwner&&'),'Old intro cannot compete with the approved film owner');
  const check=film.match(/const defaultFilm=([^;]+);/);
  const unified=film.match(/const unified=([^;]+);/);
  const nativeFirst=film.match(/const nativeFirst=([^;]+);/);
  assert(check&&unified&&nativeFirst,'Both native and explicit legacy routes must be readable');
  const owner=film.match(/const explicitFilmOwner=([^;]+);/);
  assert(owner);
  const route=Function('root','params','navigator','matchMedia','const unified='+unified[1]+';const nativeFirst='+nativeFirst[1]+';const explicitFilmOwner='+owner[1]+';return '+check[1]);
  const nav=(query,agent='Chrome',desktop=false,policy='r2800',coarse=!desktop,filmOwner)=>route({dataset:{fxReferenceFilmPolicy:'r2779',fxUnifiedMagPolicy:policy,fxReferenceIntroOwner:filmOwner}},new URLSearchParams(query),{userAgent:agent},media=>({matches:media.includes('pointer:coarse')?coarse:desktop}));
  assert.equal(nav(''),false,'Normal mobile uses the actual canonical native MAG, no prerecorded overlay');
  assert.equal(nav('','Chrome',true),false,'Eligible desktop must not start a second reference-video MAG');
  assert.equal(nav('','Chrome',true,'r2800',true),false,'A large coarse-pointer tablet uses native-first without the former movie');
  assert.equal(nav('fxUnifiedMag=0','Chrome',true),true,'Deliberate legacy comparison retains reference film');
  assert.equal(nav('','Chrome',true,'r2799'),true,'Older release policy retains its former default');
  for(const query of ['intro=0','intro=1','visualintro=1','lighthouse=1'])assert.equal(nav(query),false,query);
  assert.equal(nav('','Chrome-Lighthouse'),false,'Do not start a film in an audit');
  for(const [query,agent,desktop,expected] of [['','Chrome',false,true],['','Chrome',true,true],['intro=1','Chrome',true,true],['intro=0','Chrome',false,false],['lighthouse=1','Chrome',true,false],['','Chrome-Lighthouse',true,false]])assert.equal(nav(query,agent,desktop,'r2800',!desktop,'film-r3010'),expected,'R3010 film owner: '+query+'/'+agent);
  assert(film.includes('!explicitFilmOwner&&v.currentTime>=handoffAt'));
  assert(film.includes('v.requestVideoFrameCallback')&&film.includes('v.cancelVideoFrameCallback')&&film.includes('if(!explicitFilmOwner){frame=requestAnimationFrame(step);return;}'),'Exclusive film has a one-shot real first-frame receipt; only legacy path polls');
  assert.equal(nav('visualintro=1','Chrome',true,'r2800',false,'film-r3010'),false,'Explicit native diagnostic must not be obscured by the default reference film');
  assert(match[1].includes("p.get('visualintro')!=='1'"),'Explicit native diagnostic preserved by parser owner');
  // The actual parser owns early poster admission only for the same selected
  // film route; skip/reduced/deep-link users must not fetch a hidden asset.
  assert(!/<link[^>]+rel="preload"[^>]+formatx-genesis-r3010-poster/.test(html),'Unconditional film poster preload returned');
  const poster=match[1].match(/const filmOwner=[^;]+;if\(filmOwner[^]*?document\.head\.appendChild\(h\);if\(matchMedia\('\(max-width:900px\)'\)\.matches\)\{[^]*?11500\)\}\}/);
  assert(poster,'Film poster needs an explicit owner-gated preload');
  const admit=new Function('r','p','l','location','matchMedia','document','setTimeout',poster[0]);
  for(const [query,audit,fragment,motion,hidden,expected] of [
    ['',false,'',true,false,true],['intro=1',false,'#hero',true,false,true],
    ['intro=0',false,'',true,false,false],['visualintro=1',false,'',true,false,false],
    ['archive=off',false,'',true,false,false],['',true,'',true,false,false],
    ['',false,'#pricing',true,false,false],['',false,'',false,false,false],
    ['',false,'',true,true,false]
  ]){
    const inserted=[], timers=[], removed=[], root={dataset:{fxReferenceIntroOwner:'film-r3010'}},body={inert:false,dataset:{}};
    admit(root,new URLSearchParams(query),audit,{hash:fragment},()=>({matches:motion}),{hidden,body,querySelector:()=>({removeAttribute:a=>removed.push(a)}),createElement:()=>({dataset:{}}),head:{appendChild:h=>inserted.push(h)}},(fn,delay)=>timers.push({fn,delay}));
    assert.equal(inserted.length,Number(expected),JSON.stringify({query,audit,fragment,motion,hidden}));
    assert.equal(timers.length,Number(expected));assert.deepEqual(removed,expected?['blocking']:[]);
    if(expected){assert.equal(root.dataset.fxReferenceFilmBoot,'pending');assert.equal(body.inert,true);assert.equal(timers[0].delay,11500);timers[0].fn();assert.equal(root.dataset.fxReferenceFilmBoot,'expired');assert.equal(body.inert,false);} else assert.equal(root.dataset.fxReferenceFilmBoot,undefined);
    if(expected){assert.equal(inserted[0].as,'image');assert.equal(inserted[0].fetchPriority,'high');assert.match(inserted[0].href,/genesis-r3010-poster\.webp/);}
  }

  const desktopInserted=[],desktopRemoved=[],desktopBody={inert:false,dataset:{}},desktopRoot={dataset:{fxReferenceIntroOwner:'film-r3010'}};
  admit(desktopRoot,new URLSearchParams(''),false,{hash:''},q=>({matches:!q.includes('max-width')}),{hidden:false,body:desktopBody,querySelector:()=>({removeAttribute:a=>desktopRemoved.push(a)}),createElement:()=>({dataset:{}}),head:{appendChild:h=>desktopInserted.push(h)}},()=>{throw new Error('desktop must not arm shell')});
  assert.equal(desktopInserted.length,1);assert.deepEqual(desktopRemoved,[]);assert.equal(desktopBody.inert,false);assert.equal(desktopRoot.dataset.fxReferenceFilmBoot,undefined);

  assert(film.includes("location.hash&&location.hash!=='#hero'"),'Deep links go straight to their section');
  assert(film.includes("cue.addEventListener('click',()=>clean('skip',true))"));
}else{
  assert(match[1].includes("const v=f||(!a&&p.get('intro')!=='0')"),
    'Every normal full navigation must play GENESIS; explicit ?intro=0 may skip');
}
assert(match[1].includes('fresh-navigation-genesis'),'Must identify the new repeatable film bootstrap');
assert(!intro.includes('if (!FORCE && (seen || AUTOMATION))'),
  'The old sessionStorage skip must not silently suppress the DNA film');
assert(intro.includes('if (!FORCE && (SKIP_REQUESTED || AUTOMATION))'),
  'User-initiated skip and automated audit skip must remain supported');
const required=[
  "const placements=this.mobileRender?",
  "const h=this.createHelix(index===0?3.54:4.08",
  "this.makeGenomeParticles();",
  "this.makeEmbryoFilm();",
  "this.makeCinematicBiophotons();",
  "this.embryoMaterial.opacity=.86*visible",
  "emissiveMap:this.embryoTexture",
  "const coral=clamp((coralCloud-.545)*5.1)",
  "this.updateDNA(t,time);",
  "this.updateGenomeParticles(t,time);",
  "this.updateCore(t,time);",
  "this.updateMechanical(t,time);",
  "const appear=smooth((t-3.52)/.76)",
  "const dissolve=1-smooth((t-5.66)/1.12)",
  "const grow=smooth((t-5.88)/1.18)"
];
for(const str of required)assert(renderer.includes(str),'R2201 cinematic stage missing: '+str);
assert(renderer.indexOf('this.updateDNA(t,time);')<renderer.indexOf('this.updateCore(t,time);'),
  'The DNA must be updated before the embryo');
assert(renderer.indexOf('this.updateCore(t,time);')<renderer.indexOf('this.updateMechanical(t,time);'),
  'The embryo must be updated before the MAG');
assert(worker.includes('formatx-mag-genesis-three-r1280.js?v=20261026-r2201-coral-cell-cinema'),
  'Cloudflare must never rewrite the live R533 film back to an older visual');
console.log('GENESIS_R2201_SOURCE_CONTRACT_PASS',JSON.stringify({
  fullNavigationReplay:true,explicitSkip:true,stages:['DNA','cyan/coral cell','four-arm MAG'],
  bothCspLayers:true,hash
}));
