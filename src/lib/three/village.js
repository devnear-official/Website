// 3D village + Neer (three.js r149), shown in the scroll journey (and in a #heroStage if one exists).
// Loaded lazily by features/home/scripts/home.js when the homepage opens.
// W = shared handle the rest of the page calls (setPlan, react, setG, setNight).
import * as THREE from 'three';

export function initVillage(ctx) {
  const { W, listeners, reduce, rnd: _unused } = ctx;
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), lerp=(a,b,t)=>a+(b-a)*t;
  const ss=(a,b,x)=>{ const t=clamp((x-a)/(b-a),0,1); return t*t*(3-2*t); };

  if(!THREE){ document.querySelectorAll('.gl-host').forEach(h=>h.insertAdjacentHTML('afterend','<p class="absolute left-[18px] right-[18px] top-[45%] z-[2] text-center text-[14px] text-[#2E3B33]">The 3D village could not load here. Everything else works.</p>')); return; }
  if(THREE.ColorManagement) THREE.ColorManagement.legacyMode=false;
  const canvas=document.createElement('canvas');
  let R3; try{ R3=new THREE.WebGLRenderer({canvas, antialias:true, alpha:true, powerPreference:'high-performance'}); }catch(e){ document.querySelectorAll('.gl-host').forEach(h=>h.insertAdjacentHTML('afterend','<p class="absolute left-[18px] right-[18px] top-[45%] z-[2] text-center text-[14px] text-[#2E3B33]">3D isn’t supported in this browser. Everything else works.</p>')); return; }
  const mobile = matchMedia('(max-width: 980px)').matches;
  R3.setPixelRatio(Math.min(devicePixelRatio||1, mobile?1.5:2));
  R3.shadowMap.enabled=true; R3.shadowMap.type=THREE.PCFSoftShadowMap;
  R3.outputEncoding = THREE.sRGBEncoding; R3.toneMapping=THREE.ACESFilmicToneMapping; R3.toneMappingExposure=1.02;
  const scene=new THREE.Scene();
  const cam=new THREE.PerspectiveCamera(34,1,0.1,120);
  const rnd=(()=>{ let s=7; return ()=>{ s=(s*16807)%2147483647; return (s-1)/2147483646; }; })();

  /* toon look */
  const grad=(()=>{ const d=new Uint8Array([120,120,120,255, 200,200,200,255, 255,255,255,255]); const t=new THREE.DataTexture(d,3,1,THREE.RGBAFormat); t.minFilter=t.magFilter=THREE.NearestFilter; t.generateMipmaps=false; t.needsUpdate=true; return t; })();
  const PBR=(o)=>{ o=Object.assign({},o); delete o.gradientMap; return new THREE.MeshStandardMaterial(Object.assign({roughness:0.8, metalness:0},o)); };
  const CT=(c)=>{ const t=new THREE.CanvasTexture(c); t.encoding=THREE.sRGBEncoding; t.anisotropy=4; return t; };
  const rbCache={};
  function RB(w,h,d){ const k=w+'|'+h+'|'+d; if(rbCache[k]) return rbCache[k];
    const rr=Math.min(0.05, Math.min(w,h)*0.22), tt=Math.min(0.05, d*0.3);
    const sh=new THREE.Shape(), X=w/2, Y=h/2;
    sh.moveTo(-X+rr,-Y); sh.lineTo(X-rr,-Y); sh.quadraticCurveTo(X,-Y,X,-Y+rr); sh.lineTo(X,Y-rr); sh.quadraticCurveTo(X,Y,X-rr,Y); sh.lineTo(-X+rr,Y); sh.quadraticCurveTo(-X,Y,-X,Y-rr); sh.lineTo(-X,-Y+rr); sh.quadraticCurveTo(-X,-Y,-X+rr,-Y);
    const g=new THREE.ExtrudeGeometry(sh,{depth:Math.max(0.001,d-2*tt), bevelEnabled:true, bevelThickness:tt, bevelSize:tt, bevelOffset:-tt, bevelSegments:3, curveSegments:4});
    g.translate(0,0,-(d-2*tt)/2); g.computeVertexNormals(); return rbCache[k]=g; }
  const glowTex=(()=>{ const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d'); const gr=x.createRadialGradient(64,64,0,64,64,64); gr.addColorStop(0,'rgba(255,255,255,1)'); gr.addColorStop(.25,'rgba(255,255,255,.45)'); gr.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=gr; x.fillRect(0,0,128,128); return CT(c); })();
  const blobTex=(()=>{ const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d'); const gr=x.createRadialGradient(64,64,0,64,64,64); gr.addColorStop(0,'rgba(0,0,0,.55)'); gr.addColorStop(.5,'rgba(0,0,0,.22)'); gr.addColorStop(1,'rgba(0,0,0,0)'); x.fillStyle=gr; x.fillRect(0,0,128,128); return new THREE.CanvasTexture(c); })();
  const blobMat=new THREE.MeshBasicMaterial({map:blobTex, transparent:true, depthWrite:false, opacity:0.75});
  const blobG=new THREE.PlaneGeometry(1,1); blobG.rotateX(-Math.PI/2);
  const blob=(parent,x,z,rad,y)=>{ const b=new THREE.Mesh(blobG,blobMat); b.scale.set(rad*2,1,rad*2); b.position.set(x,y||0.012,z); b.renderOrder=1; parent.add(b); return b; };
  const glowSprite=(col,size,op)=>{ const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex, color:col, transparent:true, opacity:op, depthWrite:false, blending:THREE.AdditiveBlending})); sp.scale.setScalar(size); return sp; };
  const matCache={};
  const T=(c,o)=>{ if(!o){ if(matCache[c]) return matCache[c]; return matCache[c]=PBR({color:c, gradientMap:grad}); } return PBR(Object.assign({color:c, gradientMap:grad},o)); };
  const M=(g,m,cast=true,recv=true)=>{ const x=new THREE.Mesh(g,m); x.castShadow=cast; x.receiveShadow=recv; return x; };
  const C={grass:0x7BCB4F, grass2:0x5FB43E, dirt:0xB7814E, rock:0x8E7462, rock2:0x77604F, path:0xF1DCAE, stone:0xBDB5A6, wood:0x9B6A3C, woodD:0x6E4826, cream:0xFFF1D6, roof:0xE0563A, roof2:0x3E7BD9, gold:0xFFB627, leaf:0x58B947, leaf2:0x3E9A3A, pine:0x2F8A4A, white:0xFFFFFF, ink:0x2A2A33};

  /* lights */
  const hemi=new THREE.HemisphereLight(0xFFF4E2, 0x6E9B4C, 0.8); scene.add(hemi);
  const rim=new THREE.DirectionalLight(0xD8E6FF,0.5); rim.position.set(-7,6,-9); scene.add(rim);
  scene.fog=new THREE.Fog(0xDDEFD8, 26, 56); const fogDay=new THREE.Color(0xDDEFD8), fogNight=new THREE.Color(0x201F4A);
  const sun=new THREE.DirectionalLight(0xFFF0D2, 1.05); sun.position.set(7,13,6); sun.castShadow=true;
  sun.shadow.mapSize.set(mobile?1024:2048, mobile?1024:2048); Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:40}); sun.shadow.bias=-0.0004; sun.shadow.normalBias=0.03; scene.add(sun);
  const amb=new THREE.AmbientLight(0xffffff,0.12); scene.add(amb);

  /* island */
  const world=new THREE.Group(); scene.add(world);
  world.add(M(new THREE.CylinderGeometry(6.3,6.3,0.5,48), T(C.grass), false, true)).position.y=-0.25;
  { const tg=new THREE.RingGeometry(0.01,6.3,72,14); tg.rotateX(-Math.PI/2); const pa=tg.attributes.position, cols=[]; const cA=new THREE.Color(0xA6D86A), cB=new THREE.Color(0x5FAF3F), cC=new THREE.Color(0x7FC24E), tmpc=new THREE.Color();
    for(let v=0;v<pa.count;v++){ const x=pa.getX(v), z=pa.getZ(v), rr=Math.hypot(x,z)/6.3; const n=Math.sin(x*1.7)*Math.cos(z*1.3)*0.5+0.5;
      tmpc.copy(cA).lerp(cB, Math.min(1,rr*rr*1.1)).lerp(cC, n*0.35); cols.push(tmpc.r,tmpc.g,tmpc.b); }
    tg.setAttribute('color', new THREE.Float32BufferAttribute(cols,3));
    const top=M(tg, PBR({vertexColors:true, roughness:0.95}), false, true); top.position.y=0.004; world.add(top); }
  const GN=mobile?2200:6500;
  const bladeG=new THREE.BufferGeometry();
  bladeG.setAttribute('position', new THREE.Float32BufferAttribute([-0.028,0,0, 0.028,0,0, 0.004,0.3,0.02],3));
  bladeG.setAttribute('normal', new THREE.Float32BufferAttribute([0,1,0, 0,1,0, 0,1,0],3));
  { const c0=new THREE.Color(0x3E8A2C), c1=new THREE.Color(0xC4EC7A); bladeG.setAttribute('color', new THREE.Float32BufferAttribute([c0.r,c0.g,c0.b, c0.r,c0.g,c0.b, c1.r,c1.g,c1.b],3)); }
  const windU={value:0};
  const grassMat=new THREE.MeshStandardMaterial({vertexColors:true, side:THREE.DoubleSide, roughness:1});
  grassMat.onBeforeCompile=sh=>{ sh.uniforms.uTime=windU; sh.vertexShader='uniform float uTime;\n'+sh.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\n#ifdef USE_INSTANCING\nvec4 gwp = instanceMatrix * vec4(0.0,0.0,0.0,1.0);\nfloat gsw = sin(uTime*1.6 + gwp.x*0.7 + gwp.z*0.5)*0.5 + sin(uTime*2.7 + gwp.x*1.9)*0.22;\ntransformed.x += gsw * position.y * 0.5;\ntransformed.z += cos(uTime*1.3 + gwp.z*0.8) * position.y * 0.2;\n#endif'); };
  const grass=new THREE.InstancedMesh(bladeG, grassMat, GN); grass.receiveShadow=true; grass.frustumCulled=false;
  { const m4=new THREE.Matrix4(), q=new THREE.Quaternion(), e=new THREE.Euler(), sc=new THREE.Vector3(), ps=new THREE.Vector3(), col=new THREE.Color(); let n=0, guard=0;
    while(n<GN && guard<GN*6){ guard++; const rr=Math.sqrt(rnd())*6.15, a=rnd()*Math.PI*2;
      if(rr<2.2) continue; if(Math.abs(rr-3.75)<0.36) continue; if(rr<3.1 && rnd()<0.65) continue;
      ps.set(Math.cos(a)*rr,0,Math.sin(a)*rr); e.set((rnd()-.5)*0.35,rnd()*Math.PI*2,(rnd()-.5)*0.35); q.setFromEuler(e); const hh=0.55+rnd()*0.8; sc.set(0.8+rnd()*0.6,hh,1);
      m4.compose(ps,q,sc); grass.setMatrixAt(n,m4); col.setHSL(0.24+rnd()*0.05,0.55,0.55+rnd()*0.2); grass.setColorAt(n,col); n++; }
    grass.count=n; grass.userData.full=n; }
  world.add(grass);
  const lip=M(new THREE.CylinderGeometry(6.5,6.35,0.35,48), T(C.grass2), false, true); lip.position.y=-0.5; world.add(lip);
  const dirt=M(new THREE.CylinderGeometry(6.4,5.3,1.0,22), T(C.dirt,{flatShading:true}), false, true); dirt.position.y=-1.15; world.add(dirt);
  const rock=M(new THREE.CylinderGeometry(5.3,2.4,2.0,12), T(C.rock,{flatShading:true}), false, false); rock.position.y=-2.65; world.add(rock);
  const tip=M(new THREE.ConeGeometry(2.4,1.8,10), T(C.rock2,{flatShading:true}), false, false); tip.rotation.x=Math.PI; tip.position.y=-4.55; world.add(tip);
  for(let i=0;i<16;i++){ const a=rnd()*Math.PI*2, r=4.2+rnd()*1.2; const b=M(new THREE.DodecahedronGeometry(0.4+rnd()*0.5,0), T(rnd()<.5?C.rock:C.rock2,{flatShading:true}), false, false); b.position.set(Math.cos(a)*r, -2.0-rnd()*1.6, Math.sin(a)*r); b.rotation.set(rnd()*3,rnd()*3,0); world.add(b); }

  /* ring path */
  const RAD=3.75, START=Math.PI*0.5, SPAN=Math.PI*2*0.85;
  const ang=s=>START+s*(SPAN/6);
  const pt=(s,r=RAD)=>{ const a=ang(s); return new THREE.Vector3(Math.cos(a)*r,0,Math.sin(a)*r); };
  const stoneG=new THREE.CylinderGeometry(0.24,0.27,0.08,8);
  for(let i=0;i<=42;i++){ const p=pt(i/7); const s=M(stoneG, T(C.path), false, true); s.position.set(p.x+(rnd()-.5)*.1,0.03,p.z+(rnd()-.5)*.1); s.rotation.y=rnd()*3; world.add(s); }
  const plaza=M(new THREE.CylinderGeometry(2.05,2.05,0.06,40), T(0xE9D7AE), false, true); plaza.position.y=0.03; world.add(plaza);

  /* decor */
  const sway=[];
  function tree(x,z,s,kind){ const g=new THREE.Group(); g.position.set(x,0,z); g.scale.setScalar(s); blob(g,0,0,0.75); const crown=new THREE.Group(); g.add(crown); sway.push([crown,rnd()*6]);
    const tr=M(new THREE.CylinderGeometry(0.09,0.14,0.6,7), T(C.wood)); tr.position.y=0.3; g.add(tr);
    if(kind==='pine'){ [[0.55,0.75,0.75],[0.45,0.65,1.15],[0.32,0.55,1.5]].forEach(([r,h,y])=>{ const c=M(new THREE.ConeGeometry(r,h,14), PBR({color:C.pine, roughness:0.9})); c.position.y=y; crown.add(c); }); }
    else { [[0,1.0,0,0.5,C.leaf],[0.28,0.85,0.1,0.34,C.leaf2],[-0.26,0.88,-0.05,0.36,C.leaf2],[0.05,1.3,0.05,0.32,0x6CC955]].forEach(([a,b,c,r,col])=>{ const m=M(new THREE.IcosahedronGeometry(r,3), PBR({color:col, roughness:0.88})); m.position.set(a,b,c); crown.add(m); }); }
    world.add(g); return g; }
  for(let i=0;i<20;i++){ const a=rnd()*Math.PI*2, r=5.0+rnd()*0.95; tree(Math.cos(a)*r, Math.sin(a)*r, 0.7+rnd()*0.55, rnd()<.4?'pine':'round'); }
  for(let i=0;i<22;i++){ const a=rnd()*Math.PI*2, r=4.6+rnd()*1.5; const b=M(new THREE.DodecahedronGeometry(0.12+rnd()*0.16,0), T(C.stone,{flatShading:true})); b.position.set(Math.cos(a)*r,0.05,Math.sin(a)*r); b.scale.y=.6; world.add(b); }
  const flowerCols=[0xFF6B6B,0xFFD23F,0xFFFFFF,0xC77DFF];
  for(let i=0;i<40;i++){ const a=rnd()*Math.PI*2, r=2.3+rnd()*1.0; if(rnd()<.5) continue; const f=M(new THREE.SphereGeometry(0.06,6,5), T(flowerCols[i%4]), false, false); f.position.set(Math.cos(a)*r,0.07,Math.sin(a)*r); world.add(f); }
  for(let i=0;i<5;i++){ const a=rnd()*Math.PI*2, r=4.5+rnd()*1.2; const g=new THREE.Group(); g.position.set(Math.cos(a)*r,0,Math.sin(a)*r);
    const st=M(new THREE.CylinderGeometry(0.05,0.06,0.18,8), T(0xFFF4E2)); st.position.y=0.09; g.add(st);
    const cap=M(new THREE.SphereGeometry(0.14,12,8,0,Math.PI*2,0,Math.PI/2), T(0xE84A3B)); cap.position.y=0.17; g.add(cap); world.add(g); }

  /* lanterns (glow at night) */
  const lampMats=[], lampLights=[], lampGlows=[];
  [0.5,2.5,4.5,6.2].forEach((s,k)=>{ const p=pt(s,RAD+0.75); const g=new THREE.Group(); g.position.copy(p);
    const post=M(new THREE.CylinderGeometry(0.04,0.05,1.1,6), T(C.woodD)); post.position.y=0.55; g.add(post);
    const lm=PBR({color:0xFFE29A, gradientMap:grad, emissive:0xFFB627, emissiveIntensity:0}); lampMats.push(lm);
    const box=M(RB(0.2,0.24,0.2), lm); box.position.y=1.18; g.add(box); const gl=glowSprite(0xFFB65A,1.6,0); gl.position.y=1.18; g.add(gl); lampGlows.push(gl); blob(g,0,0,0.25);
    const roof=M(new THREE.ConeGeometry(0.18,0.14,4), T(C.ink)); roof.position.y=1.37; roof.rotation.y=Math.PI/4; g.add(roof);
    if(k<3){ const L=new THREE.PointLight(0xFFB65A,0,4.5,2); L.position.y=1.2; g.add(L); lampLights.push(L); }
    world.add(g); });

  /* clouds */
  const clouds=[]; const cloudMat=PBR({color:0xFFFFFF, roughness:1, emissive:0xFFFFFF, emissiveIntensity:0.28, transparent:true, opacity:1});
  for(let i=0;i<7;i++){ const g=new THREE.Group(); const n=3+Math.floor(rnd()*3);
    for(let j=0;j<n;j++){ const s=M(new THREE.IcosahedronGeometry(0.45+rnd()*0.35,3), cloudMat, false, false); s.position.set(j*0.55-(n*0.27), rnd()*0.25, (rnd()-.5)*.4); g.add(s); }
    g.userData={a:rnd()*Math.PI*2, r:8.2+rnd()*2.2, y:-2.9+rnd()*1.5, sp:0.02+rnd()*0.03}; scene.add(g); clouds.push(g); }

  /* fireflies */
  const FF=50, ffPos=new Float32Array(FF*3), ffBase=[];
  for(let i=0;i<FF;i++){ const a=rnd()*Math.PI*2, r=1.8+rnd()*4.2; ffBase.push([Math.cos(a)*r, 0.3+rnd()*1.8, Math.sin(a)*r, rnd()*6]); }
  const ffGeo=new THREE.BufferGeometry(); ffGeo.setAttribute('position', new THREE.BufferAttribute(ffPos,3));
  const dotTex=(()=>{ const c=document.createElement('canvas'); c.width=c.height=64; const x=c.getContext('2d'); const g=x.createRadialGradient(32,32,0,32,32,32); g.addColorStop(0,'rgba(255,240,170,1)'); g.addColorStop(.3,'rgba(255,214,110,.7)'); g.addColorStop(1,'rgba(255,200,80,0)'); x.fillStyle=g; x.fillRect(0,0,64,64); return CT(c); })();
  const ffMat=new THREE.PointsMaterial({size:0.22, map:dotTex, transparent:true, opacity:0, depthWrite:false, blending:THREE.AdditiveBlending});
  scene.add(new THREE.Points(ffGeo, ffMat));

  /* ---------- stations ---------- */
  const stationRot=(g,s)=>{ const a=ang(s); g.rotation.y = Math.atan2(Math.cos(a), Math.sin(a)); };
  const station=(s)=>{ const g=new THREE.Group(); g.position.copy(pt(s,2.55)); stationRot(g,s); world.add(g); blob(g,0,0,1.0); return g; };
  // 0 idea: lamp + mailbox
  const s0=station(0);
  { const p=M(new THREE.CylinderGeometry(0.05,0.06,1.6,8), T(C.ink)); p.position.y=0.8; s0.add(p);
    const bulbM=PBR({color:0xFFE9A8, gradientMap:grad, emissive:0xFFB627, emissiveIntensity:0.6}); const b=M(new THREE.SphereGeometry(0.2,16,12), bulbM); b.position.y=1.75; s0.add(b); s0.userData.bulb=bulbM; const bg=glowSprite(0xFFC247,1.3,0.6); bg.position.y=1.75; s0.add(bg);
    const mb=new THREE.Group(); mb.position.set(0.6,0,0.1); const post=M(RB(0.08,0.6,0.08), T(C.wood)); post.position.y=0.3; mb.add(post);
    const box=M(RB(0.34,0.26,0.5), T(0xE0563A)); box.position.y=0.72; mb.add(box); const flag=M(RB(0.03,0.18,0.08), T(C.gold)); flag.position.set(0.19,0.8,0.1); mb.add(flag); s0.add(mb); }
  // 1 plan: hut + blueprint table
  const s1=station(1);
  { const wall=M(new THREE.CylinderGeometry(0.62,0.66,0.8,12), T(C.cream)); wall.position.set(-0.35,0.4,-0.2); s1.add(wall);
    const roof=M(new THREE.ConeGeometry(0.88,0.75,12), T(0xC98A3F,{flatShading:true})); roof.position.set(-0.35,1.18,-0.2); s1.add(roof);
    const door=M(RB(0.28,0.46,0.06), T(C.woodD)); door.position.set(-0.35,0.24,0.44); s1.add(door);
    const top=M(RB(0.8,0.06,0.55), T(0xEAF2FF)); top.position.set(0.55,0.62,0.2); s1.add(top);
    [[0.2,-0.05],[0.9,-0.05],[0.2,0.45],[0.9,0.45]].forEach(([x,z])=>{ const l=M(new THREE.CylinderGeometry(0.03,0.03,0.6,6), T(C.wood)); l.position.set(x,0.3,z); s1.add(l); });
    const roll=M(new THREE.CylinderGeometry(0.05,0.05,0.5,8), T(0xFFFFFF)); roll.rotation.z=Math.PI/2; roll.position.set(0.55,0.7,0.05); s1.add(roll); }
  // 2 design: easel with UI canvas + palette
  const s2=station(2);
  const uiC=document.createElement('canvas'); uiC.width=256; uiC.height=192; const uiTex=CT(uiC);
  let uiDrawn=-1; function drawUI(p){ const q=Math.round(p*6); if(q===uiDrawn) return; uiDrawn=q; const x=uiC.getContext('2d'); x.fillStyle='#FFFDF6'; x.fillRect(0,0,256,192);
    const parts=[()=>{x.fillStyle='#23894D';x.fillRect(16,16,224,26);},()=>{x.fillStyle='#E9EEE4';x.fillRect(16,54,108,58);},()=>{x.fillStyle='#FFE1A0';x.fillRect(132,54,108,58);},()=>{x.fillStyle='#D9DED3';x.fillRect(16,124,224,10);x.fillRect(16,142,160,10);},()=>{x.fillStyle='#FFB627';x.beginPath();x.roundRect?x.roundRect(16,160,96,22,8):x.rect(16,160,96,22);x.fill();},()=>{x.fillStyle='#E0563A';x.beginPath();x.arc(214,171,11,0,7);x.fill();}];
    for(let i=0;i<q;i++) parts[i](); uiTex.needsUpdate=true; }
  drawUI(0);
  { [[-0.3,0.1],[0.3,0.1]].forEach(([x])=>{ const l=M(new THREE.CylinderGeometry(0.03,0.03,1.5,6), T(C.wood)); l.position.set(x,0.72,0.05); l.rotation.x=-0.12; s2.add(l); });
    const back=M(new THREE.CylinderGeometry(0.03,0.03,1.4,6), T(C.wood)); back.position.set(0,0.65,-0.32); back.rotation.x=0.35; s2.add(back);
    const cv=M(new THREE.BoxGeometry(0.95,0.72,0.04), [T(C.white),T(C.white),T(C.white),T(C.white),PBR({map:uiTex, gradientMap:grad}),T(C.white)]); cv.position.set(0,1.08,0.12); cv.rotation.x=-0.12; s2.add(cv);
    const pal=M(new THREE.CylinderGeometry(0.3,0.3,0.04,16), T(0xE7C38D)); pal.position.set(0.65,0.05,0.25); s2.add(pal);
    [0xE0563A,0xFFB627,0x23894D,0x3E7BD9].forEach((c,i)=>{ const d=M(new THREE.SphereGeometry(0.05,8,6), T(c)); d.position.set(0.55+(i%2)*0.18,0.09,0.15+Math.floor(i/2)*0.18); s2.add(d); }); }
  // 3 develop: workbench + anvil + crates
  const s3=station(3);
  { const bench=M(RB(1.0,0.12,0.5), T(C.wood)); bench.position.set(-0.3,0.55,0); s3.add(bench);
    [[-0.72,-0.18],[0.12,-0.18],[-0.72,0.18],[0.12,0.18]].forEach(([x,z])=>{ const l=M(RB(0.07,0.5,0.07), T(C.woodD)); l.position.set(x,0.25,z); s3.add(l); });
    const anvil=M(RB(0.4,0.18,0.22), T(0x5E6470)); anvil.position.set(0.65,0.4,0.1); s3.add(anvil);
    const ab=M(RB(0.18,0.3,0.16), T(0x4A4F59)); ab.position.set(0.65,0.16,0.1); s3.add(ab);
    [[0.0,0.0,-0.55],[0.3,0.0,-0.5],[0.15,0.36,-0.52]].forEach(([x,y,z])=>{ const c=M(RB(0.34,0.34,0.34), T(0xC98A3F)); c.position.set(x-0.6,y+0.17,z); s3.add(c); }); }
  const sparkGeo=new THREE.BufferGeometry(), SP=24, spPos=new Float32Array(SP*3), spVel=[]; for(let i=0;i<SP;i++) spVel.push(new THREE.Vector3());
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(spPos,3));
  const sparkMat=new THREE.PointsMaterial({size:0.12, map:dotTex, transparent:true, opacity:0, depthWrite:false, blending:THREE.AdditiveBlending});
  const sparks=new THREE.Points(sparkGeo, sparkMat); scene.add(sparks);
  // 4 test: target + checklist board
  const s4=station(4);
  const ckC=document.createElement('canvas'); ckC.width=256; ckC.height=300; const ckTex=CT(ckC);
  const CHECKS=['Real phones','Slow 3G','bKash live','Backups'];
  let ckD=-1; function drawChecks(n){ if(n===ckD) return; ckD=n; const x=ckC.getContext('2d'); x.fillStyle='#FFFDF6'; x.fillRect(0,0,256,300); x.fillStyle='#15201A'; x.font='30px "Lilita One", sans-serif'; x.fillText('Launch list',22,48);
    CHECKS.forEach((t,i)=>{ const y=104+i*52; x.strokeStyle='#15201A'; x.lineWidth=4; x.strokeRect(22,y-22,28,28); if(i<n){ x.strokeStyle='#23894D'; x.lineWidth=6; x.beginPath(); x.moveTo(26,y-8); x.lineTo(35,y+2); x.lineTo(50,y-18); x.stroke(); }
      x.fillStyle=i<n?'#23894D':'#646E66'; x.font='600 25px Figtree, sans-serif'; x.fillText(t,64,y); }); ckTex.needsUpdate=true; }
  drawChecks(0);
  { const board=M(new THREE.BoxGeometry(0.85,1.0,0.05), [T(C.wood),T(C.wood),T(C.wood),T(C.wood),PBR({map:ckTex, gradientMap:grad}),T(C.wood)]); board.position.set(-0.35,1.05,0); s4.add(board);
    const pl=M(new THREE.CylinderGeometry(0.04,0.04,0.6,6), T(C.woodD)); pl.position.set(-0.35,0.3,-0.04); s4.add(pl);
    const tgt=new THREE.Group(); tgt.position.set(0.6,0.75,0); [[0.38,0xFFFFFF],[0.29,0xE0563A],[0.2,0xFFFFFF],[0.1,0xE0563A]].forEach(([r,c],i)=>{ const d=M(new THREE.CylinderGeometry(r,r,0.05+i*0.01,24), T(c)); d.rotation.x=Math.PI/2; d.position.z=i*0.008; tgt.add(d); });
    s4.add(tgt); const tp=M(new THREE.CylinderGeometry(0.04,0.04,0.55,6), T(C.woodD)); tp.position.set(0.6,0.27,-0.05); s4.add(tp); }
  // 5 launch: cannon (confetti)
  const s5=station(5);
  const cannon=new THREE.Group(); cannon.position.set(0.1,0,0.05); s5.add(cannon);
  { const base=M(RB(0.6,0.22,0.5), T(C.wood)); base.position.y=0.2; cannon.add(base);
    [-0.3,0.3].forEach(x=>{ const w=M(new THREE.CylinderGeometry(0.18,0.18,0.08,14), T(C.woodD)); w.rotation.z=Math.PI/2; w.position.set(x,0.18,0); cannon.add(w); });
    const barrel=M(new THREE.CylinderGeometry(0.14,0.19,0.7,14), T(0x4A4F59)); barrel.rotation.x=-0.9; barrel.position.set(0,0.48,0.12); cannon.add(barrel); }
  // 6 support: cottage + growing tree
  const s6=station(6);
  const winMat=PBR({color:0x7FA6C9, gradientMap:grad, emissive:0xFFB24A, emissiveIntensity:0});
  { const body=M(RB(1.0,0.75,0.8), T(C.cream)); body.position.set(-0.3,0.375,-0.1); s6.add(body);
    const rg=new THREE.CylinderGeometry(0.01,0.75,0.6,4,1); const rf=M(rg, T(C.roof,{flatShading:true})); rf.rotation.y=Math.PI/4; rf.scale.set(1.0,1,0.82); rf.position.set(-0.3,1.05,-0.1); s6.add(rf);
    const ch=M(RB(0.14,0.35,0.14), T(0xB0533A)); ch.position.set(-0.05,1.2,-0.25); s6.add(ch);
    const dr=M(RB(0.22,0.4,0.04), T(C.woodD)); dr.position.set(-0.45,0.2,0.31); s6.add(dr);
    const w=M(RB(0.22,0.2,0.04), winMat); w.position.set(-0.08,0.45,0.31); s6.add(w);
    const sign=M(RB(0.5,0.18,0.03), T(C.wood)); sign.position.set(0.6,0.62,0.15); s6.add(sign); const sp=M(new THREE.CylinderGeometry(0.03,0.03,0.6,6), T(C.woodD)); sp.position.set(0.6,0.3,0.13); s6.add(sp); }
  const growTree=tree(0,0,1,'round'); world.remove(growTree); growTree.position.set(0.75,0,-0.35); s6.add(growTree);

  /* ---------- the product tower (town-hall style) ---------- */
  const tower=new THREE.Group(); world.add(tower);
  const base=M(new THREE.CylinderGeometry(1.35,1.5,0.4,8), PBR({color:C.stone, roughness:0.9, flatShading:true})); base.position.y=0.2; tower.add(base); blob(world,0,0,2.1,0.045);
  const glowRing=M(new THREE.TorusGeometry(1.55,0.05,8,48), new THREE.MeshBasicMaterial({color:0xFFC247})); glowRing.rotation.x=Math.PI/2; glowRing.position.y=0.42; glowRing.scale.setScalar(0.001); tower.add(glowRing);
  const signTex=[], floors=[], ghosts=[];
  const FH=0.56, FW=1.7;
  function signCanvas(text){ const c=document.createElement('canvas'); c.width=512; c.height=136; const x=c.getContext('2d');
    x.fillStyle='#8A5A33'; x.beginPath(); x.roundRect?x.roundRect(4,4,504,128,22):x.rect(4,4,504,128); x.fill(); x.strokeStyle='#5E3B1E'; x.lineWidth=8; x.stroke();
    x.strokeStyle='rgba(0,0,0,.12)'; x.lineWidth=3; [46,90].forEach(y=>{ x.beginPath(); x.moveTo(20,y); x.lineTo(492,y); x.stroke(); });
    x.font='58px "Lilita One", sans-serif'; x.textAlign='center'; x.textBaseline='middle'; let t=text; while(x.measureText(t).width>440 && t.length>4) t=t.slice(0,-2); if(t!==text) t=t.trim()+'…';
    x.lineWidth=10; x.strokeStyle='#3B2412'; x.strokeText(t,256,72); x.fillStyle='#FFF4DA'; x.fillText(t,256,72); return c; }
  const wallCols=[0xFFF1D6,0xFFE6BD,0xFFF1D6,0xFFE6BD,0xFFF1D6];
  for(let k=0;k<5;k++){
    const f=new THREE.Group();
    const wall=M(RB(FW,FH,FW), T(wallCols[k])); f.add(wall);
    const trim=M(RB(FW+0.08,0.07,FW+0.08), T(C.wood)); trim.position.y=FH/2-0.02; f.add(trim);
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{ const p=M(RB(0.1,FH,0.1), T(C.woodD)); p.position.set(a*FW/2,0,b*FW/2); f.add(p); });
    const tex=CT(signCanvas('')); signTex.push(tex); const sm=new THREE.MeshBasicMaterial({map:tex, transparent:true});
    for(let q=0;q<4;q++){ const side=new THREE.Group(); side.rotation.y=q*Math.PI/2; f.add(side);
      const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.18,0.32), sm); sg.position.z=FW/2+0.02; side.add(sg);
      [-1,1].forEach(sd=>{ const w=M(RB(0.1,0.2,0.04), winMat, false, false); w.position.set(sd*0.72,0,FW/2+0.01); side.add(w); }); }
    f.userData.y=0.4+FH/2+k*(FH+0.02); f.position.y=f.userData.y; f.scale.setScalar(0.001); tower.add(f); floors.push(f);
    const gh=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(FW,FH,FW)), new THREE.LineBasicMaterial({color:0xFFB627, transparent:true, opacity:0})); gh.position.y=f.userData.y; tower.add(gh); ghosts.push(gh);
  }
  const topY=0.4+5*(FH+0.02);
  const roof=M(new THREE.ConeGeometry(1.45,1.05,4), T(C.roof,{flatShading:true})); roof.rotation.y=Math.PI/4; roof.userData.y=topY+0.52; roof.position.y=roof.userData.y+3; roof.visible=false; tower.add(roof);
  const flag=new THREE.Group(); flag.position.y=topY+1.0; tower.add(flag);
  { const pole=M(new THREE.CylinderGeometry(0.03,0.03,1.0,6), T(C.ink)); pole.position.y=0.5; flag.add(pole);
    const fc=document.createElement('canvas'); fc.width=128; fc.height=80; const x=fc.getContext('2d'); x.fillStyle='#FFB627'; x.fillRect(0,0,128,80); x.fillStyle='#15201A'; x.font='48px "Lilita One", sans-serif'; x.textAlign='center'; x.textBaseline='middle'; x.fillText('DN',64,44);
    const fm=new THREE.Mesh(new THREE.PlaneGeometry(0.55,0.34), new THREE.MeshBasicMaterial({map:CT(fc), side:THREE.DoubleSide})); fm.position.set(0.3,0.82,0); flag.add(fm); flag.userData.cloth=fm; }
  flag.scale.setScalar(0.001);
  const scaff=new THREE.Group(); tower.add(scaff);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{ const p=M(new THREE.CylinderGeometry(0.035,0.035,3.4,6), T(C.wood)); p.position.set(a*1.08,1.9,b*1.08); scaff.add(p); });
  [0.9,1.9,2.9].forEach(y=>{ [[0,1.08,1.6,0],[0,-1.08,1.6,0],[1.08,0,1.6,Math.PI/2],[-1.08,0,1.6,Math.PI/2]].forEach(([x,z,l,r])=>{ const b=M(RB(2.2,0.06,0.12), T(0xC98A3F)); b.position.set(x,y,z); b.rotation.y=r; scaff.add(b); }); });
  scaff.scale.y=0.001; scaff.visible=false;
  const yourSign=new THREE.Group(); yourSign.position.set(0,0,1.0); world.add(yourSign);
  { const p=M(new THREE.CylinderGeometry(0.04,0.04,0.7,6), T(C.woodD)); p.position.y=0.35; yourSign.add(p);
    const t=new THREE.Mesh(new THREE.PlaneGeometry(1.1,0.3), new THREE.MeshBasicMaterial({map:CT(signCanvas('Your idea here')), transparent:true})); t.position.y=0.78; yourSign.add(t); }
  const checkTex=(()=>{ const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d'); x.fillStyle='#23894D'; x.strokeStyle='#15201A'; x.lineWidth=8; x.beginPath(); x.arc(64,64,52,0,7); x.fill(); x.stroke();
    x.strokeStyle='#fff'; x.lineWidth=14; x.lineCap='round'; x.beginPath(); x.moveTo(40,66); x.lineTo(58,84); x.lineTo(90,46); x.stroke(); return CT(c); })();
  const checks=[]; for(let i=0;i<5;i++){ const s=new THREE.Sprite(new THREE.SpriteMaterial({map:checkTex})); s.scale.setScalar(0.001); world.add(s); checks.push(s); }

  /* confetti */
  const conf=[]; const CC=[0xFFB627,0xE0563A,0x7BCB4F,0xFFFFFF,0xC77DFF];
  for(let i=0;i<(reduce?0:110);i++){ const m=new THREE.Mesh(new THREE.PlaneGeometry(0.08,0.13), new THREE.MeshBasicMaterial({color:CC[i%5], side:THREE.DoubleSide})); m.visible=false; scene.add(m); conf.push({m, v:new THREE.Vector3(), r:new THREE.Vector3()}); }
  let confT=-1;
  function burst(){ confT=0; const from=new THREE.Vector3(); cannon.getWorldPosition(from); conf.forEach((c,i)=>{ c.m.visible=true;
    if(i%2){ c.m.position.set(from.x,from.y+0.6,from.z); const d=new THREE.Vector3(-from.x,0,-from.z).normalize(); c.v.set(d.x*2+(rnd()-.5)*2, 4.5+rnd()*2.5, d.z*2+(rnd()-.5)*2); }
    else { c.m.position.set((rnd()-.5)*.6, topY+1.4, (rnd()-.5)*.6); c.v.set((rnd()-.5)*4.5, 2.5+rnd()*3, (rnd()-.5)*4.5); }
    c.r.set(rnd()*8,rnd()*8,rnd()*8); }); }

  /* ---------- NEER (chibi builder) ---------- */
  const neer=new THREE.Group(); world.add(neer); const rig=new THREE.Group(); neer.add(rig); rig.scale.setScalar(0.95);
  const skin=0xF7C59F, overall=0x2E8A57, shirt=0xFFF4E2, boot=0x6B4226;
  const legL=new THREE.Group(), legR=new THREE.Group(); legL.position.set(-0.14,0.42,0); legR.position.set(0.14,0.42,0);
  [legL,legR].forEach(g=>{ const l=M(new THREE.CapsuleGeometry(0.1,0.16,6,12), T(overall)); l.position.y=-0.16; g.add(l); const b=M(new THREE.SphereGeometry(0.13,14,10), T(boot)); b.scale.set(1,0.7,1.3); b.position.set(0,-0.34,0.04); g.add(b); rig.add(g); });
  const body=M(new THREE.CapsuleGeometry(0.29,0.2,8,18), T(shirt)); body.position.y=0.7; rig.add(body);
  const bib=M(new THREE.CapsuleGeometry(0.3,0.08,8,18), T(overall)); bib.position.y=0.6; bib.scale.set(1.03,1,1.03); rig.add(bib);
  const straps=M(new THREE.TorusGeometry(0.3,0.035,6,20,Math.PI), T(overall)); straps.position.set(0,0.78,0); straps.rotation.y=Math.PI/2; rig.add(straps);
  [-0.12,0.12].forEach(x=>{ const b=M(new THREE.SphereGeometry(0.035,8,6), T(C.gold)); b.position.set(x,0.76,0.27); rig.add(b); });
  const pocket=M(RB(0.16,0.1,0.02), T(0x247548)); pocket.position.set(0,0.6,0.31); rig.add(pocket);
  const belt=M(new THREE.TorusGeometry(0.31,0.04,6,24), T(0x6B4226)); belt.rotation.x=Math.PI/2; belt.position.y=0.5; rig.add(belt);
  const armL=new THREE.Group(), armR=new THREE.Group(); armL.position.set(-0.33,0.86,0); armR.position.set(0.33,0.86,0);
  [armL,armR].forEach((g,i)=>{ const a=M(new THREE.CapsuleGeometry(0.08,0.2,6,12), T(shirt)); a.position.y=-0.14; g.add(a); const h=M(new THREE.SphereGeometry(0.09,12,10), T(skin)); h.position.y=-0.32; g.add(h); g.rotation.z=i?0.25:-0.25; rig.add(g); });
  const hammer=new THREE.Group(); hammer.position.set(0,-0.34,0.04); armR.add(hammer);
  { const hd=M(new THREE.CylinderGeometry(0.025,0.025,0.42,6), T(C.wood)); hd.rotation.x=Math.PI/2; hd.position.z=0.17; hammer.add(hd); const hh=M(RB(0.1,0.1,0.22), T(0x7A7F87)); hh.rotation.y=Math.PI/2; hh.position.set(0,0,0.38); hammer.add(hh); }
  const head=new THREE.Group(); head.position.y=1.32; rig.add(head);
  const skull=M(new THREE.SphereGeometry(0.47,40,30), PBR({color:skin, roughness:0.55})); skull.scale.set(1.05,0.97,1); head.add(skull);
  [-1,1].forEach(s=>{ const e=M(new THREE.SphereGeometry(0.09,10,8), T(skin)); e.position.set(s*0.48,-0.02,0); head.add(e); });
  const eyeM=new THREE.MeshStandardMaterial({color:0x1A1412, roughness:0.15}), hiM=new THREE.MeshBasicMaterial({color:0xFFFFFF});
  const eyes=[]; [-1,1].forEach(s=>{ const g=new THREE.Group(); g.position.set(s*0.16,0.02,0.42); const e=new THREE.Mesh(new THREE.SphereGeometry(0.075,14,12), eyeM); e.scale.set(0.9,1.2,0.5); g.add(e); const h=new THREE.Mesh(new THREE.SphereGeometry(0.024,8,6), hiM); h.position.set(0.025,0.04,0.035); g.add(h); head.add(g); eyes.push(g); });
  [-1,1].forEach(s=>{ const b=M(new THREE.CapsuleGeometry(0.018,0.08,4,8), T(0x5B3A22), false, false); b.rotation.z=Math.PI/2+s*0.15; b.position.set(s*0.16,0.17,0.43); head.add(b); });
  const cheekM=new THREE.MeshBasicMaterial({color:0xFF8B7A, transparent:true, opacity:0.55});
  [-1,1].forEach(s=>{ const c=new THREE.Mesh(new THREE.CircleGeometry(0.065,16), cheekM); c.position.set(s*0.27,-0.1,0.39); c.lookAt(new THREE.Vector3(s*0.9,-0.25,1.6)); head.add(c); });
  const nose=M(new THREE.SphereGeometry(0.05,10,8), T(0xEDA97F), false, false); nose.position.set(0,-0.04,0.47); head.add(nose);
  const mouthSmile=new THREE.Mesh(new THREE.TorusGeometry(0.075,0.017,6,16,Math.PI), new THREE.MeshBasicMaterial({color:0x6A2A1E})); mouthSmile.rotation.z=Math.PI; mouthSmile.position.set(0,-0.13,0.44); head.add(mouthSmile);
  const mouthO=new THREE.Mesh(new THREE.CircleGeometry(0.05,16), new THREE.MeshBasicMaterial({color:0x6A2A1E})); mouthO.position.set(0,-0.16,0.445); mouthO.visible=false; head.add(mouthO);
  [-1,1].forEach(s=>{ const h=M(new THREE.SphereGeometry(0.1,10,8), T(0x6B3E22)); h.position.set(s*0.4,0.18,-0.05); h.scale.set(0.8,1,1.2); head.add(h); });
  const helmet=new THREE.Group(); helmet.position.set(0,0.14,-0.03); helmet.rotation.x=-0.12; helmet.scale.setScalar(0.94); head.add(helmet);
  { const dome=M(new THREE.SphereGeometry(0.52,36,18,0,Math.PI*2,0,Math.PI/2), PBR({color:C.gold, roughness:0.3, metalness:0.05})); dome.scale.set(1.03,0.88,1.03); helmet.add(dome);
    const brim=M(new THREE.CylinderGeometry(0.6,0.62,0.05,36), PBR({color:0xF0A21C, roughness:0.32})); brim.position.set(0,0.0,0.06); helmet.add(brim);
    const ridge=M(RB(0.1,0.1,0.9), T(0xF0A21C)); ridge.position.y=0.4; ridge.scale.y=.7; helmet.add(ridge);
    const lampB=M(new THREE.CylinderGeometry(0.07,0.07,0.06,12), T(C.ink)); lampB.rotation.x=Math.PI/2; lampB.position.set(0,0.25,0.47); helmet.add(lampB); }
  const headLampM=new THREE.MeshBasicMaterial({color:0xFFF2C0}); const lens=new THREE.Mesh(new THREE.CircleGeometry(0.05,12), headLampM); lens.position.set(0,0.37,0.505); head.add(lens);
  const headLight=new THREE.PointLight(0xFFE3A0,0,3,2); headLight.position.set(0,0.4,0.7); head.add(headLight);
  const shadowBlob=blob(neer,0,0,0.55,0.03);

  /* idea orb */
  const orbM=PBR({color:0xFFD36E, gradientMap:grad, emissive:0xFFB627, emissiveIntensity:0.7});
  const orb=M(new THREE.IcosahedronGeometry(0.17,1), orbM, false, false); scene.add(orb);
  const orbL=new THREE.PointLight(0xFFB627,0.6,3); orb.add(orbL); const orbGlow=glowSprite(0xFFC247,1.4,0.85); orb.add(orbGlow);

  /* ---------- labels ---------- */
  W.setPlan=function(){ signTex.forEach((t,k)=>{ t.image=signCanvas(ctx.plan().blocks[k]||''); t.needsUpdate=true; }); };
  const fontsReady=document.fonts&&document.fonts.load ? Promise.all([document.fonts.load('40px "Lilita One"'),document.fonts.load('600 20px Figtree')]) : Promise.resolve();
  fontsReady.then(()=>{ W.setPlan(); ckD=-1; drawChecks(0); }).catch(()=>{});
  W.setPlan();

  /* ---------- state ---------- */
  let view=document.querySelector('#heroStage .gl-host')?'hero':'journey', gT=0, g=0, night=0, nightT=0, jumpT=-1, excite=0, wowUntil=0;
  W.setG=v=>{ gT=v; }; W.setView=v=>{ view=v; };
  W.setNight=m=>{ nightT = m==='night'?1:0; }; listeners.push(W.setNight); W.setNight(document.documentElement.getAttribute('data-mode'));
  night=nightT;
  W.react=()=>{ jumpT=0; excite=1; wowUntil=performance.now()+1300; };

  /* ---------- host / sizing ---------- */
  const hosts={hero:document.querySelector('#heroStage .gl-host'), journey:document.querySelector('#jStage .gl-host')};
  let host=null, visible=false;
  function size(){ if(!host) return; const w=host.clientWidth, h=host.clientHeight; if(!w||!h) return; R3.setSize(w,h,false); cam.aspect=w/h; cam.updateProjectionMatrix(); }
  const ratios={hero:0, journey:0};
  const io=new IntersectionObserver(es=>{ es.forEach(e=>{ ratios[e.target.closest('.stage').dataset.view]=e.isIntersecting?e.intersectionRatio:0; });
    const best = ratios.journey>0.05 && ratios.journey>=ratios.hero ? 'journey' : (ratios.hero>0 ? 'hero' : null);
    visible=!!best; if(best && hosts[best]!==host){ host=hosts[best]; host.appendChild(canvas); view=best; firstFrame=true; size(); } if(visible) kick(); }, {threshold:[0,0.05,0.2,0.4,0.6,0.8,1]});
  Object.values(hosts).forEach(h=>{ if(h){ io.observe(h); new ResizeObserver(size).observe(h); } });
  let mx=0,my=0; addEventListener('pointermove',e=>{ mx=e.clientX/innerWidth*2-1; my=e.clientY/innerHeight*2-1; },{passive:true});

  /* ---------- animate ---------- */
  const camP=new THREE.Vector3(), camL=new THREE.Vector3(); let firstFrame=true;
  let perfN=0, perfSum=0, frameN=0; let legPh=0, faceDir=0, prev=new THREE.Vector3(), lastConf=0, wasLaunch=false, blinkAt=0, spT=0;
  const clock=new THREE.Clock(); let running=false;
  function kick(){ if(running||document.hidden) return; running=true; clock.getDelta(); requestAnimationFrame(loop); }
  document.addEventListener('visibilitychange',()=>{ if(!document.hidden && visible) kick(); });
  function loop(){
    if(!visible||document.hidden){ running=false; return; }
    requestAnimationFrame(loop);
    const dt=Math.min(clock.getDelta(),0.05), t=clock.elapsedTime, now=performance.now();
    const target = view==='hero' ? 0 : gT;
    g = (reduce||firstFrame) ? target : lerp(g,target,1-Math.pow(0.002,dt));
    night = reduce ? nightT : lerp(night, nightT, 1-Math.pow(0.05,dt));
    const i=Math.floor(clamp(g,0,5.999)), f=g-i;

    /* lighting day ↔ night */
    windU.value=reduce?0:t; sway.forEach(([c,p])=>{ c.rotation.z=reduce?0:Math.sin(t*1.1+p)*0.035; c.rotation.x=reduce?0:Math.cos(t*0.9+p)*0.02; });
    scene.fog.color.copy(fogDay).lerp(fogNight,night); rim.intensity=lerp(0.5,0.7,night); rim.color.setRGB(lerp(0.85,0.55,night),lerp(0.9,0.62,night),1);
    lampGlows.forEach(gl=>gl.material.opacity=night*0.9); cloudMat.emissiveIntensity=lerp(0.28,0.02,night);
    sun.intensity=lerp(1.7,0.5,night); sun.color.setRGB(lerp(1,0.62,night),lerp(0.94,0.7,night),lerp(0.82,1,night));
    sun.position.set(lerp(7,-6,night),lerp(13,11,night),lerp(6,5,night));
    hemi.intensity=lerp(0.85,0.4,night); hemi.color.setRGB(lerp(1,0.36,night),lerp(1,0.4,night),lerp(1,0.72,night)); hemi.groundColor.setRGB(lerp(0.55,0.12,night),lerp(0.75,0.15,night),lerp(0.42,0.22,night));
    amb.intensity=lerp(0.12,0.08,night);
    lampMats.forEach(m=>m.emissiveIntensity=night*3); lampLights.forEach(L=>L.intensity=night*1.6);
    winMat.emissiveIntensity=night*2.4; headLight.intensity=night*0.9; headLampM.color.setRGB(1,lerp(0.95,0.9,night),lerp(0.75,0.55,night));
    ffMat.opacity=lerp(0.4,0.95,night); ffMat.size=lerp(0.1,0.22,night); ffMat.color.setRGB(1,lerp(1,0.85,night),lerp(0.92,0.5,night)); cloudMat.opacity=lerp(1,0.35,night); cloudMat.color.setRGB(lerp(1,0.55,night),lerp(1,0.58,night),lerp(1,0.8,night));
    { for(let k=0;k<FF;k++){ const b=ffBase[k]; ffPos[k*3]=b[0]+Math.sin(t*0.6+b[3])*0.3; ffPos[k*3+1]=b[1]+Math.sin(t*1.3+b[3]*2)*0.2; ffPos[k*3+2]=b[2]+Math.cos(t*0.5+b[3])*0.3; } ffGeo.attributes.position.needsUpdate=true; }
    clouds.forEach(c=>{ const u=c.userData; const a=u.a+(reduce?0:t*u.sp); c.position.set(Math.cos(a)*u.r, u.y+Math.sin(t*0.4+u.a)*0.12, Math.sin(a)*u.r); c.lookAt(0,c.position.y,0); });

    /* Neer walks the ring */
    const sPos=clamp(i+ss(0.62,1.0,f),0,6);
    const np=pt(sPos); neer.position.x=np.x; neer.position.z=np.z;
    const moved=prev.distanceTo(neer.position); prev.copy(neer.position);
    const walking=moved>0.002 && !firstFrame; legPh+=moved*10;
    const amp=walking?0.75:0;
    legL.rotation.x=lerp(legL.rotation.x,Math.sin(legPh)*amp,.3); legR.rotation.x=lerp(legR.rotation.x,-Math.sin(legPh)*amp,.3);
    const a=ang(sPos);
    const toCam=Math.atan2(cam.position.x-neer.position.x, cam.position.z-neer.position.z);
    const want=walking?Math.atan2(-Math.sin(a),Math.cos(a)):toCam;
    let d=want-faceDir; d=Math.atan2(Math.sin(d),Math.cos(d)); faceDir+=d*(reduce?1:0.14); neer.rotation.y=faceDir;
    let jy=0; if(jumpT>=0){ jumpT+=dt; jy=Math.max(0,Math.sin(jumpT*Math.PI/0.5))*0.6; if(jumpT>1.0) jumpT=-1; }
    rig.position.y=jy+(walking?Math.abs(Math.sin(legPh))*0.07:(reduce?0:Math.sin(t*2.4)*0.02));
    shadowBlob.scale.setScalar(1-jy*0.5);
    head.rotation.y=lerp(head.rotation.y, walking?0:clamp(mx*0.5,-0.6,0.6), .08); head.rotation.x=lerp(head.rotation.x, walking?-0.08:clamp(-0.24+my*0.18,-0.4,0.05), .08);
    head.rotation.z=reduce?0:Math.sin(t*1.7)*0.04;
    const hammering = view==='journey' && i===3 && f<0.6 && !walking;
    const waving = (view==='hero' && Math.sin(t*0.7)>0.55) || (view==='journey' && g>5.1 && !walking);
    armL.rotation.x=lerp(armL.rotation.x, walking?-Math.sin(legPh)*0.7:0, .3);
    if(hammering){ armR.rotation.z=lerp(armR.rotation.z,0.25,.2); const sw=reduce?0:Math.sin(t*9); armR.rotation.x=-1.3+sw*0.9;
      if(sw<-0.92 && spT<=0){ spT=0.3; const p=new THREE.Vector3(); hammer.children[1].getWorldPosition(p); for(let k=0;k<SP;k++){ spPos[k*3]=p.x; spPos[k*3+1]=p.y; spPos[k*3+2]=p.z; spVel[k].set((rnd()-.5)*3, 1.5+rnd()*2.5, (rnd()-.5)*3); } } }
    else if(waving){ armR.rotation.z=lerp(armR.rotation.z,2.6,.15); armR.rotation.x=Math.sin(t*10)*0.35; }
    else { armR.rotation.z=lerp(armR.rotation.z,0.25,.15); armR.rotation.x=lerp(armR.rotation.x, walking?Math.sin(legPh)*0.7:0,.3); }
    spT-=dt; sparkMat.opacity=clamp(spT*4,0,1); if(spT>0){ for(let k=0;k<SP;k++){ spVel[k].y-=9*dt; spPos[k*3]+=spVel[k].x*dt; spPos[k*3+1]+=spVel[k].y*dt; spPos[k*3+2]+=spVel[k].z*dt; } sparkGeo.attributes.position.needsUpdate=true; }
    // face
    const wow=now<wowUntil; mouthO.visible=wow; mouthSmile.visible=!wow; mouthSmile.scale.setScalar(g>4.9||view==='hero'?1.15:1);
    if(!reduce && now>blinkAt){ blinkAt=now+2600+rnd()*2600; }
    const blink=!reduce && blinkAt-now>2450; eyes.forEach(e=>e.scale.y=blink?0.12:(wow?1.25:1));
    excite*=0.97;

    /* orb: above Neer, then into the tower */
    const above=new THREE.Vector3(neer.position.x, 2.35+rig.position.y+(reduce?0:Math.sin(t*2)*0.08), neer.position.z);
    const into=new THREE.Vector3(0,1.3,0); const fly=ss(2.75,3.15,g);
    orb.position.lerpVectors(above,into,fly); orb.position.y+=Math.sin(fly*Math.PI)*1.3;
    const orbS=(1+excite*0.8)*(1-ss(3.1,3.3,g)); orb.scale.setScalar(Math.max(0.001,orbS)); orb.rotation.y=t; orbL.intensity=0.6*orbS+night*0.4*orbS; orbM.emissiveIntensity=0.7+excite;
    s0.userData.bulb.emissiveIntensity=0.5+night*0.8+(view==='hero'?Math.sin(t*3)*0.2:0);

    /* tower build */
    const yaw=Math.atan2(cam.position.x, cam.position.z);
    
    yourSign.scale.setScalar(Math.max(0.001,1-ss(1.6,1.9,g)));
    ghosts.forEach((gh,k)=>{ gh.material.opacity=ss(1.15+k*0.08,1.45+k*0.08,g)*(1-ss(3.2+k*0.14,3.4+k*0.14,g))*0.9; });
    const show=ss(2.2,2.5,g); scaff.visible=show>0.01 && g<5.4; scaff.scale.y=Math.max(0.001,show*(1-ss(5.0,5.3,g)));
    floors.forEach((fl,k)=>{ const b=ss(3.0+k*0.15,3.28+k*0.15,g); fl.scale.setScalar(Math.max(0.001,b)); fl.position.y=fl.userData.y+(1-b)*1.6; });
    const lr=ss(5.0,5.3,g); roof.visible=lr>0.001; roof.position.y=roof.userData.y+(1-lr)*2.6; flag.scale.setScalar(Math.max(0.001,ss(5.25,5.5,g))); flag.position.y=topY+1.0+(roof.visible?0:0);
    if(flag.userData.cloth) flag.userData.cloth.rotation.y=reduce?0:Math.sin(t*4)*0.25;
    glowRing.scale.setScalar(Math.max(0.001,lr)); glowRing.material.color.setHSL(0.11,1,0.6+(reduce?0:Math.sin(t*3)*0.08));
    tower.position.y=lr*0.12+(reduce?0:Math.sin(t*1.5)*0.03*lr);
    drawUI(ss(2.0,2.85,g)); drawChecks(Math.round(clamp((g-4.05)/0.75,0,1)*4));
    checks.forEach((c,k)=>{ const s=ss(4.1+k*0.12,4.3+k*0.12,g)*(1-ss(5.0,5.2,g)); const aa=yaw+(k-2)*0.45; c.position.set(Math.sin(aa)*1.6, 1.2+k*0.42, Math.cos(aa)*1.6); c.scale.setScalar(Math.max(0.001,s*0.5)); });
    growTree.scale.setScalar(Math.max(0.001,ss(5.85,6.5,g)*1.1));
    const isL=view==='journey'&&g>5.2; if(isL&&!wasLaunch&&now-lastConf>1800&&conf.length){ burst(); lastConf=now; } wasLaunch=isL;
    if(confT>=0){ confT+=dt; conf.forEach(c=>{ c.v.y-=6*dt; c.m.position.addScaledVector(c.v,dt); c.m.rotation.x+=c.r.x*dt; c.m.rotation.y+=c.r.y*dt; if(c.m.position.y<0.06){ c.m.position.y=0.06; c.v.set(0,0,0);} }); if(confT>4.5){ confT=-1; conf.forEach(c=>c.m.visible=false); } }

    /* camera */
    let pos, look;
    if(view==='hero'){
      const ca=START+(reduce?0:Math.sin(t*0.12)*0.35)+mx*0.12;
      const dist=cam.aspect<1?23:19, h=cam.aspect<1?12:10.5, wideDesk=innerWidth>980;
      look=new THREE.Vector3(wideDesk?1.4:0, cam.aspect<1?-0.4:-0.6, 0); pos=new THREE.Vector3(Math.cos(ca)*dist, h-my*0.4, Math.sin(ca)*dist);
    } else {
      const SC=[[10.5,6.4,0.3,0.12],[12,7.6,0.5,0.3],[12,7.6,0.5,0.32],[13.2,8.4,0.68,0.36],[13.2,8.4,0.62,0.36],[15,9.4,0.85,0.3],[14.2,9,0.68,0.36]];
      const sc=SC[i], sn=SC[Math.min(i+1,6)], k2=ss(0.55,1,f), wide=cam.aspect<1?1.35:1;
      const dist=lerp(sc[0],sn[0],k2)*wide, h=lerp(sc[1],sn[1],k2)*(cam.aspect<1?1.15:1), w=lerp(sc[2],sn[2],k2), side=lerp(sc[3],sn[3],k2);
      look=new THREE.Vector3(neer.position.x*(1-w), lerp(0.8,1.4,w), neer.position.z*(1-w));
      const ca=ang(sPos)+side; pos=new THREE.Vector3(look.x+Math.cos(ca)*dist, h, look.z+Math.sin(ca)*dist);
      pos.x+=mx*0.25; pos.y-=my*0.15;
    }
    const kk=(reduce||firstFrame)?1:1-Math.pow(0.02,dt);
    camP.lerp(pos,kk); camL.lerp(look,kk); if(firstFrame){ camP.copy(pos); camL.copy(look); }
    cam.position.copy(camP); cam.lookAt(camL);
    firstFrame=false;
    perfN++; perfSum+=dt; if(perfN===90){ const avg=perfSum/90; perfN=0; perfSum=0;
      if(avg>0.026){ if(R3.getPixelRatio()>1){ R3.setPixelRatio(1); size(); } else if(grass.count>grass.userData.full*0.45){ grass.count=Math.floor(grass.userData.full*0.45); } else if(R3.shadowMap.autoUpdate){ R3.shadowMap.autoUpdate=false; } } }
    if(!R3.shadowMap.autoUpdate && (frameN++%3===0)) R3.shadowMap.needsUpdate=true;
    R3.render(scene,cam);
  }

}
