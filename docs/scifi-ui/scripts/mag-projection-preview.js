

const root=document.documentElement;
const standalone=document.getElementById('mag');
const params=new URLSearchParams(location.search);
const integrated=!standalone&&!!document.getElementById('hero')&&(root.dataset.fxReferenceFilmPolicy==='r2779'||(params.get('fxReferenceFilm')==='1'&&params.get('intro')==='0'));
const unified=(params.get('fxUnifiedMag')==='1'||(root.dataset.fxUnifiedMagPolicy==='r2800'&&params.get('fxUnifiedMag')!=='0'))&&matchMedia('(min-width:1200px) and (prefers-reduced-motion:no-preference)').matches&&!matchMedia('(pointer:coarse)').matches;
const eligible=!!standalone||integrated&&!unified&&matchMedia('(min-width:1200px) and (prefers-reduced-motion:no-preference)').matches;
const canvas=standalone||(eligible?document.createElement('canvas'):null);
if(integrated&&canvas){canvas.id='fx-reference-projected-mag';canvas.setAttribute('aria-hidden','true');document.body.append(canvas);}
// The selected hero already has its still and video. Do not start a second
// WebGL renderer during the 10-second film just to prepare the next section.
const projectionAllowed=()=>root.dataset.fxArchiveCinema==='active'&&root.dataset.fxRecoveryArchive!=='active';
if(integrated&&eligible&&!projectionAllowed()){
  await new Promise(resolve=>{
    const observer=new MutationObserver(()=>{
      if(projectionAllowed()){observer.disconnect();resolve();}
    });
    observer.observe(root,{attributes:true,attributeFilter:['data-fx-archive-cinema','data-fx-recovery-archive']});
    addEventListener('pagehide',()=>observer.disconnect(),{once:true});
  });
}

// Keep the secondary Three.js graph out of first paint and mobile entirely.
let modules={};
if(eligible){
  try{modules=await import('./three-r185.module.js');}catch{canvas?.remove();}
}
const {
 WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,ShaderMaterial,
 Vector2,Vector3,BufferGeometry,Float32BufferAttribute,TextureLoader,
 Line,LineBasicMaterial,AdditiveBlending,CatmullRomCurve3,
 SRGBColorSpace,DoubleSide
}=modules;

const message=document.getElementById('message');
const replay=document.getElementById('replay');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let renderer,texture,frame=0,last=0;
try {
  if(eligible&&WebGLRenderer)renderer=new WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'default'});
  if(renderer)renderer.setClearColor(0,0);
  if(renderer)texture=await new TextureLoader().loadAsync(new URL('../assets/images/formatx-mag-reference-v1.jpg',import.meta.url).href);
  if(texture)texture.colorSpace=SRGBColorSpace;
} catch{
  if(message)message.textContent='A térbeli előnézet ezen az eszközön nem indítható.';
  if(replay)replay.disabled=true;
}
if(renderer&&texture) {
  const scene=new Scene(), camera=new PerspectiveCamera(35,1,.1,30);
  const mag=new Group(), skin=new Group();
  scene.add(mag);mag.add(skin);camera.position.z=7;
  const data=[
    // Each section is sampled in the exact reference image; widths follow the silhouette.
    [[1316,573,112],[1327,481,101],[1333,403,67],[1340,324,52],[1345,243,38],[1348,172,20],[1348,104,4]],
    [[1316,573,94],[1427,566,88],[1519,558,67],[1632,554,44],[1730,559,31],[1827,574,4]],
    [[1316,573,99],[1320,678,99],[1327,764,66],[1337,847,44],[1348,948,26],[1350,1040,4]],
    [[1316,573,91],[1190,573,84],[1100,570,58],[1028,572,35],[937,576,5]]
  ];
  const arms=[], pixels=330, px=(x,y)=>[(x-1316)/pixels,(573-y)/pixels];
  const uv=(x,y)=>[x/2048,1-y/1152];
  const vertex=`
    varying vec2 vArt; varying vec2 vSkin;
    attribute vec2 aSkin;
    void main(){vArt=uv;vSkin=aSkin;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `;
  const fragment=`
    varying vec2 vArt; varying vec2 vSkin;
    uniform sampler2D uArt; uniform float uOpen; uniform float uCenter;
    void main(){
      vec4 c=texture2D(uArt,vArt);
      float soft=1.-smoothstep(.75,1.,abs(vSkin.x));
      float taper=1.-smoothstep(.97,1.,vSkin.y);
      if(uCenter>0.5){soft=1.-smoothstep(.72,1.,length(vSkin));taper=1.;}
      gl_FragColor=vec4(c.rgb,soft*taper*uOpen);
      #include <colorspace_fragment>
    }
  `;
  function material(center=false){
    return new ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,
      uniforms:{uArt:{value:texture},uOpen:{value:0},uCenter:{value:center?1:0}},
      transparent:true,depthWrite:false,depthTest:false,side:DoubleSide,toneMapped:false});
  }
  function armMesh(sections){
    const verts=[], coords=[], cover=[], faces=[], slices=12, cols=slices+1;
    for(let i=0;i<sections.length;i++){
      const [x,y,w]=sections[i], a=sections[Math.max(0,i-1)], b=sections[Math.min(sections.length-1,i+1)];
      const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),t=i/(sections.length-1);
      for(let j=0;j<=slices;j++){
        const side=j/slices*2-1, xx=x-dy/l*w*side,yy=y+dx/l*w*side;
        const [u,v]=px(xx,yy); const depth=(.18+.055*Math.sin(t*7.3))*(1-side*side)*(1-t*.58);
        verts.push(u,v,depth);coords.push(...uv(xx,yy));cover.push(side,t);
        if(i>0&&j>0){const k=i*cols+j;faces.push(k,k-1,k-cols,k-1,k-cols-1,k-cols);}
      }
    }
    const geo=new BufferGeometry();
    geo.setAttribute('position',new Float32BufferAttribute(verts,3));
    geo.setAttribute('uv',new Float32BufferAttribute(coords,2));
    geo.setAttribute('aSkin',new Float32BufferAttribute(cover,2));geo.setIndex(faces);geo.computeVertexNormals();
    const mesh=new Mesh(geo,material());mesh.frustumCulled=false;skin.add(mesh);
    const [ex,ey]=sections.at(-1),v=px(ex,ey);
    arms.push({mesh,angle:Math.atan2(v[1],v[0]),len:Math.hypot(...v)});
  }
  for(const entry of data)armMesh(entry);
  // The threads stay in the same scene as the skin and continue beyond its silhouette.
  const filaments=[];
  const rootPaths=[
    [[-.19,.28,-.04],[-.44,.50,-.13],[-.59,.70,-.06],[-.61,.91,.05],[-.72,1.02,.02]],
    [[ .22,.25,-.04],[ .51,.46,-.05],[ .58,.75,-.10],[ .78,.91,.02],[ .88,1.04,.01]],
    [[-.17,-.28,-.05],[-.38,-.50,.01],[-.51,-.66,.08],[-.53,-.90,.03],[-.69,-1.02,.02]],
    [[ .24,-.26,-.06],[ .51,-.46,-.12],[ .52,-.65,-.04],[ .67,-.82,.02],[ .91,-.97,.03]],
    [[ .38,.12,-.14],[ .70,.43,-.19],[ .96,.40,-.12],[1.14,.20,-.01],[1.19,.01,.05]],
    [[-.33,-.10,-.15],[-.57,-.43,-.12],[-.93,-.42,-.17],[-1.09,-.25,-.12],[-1.19,-.12,-.06]]
  ];
  for(const [i,path] of rootPaths.entries()){
    const points=new CatmullRomCurve3(path.map(p=>new Vector3(...p))).getPoints(40);
    const geo=new BufferGeometry().setFromPoints(points);
    const mat=new LineBasicMaterial({color:i%2?0x75d9e8:0x5ca7dc,transparent:true,opacity:0,depthWrite:false,blending:AdditiveBlending,toneMapped:false});
    const line=new Line(geo,mat);line.renderOrder=-2;skin.add(line);filaments.push(line);
  }
  for(const [i,path] of [[0,rootPaths[1]],[1,rootPaths[3]],[2,rootPaths[0]]]){
    const p0=path[2],p1=path[3].map((x,k)=>x+([.095,-.080,.02][k])*(i%2?-1:1)),p2=path[4].map((x,k)=>x+([.12,-.12,.03][k])*(i%2?-1:1));
    const geo=new BufferGeometry().setFromPoints(new CatmullRomCurve3([p0,p1,p2].map(p=>new Vector3(...p))).getPoints(20));
    const mat=new LineBasicMaterial({color:0x9fe5ee,transparent:true,opacity:0,depthWrite:false,blending:AdditiveBlending,toneMapped:false});
    const line=new Line(geo,mat);line.renderOrder=-1;skin.add(line);filaments.push(line);
  }

  const cpos=[0,0,.32],cuv=uv(1316,573),cs=[0,0],ci=[];
  for(let i=0;i<=64;i++) {
    const a=i/64*Math.PI*2,x=Math.cos(a),y=Math.sin(a);
    cpos.push(x*.56,y*.56,.115);cuv.push(...uv(1316+x*185,573-y*185));cs.push(x,y);
    if(i>0)ci.push(0,i,i+1);
  }
  const cg=new BufferGeometry();
  cg.setAttribute('position',new Float32BufferAttribute(cpos,3));cg.setAttribute('uv',new Float32BufferAttribute(cuv,2));
  cg.setAttribute('aSkin',new Float32BufferAttribute(cs,2));cg.setIndex(ci);
  const center=new Mesh(cg,material(true));center.renderOrder=10;skin.add(center);
  const clamp=x=>Math.min(1,Math.max(0,x)), smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
  const pointer=new Vector2(), moving=new Vector2();
  const axis=new Vector3(0,0,1);
  const pin=Number.parseFloat(new URLSearchParams(location.search).get('frame')??'');
  let started=performance.now(),pausedForIntro=integrated;
  const blocked=()=>integrated&&!!document.querySelector('[data-fx-mag-birth-live]');
  const inArchive=()=>integrated&&root.dataset.fxArchiveCinema==='active';
  let archiveMix=0,previousDraw=0;
  function resize(){
    camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(1.7,devicePixelRatio));renderer.setSize(innerWidth,innerHeight,false);
  }
  function draw(now){
    if(integrated&&root.dataset.fxRecoveryArchive==='active'){frame=0;root.dataset.fxProjectionInArchive='off';return;}
    if(blocked()){pausedForIntro=true;frame=0;return;}
    if(pausedForIntro){started=performance.now();pausedForIntro=false;}
    const t=integrated?6:Number.isFinite(pin)?pin:reduced.matches?6:(now-started)/1000;
    const move=smooth((t-3.85)/1.15),sizes=[];
    const dock=inArchive()?1:0, dt=previousDraw?Math.min(46,now-previousDraw):16.7;
    previousDraw=now;
    archiveMix=reduced.matches?dock:archiveMix+(dock-archiveMix)*(1-Math.exp(-dt/105));
    if(Math.abs(dock-archiveMix)<.004)archiveMix=dock;
    const handoff=dock&&root.dataset.fxProjectedReady==='true';
    const mode=handoff?'on':'off';
    if(root.dataset.fxProjectionInArchive!==mode)root.dataset.fxProjectionInArchive=mode;
    const homeX=(camera.aspect>1.17?(integrated?1.06:1.18):.25)*move;
    mag.position.x=homeX*(1-archiveMix)-1.12*archiveMix;
    mag.position.y=-.03*move;
    mag.scale.setScalar((camera.aspect>1.17?(integrated?1.18:1):.75)*(1-.35*archiveMix));
    for(let i=0;i<arms.length;i++){
      const a=arms[i],e=smooth((t-1.10-i*.32)/1.85);
      a.mesh.rotation.z=a.angle;
      a.mesh.scale.set(.13+.87*e,.28+.72*e,.68+.32*e);
      a.mesh.quaternion.setFromAxisAngle(axis,a.angle);
      a.mesh.updateMatrix();
      // Scale in the arm's radial basis without rotating the underlying atlas UVs.
      const m=a.mesh.matrix;
      const c=Math.cos(a.angle),s=Math.sin(a.angle),rad=.13+.87*e,side=.28+.72*e,k=(rad-side)*s*c;
      m.elements[0]=rad*c*c+side*s*s;m.elements[1]=k;m.elements[4]=k;m.elements[5]=rad*s*s+side*c*c;
      a.mesh.matrixAutoUpdate=false;a.mesh.matrixWorldNeedsUpdate=true;
      a.mesh.material.uniforms.uOpen.value=smooth(e*2);
      sizes.push(Math.round(e*100));
    }
    center.material.uniforms.uOpen.value=smooth(t/1.3);
    for(const [i,line] of filaments.entries()){
      const e=smooth((t-2.27-i*.13)/1.82);
      line.geometry.setDrawRange(0,Math.floor(line.geometry.attributes.position.count*e));
      line.material.opacity=e*(i<6?.29:.18);
    }
    moving.lerp(pointer,.08);
    skin.rotation.y=reduced.matches?0:moving.x*.13*move;
    skin.rotation.x=reduced.matches?0:moving.y*.09*move;
    renderer.render(scene,camera);
    if(move>.999&&root.dataset.fxProjectedSettled!=='true')root.dataset.fxProjectedSettled='true';
    const state=sizes.join(',');
    if(root.dataset.fxArms!==state)root.dataset.fxArms=state;
    root.dataset.fxProjectedReady='true';
    if(!Number.isFinite(pin)&&!reduced.matches&&(t<6||moving.distanceTo(pointer)>.002||archiveMix!==dock))frame=requestAnimationFrame(draw);
    else frame=0;
  }
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(draw);};
  let lifecycle;
  if(integrated){
    const recheck=()=>{if(!blocked()&&!frame)schedule();};
    lifecycle=new MutationObserver(recheck);lifecycle.observe(root,{attributes:true,attributeFilter:['data-fx-mag-birth-live-r533','data-fx-archive-cinema','data-fx-recovery-archive']});
    addEventListener('formatx:mag-birth-done',recheck,{once:true});
    addEventListener('load',recheck,{once:true});
    for(const dt of [0,650,2000,5300,11600])setTimeout(recheck,dt);
  }
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault();
    cancelAnimationFrame(frame);frame=0;
    root.dataset.fxProjectedReady='false';root.dataset.fxProjectionInArchive='off';
  });
  canvas.addEventListener('webglcontextrestored',()=>{
    frame=0;resize();schedule();
  });
  resize(); schedule();
  addEventListener('resize',()=>{resize();schedule();},{passive:true});
  addEventListener('pointermove',e=>{pointer.set(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1);schedule();},{passive:true});
  replay?.addEventListener('click',()=>{started=performance.now();schedule();});
  addEventListener('pagehide',e=>{
    if(e.persisted)return;
    cancelAnimationFrame(frame);lifecycle?.disconnect();
    for(const a of arms){a.mesh.geometry.dispose();a.mesh.material.dispose();}
    for(const line of filaments){line.geometry.dispose();line.material.dispose();}
    center.geometry.dispose();center.material.dispose();texture.dispose();renderer.dispose();
  },{once:true});
}
