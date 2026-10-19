// Homepage behaviour: 3D village, journey scroll, hero picker, problem finder, cost explorer,
// AI demo and the 5-question planner. Elements are found by id/class from features/home/sections.
// Day/night itself lives in src/lib/mode.ts — this file only reacts to the "dn:mode" event.
import { getModePref } from '@/lib/mode';
import { T, esc, li, opt } from '@/features/project-inquiry/templates';

let started = false;

export function initHome() {
  if (started) return; // React strict mode runs effects twice in dev
  started = true;


const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = { get(k){ try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } }, set(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} } };
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), lerp=(a,b,t)=>a+(b-a)*t;
const ss=(a,b,x)=>{ const t=clamp((x-a)/(b-a),0,1); return t*t*(3-2*t); };
const tk=x=>x.toLocaleString('en-IN');

const W = { setPlan(){}, react(){}, setG(){}, setView(){}, setNight(){} };
/* ================= DAY / NIGHT (react to src/lib/mode.ts) ================= */
const listeners = [];
let curMode = document.documentElement.getAttribute('data-mode') === 'night' ? 'night' : 'day';
function onMode(m){
  curMode = m;
  const t=new Date().toLocaleTimeString([], {hour:'numeric', minute:'2-digit'});
  const label = (m==='day'?'Day':'Night') + (getModePref()==='auto' ? ' · '+t+' your time' : '');
  ['clock1','clock2'].forEach(id=>{ const el=document.getElementById(id); if(!el) return; el.querySelector('use').setAttribute('href', m==='day'?'#sun':'#moon'); el.querySelector('span').textContent=label; });
  listeners.forEach(f=>f(m));
}
window.addEventListener('dn:mode', e=>onMode(e.detail));
onMode(curMode); setInterval(()=>onMode(curMode), 60000);

/* ================= IDEA → PLAN ================= */
const KINDS = {
  web:{idea:'A web app for my business', blocks:['Login','Dashboard','Payments','Reports','Admin panel'], feats:['login','admin','payment','reports'], where:'web'},
  mobile:{idea:'A mobile app for my customers', blocks:['Login','Home feed','Notifications','Payments','Profile'], feats:['login','admin','payment','sms'], where:'android'},
  shop:{idea:'An online shop with bKash and delivery', blocks:['Product catalog','Cart','bKash checkout','Delivery tracking','Orders admin'], feats:['login','admin','payment','delivery','reports'], where:'web'},
  saas:{idea:'A SaaS tool businesses subscribe to', blocks:['Sign up','Workspaces','Billing','Dashboard','Admin panel'], feats:['login','admin','payment','reports','ai'], where:'web'},
  ai:{idea:'An AI assistant that answers my customers', blocks:['Chatbot','Knowledge base','Handover to staff','Reports','Admin panel'], feats:['login','admin','ai','reports'], where:'web'},
  cloud:{idea:'Reliable hosting, backups and monitoring', blocks:['Hosting','Daily backups','Monitoring','Auto deploys','Admin panel'], feats:['admin','reports'], where:'unsure'},
  iot:{idea:'A live dashboard for my sensors and devices', blocks:['Devices','Live dashboard','Alerts by SMS','Reports','Admin panel'], feats:['login','admin','sms','reports'], where:'web'}
};
KINDS.app=KINDS.mobile; // the hero calls it "app"
const RULES=[[/attend/i,'Attendance','attend'],[/coach|school|student|tutor|guardian/i,'Students',null],[/fee|pay|bkash|nagad|bill/i,'bKash payments','payment'],[/order|restaurant|shop|store/i,'Orders','delivery'],[/deliver/i,'Delivery','delivery'],[/book|appoint|doctor|clinic/i,'Bookings','booking'],[/sms|remind/i,'SMS reminders','sms'],[/stock|inventor|pharmac/i,'Stock','reports'],[/\bai\b|chatbot|bot/i,'AI assistant','ai']];
function analyse(text){ const b=['Login'], f=new Set(['login','admin','reports']);
  RULES.forEach(([re,m,k])=>{ if(re.test(text)&&!b.includes(m)){ b.push(m); if(k) f.add(k);} });
  ['Admin panel','Reports','Notifications'].forEach(x=>{ if(b.length<5) b.push(x); });
  return {idea:text, blocks:b.slice(0,5), feats:[...f], where:/app|android|mobile/i.test(text)?'both':'unsure'}; }
let plan = {idea:'Your idea', blocks:['Login','Dashboard','Payments','Reports','Admin panel'], feats:['login','admin','payment','reports'], where:'unsure'};

/* ================= 3D (lazy) ================= */
import('@/lib/three/village').then(m=>m.initVillage({W, listeners, reduce, plan:()=>plan})).catch(()=>{
  document.querySelectorAll('.gl-host').forEach(h=>h.insertAdjacentHTML('afterend','<p class="absolute left-[18px] right-[18px] top-[45%] z-[2] text-center text-[14px] text-[#2E3B33]">The 3D village could not load here. Everything else works.</p>'));
});

/* ================= JOURNEY SCROLL ================= */
const jsteps=[...document.querySelectorAll('.jstep')], rail=[...document.querySelectorAll('#rail a')], jSay=document.getElementById('jSay');
jsteps.forEach((s,k)=>{ if(k) s.id='j'+k; });
const LINES=['Tell me your idea. I’ll carry it all the way.','Who pays, who needs a receipt? Let me ask first.','Sketching your screens so you can see them first.','Bang, bang! One floor for each feature.','Testing on a cheap Android with slow data.','We’re live! Domain, hosting and code are yours.','I’ll stay right here and help it grow.'];
let lastJ=-1;
function onScroll(){
  const mid=innerHeight*(matchMedia('(max-width: 980px)').matches?0.72:0.5);
  let gv=0; for(let k=0;k<jsteps.length;k++){ const r=jsteps[k].getBoundingClientRect(); if(r.top<=mid) gv=k+clamp((mid-r.top)/r.height,0,1); }
  gv=clamp(gv,0,6.75); W.setG(gv);
  const i=Math.floor(Math.min(gv,6.99));
  if(i!==lastJ){ lastJ=i; rail.forEach((a,k)=>{ a.classList.toggle('on',k===i); if(k===i) a.setAttribute('aria-current','step'); else a.removeAttribute('aria-current'); });
    const on=rail[i]; if(on){ const p=on.parentNode; if(p.scrollWidth>p.clientWidth) p.scrollTo({left:on.offsetLeft-30, behavior:'smooth'}); }
    jSay.innerHTML='<b>Neer</b>'+esc(i===0 && plan.idea!=='Your idea' ? 'Got it: “'+plan.idea+'”. Scroll, let’s build!' : LINES[i]); }
}
addEventListener('scroll',onScroll,{passive:true}); addEventListener('resize',onScroll); onScroll();

/* ================= HERO PICK → PLAN ================= */
// The hero console (src/lib/three/hero-console.js) fires "dn:pick" when a visitor chooses a type or describes an idea.
// We turn it into a plan: Neer builds it in the journey and the 5-question planner is pre-filled.
function givePlan(p){ plan=p; W.setPlan(); W.react(); lastJ=-1; onScroll(); cc.prefill(p); }
window.addEventListener('dn:pick',e=>{ const d=e.detail||{};
  if(d.idea){ givePlan(analyse(d.idea)); return; }
  const k=KINDS[d.kind]; if(k) givePlan(Object.assign({},k,{blocks:k.blocks.slice(),feats:k.feats.slice()})); });

/* ================= PROBLEM → SOLUTION ================= */
const SOL={fees:['Fee & payment system','Web app + SMS',['bKash and Nagad fee collection','Automatic receipts','Due reminders by SMS','Monthly collection report'],{idea:'Fee collection and receipts for my business',feats:['login','admin','payment','sms','reports'],where:'web'}],
  orders:['Order management & online store','Website + admin',['One inbox for Facebook and web orders','bKash checkout','Courier booking and tracking','Stock that updates itself'],{idea:'Online orders and delivery for my shop',feats:['login','admin','payment','delivery','reports'],where:'web'}],
  booking:['Online booking system','Website / PWA',['Booking calendar','SMS reminders before visits','Staff schedules','No-show tracking'],{idea:'Online appointment booking with SMS reminders',feats:['login','admin','booking','sms'],where:'web'}],
  stock:['POS & inventory','Web app',['POS billing','Low-stock alerts','Branch-wise sales reports','Supplier list'],{idea:'Stock and sales management for my shop',feats:['login','admin','reports'],where:'web'}],
  repeat:['AI & workflow automation','Add-on to your tools',['Chatbot for common questions','Automatic daily reports','Reminders that send themselves','Smart alerts for problems'],{idea:'Automate repetitive work with AI',feats:['login','admin','ai','reports'],where:'unsure'}],
  idea:['MVP plan for your idea','Start small, then grow',['Requirement interview','Clickable prototype','Focused first version','Launch with real users'],{idea:'A new app idea I want to test',feats:['login','admin'],where:'unsure'}]};
let curSol='fees';
document.querySelectorAll('#probChips .ccopt').forEach(b=>b.addEventListener('click',()=>{ document.querySelectorAll('#probChips .ccopt').forEach(x=>x.setAttribute('aria-pressed',x===b)); curSol=b.dataset.p; const v=SOL[curSol];
  document.getElementById('solName').textContent=v[0]; document.getElementById('solFit').textContent=v[1];
  document.getElementById('solList').innerHTML=v[2].map(x=>li(x)).join(''); }));
document.getElementById('solGo').addEventListener('click',()=>{ const p=SOL[curSol][3]; cc.prefill({idea:p.idea, feats:p.feats.slice(), where:p.where}); });

/* small form that used an inline onsubmit */
document.querySelectorAll('form.ask').forEach(f=>f.addEventListener('submit',e=>e.preventDefault()));

/* ================= COST EXPLORER ================= */
const costBoxes=[...document.querySelectorAll('#costChk input')];
function cost(){ const sum=35000+costBoxes.filter(c=>c.checked).reduce((s,c)=>s+ +c.dataset.p,0); const r5=v=>Math.round(v/5000)*5000;
  const lo=r5(sum*0.7), hi=r5(sum*1.25), w1=Math.max(2,Math.round(sum/40000)), w2=w1+Math.max(3,Math.round(sum/40000));
  document.getElementById('costRange').textContent='৳'+tk(lo)+' – ৳'+tk(hi); document.getElementById('costWeeks').textContent=w1+' – '+w2+' weeks'; }
costBoxes.forEach(c=>c.addEventListener('change',cost));

/* ================= AI DEMO ================= */
const AI={coach:['coaching center',['Fee reminders by SMS before each due date','Attendance summary to guardians every Friday','Chatbot that answers admission questions at night']],
  food:['restaurant',['Orders from Facebook and WhatsApp in one screen','Auto stock alert when an ingredient runs low','Daily sales report sent to the owner at closing']],
  clinic:['clinic',['Appointment booking with SMS reminders','Patient follow-up messages after visits','Doctor schedule that fills gaps automatically']],
  shop:['online shop',['Chatbot that tracks orders in Bangla','Auto courier booking after bKash payment','Weekly report of best and slowest products']]};
document.querySelectorAll('#aiChips button').forEach(b=>b.addEventListener('click',()=>{ document.querySelectorAll('#aiChips button').forEach(x=>x.setAttribute('aria-pressed',x===b)); const v=AI[b.dataset.k];
  document.getElementById('aiName').textContent='"'+v[0]+'"'; document.getElementById('aiList').innerHTML=v[1].map(x=>'<li>'+esc(x)+'</li>').join(''); }));

/* ================= CONCIERGE ================= */
const cc=(function(){
  const FEATS=[['login','Log in with phone number',10000],['admin','Owner dashboard',15000],['payment','Pay online (bKash, Nagad, card)',22000],['sms','SMS reminders',8000],['reports','Reports and charts',12000],['booking','Bookings or appointments',15000],['delivery','Orders and delivery tracking',20000],['attend','Attendance from a phone',12000],['ai','AI chatbot',30000]];
  const USERS=['Owner','Staff','Customers','Students','Guardians','Teachers','Not sure'];
  const WHERE=[['web','Website','any browser',1],['android','Android app','Play Store',1.35],['both','Both','app + web dashboard',1.6],['unsure','Not sure','we’ll recommend',1.2]];
  const WHEN=[['fast','Within 1 month',1.15],['normal','1–3 months',1],['flex','Flexible',0.95]];
  const st=Object.assign({step:1, idea:'', users:['Owner','Customers'], where:'unsure', feats:['login','admin','payment','reports'], when:'normal', sent:false}, store.get('dn-home-cc')||{});
  const body=document.getElementById('ccBody'), back=document.getElementById('ccBack'), next=document.getElementById('ccNext'), bar=document.getElementById('ccBar'), lbl=document.getElementById('ccStep');
  function est(){ const base=35000+st.feats.reduce((s,f)=>s+((FEATS.find(x=>x[0]===f)||[0,0,0])[2]),0); const m=(WHERE.find(w=>w[0]===st.where)||WHERE[3])[3]*(WHEN.find(w=>w[0]===st.when)||WHEN[1])[2];
    const tot=base*m, r5=v=>Math.round(v/5000)*5000, wk=Math.max(3,Math.round(tot/22000)); return {lo:r5(tot*0.85),hi:r5(tot*1.3),w1:wk,w2:wk+3}; }
  function save(){ store.set('dn-home-cc',st); }
  function render(){
    const s=st.step; lbl.textContent=s<=5?'Step '+s+' of 5':'Your plan'; bar.style.width=Math.min(100,s*20)+'%'; back.disabled=s===1; next.hidden=s>5; next.textContent=s===5?'See my plan':'Next';
    if(s===1) body.innerHTML='<h3>What are you trying to achieve?</h3><p class="'+T.small+'">Describe it like you’d tell a friend.</p><label class="sr" for="ccIdea">Your idea</label><textarea class="'+T.textarea+'" id="ccIdea" placeholder="e.g. Attendance and fee collection for my coaching center">'+esc(st.idea)+'</textarea>';
    if(s===2) body.innerHTML='<h3>Who will use it?</h3><p class="'+T.small+'">Pick everyone who needs to log in.</p><div class="'+T.opts+'" data-k="users">'+USERS.map(u=>opt(st.users.includes(u),u,u)).join('')+'</div>';
    if(s===3) body.innerHTML='<h3>Where will they use it?</h3><p class="'+T.small+'">“Not sure” is a good answer.</p><div class="'+T.opts+'" data-k="where">'+WHERE.map(w=>opt(st.where===w[0],w[0],w[1],w[2])).join('')+'</div>';
    if(s===4) body.innerHTML='<h3>What should they be able to do?</h3><p class="'+T.small+'">Plain words. Add or remove anything.</p><div class="'+T.opts+'" data-k="feats">'+FEATS.map(f=>opt(st.feats.includes(f[0]),f[0],f[1])).join('')+'</div>';
    if(s===5) body.innerHTML='<h3>When do you need it?</h3><p class="'+T.small+'">A rush adds cost. Flexible saves a little.</p><div class="'+T.opts+'" data-k="when">'+WHEN.map(w=>opt(st.when===w[0],w[0],w[1])).join('')+'</div>';
    if(s>5){ const e=est(), fl=st.feats.map(f=>(FEATS.find(x=>x[0]===f)||[0,f])[1]);
      const wt=st.where==='unsure'?'We’d start with a website that works like an app, and add a Play Store app only if your users need it.':(WHERE.find(w=>w[0]===st.where)||['','Website'])[1]+', as you asked.';
      body.innerHTML='<span class="'+T.eyebrow+'">Example estimate</span><div class="'+T.price+'">৳'+tk(e.lo)+' – ৳'+tk(e.hi)+'</div><p class="'+T.small+'">Timeline <b style="color:var(--ink)">'+e.w1+'–'+e.w2+' weeks</b> · For <b style="color:var(--ink)">'+esc(st.users.join(', ')||'not set')+'</b></p><p class="'+T.rec+'">'+esc(wt)+'</p>'
        +'<div class="'+T.grid2+'"><div class="'+T.inner+'"><b class="'+T.h4+'" style="color:var(--grass-ink)">Included</b><ul class="'+T.list+'">'+fl.map(x=>li(x)).join('')+li('Testing, launch, code in your name')+'</ul></div><div class="'+T.inner+'"><b class="'+T.h4+'" style="color:var(--clay-text)">Not included</b><ul class="'+T.list+'">'+li('Domain and hosting fees',true)+li('bKash and SMS gateway charges',true)+li('Features added later',true)+'</ul></div></div>'
        +(st.sent?'<p class="'+T.done+'">Thanks. On the live site this sends your plan to the team, and a person replies within a few hours, Dhaka time.</p>':'<div class="'+T.ctas+'"><button class="'+T.btnGold+'" type="button" id="ccSend"><svg class="i '+T.btnIcon+'"><use href="#cal"/></svg>Book a free 30-min call</button><button class="'+T.copy+'" type="button" id="ccCopy">WhatsApp [YOUR NUMBER]</button></div>')
        +'<p class="'+T.small+'">Final price is confirmed in writing after the call. Use Back to change anything.</p>';
      const sd=document.getElementById('ccSend'); if(sd) sd.onclick=()=>{ st.sent=true; save(); render(); };
      const cp=document.getElementById('ccCopy'); if(cp) cp.onclick=()=>{ const t='[YOUR NUMBER]'; (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>cp.textContent='Copied').catch(()=>cp.textContent=t); };
    }
    body.querySelectorAll('.opts').forEach(gp=>gp.addEventListener('click',e=>{ const b=e.target.closest('.ccopt'); if(!b) return; const k=gp.dataset.k, v=b.dataset.v;
      if(k==='users'||k==='feats'){ const arr=st[k], ix=arr.indexOf(v); ix>=0?arr.splice(ix,1):arr.push(v); b.setAttribute('aria-pressed', ix<0); }
      else { st[k]=v; gp.querySelectorAll('.ccopt').forEach(o=>o.setAttribute('aria-pressed', o===b)); } save(); }));
    const ta=document.getElementById('ccIdea'); if(ta) ta.addEventListener('input',()=>{ st.idea=ta.value; save(); });
  }
  back.onclick=()=>{ if(st.step>1){ st.step--; save(); render(); } };
  next.onclick=()=>{ if(st.step===1 && !st.idea.trim()){ const ta=document.getElementById('ccIdea'); ta.placeholder='Write a few words to continue'; ta.focus(); return; } st.step++; save(); render(); };
  render();
  return { prefill(p){ st.idea=p.idea; st.feats=p.feats.slice(); st.where=p.where; st.step=1; st.sent=false; save(); render(); } };
})();

}
