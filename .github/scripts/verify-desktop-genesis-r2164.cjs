'use strict';
// R2164: real desktop WebGL keyframe gate for the homepage birth film.
// The DNA must own the establishing shot; a biological embryo follows;
// the optical titanium MAG may be revealed only after mechanical assembly.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('playwright');
const base = process.env.FORMATX_TEST_URL || 'http://127.0.0.1:4178/scifi-ui/index.html';
const dir = process.env.FORMATX_DESKTOP_GENESIS_DIR || 'artifacts/desktop-genesis-r2164';
const scenes = [
  ['dna', 1.6],
  ['embryo', 4.2],
  ['assembly', 6.8],
  ['mag', 8.3]
];
fs.mkdirSync(dir, {recursive:true});
async function main(){
  const browser=await chromium.launch({
    headless:true,
    executablePath:process.env.CHROME_BIN || undefined,
    args:['--no-sandbox','--disable-dev-shm-usage','--enable-webgl','--use-gl=angle','--use-angle=swiftshader']
  });
  const outputs=[];
  // R2170: one browser context for all four frames reuses the browser's
  // verified origin session/cache instead of repeatedly cold-starting
  // thirteen production bundles. Each frame still has its own clean page.
  const context=await browser.newContext({
    viewport:{width:1440,height:900},deviceScaleFactor:1.5,
    isMobile:false,hasTouch:false,reducedMotion:'no-preference',
    locale:'hu-HU',colorScheme:'dark'
  });
  try{
    for(const [name,seconds] of scenes){
      const page=await context.newPage();
      const errors=[];
      page.on('pageerror',error=>errors.push(String(error)));
      const url=new URL(base);
      url.searchParams.set('intro','1');
      url.searchParams.set('visualintro','1');
      url.searchParams.set('introframe',String(seconds));
      await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:30000});
      // Production may canonicalize /scifi-ui/index.html to / and strip
      // query params. A proof without introframe= is NOT a film test.
      const landed=new URL(page.url());
      if(landed.searchParams.get('introframe')!==String(seconds)){
        const canonical=new URL(url.href);
        canonical.pathname='/';
        await page.goto(canonical.href,{waitUntil:'domcontentloaded',timeout:30000});
      }
      // The remote Cloudflare edge occasionally stalls a cold script fetch.
      // Retry ONE real navigation, then demand the same GPU/phase assertions;
      // never accept a static/CSS fallback as a successful film frame.
      const failedRequests=[];
      page.on('requestfailed',request=>{
        if(/formatx-|three-r185/.test(request.url()))
          failedRequests.push({url:request.url(),error:request.failure()?.errorText||'network failure'});
      });
      // R2187: the real desktop proof was demonstrably READY in the
      // browser's DOM while Playwright waitForFunction continued to timeout.
      // Probe using independent Node timers + fresh page.evaluate calls so a
      // frozen cinematic frame, a background tab, or GPU scheduler throttle
      // cannot stall the assertion framework. Keep the same real GPU proof.
      const awaitGpuFrame=async()=>{
        const until=Date.now()+40000;
        let lastState='';
        while(Date.now()<until){
          lastState=await page.evaluate(()=>
            document.documentElement.dataset.fxMagBirthVisualFrameR659||''
          );
          if(lastState==='ready')return;
          await new Promise(resolve=>setTimeout(resolve,250));
        }
        throw new Error('R2187 desktop WebGL proof timed out; last state: '+lastState);
      };
      try{
        await awaitGpuFrame();
      }catch(firstError){
        const debug=await page.evaluate(()=>({
          href:location.href,
          intro:document.documentElement.dataset.fxMagBirthLiveR533||'',
          owner:document.documentElement.dataset.fxMagBirthOwnerR533||'',
          phase:document.documentElement.dataset.fxMagBirthPhase||'',
          renderer:document.documentElement.dataset.fxMagBirthRendererR1360||'',
          loader:document.documentElement.dataset.fxMagBirthThreeLoaderR1608||'',
          visualProof:document.documentElement.dataset.fxMagBirthVisualFrameR659||'',
          scripts:[...document.scripts].filter(script=>/formatx-mag-birth-live-r533|formatx-mag-genesis-three-r1280/.test(script.src))
            .map(script=>script.src)
        }));
        fs.writeFileSync(path.join(dir,name+'-first-attempt.json'),JSON.stringify({
          debug,errors,failedRequests,firstError:String(firstError)
        },null,2));
        // R2202: the independent diagnostic occasionally sees the exact
        // READY signal immediately after the timer loop times out. The old
        // verifier reloaded an already-correct GPU frame and could then time
        // out again. Accept this same-page proof ONLY when its real DOM state
        // is READY; all geometric, visual pixel and timing asserts still run.
        if(debug.visualProof==='ready'){
          console.log(name+': native GPU frame confirmed by independent diagnostic; no destructive reload');
        }else{
          try{
            await page.reload({waitUntil:'domcontentloaded',timeout:45000});
            await awaitGpuFrame();
          }catch(secondError){
            const secondDebug=await page.evaluate(()=>
              document.documentElement.dataset.fxMagBirthVisualFrameR659||''
            ).catch(()=>'');
            fs.writeFileSync(path.join(dir,name+'-timeout.json'),JSON.stringify({
              debug,errors,failedRequests,firstError:String(firstError),
              secondError:String(secondError),secondDebug
            },null,2));
            if(secondDebug!=='ready')throw secondError;
            console.log(name+': GPU frame confirmed by independent post-retry probe');
          }
        }
      }
      const state=await page.evaluate(()=>{
        const root=document.documentElement;
        const nativeStage=document.querySelector('#hero .fx-crystal-organism-r326-stage');
        const nativeOpacity=nativeStage?Number(getComputedStyle(nativeStage).opacity):0;
        return{
          nativeOpacity,
          nativeTransitionDuration:nativeStage?getComputedStyle(nativeStage).transitionDuration:'',
          nativeConcealed:nativeStage?.dataset.fxBirthConcealedR2174||'not-mounted',
          nativeReveal:root.dataset.fxMagBirthNativeRevealR2173||'',
          renderer:root.dataset.fxMagBirthRendererR1360||'',
          phase:root.dataset.fxMagBirthPhase||'',
          centeredDna:root.dataset.fxMagBirthCenteredDnaR2164||'',
          dnaOpacity:Number(root.dataset.fxMagBirthDnaOpacityR2149||0),
          embryoOpacity:Number(root.dataset.fxMagBirthEmbryoOpacityR2160||0),
          embryoScale:Number(root.dataset.fxMagBirthEmbryoScaleR2149||0),
          armorPieces:Number(root.dataset.fxMagBirthVisibleArmorR2147||0),
          inlayPieces:Number(root.dataset.fxMagBirthArmInlaysR2180||0),
          inlayOpacity:Number(root.dataset.fxMagBirthArmInlayOpacityR2180||0),
          assemblyWeld:root.dataset.fxMagBirthAssemblyWeldR2187==='true',
          eyeOpacity:Number(root.dataset.fxMagBirthEyeOpacityR2148||0),
          genomeCount:Number(root.dataset.fxMagBirthGenomeParticlesR2160||0),
          donorArms:Number(root.dataset.fxMagBirthDonorArmsR2183||0),
          donorPairs:root.dataset.fxMagBirthDonorPairsR2183||'',
          transferOpacity:Number(root.dataset.fxMagBirthTransferTubeOpacityR2190||0),
          transferFrontZ:Number(root.dataset.fxMagBirthTransferTubeFrontR2190||0),
          transferSpan:Number(root.dataset.fxMagBirthTransferSpanR2191||0),
          peak:Number(root.dataset.fxMagBirthFramePeakR1557||0),
          litPixels:Number(root.dataset.fxMagBirthThreeLitPixelsR2146||0)
        };
      });
      await page.screenshot({path:path.join(dir,name+'-desktop-1440x900.png'),fullPage:false});
      assert.deepEqual(errors,[],name+': browser JavaScript errors');
      assert.equal(state.renderer,'threejs-active',name+': canonical Three.js missing');
      assert.equal(state.centeredDna,'true',name+': DNA origin is off-axis');
      assert.ok(state.peak>35 && state.litPixels>1,name+': actual GPU frame is blank');
      assert.ok(state.genomeCount>=9000,name+': 9600-point GPU genome regressed');
      assert.equal(state.donorArms,4,name+': all four metal arms need a true DNA feed');
      assert.equal(state.donorPairs,'true',name+': base-pair rungs cross unrelated DNA donor helices');
      if(name==='dna'||name==='embryo'||name==='assembly'){
        assert.ok(state.nativeOpacity<.025,
          name+': permanent MAG leaked into birth film before titanium assembly: '+JSON.stringify(state));
        if(state.nativeConcealed!=='not-mounted'){
          assert.equal(state.nativeTransitionDuration,'0s',
            name+': concealing a live native MAG must not fade it from 1 to 0');
          assert.equal(state.nativeConcealed,'true',
            name+': native stage must remain strictly concealed before the titanium seats');
        }
      }
      if(name==='dna'){
        assert.ok(state.dnaOpacity>.45,'DNA does not dominate opening');
        assert.ok(state.transferOpacity<.001,'Titanium bridge appeared before the DNA establishing shot');
        assert.equal(state.armorPieces,0,'Metal appeared during DNA establishing shot');
        assert.equal(state.inlayPieces,0,'R2180 titanium appeared during DNA opening');
        assert.equal(state.assemblyWeld,false,'Welding began before the DNA introduction');
        assert.ok(state.embryoOpacity<.01,'Embryo appeared before DNA origin');
      }
      if(name==='embryo'){
        assert.ok(state.embryoOpacity>.45,'Biological nucleus invisible');
        assert.ok(state.embryoScale>.60,'Living cell nucleus must fill the studio close-up');
        assert.ok(state.dnaOpacity<.36,'DNA does not make room for the nucleus');
        assert.equal(state.armorPieces,0,'Metal appeared before the embryo');
        assert.equal(state.inlayPieces,0,'R2180 titanium covered the living nucleus');
      }
      if(name==='assembly'){
        assert.ok(state.armorPieces>=1,'Four-arm chassis did not begin assembling');
        assert.ok(state.inlayPieces>=2,'R2180 titanium inlays did not start seating');
        assert.ok(state.assemblyWeld,'R2187 physical genome welding light did not reach four metal arms');
        // The screenshot must capture actual double-stranded DNA wiring
        // above the front-facing titanium, not invisible strands behind it.
        assert.ok(state.transferOpacity>.32,'R2190 real genetic tube is invisible while metal assembles');
        assert.ok(state.transferFrontZ>.60,'R2190 genome transfer is buried behind the titanium face');
        assert.ok(state.transferSpan>.56,'R2191 genome collapsed into tiny tip blobs instead of covering metal arms');
        assert.ok(state.eyeOpacity<.003,'MAG optical organ ignited before assembly');
      }
      if(name==='mag'){
        assert.ok(state.armorPieces>=5,'Permanent titanium chassis is incomplete');
        assert.equal(state.inlayPieces,4,'R2180 four machined arm inlays incomplete');
        assert.ok(state.inlayOpacity>.70,'R2180 optical titanium material missing');
        assert.ok(state.eyeOpacity>.07 && state.eyeOpacity<.25,'MAG eye not visibly awakened');
        assert.ok(state.transferOpacity<.001,'DNA tubes must disappear before MAG optical ignition');
      }
      outputs.push({name,seconds,...state});
      if(name==='mag'){
        const borrowed=await page.evaluate(async()=>{
          const canvas=document.createElement('canvas');
          canvas.style.display='none';document.body.appendChild(canvas);
          const gl=canvas.getContext('webgl2',{alpha:false,depth:true});
          if(!gl){canvas.remove();return {available:false};}
          let film=null;
          try{
            film=await window.FormatXMagGenesisThreeR1280.attachBorrowed(canvas,()=>({x:innerWidth/2,y:innerHeight/2}),gl);
            if(!film)return {available:true,attached:false};
            const rejected=await window.FormatXMagGenesisThreeR1280.attachBorrowed(document.createElement('canvas'),()=>({}),gl);
            if(rejected){rejected.destroy();return {available:true,attached:true,foreignCanvasRejected:false};}
            const same=film.engine.renderer.getContext()===gl;
            // Require fresh GPU evidence from THIS renderer, not stale page metadata.
            delete document.documentElement.dataset.fxMagBirthThreeLitPixelsR2146;
            const drawn=film.draw(.83,8300)===true;
            const lit=Number(document.documentElement.dataset.fxMagBirthThreeLitPixelsR2146||0);
            film.destroy();film.destroy();film=null;
            const alive=!gl.isContextLost();
            gl.bindFramebuffer(gl.FRAMEBUFFER,null);
            gl.disable(gl.SCISSOR_TEST);gl.colorMask(true,true,true,true);
            gl.clearColor(1,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);
            const pixel=new Uint8Array(4);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
            return {available:true,attached:true,same,drawn,lit,alive,foreignCanvasRejected:true,pixel:Array.from(pixel)};
          }finally{film?.destroy();gl.getExtension('WEBGL_lose_context')?.loseContext();canvas.remove();}
        });
        assert.ok(borrowed.available&&borrowed.attached&&borrowed.same&&borrowed.drawn&&borrowed.alive&&borrowed.foreignCanvasRejected,'R2718 borrowed film ownership '+JSON.stringify(borrowed));
        assert.ok(borrowed.lit>0,'R2718 borrowed film produced no lit proof pixels');
        assert.deepEqual(borrowed.pixel,[255,0,0,255],'R2718 caller context no longer usable after film disposal');
        console.log('FORMATX_R2718_BORROWED_GENESIS_CONTEXT_PASS',JSON.stringify(borrowed));
      }
      await page.close();
    }
    // R2727: render the real Three birth scene through the canonical R326
    // WebGL2 context and scene-pass registry. This is a native-canvas proof,
    // not the isolated R2718 ownership probe above.
    {
      const page=await context.newPage();
      const url=new URL(base);
      // A frozen visualintro frame deliberately never dispatches completion.
      // Boot the real permanent owner through its ordinary skip route instead.
      // introframe alone enables Three GPU readback without holding the intro.
      url.searchParams.set('intro','0');
      url.searchParams.delete('visualintro');
      url.searchParams.set('introframe','9.6');
      await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:45000});
      if(new URL(page.url()).searchParams.get('introframe')!=='9.6'){
        url.pathname='/';
        await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:45000});
      }
      assert.equal(new URL(page.url()).searchParams.get('intro'),'0');
      assert.equal(new URL(page.url()).searchParams.get('introframe'),'9.6');
      const until=Date.now()+60000;
      let state=null;
      while(Date.now()<until){
        state=await page.evaluate(()=>{
          const root=document.documentElement;
          const api=window.FormatXLivingCore;
          return {intro:root.dataset.fxMagBirthLiveR533||root.getAttribute('data-fx-mag-birth-live'),
            native:root.dataset.fxCrystalOrganismR326,painted:root.dataset.fxCoreFirstFrameR1913==='painted',
            admitted:Boolean(api?.sharedSceneContextR2727),blocked:api?.renderState?.blocked??null};
        });
        if(state.painted&&state.admitted&&state.blocked===false)break;
        await new Promise(resolve=>setTimeout(resolve,250));
      }
      assert.ok(state?.painted&&state.admitted&&state.blocked===false,'R2728 canonical native owner not ready '+JSON.stringify(state));
      // Load the exact production Three URL, same-origin under the existing CSP.
      const birth=fs.readFileSync(path.resolve(__dirname,'../../docs/scifi-ui/scripts/formatx-mag-birth-live-r533.js'),'utf8');
      const source=birth.match(/const THREE_OWNER_SRC\s*=\s*'([^']+)'/);
      assert.ok(source,'Canonical Three script URL missing');
      await page.addScriptTag({url:new URL(source[1],page.url()).href});
      assert.equal(await page.evaluate(()=>typeof window.FormatXMagGenesisThreeR1280?.attachBorrowed==='function'),true);
      console.log('FORMATX_R2728_NATIVE_OWNER_READY',JSON.stringify(state));
      const shared=await page.evaluate(async()=>{
        const root=document.documentElement;
        const api=window.FormatXLivingCore;
        const admission=api?.sharedSceneContextR2727;
        if(!admission)return {available:false};
        const {gl,canvas}=admission;
        const before=[gl.drawingBufferWidth,gl.drawingBufferHeight];
        delete root.dataset.fxMagBirthThreeLitPixelsR2146;
        let film=null,release=null,monitorRelease=null,frames=0,disposals=0,drawn=false,same=false,pixel=[0,0,0,0];
        let regularFrames=0,exclusiveConflictRejected=false;
        const phases=[.16,.42,.68,.83],samples=[];
        try{
          film=await window.FormatXMagGenesisThreeR1280.attachBorrowed(
            canvas,()=>({x:canvas.clientWidth*.5,y:canvas.clientHeight*.5}),gl
          );
          if(!film)return {available:true,attached:false,before};
          same=film.engine.renderer.getContext()===gl;
          const pass=()=>{
            if(frames>=phases.length)return drawn;
            const phase=phases[frames];
            delete root.dataset.fxMagBirthThreeLitPixelsR2146;
            drawn=film.draw(phase,phase*10000)===true;
            frames++;
            const sample=new Uint8Array(4);
            gl.readPixels(Math.max(0,(gl.drawingBufferWidth/2)|0),Math.max(0,(gl.drawingBufferHeight/2)|0),1,1,gl.RGBA,gl.UNSIGNED_BYTE,sample);
            pixel=Array.from(sample);
            samples.push({phase,drawn,lit:Number(root.dataset.fxMagBirthThreeLitPixelsR2146||0),
              size:[gl.drawingBufferWidth,gl.drawingBufferHeight],pixel,error:gl.getError()});
            return drawn;
          };
          pass.dispose=()=>{disposals++;film?.destroy();film=null;};
          monitorRelease=api.registerScenePass(()=>{regularFrames++;});
          const leasesBefore=api.renderState.scenePasses;
          release=api.registerExclusiveScenePassR2731(pass);
          if(!release)return {available:true,attached:true,exclusiveDenied:true};
          exclusiveConflictRejected=api.registerExclusiveScenePassR2731(()=>true)===null;
          const leasesRegistered=api.renderState.scenePasses;
          api.requestRender(2);
          const deadline=performance.now()+30000;
          while(frames<phases.length&&performance.now()<deadline){
            api.requestRender(2);
            await new Promise(resolve=>setTimeout(resolve,100));
          }
          const during=[gl.drawingBufferWidth,gl.drawingBufferHeight];
          const lit=Number(root.dataset.fxMagBirthThreeLitPixelsR2146||0);
          // R2729: the archive can own another legitimate scene pass. Check
          // this lease's exact synchronous delta and its idempotent disposal.
          const leasesBeforeRelease=api.renderState.scenePasses;
          const released=release(),duplicateRelease=release();
          const leasesAfterRelease=api.renderState.scenePasses;
          release=null;
          const framesAtRelease=frames,regularAtRelease=regularFrames;
          // Observe a real subsequent native frame, not merely two RAF ticks.
          // The probe is itself a temporary scene pass and must leave no lease.
          let resumed=false,resumeError=null,resumeRelease=null;
          try{
            resumeRelease=api.registerScenePass(()=>{
              resumed=true;
              resumeError=gl.getError();
            });
            api.requestRender(2);
            const resumeDeadline=performance.now()+8000;
            while(!resumed&&performance.now()<resumeDeadline)await new Promise(resolve=>setTimeout(resolve,50));
          }finally{resumeRelease?.();}
          const framesAfterResume=frames,regularAfterResume=regularFrames;
          monitorRelease();monitorRelease=null;
          const native=api.inspectNativeGeometryR2722?.();
          const after=[gl.drawingBufferWidth,gl.drawingBufferHeight];
          const error=gl.getError();
          root.dataset.fxMagBirthSharedSceneR2727=drawn&&frames>0&&lit>0&&error===0
            ?'canonical-three-pass-painted':'failed';
          return {available:true,attached:true,same,drawn,frames,lit,pixel,before,during,after,samples,
            nativeVertices:native?.vertexCount||0,nativeStreams:native?.streams?.length||0,error,
            leasesBefore,leasesRegistered,leasesBeforeRelease,leasesAfterRelease,released,duplicateRelease,
            disposals,framesAtRelease,framesAfterResume,resumed,resumeError,regularAtRelease,regularAfterResume,exclusiveConflictRejected,
            scenePasses:api.renderState.scenePasses,state:root.dataset.fxMagBirthSharedSceneR2727};
        }finally{
          release?.();
          monitorRelease?.();
          film?.destroy();
        }
      });
      assert.equal(shared.available,true,'R2727 native WebGL2 admission unavailable');
      assert.equal(shared.attached,true,'R2727 Three could not attach to canonical context');
      assert.equal(shared.same,true,'R2728 Three did not use the exact native context');
      assert.equal(shared.drawn,true,'R2727 canonical Three scene did not draw');
      assert.ok(shared.frames>=1&&shared.lit>0,'R2727 canonical Three scene has no fresh GPU proof '+JSON.stringify(shared));
      assert.deepEqual(shared.samples.map(x=>x.phase),[.16,.42,.68,.83],'R2730 all four shared cinematic phases must draw');
      for(const sample of shared.samples){
        assert.ok(sample.drawn&&sample.lit>0,'R2730 missing fresh phase GPU proof '+JSON.stringify(sample));
        assert.deepEqual(sample.size,shared.before,'R2730 borrowed viewport changed native dimensions');
        assert.equal(sample.error,0,'R2730 GL error during phase '+sample.phase);
      }
      // R2735: reject a stale or repeated framebuffer masquerading as four chapters.
      assert.equal(shared.frames,4,'R2735 exclusive proof must submit exactly four chapters');
      assert.equal(new Set(shared.samples.map(sample=>sample.pixel.join(','))).size,4,'R2735 chapter center pixels must be distinct');
      for(const sample of shared.samples){
        assert.equal(sample.pixel.length,4,'R2735 incomplete RGBA readback');
        assert.ok(sample.pixel.slice(0,3).some(value=>value>0),'R2735 empty center pixel');
      }
      assert.deepEqual(shared.during,shared.before,'R2727 borrowed Three resized the native drawing buffer');
      assert.deepEqual(shared.after,shared.before,'R2727 teardown changed the native drawing buffer');
      assert.ok(shared.nativeVertices>0&&shared.nativeStreams>=7,'R2727 native geometry unavailable after Three teardown');
      assert.equal(shared.leasesRegistered,shared.leasesBefore+1,'R2729 guest lease was not registered');
      assert.equal(shared.released,true,'R2729 guest lease was not released');
      assert.equal(shared.duplicateRelease,false,'R2729 duplicate release removed another lease');
      assert.equal(shared.leasesAfterRelease,shared.leasesBeforeRelease-1,'R2729 guest release did not preserve unrelated leases');
      assert.equal(shared.disposals,1,'R2729 guest disposal must execute exactly once');
      assert.equal(shared.exclusiveConflictRejected,true,'R2731 competing exclusive owner was accepted');
      assert.equal(shared.regularAtRelease,0,'R2731 regular scene drew behind exclusive film');
      assert.ok(shared.regularAfterResume>0,'R2731 regular scene did not resume after exclusive film');
      assert.equal(shared.resumed,true,'R2729 actual native frame did not resume');
      assert.equal(shared.framesAfterResume,shared.framesAtRelease,'R2729 guest drew again after release');
      assert.equal(shared.resumeError,0,'R2729 GL error during resumed native frame');
      assert.equal(shared.error,0,'R2727 GL error after shared Three teardown');
      assert.equal(shared.state,'canonical-three-pass-painted');
      console.log('FORMATX_R2727_CANONICAL_THREE_SCENE_PASS',JSON.stringify(shared));
      await page.close();

      // R2741: exercise the early admission against real initialized WebGL2
      // before native first paint. Reproduce intro concealment at the ready
      // event on the skip route; this is not a fullscreen visitor parity test.
      const earlyPage=await context.newPage();
      try{
        await earlyPage.addInitScript(()=>{
          window.addEventListener('formatx:real3dready',()=>{
            const root=document.documentElement,api=window.FormatXLivingCore;
            if(!api?.stage)return;
            window.__fxEarlyProofR2741={
              live:root.getAttribute('data-fx-mag-birth-live'),
              concealed:api.stage.getAttribute('data-fx-birth-concealed-r2174'),
              initial:root.dataset.fxCoreFirstFrameR1913
            };
            root.setAttribute('data-fx-mag-birth-live','active');
            api.stage.setAttribute('data-fx-birth-concealed-r2174','true');
          },{once:true});
        });
        await earlyPage.goto(url.href,{waitUntil:'domcontentloaded',timeout:45000});
        await earlyPage.waitForFunction(()=>window.__fxEarlyProofR2741&&window.FormatXLivingCore?.sharedSceneContextR2727,{},{timeout:60000});
        await earlyPage.addScriptTag({url:new URL(source[1],earlyPage.url()).href});
        const early=await earlyPage.evaluate(async()=>{
          const root=document.documentElement,api=window.FormatXLivingCore;
          const state=window.__fxEarlyProofR2741;
          const admission=api.sharedSceneContextR2727;
          const {gl,canvas}=admission;
          let film=null,release=null,frames=0,disposals=0,lit=0,error=null;
          const pendingBefore=root.dataset.fxCoreFirstFrameR1913;
          let staleRejected=false,accepted=false,pendingDuring=null,released=false,resumed=false;
          try{
            staleRejected=api.registerIntroScenePassR2739(()=>true,{...admission,canvas:null})===null;
            film=await window.FormatXMagGenesisThreeR1280.attachBorrowed(canvas,()=>({x:canvas.clientWidth*.5,y:canvas.clientHeight*.5}),gl);
            if(film){
              const pass=()=>{
                const ok=film.draw(.16,1600)===true;
                frames++;
                lit=Number(root.dataset.fxMagBirthThreeLitPixelsR2146||0);
                error=gl.getError();
                return ok;
              };
              pass.dispose=()=>{disposals++;film?.destroy();film=null;};
              release=api.registerIntroScenePassR2739(pass,admission);
              accepted=typeof release==='function';
              const deadline=performance.now()+15000;
              while(accepted&&frames===0&&performance.now()<deadline){
                api.requestRender(1);
                await new Promise(resolve=>setTimeout(resolve,100));
              }
              pendingDuring=root.dataset.fxCoreFirstFrameR1913;
              if(release){released=release();release=null;}
            }
          }finally{
            release?.();film?.destroy();
            if(state.live===null)root.removeAttribute('data-fx-mag-birth-live');
            else root.setAttribute('data-fx-mag-birth-live',state.live);
            if(state.concealed===null)api.stage.removeAttribute('data-fx-birth-concealed-r2174');
            else api.stage.setAttribute('data-fx-birth-concealed-r2174',state.concealed);
            api.requestRender(2);
          }
          const deadline=performance.now()+15000;
          while(root.dataset.fxCoreFirstFrameR1913!=='painted'&&performance.now()<deadline){
            api.requestRender(1);
            await new Promise(resolve=>setTimeout(resolve,100));
          }
          resumed=root.dataset.fxCoreFirstFrameR1913==='painted';
          return {initial:state.initial,pendingBefore,pendingDuring,staleRejected,accepted,frames,lit,error,released,disposals,resumed,contextAlive:!gl.isContextLost()};
        });
        assert.equal(early.initial,'pending','R2741 native first paint preceded ready event');
        assert.equal(early.pendingBefore,'pending','R2741 concealed native painted before lease');
        assert.equal(early.staleRejected,true,'R2741 foreign admission accepted');
        assert.equal(early.accepted,true,'R2741 early exclusive lease denied');
        assert.ok(early.frames>0&&early.lit>0,'R2741 no real early GPU submission '+JSON.stringify(early));
        assert.equal(early.pendingDuring,'pending','R2741 native painted behind early film');
        assert.equal(early.error,0,'R2741 early GL error');
        assert.equal(early.released,true,'R2741 release failed');
        assert.equal(early.disposals,1,'R2741 guest disposal mismatch');
        assert.equal(early.resumed,true,'R2741 native first paint did not resume');
        assert.equal(early.contextAlive,true,'R2741 context lost during cleanup');
        console.log('FORMATX_R2741_EARLY_INTRO_LEASE_PASS',JSON.stringify(early));
        // R2746: verify the same canvas moves to a fullscreen-sized host and
        // returns to its original DOM position, style and native buffer.
        const presentation=await earlyPage.evaluate(async()=>{
          const root=document.documentElement,api=window.FormatXLivingCore;
          const admission=api.sharedSceneContextR2727;
          const {gl,canvas,stage}=admission;
          const original={parent:canvas.parentNode,next:canvas.nextSibling,style:canvas.getAttribute('style'),
            size:[gl.drawingBufferWidth,gl.drawingBufferHeight],
            live:root.getAttribute('data-fx-mag-birth-live'),concealed:stage.getAttribute('data-fx-birth-concealed-r2174')};
          const overlay=document.createElement('section'),host=document.createElement('div');
          overlay.className='fx-mag-birth-r533';
          overlay.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483640;';
          host.style.cssText='position:absolute;inset:0;width:100%;height:100%;';
          overlay.appendChild(host);document.body.appendChild(overlay);
          let film=null,release=null,frames=0,lit=0,error=null,disposals=0;
          let accepted=false,moved=false,unchangedContext=false,hostSize=null,bufferSize=null,styleDuring=null,released=false;
          try{
            root.setAttribute('data-fx-mag-birth-live','active');
            stage.setAttribute('data-fx-birth-concealed-r2174','true');
            film=await window.FormatXMagGenesisThreeR1280.attachBorrowed(canvas,()=>({x:canvas.clientWidth*.5,y:canvas.clientHeight*.5}),gl);
            if(film){
              const pass=()=>{
                const ok=film.draw(.42,4200)===true;
                frames++;lit=Number(root.dataset.fxMagBirthThreeLitPixelsR2146||0);error=gl.getError();
                return ok;
              };
              pass.dispose=()=>{disposals++;film?.destroy();film=null;};
              release=api.registerIntroScenePassR2739(pass,admission,host);
              accepted=typeof release==='function';
              moved=canvas.parentNode===host;
              unchangedContext=api.sharedSceneContextR2727?.gl===gl;
              hostSize=[host.clientWidth,host.clientHeight];
              bufferSize=[gl.drawingBufferWidth,gl.drawingBufferHeight];
              styleDuring=[canvas.clientWidth,canvas.clientHeight];
              const deadline=performance.now()+15000;
              while(accepted&&frames===0&&performance.now()<deadline){
                api.requestRender(1);
                await new Promise(resolve=>setTimeout(resolve,100));
              }
              if(release){released=release();release=null;}
            }
          }finally{
            release?.();film?.destroy();
            if(original.live===null)root.removeAttribute('data-fx-mag-birth-live');else root.setAttribute('data-fx-mag-birth-live',original.live);
            if(original.concealed===null)stage.removeAttribute('data-fx-birth-concealed-r2174');else stage.setAttribute('data-fx-birth-concealed-r2174',original.concealed);
            overlay.remove();api.requestRender(2);
          }
          return {accepted,moved,unchangedContext,hostSize,bufferSize,styleDuring,viewport:[innerWidth,innerHeight],frames,lit,error,released,disposals,
            parentRestored:canvas.parentNode===original.parent,nextRestored:canvas.nextSibling===original.next,
            styleRestored:canvas.getAttribute('style')===original.style,
            before:original.size,after:[gl.drawingBufferWidth,gl.drawingBufferHeight],contextAlive:!gl.isContextLost()};
        });
        assert.equal(presentation.accepted,true,'R2746 fullscreen lease denied');
        assert.equal(presentation.moved,true,'R2746 canonical canvas did not move');
        assert.equal(presentation.unchangedContext,true,'R2746 context replaced');
        assert.deepEqual(presentation.hostSize,presentation.viewport,'R2746 host does not cover viewport');
        assert.deepEqual(presentation.styleDuring,presentation.hostSize,'R2746 canvas CSS dimensions mismatch');
        assert.ok(presentation.bufferSize.every(x=>x>1),'R2746 invalid drawing buffer');
        assert.ok(presentation.frames>0&&presentation.lit>0,'R2746 missing actual GPU submission');
        assert.equal(presentation.error,0,'R2746 GPU error');
        assert.equal(presentation.released,true,'R2746 lease not released');
        assert.equal(presentation.disposals,1,'R2746 disposal count');
        assert.equal(presentation.parentRestored,true,'R2746 original parent not restored');
        assert.equal(presentation.nextRestored,true,'R2746 original sibling not restored');
        assert.equal(presentation.styleRestored,true,'R2746 original inline style not restored');
        assert.deepEqual(presentation.after,presentation.before,'R2746 original native drawing buffer not restored');
        assert.equal(presentation.contextAlive,true,'R2746 shared context lost');
        console.log('FORMATX_R2746_FULLSCREEN_PRESENTATION_PASS',JSON.stringify(presentation));
      }finally{await earlyPage.close();}
    }
    // R2749: exercise the actual R533 opt-in lifecycle, without manually
    // registering a pass or synthesizing an overlay. A fallback is not a pass.
    for(const mode of ['complete','skip']){
      const livePage=await context.newPage();
      const errors=[];
      livePage.on('pageerror',error=>errors.push(String(error)));
      try{
        const url=new URL(base);
        url.searchParams.set('intro','1');
        url.searchParams.set('visualintro','1');
        url.searchParams.set('sharedintro','1');
        url.searchParams.delete('introframe');
        await livePage.addInitScript(()=>{window.__fxR2749TrustedSkip=false;addEventListener('click',event=>{if(event.isTrusted&&event.target?.closest?.('.fx-mag-birth-r533 .fxb-skip')){window.__fxR2749TrustedSkip=true;window.__r2832TrustedSkipAt=performance.now();}},true);});
        await livePage.goto(url.href,{waitUntil:'domcontentloaded',timeout:45000});
        if(new URL(livePage.url()).searchParams.get('sharedintro')!=='1'){
          url.pathname='/';
          await livePage.goto(url.href,{waitUntil:'domcontentloaded',timeout:45000});
        }
        assert.equal(new URL(livePage.url()).searchParams.get('sharedintro'),'1');
        const capture=()=>livePage.evaluate(()=>{
          const root=document.documentElement,api=window.FormatXLivingCore;
          const shared=api?.sharedSceneContextR2727;
          const overlay=document.querySelector('.fx-mag-birth-r533');
          const canvas=shared?.canvas;
          if(root.dataset.fxSharedIntroR2747==='painted'&&overlay&&canvas?.parentNode===overlay){
            window.__fxR2749Observed??={canvas,gl:shared.gl,stage:shared.stage,at:performance.now()};
          }
          const observed=window.__fxR2749Observed;
          const skipButton=overlay?.querySelector('.fxb-skip'),r=skipButton?.getBoundingClientRect(),c=skipButton&&getComputedStyle(skipButton);
          const skipHit=r?{x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height,ok:!skipButton.disabled&&c.visibility==='visible'&&Number(c.opacity)>.1&&document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)?.closest('.fx-mag-birth-r533 .fxb-skip')===skipButton}:null;
          return {state:root.dataset.fxSharedIntroR2747||'',intro:root.dataset.fxMagBirthLiveR533||'',skipHit,observedAt:observed?.at,
            overlay:!!overlay,moved:!!canvas&&canvas.parentNode===overlay,
            observed:!!observed,same:!!observed&&observed.canvas===canvas&&observed.gl===shared?.gl,
            returned:!!observed&&canvas?.parentNode===observed.stage,
            originalClass:!!canvas&&!canvas.classList.contains('fxb-particles'),
            nativePainted:root.dataset.fxCoreFirstFrameR1913==='painted',
            contextAlive:!!shared&&!shared.gl.isContextLost()};
        });
        let result=null,deadline=Date.now()+15000;
        while(Date.now()<deadline){
          result=await capture();
          if(result.observed)break;
          if(/fallback/.test(result.state)||(!result.overlay&&result.intro&&result.intro!=='active'))break;
          await new Promise(resolve=>setTimeout(resolve,80));
        }
        assert.ok(result?.observed&&result.moved&&result.same,'R2749 real shared intro never painted '+JSON.stringify(result));
        const skipNavigations=[];
        if(mode==='skip'){
          // Skip is a non-navigating native action. Observe the actual trusted
          // click and forbid a main-frame navigation while the canvas returns.
          livePage.on('framenavigated',frame=>{if(frame===livePage.mainFrame())skipNavigations.push(frame.url());});
          // The moving compositor can starve locator stability polling.
          // Verify actual center hit geometry, then send a trusted physical
          // pointer without bypassing the hit target or extending deadlines.
          assert.ok(result.skipHit?.ok&&result.skipHit.w>=44&&result.skipHit.h>=44,JSON.stringify(result));
          await livePage.mouse.click(result.skipHit.x,result.skipHit.y);
        }
        deadline=Date.now()+18000;
        while(Date.now()<deadline){
          result=await capture();
          if(!result.overlay&&result.returned&&result.nativePainted)break;
          await new Promise(resolve=>setTimeout(resolve,120));
        }
        assert.ok(result&&!result.overlay&&result.returned&&result.nativePainted,'R2749 lifecycle did not restore native MAG '+JSON.stringify(result));
        assert.equal(result.same,true,'R2749 replaced the canonical context');
        assert.equal(result.originalClass,true,'R2749 cinematic class leaked into native canvas');
        assert.equal(result.contextAlive,true,'R2749 context lost on finish');
        assert.equal(result.state,'painted','R2749 shared film fell back after painting');
        if(mode==='skip'){
          assert.equal(result.intro,'user-skip');
          const skip=await livePage.evaluate(()=>({trusted:window.__fxR2749TrustedSkip,at:window.__r2832TrustedSkipAt,observed:window.__fxR2749Observed.at}));
          assert.equal(skip.trusted,true,'R2749 skip click was not trusted');assert.ok(skip.at>=skip.observed&&skip.at-skip.observed<10000,'R2749 physical skip must occur during the real film');
          assert.deepEqual(skipNavigations,[],'R2749 skip navigated the document');
        }
        assert.deepEqual(errors,[],'R2749 unhandled browser errors');
        console.log('FORMATX_R2749_LIVE_SHARED_INTRO_PASS',JSON.stringify({mode,...result}));
      }finally{await livePage.close();}
    }
    fs.writeFileSync(path.join(dir,'timeline.json'),JSON.stringify(outputs,null,2)+'\n');
    console.log('FORMATX_R2164_DESKTOP_GENESIS_STORYBOARD_PASS',JSON.stringify(outputs));
  }finally{await context.close();await browser.close();}
}
main().catch(error=>{console.error(error.stack||error);process.exitCode=1;});
