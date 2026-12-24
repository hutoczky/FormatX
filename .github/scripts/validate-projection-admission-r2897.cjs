'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const s=fs.readFileSync('docs/scifi-ui/scripts/formatx-deferred-css-r487.js','utf8');
const m=fs.readFileSync('docs/scifi-ui/scripts/mag-projection-preview.js','utf8');
const html=fs.readFileSync('docs/scifi-ui/index.html','utf8'),worker=fs.readFileSync('billing-worker/src/production-content-entry.js','utf8');
const a=s.indexOf('  function projectionPreviewEligibleR2897('),b=s.indexOf('  function activate(reason)',a);assert.ok(a>=0&&b>a);
const ma=m.indexOf('const standalone='),mb=m.indexOf('const canvas=',ma);assert.ok(ma>=0&&mb>ma);
const build=new Function('document','location','root','matchMedia',s.slice(a,b)+'return projectionPreviewEligibleR2897();');
const actual=new Function('document','location','root','matchMedia',m.slice(ma,mb)+'return eligible;');
let cases=0,eligible=0;
for(const standalone of [true,false])for(const hero of [true,false])for(const wide of [true,false])for(const reduced of [true,false])for(const coarse of [true,false])for(const policy of ['r2800',''])for(const film of ['r2779',''])for(const search of ['','?fxUnifiedMag=0','?fxUnifiedMag=1','?fxReferenceFilm=1&intro=0']){
 const document={getElementById:id=>id==='mag'?(standalone?{}:null):id==='hero'?(hero?{}:null):null};
 const location={search};const root={dataset:{fxReferenceFilmPolicy:film,fxUnifiedMagPolicy:policy}};
 const matchMedia=q=>({matches:q.includes('pointer:coarse')?coarse:wide&&!reduced});
 const expected=actual(document,location,root,matchMedia);assert.equal(build(document,location,root,matchMedia),expected,JSON.stringify({standalone,hero,wide,reduced,coarse,policy,film,search}));cases++;if(expected)eligible++;
}
assert.equal((html.match(/data-fx-conditional-projection-r2897="true"/g)||[]).length,1);
assert.ok(html.includes('data-fx-postpaint-src="/scifi-ui/scripts/mag-projection-preview.js?'));
assert.ok(html.includes('r2811-first-gesture-r2897-projection-admission')&&worker.includes('r2811-first-gesture-r2897-projection-admission'));
console.log('R2897 exact existing projection eligibility parity PASS',cases,eligible);
