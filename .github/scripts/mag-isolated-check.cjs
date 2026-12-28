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
      const start=performance.now(),home=await get('/scifi-ui'),headersMs=Math.round(performance.now()-start),html=await home.text();
      for(const path of ['/download/android','/download/multiplatform']){
        const meta=await fetch('https://'+host+path,{method:'HEAD',redirect:'manual',signal:AbortSignal.timeout(10000)});
        const dest=meta.headers.get('location');
        report('LIVE_LINK',{host,path,status:meta.status,redirectHost:dest?new URL(dest,'https://'+host).host:null});
      }
      report('ORIGIN',{host,headersMs,rev,baseRevision,match:rev===baseRevision,status:home.status,url:home.url,renderer:html.includes('r2918-upload-clock'),bytes:html.length});
    }catch(e){report('ORIGIN_ERROR',{host,error:e.message})}
  }
}
function serve(root){
  const dir=path.resolve(root);
  return new Promise(resolve=>{
    const server=http.createServer(async(req,res)=>{
      const url=new URL(req.url,'http://127.0.0.1');
      if(req.method==='GET'&&url.pathname==='/api/checkout-readiness'){
        // Exercise the real read-only Worker handler in unconfigured test mode.
        try{
          const {handleV100PricingRequest}=await import(path.join(path.dirname(dir),'billing-worker/src/pricing-v100-api.js'));
          const response=await handleV100PricingRequest(new Request(url),{});
          report('READINESS',{root,status:response.status});
          res.writeHead(response.status,Object.fromEntries(response.headers));
          return res.end(Buffer.from(await response.arrayBuffer()));
        }catch(e){console.error(e);return res.writeHead(500).end()}
      }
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
      data.fallback=await p.evaluate(()=>{
        const img=document.querySelector(innerWidth<=900?'.fx-reference-mobile-scene img':'.fx-reference-mag-art img');
        if(!img)return null;
        const host=img.parentElement,rect=img.getBoundingClientRect(),s=getComputedStyle(host);
        return {width:rect.width,height:rect.height,display:s.display,opacity:s.opacity,visibility:s.visibility,decoded:img.complete&&img.naturalWidth>0};
      });
      await p.screenshot({path:out+'/'+name+'-lost.jpg',quality:90,type:'jpeg'});
      await p.evaluate(()=>window.loss.restoreContext());
      await p.waitForFunction(()=>document.documentElement.dataset.fxCrystalOrganismR326==='ready'&&document.documentElement.dataset.fxCoreFirstFrameR1913==='painted',null,{timeout:14000});
      data.restored=await read();
      await p.screenshot({path:out+'/'+name+'-restored.jpg',quality:90,type:'jpeg'});
    }
    await p.locator('#fx-reference-ask-label').click({timeout:3000});
    await p.waitForFunction(()=>document.querySelector('.fx-organism-dialogue.is-open,[role="dialog"][open],.fx-organism-dialogue[aria-hidden="false"]'),null,{timeout:5200});
    data.ask=true;
  }catch(e){data.issue=e.message.slice(0,400)}
  report('CHECK',data);
  if(name.startsWith('B')&&(!data.ask||!data.a.webgl2||!data.restored?.webgl2||data.resume?.paused!==false||data.paused?.paused!==true||!data.paused?.animate?.every(x=>x==='paused')||data.restored?.glError||data.restored?.count!==1))process.exitCode=1;
}

async function verifyHeart(p,name,errors){
  const record={name};
  try{
    await p.evaluate(()=>{
      window.pulses=[];
      addEventListener('formatx:coresurfacesweep',e=>window.pulses.push([e.detail.phase,e.detail.source]));
      window.receipt=()=>{
        window.FormatXLivingCore.requestNativeFrameReceiptR2767(c=>{
          const gl=c.getContext('webgl2');
          const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
          const pixels=new Uint8Array(w*h*4);
          gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
          let lit=0,opaque=0,peak=0;
          for(let i=0;i<pixels.length;i+=4)if(pixels[i+3]>16){
            opaque++;
            if(pixels[i]+pixels[i+1]+pixels[i+2]>96)lit++;
            peak=Math.max(peak,pixels[i+2]);
          }
          window.sample={lit,opaque,peak,w,h,error:gl.getError()};
        });
      };
      addEventListener('pointerdown',()=>queueMicrotask(window.receipt),{once:true});
    });
    const h=p.locator('.fx-mag-heart-hit-r252');
    if(await p.evaluate(()=>matchMedia('(pointer:coarse)').matches))await h.tap({timeout:3800});else await h.click({timeout:3800});
    await p.evaluate(()=>{if(!window.sample)window.receipt()});
    await p.waitForTimeout(950);
    Object.assign(record,await p.evaluate(()=>({pixels:window.sample,pulses:window.pulses,dialogue:!!document.querySelector('.fx-organism-dialogue.is-open'),state:window.FormatXLivingCore?.renderState})));
    if(!record.pixels?.lit||record.pixels.error||(!record.dialogue&&!record.pulses?.length))process.exitCode=1;
  }catch(e){record.issue=e.message.slice(0,350);process.exitCode=1}
  record.errors=errors.slice(0,5);
  report('HEART',record);
}
async function journey(p,name,errors){
  const record={name};
  try{
    const reload=async()=>{
      await p.reload({waitUntil:'domcontentloaded'});
      await p.waitForFunction(()=>document.documentElement.dataset.fxCoreFirstFrameR1913==='painted',null,{timeout:16000});
      await p.waitForTimeout(520);
      return p.locator('.fx-crystal-organism-r326-canvas').count();
    };
    record.reload=await reload();
    await verifyHeart(p,name+'-reload',errors);
    await reload();
    await p.evaluate(()=>{window.originalMag=document.querySelector('.fx-crystal-organism-r326-canvas')});
    await p.locator('#hero a.fx-reference-heading').click({timeout:4300});
    await p.waitForFunction(()=>document.documentElement.dataset.fxArchiveCinemaChapter==='ecosystem'&&location.hash==='#experience',null,{timeout:9000}).catch(()=>{});
    await p.waitForTimeout(1350);
    record.guide=await p.evaluate(()=>[location.hash,scrollY,document.documentElement.dataset.fxArchiveCinemaChapter]);
    record.canvasRetained=await p.evaluate(()=>window.originalMag===document.querySelector('.fx-crystal-organism-r326-canvas'));
    if(!record.canvasRetained||record.guide[0]!=='#experience'||record.guide[2]!=='ecosystem')process.exitCode=1;
    if(name==='B390'){
      record.poses=[];
      for(const [key,expected] of [['systems',1],['ecosystem',2],['diagnostics',3],['ecosystem',2],['systems',1]]){
        const selector=await p.evaluate(key=>{
          const id=window.FormatXArchiveExperience.scenes.find(s=>s.key===key).id;
          return /^[#.]/.test(id)?id:'#'+id;
        },key);
        const host=p.locator(selector).first();
        await host.evaluate(n=>{const r=n.getBoundingClientRect();scrollTo({top:scrollY+(r.top+r.bottom)*.5-innerHeight*.52,behavior:'instant'})});
        await p.waitForFunction(({key,expected})=>{
          const d=document.documentElement.dataset;
          return d.fxArchiveCinemaChapter===key&&Math.abs(Number(d.fxMagCameraTrack)-expected)<.02;
        },{key,expected},{timeout:4500});
        record.poses.push(await p.evaluate(()=>[document.documentElement.dataset.fxArchiveCinemaChapter,Number(document.documentElement.dataset.fxMagCameraTrack),scrollY]));
        await p.screenshot({path:out+'/compact-'+record.poses.length+'-'+key+'.jpg',quality:90});
      }
    }
    await p.keyboard.press('End');
    await p.keyboard.press('Home');
    await p.evaluate(()=>new Promise(resolve=>{
      scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'});
      requestAnimationFrame(()=>{scrollTo({top:0,behavior:'instant'});resolve()});
    }));
    await p.waitForTimeout(1100);
    record.back=await p.evaluate(()=>[scrollY,document.documentElement.dataset.fxCoreFirstFrameR1913,document.documentElement.dataset.fxArchiveCinemaChapter,location.href]);
    if(record.back[0]>2||record.back[1]!=='painted'||record.back[2]!=='home')process.exitCode=1;
    if(record.back[0]>2)await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
    await p.locator('#hero [data-fx-simulator-entry="hero"]').click({timeout:6000});
    await p.waitForURL(/project-simulator\.html/,{timeout:6400});
    record.simulator=await p.title();
    await p.goBack({waitUntil:'domcontentloaded'});
    record.backUrl=p.url();
    await p.keyboard.press('Home');
    await p.waitForFunction(()=>document.documentElement.dataset.fxCoreFirstFrameR1913==='painted',null,{timeout:18000});
    record.returned=await p.locator('.fx-crystal-organism-r326-canvas').count();
    if(!record.simulator||record.returned!==1||record.reload!==1||(!record.guide[1]&&!record.guide[0]&&record.guide[2]==='home'))process.exitCode=1;
  }catch(e){record.issue=e.message.slice(0,470);process.exitCode=1}
  record.errors=errors.slice(0,10);
  report('JOURNEY',record);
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
    if(!nojs&&label==='B'&&[901,1440,1024,320,390].includes(w)){
      report('GEOMETRY',{name,...await p.evaluate(()=>{
        const layout={};
        for(const sel of ['#hero','.hero-grid','.hero-copy','.hero-actions','.fx-reference-heading','.hero-copy .kicker','[data-fx-simulator-entry=hero]']){
          const el=document.querySelector(sel);
          if(!el)continue;
          const s=getComputedStyle(el),b=el.getBoundingClientRect();
          layout[sel]=[b.x,b.y,b.width,b.height,s.gridTemplateAreas,s.gridTemplateRows,s.alignSelf,s.transform,s.rowGap,s.marginTop,s.getPropertyValue('--fx-hero-rows')];
        }
        const rules=[];
        const grid=document.querySelector('#hero .hero-grid'),copy=document.querySelector('#hero .hero-copy');
        function scan(sheet,list){
          for(const row of list){
            if(row.media&&!matchMedia(row.conditionText).matches)continue;
            if(row.cssRules?.length)scan(sheet,row.cssRules);
            if(!row.selectorText)continue;
            if((grid.matches(row.selectorText)&&row.style.gridTemplateAreas)||(copy.matches(row.selectorText)&&row.style.alignSelf))rules.push([sheet?.split('/').pop()?.split('?')[0],row.selectorText.slice(-76),row.style.gridTemplateAreas,row.style.alignSelf]);
          }
        }
        for(const sheet of document.styleSheets)try{if(!sheet.disabled&&(!sheet.media.mediaText||matchMedia(sheet.media.mediaText).matches))scan(sheet.href,sheet.cssRules)}catch{}
        return {layout,rules,mode:document.documentElement.dataset.fxReferenceProductionR244};
      })});
    }
    report('VIEW',{name,...result,errors:errors.slice(0,8)});
    const jpg=await p.screenshot({path:out+'/'+name+'.jpg',quality:81,type:'jpeg',timeout:12000});
    if([320,390,901,1440].includes(w)&&!nojs){
      const pic=await p.screenshot({quality:43,type:'jpeg',timeout:12000});
      const data=pic.toString('base64');
      for(let i=0;i<data.length;i+=7500)console.log('PROOF_'+name+' '+data.slice(i,i+7500));
    }
    if(!nojs&&[390,1440].includes(w))await interaction(p,w,name);
    if(label==='B'&& !nojs){
      if(result.overflow>1||result.map['.fx-mag-heart-hit-r252']?.[6]!=='hit')process.exitCode=1;
      if([390,1440].includes(w))await journey(p,name,errors);
      if([320,901,1024,1280].includes(w))await verifyHeart(p,name,errors);
      if([360,412,1862].includes(w)){
        const shell={name};
        try{
          const toggle=p.locator('.fx-language-toggle').first(),menu=p.locator('#menu-toggle');
          for(const lang of ['en','hu']){
            await toggle.click({timeout:4500});await p.waitForFunction(l=>document.documentElement.lang===l,lang,{timeout:5200});
            shell[lang]=await p.locator('#fx-mag-motion').innerText();
          }
          await menu.click({timeout:4800});await p.waitForTimeout(450);shell.open=await menu.getAttribute('aria-expanded');
          await menu.click({timeout:4800});await p.waitForTimeout(350);shell.close=await menu.getAttribute('aria-expanded');
          if(shell.open!=='true'||shell.close!=='false')process.exitCode=1;
        }catch(e){shell.issue=e.message.slice(0,330);process.exitCode=1}
        report('MENU',shell);
      }
      if([393,432,2048].includes(w)){
        const links=await p.evaluate(()=>Array.from(document.querySelectorAll('#hero a[data-release-download], #hero a[href*="/download/android"]'),a=>[a.pathname,getComputedStyle(a).display,a.textContent.trim().slice(0,55)]));
        await p.keyboard.press('End');
        await p.waitForTimeout(300);
        await p.evaluate(()=>scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}));
        await p.waitForTimeout(850);
        const footer=await p.evaluate(()=>{
          const f=document.querySelector('footer.site-footer'),b=f.getBoundingClientRect(),links=f.querySelectorAll('a');
          const visible=Array.from(links).filter(a=>{const r=a.getBoundingClientRect(),y=r.y+r.height/2;return y>0&&y<innerHeight&&a.contains(document.elementFromPoint(r.x+r.width/2,y))}).length;
          return {width:b.width,top:b.top,bottom:b.bottom,visible,linkCount:links.length,chapter:document.documentElement.dataset.fxArchiveCinema,excess:document.documentElement.scrollWidth-innerWidth}
        });
        report('FOOTER',{name,links,footer});
        await p.screenshot({path:out+'/'+name+'-footer.jpg',type:'jpeg',quality:88});
        if(footer.excess>1||footer.visible<1||footer.chapter==='active'||links.length<2)process.exitCode=1;
      }
      if(errors.length){report('ISSUES',{name,errors:errors.slice(0,10)});process.exitCode=1;}
    }
  }finally{await ctx.close()}
}
function verifyDesktopInput(){
  const assert=require('node:assert/strict');
  const s=fs.readFileSync('review/docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
  const fixture=fs.readFileSync('review/.github/scripts/validate-mobile-direct-frame-r2895.cjs','utf8');
  const tests=fixture.slice(fixture.indexOf('const a=s.indexOf'),fixture.indexOf('for(const opts of'));
  const check=new Function('s','assert',tests.replace('accepted:submitMobileDirectSurfaceFrameR2895(request)','accepted:submitDirectSurfaceFrame(request)')+';return sim')(s,assert);
  for(const opts of [{consumed:true},{time:2301},{software:false},{paused:true},{reduced:true},{hidden:true},{intro:true},{genome:true},{archive:true},{hold:1},{scroll:3},{offscreen:true},{concealed:true}]){
    const r=check({mobile:false,...opts});
    assert.equal(r.accepted,false);assert.equal(r.draws,0);assert.equal(r.starts,0);assert.equal(r.cancels,0);
  }
  assert.deepEqual(check({mobile:false}),{accepted:true,starts:1,draws:1,cancels:1,pending:false,visible:true,burstFrames:0});
  report('DESKTOP_INPUT',{guarded:13,submissions:1});
}
function verifyCamera(){
  verifyDesktopInput();
  const assert=require('node:assert/strict');
  const src=fs.readFileSync('review/docs/scifi-ui/scripts/formatx-cinematic-archive-r1987.js','utf8');
  const shader=fs.readFileSync('review/docs/scifi-ui/scripts/formatx-crystal-organism-r326.js','utf8');
  const read=src.slice(src.indexOf('    static magTrack('),src.indexOf('    static get(){',src.indexOf('    static magTrack(')));
  const scenes=['systems','ecosystem','diagnostics'].map(key=>({key}));
  const rig=new Function('scenes','physicalScrollAnchor','return class { '+read+' }')(scenes,s=>s.key);
  const a=shader.indexOf('        const track=Number(root.dataset.fxMagCameraTrack)');
  const b=shader.indexOf('      }else scalarUniforms.writeRotation(',a);
  assert.ok(a>0&&b>a);
  const camera=new Function('root','scalarUniforms','uniforms',shader.slice(a,b));
  for(const [key,expected] of [['systems',1],['ecosystem',2],['diagnostics',3]]){
    const boxes=new Map([[key,{top:-200,bottom:200,height:400}]]);
    assert.equal(rig.magTrack(boxes,0),expected);
  }
  const values=[];
  let maxStep=0;
  let previous;
  for(const direction of [1,-1]){
    for(let i=0;i<=4000;i++){
      const y=direction===1?i:4000-i;
      const boxes=new Map([['systems',{top:100-y,bottom:1200-y,height:1100}],['ecosystem',{top:1260-y,bottom:2730-y,height:1470}],['diagnostics',{top:2810-y,bottom:3900-y,height:1090}]]);
      const phase=rig.magTrack(boxes,0);
      let result;
      camera({dataset:{fxMagCameraTrack:phase.toFixed(4)}},{writeRotation:(loc,...args)=>result=args},{});
      assert.ok(result?.length===3&&result.every(Number.isFinite));
      if(previous)maxStep=Math.max(maxStep,...result.map((v,k)=>Math.abs(v-previous[k])));
      if(direction===1)values.push(result);else assert.deepEqual(result,values[y]);
      previous=result;
    }
  }
  assert.ok(maxStep<.001);
  assert.deepEqual(values[0],values[4000]);
  assert.notDeepEqual(values[650],values[1995]);
  assert.notDeepEqual(values[1995],values[3355]);
  report('CAMERA_REVERSAL',{samples:8002,maxStep,poses:[values[650],values[1995],values[3355]]});
}
async function compareScreenshots(browser){
  const html=await browser.newPage({viewport:{width:1952,height:670}});
  try{
    for(const [w,h,ref] of [[2048,1152,'formatx-mag-reference-v1.jpg'],[390,844,'formatx-reference-mobile-crystal.webp']]){
      const files=['docs/scifi-ui/assets/images/'+ref,out+'/A'+w+'.jpg',out+'/B'+w+'.jpg'];
      const src=files.map(f=>'data:'+(f.endsWith('webp')?'image/webp':'image/jpeg')+';base64,'+fs.readFileSync(f).toString('base64'));
      const caption=[w===390?'GitHub-minta · csak a MAG':'GitHub-minta · teljes oldal','R2918 · master','Jelölt · WebGL2'];
      await html.setViewportSize({width:w===390?1218:1952,height:w===390?912:435});
      await html.setContent('<style>body{display:flex;gap:12px;background:#07101e;color:#a6e6f4;font:16px system-ui}figure{margin:0}img{display:block;width:'+(w===390?390:636)+'px}figcaption{padding:10px 0}</style>'+src.map((s,i)=>'<figure><figcaption>'+caption[i]+'</figcaption><img src="'+s+'"></figure>').join(''));
      await html.evaluate(()=>Promise.all(Array.from(document.images,img=>img.decode())));
      await html.screenshot({path:out+'/side-by-side-'+w+'.png',fullPage:true});
      const measures=await html.evaluate(({w,h})=>{
        const imgs=Array.from(document.images),canvas=document.createElement('canvas');
        const mobile=w===390;
        canvas.width=w;canvas.height=mobile?w:h;
        const ctx=canvas.getContext('2d',{willReadFrequently:true});
        const data=imgs.map((img,i)=>{
          if(mobile&&i)ctx.drawImage(img,0,70,w,w,0,0,w,w);
          else if(mobile){const size=Math.min(img.naturalWidth,img.naturalHeight);ctx.drawImage(img,(img.naturalWidth-size)/2,0,size,size,0,0,w,w)}
          else ctx.drawImage(img,0,0,w,h);
          return ctx.getImageData(0,0,canvas.width,canvas.height).data;
        });
        function diff(after){
          let total=0,changed=0;
          for(let i=0;i<after.length;i+=4){
            const d=Math.abs(after[i]-data[0][i])+Math.abs(after[i+1]-data[0][i+1])+Math.abs(after[i+2]-data[0][i+2]);
            total+=d;if(d)changed++;
          }
          return {mae:total/(after.length/4*3),changed,pixels:after.length/4};
        }
        return {original:imgs.map(i=>[i.naturalWidth,i.naturalHeight]),A:diff(data[1]),B:diff(data[2])};
      },{w,h});
      report('VISUAL',{w,scope:w===390?'central-square-art-and-live-controls':'full-viewport',compression:'JPEG browser screenshot q81, approximate only',...measures});
    }
  }finally{await html.close()}
}
// This is an independent, synchronous readback diagnostic. Never use these
// samples as production FPS or Lighthouse numbers. Both applications use the
// same browser, size, renderer and explicit input, with fresh contexts.
async function measureSubmissions(browser,url,version,w,h){
  const mobile=w<900;
  const ctx=await browser.newContext({locale:'hu-HU',isMobile:mobile,hasTouch:mobile,viewport:{width:w,height:h}});
  const p=await ctx.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(String(e)));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  p.on('requestfailed',r=>errors.push([r.failure()?.errorText,r.url()]));
  p.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])});
  try{
    await p.goto(url,{waitUntil:'domcontentloaded'});
    await p.locator('button').filter({hasText:/átugrás|skip/i}).first().click({timeout:1800}).catch(()=>{});
    await p.waitForFunction(()=>document.documentElement.dataset.fxCoreFirstFrameR1913==='painted'&&!!window.FormatXLivingCore?.requestNativeFrameReceiptR2767,null,{timeout:24000});
    await p.waitForTimeout(650);
    await p.screenshot({path:out+'/shader-'+version+'-'+w+'.png'});
    const result=await p.evaluate(async()=>{
      const api=window.FormatXLivingCore,root=document.documentElement;
      const stats={renderer:root.dataset.fxCoreRendererClassR1541,contexts:root.dataset.fxCoreContexts,vertices:api.vertexCount,samples:[]};
      for(let i=0;i<7;i++){
        const frame=await new Promise(resolve=>{
          const start=performance.now();
          api.surfacePulse('direct');
          let cancel;
          const timer=setTimeout(()=>{if(cancel)cancel();resolve({error:'receipt timeout'})},3500);
          cancel=api.requestNativeFrameReceiptR2767(c=>{
            clearTimeout(timer);
            const gl=c.getContext('webgl2'),x=gl.drawingBufferWidth,y=gl.drawingBufferHeight;
            const pixel=new Uint8Array(4),submitted=performance.now();
            gl.readPixels(x>>1,y>>1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
            const done=performance.now();
            resolve({submit:submitted-start,readback:done-submitted,total:done-start,w:x,h:y,error:gl.getError()});
          });
          if(!cancel){clearTimeout(timer);resolve({error:'frame currently owned by another layer'})}
        });
        stats.samples.push(frame);
        if(frame.error)break;
      }
      return stats;
    });
    report('FRAME_PROBE',{version,w,h,...result,errors});
    if(errors.length||result.samples.some(x=>typeof x.error==='number'&&x.error!==0))process.exitCode=1;
  }finally{await ctx.close()}
}
// This is an independent browser contract. It does not configure Lighthouse.
async function verifyClientParity(browser,address,width,height){
  const mobile=width<900;
  const ua='Mozilla/5.0 '+(mobile?'(Linux; Android 15)':'(X11; Linux x86_64)')+' AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 '+(mobile?'Mobile ':'')+'Safari/537.36';
  const results=[];
  for(const suffix of ['', ' Chrome-Lighthouse']){
    const ctx=await browser.newContext({locale:'hu-HU',isMobile:mobile,hasTouch:mobile,viewport:{width,height},userAgent:ua+suffix});
    const p=await ctx.newPage(),errors=[];
    p.on('pageerror',e=>errors.push(String(e)));
    p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
    p.on('requestfailed',r=>errors.push([r.failure()?.errorText,r.url()]));
    p.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])});
    try{
      await p.goto(address,{waitUntil:'domcontentloaded'});
      await p.waitForFunction(()=>document.documentElement.dataset.fxCoreFirstFrameR1913==='painted'&&
        document.documentElement.dataset.fxArchiveExperience==='ready',null,{timeout:35000});
      const state=await p.evaluate(()=>{
        const d=document.documentElement.dataset,c=document.querySelector('.fx-crystal-organism-r326-canvas'),a=window.FormatXLivingCore;
        return {renderer:d.fxCoreRenderer,archive:d.fxArchiveExperience,frame:d.fxCoreFirstFrameR1913,
          vertices:a?.vertexCount,gl2:Boolean(c?.getContext('webgl2')),contexts:d.fxCoreContexts,
          quality:d.fxNativeMagAuditR1391,mode:d.fxP0AuditModeR1728||null,language:document.documentElement.lang,
          motion:!!document.querySelector('#fx-mag-motion'),ask:!!document.querySelector('#fx-reference-ask-label'),
          hero:d.fxRecoveryNative,prepaint:d.fxIntroPrepaintOwnerR1611};
      });
      results.push(state);
      report('CLIENT_PARITY',{width,client:suffix?'measurement':'ordinary',state,errors});
      if(!state.gl2||!state.vertices||!state.ask||!state.motion||state.contexts!=='1'||state.mode||state.quality!=='normal'||errors.length)process.exitCode=1;
    }finally{await ctx.close()}
  }
  require('node:assert/strict').deepEqual(results[0],results[1]);
}
async function main(){
  verifyCamera();
  await live();
  const {server,url}=await serve('docs');
  const candidate=await serve('review/docs');
  const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined,args:['--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
  try{
    await scan(browser,'https://formatxsuite.com/',390,844,true,'Live');
    for(const [w,h] of [[390,844],[1440,900],[2048,1152],[320,568],[901,740],[768,1024],[1024,768],[412,892],[844,390],[1280,720],[360,800],[393,873],[432,960],[1862,1048],[3840,2160]]){
      if([390,1440,320,901,2048].includes(w))await scan(browser,url,w,h,false,'A');
      await scan(browser,candidate.url,w,h,false,'B');
    }
    await scan(browser,candidate.url,390,844,true,'B');
    await compareScreenshots(browser);
    const previous=await serve('previous/docs');
    try{
      for(const [w,h] of [[390,844],[1440,900]]){
        const cases=[['R2928',previous.url],['R2930',candidate.url]];
        if(w===1440)cases.reverse();
        for(const [version,address] of cases)await measureSubmissions(browser,address,version,w,h);
      }
    }finally{previous.server.close()}
    for(const [w,h] of [[390,844],[1440,900]])await verifyClientParity(browser,candidate.url,w,h);
  }
  finally{await browser.close();server.close();candidate.server.close()}
}
main().catch(e=>{console.error(e);process.exit(1)});
