'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),http=require('node:http');
const {chromium}=require('playwright');
const out='artifacts/mag-review';
fs.mkdirSync(out,{recursive:true});
const sha=data=>crypto.createHash('sha256').update(data).digest('hex');
const baseRevision=sha(fs.readFileSync('docs/production-revision.txt'));
const report=(tag,value)=>console.log(tag+' '+JSON.stringify(value));
async function live(){
  for (const host of ['formatxsuite.com','www.formatxsuite.com']) {
    try{
      const get=url=>fetch('https://'+host+url,{headers:{'Cache-Control':'no-cache'},signal:AbortSignal.timeout(16000)});
      const r=await get('/production-revision.txt?mag-proof='+process.env.GITHUB_RUN_ID);
      const rev=sha(new Uint8Array(await r.arrayBuffer()));
      const home=await get('/scifi-ui'),html=await home.text();
      report('ORIGIN',{host,rev,baseRevision,match:rev===baseRevision,status:home.status,url:home.url,renderer:html.includes('r2918-upload-clock'),bytes:html.length});
    }catch(e){report('ORIGIN_ERROR',{host,error:e.message})}
  }
}
function serve(root){
  const dir=path.resolve(root);
  return new Promise(resolve=>{
    const server=http.createServer((req,res)=>{
      const url=new URL(req.url,'http://127.0.0.1');
      let file=path.resolve(dir,'.'+decodeURIComponent(url.pathname));
      if(file!==dir&&!file.startsWith(dir+path.sep))return res.writeHead(403).end();
      if(fs.statSync(file,{throwIfNoEntry:false})?.isDirectory())file=path.join(file,'index.html');
      if(!fs.existsSync(file))return res.writeHead(404).end();
      const types={js:'text/javascript',mjs:'text/javascript',css:'text/css',html:'text/html',json:'application/json',jpg:'image/jpeg',webp:'image/webp',png:'image/png',svg:'image/svg+xml',woff2:'font/woff2',mp3:'audio/mpeg',wav:'audio/wav',ico:'image/x-icon'};
      res.setHeader('Content-Type',types[path.extname(file).slice(1)]||'application/octet-stream');
      fs.createReadStream(file).pipe(res);
    }).listen(0,'127.0.0.1',()=>resolve({server,url:'http://127.0.0.1:'+server.address().port+'/scifi-ui/index.html'}));
  });
}
function inspect(){
  const root=document.documentElement;
  const box=e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height].map(Math.round)};
  const id=e=>e&&e.tagName+'.'+(e.id||e.className?.baseVal||e.className||'').toString().slice(0,58);
  const bad=[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>innerWidth+2&&getComputedStyle(e).visibility!=='hidden').sort((a,b)=>box(b)[2]-box(a)[2]).slice(0,6).map(e=>[id(e),box(e)]);
  const targets=['header.topbar','.hero-space','.fx-reference-mobile-scene','.fx-crystal-organism-r326-canvas','#fx-reference-ask-label','#fx-reference-header-sound','.fx-mag-heart-hit-r252','#hero-title','.fx-category-definition','.hero-actions','.fx-reference-heading','.fx-award-proof','.fx-reference-proof','.fx-language-toggle','#menu-toggle','#fx-mag-motion'];
  let map={};for(const sel of targets){const e=document.querySelector(sel);if(!e)continue;const b=box(e),s=getComputedStyle(e),hit=document.elementFromPoint(b[0]+b[2]/2,b[1]+b[3]/2);map[sel]=[...b,s.opacity,s.visibility,hit&&e.contains(hit)?'hit':id(hit)]}
  const heart=document.querySelector('.fx-mag-heart-hit-r252');
  const cover=[];
  if(heart&&map['.fx-mag-heart-hit-r252']?.[6]!=='hit'){
    const [x,y,w,h]=box(heart);
    for(let el=heart;el;el=el.parentElement){const cs=getComputedStyle(el);cover.push([id(el),cs.zIndex,cs.pointerEvents,cs.visibility,cs.position,cs.overflow,cs.clipPath,cs.transform,el.inert])}
    cover.push(document.elementsFromPoint(x+w/2,y+h/2).slice(0,8).map(id));
    for(const sheet of document.styleSheets){try{for(const r of sheet.cssRules){if(r.cssText.includes('fx-mag-heart-hit')&&r.cssText.includes('pointer-events'))cover.push([sheet.href?.split('/').pop()?.slice(0,34),r.cssText.match(/.{0,60}fx-mag-heart-hit.{0,115}/g)?.slice(-2)])}}catch{}}
  }
  return {overflow:root.scrollWidth-innerWidth,innerWidth,bad,map,cover,renderer:root.dataset.fxCoreRenderer,archive:root.dataset.fxArchiveCinema,ready:root.dataset.fxCrystalOrganismR326};
}

async function interaction(p,w,name){
  const read=()=>p.evaluate(()=>{
    const r=document.documentElement.dataset,c=document.querySelector('.fx-crystal-organism-r326-canvas');
    const gl=c?.getContext('webgl2');
    return {webgl2:!!gl,glError:gl?.getError(),count:document.querySelectorAll('.fx-crystal-organism-r326-canvas').length,frame:r.fxCoreFirstFrameR1913,sculpt:r.fxRecoveryNative,buffer:[c?.width,c?.height],paused:window.FormatXLivingCore?.renderState?.paused,blocked:window.FormatXLivingCore?.renderState?.blocked,raf:window.FormatXLivingCore?.renderState?.rafPending,animate:c?.getAnimations().map(a=>a.playState),archive:r.fxArchiveCinemaChapter};
  });
  const a=await read();
  const target=p.locator('#fx-mag-motion');
  const data={name,a};
  try{
    if(await target.count()){
      await target.click({timeout:2600});await p.waitForTimeout(380);data.paused=await read();
      await target.click({timeout:2600});await p.waitForTimeout(450);data.resume=await read();
      await p.evaluate(()=>{const gl=document.querySelector('.fx-crystal-organism-r326-canvas').getContext('webgl2');window.loss=gl.getExtension('WEBGL_lose_context');window.loss.loseContext()});
      await p.waitForFunction(()=>document.documentElement.dataset.fxCrystalOrganismR326==='context-lost',null,{timeout:5000});
      data.lost=await p.evaluate(()=>[document.documentElement.dataset.fxCrystalOrganismR326,document.documentElement.dataset.fxRecoveryNative]);
      await p.evaluate(()=>window.loss.restoreContext());
      await p.waitForFunction(()=>document.documentElement.dataset.fxCrystalOrganismR326==='ready'&&document.documentElement.dataset.fxCoreFirstFrameR1913==='painted',null,{timeout:14000});
      data.restored=await read();
    }
    await p.locator('#fx-reference-ask-label').click({timeout:3000});
    await p.waitForFunction(()=>document.querySelector('.fx-organism-dialogue.is-open,[role="dialog"][open],.fx-organism-dialogue[aria-hidden="false"]'),null,{timeout:5200});
    data.ask=true;
  }catch(e){data.issue=e.message.slice(0,400)}
  report('CHECK',data);
  if(name.startsWith('B')&&(!data.ask||!data.a.webgl2||!data.restored?.webgl2||data.resume?.paused!==false||data.paused?.paused!==true||!data.paused?.animate?.every(x=>x==='paused')||data.restored?.glError||data.restored?.count!==1))process.exitCode=1;
}

async function scan(browser,url,w,h,nojs=false,label='A'){
  const mobile=w<=900&&!nojs;
  const ctx=await browser.newContext({locale:'hu-HU',isMobile:mobile,hasTouch:mobile,viewport:{width:w,height:h},javaScriptEnabled:!nojs});
  const p=await ctx.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  p.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])});p.on('requestfailed',r=>errors.push([r.failure()?.errorText,r.url()]));
  const name=label+w+(nojs?'-nojs':'');
  try{
    await p.goto(url,{waitUntil:'domcontentloaded'});
    if(!nojs){
      const skip=p.locator('button').filter({hasText:/átugrás|skip/i}).first();
      await skip.click({timeout:1800}).catch(()=>{});
      await p.waitForFunction(()=>document.documentElement.dataset.fxCrystalOrganismR326==='ready',null,{timeout:16000}).catch(()=>{});
      await p.waitForTimeout(650);
    }
    const result=await p.evaluate(inspect);
    report('VIEW',{name,...result,errors:errors.slice(0,8)});
    const jpg=await p.screenshot({path:out+'/'+name+'.jpg',quality:81,type:'jpeg',timeout:12000});
    if([320,390,901,1440].includes(w)&&!nojs){
      const pic=await p.screenshot({quality:43,type:'jpeg',timeout:12000});
      const data=pic.toString('base64');
      for(let i=0;i<data.length;i+=7500)console.log('PROOF_'+name+' '+data.slice(i,i+7500));
    }
    if(!nojs&&[390,1440].includes(w))await interaction(p,w,name);
  }finally{await ctx.close()}
}
async function main(){
  await live();
  const {server,url}=await serve('docs');
  const candidate=await serve('review/docs');
  const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined,args:['--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
  try{
    await scan(browser,'https://formatxsuite.com/',390,844,true,'Live');
    for(const [w,h] of [[390,844],[1440,900],[320,568],[901,740],[768,1024],[1024,768],[412,892],[844,390],[1280,720],[360,800],[393,873],[432,960],[1862,1048],[3840,2160]]){
      if([390,1440,320,901].includes(w))await scan(browser,url,w,h,false,'A');
      await scan(browser,candidate.url,w,h,false,'B');
    }
    await scan(browser,candidate.url,390,844,true,'B');
  }
  finally{await browser.close();server.close();candidate.server.close()}
}
main().catch(e=>{console.error(e);process.exit(1)});
