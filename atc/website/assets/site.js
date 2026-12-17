{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const RMS=matchMedia('(prefers-reduced-motion: reduce)').matches;const RM=false; /* animations stay on; RMS only drops pointer-follow effects */
const CAL='https://calendly.com/quotingedge/agency-tool-chest';

/* ---------- header ---------- */
const nav=$('.nav');
const onScroll=()=>{nav&&nav.classList.toggle('stuck',scrollY>20);const m=$('.mcta');if(m)m.classList.toggle('show',scrollY>innerHeight*.7)};
addEventListener('scroll',onScroll,{passive:true});onScroll();
const sBtn=$('#sol'),mega=$('#mega');
if(sBtn&&mega){
  let t;
  const open=v=>{sBtn.setAttribute('aria-expanded',v);mega.classList.toggle('open',v)};
  sBtn.addEventListener('click',()=>open(sBtn.getAttribute('aria-expanded')!=='true'));
  const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
  if(fine){[sBtn,mega].forEach(el=>{el.addEventListener('mouseenter',()=>{clearTimeout(t);open(true)});el.addEventListener('mouseleave',()=>{t=setTimeout(()=>open(false),220)})})}
  addEventListener('keydown',e=>{if(e.key==='Escape'){open(false);document.body.classList.remove('menu-open')}});
  addEventListener('click',e=>{if(!mega.contains(e.target)&&!sBtn.contains(e.target))open(false)});
}
const bg=$('.burger');
if(bg)bg.addEventListener('click',()=>{const o=document.body.classList.toggle('menu-open');bg.setAttribute('aria-expanded',o)});
$$('.sheet a').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('menu-open')));

/* ---------- reveal: blur -> focus ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.18,rootMargin:'0px 0px -6% 0px'});
$$('.rv,.pain,.door,.feat .vis,.bars,.tiers-wrap,[data-in]').forEach(el=>io.observe(el));

/* ---------- hero: scattered data -> glass prism -> one clear path ---------- */
const cv=$('canvas.field');
if(cv){
  const hero=cv.closest('.hero2,.hero'),art=cv.parentElement,ctx=cv.getContext('2d'),prism=$('.prism',art);
  const off=document.createElement('canvas'),oc=off.getContext('2d');
  const words=['CPL','close %','$6.90','renters','ZIP 30318','2,140 leads','Thu 7 p.m.','requote','$512/item','bundle','points 96','home','auto','sub-ID','11.8%','QuoteWizard','renewal','cross-sell','$24,300','quoted HH','monoline','age 70+','$41 CPQ','6.4%','cancel','referral','VC items','term','premium','telemarketer'];
  let W=0,H=0,D=1,P=[],geo={},last=0;
  /* blurred sprites drawn once, then moved at sub-pixel positions (smooth, no low-res stepping) */
  const SPR={};
  const sprite=(key,draw,w,h)=>{if(SPR[key])return SPR[key];const c=document.createElement('canvas'),pad=14;c.width=(w+pad*2)*D;c.height=(h+pad*2)*D;const x=c.getContext('2d');x.scale(D,D);x.filter='blur(2.6px)';x.translate(pad,pad);draw(x);c.ow=w+pad*2;c.oh=h+pad*2;return SPR[key]=c};
  const rnd=(a,b)=>a+Math.random()*(b-a),ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
  function layout(){
    for(const k in SPR)delete SPR[k];
    D=Math.min(devicePixelRatio||1,2);W=art.clientWidth;H=art.clientHeight;cv.width=W*D;cv.height=H*D;
    off.width=Math.ceil(W/4);off.height=Math.ceil(H/4);
    const mob=W<700;
    const pr=prism.getBoundingClientRect(),ar=art.getBoundingClientRect();
    /* entry and exit sit on the triangle's actual left and right edges */
    prism.style.top=(H/2-.14*prism.offsetHeight)+'px';
    const pl=prism.offsetLeft-prism.offsetWidth/2,pt=prism.offsetTop-prism.offsetHeight/2,pw=prism.offsetWidth,ph=prism.offsetHeight,hf=.64;
    const tr=getComputedStyle(prism).transform;const centered=tr&&tr!=='none';
    const L0=centered?pl:pr.left-ar.left,T0=centered?pt:pr.top-ar.top;
    geo={px:L0+pw*(.5-.5*hf)+2,pw,cy:T0+ph*hf,nx:W*.9,ny:H*.2,mob};
    geo.ex=L0+pw*(.5+.5*hf)-2;
    {const li=$('.ins li',art),m=li?li.offsetLeft:Math.min(90,W*.06),cw=($('.pchip',art)||{}).offsetWidth||268;geo.endX=mob?W*.5:W-m-cw-14-30;geo.m=m;
     geo.listR=Math.max(0,...$$('.ins li',art).map(l=>l.offsetLeft+l.offsetWidth))||W*.2}
    if(!P.length)P=Array.from({length:mob?110:220},(_,i)=>spawn({},true));
    placeChips();
  }
  function spawn(p,first){
    p.ph='in';const src=[.29,.43,.57,.71][Math.floor(Math.random()*4)];p.x=first?rnd(W*.08,geo.px-30):rnd(W*.05,W*.14);p.y0=H*src+rnd(-H*.06,H*.06);p.y=p.y0;p.v=rnd(.5,1.3);p.s=rnd(.8,2.6);
    p.w=Math.random()<.22?words[Math.floor(Math.random()*words.length)]:null;p.lane=Math.floor(rnd(0,3));p.u=0;p.n=rnd(0,1000);return p}
  const LY=[.3,.5,.7];
  function path(u,lane){
    const SP=.14;
    if(u<SP){const t=u/SP;return [geo.px+(geo.ex-geo.px)*t,geo.cy]}
    u=(u-SP)/(1-SP);
    const ex=geo.ex,endX=geo.endX+(geo.mob?0:[0,30,10][lane%3]),ly=H*LY[lane%3];
    const k=ss(0,1,u);
    return [ex+(endX-ex)*u, geo.cy+(ly-geo.cy)*k];
  }
  function placeChips(){
    const endX=geo.endX;
    /* keep the plan cards apart: spacing is at least one card height plus a gap */
    {const c0=$('.pchip',art),chh=c0?c0.offsetHeight:90,g=Math.max(.2,(chh+22)/H);LY[0]=.5-g;LY[1]=.5;LY[2]=.5+g}
    const OX=geo.mob?[0,0,0]:[0,30,10];
    $$('.pchip',art).forEach(c=>{const l=+c.dataset.n;c.style.left=(endX+14+OX[l])+'px';c.style.top=(H*LY[l])+'px'});
    /* inputs span the same height as the plan, and both headings share one line */
    if(!geo.mob){const lis=$$('.ins li',art),n=lis.length;lis.forEach((li,i)=>li.style.setProperty('--y',(100*(LY[0]+(LY[2]-LY[0])*i/(n-1))).toFixed(2)+'%'))}
    const ch=($('.pchip',art)||{}).offsetHeight||90,top=H*LY[0]-ch/2-(geo.mob?34:46);
    const h=$('.plan-h',art);if(h){h.style.left=(endX+14)+'px';h.style.top=top+'px'}
    const ih=$('.in-h',art);if(ih&&!geo.mob){ih.style.top=top+'px'}
  }
  function step(tm){
    const dt=last?Math.min(3,(tm-last)/16.667):1;last=tm;
    ctx.setTransform(D,0,0,D,0,0);ctx.clearRect(0,0,W,H);
    // the clear path: a beam that fades in from the stream, then three rays with soft light pulses
    ctx.globalCompositeOperation='lighter';ctx.lineCap='round';ctx.lineJoin='round';
    const LC=[[130,230,255],[182,156,255],[255,143,208]];
    {const x0=geo.px-Math.min(260,W*.16),x1=geo.ex+2,g=ctx.createLinearGradient(x0,0,x1,0);
      g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.55,'rgba(225,225,255,.55)');g.addColorStop(.8,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(255,255,255,1)');
      for(const [lw,a] of [[14,.06],[5,.2],[1.6,1]]){ctx.beginPath();ctx.moveTo(x0,geo.cy);ctx.lineTo(x1,geo.cy);ctx.globalAlpha=a;ctx.strokeStyle=g;ctx.lineWidth=lw;ctx.stroke()}}
    const U0=.14;
    for(let l=0;l<3;l++){const c=LC[l],g=ctx.createLinearGradient(geo.ex,0,path(1,l)[0],0);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.25,`rgba(${c},.85)`);g.addColorStop(1,`rgba(${c},.55)`);
      for(const [lw,a] of [[12,.07],[4,.18],[1.3,.9]]){ctx.beginPath();for(let u=U0;u<=1.001;u+=.02){const [x,y]=path(Math.min(1,u),l);u>U0?ctx.lineTo(x,y):ctx.moveTo(x,y)}
        ctx.globalAlpha=a;ctx.strokeStyle=g;ctx.lineWidth=lw;ctx.stroke()}}
    /* pulses: a short comet of light glides along each ray */
    for(let l=0;l<3;l++){const c=LC[l];
      for(let k=0;k<2;k++){const ph=((tm/3400)+l*.21+k*.5)%1,head=U0+(1-U0)*ss(0,1,ph),tail=Math.max(U0,head-.22);
        const fade=Math.min(1,ph*6)*(1-ss(.86,1,ph));if(fade<=0)continue;
        const N=14;for(let i=0;i<N;i++){const a0=tail+(head-tail)*i/N,a1=tail+(head-tail)*(i+1)/N,[xa,ya]=path(a0,l),[xb,yb]=path(a1,l),q=(i+1)/N;
          ctx.beginPath();ctx.moveTo(xa,ya);ctx.lineTo(xb,yb);ctx.strokeStyle=`rgba(${c},1)`;
          ctx.globalAlpha=fade*q*q*.22;ctx.lineWidth=10;ctx.stroke();ctx.globalAlpha=fade*q*q*.9;ctx.lineWidth=2.4;ctx.stroke()}
        const [hx,hy]=path(head,l),rg=ctx.createRadialGradient(hx,hy,0,hx,hy,14);rg.addColorStop(0,`rgba(${c},${.55*fade})`);rg.addColorStop(1,`rgba(${c},0)`);
        ctx.globalAlpha=1;ctx.fillStyle=rg;ctx.beginPath();ctx.arc(hx,hy,14,0,7);ctx.fill()}}
    ctx.globalAlpha=1;
    for(let l=0;l<3;l++){const [x,y]=path(1,l),c=LC[l],br=.75+.25*Math.sin(tm/700+l*2);const rg=ctx.createRadialGradient(x,y,0,x,y,18);rg.addColorStop(0,`rgba(${c},${.85*br})`);rg.addColorStop(.35,`rgba(${c},${.35*br})`);rg.addColorStop(1,`rgba(${c},0)`);
      ctx.fillStyle=rg;ctx.beginPath();ctx.arc(x,y,18,0,7);ctx.fill()}
    for(const p of P){
      if(p.ph==='in'){
        p.x+=p.v*1.2*dt;
        const pull=ss(W*.16,geo.px,p.x);
        p.y=p.y0+Math.sin(tm/900+p.n)*14*(1-pull);p.y=p.y*(1-pull*.92)+(geo.cy+(p.lane-1)*14)*pull*.92;
        if(p.x>geo.px-6){spawn(p);continue}
        /* quieter behind the list so the labels stay readable */
        const behind=.16+.84*ss(geo.listR-20,geo.listR+160,p.x);
        ctx.globalCompositeOperation='source-over';ctx.globalAlpha=Math.max(0,(.82-pull*.42)*behind*ss(W*.02,W*.07,p.x)*(1-ss(geo.px-150,geo.px-10,p.x)));
        if(p.w){const s=sprite('w'+p.w,x=>{x.font='500 13px Geist, Inter, sans-serif';x.fillStyle='rgb(205,200,255)';x.textBaseline='middle';x.fillText(p.w,0,8)},Math.ceil(p.w.length*8)+4,16);ctx.drawImage(s,p.x-14,p.y-22,s.ow,s.oh)}
        else{const r=Math.round(p.s*1.6*2)/2,s=sprite('d'+r,x=>{x.fillStyle='rgb(196,170,255)';x.beginPath();x.arc(r,r,r,0,7);x.fill()},r*2,r*2);ctx.drawImage(s,p.x-r-14,p.y-r-14,s.ow,s.oh)}
        ctx.globalAlpha=1;ctx.globalCompositeOperation='lighter';
      }else{
        p.u+=.004*p.v*dt;if(p.u>=1){spawn(p);continue}
        const [x,y]=path(p.u,p.lane);
        {const c=[[130,230,255],[182,156,255],[255,143,208]][p.lane%3];ctx.fillStyle=`rgba(${c},${.95*(1-ss(.85,1,p.u))})`;}ctx.beginPath();ctx.arc(x,y,p.s*1.15,0,7);ctx.fill();
      }
    }
    ctx.globalCompositeOperation='source-over';
    if(!RM)raf=requestAnimationFrame(step);
  }
  let raf;
  /* reduced motion: settle the stream, then show one still frame */
  const still=()=>{if(!RM)return;for(let i=0;i<420;i++)step(i*16)};
  new ResizeObserver(()=>{layout();still()}).observe(art);
  layout();
  const vis=new IntersectionObserver(es=>es.forEach(e=>{cancelAnimationFrame(raf);if(e.isIntersecting)raf=requestAnimationFrame(step)}));vis.observe(hero);
  if(RM){still();if(document.fonts)document.fonts.ready.then(()=>{layout();still()})}
  // glass tilts toward the pointer
  if(matchMedia('(pointer:fine)').matches&&!RMS)hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();
    const dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5;prism.style.setProperty('--rx',(dy*-10).toFixed(2)+'deg');prism.style.setProperty('--ry',(dx*16).toFixed(2)+'deg')});
}

/* ---------- iceberg: one number, hidden dependencies ---------- */
const berg=$('.berg');
if(berg){
  const svg=$('svg.deps',berg),stage=$('.stage',berg);
  const deps=[['Buying hour','Tue 10 a.m. vs Thu 7 p.m.'],['Lead vendor','cost per item by source'],['Publisher URL','which sites send buyers'],['Sub-ID','the traffic inside a vendor'],
              ['Producer','who closes which leads'],['ZIP code','where your price wins'],['Audience','age, home value, year built'],['Requotes','quotes before a sale']];
  function draw(){
    const w=stage.clientWidth,h=stage.clientHeight,mob=w<700,cx=w/2,cy=h*(mob?.58:.6);
    const n=mob?6:deps.length,list=deps.slice(0,n);
    let s=`<defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#82e6ff"/><stop offset="1" stop-color="#9d98ff" stop-opacity=".6"/></linearGradient></defs>`;
    const wide=w>=900,ew=Math.min(w-140,1480),ox=(w-ew)/2;
    list.forEach((d,i)=>{
      let xx,y;
      if(wide){const t=i/(n-1);xx=ox+ew*(.06+.88*t);y=h*(.74-.07*Math.pow(Math.abs(t-.5)*2,1.6))}
      else{const col=mob?i%3:i%4,row=mob?Math.floor(i/3):Math.floor(i/4);xx=mob?w*(.17+.33*col):w*(row?.22+.56*col/3:.1+.8*col/3);y=h*(mob?.68+row*.12:.69+row*.115)}
      const path=`M${cx},${cy} C${cx},${(cy+y)/2} ${xx},${(cy+y)/2-20} ${xx},${y-14}`;
      s+=`<path class="ln" d="${path}"/><circle class="nd" cx="${xx}" cy="${y-10}" r="3.5"/>`+
         `<text class="nm" x="${xx}" y="${y+14}" text-anchor="middle">${d[0]}</text>${w>=1200||mob?`<text class="sub" x="${xx}" y="${y+34}" text-anchor="middle">${d[1]}</text>`:''}`;
    });
    svg.setAttribute('viewBox',`0 0 ${w} ${h}`);svg.innerHTML=s;
    $$('.ln',svg).forEach(p=>p.style.setProperty('--len',Math.ceil(p.getTotalLength())));
  }
  const ro2=new ResizeObserver(draw);ro2.observe(stage);
  const upd=()=>{const r=berg.getBoundingClientRect(),tot=r.height-innerHeight;let p=Math.min(1,Math.max(0,-r.top/tot));
    p=RM?1:p;berg.style.setProperty('--p',Math.min(1,p*1.25).toFixed(3));berg.style.setProperty('--sink',Math.min(1,p*1.3).toFixed(3))};
  addEventListener('scroll',upd,{passive:true});upd();
}

/* ---------- heat grid art ---------- */
$$('.heat').forEach(h=>{
  const cols=12,rows=5,hot=[[1,4],[2,4],[3,4],[1,5],[2,5]],cold=[[0,10],[3,10],[4,11],[2,11]];
  let s='';for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const a=(.08+.35*Math.abs(Math.sin(r*1.7+c*.9))).toFixed(2);
    const cl=hot.some(([y,x])=>y===r&&x===c)?'hot':cold.some(([y,x])=>y===r&&x===c)?'cold':'';s+=`<i class="${cl}" style="--a:${a}"></i>`}
  s+=`<div class="rowl"><span>8 a.m.</span><span>noon</span><span>4 p.m.</span><span>8 p.m.</span></div>`;
  h.innerHTML=s;h.classList.add('fog');
  const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){setTimeout(()=>h.classList.remove('fog'),500);o.disconnect()}}),{threshold:.4});o.observe(h);
});

/* ---------- chat loop ---------- */
$$('[data-chat]').forEach(box=>{
  const convo=JSON.parse(box.dataset.chat);let i=0,on=false,round=0;
  async function play(){
    if(on)return;on=true;
    while(true){
      box.innerHTML='';
      for(const [who,txt] of convo){
        const b=document.createElement('div');b.className='bub '+who;box.appendChild(b);
        if(who==='ai'&&!RM&&round>0){b.classList.add('typing');const plain=txt.replace(/<[^>]+>/g,'');
          for(let k=0;k<=plain.length;k+=2){b.textContent=plain.slice(0,k);await new Promise(r=>setTimeout(r,18))}
          b.classList.remove('typing')}
        b.innerHTML=txt;await new Promise(r=>setTimeout(r,RM?0:(round?900:320)));
      }
      round++;if(RM)return;await new Promise(r=>setTimeout(r,5200));
    }
  }
  const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)play()}),{threshold:0,rootMargin:'0px 0px 15% 0px'});o.observe(box);
});

/* ---------- count-up ---------- */
$$('[data-count]').forEach(el=>{
  const end=+el.dataset.count,pre=el.dataset.pre||'',suf=el.dataset.suf||'',dec=+(el.dataset.dec||0);
  const fmt=v=>pre+v.toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec})+suf;
  if(RM){el.textContent=fmt(end);return}
  el.textContent=fmt(0);
  const o=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;o.disconnect();const t0=performance.now();
    const step=t=>{const k=Math.min(1,(t-t0)/1600),v=end*(1-(1-k)**3);el.textContent=fmt(v);if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.5});o.observe(el);
});

/* ---------- demo calendar picker ---------- */
$$('.cal').forEach(cal=>{
  const grid=$('.wk',cal),lbl=$('.hd b',cal),[prev,next]=$$('.nv button',cal),go=$('.go-cal',cal),sel=$('.sel',cal);
  const now=new Date();let week=0,chosen=null;
  const mon=d=>{const x=new Date(d);const k=(x.getDay()+6)%7;x.setDate(x.getDate()-k);x.setHours(0,0,0,0);return x};
  const start=mon(now);
  const pad=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
  const nice=d=>d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
  function render(){
    const m=new Date(start);m.setDate(m.getDate()+week*7);
    const days=[...Array(5)].map((_,i)=>{const d=new Date(m);d.setDate(d.getDate()+i);return d});
    lbl.textContent=days[0].toLocaleDateString('en-US',{month:'long',year:'numeric'});
    const today=new Date();today.setHours(0,0,0,0);
    grid.innerHTML=['Mon','Tue','Wed','Thu','Fri'].map(n=>`<div class="dn">${n}</div>`).join('')+days.map(d=>{
      const past=d<=today,on=chosen&&iso(d)===iso(chosen);
      return `<button class="day" type="button" data-d="${iso(d)}" ${past?'disabled':''} aria-pressed="${!!on}"><small>${d.toLocaleDateString('en-US',{month:'short'})}</small><b>${d.getDate()}</b></button>`}).join('');
    prev.disabled=week===0;next.disabled=week>=3;
    $$('.day',grid).forEach(b=>b.addEventListener('click',()=>{const [y,mo,da]=b.dataset.d.split('-').map(Number);chosen=new Date(y,mo-1,da);render();upd()}));
  }
  function upd(){
    const base=CAL+'?utm_source=website&utm_medium=book_section';
    if(chosen){sel.innerHTML=`You picked <b>${nice(chosen)}</b>. Choose a time that works on the next screen.`;
      go.href=`${CAL}?month=${chosen.getFullYear()}-${pad(chosen.getMonth()+1)}&date=${iso(chosen)}&utm_source=website&utm_medium=book_section`;
      $('span',go).textContent='See open times for '+chosen.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})}
    else{sel.innerHTML='Pick a weekday above, or jump straight to all open times.';go.href=base;$('span',go).textContent='See all open times'}
  }
  prev.addEventListener('click',()=>{week=Math.max(0,week-1);render()});
  next.addEventListener('click',()=>{week=Math.min(3,week+1);render()});
  render();upd();
});

/* ---------- pricing ---------- */
const pr=$('#plans');
if(pr){
  const st={cycle:'annual',ai:'advanced'};
  const P={annual:{v:'$3,000',per:'per year',eq:'Works out to $250 a month. Setup fee waived.',setup:'<span class="x">$500 setup fee</span> <span class="chip up">Waived on annual</span>',save:true},
           monthly:{v:'$279',per:'per month',eq:'Cancel anytime. Annual saves $848 a year.',setup:'<b>+ $500</b> one-time setup fee'}};
  const A={standard:{v:'$29',n:'300 to 800'},advanced:{v:'$49',n:'800 to 2,000'},none:{v:'$0',n:''}};
  function r(){
    $$('[data-cycle]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cycle===st.cycle));
    $$('[data-ai]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ai===st.ai));
    const p=P[st.cycle];$('#pv').textContent=p.v;$('#pper').textContent=p.per;$('#peq').textContent=p.eq;$('#psetup').innerHTML=p.setup+($('#setupTip')?'':'' );
    $('#ptip').style.display=st.cycle==='monthly'?'':'none';
    const a=A[st.ai];$('#aiN').textContent=st.ai==='none'?'No AI plan selected. You can add it any time.':`Your free trial credits cover about ${a.n} prompts, depending on how complex each question is. Billing starts only when they run out.`;
    const due=st.cycle==='annual'?'$3,000.00':'$779.00';$('#due').textContent=due;
    $('#dueNote').textContent=st.cycle==='annual'?'Annual platform plan. AI billed separately each month once trial credits are used.':'$279 first month + $500 setup. AI billed separately once trial credits are used.';
  }
  if($('#pv')){$$('[data-cycle]').forEach(b=>b.addEventListener('click',()=>{st.cycle=b.dataset.cycle;r()}));
  $$('[data-ai]').forEach(b=>b.addEventListener('click',()=>{st.ai=st.ai===b.dataset.ai?'none':b.dataset.ai;r()}));
  r();}
  // ROI v26
  const sp=$('#spend'),wp=$('#waste');
  if(sp&&wp){
  const $i=id=>document.getElementById(id),fm=n=>'$'+Math.round(n).toLocaleString('en-US');
  const fill=el=>el.style.setProperty('--p',((el.value-el.min)/(el.max-el.min)*100)+'%');
  let shown=0,raf;
  const roll=(to)=>{cancelAnimationFrame(raf);const from=shown,t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/500),e=1-Math.pow(1-k,3);shown=from+(to-from)*e;$i('roiV').textContent=fm(shown);if(k<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
  const calc=()=>{const s=+sp.value,w=+wp.value,yr=s*12,bad=yr*w/100,ok=yr-bad;
    $i('spendO').textContent=fm(s);$i('wasteO').textContent=w+'%';fill(sp);fill(wp);
    roll(bad);$i('okV').textContent=fm(ok);$i('badV').textContent=fm(bad);
    const R=document.querySelector('.roi2');R.style.setProperty('--w',Math.max(w,0)+'%');
    const x=bad/3000;$i('roiX').textContent=bad>0?(x<10?x.toFixed(1):Math.round(x))+'×':'–';
    const m=bad>0?3000/(bad/12):0;$i('roiM').textContent=bad<=0?'–':m<=1?'under a month':Math.ceil(m)+' months';
    $i('payback').textContent=bad<=0?'Move the slider to see your number.':x>=1?`Win back that spend and ATC pays for itself ${x>=2?Math.floor(x)+' times':'and then some'} every year.`:'Even a small fix starts paying back the plan.';
    document.querySelectorAll('.rpre button').forEach(b=>b.classList.toggle('on',+b.dataset.w===w))};
  document.querySelectorAll('.rpre button').forEach(b=>b.addEventListener('click',()=>{wp.value=b.dataset.w;calc()}));
  [sp,wp].forEach(i=>i.addEventListener('input',calc));calc();
  }
}
}

/* ===== v5 motion ===== */
{
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const RMS=matchMedia('(prefers-reduced-motion: reduce)').matches;const RM=false; /* animations stay on; RMS only drops pointer-follow effects */
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
document.documentElement.classList.add('js');

/* scroll progress line */
const pg=document.createElement('div');pg.className='sprog';document.body.appendChild(pg);

/* headings: words rise out of a mask */
$$('.h2,.phero h1').forEach(h=>{
  if(RM||h.closest('.berg'))return;
  const wrap=n=>{[...n.childNodes].forEach(c=>{
    if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;
      if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(w));return}
      const m=document.createElement('span');m.className='wm';const i=document.createElement('span');i.className='wi';i.textContent=w;m.appendChild(i);f.appendChild(m)});c.replaceWith(f)}
    else if(c.nodeName==='EM'||c.classList&&c.classList.contains('grad')){const m=document.createElement('span');m.className='wm';const i=document.createElement('span');i.className='wi';c.replaceWith(m);i.appendChild(c);m.appendChild(i)}
    else if(c.nodeName!=='BR')wrap(c)})};
  wrap(h);$$('.wi',h).forEach((w,k)=>w.style.transitionDelay=(k*.055)+'s');h.classList.add('split');
  const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){h.classList.add('said');o.disconnect()}}),{threshold:.3});o.observe(h);
});

/* heat cells pop in by column */
$$('.heat i').forEach((c,k)=>c.style.setProperty('--n',(k%12)+Math.floor(k/12)*.6));
/* feature lists and chips stagger */
$$('.door .fl li,.goband .chip,.feat li').forEach(li=>{const sib=[...li.parentNode.children].indexOf(li);li.style.setProperty('--k',sib)});

/* stacked panels: earlier panels sink back as the next one arrives */
const doors=$$('.stack .door');
let ticking=false;
const frame=()=>{ticking=false;
  const y=scrollY,H=document.documentElement.scrollHeight-innerHeight;pg.style.transform=`scaleX(${H>0?y/H:0})`;
  if(RM||innerWidth<=900){doors.forEach(d=>d.style.removeProperty('--c'));return}
  doors.forEach((d,i)=>{const n=doors[i+1];if(!n){d.style.setProperty('--c',0);return}
    const top=parseFloat(getComputedStyle(n).top)||0, r=n.getBoundingClientRect(), dist=r.top-top, span=d.offsetHeight;
    d.style.setProperty('--c',Math.max(0,Math.min(1,1-dist/span)).toFixed(3))});
  /* start band and light section scale up as they enter */
  $$('.goband,.light').forEach(s=>{const r=s.getBoundingClientRect();const p=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight*.7)));s.style.setProperty('--e',p.toFixed(3))});
};
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(frame)}},{passive:true});addEventListener('resize',frame);frame();

/* pointer light on panels, tiles and cards */
if(fine&&!RMS){
  $$('.stack .door,.goband .opt,#stories .glass').forEach(el=>{
    el.classList.add('lit');
    el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')});
  });
  /* magnetic primary buttons */
  /* (removed in v29: buttons stay still) */
  /* art tilts gently with the pointer */
  $$('.stack .door').forEach(d=>{const a=d.querySelector('.art');if(!a)return;
    d.addEventListener('pointermove',e=>{const r=d.getBoundingClientRect();a.style.setProperty('--rx',(((e.clientY-r.top)/r.height-.5)*-4).toFixed(2)+'deg');a.style.setProperty('--ry',(((e.clientX-r.left)/r.width-.5)*5).toFixed(2)+'deg')});
    d.addEventListener('pointerleave',()=>{a.style.setProperty('--rx','0deg');a.style.setProperty('--ry','0deg')})});
}
}


/* ===== v7: feature menu follows the section you're reading ===== */
{
const links=[...document.querySelectorAll('.fnav a[href*="#"]')].filter(a=>a.pathname===location.pathname||a.getAttribute('href').split('#')[0]===location.pathname.split('/').pop());
if(links.length){
  const page=document.querySelector('.fnav a[aria-current=page]');
  const secs=links.map(a=>[a,document.getElementById(a.hash.slice(1))]).filter(x=>x[1]);
  const upd=()=>{let cur=null;secs.forEach(([a,s])=>{if(s.getBoundingClientRect().top<innerHeight*.4)cur=a});
    links.forEach(a=>a.classList.toggle('cur',a===cur));if(page)page.classList.toggle('dim',!!cur)};
  addEventListener('scroll',upd,{passive:true});upd();
}
const cur=document.querySelector('.fnav a[aria-current=page]');if(cur&&innerWidth<=1100)cur.scrollIntoView({block:'nearest',inline:'center'});
}


/* ===== v15: classy "wow" motion ===== */
{
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const RMS=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const clamp=v=>Math.max(0,Math.min(1,v));
document.documentElement.classList.add('v15');

/* hero: wrap the clear line so it can resolve from blur */
const h1=document.querySelector('.hero2 h1');
if(h1){const br=h1.querySelector('br');if(br){const s=document.createElement('span');s.className='clr';
  while(br.nextSibling)s.appendChild(br.nextSibling);h1.appendChild(s)}}

/* reading light: words brighten as you read */
const lit=$$('.berg .lead,.berg .end p,.feat .txt>p,.phero .lead,#tour .lead');
lit.forEach(p=>{
  const wrap=n=>{[...n.childNodes].forEach(c=>{
    if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;
      if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(w));return}
      const s=document.createElement('span');s.className='lw';s.textContent=w;f.appendChild(s)});c.replaceWith(f)}
    else if(c.classList&&c.classList.contains('grad')){c.classList.add('lw')}
    else if(c.nodeType===1&&c.nodeName!=='BR')wrap(c)})};
  wrap(p);p.classList.add('lit-p');p._w=$$('.lw',p);
});
const berg=document.querySelector('.berg');

/* hero copy drifts away as you scroll; panels, video and reading light follow the scroll */
const head=document.querySelector('.hero2 .head'),art=document.querySelector('.hero2 .art');
const doors=$$('.stack .door'),vid=document.querySelector('#tour .video');
let tick=false;
const frame=()=>{tick=false;const vh=innerHeight,y=scrollY;
  if(head&&y<vh*1.2){head.style.transform=`translate3d(0,${(y*.32).toFixed(1)}px,0)`;head.style.opacity=(1-clamp(y/(vh*.75))).toFixed(3);
    if(art)art.style.transform=`translate3d(0,${(y*.12).toFixed(1)}px,0) scale(${(1+clamp(y/vh)*.05).toFixed(4)})`}
  doors.forEach(d=>{const r=d.getBoundingClientRect();d.style.setProperty('--a',clamp((vh-r.top)/(vh*.7)).toFixed(3))});
  if(vid){const r=vid.getBoundingClientRect();vid.style.setProperty('--v',clamp((vh-r.top)/(vh*.85)).toFixed(3))}
  lit.forEach(p=>{const r=p.getBoundingClientRect();let pr;
    if(berg&&berg.contains(p)){const bp=parseFloat(berg.style.getPropertyValue('--p'))||0;pr=p.closest('.end')?clamp((bp-.62)/.3):clamp(bp/.45)}
    else pr=clamp((vh*.88-r.top)/(vh*.5+r.height*.6));
    const n=p._w.length;p._w.forEach((w,i)=>w.style.setProperty('--w',clamp(pr*n*1.25-i).toFixed(2)))});
};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(frame)}},{passive:true});addEventListener('resize',frame);frame();

/* smooth, weighted wheel scrolling on desktop */
if(fine&&!RMS){
  document.documentElement.style.scrollBehavior='auto';
  let target=scrollY,cur=scrollY,run=false;
  const max=()=>document.documentElement.scrollHeight-innerHeight;
  const step=()=>{cur+=(target-cur)*.1;if(Math.abs(target-cur)<.4){cur=target;run=false}
    window.scrollTo(0,cur);if(run)requestAnimationFrame(step)};
  addEventListener('wheel',e=>{
    if(e.ctrlKey||e.defaultPrevented||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
    for(let el=e.target;el&&el!==document.body&&el!==document.documentElement;el=el.parentElement){
      const o=getComputedStyle(el).overflowY;if((o==='auto'||o==='scroll')&&el.scrollHeight>el.clientHeight+1)return}
    e.preventDefault();
    if(!run){target=cur=scrollY}
    target=Math.max(0,Math.min(max(),target+e.deltaY*(e.deltaMode===1?40:e.deltaMode===2?innerHeight:1)));
    if(!run){run=true;requestAnimationFrame(step)}
  },{passive:false});
  addEventListener('scroll',()=>{if(!run){target=cur=scrollY}},{passive:true});
  /* in-page links glide too */
  document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.getAttribute('href').length<2)return;
    const t=document.querySelector(a.getAttribute('href'));if(!t)return;e.preventDefault();
    if(!run){cur=scrollY}target=Math.min(max(),t.getBoundingClientRect().top+scrollY-70);if(!run){run=true;requestAnimationFrame(step)}
    history.replaceState(null,'',a.getAttribute('href'))});
}
}

/* ===== v16: the Monday plan ticks itself off ===== */
{
const chips=[...document.querySelectorAll('.hero2 .pchip')],cnt=document.querySelector('.plan-h .cnt b');
if(chips.length){let n=0;
  chips.forEach((c,i)=>setTimeout(()=>{c.classList.add('done');if(cnt)cnt.textContent=++n},2900+i*520));
  setTimeout(()=>chips.forEach(c=>c.classList.add('float')),2300)}
}

/* ===== v18: closing ratio lens ===== */
{
const L=document.querySelector('.lens');
if(L){
  const C=[
   {k:'Team execution',t:'Execution',c:'255,143,208',v:7.9,cn:['Producer','Lead source','Audience'],vt:'Closing ratio by producer and lead source',
    lab:['Priya · web','Leah · web','Dan · web','Dan · referral'],val:[16.4,14.0,7.9,17.8],hl:2,
    ben:'Is your team closing <em>what it’s given?</em>',why:'Dan wins referrals and struggles with web leads. Coach him there, and route web leads to Priya meanwhile.',
    chk:'<b>Cross-checked</b>Same leads, same audience as the rest of the team. The gap is execution.'},
   {k:'Lead buying',t:'Lead buying',c:'182,156,255',v:4.8,cn:['Vendor','Campaign & filter set','Sub-ID'],vt:'Closing ratio by campaign and filter set',
    lab:['Set A','Set B','Set C','Set D'],val:[16.1,13.4,11.9,4.8],hl:3,
    ben:'Are you buying <em>the right leads?</em>',why:'One filter set closes at a third of the others. Tighten it, and spend that budget on the sets that close.',
    chk:'<b>Cross-checked</b>Low for every producer who worked it. It’s the leads, not the people.'},
   {k:'Buying hours',t:'Buying hours',c:'130,230,255',v:6.4,cn:['Lead hour','Cost per lead','Who’s working'],vt:'Closing ratio by lead buying hour',
    lab:['8a','10a','12p','2p','4p','6p','8p'],val:[14.8,15.8,13.2,12.1,11.0,7.2,6.4],hl:6,
    ben:'Are you buying at <em>the right times?</em>',why:'Other agencies bid on the same leads, so cost and close rate shift hour by hour. Buy in the mornings, when your team can call.',
    chk:'<b>Cross-checked</b>Evening leads cost the same, and fewer producers are on to call them.'},
   {k:'Carrier fit',t:'Carrier fit',c:'94,234,212',v:5.9,cn:['Audience','ZIP code','Your quote vs. competitor'],vt:'Closing ratio by ZIP code',
    lab:['76107','75034','76244','76008'],val:[17.6,14.1,11.3,5.9],hl:3,
    ben:'Is your rate <em>winning these customers?</em>',why:'In some ZIP codes a competitor beats your quote again and again. Buy leads where your rate wins.',
    chk:'<b>Cross-checked</b>Three producers miss in the same ZIPs. It’s the rate, not the people.'},
   {k:'Lasting growth',t:'Lasting growth',c:'110,170,255',v:8.1,cn:['New households','Bundles & requotes','Renewals'],vt:'Closing ratio by what was quoted',
    lab:['Auto only','Home only','Home + auto','Auto + renters'],val:[8.1,9.0,18.4,15.2],hl:0,
    ben:'Is new business <em>staying on the books?</em>',why:'Single-policy quotes close at half the bundle rate. Bundle at the first sale, then work renewals early.',
    chk:'<b>Cross-checked</b>Second quotes close better than first ones. After the third, let it go.'},
  ];
  const AVG=12.6,MAX=20,N=7;
  const $=s=>L.querySelector(s);
  const bars=$('.lbars'),pills=$('.pills'),vEl=$('.num .v'),dl=$('.num .dl'),ben=$('.ben'),why=$('.why'),ctx=$('.ctx'),ix=$('.ix'),vt=$('.vt'),cnx=$('.cnx'),chk=$('.lchk');
  const B=[];for(let i=0;i<N;i++){const b=document.createElement('div');b.className='b';b.style.setProperty('--k',i);b.innerHTML='<em></em><i></i><span></span>';bars.appendChild(b);B.push(b)}
  bars.style.setProperty('--avg',AVG/MAX);
  C.forEach((c,i)=>{const li=document.createElement('li'),bt=document.createElement('button');bt.type='button';bt.innerHTML='<small>'+String(i+1).padStart(2,'0')+'</small>'+c.t;bt.addEventListener('click',()=>go(i+1));li.appendChild(bt);pills.appendChild(li)});
  const PB=[...pills.querySelectorAll('button')];
  let cur=-1,shown=AVG,anim;
  const roll=to=>{cancelAnimationFrame(anim);const from=shown,t0=performance.now(),d=700;
    const f=t=>{const k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,3);shown=from+(to-from)*e;vEl.textContent=shown.toFixed(1);if(k<1)anim=requestAnimationFrame(f)};anim=requestAnimationFrame(f)};
  const swap=(el,html)=>{el.innerHTML=html;el.classList.remove('swap');void el.offsetWidth;el.classList.add('swap')};
  const set=s=>{if(s===cur)return;cur=s;
    const c=C[s-1],fin=s>C.length;
    L.classList.toggle('fin',fin);
    const col=c?c.c:'157,152,255';L.style.setProperty('--lc',col);
    ix.textContent=c?String(s).padStart(2,'0')+' / 05':(fin?'05 / 05':'00 / 05');
    L.style.setProperty('--lp',c?s/C.length:(fin?1:0));
    swap(ctx,c?c.k:'Whole agency');
    if(cnx){if(c)swap(cnx,'<small>Connects</small>'+c.cn.map(x=>'<span>'+x+'</span>').join('<i></i>'));cnx.classList.toggle('gone',!c);if(!c)cnx.classList.remove('swap')}
    if(chk){if(c)swap(chk,c.chk);chk.classList.toggle('gone',!c);if(!c)chk.classList.remove('swap')}
    if(c){roll(c.v);const d=c.v-AVG;dl.hidden=false;dl.className='dl '+(d<0?'dn':'up');dl.textContent=(d<0?'−':'+')+Math.abs(d).toFixed(1)+' pts';
      dl.style.animation='none';void dl.offsetWidth;dl.style.animation='';
      swap(ben.firstElementChild||ben,c.ben);swap(why,c.why);vt.textContent=c.vt}
    else{roll(AVG);dl.hidden=true;swap(ben.firstElementChild||ben,'Find what causes the growth stalls <em>in your own agency.</em>');
      swap(why,'');vt.textContent='Closing ratio'}
    const data=c||{lab:['Hours','Sources','Staff','ZIPs','Audience','Bundles','Requotes'],val:[12.6,12.6,12.6,12.6,12.6,12.6,12.6],hl:-1};
    B.forEach((b,i)=>{const on=i<data.val.length;b.classList.toggle('off',!on);b.classList.toggle('hl',i===data.hl);
      if(on){b.style.setProperty('--h',(data.val[i]/MAX).toFixed(3));b.querySelector('em').textContent=data.val[i].toFixed(1)+'%';b.querySelector('span').textContent=data.lab[i]}
      else b.style.setProperty('--h',0)});
    PB.forEach((p,i)=>{p.classList.toggle('on',i===s-1);p.classList.toggle('seen',i<s-1||fin)});
  };
  const go=s=>{const r=L.getBoundingClientRect(),tot=L.offsetHeight-innerHeight;window.scrollTo({top:scrollY+r.top+tot*((s-.5)/(C.length+1)),behavior:'smooth'})};
  const upd=()=>{const r=L.getBoundingClientRect(),tot=L.offsetHeight-innerHeight;const p=Math.max(0,Math.min(.9999,-r.top/tot));set(1+Math.floor(p*(C.length+1)))};
  addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);set(1);upd();
}
}

/* ===== v19: toolbar illustration logs a sale every few seconds ===== */
{
const X=document.querySelector('.tbx');
if(X){
  const ring=X.querySelector('.ring'),pv=X.querySelector('.pv'),ps=X.querySelector('.ps'),pb=X.querySelector('.pb'),cm=X.querySelector('.cm'),ai=X.querySelector('.ai'),toast=X.querySelector('.toast'),add=X.querySelector('.add'),cv=X.querySelector('.conf'),ctx=cv.getContext('2d');
  const sales=[1320,980,1650,1140,890];let prem=17000,pol=7,com=1240,items=41,k=0,timer,run=false,parts=[],raf;
  const fmt=n=>'$'+n.toLocaleString('en-US');
  const paint=()=>{ring.style.setProperty('--rp',Math.min(100,prem/250).toFixed(1));pb.style.setProperty('--pp',Math.min(100,pol/12*100)+'%');pv.textContent=fmt(prem);ps.textContent=pol;cm.textContent=fmt(com);ai.textContent=items};
  const bump=el=>{el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump')};
  const confetti=()=>{const r=X.getBoundingClientRect(),D=Math.min(devicePixelRatio||1,2);cv.width=r.width*D;cv.height=r.height*D;ctx.setTransform(D,0,0,D,0,0);
    const cols=['#82e6ff','#b69cff','#ff8fd0','#9ff5d2','#ffd37a'];const ox=r.width-90,oy=r.height-40;
    for(let i=0;i<70;i++)parts.push({x:ox,y:oy,vx:(Math.random()-.6)*7,vy:-Math.random()*9-3,r:Math.random()*Math.PI,s:3+Math.random()*4,c:cols[i%5],life:1});
    cancelAnimationFrame(raf);const f=()=>{ctx.clearRect(0,0,r.width,r.height);parts=parts.filter(p=>p.life>0);
      parts.forEach(p=>{p.vy+=.28;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=.2;p.life-=.012;ctx.save();ctx.globalAlpha=Math.max(0,p.life);ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillStyle=p.c;ctx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);ctx.restore()});
      if(parts.length)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
  const sale=()=>{const amt=sales[k++%sales.length];add.classList.add('press');setTimeout(()=>add.classList.remove('press'),220);
    setTimeout(()=>{if(pol>=12){prem=17000;pol=7;com=1240;items=41}prem+=amt;pol+=1;com+=Math.round(amt*.09);items+=1;paint();[pv,ps,cm,ai].forEach(bump);
      toast.querySelector('small').textContent='Auto · '+fmt(amt)+' premium';toast.classList.add('show');confetti();setTimeout(()=>toast.classList.remove('show'),2200)},300)};
  paint();
  new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!run){run=true;X.classList.add('on');setTimeout(()=>{ring.style.setProperty('--rp',prem/250);sale()},1400);timer=setInterval(sale,4200)}
    else if(!e.isIntersecting&&run){run=false;clearInterval(timer)}}),{threshold:.4}).observe(X);
  ring.style.setProperty('--rp',0);
}
}


/* ===== v22: the spider returns for the opening and the summary of the lens ===== */
{
const L=document.querySelector('.lens');
if(L){
  const viz=L.querySelector('.lviz'),NS='http://www.w3.org/2000/svg';
  const N=[['Execution','7.9%','255,143,208'],['Lead buying','4.8%','182,156,255'],['Buying hours','6.4%','130,230,255'],['Carrier fit','5.9%','94,234,212'],['Lasting growth','8.1%','110,170,255']];
  const W=640,H=510,cx=W/2,cy=H/2;
  const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('class','spd');svg.setAttribute('aria-hidden','true');
  let defs='<defs><radialGradient id="spc" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#8f7dff" stop-opacity=".55"/><stop offset="1" stop-color="#8f7dff" stop-opacity="0"/></radialGradient></defs>';
  let lines='',nodes='';
  N.forEach(([n,v,c],i)=>{const a=-Math.PI/2+i*Math.PI*2/N.length,x=cx+Math.cos(a)*250,y=cy+Math.sin(a)*178;
    const mx=cx+Math.cos(a+.35)*120,my=cy+Math.sin(a+.35)*90,d=`M${x.toFixed(1)} ${y.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${cx} ${cy}`;
    lines+=`<path class="ln" d="${d}" pathLength="100" style="--c:${c};--i:${i}"/><path class="pl" d="${d}" pathLength="100" style="--c:${c};--i:${i}"/>`;
    const right=Math.cos(a)>.2,left=Math.cos(a)<-.2,anchor=right?'start':left?'end':'middle',tx=x+(right?16:left?-16:0),ty=y+(Math.abs(Math.cos(a))<=.2?(Math.sin(a)<0?-46:38):-4);
    nodes+=`<g class="nd" style="--c:${c};--i:${i}"><circle class="halo" cx="${x}" cy="${y}" r="16"/><circle class="dot" cx="${x}" cy="${y}" r="5.5"/><text x="${tx}" y="${ty}" text-anchor="${anchor}"><tspan class="nm">${n}</tspan><tspan class="vv" x="${tx}" dy="22">${v}</tspan></text></g>`});
  svg.innerHTML=defs+lines+`<circle cx="${cx}" cy="${cy}" r="92" fill="url(#spc)"/><circle class="core" cx="${cx}" cy="${cy}" r="46"/><text class="cv" x="${cx}" y="${cy+8}" text-anchor="middle">12.6%</text><text class="ck" x="${cx}" y="${cy+28}" text-anchor="middle">closing ratio</text>`+nodes;
  viz.insertBefore(svg,viz.firstChild);
  const sync=()=>{const fin=L.classList.contains('fin'),ix=(L.querySelector('.ix')||{}).textContent||'';const intro=!fin&&!L.querySelector('.pills .on');
    L.classList.toggle('sp',fin||intro);L.classList.toggle('spfin',fin)};
  new MutationObserver(sync).observe(L,{attributes:true,attributeFilter:['class','style']});sync();
}
}

/* v24: light page scrollbar */
if(document.body.classList.contains('lightpage'))document.documentElement.classList.add('lp-root');

/* ===== v25: light sweeps through the start band's cards and buttons on arrival ===== */
{
const G=document.querySelector('.goband .start');
if(G){
  const opts=[...G.querySelectorAll('.opt')];
  opts.forEach(o=>{const c=document.createElement('span');c.className='cshn';o.insertBefore(c,o.firstChild);
    const b=o.querySelector('.btn');if(b){const s=document.createElement('span');s.className='shn';b.appendChild(s)}});
  let last=-1e9;
  let done=false;
  const play=()=>{if(done)return;done=true;
    opts.forEach((o,i)=>{const b=o.querySelector('.btn');
      [o,b].forEach(el=>el&&el.classList.remove('lit','glow'));void o.offsetWidth;
      if(b)setTimeout(()=>b.classList.add('lit'),400+i*350)})};
  new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)play()}),{threshold:.55}).observe(G);
}
}

/* ===== v28/v31: a video for every feature, on the features page and on each feature page ===== */
{
const mode=document.querySelector('.vmode');
const kis=[...document.querySelectorAll('a.ki')],arts=[...document.querySelectorAll('article.feat[data-video]')];
const items=mode?kis:arts;
if(items.length){
  const AR='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  const PL='<svg viewBox="0 0 10 12"><path d="M0 0l10 6-10 6z" fill="#fff"/></svg>';
  const info=el=>{if(el.matches('a.ki')){const h=el.closest('section').querySelector('.fh');
      return {t:el.querySelector('b').textContent,d:el.querySelector('span').textContent,g:h?h.textContent.replace(/^\d+/,'').trim():'',href:el.getAttribute('href')}}
    const k=el.querySelector('.kick'),h=el.querySelector('h2'),p=el.querySelector('.txt > p:not(.kick)');
    return {t:k?k.textContent:(h?h.textContent:''),d:h?h.textContent:'',g:'',href:null}};
  const label=el=>{const has=!!el.dataset.video,len=el.dataset.len||'';return has?(len?'Watch · '+len:'Watch the video'):'Video soon'};
  items.forEach((el,k)=>{const has=!!el.dataset.video;
    if(el.matches('a.ki')){const w=document.createElement('div');w.className='kw';el.parentNode.insertBefore(w,el);
      const t=document.createElement('button');t.type='button';t.className='kt';t.setAttribute('aria-label','Watch: '+info(el).t);
      t.innerHTML='<span class="g" aria-hidden="true"><i></i><i></i><i></i></span><span class="pl">'+PL+'</span><span class="ln'+(has?'':' soon')+'">'+(has?(el.dataset.len||'Watch'):'Video soon')+'</span>';
      const v=document.createElement('button');v.type='button';v.className='kv'+(has?'':' soon');v.innerHTML='<span class="p">'+PL+'</span>'+(has?(el.dataset.len?'Watch · '+el.dataset.len:'Watch'):'Video soon');
      v.setAttribute('aria-label','Watch: '+info(el).t);w.append(t,el,v);[t,v].forEach(b=>b.addEventListener('click',()=>open(k,b)))}
    else{const tx=el.querySelector('.txt');if(!tx)return;const v=document.createElement('button');v.type='button';v.className='fwv'+(has?'':' soon');
      v.innerHTML='<span class="p">'+PL+'</span><span>'+label(el)+'</span>';v.setAttribute('aria-label','Watch the video: '+info(el).t);
      tx.appendChild(v);v.addEventListener('click',()=>open(k,v))}});
  if(mode){const main=document.getElementById('main'),btns=[...mode.querySelectorAll('button')];
    const set=(m,save)=>{const w=m==='watch';main.classList.toggle('fwatch',w);mode.classList.toggle('w',w);btns.forEach(b=>b.setAttribute('aria-checked',String(b.dataset.m===m)));
      if(save){try{localStorage.setItem('atcFeatMode',m)}catch(e){}history.replaceState(null,'',w?'#watch':location.pathname)}};
    btns.forEach(b=>b.addEventListener('click',()=>set(b.dataset.m,true)));
    let m0='read';try{m0=localStorage.getItem('atcFeatMode')||'read'}catch(e){}if(location.hash==='#watch')m0='watch';set(m0,false)}
  const box=document.createElement('div');box.className='vbox';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Feature video');
  box.innerHTML='<button class="x" type="button" aria-label="Close">×</button><div class="in"><div class="scr"></div><div class="bar"><div><small></small><h3></h3><p></p><a class="link rm" href="#">Read more</a></div><div class="ctl"><button type="button" class="pv" aria-label="Previous feature">'+AR+'</button><button type="button" class="nx" aria-label="Next feature">'+AR+'</button></div></div></div>';
  document.body.appendChild(box);
  const scr=box.querySelector('.scr'),Q=s=>box.querySelector(s);let cur=0,back=null;
  if(items.length<2)Q('.ctl').style.display='none';
  const embed=u=>{let m;
    if(m=u.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{6,})/))return 'https://www.youtube-nocookie.com/embed/'+m[1]+'?rel=0&autoplay=1';
    if(m=u.match(/vimeo\.com\/(?:video\/)?(\d+)/))return 'https://player.vimeo.com/video/'+m[1]+'?autoplay=1';
    if(m=u.match(/loom\.com\/(?:share|embed)\/(\w+)/))return 'https://www.loom.com/embed/'+m[1]+'?autoplay=1';
    return null};
  const load=k=>{cur=(k+items.length)%items.length;const el=items[cur],src=el.dataset.video,I=info(el);
    Q('small').textContent=I.g;Q('small').hidden=!I.g;Q('h3').textContent=I.t;Q('p').textContent=I.d;const rm=Q('.rm');rm.hidden=!I.href;if(I.href)rm.href=I.href;
    if(!src)scr.innerHTML='<div class="emp"><b>Video coming soon</b><span>Want to see '+I.t+' now? Our team can show you live.</span><a class="btn p" href="demo.html">Book a demo '+AR+'</a></div>';
    else{const e=embed(src);scr.innerHTML=e?'<iframe src="'+e+'" title="'+I.t+'" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>':'<video src="'+src+'" controls autoplay playsinline></video>'}};
  const open=(k,from)=>{back=from;load(k);box.classList.add('open');document.documentElement.style.overflow='hidden';setTimeout(()=>Q('.x').focus(),50)};
  const close=()=>{box.classList.remove('open');document.documentElement.style.overflow='';setTimeout(()=>{scr.innerHTML=''},350);if(back)back.focus()};
  Q('.x').addEventListener('click',close);box.addEventListener('click',e=>{if(e.target===box)close()});
  Q('.pv').addEventListener('click',()=>load(cur-1));Q('.nx').addEventListener('click',()=>load(cur+1));
  addEventListener('keydown',e=>{if(!box.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')load(cur+1);if(e.key==='ArrowLeft')load(cur-1);
    if(e.key==='Tab'){const f=[...box.querySelectorAll('button,a,iframe,video')].filter(x=>x.offsetParent);const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
}
}

/* ===== v53: redrawn toolbar logs a sale every few seconds ===== */
{
const X=document.querySelector('.tb3');
if(X){
  const q=k=>X.querySelector(k),pv=q('.pv'),pn=q('.pn'),ai=q('.ai'),f1=q('.f1'),f2=q('.f2'),f3=q('.f3'),tn=q('.tn'),ta=q('.ta'),add=q('.add'),cv=q('.conf'),ctx=cv.getContext('2d');
  const sales=[1320,980,1650,1140,890];let prem=17000,pol=7,items=41,k=0,timer,run=false,parts=[],raf;
  const fmt=n=>'$'+n.toLocaleString('en-US');
  const paint=()=>{pv.textContent=fmt(prem);pn.textContent=pol;ai.textContent=items;f1.style.setProperty('--p',Math.min(100,prem/250)+'%');f2.style.setProperty('--p',Math.min(100,pol/12*100)+'%');f3.style.setProperty('--p',Math.min(100,items/60*100)+'%')};
  const bump=el=>{el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump')};
  const confetti=()=>{const r=cv.getBoundingClientRect(),D=Math.min(devicePixelRatio||1,2);cv.width=r.width*D;cv.height=r.height*D;ctx.setTransform(D,0,0,D,0,0);
    const a=add.getBoundingClientRect(),ox=a.left-r.left+a.width/2,oy=a.top-r.top;const cols=['#82e6ff','#b69cff','#ff8fd0','#9ff5d2','#ffd37a'];
    for(let i=0;i<60;i++)parts.push({x:ox,y:oy,vx:(Math.random()-.65)*6,vy:-Math.random()*8-3,r:Math.random()*3,s:3+Math.random()*4,c:cols[i%5],life:1});
    cancelAnimationFrame(raf);const f=()=>{ctx.clearRect(0,0,r.width,r.height);parts=parts.filter(p=>p.life>0);
      parts.forEach(p=>{p.vy+=.26;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=.2;p.life-=.013;ctx.save();ctx.globalAlpha=Math.max(0,p.life);ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillStyle=p.c;ctx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);ctx.restore()});
      if(parts.length)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
  const sale=()=>{const amt=sales[k++%sales.length];add.classList.add('press');setTimeout(()=>add.classList.remove('press'),220);
    setTimeout(()=>{if(pol>=12){prem=17000;pol=7;items=41}prem+=amt;pol+=1;items+=1;paint();[pv,pn.parentNode,ai].forEach(bump);
      ta.textContent='Auto · '+fmt(amt)+' premium';tn.classList.add('show');confetti();setTimeout(()=>tn.classList.remove('show'),2400)},300)};
  paint();
  new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!run){run=true;setTimeout(sale,1200);timer=setInterval(sale,4400)}
    else if(!e.isIntersecting&&run){run=false;clearInterval(timer)}}),{threshold:.4}).observe(X);
}
}
