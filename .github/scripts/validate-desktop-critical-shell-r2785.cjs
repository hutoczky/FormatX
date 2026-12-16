'use strict';

const assert=require('node:assert/strict');
const fs=require('node:fs');
const {createHash}=require('node:crypto');

(async()=>{
  const {desktopCriticalShell}=await import('../../billing-worker/src/desktop-critical-shell-r2785.js');
  const css=fs.readFileSync('docs/scifi-ui/styles/formatx-critical-shell-v56.css','utf8');
  const token="'sha256-"+createHash('sha256').update(css).digest('base64')+"'";
  const media='(min-width: 901px) and (pointer: fine) and (min-aspect-ratio: 27/25)';
  const desktopLink='<link rel="stylesheet" data-fx-critical-shell="v56" href="/scifi-ui/styles/formatx-critical-shell-v56.css?v=20260818-r206-first-paint" media="'+media+'" data-fx-r529-desktop-preserved="true">';
  const mobileLink='<link rel="stylesheet" data-fx-critical-shell="v56" href="/scifi-ui/styles/formatx-critical-shell-v56.css?v=20260818-r206-first-paint" media="print" data-fx-r529-mobile-legacy="true">';
  const policy="default-src 'self';style-src 'self';script-src 'self';object-src 'none'";
  const html='<html><head><meta http-equiv="Content-Security-Policy" content="'+policy+'">'+desktopLink+mobileLink+'</head><body><h1>Original MAG</h1></body></html>';
  const request=(headers)=>new Request('https://formatxsuite.com/',{headers});
  const headers=()=>new Headers({'Content-Security-Policy':policy});
  const desktop=request({'Sec-CH-UA-Mobile':'?0','Sec-CH-UA-Platform':'"Linux"'});
  const outHeaders=headers();
  const output=await desktopCriticalShell(desktop,html,outHeaders,css);
  const inline='<style data-fx-critical-shell="v56" data-fx-r529-desktop-preserved="true" media="'+media+'">'+css+'</style>';
  assert.equal(output,html.replace(desktopLink,()=>inline).replace("style-src 'self'","style-src 'self' "+token));
  assert.equal(outHeaders.get('Content-Security-Policy'),policy.replace("style-src 'self'","style-src 'self' "+token));
  assert.equal(outHeaders.get('X-FormatX-Desktop-Critical-Shell'),'inline-r2785-exact-css');

  for(const rx of [
    request(),
    request({'Sec-CH-UA-Mobile':'?1','Sec-CH-UA-Platform':'"Android"'}),
    request({'Sec-CH-UA-Mobile':'?0','Sec-CH-UA-Platform':'"Android"'}),
    request({'Sec-CH-UA-Mobile':'?0'})
  ]){
    const h=headers();
    assert.equal(await desktopCriticalShell(rx,html,h,css),html);
    assert.deepEqual([...h],[...headers()]);
  }

  for(const [text,invalidCss] of [[html.replace(desktopLink,''),css],[html.replace(desktopLink,desktopLink.repeat(2)),css],[html,css+'</style>']]){
    const h=headers();
    assert.equal(await desktopCriticalShell(desktop,text,h,invalidCss),text);
    assert.deepEqual([...h],[...headers()]);
  }
  const override=new Headers({'Content-Security-Policy':policy+";style-src-elem 'self'"});
  assert.equal(await desktopCriticalShell(desktop,html,override,css),html);
  assert.equal(override.get('X-FormatX-Desktop-Critical-Shell'),null);
  console.log('R2785 exact desktop CSS/CSP and transparent mobile/no-hints fallback: PASS');
})().catch(error=>{console.error(error);process.exitCode=1;});
