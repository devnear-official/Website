// DevNear hero "build console" — a 3D glass console that switches between Web, App, AI, Cloud and IoT.
// Started by src/features/home/components/HeroConsole.tsx (lazy), markup in src/features/home/sections/Hero.tsx.
//
// What it does
// - technologies for the selected type float around the panels with an icon (lists + icons in src/content/hero.ts)
// - picker tabs + labels under the orbiting 3D elements select a type; clicking a 3D element works too
// - auto-tour: shows the next type every HERO_AUTO_MS until the visitor picks one (resumes after HERO_IDLE_RESUME_MS idle)
// - mouse parallax, scroll hand-off (panels lift apart, gold lines flow into the Stats cards)
// - follows day/night through the "dn:mode" event (src/lib/mode.ts)
// - a visitor's pick fires window event "dn:pick" ({ kind, idea? }) so the planner and the journey can use it
// - pauses when off-screen, lowers resolution on slow devices, respects reduced motion
import * as THREE from 'three';
import { HERO_TYPES as TYPES, HERO_AUTO_MS as AUTO_MS, HERO_IDLE_RESUME_MS as IDLE_RESUME, TECH_ICON } from '@/content/hero';

const LABEL =
  'pointer-events-auto absolute left-0 top-0 inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-solid border-line-2 bg-[color-mix(in_srgb,var(--surface)_78%,transparent)] py-1 pl-2 pr-2.5 font-mono text-[12px] font-semibold leading-[normal] text-ink backdrop-blur-[8px] transition-[background-color,border-color,color,opacity] duration-300 will-change-transform hover:border-gold aria-pressed:border-gold aria-pressed:bg-gold aria-pressed:text-gold-ink [&>i]:h-[7px] [&>i]:w-[7px] [&>i]:rounded-full [&>i]:bg-muted aria-pressed:[&>i]:bg-gold-ink';
const FALLBACK = 'absolute right-[8%] top-[40%] z-[2] font-mono text-[13px] text-muted';

export function initHeroConsole() {
const $ = (id) => document.getElementById(id);
const hero = $('hcHero'), canvas = $('hcCanvas'), stageEl = $('hcStage'), labelsEl = $('hcLabels');
if (!hero || !canvas) return () => {};
const ac = new AbortController();
const on = (t, ev, fn, o) => t.addEventListener(ev, fn, { ...(o || {}), signal: ac.signal });
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;
let mode = root.getAttribute('data-mode') === 'night' ? 'night' : 'day';
let raf = 0, dead = false, renderer = null, io = null;

/* ================= picker ================= */
const tabs = [...$('hcTabs').querySelectorAll('button[data-i]')];
tabs.forEach((b) => on(b, 'click', () => select(+b.dataset.i, true)));
labelsEl.innerHTML = '';
const labels = TYPES.map((t, i) => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = LABEL; b.innerHTML = '<i></i>' + t.label.toLowerCase();
  b.setAttribute('aria-pressed', String(i === 0)); b.setAttribute('aria-label', 'Show ' + t.title);
  on(b, 'click', () => select(i, true));
  labelsEl.appendChild(b); return b;
});
let cur = 0, userPicked = false, lastUser = 0, autoT = 0, paused = false;
const autoTag = $('hcAuto'), autoDot = autoTag.firstElementChild, autoTxt = autoTag.lastElementChild;
let onSelect = null;
function select(i, byUser, idea) {
  if (byUser) { userPicked = true; lastUser = performance.now(); }
  autoT = 0;
  if (byUser) window.dispatchEvent(new CustomEvent('dn:pick', { detail: { kind: TYPES[i].k, idea } }));
  if (i === cur && !byUser) return;
  cur = i;
  tabs.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
  labels.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
  const t = TYPES[i];
  $('hcInfoTitle').textContent = t.title; $('hcInfoText').textContent = t.text;
  $('hcInfoStack').textContent = t.stack; $('hcInfoTime').textContent = t.time;
  if (onSelect) onSelect(i);
}
['hcPicker', 'hcStage'].forEach((id) => { const el = $(id); on(el, 'pointerenter', () => (paused = true)); on(el, 'pointerleave', () => (paused = false)); });
on($('hcAsk'), 'submit', (e) => {
  e.preventDefault();
  const input = $('hcIdea'), raw = input.value.trim(), v = raw.toLowerCase();
  if (!v) { input.focus(); return; }
  const guess = /app|android|ios|phone|mobile/.test(v) ? 1 : /\bai\b|chat|bot|automat/.test(v) ? 2 : /cloud|server|host|backup/.test(v) ? 3 : /iot|sensor|device|machine|gate|temperature/.test(v) ? 4 : 0;
  select(guess, true, raw);
});
function tickAuto(dt) {
  if (userPicked && performance.now() - lastUser > IDLE_RESUME) userPicked = false;
  const running = !userPicked && !paused && !reduce;
  autoDot.style.background = running ? 'var(--grass)' : 'var(--muted)';
  autoTxt.textContent = running ? 'auto-tour' : userPicked ? 'your pick' : 'paused';
  if (running) { autoT += dt; if (autoT >= AUTO_MS) select((cur + 1) % TYPES.length, false); }
  tabs.forEach((b, k) => { b.querySelector('[data-bar]').style.width = k === cur && running ? (autoT / AUTO_MS) * 100 + '%' : k === cur ? '100%' : '0'; });
}

/* ================= scroll: hint + gold lines into the Stats cards ================= */
const hint = $('hcHint');
const flowPaths = [...document.querySelectorAll('#statFlow path')];
flowPaths.forEach((p) => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; p.dataset.l = L; });
const statEls = [...document.querySelectorAll('[data-stat]')];
function heroProgress() { const r = hero.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / (r.height * 0.7))); }
function onScroll() {
  const p = heroProgress(), q = Math.min(1, Math.max(0, (p - 0.15) / 0.55));
  flowPaths.forEach((f) => (f.style.strokeDashoffset = f.dataset.l * (1 - q)));
  statEls.forEach((s) => s.style.setProperty('--lit', q > 0.92 ? 1 : 0));
  if (hint) hint.style.opacity = String(Math.max(0, 1 - p * 4));
}
on(window, 'scroll', onScroll, { passive: true }); onScroll();

/* ================= labels sit over the stage ================= */
let copyRight = 0;
function placeLabels() {
  const cp = $('hcCopy').getBoundingClientRect(); copyRight = cp.right + 12;
  labelsEl.style.top = stageEl.offsetTop + 'px'; labelsEl.style.height = stageEl.offsetHeight + 'px';
}
placeLabels();

function cleanup() {
  dead = true; cancelAnimationFrame(raf); ac.abort(); if (io) io.disconnect();
  labelsEl.innerHTML = '';
  if (renderer) { renderer.dispose(); renderer.forceContextLoss(); }
}
function loop2D() { let last = performance.now(); const f = (now) => { if (dead) return; tickAuto(now - last); last = now; raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); }
function fallback() { const p = document.createElement('p'); p.className = FALLBACK; p.textContent = '3D preview needs WebGL. Everything else works.'; hero.appendChild(p); }

/* ================= three.js scene ================= */
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' }); }
catch (e) { fallback(); loop2D(); return cleanup; }
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);
const world = new THREE.Group(); scene.add(world);

/* ---------- theme palettes for 3D + canvas UI ---------- */
const PAL={
  night:{bg:0x0A0E1A, fog:0x0A0E1A, slab:0x141B2B, slabTop:0x1A2234, floor:0x0A0E19, grid:'rgba(255,194,71,0.10)', gold:0xFFC247, glow:'255,178,48', green:0x4CC982, deco:0x232C43, item:0x1E283E,
         glass:'rgba(14,20,36,0.62)', sheen:'rgba(255,255,255,0.06)', edge:'rgba(255,194,71,0.95)', ink:'#F5F2E9', dim:'#8590A8', soft:'rgba(255,255,255,0.07)', card:'rgba(255,255,255,0.05)', goldC:'#FFC247', greenC:'#4CC982', clay:'#FF7A57', inkOnGold:'#1E1404', hemi:[0x8090c0,0x05070d,.55], key:.9},
  day:  {bg:0xFBFBF7, fog:0xFBFBF7, slab:0xE6E9E0, slabTop:0xF3F5EE, floor:0xEEF0E8, grid:'rgba(154,97,0,0.10)', gold:0xFFB627, glow:'255,170,30', green:0x23894D, deco:0xD9DED2, item:0x2E3A33,
         glass:'rgba(255,255,255,0.80)', sheen:'rgba(255,255,255,0.6)', edge:'rgba(232,150,10,0.95)', ink:'#15201A', dim:'#646E66', soft:'rgba(21,32,26,0.06)', card:'rgba(21,32,26,0.035)', goldC:'#E69A0A', greenC:'#23894D', clay:'#D4522E', inkOnGold:'#1E1404', hemi:[0xffffff,0xc9cfbf,.95], key:1.15}
};
let T=PAL[mode];

/* ---------- lights ---------- */
const hemi=new THREE.HemisphereLight(0xffffff,0x000000,.6); scene.add(hemi);
const key=new THREE.DirectionalLight(0xffffff,1); key.position.set(4,9,6); scene.add(key);
const under=new THREE.PointLight(0xffb030,1.4,9,2); under.position.set(0,1.4,1.2); scene.add(under);

/* ---------- helpers ---------- */
function canvasTex(w,h){ const c=document.createElement('canvas'); c.width=w; c.height=h; const t=new THREE.CanvasTexture(c); t.encoding=THREE.sRGBEncoding; t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy()); return {c,ctx:c.getContext('2d'),t}; }
function radialTex(rgb, soft){ const {c,ctx,t}=canvasTex(256,256); const g=ctx.createRadialGradient(128,128,0,128,128,128); g.addColorStop(0,'rgba('+rgb+',1)'); g.addColorStop(soft||.35,'rgba('+rgb+',.35)'); g.addColorStop(1,'rgba('+rgb+',0)'); ctx.fillStyle=g; ctx.fillRect(0,0,256,256); t.needsUpdate=true; return t; }
function roundedSlab(w,d,h,r){
  const s=new THREE.Shape(); const x=-w/2,y=-d/2;
  s.moveTo(x+r,y); s.lineTo(x+w-r,y); s.quadraticCurveTo(x+w,y,x+w,y+r); s.lineTo(x+w,y+d-r); s.quadraticCurveTo(x+w,y+d,x+w-r,y+d); s.lineTo(x+r,y+d); s.quadraticCurveTo(x,y+d,x,y+d-r); s.lineTo(x,y+r); s.quadraticCurveTo(x,y,x+r,y);
  const g=new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelThickness:.02,bevelSize:.02,bevelSegments:2,curveSegments:6});
  g.rotateX(-Math.PI/2); return g;
}

/* ---------- floor + grid ---------- */
const gridTex=(()=>{ const {c,ctx,t}=canvasTex(256,256); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(26,26); t.userData={draw(){ ctx.clearRect(0,0,256,256); ctx.fillStyle=T.grid; ctx.fillRect(0,0,256,1.6); ctx.fillRect(0,0,1.6,256); ctx.fillRect(126,126,4,4); t.needsUpdate=true; }}; return t; })();
const floorMat=new THREE.MeshStandardMaterial({color:T.floor,roughness:.55,metalness:.3});
const floor=new THREE.Mesh(new THREE.PlaneGeometry(80,80),floorMat); floor.rotation.x=-Math.PI/2; world.add(floor);
const gridMat=new THREE.MeshBasicMaterial({map:gridTex,transparent:true,depthWrite:false});
const grid=new THREE.Mesh(new THREE.PlaneGeometry(80,80),gridMat); grid.rotation.x=-Math.PI/2; grid.position.y=.003; world.add(grid);
const floorGlow=new THREE.Mesh(new THREE.PlaneGeometry(13,9),new THREE.MeshBasicMaterial({map:radialTex('255,178,48',.25),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.55,toneMapped:false}));
floorGlow.rotation.x=-Math.PI/2; floorGlow.position.y=.01; world.add(floorGlow);

/* ---------- stepped platform with glowing edges ---------- */
const slabMat=new THREE.MeshStandardMaterial({color:T.slab,roughness:.42,metalness:.55});
const slabTopMat=new THREE.MeshStandardMaterial({color:T.slabTop,roughness:.38,metalness:.5});
const goldLineMat=new THREE.MeshBasicMaterial({color:T.gold,toneMapped:false});
const tiers=[[7.6,4.8,.34,0],[5.7,3.5,.3,.34],[3.9,2.3,.26,.64]];
tiers.forEach(([w,d,h,y],k)=>{
  const m=new THREE.Mesh(roundedSlab(w,d,h,.12),k===2?slabTopMat:slabMat); m.position.y=y; world.add(m);
  // glow strip along front edge + one side, like light leaking from inside
  const front=new THREE.Mesh(new THREE.BoxGeometry(w*(k===0?.42:.62),.028,.03),goldLineMat); front.position.set(k===0?-w*.18:w*.05,y+h*.55,d/2+.025); world.add(front);
  const side=new THREE.Mesh(new THREE.BoxGeometry(.03,.028,d*.55),goldLineMat); side.position.set(w/2+.025,y+h*.55,d*.08); world.add(side);
});
const topY=.9;
// inset light seam on the top slab
const seam=new THREE.Mesh(new THREE.BoxGeometry(2.8,.012,.035),goldLineMat); seam.position.set(0,topY+.02,.65); world.add(seam);

// hub box with blinking LEDs (front right), like the reference
const hub=new THREE.Group(); world.add(hub); hub.position.set(2.15,0,3.1);
hub.add(Object.assign(new THREE.Mesh(roundedSlab(1.2,.9,.42,.06),slabMat),{}));
const ledMat=[]; for(let r=0;r<2;r++) for(let q=0;q<3;q++){ const lm=new THREE.MeshBasicMaterial({color:T.gold,toneMapped:false}); ledMat.push(lm); const led=new THREE.Mesh(new THREE.BoxGeometry(.08,.06,.02),lm); led.position.set(-.28+q*.28,.13+r*.16,.46); hub.add(led); }
const cable=new THREE.Mesh(new THREE.BoxGeometry(.04,.02,1.3),goldLineMat); cable.position.set(2.15,.02,2.05); world.add(cable);

// distant deco: light bars and quiet consoles
const decoMat=new THREE.MeshStandardMaterial({color:T.deco,roughness:.6,metalness:.3});
[[8.8,3.4,-10,2.6],[11.5,1.6,-7,1.8]].forEach(([x,y,z,w])=>{ const b=new THREE.Mesh(new THREE.BoxGeometry(w,.07,.05),goldLineMat); b.position.set(x,y,z); world.add(b); });
[[7.5,0,-5.5],[-3.6,0,-7.5]].forEach(([x,y,z],k)=>{ const m=new THREE.Mesh(roundedSlab(2.2+k*.4,1.4,.5+k*.15,.06),decoMat); m.position.set(x,y,z); world.add(m); const l=new THREE.Mesh(new THREE.BoxGeometry(1.4,.02,.02),goldLineMat); l.position.set(x,.5+k*.15+.03,z+.71); world.add(l); });
const vbar=new THREE.Mesh(new THREE.BoxGeometry(.05,2.6,.05),goldLineMat); vbar.position.set(6.4,1.3,-4.2); world.add(vbar);

/* ---------- glass panels (the big digital object) ---------- */
const console3D=new THREE.Group(); world.add(console3D);
const glowTex=(()=>{ const {c,ctx,t}=canvasTex(512,512); ctx.shadowColor='rgba(255,180,40,1)'; ctx.shadowBlur=46; ctx.strokeStyle='rgba(255,190,60,1)'; ctx.lineWidth=10; const r=40; ctx.beginPath(); ctx.roundRect(60,60,392,392,r); ctx.stroke(); ctx.stroke(); t.needsUpdate=true; return t; })();
const PANELS=[];
for(let i=0;i<4;i++){
  const tex=canvasTex(900,560);
  const mat=new THREE.MeshBasicMaterial({map:tex.t,transparent:true,side:THREE.DoubleSide,depthWrite:false,toneMapped:false});
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(1,1),mat);
  const glow=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:glowTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.42,toneMapped:false}));
  glow.position.z=-.01; glow.scale.set(1.28,1.28,1);
  const g=new THREE.Group(); g.add(glow); g.add(mesh); g.renderOrder=10-i; mesh.renderOrder=10-i; glow.renderOrder=10-i;
  console3D.add(g);
  PANELS.push({g,mesh,glow,tex,cur:null,from:null,to:null,t:1,delay:i*110,swapped:true,mode:-1});
}
// layouts: [x,y,z,w,h,rotY]
const L={
  web:  [[0,2.75,.55,3.7,2.3,0],[.45,3.25,-.25,3.3,2.05,0],[-2.35,2.95,-.45,1.35,2.0,.28],[2.4,3.55,-.6,1.7,1.05,-.26]],
  app:  [[0,2.62,.6,1.2,2.4,0],[-1.45,2.5,.1,1.08,2.16,.32],[1.45,2.5,.1,1.08,2.16,-.32],[0,3.35,-.75,2.9,1.85,0]],
  ai:   [[-.95,2.7,.55,2.0,2.35,.06],[1.05,2.95,0,2.6,1.85,-.06],[2.55,3.95,-.5,1.4,.78,-.22],[-2.55,3.85,-.55,1.35,.86,.22]],
  cloud:[[-.2,1.75,.5,3.3,.82,0],[-.2,2.75,.3,3.3,.82,0],[-.2,3.75,.1,3.3,.82,0],[2.45,2.8,-.35,1.45,2.15,-.2]],
  iot:  [[0,2.75,.6,2.8,1.75,0],[-2.2,2.35,0,1.2,1.25,.32],[2.2,2.35,0,1.2,1.25,-.32],[0,4.05,-.55,2.3,.66,0]],
};

/* ---------- canvas UI drawing ---------- */
const FB="'Figtree','Segoe UI',sans-serif", FM="'JetBrains Mono',Menlo,monospace", FD="'Bricolage Grotesque','Trebuchet MS',sans-serif", FBN="'Noto Sans Bengali','Figtree',sans-serif";
function rr(c,x,y,w,h,r){ c.beginPath(); c.roundRect(x,y,w,h,r); }
function txt(c,s,x,y,size,color,weight,font,align){ c.font=(weight||500)+' '+size+'px '+(font||FB); c.fillStyle=color; c.textAlign=align||'left'; c.textBaseline='middle'; c.fillText(s,x,y); }
function box(c,x,y,w,h,r,fill,stroke){ rr(c,x,y,w,h,r); if(fill){c.fillStyle=fill;c.fill();} if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke();} }
function frame(c,W,H){
  c.clearRect(0,0,W,H);
  const r=Math.min(W,H)*.05;
  rr(c,4,4,W-8,H-8,r); c.fillStyle=T.glass; c.fill();
  const g=c.createLinearGradient(0,0,W*.3,H); g.addColorStop(0,T.sheen); g.addColorStop(.35,'rgba(255,255,255,0)'); c.fillStyle=g; c.fill();
  c.lineWidth=3.5; c.strokeStyle=T.edge; c.stroke();
}
function bar(c,x,y,w,h,col){ box(c,x,y,w,h,h/2,col); }
function dots(c,x,y,n,gap,r,col){ for(let k=0;k<n;k++){ c.beginPath(); c.arc(x+k*gap,y,r,0,7); c.fillStyle=col; c.fill(); } }
function check(c,x,y,s,col){ c.strokeStyle=col; c.lineWidth=s*.18; c.lineCap='round'; c.beginPath(); c.moveTo(x-s*.35,y); c.lineTo(x-s*.08,y+s*.28); c.lineTo(x+s*.4,y-s*.3); c.stroke(); }
function spark(c,x,y,w,h,pts,col,fill){ c.beginPath(); pts.forEach((v,k)=>{ const px=x+k/(pts.length-1)*w, py=y+h-v*h; k?c.lineTo(px,py):c.moveTo(px,py); }); c.strokeStyle=col; c.lineWidth=3; c.lineJoin='round'; c.stroke(); if(fill){ c.lineTo(x+w,y+h); c.lineTo(x,y+h); c.closePath(); const g=c.createLinearGradient(0,y,0,y+h); g.addColorStop(0,fill); g.addColorStop(1,'rgba(0,0,0,0)'); c.fillStyle=g; c.fill(); } }
function ring(c,x,y,r,v,col,label){ c.lineWidth=r*.2; c.strokeStyle=T.soft; c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); c.strokeStyle=col; c.lineCap='round'; c.beginPath(); c.arc(x,y,r,-Math.PI/2,-Math.PI/2+Math.PI*2*v/100); c.stroke(); txt(c,String(v),x,y,r*.75,T.ink,700,FD,'center'); if(label) txt(c,label,x,y+r*1.7,r*.42,T.dim,500,FM,'center'); }

const DRAW={
 web:[
  (c,W,H,t)=>{ frame(c,W,H);
    dots(c,34,32,3,18,5.5,T.dim); box(c,110,18,330,28,14,T.card); txt(c,'shopnear.com.bd',128,32,15,T.dim,500,FM);
    box(c,W-150,18,118,28,8,T.goldC); txt(c,'Order now',W-91,32,14,T.inkOnGold,700,FB,'center');
    txt(c,'Fresh groceries,',36,104,46,T.ink,800,FD); txt(c,'at your door in 2 hrs.',36,154,46,T.ink,800,FD);
    bar(c,36,196,300,10,T.soft); bar(c,36,216,220,10,T.soft);
    box(c,36,246,150,44,12,T.goldC); txt(c,'Shop now →',111,268,17,T.inkOnGold,700,FB,'center'); box(c,198,246,150,44,12,null,T.edge); txt(c,'Pay with bKash',273,268,15,T.ink,600,FB,'center');
    const items=[['Rice 5kg','৳ 420'],['Eggs ×12','৳ 165'],['Milk 1L','৳ 95'],['Mango 1kg','৳ 180']];
    items.forEach(([n,p],k)=>{ const x=W-410+(k%2)*196, y=80+Math.floor(k/2)*150; box(c,x,y,182,136,16,T.card); box(c,x+14,y+14,154,62,10,T.soft); txt(c,n,x+16,y+96,16,T.ink,600); txt(c,p,x+16,y+118,15,T.goldC,700,FM); });
    [['Orders today','128'],['Delivered','97%'],['Avg. time','1h 42m']].forEach(([a,b],k)=>{ const x=36+k*210; box(c,x,H-110,196,74,14,T.card); txt(c,a,x+16,H-88,14,T.dim,500,FM); txt(c,b,x+16,H-58,26,T.ink,800,FD); });
    const tt=(t/600)%1; box(c,W-410,H-110,374,74,14,T.card); spark(c,W-396,H-104,346,60,[.2,.35,.3,.55,.48,.7,.62,.85,.8,.95].map((v,k)=>v*(.85+.15*Math.sin(t/700+k))),T.greenC,'rgba(76,201,130,.25)');
  },
  (c,W,H)=>{ frame(c,W,H); box(c,24,24,150,H-48,14,T.card); for(let k=0;k<6;k++) bar(c,44,64+k*44,100-(k%3)*20,10,k===1?T.goldC:T.soft);
    txt(c,'Admin · Orders',200,52,20,T.ink,700,FD); for(let r=0;r<6;r++){ box(c,200,82+r*58,W-230,46,10,T.card); bar(c,220,100+r*58,120,10,T.soft); box(c,W-140,93+r*58,90,24,12,r%3?'rgba(76,201,130,.25)':'rgba(255,194,71,.25)'); } },
  (c,W,H)=>{ frame(c,W,H); txt(c,'My orders',30,44,26,T.ink,800,FD);
    [['#2041','On the way',T.goldC],['#2038','Delivered',T.greenC],['#2033','Delivered',T.greenC],['#2029','Delivered',T.greenC],['#2021','Refunded',T.clay]].forEach(([n,s,col],k)=>{ const y=84+k*92; box(c,24,y,W-48,78,14,T.card); txt(c,n,44,y+26,18,T.ink,700,FM); txt(c,s,44,y+54,16,col,600); bar(c,W-130,y+32,80,12,T.soft); }); },
  (c,W,H)=>{ frame(c,W,H); txt(c,'Lighthouse · mobile',30,40,20,T.ink,700,FD); [['98','Perf'],['100','A11y'],['95','SEO']].forEach(([v,l],k)=>ring(c,110+k*(W-220)/2,H/2+10,58,+v,T.greenC,l)); }
 ],
 app:[
  (c,W,H,t)=>{ frame(c,W,H); txt(c,'9:41',36,40,18,T.ink,700,FM); bar(c,W-110,34,70,12,T.soft);
    txt(c,'Good evening,',36,100,22,T.dim,500); txt(c,'Rafi',36,136,40,T.ink,800,FD);
    box(c,30,172,W-60,150,22,T.goldC); txt(c,'Fees collected · Oct',54,206,17,T.inkOnGold,600); txt(c,'৳ 1,24,500',54,252,40,T.inkOnGold,800,FD); bar(c,54,290,W-108,10,'rgba(30,20,4,.2)'); bar(c,54,290,(W-108)*(.72+.04*Math.sin(t/900)),10,T.inkOnGold);
    [['Nusrat','Paid · bKash',true],['Tanvir','Paid · Nagad',true],['Mim','Due · reminder sent',false],['Arif','Paid · card',true]].forEach(([n,s,ok],k)=>{ const y=350+k*96; box(c,30,y,W-60,82,18,T.card); c.beginPath(); c.arc(76,y+41,22,0,7); c.fillStyle=T.soft; c.fill(); txt(c,n,112,y+30,19,T.ink,700); txt(c,s,112,y+56,15,ok?T.greenC:T.goldC,600); if(ok) check(c,W-74,y+41,24,T.greenC); });
    box(c,30,H-92,W-60,64,22,T.card); for(let k=0;k<4;k++){ c.beginPath(); c.arc(80+k*(W-160)/3,H-60,9,0,7); c.fillStyle=k===0?T.goldC:T.dim; c.fill(); } },
  (c,W,H,t)=>{ frame(c,W,H); txt(c,'Verify phone',36,90,32,T.ink,800,FD); txt(c,'Code sent to 01•••••482',36,130,17,T.dim,500);
    const code='4 8 2 1 7 3'.split(' '); const n=Math.floor(t/350)%8; for(let k=0;k<6;k++){ const x=36+k*((W-72-50)/6+10); box(c,x,170,(W-72-50)/6,76,14,T.card,k<n?T.edge:null); if(k<n) txt(c,code[k],x+(W-72-50)/12,208,30,T.ink,700,FM,'center'); }
    box(c,36,280,W-72,64,16,T.goldC); txt(c,'Continue',W/2,312,20,T.inkOnGold,700,FB,'center'); txt(c,'Resend in 0:24',W/2,380,16,T.dim,500,FM,'center'); },
  (c,W,H,t)=>{ frame(c,W,H); box(c,24,24,W-48,H*.56,20,T.card);
    c.strokeStyle=T.soft; c.lineWidth=2; for(let k=1;k<6;k++){ c.beginPath(); c.moveTo(24,24+k*H*.56/6); c.lineTo(W-24,24+k*H*.56/6); c.stroke(); }
    c.strokeStyle=T.goldC; c.lineWidth=6; c.setLineDash([2,12]); c.lineCap='round'; c.beginPath(); c.moveTo(70,H*.5); c.bezierCurveTo(W*.3,H*.15,W*.6,H*.5,W-80,H*.14); c.stroke(); c.setLineDash([]);
    const p=(t/3000)%1; const px=70+(W-150)*p, py=H*.5-(H*.36)*Math.pow(p,1.1); c.beginPath(); c.arc(px,py,13,0,7); c.fillStyle=T.greenC; c.fill();
    txt(c,'Rider is 5 min away',36,H*.66,24,T.ink,800,FD); txt(c,'Order #2041 · Dhanmondi',36,H*.66+36,16,T.dim,500,FM); box(c,36,H-110,W-72,62,16,null,T.edge); txt(c,'Call rider',W/2,H-79,18,T.ink,700,FB,'center'); },
  (c,W,H)=>{ frame(c,W,H); txt(c,'Release v1.2',34,48,26,T.ink,800,FD); txt(c,'Play Store  ·  App Store',34,84,16,T.dim,500,FM);
    [['Android build','100%',1],['iOS build','100%',1],['Store review','in review',.7]].forEach(([a,b,v],k)=>{ const y=128+k*60; txt(c,a,34,y,17,T.ink,600); txt(c,b,W-34,y,15,v<1?T.goldC:T.greenC,600,FM,'right'); bar(c,34,y+20,W-68,9,T.soft); bar(c,34,y+20,(W-68)*v,9,v<1?T.goldC:T.greenC); }); }
 ],
 ai:[
  (c,W,H,t)=>{ frame(c,W,H); c.beginPath(); c.arc(54,48,18,0,7); c.fillStyle=T.goldC; c.fill(); txt(c,'N',54,49,18,T.inkOnGold,800,FD,'center'); txt(c,'Neer AI',84,40,19,T.ink,700); txt(c,'● online · replies in Bangla & English',84,62,13,T.greenC,600,FM);
    const msg=(y,s,me,font,w)=>{ c.font='500 18px '+(font||FB); const tw=Math.min(W-120,c.measureText(s).width+36); const x=me?W-30-tw:30; box(c,x,y,tw,46,16,me?T.goldC:T.card); txt(c,s,x+18,y+23,18,me?T.inkOnGold:T.ink,500,font); };
    msg(98,'আমার অর্ডার কোথায়?',true,FBN); msg(158,'Order #2041 left Dhaka at 3:10 PM.',false); msg(212,'It arrives tomorrow before 1 PM.',false); msg(272,'Can I pay on delivery?',true); msg(332,'Yes — cash or bKash at the door.',false);
    const k=Math.floor(t/300)%4; box(c,30,H-140,90,40,16,T.card); for(let d=0;d<3;d++){ c.beginPath(); c.arc(56+d*20,H-120,5,0,7); c.fillStyle=d<k?T.goldC:T.dim; c.fill(); }
    box(c,24,H-80,W-48,56,16,null,T.edge); txt(c,'Ask anything…',44,H-52,17,T.dim,500); },
  (c,W,H,t)=>{ frame(c,W,H); txt(c,'workflow: new order',30,40,17,T.dim,600,FM);
    const N=[['New order',70,110],['Check stock',W/2-80,110],['bKash paid?',W-230,110],['Book courier',W/2-80,H-130],['SMS customer',W-230,H-130]];
    const E=[[0,1],[1,2],[2,4],[2,3]]; c.lineWidth=3; E.forEach(([a,b])=>{ const A=N[a],B=N[b]; c.strokeStyle=T.edge; c.beginPath(); c.moveTo(A[1]+160,A[2]+28); c.bezierCurveTo(A[1]+220,A[2]+28,B[1]-60,B[2]+28,B[1],B[2]+28); c.stroke(); });
    N.forEach(([s,x,y],k)=>{ box(c,x,y,160,56,14,k===2?T.goldC:T.card,k===2?null:T.edge); txt(c,s,x+80,y+28,16,k===2?T.inkOnGold:T.ink,700,FB,'center'); });
    const p=(t/1600)%1; const e=E[Math.floor(p*4)%4], q=(p*4)%1, A=N[e[0]],B=N[e[1]]; const x=A[1]+160+(B[1]-A[1]-160)*q, y=A[2]+28+(B[2]-A[2])*q; c.beginPath(); c.arc(x,y,9,0,7); c.fillStyle=T.greenC; c.fill(); },
  (c,W,H)=>{ frame(c,W,H); txt(c,'Saved this month',28,44,16,T.dim,600,FM); txt(c,'32 hrs',28,H-58,54,T.goldC,800,FD); },
  (c,W,H,t)=>{ frame(c,W,H); txt(c,'> automate fee reminders',26,52,16,T.ink,600,FM); txt(c,'✓ 214 SMS scheduled',26,96,15,T.greenC,600,FM); if(Math.floor(t/500)%2) box(c,26,H-46,12,22,2,T.goldC); }
 ],
 cloud:[0,1,2].map(k=>(c,W,H,t)=>{ frame(c,W,H); const names=[['db-01','PostgreSQL · backups every 4h'],['api-01','Node.js · 3 replicas'],['web-01','Next.js · edge cache']][k];
    for(let d=0;d<4;d++){ c.beginPath(); c.arc(40+d*22,H/2,6,0,7); c.fillStyle=(d+Math.floor(t/400+k))%4===0?T.goldC:T.greenC; c.fill(); }
    txt(c,names[0],140,H/2-14,24,T.ink,700,FM); txt(c,names[1],140,H/2+16,15,T.dim,500,FM);
    const v=[.42,.63,.28][k]+.08*Math.sin(t/800+k); txt(c,'CPU',W-330,H/2-14,14,T.dim,500,FM); bar(c,W-330,H/2+6,170,10,T.soft); bar(c,W-330,H/2+6,170*v,10,T.goldC);
    box(c,W-136,H/2-18,104,36,18,'rgba(76,201,130,.18)'); txt(c,'healthy',W-84,H/2,15,T.greenC,700,FM,'center'); }).concat([
  (c,W,H,t)=>{ frame(c,W,H); txt(c,'Uptime · 30 days',30,44,16,T.dim,600,FM); txt(c,'99.98%',30,100,48,T.ink,800,FD);
    for(let k=0;k<30;k++){ const x=30+k*((W-60)/30); box(c,x,140,(W-60)/30-4,70,3,k===17?T.goldC:T.greenC); }
    [['Backup','2h ago'],['SSL','active'],['Region','Singapore'],['Deploys','47 / mo']].forEach(([a,b],k)=>{ const y=250+k*58; txt(c,a,30,y,17,T.dim,500); txt(c,b,W-30,y,17,T.ink,700,FM,'right'); bar(c,30,y+26,W-60,2,T.soft); }); }]),
 iot:[
  (c,W,H,t)=>{ frame(c,W,H); txt(c,'Cold storage · Gazipur',30,42,22,T.ink,800,FD); txt(c,'● 12 sensors live',W-30,42,14,T.greenC,600,FM,'right');
    const temp=(4.2+.3*Math.sin(t/1500)).toFixed(1); [['Temp',temp+'°C',T.ink],['Humidity','61%',T.ink],['Power','On',T.greenC]].forEach(([a,b,col],k)=>{ const x=30+k*((W-80)/3+10); box(c,x,76,(W-80)/3,96,14,T.card); txt(c,a,x+16,100,14,T.dim,500,FM); txt(c,b,x+16,140,32,col,800,FD); });
    box(c,30,192,W-60,H-222,14,T.card); const pts=[]; for(let k=0;k<40;k++) pts.push(.45+.18*Math.sin(k/3+t/900)+.06*Math.sin(k*1.7)); spark(c,44,206,W-88,H-250,pts,T.goldC,'rgba(255,194,71,.28)');
    c.setLineDash([6,8]); c.strokeStyle=T.clay; c.lineWidth=2; c.beginPath(); c.moveTo(44,226); c.lineTo(W-44,226); c.stroke(); c.setLineDash([]); txt(c,'limit 6°C',W-48,216,12,T.clay,600,FM,'right'); },
  (c,W,H,t)=>{ frame(c,W,H); txt(c,'Sensor A1',26,44,20,T.ink,700,FD); for(let k=0;k<4;k++) box(c,26+k*18,H-70-k*12,12,24+k*12,3,k<3?T.greenC:T.soft); txt(c,'battery 86%',W-26,H-46,14,T.dim,500,FM,'right'); },
  (c,W,H,t)=>{ frame(c,W,H); txt(c,'Gate B',26,44,20,T.ink,700,FD); const on=Math.floor(t/2600)%2===0; box(c,26,H/2-6,96,48,24,on?T.greenC:T.soft); c.beginPath(); c.arc(on?98:50,H/2+18,18,0,7); c.fillStyle='#fff'; c.fill(); txt(c,on?'open':'closed',W-26,H/2+18,16,on?T.greenC:T.dim,700,FM,'right'); },
  (c,W,H)=>{ frame(c,W,H); box(c,22,H/2-20,40,40,12,'rgba(255,122,87,.2)'); txt(c,'!',42,H/2,22,T.clay,800,FD,'center'); txt(c,'Freezer 2 above 6°C · SMS sent to manager',80,H/2,17,T.ink,600); }
 ]
};
const KEYS=TYPES.map(t=>t.k);

function sizeCanvas(p,w,h){ const a=w/h; const M=900; let W=a>=1?M:Math.round(M*a), H=a>=1?Math.round(M/a):M; if(p.tex.c.width!==W||p.tex.c.height!==H){ p.tex.c.width=W; p.tex.c.height=H; p.tex.t.dispose(); const nt=new THREE.CanvasTexture(p.tex.c); nt.encoding=THREE.sRGBEncoding; nt.anisotropy=p.tex.t.anisotropy; p.tex.t=nt; p.mesh.material.map=nt; p.mesh.material.needsUpdate=true; } }
function paint(p,i,m,t){ const lay=L[KEYS[m]][i]; sizeCanvas(p,lay[3],lay[4]); DRAW[KEYS[m]][i](p.tex.ctx,p.tex.c.width,p.tex.c.height,t||0); p.tex.t.needsUpdate=true; }

const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
function setLayout(m, instant){
  PANELS.forEach((p,i)=>{
    const lay=L[KEYS[m]][i];
    const to={x:lay[0],y:lay[1],z:lay[2],w:lay[3],h:lay[4],ry:lay[5]};
    if(instant||!p.cur){ p.cur={...to}; p.to=to; p.t=1; p.mode=m; paint(p,i,m); return; }
    p.from={...p.cur}; p.to=to; p.t=0; p.start=performance.now()+p.delay; p.swapped=false; p.next=m;
  });
}

/* ---------- data lines: from the main panel down into the platform ---------- */
const NL=11;
const linePos=new Float32Array(NL*6);
const lineGeo=new THREE.BufferGeometry(); lineGeo.setAttribute('position',new THREE.BufferAttribute(linePos,3));
const lineMat=new THREE.LineBasicMaterial({color:T.gold,transparent:true,opacity:.55,toneMapped:false});
const dataLines=new THREE.LineSegments(lineGeo,lineMat); world.add(dataLines);
const pulsePos=new Float32Array(NL*3), pulseSeed=[...Array(NL)].map(()=>Math.random());
const pulseGeo=new THREE.BufferGeometry(); pulseGeo.setAttribute('position',new THREE.BufferAttribute(pulsePos,3));
const dotTex=radialTex('255,200,90',.2);
const pulseMat=new THREE.PointsMaterial({size:.16,map:dotTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false});
const pulses=new THREE.Points(pulseGeo,pulseMat); world.add(pulses);

/* ---------- orbiting product elements ---------- */
const orbit=new THREE.Group(); world.add(orbit);
const RX=4.9, RZ=3.0;
const ringPts=[]; for(let k=0;k<=96;k++){ const a=k/96*Math.PI*2; ringPts.push(new THREE.Vector3(Math.cos(a)*RX, 2.55-1.15*Math.sin(a), Math.sin(a)*RZ)); }
const ringLine=new THREE.Line(new THREE.BufferGeometry().setFromPoints(ringPts),new THREE.LineDashedMaterial({color:T.gold,dashSize:.12,gapSize:.16,transparent:true,opacity:.35,toneMapped:false}));
ringLine.computeLineDistances(); world.add(ringLine);

const bodyMat=new THREE.MeshStandardMaterial({color:T.item,roughness:.35,metalness:.6});
const accentMat=new THREE.MeshBasicMaterial({color:T.gold,toneMapped:false});
const greenMat=new THREE.MeshBasicMaterial({color:T.green,toneMapped:false});
function mkItem(k){
  const g=new THREE.Group();
  if(k==='web'){ g.add(new THREE.Mesh(new THREE.BoxGeometry(.95,.66,.06),bodyMat)); const bar=new THREE.Mesh(new THREE.BoxGeometry(.95,.1,.07),accentMat); bar.position.y=.28; g.add(bar); for(let r=0;r<3;r++){ const l=new THREE.Mesh(new THREE.BoxGeometry(.6-r*.12,.05,.07),r?greenMat:accentMat); l.position.set(-.1+r*.06*0,.08-r*.14,.01); g.add(l); } }
  if(k==='app'){ g.add(new THREE.Mesh(new THREE.BoxGeometry(.48,.88,.06),bodyMat)); const sc=new THREE.Mesh(new THREE.PlaneGeometry(.36,.66),accentMat); sc.position.z=.045; g.add(sc); const d=new THREE.Mesh(new THREE.CircleGeometry(.04,16),bodyMat); d.position.set(0,-.36,.05); g.add(d); }
  if(k==='ai'){ const ico=new THREE.Mesh(new THREE.IcosahedronGeometry(.42,0),new THREE.MeshBasicMaterial({color:T.gold,wireframe:true,toneMapped:false})); g.add(ico); g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(.24,1),bodyMat)); const core=new THREE.Mesh(new THREE.SphereGeometry(.1,16,12),accentMat); g.add(core); }
  if(k==='cloud'){ [[0,0,.3],[-.28,-.06,.22],[.3,-.06,.24],[.1,.12,.22]].forEach(([x,y,r])=>{ const s=new THREE.Mesh(new THREE.SphereGeometry(r,20,14),bodyMat); s.position.set(x,y,0); s.scale.z=.7; g.add(s); }); const base=new THREE.Mesh(new THREE.BoxGeometry(.9,.04,.04),accentMat); base.position.y=-.2; base.position.z=.2; g.add(base); }
  if(k==='iot'){ const puck=new THREE.Mesh(new THREE.CylinderGeometry(.34,.38,.16,28),bodyMat); g.add(puck); const glowRing=new THREE.Mesh(new THREE.TorusGeometry(.36,.018,8,40),accentMat); glowRing.rotation.x=Math.PI/2; glowRing.position.y=.02; g.add(glowRing); const ant=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,.5,8),bodyMat); ant.position.y=.33; g.add(ant); const tip=new THREE.Mesh(new THREE.SphereGeometry(.06,12,10),greenMat); tip.position.y=.6; g.add(tip); }
  const halo=new THREE.Mesh(new THREE.PlaneGeometry(1.9,1.9),new THREE.MeshBasicMaterial({map:radialTex('255,178,48',.18),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0,toneMapped:false}));
  g.add(halo); g.userData.halo=halo; return g;
}
const ITEMS=KEYS.map((k,i)=>{ const g=mkItem(k); g.userData.i=i; orbit.add(g); return {g,base:i/KEYS.length*Math.PI*2,hover:0,sel:0}; });
let orbitA=0, orbitTarget=null;
const FRONT=Math.PI/2; // angle that faces the camera (front, low on the tilted ring)
function aimOrbit(i){ const want=FRONT-ITEMS[i].base; let d=((want-orbitA)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI; orbitTarget=orbitA+d; }

/* ---------- selection + theme hooks ---------- */

/* ---------- floating technology chips around the panels (change with the type) ---------- */
// slots around the panel cluster, kept clear of every panel layout: top arc, upper right, low front row — [x, y, z]
const SLOTS=[[-2.0,4.95,-.3],[.1,5.35,-.4],[2.2,4.95,-.35],[2.6,4.45,.2],[-1.9,1.25,2.1],[1.75,1.2,2.2],[2.45,2.2,1.6]];

/* Technology glyphs (24×24 grid, stroked) — simple DevNear icons by role, not brand logos. */
const GLYPHS={
  code:(c)=>{ c.moveTo(8,7);c.lineTo(3,12);c.lineTo(8,17); c.moveTo(16,7);c.lineTo(21,12);c.lineTo(16,17); c.moveTo(14,5);c.lineTo(10,19); },
  bolt:(c)=>{ c.moveTo(13,2);c.lineTo(5,13.5);c.lineTo(11.5,13.5);c.lineTo(10.5,22);c.lineTo(19,10.5);c.lineTo(12.5,10.5);c.closePath(); },
  component:(c)=>{ [[4,4],[13,4],[4,13],[13,13]].forEach(([x,y])=>c.roundRect(x,y,7,7,1.8)); },
  server:(c)=>{ c.roundRect(3,4,18,7,2); c.roundRect(3,13,18,7,2); c.moveTo(7,7.5);c.lineTo(7.01,7.5); c.moveTo(7,16.5);c.lineTo(7.01,16.5); c.moveTo(11,7.5);c.lineTo(17,7.5); c.moveTo(11,16.5);c.lineTo(17,16.5); },
  db:(c)=>{ c.ellipse(12,5.5,7.5,2.8,0,0,Math.PI*2); c.moveTo(4.5,5.5);c.lineTo(4.5,18.5); c.moveTo(19.5,5.5);c.lineTo(19.5,18.5); c.moveTo(4.5,12);c.ellipse(12,12,7.5,2.8,0,Math.PI,0,true); c.moveTo(4.5,18.5);c.ellipse(12,18.5,7.5,2.8,0,Math.PI,0,true); },
  palette:(c)=>{ c.moveTo(12,3); c.bezierCurveTo(6,3,2.5,7.5,3,12.5); c.bezierCurveTo(3.5,17.5,8,21,12,21); c.bezierCurveTo(14,21,14.5,19,13.5,17.5); c.bezierCurveTo(12.5,16,13.5,14,15.5,14); c.lineTo(18,14); c.bezierCurveTo(20,14,21,12.5,21,11); c.bezierCurveTo(21,6.5,17,3,12,3); c.moveTo(8,10);c.arc(7.5,10,.5,0,7); c.moveTo(12,7);c.arc(11.5,7,.5,0,7); c.moveTo(16.5,8.5);c.arc(16,8.5,.5,0,7); },
  phone:(c)=>{ c.roundRect(6.5,2.5,11,19,2.5); c.moveTo(10.5,18.5);c.lineTo(13.5,18.5); },
  store:(c)=>{ c.moveTo(4,8);c.lineTo(20,8);c.lineTo(18.5,21);c.lineTo(5.5,21);c.closePath(); c.moveTo(8.5,8);c.bezierCurveTo(8.5,3,15.5,3,15.5,8); },
  flame:(c)=>{ c.moveTo(12,2.5); c.bezierCurveTo(14,6.5,19,9,19,14.5); c.bezierCurveTo(19,18.5,16,21.5,12,21.5); c.bezierCurveTo(8,21.5,5,18.5,5,14.5); c.bezierCurveTo(5,11.5,7,10,8,8.5); c.bezierCurveTo(8.5,11,10,12,10.5,12); c.bezierCurveTo(10.5,8,11,5,12,2.5); },
  brain:(c)=>{ c.arc(8.5,9,4.5,Math.PI*.9,Math.PI*1.95); c.arc(15.5,9,4.5,Math.PI*1.05,Math.PI*.1); c.bezierCurveTo(21,15,18,19.5,14,19); c.lineTo(12,21); c.lineTo(10,19); c.bezierCurveTo(6,19.5,3,15,4,10.5); c.moveTo(12,6);c.lineTo(12,19); c.moveTo(8,12.5);c.lineTo(10,12.5); c.moveTo(14,12.5);c.lineTo(16,12.5); },
  link:(c)=>{ c.roundRect(2.5,8.5,11,7,3.5); c.roundRect(10.5,8.5,11,7,3.5); },
  flow:(c)=>{ c.roundRect(2.5,3,7,6,1.5); c.roundRect(14.5,15,7,6,1.5); c.roundRect(14.5,3,7,6,1.5); c.moveTo(9.5,6);c.lineTo(14.5,6); c.moveTo(6,9);c.lineTo(6,18);c.lineTo(14.5,18); },
  terminal:(c)=>{ c.roundRect(2.5,4,19,16,2.5); c.moveTo(6.5,9);c.lineTo(10,12);c.lineTo(6.5,15); c.moveTo(12,15.5);c.lineTo(17,15.5); },
  cloud:(c)=>{ c.moveTo(7,19); c.lineTo(17,19); c.bezierCurveTo(23,19,23,10.5,17.5,10.5); c.bezierCurveTo(16.5,5,8.5,4.5,7,10); c.bezierCurveTo(2,10.5,2,19,7,19); },
  box:(c)=>{ c.moveTo(12,2.5);c.lineTo(20.5,7);c.lineTo(20.5,17);c.lineTo(12,21.5);c.lineTo(3.5,17);c.lineTo(3.5,7);c.closePath(); c.moveTo(3.5,7);c.lineTo(12,11.5);c.lineTo(20.5,7); c.moveTo(12,11.5);c.lineTo(12,21.5); },
  nodes:(c)=>{ [[12,4],[19,16],[5,16]].forEach(([x,y])=>{ c.moveTo(x+2.6,y); c.arc(x,y,2.6,0,7); }); c.moveTo(10.7,6.3);c.lineTo(6.3,13.7); c.moveTo(13.3,6.3);c.lineTo(17.7,13.7); c.moveTo(7.6,16);c.lineTo(16.4,16); },
  gear:(c)=>{ for(let k=0;k<8;k++){ const a=k/8*Math.PI*2; c.moveTo(12+Math.cos(a)*6.5,12+Math.sin(a)*6.5); c.lineTo(12+Math.cos(a)*9.5,12+Math.sin(a)*9.5); } c.moveTo(18.5,12); c.arc(12,12,6.5,0,7); c.moveTo(15,12); c.arc(12,12,3,0,7); },
  layers:(c)=>{ c.moveTo(12,3);c.lineTo(21,8);c.lineTo(12,13);c.lineTo(3,8);c.closePath(); c.moveTo(3,12.5);c.lineTo(12,17.5);c.lineTo(21,12.5); c.moveTo(3,17);c.lineTo(12,22);c.lineTo(21,17); },
  signal:(c)=>{ c.moveTo(13.6,15); c.arc(12,15,1.6,0,7); c.moveTo(8,11.5); c.bezierCurveTo(10,9.3,14,9.3,16,11.5); c.moveTo(4.8,8.3); c.bezierCurveTo(8.8,4,15.2,4,19.2,8.3); c.moveTo(12,16.6);c.lineTo(12,21.5); },
  chip:(c)=>{ c.roundRect(6,6,12,12,2); c.roundRect(9.5,9.5,5,5,1); [8.5,12,15.5].forEach(v=>{ c.moveTo(v,6);c.lineTo(v,3); c.moveTo(v,18);c.lineTo(v,21); c.moveTo(6,v);c.lineTo(3,v); c.moveTo(18,v);c.lineTo(21,v); }); },
  chart:(c)=>{ c.moveTo(3,3);c.lineTo(3,21);c.lineTo(21,21); c.moveTo(6.5,16);c.lineTo(10.5,11);c.lineTo(14,14);c.lineTo(20,6.5); },
  shield:(c)=>{ c.moveTo(12,2.5);c.lineTo(20,5.5);c.lineTo(20,11.5); c.bezierCurveTo(20,16.5,16.5,20,12,21.5); c.bezierCurveTo(7.5,20,4,16.5,4,11.5); c.lineTo(4,5.5);c.closePath(); c.moveTo(8.5,12);c.lineTo(11,14.5);c.lineTo(15.5,9.5); },
};
function glyph(c,key,cx,cy,size,color){
  const g=GLYPHS[key]||GLYPHS.code, k=size/24;
  c.save(); c.translate(cx-size/2,cy-size/2); c.scale(k,k);
  c.beginPath(); g(c); c.strokeStyle=color; c.lineWidth=2.1; c.lineCap='round'; c.lineJoin='round'; c.stroke(); c.restore();
}
const CHIP_W=640, CHIP_H=112;
const CHIPS=SLOTS.map((base,k)=>{
  const c=document.createElement('canvas'); c.width=CHIP_W; c.height=CHIP_H;
  const t=new THREE.CanvasTexture(c); t.encoding=THREE.sRGBEncoding;
  const m=new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,opacity:0});
  const sp=new THREE.Sprite(m); sp.renderOrder=20; world.add(sp);
  return {sp,c,t,m,base,vis:0,target:0,name:'',pending:null,outAt:0,ph:k*1.7};
});
function drawChip(ch){
  const x=ch.c.getContext('2d'); x.clearRect(0,0,CHIP_W,CHIP_H);
  if(!ch.name){ ch.t.needsUpdate=true; return; }
  x.font="600 36px "+FM; const tw=x.measureText(ch.name).width;
  const w=Math.min(CHIP_W-8, tw+130), x0=(CHIP_W-w)/2;
  rr(x,x0,10,w,92,26); x.fillStyle=T.glass; x.fill(); x.lineWidth=3; x.strokeStyle=T.edge; x.stroke();
  // icon tile
  rr(x,x0+12,20,72,72,18); x.fillStyle=T.goldC; x.fill();
  glyph(x,TECH_ICON[ch.name]||'code',x0+48,56,46,T.inkOnGold);
  txt(x,ch.name,x0+100,58,36,T.ink,600,FM);
  ch.t.needsUpdate=true;
}
function setChips(i, instant){
  const list=TYPES[i].tech||[], now=performance.now();
  CHIPS.forEach((ch,k)=>{
    const name=list[k]||'';
    if(instant){ ch.name=name; drawChip(ch); ch.vis=ch.target=name?1:0; ch.pending=null; return; }
    ch.pending=name; ch.outAt=now+k*55;
  });
}
function tickChips(now,tS,sp,dt){
  const kOut=1-Math.exp(-dt/60), kIn=1-Math.exp(-dt/170);
  CHIPS.forEach((ch,k)=>{
    if(ch.pending!==null && now>=ch.outAt){
      ch.target=0;
      if(ch.vis<.03){ ch.name=ch.pending; ch.pending=null; drawChip(ch); ch.target=ch.name?1:0; }
    }
    ch.vis+=(ch.target-ch.vis)*(ch.target?kIn:kOut);
    const [bx,by,bz]=ch.base, bob=reduce?0:Math.sin(tS*.8+ch.ph)*.12, drift=reduce?0:Math.cos(tS*.5+ch.ph)*.07;
    ch.sp.position.set(bx*(1+sp*.5)+drift, by+bob+sp*1.8, bz);
    const h=(desk?.34:.44)*(.55+.45*ch.vis);
    ch.sp.scale.set(h*CHIP_W/CHIP_H,h,1);
    let fade=1;
    if(desk){ v3.copy(ch.sp.position); world.localToWorld(v3); v3.project(camera); const sx=(v3.x*.5+.5)*W; fade=Math.min(1,Math.max(0,(sx-(copyRight-40))/160)); }
    ch.m.opacity=ch.vis*(1-sp)*fade;
    ch.sp.visible=ch.m.opacity>.01;
  });
}

onSelect=(i)=>{ setLayout(i,false); aimOrbit(i); setChips(i,false); };
on(window,'dn:mode',(e)=>{ mode=e.detail==='night'?'night':'day'; T=PAL[mode]; applyTheme(); PANELS.forEach((p,i)=>paint(p,i,p.mode)); CHIPS.forEach(drawChip); });
function applyTheme(){
  scene.background=new THREE.Color(T.bg); scene.fog=new THREE.Fog(T.fog,14,40);
  floorMat.color.set(T.floor); slabMat.color.set(T.slab); slabTopMat.color.set(T.slabTop); decoMat.color.set(T.deco); bodyMat.color.set(T.item);
  [goldLineMat,accentMat,lineMat,ringLine.material].forEach(m=>m.color.set(T.gold)); ledMat.forEach(m=>m.color.set(T.gold)); greenMat.color.set(T.green);
  hemi.color.set(T.hemi[0]); hemi.groundColor.set(T.hemi[1]); hemi.intensity=T.hemi[2]; key.intensity=T.key;
  under.intensity=mode==='night'?1.6:.6; floorGlow.material.opacity=mode==='night'?.55:.22;
  PANELS.forEach(p=>p.glow.material.opacity=mode==='night'?.42:.16);
  gridTex.userData.draw();
}
applyTheme();
setLayout(0,true); aimOrbit(0); orbitA=orbitTarget; setChips(0,true);

/* ---------- interaction: parallax + hover/click on 3D elements ---------- */
const mouse={x:0,y:0,tx:0,ty:0}; const ray=new THREE.Raycaster(); const ndc=new THREE.Vector2(-9,-9);
let hoverI=-1;
on(canvas,'pointermove',e=>{ const r=canvas.getBoundingClientRect(); ndc.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1); });
on(canvas,'pointerleave',()=>ndc.set(-9,-9));
on(window,'pointermove',e=>{ mouse.tx=e.clientX/innerWidth*2-1; mouse.ty=e.clientY/innerHeight*2-1; },{passive:true});
on(canvas,'click',()=>{ if(hoverI>=0) select(hoverI,true); });

/* ---------- size + desktop offset (object sits right of the copy) ---------- */
let W=1,H=1,desk=true;
function resize(){
  const r=canvas.getBoundingClientRect(); W=Math.max(1,r.width); H=Math.max(1,r.height); desk=innerWidth>980;
  const dpr=Math.min(devicePixelRatio||1, desk?1.75:2);
  renderer.setPixelRatio(dpr); renderer.setSize(W,H,false);
  camera.aspect=W/H; camera.fov=desk?30:40;
  if(desk) camera.setViewOffset(W,H,-W*.21,-H*.02,W,H); else camera.clearViewOffset();
  camera.updateProjectionMatrix();
}
on(window,'resize',()=>{ resize(); placeLabels(); }); resize();

/* ---------- visibility: pause when off-screen ---------- */
let visible=true; io=new IntersectionObserver(es=>{ visible=es[0].isIntersecting; },{threshold:0}); io.observe(canvas);

/* ---------- main loop ---------- */
const v3=new THREE.Vector3(); let last=performance.now(), liveT=0, fpsAcc=0, fpsN=0, lowQ=false;
function frame3(now){
  if(dead) return; raf=requestAnimationFrame(frame3);
  const dt=Math.min(64,now-last); last=now;
  tickAuto(dt);
  if(!visible) return;
  if(!lowQ){ fpsAcc+=dt; fpsN++; if(fpsN===90){ if(fpsAcc/90>28){ lowQ=true; renderer.setPixelRatio(1); } fpsAcc=0; fpsN=0; } }
  const tS=now/1000, sp=heroProgress();

  // camera: parallax + scroll lift
  mouse.x+=(mouse.tx-mouse.x)*.05; mouse.y+=(mouse.ty-mouse.y)*.05;
  const px=reduce?0:mouse.x, py=reduce?0:mouse.y;
  const dist=desk?13.6:12.8;
  camera.position.set(px*.9, (desk?4.3:4.6)+py*-.45+sp*2.2, dist-sp*1.5);
  camera.lookAt(px*.25, (desk?2.25:2.55)+sp*1.6, 0);
  world.rotation.y=px*.06;

  // panels: morph between layouts with a staggered flip, then float
  PANELS.forEach((p,i)=>{
    if(p.t<1){
      const k=Math.min(1,Math.max(0,(now-p.start)/900)); p.t=k; const e=ease(k);
      for(const key of ['x','y','z','w','h','ry']) p.cur[key]=p.from[key]+(p.to[key]-p.from[key])*e;
      p.flip=Math.sin(Math.PI*k)*Math.PI/2*(i%2?-1:1);
      if(!p.swapped && k>=.5){ p.swapped=true; p.mode=p.next; paint(p,i,p.next,now); }
    } else p.flip=0;
    const c=p.cur, bob=reduce?0:Math.sin(tS*.9+i*1.3)*.05;
    const ex=sp*(i+1)*.9; // scroll: panels separate and rise toward the next section
    p.g.position.set(c.x*(1+sp*.35), c.y+bob+sp*(1.2+i*.5), c.z+ex*(i===0?1:.6));
    p.g.rotation.set(-.04+py*.02, c.ry+p.flip+px*.05, 0);
    p.mesh.scale.set(c.w,c.h,1); p.glow.scale.set(c.w*1.22,c.h*1.22,1);
    p.mesh.material.opacity=1-Math.max(0,sp-.55)*2; p.glow.material.opacity=(mode==='night'?.42:.16)*(1-sp);
  });
  // live redraw of the front panel (cheap: one canvas, ~4 fps)
  liveT+=dt; if(liveT>240 && PANELS[0].t>=1){ liveT=0; [0,1,2].forEach(i=>{ const p=PANELS[i]; if(p.t>=1) paint(p,i,p.mode,now); }); }

  // data lines follow the front panel's bottom edge
  const P0=PANELS[0].g.position, c0=PANELS[0].cur, bottom=P0.y-c0.h/2;
  for(let k=0;k<NL;k++){
    const x=P0.x+(k/(NL-1)-.5)*Math.min(2.2,c0.w*.7), z=P0.z-.02;
    linePos.set([x,bottom,z, x*.92,topY+.03,.6+(k%3)*.08],k*6);
    const f=((tS*.55+pulseSeed[k])%1);
    pulsePos.set([x+(x*.92-x)*f, bottom+(topY-bottom)*f, z+(.6-z)*f],k*3);
  }
  lineGeo.attributes.position.needsUpdate=true; pulseGeo.attributes.position.needsUpdate=true;
  lineMat.opacity=.5*(1-sp); pulseMat.opacity=1-sp;

  // orbit
  if(orbitTarget!==null){ orbitA+=(orbitTarget-orbitA)*.06; if(Math.abs(orbitTarget-orbitA)<.001){ orbitA=orbitTarget; } }
  if(!reduce && orbitTarget!==null && Math.abs(orbitTarget-orbitA)<.002){ orbitA+=dt*.000035; orbitTarget=orbitA; }
  ray.setFromCamera(ndc,camera);
  const hits=ray.intersectObjects(ITEMS.map(it=>it.g),true);
  hoverI=-1; if(hits.length){ let o=hits[0].object; while(o&&o.userData.i===undefined) o=o.parent; if(o) hoverI=o.userData.i; }
  canvas.style.cursor=hoverI>=0?'pointer':'';
  const spread=1+sp*.7;
  ITEMS.forEach((it,i)=>{
    const a=it.base+orbitA;
    const x=Math.cos(a)*RX*spread, y=2.55-1.15*Math.sin(a)+(reduce?0:Math.sin(tS*1.4+i)*.08)+sp*1.5, z=Math.sin(a)*RZ*spread;
    it.g.position.set(x,y,z);
    it.sel+=((i===cur?1:0)-it.sel)*.08; it.hover+=((i===hoverI?1:0)-it.hover)*.15;
    let s=(.66+.2*it.sel+.12*it.hover)*(1-sp*.3)*(1-.22*Math.max(0,Math.sin(a)));
    // shrink away while passing behind the text column (desktop)
    if(desk){ v3.copy(it.g.position); world.localToWorld(v3); v3.project(camera); const cx2=(v3.x*.5+.5)*W; s*=Math.min(1,Math.max(.001,(cx2-(copyRight-60))/140)); } it.g.scale.setScalar(s);
    it.g.rotation.y=reduce?0:tS*.6+i; it.g.rotation.x=Math.sin(tS*.8+i)*.15;
    it.g.userData.halo.material.opacity=(it.sel*.7+it.hover*.4)*(mode==='night'?1:.5)*(1-sp);
    it.g.userData.halo.lookAt(camera.position);
    // html label under each element
    v3.copy(it.g.position); v3.y-=.62*s; world.localToWorld(v3); v3.project(camera);
    const lx=(v3.x*.5+.5)*W, ly=(-v3.y*.5+.5)*H, behind=z<-.4;
    const lb=labels[i]; lb.style.transform='translate('+(lx-lb.offsetWidth/2)+'px,'+ly+'px)';
    const underCopy = desk && lx < copyRight;
    lb.style.opacity=underCopy?0:(behind?.35:1)*(1-sp*1.4); lb.style.pointerEvents=underCopy?'none':'auto'; lb.style.zIndex=behind?2:4;
  });
  // hub LEDs blink like activity lights
  tickChips(now,tS,sp,dt);
  ledMat.forEach((m,k)=>{ const on=Math.sin(tS*3+k*1.7)>-.2; m.color.set(on?(k===2?T.green:T.gold):T.deco); });

  renderer.render(scene,camera);
}
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>{ if(!dead){ PANELS.forEach((p,i)=>paint(p,i,p.mode)); CHIPS.forEach(drawChip); } });
raf=requestAnimationFrame(frame3);
return cleanup;
}
