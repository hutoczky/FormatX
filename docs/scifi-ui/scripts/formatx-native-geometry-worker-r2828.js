/* R2828: pure canonical CPU geometry for the explicitly shared desktop intro.
 * Generated from exact renderer functions. No renderer or GL ownership here.
 */
'use strict';
self.onmessage=event=>{
  const {software,mobile,constrained,constrainedMobile,sculptedTrial,unifiedGeometry}=event.data;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function normalize(vector) {
    const length = Math.hypot(vector[0], vector[1], vector[2]) || 1;
    return [vector[0] / length, vector[1] / length, vector[2] / length];
  }

  function subtract(a, b) {
    return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  }

  function cross(a, b) {
    return [
      a[1] * b[2] - a[2] * b[1],
      a[2] * b[0] - a[0] * b[2],
      a[0] * b[1] - a[1] * b[0]
    ];
  }

  function dot(a, b) {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  }

  function* buildOrganismGeometrySteps(software=false) {
    // Explicit rendering profile; historic geometry callers retain exact stock buffers.
    const sculptedTrial=arguments[1]===true;
    const unifiedGeometry=arguments[2]===true;
    /* R1950 — desktop silhouette tessellation.
       The sharpened Signature MAG exposes contour faceting at 44x88, so desktop
       gets a denser body mesh. Mobile topology remains unchanged. */
    /* R2157: prevent angular stair-stepping across the four titanium arms
       on phones. modest adaptive tessellation uplift; one draw call retained,
       desktop full-quality and device-dependent render governor unchanged. */
    const latitudeSegments = software ? 28 : constrainedMobile ? 30 : mobile ? 40 : constrained ? 48 : 72;
    const longitudeSegments = software ? 56 : constrainedMobile ? 60 : mobile ? 80 : constrained ? 96 : 144;
    /* R1941 — the Signature MAG is one iconic sculpt. No cable silhouette competes
       with the four-point body; the living response stays in material, light and motion. */
    const tendrilCount = 0;
    const tendrilSegments = software ? 10 : constrainedMobile ? 12 : mobile ? 14 : constrained ? 18 : 26;
    const tendrilSides = software ? 4 : mobile || constrained ? 4 : 6;
    const sphere = [];
    const crystal = [];
    const sphereNormals = [];
    const crystalNormals = [];
    const uvs = [];
    const barycentrics = [];
    const facets = [];

    function random(x, y) {
      const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
      return value - Math.floor(value);
    }

    // R2656: body and armour share the exact mesh-invariant exponent.
    const shapeExponent=mobile?.78:.61,radialExponent=1/shapeExponent;
    // R2637: identical latitude-dependent organic terms across a row.
    let organicPhi=NaN,organicPoleFade,organicPhase4,organicPhase7;
    // R2567: reuse the exact vertical field and normal ratio within each integer latitude row.
    let rowYIndex=-1,rowYTerm,rowYNormal;
    // R2537: cache exact integer-grid trigonometry; fractional fibre samples
    // retain the original arithmetic and distinct seam endpoints.
    // R2587: retain the original normalized coordinate and angle as well.
    const latitudeTrig=Array.from({length:latitudeSegments+1},(_,i)=>{
      const latitude=i/latitudeSegments,phi=latitude*Math.PI;
      return [Math.sin(phi),Math.cos(phi),latitude,phi];
    });
    const longitudeTrig=Array.from({length:longitudeSegments+1},(_,i)=>{
      const longitude=i/longitudeSegments,theta=longitude*Math.PI*2;
      return [Math.cos(theta),Math.sin(theta),longitude,theta];
    });
    function vertex(latitudeIndex, longitudeIndex) {
      const latTrig=Number.isInteger(latitudeIndex)?latitudeTrig[latitudeIndex]:null;
      const lonTrig=Number.isInteger(longitudeIndex)?longitudeTrig[longitudeIndex]:null;
      const latitude=latTrig?latTrig[2]:latitudeIndex/latitudeSegments;
      const longitude=lonTrig?lonTrig[2]:longitudeIndex/longitudeSegments;
      const phi=latTrig?latTrig[3]:latitude*Math.PI;
      const theta=lonTrig?lonTrig[3]:longitude*Math.PI*2;
      const sinPhi=latTrig?latTrig[0]:Math.sin(phi);
      const direction=[sinPhi*(lonTrig?lonTrig[0]:Math.cos(theta)),latTrig?latTrig[1]:Math.cos(phi),sinPhi*(lonTrig?lonTrig[1]:Math.sin(theta))];
      const spherePosition=[direction[0]*.91,direction[1]*.91,direction[2]*.91];

      /* R1941c — source-locked Signature MAG.
         Restore the exact R1934–R1936 P0 diamond grammar selected by the user:
         asymmetric four-direction crystal, compact valleys, deeper rear volume.
         The silhouette is original; only shading/topology are modernised. */
      /* R1945 — desktop signature silhouette.
         Mobile already reads as the intended four-point mark. Desktop needed a
         stronger planar pinch because the larger photographic softbox response
         visually rounded the same mesh into a pod. Keep mobile untouched and
         sharpen only the desktop anisotropy/depth field. */
      const axisX=mobile
        ? (direction[0]>=0?.88:.86)
        : (direction[0]>=0?1.02:.98);
      const axisY=mobile
        ? (direction[1]>=0?1.09:.97)
        : (direction[1]>=0?1.18:1.06);
      const axisZ=mobile
        ? (direction[2]>=0?.64:.43)
        : (direction[2]>=0?.49:.34);
      const exponent=shapeExponent;
      let yTerm,yNormal;
      if(Number.isInteger(latitudeIndex)){
        if(rowYIndex!==latitudeIndex){
          rowYIndex=latitudeIndex;
          rowYTerm=Math.pow(Math.abs(direction[1])/axisY,exponent);
          rowYNormal=direction[1]/axisY;
        }
        yTerm=rowYTerm;yNormal=rowYNormal;
      }else{
        yTerm=Math.pow(Math.abs(direction[1])/axisY,exponent);
        yNormal=direction[1]/axisY;
      }
      // R2650: positive axis scales make abs(x/axis) bit-equivalent
      // to abs(x)/axis. Reuse the exact signed ratios for the normal.
      const xNormal=direction[0]/axisX,zNormal=direction[2]/axisZ;
      const terms=
        Math.pow(Math.abs(xNormal),exponent)+
        yTerm+
        Math.pow(Math.abs(zNormal),exponent);
      const radial=1/Math.pow(Math.max(.0001,terms),radialExponent);
      if(organicPhi!==phi){
        organicPhi=phi;
        organicPoleFade=sinPhi*sinPhi;
        organicPhase4=phi*1.7;
        organicPhase7=phi*3.1;
      }
      const organic=
        1+
        .020*Math.sin(theta*4+organicPhase4)*organicPoleFade+
        .007*Math.sin(theta*7-organicPhase7)*organicPoleFade;

      const crystalPosition=[direction[0]*radial*organic,direction[1]*radial*organic,direction[2]*radial*organic];

      /* Keep the original crystalline outline, but smooth the studio response.
         This prevents the four quadrants from reading as flat cardboard planes. */
      const crystalNormal=normalize([
        xNormal,
        yNormal,
        zNormal
      ]);

      return{
        sphere:spherePosition,
        crystal:crystalPosition,
        sphereNormal:direction,
        crystalNormal,
        uv:[longitude,latitude]
      };
    }

    // R2593: one private normal scratch vector per geometry build.
    const faceNormalScratch=[0,0,0];
    function triangle(vertices, facet) {
      // R2517: scalar edge and centroid arithmetic preserves the exact
      // evaluation order while avoiding temporary edge/centroid arrays.
      const a=vertices[0].crystal,b=vertices[1].crystal,c=vertices[2].crystal;
      const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2];
      const vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
      const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
      const length=Math.hypot(nx,ny,nz)||1;
      const crystalNormal=faceNormalScratch;
      crystalNormal[0]=nx/length;crystalNormal[1]=ny/length;crystalNormal[2]=nz/length;
      const cx=(a[0]+b[0]+c[0])/3,cy=(a[1]+b[1]+c[1])/3,cz=(a[2]+b[2]+c[2])/3;
      /* R1556: retain outward winding as well as the corrected normal. */
      if(crystalNormal[0]*cx+crystalNormal[1]*cy+crystalNormal[2]*cz<0){
        [vertices[1],vertices[2]]=[vertices[2],vertices[1]];
        crystalNormal[0]=-crystalNormal[0];
        crystalNormal[1]=-crystalNormal[1];
        crystalNormal[2]=-crystalNormal[2];
      }
      // R2516: material weights are constant over a triangle. Emit the
      // existing zero-overlap streams directly, without per-vertex closures
      // or per-triangle temporary barycentric arrays.
      const metalFacet=facet>=5.0&&facet<6.0;
      const smoothWeight=metalFacet?(facet>=5.65?(mobile?.81:.67):(mobile?.88:.77)):
        (facet<2.0?(mobile?.985:(software?.94:.90)):
        (software?.95:(mobile?.985:(constrained?.972:.978))));
      const faceWeight=1-smoothWeight;
      // R2589: reuse the exact weighted face normal across its three corners.
      const faceX=crystalNormal[0]*faceWeight,faceY=crystalNormal[1]*faceWeight,faceZ=crystalNormal[2]*faceWeight;
      for(let index=0;index<3;index++){
        const item=vertices[index];
        // R2518: fixed-width scalar emission avoids spread iterators in the
        // hottest triangle path while preserving exact stream order.
        sphere.push(item.sphere[0],item.sphere[1],item.sphere[2]);
        crystal.push(item.crystal[0],item.crystal[1],item.crystal[2]);
        sphereNormals.push(item.sphereNormal[0],item.sphereNormal[1],item.sphereNormal[2]);
        const smoothNormal=item.crystalNormal||crystalNormal;
        // R2519: same normalization, no temporary hybrid vectors.
        const hx=smoothNormal[0]*smoothWeight+faceX;
        const hy=smoothNormal[1]*smoothWeight+faceY;
        const hz=smoothNormal[2]*smoothWeight+faceZ;
        const hLength=Math.hypot(hx,hy,hz)||1;
        crystalNormals.push(hx/hLength,hy/hLength,hz/hLength);
        uvs.push(item.uv[0],item.uv[1]);
      }
      // R2689: these two streams depend only on triangle order and material.
      // Append complete triangles once, with identical Float32 output.
      barycentrics.push(1,0,0,0,1,0,0,0,1);
      facets.push(facet,facet,facet);
    }

    /* R1931 — clean P0-derived body topology.
       Low, even facet density is intentional: the silhouette is authored by the
       continuous anisotropic field above, not by dozens of hand-pushed rings. */
    // R2591: reuse one scratch triangle for the synchronous body emitter.
    // Reset all slots because triangle() may reverse its winding in place.
    const bodyTriangleSlots=[null,null,null];
    function emitBodyTriangle(a,b,c,facet){
      bodyTriangleSlots[0]=a;bodyTriangleSlots[1]=b;bodyTriangleSlots[2]=c;
      triangle(bodyTriangleSlots,facet);
    }
    // R2515: reuse immutable analytical vertices across adjacent cells.
    // Keep distinct seam endpoints (0 and longitudeSegments) and the original
    // triangle order, UVs, winding and normals. Only two latitude rows live.
    const buildRow=lat=>Array.from({length:longitudeSegments+1},(_,lon)=>vertex(lat,lon));
    let upper=buildRow(0);
    for(let lat=0;lat<latitudeSegments;lat+=1){
      const lower=buildRow(lat+1);
      for(let lon=0;lon<longitudeSegments;lon+=1){
        const a=upper[lon];
        const b=upper[lon+1];
        const c=lower[lon];
        const d=lower[lon+1];
        const facet=.12+.28*random(lon+lat*17,lat*31+lon);
        if(lat>0)emitBodyTriangle(a,b,c,facet);
        if(lat<latitudeSegments-1)emitBodyTriangle(b,d,c,facet+.004);
        // R2531: a dense latitude row is not an indivisible work unit.
        // Yield only after a complete cell; retain the exact triangle order.
        if((lon&31)===31&&lon+1<longitudeSegments)yield;
      }
      upper=lower;
      yield;
    }

    /* R1982 — real microfibril geometry.
       These are not a 2D overlay: each strand is a hair-thin tapered triangle
       rooted in the analytical mineral surface and emitted inside the existing
       single WebGL draw. The count is capability-aware so the 60 Hz governor
       keeps priority while desktop close-ups gain physically sharp silhouette
       fibers. */
    const microFiberCount=software?0:(mobile?(constrainedMobile?44:78):(constrained?136:286));
    for(let index=0;index<microFiberCount;index+=1){
      const lat=1.65+random(index*19+7,index*31+11)*(latitudeSegments-3.3);
      const lon=random(index*43+17,index*13+29)*longitudeSegments;
      const base=vertex(lat,lon);
      const normal=normalize(base.crystalNormal||base.crystal);
      const guide=Math.abs(normal[1])>.88?[1,0,0]:[0,1,0];
      const tangent=normalize(cross(normal,guide));
      const bitangent=normalize(cross(normal,tangent));
      const strandLength=(mobile?.015:.021)+(mobile?.020:.034)*random(index*47+3,index*59+5);
      const halfWidth=(mobile?.00135:.00100)+(mobile?.00070:.00082)*random(index*61+9,index*67+15);
      const curlT=(random(index*71+2,index*73+4)-.5)*(mobile?.007:.012);
      const curlB=(random(index*79+6,index*83+8)-.5)*(mobile?.006:.010);
      const root=[
        base.crystal[0]+normal[0]*.0025,
        base.crystal[1]+normal[1]*.0025,
        base.crystal[2]+normal[2]*.0025
      ];
      const left=[
        root[0]-tangent[0]*halfWidth,
        root[1]-tangent[1]*halfWidth,
        root[2]-tangent[2]*halfWidth
      ];
      const right=[
        root[0]+tangent[0]*halfWidth,
        root[1]+tangent[1]*halfWidth,
        root[2]+tangent[2]*halfWidth
      ];
      const tip=[
        root[0]+normal[0]*strandLength+tangent[0]*curlT+bitangent[0]*curlB,
        root[1]+normal[1]*strandLength+tangent[1]*curlT+bitangent[1]*curlB,
        root[2]+normal[2]*strandLength+tangent[2]*curlT+bitangent[2]*curlB
      ];
      const makeFiberVertex=(position,uv)=>{
        const dir=normalize(position);
        return{
          sphere:[dir[0]*.91,dir[1]*.91,dir[2]*.91],
          crystal:position,
          sphereNormal:dir,
          crystalNormal:normal,
          uv
        };
      };
      triangle([
        makeFiberVertex(left,[0,0]),
        makeFiberVertex(right,[1,0]),
        makeFiberVertex(tip,[.5,1])
      ],1.72+.20*random(index*89+1,index*97+3));
      if((index&15)===15)yield;
    }

    /* The reference's cable/tentacle silhouette is still one native R326 draw.
       Each appendage is appended to the same buffers and collapses back into the
       sphere endpoint during morph, so no duplicate canvas/core is introduced. */
    function tendrilPath(index, t) {
      const lane=(index-(tendrilCount-1)*.5)/Math.max(1,tendrilCount-1);
      const rootX=-.56+.040*Math.sin(index*1.71);
      const rootY=.12+lane*.54+.035*Math.cos(index*1.13);
      const rootZ=.04+.10*Math.sin(index*.91);
      const sweep=.52+.34*(.5+.5*Math.sin(index*1.37));
      const wave=Math.sin(t*Math.PI*1.55+index*.83)*(.025+.095*t)
        +Math.sin(t*Math.PI*.72+index*.47)*.028*t;
      const rise=Math.sin(t*Math.PI*.92+index*.73)*(.035+.10*t);
      return [
        rootX-(.30+sweep)*t-.18*t*t,
        rootY+rise+lane*.12*t+wave*.34,
        rootZ+.10*Math.sin(t*Math.PI+index*.61)+wave
      ];
    }

    function tendrilRing(index, segment) {
      const t = segment / tendrilSegments;
      const p = tendrilPath(index, t);
      const before = tendrilPath(index, Math.max(0, t - .015));
      const after = tendrilPath(index, Math.min(1, t + .015));
      const tangent = normalize(subtract(after, before));
      const guide = Math.abs(tangent[1]) > .86 ? [1, 0, 0] : [0, 1, 0];
      const sideA = normalize(cross(tangent, guide));
      const sideB = normalize(cross(tangent, sideA));
      const tubeRadius = (.024 * (1 - t * .84) + .0042) * (mobile ? .96 : 1);
      const rootDirection = normalize([p[0]-.08, p[1], p[2]*.72+.02]);
      return Array.from({ length: tendrilSides }, (_, sideIndex) => {
        const a = sideIndex / tendrilSides * Math.PI * 2;
        const offset = [
          sideA[0] * Math.cos(a) * tubeRadius + sideB[0] * Math.sin(a) * tubeRadius,
          sideA[1] * Math.cos(a) * tubeRadius + sideB[1] * Math.sin(a) * tubeRadius,
          sideA[2] * Math.cos(a) * tubeRadius + sideB[2] * Math.sin(a) * tubeRadius
        ];
        const collapsed = [
          rootDirection[0] * .86 + offset[0] * .30 * (1 - t),
          rootDirection[1] * .86 + offset[1] * .30 * (1 - t),
          rootDirection[2] * .86 + offset[2] * .30 * (1 - t)
        ];
        return {
          sphere: collapsed,
          crystal: [p[0] + offset[0], p[1] + offset[1], p[2] + offset[2]],
          sphereNormal: normalize(collapsed),
          uv: [(index + sideIndex / tendrilSides) / tendrilCount, t]
        };
      });
    }

    for (let index = 0; index < tendrilCount; index += 1) {
      let previous = tendrilRing(index, 0);
      for (let segment = 1; segment <= tendrilSegments; segment += 1) {
        const current = tendrilRing(index, segment);
        for (let side = 0; side < tendrilSides; side += 1) {
          const next = (side + 1) % tendrilSides;
          const facet = 3.20 + .78 * random(index * 17 + segment, side * 31 + index);
          triangle([previous[side], previous[next], current[side]], facet);
          triangle([previous[next], current[next], current[side]], facet);
        }
        previous = current;
      }
    }

    /* R1598 — permanent hero simplification. The organism is one sculpted
       black-glass mineral with a physical optical dome and thin glass tendrils.
       Flat/wing surfaces are deliberately absent because they read as CGI horns
       rather than the photographic liquid-glass appendages in the reference. */
    function surfaceVertex(position, normal=null, uv=[.5,.5], sphereRadius=.91) {
      const dir=normalize(position);
      const item={
        sphere:[dir[0]*sphereRadius,dir[1]*sphereRadius,dir[2]*sphereRadius],
        crystal:position,
        sphereNormal:dir,
        uv
      };
      if(normal)item.crystalNormal=normalize(normal);
      return item;
    }
    // R2578: neighbouring triangles share immutable metal positions.
    // Keep distinct per-corner UVs and the original double normalization.
    // Weak keys do not retain completed sections or optical ring stations.
    const armorVertexCache=new WeakMap();
    // R2664: private descriptors, used only by synchronous triangle emission.
    const makeArmorCorner=()=>({sphere:null,crystal:null,sphereNormal:null,crystalNormal:null,uv:null});
    const armorCornerA=makeArmorCorner(),armorCornerB=makeArmorCorner(),armorCornerC=makeArmorCorner();
    function armorVertex(position, uv=[.5,.5]) {
      let shared=armorVertexCache.get(position);
      if(!shared){
        const normal=normalize([position[0]*1.14,position[1]*1.14,1.40]);
        shared=surfaceVertex(position,normal,uv,.91);
        armorVertexCache.set(position,shared);
      }
      // Noncanonical UV arrays (including the frozen R2660 baseline) retain
      // independent descriptors, even when the previous emitter is restored.
      const item=typeof armorUvA==='undefined'?makeArmorCorner():
        uv===armorUvA?armorCornerA:uv===armorUvB?armorCornerB:uv===armorUvC?armorCornerC:makeArmorCorner();
      item.sphere=shared.sphere;item.crystal=shared.crystal;
      item.sphereNormal=shared.sphereNormal;item.crystalNormal=shared.crystalNormal;item.uv=uv;
      return item;
    }
    function armorTri(a,b,c,facet=2.40) {
      armorTriangleSlots[0]=armorVertex(a,armorUvA);
      armorTriangleSlots[1]=armorVertex(b,armorUvB);
      armorTriangleSlots[2]=armorVertex(c,armorUvC);
      triangle(armorTriangleSlots,facet);
    }
    // R2660: triangle emission is synchronous and may reverse slot order.
    // Refill every slot; UV values are read-only and never escape the build.
    const armorTriangleSlots=[null,null,null],armorUvA=[0,0],armorUvB=[1,0],armorUvC=[.5,1];
    function armorQuad(a,b,c,d,facet=2.40) {
      armorTri(a,b,c,facet);
      armorTri(a,c,d,facet);
    }

    /* R1724 — additional living anatomy is appended to the same attribute
       buffers. No second canvas, model loader or image asset is introduced. */
    /* R2178: the four R2153 continuous arm hulls use this shared precise
       source-surface offset, preserving metal relief above the crystal body.
       The older overlapping R2141 eight-winglet geometry is retired. now sit safely
       above the real crystal surface. 12 longitudinal steps avoid the curved
       shell cutting through five-segment metal chords, the source of dark
       pepper-speckle/z-fighting on the R2140 visual proof. All armour still
       shares the original R326 draw call. */
    const magSkinZ=(x,y)=>{
      const exponent=shapeExponent;
      const axisX=mobile?(x>=0?.88:.86):(x>=0?1.02:.98);
      const axisY=mobile?(y>=0?1.09:.97):(y>=0?1.18:1.06);
      const axisZ=mobile?.64:.49;
      const remaining=Math.max(0,1-
        Math.pow(Math.abs(x)/axisX,exponent)-
        Math.pow(Math.abs(y)/axisY,exponent));
      return axisZ*Math.pow(remaining,radialExponent);
    };
    // R2178: the retired eight raised titanium winglets are deliberately
    // NOT built. They overlapped the R2153 four continuous arm hulls in 3D,
    // producing depth fighting and pepper-black facets on Android/desktop.
    // Keep a single four-arm chassis sharing this one native WebGL draw.
    /* R2153 — continuous 3D titanium arms replace the eight detached
       horn-like R2151 winglets. All four arms retain one shared permanent
       R326 WebGL geometry and draw call, including the optical socket. */
    for(let axis=0;axis<4;axis++){
      const angle=axis*Math.PI*.5;
      const dx=Math.cos(angle),dy=Math.sin(angle);
      const sx=-dy,sy=dx;
      const tipRadius=axis===1?1.096:axis===3?1.045:1.075;
      const sections=[];
      const steps=14;
      for(let j=0;j<=steps;j++){
        const t=j/steps;
        // R2178: after retiring the overlapping R2141 winglets, the ONE
        // connected metal hull must now reach the central titanium socket.
        // Radius .255 seats just beyond the .203 optical bezel; otherwise
        // the previous .545 start left four metal tips detached in midair.
        const rootRadius=.255;
        const radius=rootRadius+(tipRadius-rootRadius)*t;
        // One continuous tapered pair of bevel slopes, no intersecting
        // duplicate blades, and no unpainted gap near the optic housing.
        const eased=t*t*(3-2*t);
        // R2577: identical lateral stations share their exact skin height.
        const wave=Math.sin(Math.PI*t);
        const halfWidth=(.110*(1-eased)+.006)*(1+.045*wave);
        const coreZ=magSkinZ(dx*radius,dy*radius);
        const pt=side=>{
          const x=dx*radius+sx*side,y=dy*radius+sy*side;
          return [x,y,Math.max(coreZ,magSkinZ(x,y))];
        };
        const left=pt(-halfWidth),crown=pt(0),right=pt(halfWidth);
        const elevated=(p,h)=>[p[0],p[1],p[2]+h];
        const shoulder=.065+.032*wave;
        sections.push({
          left:elevated(left,shoulder),
          crown:elevated(crown,.153+.057*wave),
          right:elevated(right,shoulder),
          underLeft:elevated(left,.019),
          underRight:elevated(right,.019)
        });
      }
      for(let j=0;j<steps;j++){
        const a=sections[j],b=sections[j+1];
        armorQuad(a.left,a.crown,b.crown,b.left,5.20+axis*.008);
        armorQuad(a.crown,a.right,b.right,b.crown,5.24+axis*.008);
        armorQuad(a.left,b.left,b.underLeft,a.underLeft,5.72);
        armorQuad(a.right,a.underRight,b.underRight,b.right,5.72);
        armorQuad(a.underLeft,b.underLeft,b.underRight,a.underRight,5.82);
      }
      const first=sections[0],last=sections[steps];
      armorTri(first.left,first.right,first.crown,5.31);
      armorQuad(first.left,first.underLeft,first.underRight,first.right,5.72);
      armorTri(last.left,last.crown,last.right,5.31);
      armorQuad(last.left,last.right,last.underRight,last.underLeft,5.72);
      yield;
    }
    /* R2194 — continuous polished titanium vein inlays. Two tapered
       optically raised strips are machined into EACH of the four actual
       arm hulls. Their depth is derived from the SAME R2153 mathematical
       shell, so no disconnected wings, no z-fighting and no new draw pass. */
    for(let axis=0;axis<4;axis++){
      const angle=axis*Math.PI*.5;
      const dx=Math.cos(angle),dy=Math.sin(angle);
      const sx=-dy,sy=dx;
      const tipRadius=axis===1?1.096:axis===3?1.045:1.075;
      // R2619: both polished inlays use the same axial stations. Reuse
      // exact radii, widths and centre-skin heights; retain side-specific
      // edge heights and original triangle order, including signed zero.
      const inlayStations=Array.from({length:21},(_,j)=>{
        const u=j/20;
        const r=.275+(tipRadius-.31)*u;
        const ease=u*u*(3-2*u);
        const wave=Math.sin(Math.PI*u);
        const half=(.110*(1-ease)+.006)*(1+.045*wave);
        const ribbonWidth=.008*(1-.50*u);
        const top=magSkinZ(dx*r,dy*r)+.153+.057*wave;
        return {r,wave,half,ribbonWidth,top};
      });
      for(const side of [-1,1]){
        let previous=null;
        for(let j=0;j<=20;j++){
          const {r,wave,half,ribbonWidth,top}=inlayStations[j];
          const lateral=side*half*.53;
          const edge=magSkinZ(dx*r+sx*lateral,dy*r+sy*lateral)+.065+.032*wave;
          const z=top*.44+edge*.56+.034;
          const pt=(w)=>[dx*r+sx*(lateral+w),dy*r+sy*(lateral+w),z];
          const next=[pt(-ribbonWidth),pt(ribbonWidth)];
          if(previous){
            // Thin polished inlay relief, physically above the matte hull.
            armorQuad(previous[0],previous[1],next[1],next[0],5.46+axis*.003);
          }
          previous=next;
        }
      }
      yield;
    }
    /* The centre is not a painted circle. A shallow, machined 48-facet
       silver bezel and eight optical iris vanes occupy the same WebGL mesh. */
    const opticPoint=(radius,angle,depth)=>{
      const x=radius*Math.cos(angle),y=radius*Math.sin(angle);
      return [x,y,magSkinZ(x,y)+depth];
    };
    // R2573: each bezel station owns its four exact surface points.
    // Neighbouring wedges share the station, but not the seam at 2*PI.
    // R2144: raised 48-piece optical bezel now has a true sloped crown and
    // inner/outer machined side walls, not just a flat painted ring.
    // R2580: one angular basis and two skin evaluations per station.
    // Upper and lower rims differ only in their original depth offsets.
    const bezelStation=angle=>{
      const c=Math.cos(angle),s=Math.sin(angle);
      const ix=.143*c,iy=.143*s,ox=.203*c,oy=.203*s;
      const iz=magSkinZ(ix,iy),oz=magSkinZ(ox,oy);
      return [[ix,iy,iz+.118],[ox,oy,oz+.134],
              [ox,oy,oz+.035],[ix,iy,iz+.035]];
    };
    let bezelPrevious=bezelStation(0);
    for(let j=0;j<48;j++){
      const b=(j+1)*Math.PI/24;
      const bezelNext=bezelStation(b);
      const [innerA,outerA,outerBaseA,innerBaseA]=bezelPrevious;
      const [innerB,outerB,outerBaseB,innerBaseB]=bezelNext;
      armorQuad(innerA,outerA,outerB,innerB,5.22);
      armorQuad(outerA,outerBaseA,outerBaseB,outerB,5.72);
      armorQuad(innerBaseA,innerA,innerB,innerBaseB,5.72);
      bezelPrevious=bezelNext;
      if((j&7)===7)yield;
    }
    for(let j=0;j<8;j++){
      const angle=j*Math.PI/4+.10;
      // R2179: the vanes are now seated BELOW the continuous glass lens.
      armorQuad(
        opticPoint(.084,angle,.036),opticPoint(.123,angle+.06,.036),
        opticPoint(.125,angle+.42,.036),opticPoint(.084,angle+.32,.036),
        5.35
      );
    }
    // R2179: true curved optical glass, modeled in the SAME geometry buffer,
    // rather than a glossy 2D shader disc with exposed polygonal shutters.
    // The .203 titanium bezel remains the physical lens housing.
    // Mobile and desktop use the same recessed optical depth proportion.
    const opticalCentreZ=magSkinZ(0,0)-.073;
    yield* appendEllipsoid([0,0,opticalCentreZ],[.135,.135,.055],
      6.43,12,32);
    yield;

    function guardianTriangle(vertices,facet,origin=[0,0,0]){
      // R2532: scalar optical surface emission. Preserve the previous
      // outward-facing winding and exact normalization arithmetic.
      const a=vertices[0].crystal,b=vertices[1].crystal,c=vertices[2].crystal;
      const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2];
      const vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
      let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
      const length=Math.hypot(nx,ny,nz)||1;
      nx/=length;ny/=length;nz/=length;
      const cx=(a[0]+b[0]+c[0])/3-origin[0];
      const cy=(a[1]+b[1]+c[1])/3-origin[1];
      const cz=(a[2]+b[2]+c[2])/3-origin[2];
      if(nx*cx+ny*cy+nz*cz<0){
        [vertices[1],vertices[2]]=[vertices[2],vertices[1]];
        nx=-nx;ny=-ny;nz=-nz;
      }
      const faceX=nx*.22,faceY=ny*.22,faceZ=nz*.22;
      for(let index=0;index<3;index++){
        const item=vertices[index],smooth=item.crystalNormal;
        sphere.push(item.sphere[0],item.sphere[1],item.sphere[2]);
        crystal.push(item.crystal[0],item.crystal[1],item.crystal[2]);
        sphereNormals.push(item.sphereNormal[0],item.sphereNormal[1],item.sphereNormal[2]);
        const hx=(smooth?smooth[0]:nx)*.78+faceX;
        const hy=(smooth?smooth[1]:ny)*.78+faceY;
        const hz=(smooth?smooth[2]:nz)*.78+faceZ;
        const hLength=Math.hypot(hx,hy,hz)||1;
        crystalNormals.push(hx/hLength,hy/hLength,hz/hLength);
        uvs.push(item.uv[0],item.uv[1]);
        barycentrics.push(index===0?1:0,index===1?1:0,index===2?1:0);
        facets.push(facet);
      }
    }
    function* appendEllipsoid(center,radii,facetBase=.72,latSteps=8,lonSteps=14,rotZ=0){
      const [cx,cy,cz]=center,[rx0,ry0,rz0]=radii;
      const czr=Math.cos(rotZ),szr=Math.sin(rotZ);
      // R2540: cache exact longitude trig and radii divisors once.
      const longitude=Array.from({length:lonSteps},(_,ix)=>{
        const u=ix/lonSteps,th=u*Math.PI*2;
        return [u,Math.cos(th),Math.sin(th)];
      });
      const dx=Math.max(.001,rx0),dy=Math.max(.001,ry0),dz=Math.max(.001,rz0);
      // R2579: stream two optical latitude rows, not a retained full grid.
      const buildOpticalRow=iy=>{
        const v=iy/latSteps;
        const phi=v*Math.PI;
        const sp=Math.sin(phi),cp=Math.cos(phi);
        const ly=cp*ry0,normalY=cp/dy;
        const row=[];
        for(let ix=0;ix<lonSteps;ix++){
          const [u,cosTh,sinTh]=longitude[ix];
          const radialX=cosTh*sp,radialZ=sinTh*sp;
          const lx=radialX*rx0,lz=radialZ*rz0;
          const x=cx+lx*czr-ly*szr;
          const y=cy+lx*szr+ly*czr;
          const z=cz+lz;
          const nLocal=normalize([
            radialX/dx,
            normalY,
            radialZ/dz
          ]);
          const nx=nLocal[0]*czr-nLocal[1]*szr;
          const ny=nLocal[0]*szr+nLocal[1]*czr;
          const normal=normalize([nx,ny,nLocal[2]]);
          const dir=normalize([x,y,z]);
          row.push({
            sphere:[dir[0]*.88,dir[1]*.88,dir[2]*.88],
            crystal:[x,y,z],
            sphereNormal:dir,
            crystalNormal:normal,
            uv:[u,v]
          });
        }
        return row;
      };
      // R2592: one optical triangle scratch array, reset after possible winding reversal.
      const opticalSlots=[null,null,null];
      function emitOptical(a,b,c,facet){
        opticalSlots[0]=a;opticalSlots[1]=b;opticalSlots[2]=c;
        guardianTriangle(opticalSlots,facet,center);
      }
      let upper=buildOpticalRow(0);
      yield;
      for(let iy=0;iy<latSteps;iy++){
        const lower=buildOpticalRow(iy+1);
        yield;
        for(let ix=0;ix<lonSteps;ix++){
          const nx=(ix+1)%lonSteps;
          const facet=facetBase+.18*random(ix+iy*13,iy*29+ix);
          emitOptical(upper[ix],upper[nx],lower[ix],facet);
          emitOptical(upper[nx],lower[nx],lower[ix],facet+.007);
        }
        upper=lower;
        // Keep every triangle in its original order, but make each optical
        // ring independently schedulable by the existing 8ms CPU governor.
        yield;
      }
    }
    function appendLimb(start,end,r0,r1,facetBase=.86,segments=7,sides=8){
      const a=start,b=end;
      const tangent=normalize(subtract(b,a));
      const guide=Math.abs(tangent[1])>.86?[1,0,0]:[0,1,0];
      const sideA=normalize(cross(tangent,guide));
      const sideB=normalize(cross(tangent,sideA));
      const rings=[];
      for(let segment=0;segment<=segments;segment++){
        const t=segment/segments;
        const eased=t*t*(3-2*t);
        const p=[
          a[0]+(b[0]-a[0])*t,
          a[1]+(b[1]-a[1])*t,
          a[2]+(b[2]-a[2])*t
        ];
        const radius=r0+(r1-r0)*eased;
        rings.push(Array.from({length:sides},(_,side)=>{
          const angle=side/sides*Math.PI*2;
          const offset=[
            sideA[0]*Math.cos(angle)*radius+sideB[0]*Math.sin(angle)*radius,
            sideA[1]*Math.cos(angle)*radius+sideB[1]*Math.sin(angle)*radius,
            sideA[2]*Math.cos(angle)*radius+sideB[2]*Math.sin(angle)*radius
          ];
          const pos=[p[0]+offset[0],p[1]+offset[1],p[2]+offset[2]];
          const dir=normalize(pos);
          return {
            sphere:dir.map(value=>value*.86),
            crystal:pos,
            sphereNormal:dir,
            crystalNormal:normalize(offset),
            uv:[side/sides,t]
          };
        }));
      }
      for(let segment=0;segment<segments;segment++){
        for(let side=0;side<sides;side++){
          const next=(side+1)%sides;
          const facet=facetBase+.12*random(segment*17+side,side*31+segment);
          const centre=[(a[0]+b[0])*.5,(a[1]+b[1])*.5,(a[2]+b[2])*.5];
          guardianTriangle([rings[segment][side],rings[segment][next],rings[segment+1][side]],facet,centre);
          guardianTriangle([rings[segment][next],rings[segment+1][next],rings[segment+1][side]],facet+.006,centre);
        }
      }
    }
    function appendMembraneTri(a,b,c,facet=4.42){
      let vertices=[
        surfaceVertex(a,null,[0,0],.86),
        surfaceVertex(b,null,[1,0],.86),
        surfaceVertex(c,null,[.5,1],.86)
      ];
      const face=normalize(cross(subtract(vertices[1].crystal,vertices[0].crystal),subtract(vertices[2].crystal,vertices[0].crystal)));
      if(face[2]<0)[vertices[1],vertices[2]]=[vertices[2],vertices[1]];
      guardianTriangle(vertices,facet,[.62,.90,-.24]);
    }

    /* R1724 — unique FormatX crystal creature anatomy.
       Living cortical lobes and membranes replace animal limbs and robotic armour. */
    /* R1778 — mobile hero is one readable mineral organism, not a flower.
       Auxiliary lobes/fins are desktop-only; on phones the single hand-cut body
       owns the silhouette and saves geometry/overdraw at the same time. */
    if(false&&!mobile&&!software){
      yield* appendEllipsoid([-.28,.30,.060],[.17,.26,.15],.74,8,14,.34);
      yield* appendEllipsoid([ .31,.22,.070],[.18,.24,.16],.70,8,14,-.28);
      yield* appendEllipsoid([-.25,-.27,.030],[.16,.22,.14],.78,8,14,-.22);
      yield* appendEllipsoid([ .27,-.31,.040],[.16,.21,.14],.76,8,14,.26);

      appendMembraneTri([-.18,.66,-.04],[-.34,.94,-.08],[-.02,.80,.05],4.34);
      appendMembraneTri([ .14,.69,.02],[ .31,.92,-.04],[ .04,.82,.07],4.38);
      appendMembraneTri([-.42,.18,-.08],[-.68,.32,-.12],[-.50,-.01,.01],4.46);
      appendMembraneTri([ .46,.13,-.07],[ .70,.25,-.11],[ .51,-.06,.03],4.48);
    }

    if(false){
      const centreX=.105,centreY=.025;
      const bezelSteps=auditMode?96:(software?112:mobile?144:160),bezelTubeSteps=auditMode?10:(software?10:mobile?14:16),bezelZ=.602;
      const bezelMajorX=.168,bezelMajorY=.052,bezelTube=.0022;
      const bezelVertex=(angle,tubeAngle)=>{
        const ca=Math.cos(angle),sa=Math.sin(angle),ct=Math.cos(tubeAngle),st=Math.sin(tubeAngle);
        const radial=[ca,sa,0];
        const position=[
          centreX+ca*bezelMajorX+radial[0]*bezelTube*ct,
          centreY+sa*bezelMajorY+radial[1]*bezelTube*ct,
          bezelZ+bezelTube*.72*st
        ];
        const normal=normalize([ca*ct,sa*ct,st*1.38]);
        return surfaceVertex(position,normal,[.5+.5*ca,.5+.5*sa],.90);
      };
      for(let side=0;side<bezelSteps;side+=1){
        const a=side/bezelSteps*Math.PI*2;
        const b=(side+1)/bezelSteps*Math.PI*2;
        for(let tube=0;tube<bezelTubeSteps;tube+=1){
          const ta=tube/bezelTubeSteps*Math.PI*2;
          const tb=(tube+1)/bezelTubeSteps*Math.PI*2;
          const p0=bezelVertex(a,ta),p1=bezelVertex(b,ta),p2=bezelVertex(b,tb),p3=bezelVertex(a,tb);
          triangle([p0,p1,p2],5.74);
          triangle([p0,p2,p3],5.74);
        }
      }

      const lensCenter=[centreX,centreY,.609];
      const lensRadiusX=.153;
      const lensRadiusY=.041;
      const lensDepth=.020;
      const radialSteps=auditMode?14:(software?16:mobile?20:22);
      const angularSteps=auditMode?96:(software?112:mobile?128:144);
      function lensVertex(radial,angle){
        const edgeWarp=1+.018*Math.sin(angle*3.0+.42)+.010*Math.cos(angle*5.0-.31);
        const nx=radial*Math.cos(angle);
        const ny=radial*Math.sin(angle);
        const nz=Math.sqrt(Math.max(0,1-radial*radial));
        const crystalPosition=[
          lensCenter[0]+lensRadiusX*radial*Math.cos(angle)*edgeWarp,
          lensCenter[1]+lensRadiusY*radial*Math.sin(angle)*(1+.010*Math.sin(angle*4.0)),
          lensCenter[2]+lensDepth*nz
        ];
        const normal=normalize([nx,ny,nz*1.86]);
        const dir=normalize(crystalPosition);
        return {
          sphere:dir.map(value=>value*.88),
          crystal:crystalPosition,
          sphereNormal:dir,
          crystalNormal:normal,
          uv:[.5+.5*nx,.5+.5*ny]
        };
      }
      const lensCentre=lensVertex(0,0);
      let previous=null;
      for(let ring=1;ring<=radialSteps;ring+=1){
        const radial=ring/radialSteps;
        const current=Array.from({length:angularSteps},(_,index)=>lensVertex(radial,index/angularSteps*Math.PI*2));
        if(ring===1){
          for(let side=0;side<angularSteps;side+=1){
            const next=(side+1)%angularSteps;
            triangle([lensCentre,current[next],current[side]],6.42);
          }
        }else{
          for(let side=0;side<angularSteps;side+=1){
            const next=(side+1)%angularSteps;
            triangle([previous[side],previous[next],current[side]],6.42);
            triangle([previous[next],current[next],current[side]],6.42);
          }
        }
        previous=current;
      }
    }

    // Private independent native closed crystal. Preserve the original mesh as the fallback.
    const referenceVertexStart=facets.length;
    if(sculptedTrial){
      const tau=Math.PI*2, N=software?72:120, R=software?14:22;
      // Sample the fine ridges more densely near the tips. The two shells
      // meet at the exact same perimeter, including on the software tier.
      function skin(angle,u,side){
        // Polar sections measured from the central optic. Grow two curled
        // fins per quadrant and fine ribs along each long, tapered vane.
        const a=angle-.105*Math.sin(4*angle);
        const channel=Math.abs(Math.sin(2*a));
        // Rounded lobes with scalloped shoulders on the same closed surface.
        const ridge=Math.sqrt(channel*channel+.0036)-.06;
        const tip=Math.exp(-2.65*ridge-.82*channel*channel);
        const flutes=Math.cos(12*a+.18*Math.sin(5*a));
        const shoulder=Math.pow(.5-.5*flutes,3);
        const saddle=.083*shoulder+.021*Math.sin(20*a+.35)+.029*Math.cos(9*a+.4);
        const fringe=Math.sin(14*a+1.8*Math.sin(4*a));
        const radial=.268+.763*tip+channel*(.087+saddle+.038*fringe)+.036*Math.cos(a)-.021*Math.sin(3*a);
        const fold=Math.sin(12*a+5*u+.8*Math.sin(4*a-3*u));
        const r=radial*u*(1+.052*fold*Math.sin(Math.PI*u));
        const bend=u*(-.034*Math.sin(a)+.033*Math.sin(3*a+6*u)+.029*fold+.084*channel*fringe);
        const thickness=(.292-.101*u+.033*fold+.017*Math.cos(12*a-7*u))*Math.sqrt(Math.max(0,1-u*u));
        const z=side*thickness+.057*u*Math.sin(3*a+u);
        return [r*Math.cos(a+bend),1.02*r*Math.sin(a+bend),z];
      }
      function sample(a,u,side){
        const p=skin(a,u,side),da=subtract(skin(a+.003,u,side),p),dr=subtract(skin(a,Math.max(0,Math.min(.99999,u+.001)),side),p);
        const n=cross(dr,da);
        const normal=Math.hypot(...n)>1e-10?normalize(n).map(x=>x*side*(u===1?-1:1)):[0,0,side];
        return surfaceVertex(p,normal,[a/tau,u],.91);
      }
      for(const side of [-1,1]){
        let upper=Array.from({length:N+1},(_,j)=>sample(j*tau/N,0,side));
        for(let i=0;i<R;i++){
          const lower=Array.from({length:N+1},(_,j)=>sample(j*tau/N,(i+1)/R,side));
          for(let j=0;j<N;j++){
            if(i)triangle([upper[j],lower[j],upper[j+1]],10.10);
            triangle([upper[j+1],lower[j],lower[j+1]],10.10);
          }upper=lower;yield;
        }
      }
      for(let i=0;i<4;i++){
        const a=i*tau/4, u=.36+.021*Math.sin(i*2.7), p=skin(a,u,1);
        yield* appendEllipsoid([p[0],p[1],p[2]+.028],[.072,.043,.047],10.62,8,18,a);
      }
      // R2806 visual experiment: the user's reference has short open energy
      // filaments and looping glass strands, not eight uniform circular arcs.
      // Similar vertex budget on desktop only; retain older geometry.
      const strandCount=unifiedGeometry?16:8;
      for(let k=0;k<strandCount;k++){
        const a=(k+.5)*tau/strandCount+(unifiedGeometry?.12*Math.sin(k*2.35):0),sp=k%2?1:-1;
        const steps=software?29:38,sides=software?4:6;
        // One closed, tilted glass ellipse passes in front of and behind
        // the optic. Its two halves share their positions at the junctions.
        const orbit=k<2, ray=k-2;
        const sector=unifiedGeometry?[.43,.7,1.05,1.93,2.23,2.65,2.91,3.5,3.98,4.26,5.14,5.42,5.74,6.02]:[.65,1.07,2.31,4.08,5.27,5.86];
        function path(u){
          if(orbit){
            const t=(k+u)*Math.PI,x=.679*Math.cos(t),y=.168*Math.sin(t);
            return [.871*x-.491*y,.491*x+.871*y,.182-.24*Math.sin(t)];
          }
          const angle=sector[ray]+sp*(.068*Math.sin(7*u+k)+.02*Math.sin(13*u+k))*u;
          const r=.212+(.432+.226*(.5+.5*Math.cos(k*2.21)))*u;
          return [r*Math.cos(angle),r*Math.sin(angle),.265-.16*u+.072*Math.sin(6*u+k*.79)];
        }
        function ring(i){
          const u=i/steps,P=path(u),T=normalize(subtract(path(Math.min(1,u+.001)),path(Math.max(0,u-.001))));
          const A=normalize(cross(T,[0,0,1])),B=normalize(cross(T,A));
          const bulb=Math.exp(-Math.pow((u-.895)/.065,2));
          const w=orbit?.0065+.002*Math.sin(2*Math.PI*u):
            (.0039+.016*bulb+.012*(1-u)**4)*(1-.90*u**21);
          return Array.from({length:sides},(_,j)=>{
            const alpha=j*tau/sides,normal=A.map((x,l)=>x*Math.cos(alpha)+B[l]*Math.sin(alpha));
            return surfaceVertex(P.map((x,l)=>x+w*normal[l]),normal,[j/sides,u],.91);
          });
        }
        let previous=ring(0);
        for(let i=1;i<=steps;i++){
          const current=ring(i);
          for(let j=0;j<sides;j++){
            const x=(j+1)%sides;
            triangle([previous[j],current[j],previous[x]],orbit?10.25:10.35);triangle([previous[x],current[j],current[x]],orbit?10.25:10.35);
          }previous=current;
        }yield;
      }

      const scatter=(x,y)=>surfaceVertex([x,y,-.36],[0,0,1],[x,y],.91);
      const rimPoint=a=>scatter(1.52*Math.cos(a),1.52*Math.sin(a));
      const center=scatter(0,0);
      for(let k=0;k<32;k++)triangle([center,rimPoint(k*tau/32),rimPoint((k+1)*tau/32)],10.85);
      // A single real emission mesh, projected from the existing 3D optic.
      // The soft fan is evaluated in the original fragment shader, not DOM lines.
      const ray=(u,v)=>surfaceVertex([u+.01,v+.01,.01],[0,0,1],[u,v],.91);
      for(let i=0;i<20;i++){
        const u=i/20,v=(i+1)/20;
        for(let j=0;j<4;j++){
          const a=j/4,b=(j+1)/4;
          triangle([ray(u,a),ray(v,a),ray(v,b)],11.6);
          triangle([ray(u,a),ray(v,b),ray(u,b)],11.6);
        }
      }
    }
    // R11: actual shared native wave geometry, two radial folds around the real optic.
    if(sculptedTrial){
      const ray=(u,v)=>surfaceVertex([u+.01,v+.01,.01],[0,0,1],[u,v],.91);
      for(let layer=0;layer<2;layer++)for(let i=0;i<96;i++){
        for(let j=0;j<12;j++){
          const u=i/96,v=(i+1)/96,a=j/12,b=(j+1)/12,k=12.1+layer*.35;
          triangle([ray(u,a),ray(v,a),ray(v,b)],k);triangle([ray(u,a),ray(v,b),ray(u,b)],k);
        }
        // Yield only after a complete radial group: exact emission order,
        // vertices and topology remain unchanged.
        if((i&7)===7)yield;
      }
    }
    if(sculptedTrial){
      const grain=(i,j,cx,cy)=>({sphere:[.01,.01,.01],crystal:[cx,cy,i+.01],sphereNormal:[0,0,1],crystalNormal:[0,0,1],uv:[(j+.5)/48,(i+.5)/8]});
      for(let i=0;i<8;i++){
        for(let j=0;j<48;j++){
          const A=grain(i,j,-1,-1),B=grain(i,j,1,-1),C=grain(i,j,1,1),D=grain(i,j,-1,1);
          triangle([A,B,C],13.1);triangle([A,C,D],13.1);
        }
        yield;
      }
    }
    // Desktop native energy motes: small billboard meshes on the shared WebGL draw,
    // not an image layer or animation clip. Deterministic identity, depth and motion.
    if(sculptedTrial&&unifiedGeometry){
      const mote=(i,cx,cy)=>({sphere:[.01,.01,.01],crystal:[cx,cy,.01],sphereNormal:[0,0,1],crystalNormal:[0,0,1],uv:[(i+.5)/128,((i*37)%128+.5)/128]});
      for(let i=0;i<128;i++){
        const A=mote(i,-1,-1),B=mote(i,1,-1),C=mote(i,1,1),D=mote(i,-1,1);
        triangle([A,B,C],14.1);triangle([A,C,D],14.1);
      }yield;
    }
    // R2525: convert and release each completed CPU stream independently.
    // Yield at stream boundaries; never expose a partially built mesh.
    const count=facets.length,arrays=[];
    for(const values of [sphere, crystal, sphereNormals, crystalNormals, uvs, barycentrics, facets]){
      // R2596: bound each conversion unit without changing float32 rounding.
      const converted=new Float32Array(values.length);
      for(let offset=0;offset<values.length;offset+=16384){
        const end=Math.min(offset+16384,values.length);
        for(let i=offset;i<end;i++)converted[i]=values[i];
        if(end<values.length)yield;
      }
      arrays.push(converted);
      values.length=0;
      yield;
    }
    return {
      arrays,
      sizes: [3, 3, 3, 3, 2, 3, 1],
      count,
      tendrils: tendrilCount,
      recoveredVertices:count-referenceVertexStart,
      microFibers: microFiberCount,
      topology: `${latitudeSegments}x${longitudeSegments}-cortical-organic-core-plus-${tendrilCount}-native-tendrils-r1723`
    };
  }

  try{
    const begin=performance.now(),it=buildOrganismGeometrySteps(software,sculptedTrial,unifiedGeometry);
    let step;do{step=it.next();}while(!step.done);
    const geometry=step.value,cpuMs=performance.now()-begin;
    self.postMessage({geometry,cpuMs},geometry.arrays.map(x=>x.buffer));
  }catch(error){self.postMessage({error:String(error?.message||error)});}
};
