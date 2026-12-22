'use strict';
// Frozen R2514 native geometry reference, extracted verbatim from
// docs/scifi-ui/scripts/formatx-crystal-organism-r326.js at b74c70ab470f4f626bb27fe079d45b6d932dd46f.
module.exports=function(mobile,constrained,constrainedMobile,auditMode,clamp){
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

  /* One closed topology owns both endpoints. r442 uses a lighter phone mesh:
     the silhouette and morph remain fully 3D, but the larger native facets need
     fewer fragment invocations and also avoid the razor-fine edge impression. */
  function buildOrganismGeometry(software=false,sculptedTrial=false) {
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

    function vertex(latitudeIndex, longitudeIndex) {
      const latitude=latitudeIndex/latitudeSegments;
      const longitude=longitudeIndex/longitudeSegments;
      const phi=latitude*Math.PI;
      const theta=longitude*Math.PI*2;
      const sinPhi=Math.sin(phi);
      const direction=[sinPhi*Math.cos(theta),Math.cos(phi),sinPhi*Math.sin(theta)];
      const spherePosition=direction.map(value=>value*.91);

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
      const exponent=mobile?.78:.61;
      const terms=
        Math.pow(Math.abs(direction[0])/axisX,exponent)+
        Math.pow(Math.abs(direction[1])/axisY,exponent)+
        Math.pow(Math.abs(direction[2])/axisZ,exponent);
      const radial=1/Math.pow(Math.max(.0001,terms),1/exponent);
      const poleFade=sinPhi*sinPhi;
      const organic=
        1+
        .020*Math.sin(theta*4+phi*1.7)*poleFade+
        .007*Math.sin(theta*7-phi*3.1)*poleFade;

      const crystalPosition=direction.map(value=>value*radial*organic);

      /* Keep the original crystalline outline, but smooth the studio response.
         This prevents the four quadrants from reading as flat cardboard planes. */
      const crystalNormal=normalize([
        direction[0]/axisX,
        direction[1]/axisY,
        direction[2]/axisZ
      ]);

      return{
        sphere:spherePosition,
        crystal:crystalPosition,
        sphereNormal:direction,
        crystalNormal,
        uv:[longitude,latitude]
      };
    }

    function triangle(vertices, facet) {
      let crystalNormal = normalize(cross(
        subtract(vertices[1].crystal, vertices[0].crystal),
        subtract(vertices[2].crystal, vertices[0].crystal)
      ));
      const centre = [0, 1, 2].map(index => (
        vertices[0].crystal[index] + vertices[1].crystal[index] + vertices[2].crystal[index]
      ) / 3);
      /* R1556 — normal correction alone was not enough: BACK-face culling uses
         vertex winding, not the supplied normal. Reverse inward triangles so the
         closed mineral shell cannot develop the black pin-holes seen in real
         mobile captures. */
      if (dot(crystalNormal, centre) < 0) {
        [vertices[1], vertices[2]] = [vertices[2], vertices[1]];
        crystalNormal = crystalNormal.map(value => -value);
      }
      const barycentric = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
      /* R1941e — two-sided closed shell no longer needs per-triangle expansion.
         Removing overlap also removes software/mobile z-fighting speckles. */
      const bodySeamOverlap=0;
      const sphereCentre=bodySeamOverlap?[0,1,2].map(axis=>
        (vertices[0].sphere[axis]+vertices[1].sphere[axis]+vertices[2].sphere[axis])/3
      ):null;
      vertices.forEach((item, index) => {
        if(bodySeamOverlap){
          const k=1+bodySeamOverlap;
          sphere.push(
            sphereCentre[0]+(item.sphere[0]-sphereCentre[0])*k,
            sphereCentre[1]+(item.sphere[1]-sphereCentre[1])*k,
            sphereCentre[2]+(item.sphere[2]-sphereCentre[2])*k
          );
          crystal.push(
            centre[0]+(item.crystal[0]-centre[0])*k,
            centre[1]+(item.crystal[1]-centre[1])*k,
            centre[2]+(item.crystal[2]-centre[2])*k
          );
        }else{
          sphere.push(...item.sphere);
          crystal.push(...item.crystal);
        }
        sphereNormals.push(...item.sphereNormal);
        const smoothNormal=item.crystalNormal||crystalNormal;
        /* R1941f — the signature body keeps authored sharp silhouette geometry,
           but uses the analytical smooth normal exclusively. Auxiliary geometry
           may still retain a small face-normal contribution. */
        // R2144: the machined raised armour is truly bevelled. A controlled
        // contribution from its 3D face normal reveals the roof planes without
        // the fully flat, per-triangle checkerboarding of earlier builds.
        const metalFacet=facet>=5.0&&facet<6.0;
        // R2177: avoid jagged per-triangle metal shading on the phone.
        const smoothWeight=metalFacet?(facet>=5.65?(mobile?.81:.67):(mobile?.88:.77)):
          (facet<2.0?(mobile?.985:(software?.94:.90)):
          (software?.95:(mobile?.985:(constrained?.972:.978))));
        const faceWeight=1-smoothWeight;
        const hybridNormal=normalize([
          smoothNormal[0]*smoothWeight+crystalNormal[0]*faceWeight,
          smoothNormal[1]*smoothWeight+crystalNormal[1]*faceWeight,
          smoothNormal[2]*smoothWeight+crystalNormal[2]*faceWeight
        ]);
        crystalNormals.push(...hybridNormal);
        uvs.push(...item.uv);
        barycentrics.push(...barycentric[index]);
        facets.push(facet);
      });
    }

    /* R1931 — clean P0-derived body topology.
       Low, even facet density is intentional: the silhouette is authored by the
       continuous anisotropic field above, not by dozens of hand-pushed rings. */
    for(let lat=0;lat<latitudeSegments;lat+=1){
      for(let lon=0;lon<longitudeSegments;lon+=1){
        const a=vertex(lat,lon);
        const b=vertex(lat,lon+1);
        const c=vertex(lat+1,lon);
        const d=vertex(lat+1,lon+1);
        const facet=.12+.28*random(lon+lat*17,lat*31+lon);
        if(lat>0)triangle([a,b,c],facet);
        if(lat<latitudeSegments-1)triangle([b,d,c],facet+.004);
      }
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
          sphere:dir.map(value=>value*.91),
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
        sphere:dir.map(value=>value*sphereRadius),
        crystal:position,
        sphereNormal:dir,
        uv
      };
      if(normal)item.crystalNormal=normalize(normal);
      return item;
    }
    function armorVertex(position, uv=[.5,.5]) {
      // R2142: smooth vertex normals across the machined metal, instead of
      // assigning a new flat triangle normal to every tiny armour facet.
      // This removes the checkerboard highlights seen in actual phone proofs.
      const normal=normalize([position[0]*1.14,position[1]*1.14,1.40]);
      return surfaceVertex(position,normal,uv,.91);
    }
    function armorTri(a,b,c,facet=2.40) {
      triangle([
        armorVertex(a,[0,0]),
        armorVertex(b,[1,0]),
        armorVertex(c,[.5,1])
      ],facet);
    }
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
      const exponent=mobile?.78:.61;
      const axisX=mobile?(x>=0?.88:.86):(x>=0?1.02:.98);
      const axisY=mobile?(y>=0?1.09:.97):(y>=0?1.18:1.06);
      const axisZ=mobile?.64:.49;
      const remaining=Math.max(0,1-
        Math.pow(Math.abs(x)/axisX,exponent)-
        Math.pow(Math.abs(y)/axisY,exponent));
      return axisZ*Math.pow(remaining,1/exponent);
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
        const halfWidth=(.110*(1-eased)+.006)*(1+.045*Math.sin(Math.PI*t));
        const coreZ=magSkinZ(dx*radius,dy*radius);
        const pt=(side,height)=>{
          const x=dx*radius+sx*side,y=dy*radius+sy*side;
          return [x,y,Math.max(coreZ,magSkinZ(x,y))+height];
        };
        sections.push({
          left:pt(-halfWidth,.065+.032*Math.sin(Math.PI*t)),
          crown:pt(0,.153+.057*Math.sin(Math.PI*t)),
          right:pt(halfWidth,.065+.032*Math.sin(Math.PI*t)),
          underLeft:pt(-halfWidth,.019),
          underRight:pt(halfWidth,.019)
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
      for(const side of [-1,1]){
        let previous=null;
        for(let j=0;j<=20;j++){
          const u=j/20;
          const r=.275+(tipRadius-.31)*u;
          const ease=u*u*(3-2*u);
          const half=(.110*(1-ease)+.006)*(1+.045*Math.sin(Math.PI*u));
          const lateral=side*half*.53;
          const ribbonWidth=.008*(1-.50*u);
          const top=magSkinZ(dx*r,dy*r)+.153+.057*Math.sin(Math.PI*u);
          const edge=magSkinZ(dx*r+sx*lateral,dy*r+sy*lateral)+.065+.032*Math.sin(Math.PI*u);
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
    }
    /* The centre is not a painted circle. A shallow, machined 48-facet
       silver bezel and eight optical iris vanes occupy the same WebGL mesh. */
    const opticPoint=(radius,angle,depth)=>[
      radius*Math.cos(angle),radius*Math.sin(angle),
      magSkinZ(radius*Math.cos(angle),radius*Math.sin(angle))+depth
    ];
    // R2144: raised 48-piece optical bezel now has a true sloped crown and
    // inner/outer machined side walls, not just a flat painted ring.
    for(let j=0;j<48;j++){
      const a=j*Math.PI/24,b=(j+1)*Math.PI/24;
      const innerA=opticPoint(.143,a,.118),outerA=opticPoint(.203,a,.134);
      const innerB=opticPoint(.143,b,.118),outerB=opticPoint(.203,b,.134);
      armorQuad(innerA,outerA,outerB,innerB,5.22);
      armorQuad(outerA,opticPoint(.203,a,.035),
                opticPoint(.203,b,.035),outerB,5.72);
      armorQuad(opticPoint(.143,a,.035),innerA,
                innerB,opticPoint(.143,b,.035),5.72);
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
    appendEllipsoid([0,0,opticalCentreZ],[.135,.135,.055],
      6.43,12,32);

    function guardianTriangle(vertices,facet,origin=[0,0,0]){
      let faceNormal=normalize(cross(
        subtract(vertices[1].crystal,vertices[0].crystal),
        subtract(vertices[2].crystal,vertices[0].crystal)
      ));
      const centre=[0,1,2].map(axis=>
        (vertices[0].crystal[axis]+vertices[1].crystal[axis]+vertices[2].crystal[axis])/3
      );
      const localCentre=subtract(centre,origin);
      if(dot(faceNormal,localCentre)<0){
        [vertices[1],vertices[2]]=[vertices[2],vertices[1]];
        faceNormal=faceNormal.map(value=>-value);
      }
      const barycentric=[[1,0,0],[0,1,0],[0,0,1]];
      vertices.forEach((item,index)=>{
        sphere.push(...item.sphere);
        crystal.push(...item.crystal);
        sphereNormals.push(...item.sphereNormal);
        const smoothNormal=item.crystalNormal||faceNormal;
        const hybridNormal=normalize([
          smoothNormal[0]*.78+faceNormal[0]*.22,
          smoothNormal[1]*.78+faceNormal[1]*.22,
          smoothNormal[2]*.78+faceNormal[2]*.22
        ]);
        crystalNormals.push(...hybridNormal);
        uvs.push(...item.uv);
        barycentrics.push(...barycentric[index]);
        facets.push(facet);
      });
    }
    function appendEllipsoid(center,radii,facetBase=.72,latSteps=8,lonSteps=14,rotZ=0){
      const [cx,cy,cz]=center,[rx0,ry0,rz0]=radii;
      const czr=Math.cos(rotZ),szr=Math.sin(rotZ);
      const grid=[];
      for(let iy=0;iy<=latSteps;iy++){
        const v=iy/latSteps;
        const phi=v*Math.PI;
        const sp=Math.sin(phi),cp=Math.cos(phi);
        const row=[];
        for(let ix=0;ix<lonSteps;ix++){
          const u=ix/lonSteps;
          const th=u*Math.PI*2;
          const lx=Math.cos(th)*sp*rx0;
          const ly=cp*ry0;
          const lz=Math.sin(th)*sp*rz0;
          const x=cx+lx*czr-ly*szr;
          const y=cy+lx*szr+ly*czr;
          const z=cz+lz;
          const nLocal=normalize([
            (Math.cos(th)*sp)/Math.max(.001,rx0),
            cp/Math.max(.001,ry0),
            (Math.sin(th)*sp)/Math.max(.001,rz0)
          ]);
          const nx=nLocal[0]*czr-nLocal[1]*szr;
          const ny=nLocal[0]*szr+nLocal[1]*czr;
          const normal=normalize([nx,ny,nLocal[2]]);
          const dir=normalize([x,y,z]);
          row.push({
            sphere:dir.map(value=>value*.88),
            crystal:[x,y,z],
            sphereNormal:dir,
            crystalNormal:normal,
            uv:[u,v]
          });
        }
        grid.push(row);
      }
      for(let iy=0;iy<latSteps;iy++){
        for(let ix=0;ix<lonSteps;ix++){
          const nx=(ix+1)%lonSteps;
          const facet=facetBase+.18*random(ix+iy*13,iy*29+ix);
          guardianTriangle([grid[iy][ix],grid[iy][nx],grid[iy+1][ix]],facet,center);
          guardianTriangle([grid[iy][nx],grid[iy+1][nx],grid[iy+1][ix]],facet+.007,center);
        }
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
      appendEllipsoid([-.28,.30,.060],[.17,.26,.15],.74,8,14,.34);
      appendEllipsoid([ .31,.22,.070],[.18,.24,.16],.70,8,14,-.28);
      appendEllipsoid([-.25,-.27,.030],[.16,.22,.14],.78,8,14,-.22);
      appendEllipsoid([ .27,-.31,.040],[.16,.21,.14],.76,8,14,.26);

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

    // The frozen base above stays unchanged. Append the independently
    // selected desktop extension from R2798 (5e91bcb0) with the R2514
    // triangle and normal routines. Do not select by observed GPU size.
    const referenceVertexStart=facets.length;
    if(sculptedTrial){
      const tau=Math.PI*2, N=software?72:120, R=software?14:22;
      const radial=a=>.40+.70*(1-Math.pow(Math.abs(Math.sin(2*a)),.91));
      function skin(a,u,side){
        const r=radial(a)*u,ca=Math.cos(a),sa=Math.sin(a);
        const fold=(.022*Math.sin(u*17+a*5)+.028*Math.sin(u*9-a*4)+.011*Math.cos(a*11+u*3))*Math.sin(Math.PI*u);
        const z=side*(.21+.10*(1-u)+fold)*Math.sqrt(Math.max(0,1-u*u));
        return [r*ca*(1+.025*Math.sin(a*3)),r*sa*1.08,z];
      }
      function sample(a,u,side){
        const p=skin(a,u,side),da=subtract(skin(a+.003,u,side),p),dr=subtract(skin(a,Math.max(0,Math.min(.99999,u+.001)),side),p);
        const normal=Math.hypot(...cross(da,dr))>1e-10?normalize(cross(dr,da)).map(x=>x*side):[0,0,side];
        return surfaceVertex(p,normal,[a/tau,u],.91);
      }
      for(const side of [-1,1]){
        let upper=Array.from({length:N+1},(_,j)=>sample(j*tau/N,0,side));
        for(let i=0;i<R;i++){
          const lower=Array.from({length:N+1},(_,j)=>sample(j*tau/N,(i+1)/R,side));
          for(let j=0;j<N;j++){
            if(i)triangle([upper[j],lower[j],upper[j+1]],10.10);
            triangle([upper[j+1],lower[j],lower[j+1]],10.10);
          }upper=lower;
        }
      }
      for(let i=0;i<4;i++){
        const a=i*tau/4, u=.57+.018*Math.sin(i*2.7), p=skin(a,u,1);
        appendEllipsoid([p[0],p[1],p[2]+.025],[.052,.065,.037],10.62,8,18,a);
      }
      // Compact, distinctly irregular closed glass curls: same model and same draw.
      for(let k=0;k<8;k++){
        const a=(k+.5)*tau/8,sp=k%2?1:-1;
        const steps=software?22:34,sides=software?4:6;
        function path(u){
          const angle=a+sp*(.50*Math.sin(tau*u)+.18*Math.sin(Math.PI*u)),r=.31+(.39+.105*Math.cos(k*2.21))*Math.sin(Math.PI*u);
          return [r*Math.cos(angle),r*Math.sin(angle)*1.10,.10+.16*Math.sin(Math.PI*u)+.035*Math.sin(tau*u+k*.37)];
        }
        function ring(i){
          const u=i/steps,P=path(u),T=normalize(subtract(path(Math.min(1,u+.001)),path(Math.max(0,u-.001))));
          const A=normalize(cross(T,[0,0,1])),B=normalize(cross(T,A)),w=.006+.009*Math.sin(Math.PI*u);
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
            triangle([previous[j],current[j],previous[x]],10.35);triangle([previous[x],current[j],current[x]],10.35);
          }previous=current;
        }
      }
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
        
      }
    }
    if(sculptedTrial){
      const grain=(i,j,cx,cy)=>({sphere:[.01,.01,.01],crystal:[cx,cy,i+.01],sphereNormal:[0,0,1],crystalNormal:[0,0,1],uv:[(j+.5)/48,(i+.5)/8]});
      for(let i=0;i<8;i++){
        for(let j=0;j<48;j++){
          const A=grain(i,j,-1,-1),B=grain(i,j,1,-1),C=grain(i,j,1,1),D=grain(i,j,-1,1);
          triangle([A,B,C],13.1);triangle([A,C,D],13.1);
        }
        
      }
    }
    
    if(sculptedTrial){
      const expected=software?35952:60816;
      if(facets.length-referenceVertexStart!==expected)throw Error('Incorrect native extension vertex count: '+(facets.length-referenceVertexStart));
    }
    return {
      arrays: [sphere, crystal, sphereNormals, crystalNormals, uvs, barycentrics, facets]
        .map(values => new Float32Array(values)),
      sizes: [3, 3, 3, 3, 2, 3, 1],
      count: facets.length,
      tendrils: tendrilCount,
      microFibers: microFiberCount,
      topology: `${latitudeSegments}x${longitudeSegments}-cortical-organic-core-plus-${tendrilCount}-native-tendrils-r1723`
    };
  }


return buildOrganismGeometry;
};
