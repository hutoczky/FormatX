'use strict';
// R2181: a visitor must see a recognizable DNA double helix BEFORE the
// asynchronous film owner is fetched, parsed or compiles its WebGL shader.
const fs=require('node:fs');
const assert=require('node:assert/strict');
const html=fs.readFileSync('docs/scifi-ui/index.html','utf8');
const css=fs.readFileSync('docs/scifi-ui/styles/formatx-dna-first-frame-r2181.css','utf8');
const birth=fs.readFileSync('docs/scifi-ui/scripts/formatx-mag-birth-live-r533.js','utf8');
const gpu=fs.readFileSync('docs/scifi-ui/scripts/formatx-mag-genesis-three-r1280.js','utf8');
const prepaint=html.match(/<section id="fx-mag-birth-prepaint-r1606"[\s\S]*?<\/section>/);
assert(prepaint,'Missing initial parser-owned prepaint scene');
assert(prepaint[0].includes('fxb-first-frame-dna-r2181'),'First visible prepaint is not DNA');
assert(prepaint[0].includes('fxb-first-frame-pairs-r2181'),'DNA lacks paired base bridges');
assert(prepaint[0].includes('fxb-first-frame-strands-r2181'),'DNA lacks the opposed helix ribbons');
const pairs=(prepaint[0].match(/<line x1=/g)||[]).length;
const nodes=(prepaint[0].match(/<circle class=/g)||[]).length;
assert(pairs>=28&&nodes>=38,'Opening DNA geometry is too sparse');
const inline=html.match(/<style\b[^>]*data-fx-dna-first-frame-r2181="true"[^>]*>([\s\S]*?)<\/style>/);
assert(inline&&inline[1]===css,'First-frame CSS must be byte-identical to the canonical stylesheet and inline before first paint');
const hash="'sha256-"+require('node:crypto').createHash('sha256').update(inline[1],'utf8').digest('base64')+"'";
const worker=fs.readFileSync('billing-worker/src/production-content-entry.js','utf8');
assert(html.includes(hash)&&worker.split(hash).length===3,'Inline DNA stylesheet CSP hash must match HTML and both production Worker policies');
assert(!/<link\b[^>]*href="[^"]*formatx-dna-first-frame-r2181\.css/.test(html),'Do not retain a redundant render-blocking DNA stylesheet request');
assert(css.includes('data-fx-intro-prepaint-r1611="show"'),'Cold frame hidden on initial HTML');
assert(css.includes('prefers-reduced-motion:reduce'),'Reduced motion must remain accessible');
assert(birth.includes('const firstFrameDnaR2181=overlay.querySelector'),'R533 does not adopt DNA shell');
assert(birth.includes("releaseFirstFrameDnaR2181('gpu-film-first-frame')"),'DNA fades before first painted GPU frame');
assert(birth.includes("releaseFirstFrameDnaR2181('dna-chapter-fallback-handoff')"),'DNA would obstruct a software-fallback embryo');
assert(gpu.includes('this.makeDNAField();')&&gpu.includes('this.makeGenomeParticles();'),'GPU genome chapter missing');
assert(gpu.includes('this.makeEmbryoFilm();')&&gpu.includes('this.makeMechanicalLayer();'),'DNA-to-embryo-to-MAG pipeline incomplete');
assert(/if\(t<2\.52\)/.test(gpu)&&gpu.includes('const grow=smooth((t-5.88)/1.18)'),'Genesis timeline ordering changed');
console.log('R2181_FIRST_VISIBLE_FRAME_DNA_PASS',JSON.stringify({basePairs:pairs,nucleotides:nodes,criticalCss:true,gpuHandoff:true,fallbackHandoff:true}));


 // R2649: the parser-owned DNA uses implicit absolute lineto commands.
 // Freeze exact original coordinates; no precision rounding, omitted points,
 // or change in the glow/strand order is permitted.
 {
 const paths=[...prepaint[0].matchAll(/<path d="([^"]+)"/g)].map(m=>m[1]);
 const expected=["160,22 172.2,27 184,32 195,37 205,42 213.5,47 220.4,52 225.3,57 228.2,62 229,67 227.6,72 224,77 218.5,82 211.1,87 202.1,92 191.8,97 180.5,102 168.6,107 156.3,112 144.2,117 132.6,122 121.9,127 112.3,132 104.2,137 97.9,142 93.6,147 91.3,152 91.2,157 93.3,162 97.4,167 103.5,172 111.4,177 120.8,182 131.5,187 143,192 155.1,197 167.3,202 179.3,207 190.7,212 201.1,217 210.3,222 217.8,227 223.6,232 227.3,237 228.9,242 228.4,247 225.7,252 220.9,257 214.3,262 205.9,267 196.1,272 185.1,277 173.4,282 161.2,287 149,292 137.2,297 126,302 116,307 107.3,312 100.2,317 95.1,322 92,327 91,332 92.2,337 95.5,342 100.9,347 108.1,352 116.9,357 127.1,362 138.3,367 150.2,372 162.4,377 174.6,382 186.3,387 197.1,392 206.8,397 215,402 221.5,407 226.1,412 228.5,417 228.9,422 227,427 223.1,432 217.2,437 209.4,442 200.2,447 189.6,452 178.2,457 166.1,462 153.9,467 141.8,472 130.4,477 119.8,482 110.6,487 102.8,492 96.9,497 93,502 91.1,507 91.5,512 93.9,517 98.5,522 105,527 113.2,532 122.9,537 133.7,542 145.4,547 157.6,552 169.8,557 181.7,562 192.9,567 203.1,572 211.9,577 219.1,582 224.5,587 227.8,592 229,597 228,602 224.9,607 219.8,612 212.7,617 204,622 194,627 182.8,632 171,637 158.8,642 146.6,647 134.9,652 123.9,657","160,22 147.8,27 136,32 125,37 115,42 106.5,47 99.6,52 94.7,57 91.8,62 91,67 92.4,72 96,77 101.5,82 108.9,87 117.9,92 128.2,97 139.5,102 151.4,107 163.7,112 175.8,117 187.4,122 198.1,127 207.7,132 215.8,137 222.1,142 226.4,147 228.7,152 228.8,157 226.7,162 222.6,167 216.5,172 208.6,177 199.2,182 188.5,187 177,192 164.9,197 152.7,202 140.7,207 129.3,212 118.9,217 109.7,222 102.2,227 96.4,232 92.7,237 91.1,242 91.6,247 94.3,252 99.1,257 105.7,262 114.1,267 123.9,272 134.9,277 146.6,282 158.8,287 171,292 182.8,297 194,302 204,307 212.7,312 219.8,317 224.9,322 228,327 229,332 227.8,337 224.5,342 219.1,347 211.9,352 203.1,357 192.9,362 181.7,367 169.8,372 157.6,377 145.4,382 133.7,387 122.9,392 113.2,397 105,402 98.5,407 93.9,412 91.5,417 91.1,422 93,427 96.9,432 102.8,437 110.6,442 119.8,447 130.4,452 141.8,457 153.9,462 166.1,467 178.2,472 189.6,477 200.2,482 209.4,487 217.2,492 223.1,497 227,502 228.9,507 228.5,512 226.1,517 221.5,522 215,527 206.8,532 197.1,537 186.3,542 174.6,547 162.4,552 150.2,557 138.3,562 127.1,567 116.9,572 108.1,577 100.9,582 95.5,587 92.2,592 91,597 92,602 95.1,607 100.2,612 107.3,617 116,622 126,627 137.2,632 149,637 161.2,642 173.4,647 185.1,652 196.1,657","160,22 172.2,27 184,32 195,37 205,42 213.5,47 220.4,52 225.3,57 228.2,62 229,67 227.6,72 224,77 218.5,82 211.1,87 202.1,92 191.8,97 180.5,102 168.6,107 156.3,112 144.2,117 132.6,122 121.9,127 112.3,132 104.2,137 97.9,142 93.6,147 91.3,152 91.2,157 93.3,162 97.4,167 103.5,172 111.4,177 120.8,182 131.5,187 143,192 155.1,197 167.3,202 179.3,207 190.7,212 201.1,217 210.3,222 217.8,227 223.6,232 227.3,237 228.9,242 228.4,247 225.7,252 220.9,257 214.3,262 205.9,267 196.1,272 185.1,277 173.4,282 161.2,287 149,292 137.2,297 126,302 116,307 107.3,312 100.2,317 95.1,322 92,327 91,332 92.2,337 95.5,342 100.9,347 108.1,352 116.9,357 127.1,362 138.3,367 150.2,372 162.4,377 174.6,382 186.3,387 197.1,392 206.8,397 215,402 221.5,407 226.1,412 228.5,417 228.9,422 227,427 223.1,432 217.2,437 209.4,442 200.2,447 189.6,452 178.2,457 166.1,462 153.9,467 141.8,472 130.4,477 119.8,482 110.6,487 102.8,492 96.9,497 93,502 91.1,507 91.5,512 93.9,517 98.5,522 105,527 113.2,532 122.9,537 133.7,542 145.4,547 157.6,552 169.8,557 181.7,562 192.9,567 203.1,572 211.9,577 219.1,582 224.5,587 227.8,592 229,597 228,602 224.9,607 219.8,612 212.7,617 204,622 194,627 182.8,632 171,637 158.8,642 146.6,647 134.9,652 123.9,657","160,22 147.8,27 136,32 125,37 115,42 106.5,47 99.6,52 94.7,57 91.8,62 91,67 92.4,72 96,77 101.5,82 108.9,87 117.9,92 128.2,97 139.5,102 151.4,107 163.7,112 175.8,117 187.4,122 198.1,127 207.7,132 215.8,137 222.1,142 226.4,147 228.7,152 228.8,157 226.7,162 222.6,167 216.5,172 208.6,177 199.2,182 188.5,187 177,192 164.9,197 152.7,202 140.7,207 129.3,212 118.9,217 109.7,222 102.2,227 96.4,232 92.7,237 91.1,242 91.6,247 94.3,252 99.1,257 105.7,262 114.1,267 123.9,272 134.9,277 146.6,282 158.8,287 171,292 182.8,297 194,302 204,307 212.7,312 219.8,317 224.9,322 228,327 229,332 227.8,337 224.5,342 219.1,347 211.9,352 203.1,357 192.9,362 181.7,367 169.8,372 157.6,377 145.4,382 133.7,387 122.9,392 113.2,397 105,402 98.5,407 93.9,412 91.5,417 91.1,422 93,427 96.9,432 102.8,437 110.6,442 119.8,447 130.4,452 141.8,457 153.9,462 166.1,467 178.2,472 189.6,477 200.2,482 209.4,487 217.2,492 223.1,497 227,502 228.9,507 228.5,512 226.1,517 221.5,522 215,527 206.8,532 197.1,537 186.3,542 174.6,547 162.4,552 150.2,557 138.3,562 127.1,567 116.9,572 108.1,577 100.9,582 95.5,587 92.2,592 91,597 92,602 95.1,607 100.2,612 107.3,617 116,622 126,627 137.2,632 149,637 161.2,642 173.4,647 185.1,652 196.1,657"];
 assert.equal(paths.length,4);
 for(let i=0;i<paths.length;i++){
   assert.match(paths[i],/^M\d+(?:\.\d+)?,\d+(?:\.\d+)?(?: \d+(?:\.\d+)?,\d+(?:\.\d+)?)+$/);
   const canonical=paths[i].slice(1).split(' ').map(pair=>pair.split(',').map(Number).join(',')).join(' ');
   assert.equal(canonical,expected[i],'DNA path coordinates changed: '+i);
 }
 assert.equal(paths[0],paths[2]);assert.equal(paths[1],paths[3]);
 console.log('R2649 DNA compact path parity: PASS 4 paths, '+paths.reduce((sum,p)=>sum+p.slice(1).split(' ').length,0)+' exact coordinate pairs');
 }
