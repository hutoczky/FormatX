'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const {chromium}=require('playwright');

const BASE=process.env.FORMATX_TEST_URL||'http://127.0.0.1:4178/scifi-ui/index.html';
const OUT=process.env.FORMATX_VISUAL_DIR||'artifacts/content-visuals';
const CANVAS='#hero .hero-space > .fx-crystal-organism-r326-stage > .fx-crystal-organism-r326-canvas';
const STAGE='#hero .hero-space > .fx-crystal-organism-r326-stage';
const VIEWPORTS=[
  {name:'phone-320',width:320,height:700,mobile:true},
  {name:'phone-360',width:360,height:800,mobile:true},
  {name:'phone-390',width:390,height:844,mobile:true},
  {name:'phone-412',width:412,height:915,mobile:true},
  {name:'tablet-768',width:768,height:1024,mobile:true},
  {name:'desktop-1024',width:1024,height:768,mobile:false},
  {name:'desktop-1366',width:1366,height:768,mobile:false},
  {name:'desktop-1440',width:1440,height:900,mobile:false},
  {name:'desktop-1920',width:1920,height:1080,mobile:false}
];
const STOPS=['#hero','.fx-category-deck--standalone','#experience','#capabilities','#pricing','#system','#resources','footer.site-footer'];

function overlaps(a,b,gap=0){
  if(!a||!b)return false;
  return !(a.right+gap<=b.left||b.right+gap<=a.left||a.bottom+gap<=b.top||b.bottom+gap<=a.top);
}

async function visibleBox(page,selector,required=false){
  const loc=page.locator(selector).first();
  if(!(await loc.count())){if(required)throw new Error('Missing '+selector);return null;}
  const v=await loc.evaluate(el=>{const s=getComputedStyle(el),r=el.getBoundingClientRect();return{left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height,visible:s.display!=='none'&&s.visibility!=='hidden'&&Number(s.opacity||1)>.02&&r.width>0&&r.height>0,text:(el.textContent||'').trim()};});
  if(required)assert(v.visible,'Not visible: '+selector+' '+JSON.stringify(v));
  return v.visible?v:null;
}

async function assertHeaderAndHeroControls(page,profile){
  const brand=await visibleBox(page,'.topbar > .brand');
  const mag=await visibleBox(page,'.fx-reference-mag-button');
  const lang=await visibleBox(page,'.fx-language-toggle');
  const menu=await visibleBox(page,'.fx-reference-menu-button,#menu-toggle');
  const header=[['brand',brand],['mag',mag],['lang',lang],['menu',menu]].filter(([,v])=>v);
  for(let i=0;i<header.length;i++)for(let j=i+1;j<header.length;j++){
    assert(!overlaps(header[i][1],header[j][1],2),`${profile.name} header overlap ${header[i][0]} / ${header[j][0]}: ${JSON.stringify({a:header[i],b:header[j]})}`);
  }

  const reference=await page.locator('#fx-reference-header-sound').count()>0;
  const controls=reference?null:await visibleBox(page,'#hero .fx-reference-controls-r204',true);
  const sound=await visibleBox(page,reference?'#fx-reference-header-sound':'#hero .fx-reference-controls-r204 .fx-three-sound',true);
  const ask=await visibleBox(page,reference?'#fx-reference-ask-label':'#hero .fx-reference-controls-r204 .fx-reference-ask',true);
  assert.equal(await page.locator('#hero .fx-reference-pause').count(),0,`${profile.name} obsolete manual PAUSE returned`);
  for(const [label,v] of [['SOUND',sound],['ASK',ask]]){
    assert(v.left>=-1&&v.right<=profile.width+1,`${profile.name} ${label} leaves viewport: ${JSON.stringify(v)}`);
    assert(v.width>=44&&v.height>=44,`${profile.name} ${label} below touch target: ${JSON.stringify(v)}`);
  }
  assert(!overlaps(sound,ask,2),`${profile.name} SOUND/ASK overlap`);
  if(reference){
    for(const [name,v] of header)assert(!overlaps(sound,v,2),`${profile.name} SOUND overlaps header ${name}`);
    assert(await page.locator('#hero .fx-reference-controls-r204 button:visible').count()===0,`${profile.name} legacy sound or Ask is still visible`);
  }else{
    assert(Math.abs(sound.top-ask.top)<=8,`${profile.name} SOUND + ASK are not one row`);
    assert(controls.left>=-1&&controls.right<=profile.width+1,`${profile.name} control group leaves viewport`);
  }
}

async function assertPure3d(page,profile){
  await page.waitForFunction(({CANVAS,STAGE})=>{
    const root=document.documentElement;
    return root.dataset.fxCrystalOrganismR326==='ready'
      && root.dataset.fxPrimaryMagOwnerR460==='r326-only'
      && root.dataset.fxCoreRenderer==='single-webgl-crystal-organism-r326'
      && document.querySelectorAll(CANVAS).length===1
      && document.querySelectorAll(STAGE).length===1;
  },{CANVAS,STAGE},{timeout:20000});

  const state=await page.evaluate(({CANVAS,STAGE})=>{
    const root=document.documentElement;
    const heroSpace=document.querySelector('#hero .hero-space');
    const stage=document.querySelector(STAGE);
    const canvas=document.querySelector(CANVAS);
    const before=heroSpace?getComputedStyle(heroSpace,'::before'):null;
    const after=heroSpace?getComputedStyle(heroSpace,'::after'):null;
    const visible=el=>{if(!(el instanceof Element))return false;const s=getComputedStyle(el),r=el.getBoundingClientRect();return s.display!=='none'&&s.visibility!=='hidden'&&Number(s.opacity||1)>.02&&r.width>0&&r.height>0;};
    const legacy=[...document.querySelectorAll('#hero .fx-core-mobile-v55-stage,#hero .fx-core-r112-stage,#hero .fx-core-mesh3d-stage,#hero .fx-core-fracture3d-stage,#hero .fx-core-reference-v53-stage,#hero .fx-core-mobile-v54-stage,#hero .fx-resilient-core,#hero .fx-premium-core-status,#hero .fx-three-stage-shell,#hero .fx-transcend-shell[data-fx-native-apex="true"]')].filter(el=>!el.classList.contains('fx-crystal-organism-r326-stage'));
    let context='none',error=-1;
    try{
      const gl=canvas?.getContext?.('webgl2')||canvas?.getContext?.('webgl');
      if(gl){context=typeof WebGL2RenderingContext!=='undefined'&&gl instanceof WebGL2RenderingContext?'webgl2':'webgl1';error=gl.getError();}
    }catch(_){context='error';}
    return{
      composition:root.dataset.fxCoreCompositionR285||'',
      crystal:root.dataset.fxCrystalOrganismR326||'',
      owner:root.dataset.fxPrimaryMagOwnerR460||'',
      renderer:root.dataset.fxCoreRenderer||'',
      contexts:root.dataset.fxCoreContexts||'',
      scheduler:root.dataset.fxCoreScheduler||'',
      idle:root.dataset.fxCoreIdleRenderR441||'',
      context,error,
      canvasCount:document.querySelectorAll(CANVAS).length,
      stageCount:document.querySelectorAll(STAGE).length,
      stageChildren:stage?[...stage.children].map(el=>({tag:el.tagName,className:el.className,visible:visible(el)})):[],
      legacyVisible:legacy.filter(visible).map(el=>el.className),
      before:{content:before?.content||'',background:before?.backgroundImage||''},
      after:{content:after?.content||'',background:after?.backgroundImage||''}
    };
  },{CANVAS,STAGE});
  assert.equal(state.crystal,'ready',`${profile.name} R326 not ready: ${JSON.stringify(state)}`);
  assert.equal(state.owner,'r326-only',`${profile.name} canonical owner drift: ${JSON.stringify(state)}`);
  assert.equal(state.renderer,'single-webgl-crystal-organism-r326',`${profile.name} renderer drift: ${JSON.stringify(state)}`);
  assert.equal(state.contexts,'1',`${profile.name} duplicate WebGL context contract: ${JSON.stringify(state)}`);
  assert.equal(state.canvasCount,1,`${profile.name} canonical canvas count drift`);
  assert.equal(state.stageCount,1,`${profile.name} canonical stage count drift`);
  assert.equal(state.composition,'pure-webgl3d-no-2d-overlays',`${profile.name} pure-3D marker missing: ${JSON.stringify(state)}`);
  assert.match(state.context,/webgl[12]/,`${profile.name} no active WebGL context: ${JSON.stringify(state)}`);
  assert.equal(state.error,0,`${profile.name} WebGL error: ${JSON.stringify(state)}`);
  assert.equal(state.scheduler,'interaction-bursts-idle-zero-frame-r441',`${profile.name} zero-idle scheduler drift`);
  assert.equal(state.idle,'zero-frame',`${profile.name} zero-idle state drift`);
  assert.deepEqual(state.legacyVisible,[],`${profile.name} visible legacy MAG layer: ${JSON.stringify(state)}`);
  for(const pseudo of [state.before,state.after]){
    assert(pseudo.content==='none'||pseudo.content==='normal'||pseudo.content==='',`${profile.name} hero-space pseudo paints content: ${JSON.stringify(state)}`);
    assert(pseudo.background==='none'||pseudo.background==='',`${profile.name} hero-space pseudo paints a 2D background: ${JSON.stringify(state)}`);
  }
}

async function scanInformation(page,label){
  const result=await page.evaluate(()=>{
    const visible=el=>{
      const s=getComputedStyle(el),r=el.getBoundingClientRect();
      if(s.display==='none'||s.visibility==='hidden'||r.width<=0||r.height<=0
        ||r.bottom<=0||r.top>=innerHeight||r.right<=0||r.left>=innerWidth)return false;
      // A child's computed opacity can equal 1 under an opacity:0 legacy
      // chapter. Such content cannot actually paint and must not be counted
      // as obstructed by the one visible, fixed MAG handoff. Multiply
      // composited ancestor opacities while preserving strict visible checks.
      let composite=1;
      for(let parent=el;parent;parent=parent.parentElement){
        const style=getComputedStyle(parent);
        if(style.display==='none')return false;
        composite*=Number(style.opacity||1);
        if(composite<=.02)return false;
      }
      return true;
    };
    const ownText=el=>[...el.childNodes].filter(n=>n.nodeType===Node.TEXT_NODE).map(n=>n.textContent||'').join(' ').replace(/\s+/g,' ').trim();
    const info=[...document.querySelectorAll('h1,h2,h3,h4,p,li,a,button,label,small,th,td,output')].filter(el=>visible(el)&&((ownText(el)||(el.textContent||'').trim()).length>0));
    const clipped=[];
    for(const el of info){
      const s=getComputedStyle(el),r=el.getBoundingClientRect();
      const ox=s.overflowX,oy=s.overflowY;
      const clipX=(ox==='hidden'||ox==='clip')&&el.scrollWidth>el.clientWidth+2;
      const clipY=(oy==='hidden'||oy==='clip')&&el.scrollHeight>el.clientHeight+2;
      const outside=r.left<-2||r.right>innerWidth+2;
      if(clipX||clipY||outside||s.textOverflow==='ellipsis')clipped.push({tag:el.tagName,id:el.id||'',className:typeof el.className==='string'?el.className.slice(0,120):'',text:(el.textContent||'').trim().slice(0,120),clipX,clipY,outside,left:r.left,right:r.right,width:r.width,scrollWidth:el.scrollWidth,clientWidth:el.clientWidth,height:r.height,scrollHeight:el.scrollHeight,clientHeight:el.clientHeight,overflowX:ox,overflowY:oy,textOverflow:s.textOverflow});
    }

    const overlays=[...document.querySelectorAll('body *')].filter(el=>{
      if(!visible(el))return false;
      const s=getComputedStyle(el);
      if(s.position!=='fixed'&&s.position!=='sticky')return false;
      const r=el.getBoundingClientRect();
      return r.width*r.height>500;
    });
    const occluded=[];
    const alpha=color=>{const m=String(color).match(/rgba?\([^,]+,[^,]+,[^,]+(?:,\s*([\d.]+))?\)/);return m?(m[1]===undefined?1:Number(m[1])):0;};
    for(const infoEl of info){
      const a=infoEl.getBoundingClientRect(),area=Math.max(1,a.width*a.height);
      for(const overlay of overlays){
        if(overlay===infoEl||overlay.contains(infoEl)||infoEl.contains(overlay))continue;
        const b=overlay.getBoundingClientRect();
        const left=Math.max(a.left,b.left),right=Math.min(a.right,b.right),top=Math.max(a.top,b.top),bottom=Math.min(a.bottom,b.bottom);
        if(right<=left||bottom<=top)continue;
        const intersection=(right-left)*(bottom-top);
        if(intersection<120||intersection/area<.18)continue;
        const s=getComputedStyle(overlay);
        const painted=alpha(s.backgroundColor)>.08||s.backgroundImage!=='none'||s.backdropFilter!=='none'||s.boxShadow!=='none'||s.borderTopWidth!=='0px'||(overlay.textContent||'').trim().length>0;
        if(!painted)continue;
        const x=Math.max(1,Math.min(innerWidth-1,(left+right)/2)),y=Math.max(1,Math.min(innerHeight-1,(top+bottom)/2));
        const stack=document.elementsFromPoint(x,y);
        const overlayIndex=stack.findIndex(el=>el===overlay||overlay.contains(el));
        const infoIndex=stack.findIndex(el=>el===infoEl||infoEl.contains(el));
        if(overlayIndex!==-1&&(infoIndex===-1||overlayIndex<infoIndex)){
          occluded.push({info:{tag:infoEl.tagName,id:infoEl.id||'',className:typeof infoEl.className==='string'?infoEl.className.slice(0,90):'',text:(infoEl.textContent||'').trim().slice(0,100)},overlay:{tag:overlay.tagName,id:overlay.id||'',className:typeof overlay.className==='string'?overlay.className.slice(0,90):'',position:s.position},ratio:Number((intersection/area).toFixed(3))});
        }
      }
    }

    const overflowOffenders=[...document.querySelectorAll('body *')].map(el=>{
      const s=getComputedStyle(el),r=el.getBoundingClientRect();
      return{
        tag:el.tagName.toLowerCase(),
        id:el.id||'',
        className:typeof el.className==='string'?el.className.slice(0,140):'',
        left:Number(r.left.toFixed(1)),right:Number(r.right.toFixed(1)),top:Number(r.top.toFixed(1)),bottom:Number(r.bottom.toFixed(1)),
        width:Number(r.width.toFixed(1)),height:Number(r.height.toFixed(1)),
        position:s.position,display:s.display,visibility:s.visibility,opacity:s.opacity,
        transform:s.transform,overflowX:s.overflowX,overflowY:s.overflowY,
        cssWidth:s.width,maxWidth:s.maxWidth
      };
    }).filter(x=>x.display!=='none'&&x.visibility!=='hidden'&&Number(x.opacity)>.02&&x.width>0&&x.height>0&&(x.left<-2||x.right>innerWidth+2))
      .sort((a,b)=>Math.max(b.right-innerWidth,-b.left)-Math.max(a.right-innerWidth,-a.left)).slice(0,24);

    return{clipped:clipped.slice(0,30),occluded:occluded.slice(0,30),overflowOffenders,scrollWidth:document.documentElement.scrollWidth,clientWidth:document.documentElement.clientWidth};
  });
  assert(result.scrollWidth-result.clientWidth<=2,`${label} horizontal overflow: ${JSON.stringify(result)}`);
  assert.deepEqual(result.clipped,[],`${label} clipped information: ${JSON.stringify(result.clipped)}`);
  assert.deepEqual(result.occluded,[],`${label} fixed/sticky layer covers information: ${JSON.stringify(result.occluded)}`);
}

async function runProfile(browser,profile){
  const context=await browser.newContext({viewport:{width:profile.width,height:profile.height},isMobile:profile.mobile,hasTouch:profile.mobile,deviceScaleFactor:profile.mobile?2:1,colorScheme:'dark',reducedMotion:'no-preference'});
  await context.addInitScript(()=>{try{localStorage.setItem('formatx:intro-seen-v1','1');}catch(_){}});
  const page=await context.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error'&&!/WebGL|WebGPU|favicon|404|ERR_ABORTED/i.test(m.text()))errors.push(m.text());});
  try{
    await page.goto(BASE,{waitUntil:'domcontentloaded'});
    await page.waitForSelector('#hero',{timeout:10000});
    await page.waitForTimeout(1500);
    await assertPure3d(page,profile);
    await assertHeaderAndHeroControls(page,profile);
    for(const selector of STOPS){
      const target=page.locator(selector).first();
      if(!(await target.count()))continue;
      await target.evaluate(el=>el.scrollIntoView({block:'center',inline:'nearest',behavior:'auto'}));
      await page.waitForTimeout(120);
      await scanInformation(page,`${profile.name}:${selector}`);
    }
    await page.evaluate(()=>scrollTo({top:0,left:0,behavior:'auto'}));
    await page.waitForTimeout(100);
    assert.deepEqual(errors,[],`${profile.name} browser errors: ${JSON.stringify(errors)}`);
    console.log(`PASS ${profile.name}: pure WebGL MAG + no clipped/covered information`);
  }catch(error){
    await fs.mkdir(OUT,{recursive:true});
    await page.screenshot({path:path.join(OUT,`occlusion-failure-${profile.name}.png`),fullPage:true}).catch(()=>{});
    throw error;
  }finally{
    await context.close();
  }
}

(async()=>{
  await fs.mkdir(OUT,{recursive:true});
  const browser=await chromium.launch({headless:true,args:['--enable-unsafe-swiftshader']});
  try{for(const profile of VIEWPORTS)await runProfile(browser,profile);}finally{await browser.close();}
  console.log('PASS: 320–1920px browser matrix has one native R326 MAG, SOUND + ASK only, zero-idle scheduling, and no detected information clipping or fixed/sticky occlusion.');
})().catch(error=>{console.error(error.stack||error);process.exit(1);});
