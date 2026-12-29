{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$('#app'),dlg=$('#help'),KEY='filmappka1',still=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- ryciny ---------- */
// Kadry: środek x, y i szerokość wycinka jako część ryciny; jeden na każde pytanie.
const SZ={acting:[1900,1388],plot:[1500,1939],soundtrack:[1600,2335],mood:[1600,2124],scenography:[1331,1745],buduje:[1100,1536],wenus:[1100,1510],jazda:[1100,1464],gada:[1100,1508],pictures:[1700,1477],essence:[1600,2040],personal:[1600,1779],judge:[1700,2414],fame:[1062,1035],fall:[1600,1609],angel:[1300,1819],demons:[1700,2280],limbo:[1500,1039],waga:[1100,1509],slepa:[1100,1482],stary:[1100,1543],lustro:[1100,1526],osiol:[1000,922],gruba:[900,1117],chuda:[900,1132]};
const CAM={acting:[[.76,.36,.62],[.85,.22,.46],[.28,.36,.62],[.28,.18,.46]],
plot:[[.62,.32,.86],[.5,.42,.5],[.72,.2,.52],[.36,.87,.7],[.28,.14,.62]],
soundtrack:[[.34,.42,.56],[.5,.4,1],[.72,.47,.56]],
mood:[[.6,.42,.92],[.74,.36,.52],[.22,.68,.56]],
scenography:[[.5,.5,1],[.68,.48,.46],[.5,.82,.82]],
composition:[[.5,.42,1],[.5,.32,1],[.6,.5,.9],[.62,.5,.84]],
pictures:[[.5,.45,1],[.56,.42,.46],[.2,.6,.5],[.34,.2,.62],[.56,.42,.72],[.76,.36,.54]],
essence:[[.52,.34,.86],[.52,.76,.6]],
personal:[[.5,.42,.92],[.44,.35,.5],[.5,.72,.56]]};
// Kompozycja: każde pytanie ma własną rycinę.
const PIC={composition:['buduje','wenus','jazda','gada']},pic=(id,i=0)=>PIC[id]?.[i]??id;
const film=(id,cls='')=>`<img class="film ${cls}" src="img/${id}.webp" width="${SZ[id][0]}" height="${SZ[id][1]}" alt="" data-id="${id}">`;
// Kadr: x, y środka i szerokość; niski ekran oddala, żeby scena się zmieściła.
const fit=(el,[x,y,w])=>{const v=el.parentElement,vw=v.clientWidth,vh=v.clientHeight,[iw,ih]=SZ[el.dataset.id],s=Math.max(Math.min(vw/(w*iw),vh/(.757*w*iw)),(vw+16)/iw,(vh+16)/ih),c=(p,n,m)=>Math.min(-8,Math.max(m-n+8,p));
  el.style.transform=`translate(${c(vw/2-x*iw*s,iw*s,vw)}px,${c(vh*.48-y*ih*s,ih*s,vh)}px) scale(${s})`};

/* ---------- stan ---------- */
const blank={set:{w:Array(9).fill(2),up:0,ready:false},draft:null};
let S;try{S={...blank,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{S=blank}
if(!Array.isArray(S.set?.w)||S.set.w.length!=9)S.set=blank.set;
speak(S.lang);
const W=()=>S.set.w,A=()=>(S.draft??={a:{}}).a,buzz=n=>{try{navigator.vibrate?.(n||9)}catch{}};
const got=c=>{const v=A()[c.id];return Array.isArray(v)?v:[]};
const part=c=>{const x=got(c).filter(n=>n>=0);return x.length?x.reduce((a,b)=>a+b,0)/(x.length*2):null};
const total=()=>{let s=0,t=0;CATS.forEach((c,i)=>{const p=part(c);if(p!=null&&W()[i]>0){s+=W()[i]*p;t+=W()[i]}});return t?1+9*s/t:null};
const mark10=p=>Math.round(1+9*p);
const band=n=>n>=7?2:n>=4?1:0; // z oceny 1-10, więc podział zawsze zgadza się z liczbą
const active=()=>CATS.filter((c,i)=>W()[i]>0);
const list=()=>active().flatMap((c,ci)=>c.c.map(([n,t,,h],i)=>({c,ci,i,t,h})));
const ansOf=x=>{const v=got(x.c)[x.i];return v>=0?v:null};
const todo=()=>list().findIndex(x=>ansOf(x)==null),started=()=>active().some(c=>part(c)!=null),done=()=>started()&&todo()<0;
const nm=c=>c.s||c.n;

/* ---------- zapis: telefon od razu ---------- */
const local=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const push=()=>{};
const saveSet=()=>{S.set.up=Date.now();local();push()};

/* ---------- instalacja: tylko w wersji PWA (html data-pwa), znika po zainstalowaniu ---------- */
const PWA='pwa' in document.documentElement.dataset;let ip=null;
const standalone=()=>navigator.standalone===true||matchMedia('(display-mode:standalone)').matches;
const canAdd=()=>PWA&&!standalone()&&!S.added;
if(PWA){addEventListener('beforeinstallprompt',e=>{e.preventDefault();ip=e;if(S.added){delete S.added;local();if($('.wel'))render()}});
  addEventListener('appinstalled',()=>{ip=null;S.added=1;local();if(dlg.open)dlg.close();if($('.wel'))render()})}
const SHARE=()=>`<svg viewBox="0 0 24 24" role="img" aria-label="${T.share}"><path d="M12 15V3M7.500 7L12 2.500 16.500 7M8 10.500H5.500V21h13V10.500H16"/></svg>`,DOTS=v=>`<svg viewBox="0 0 24 24" role="img" aria-label="menu"><path stroke-width="4" d="${v?'M12 5v.01M12 12v.01M12 19v.01':'M5 12h.01M12 12h.01M19 12h.01'}"/></svg>`;
const steps=()=>{const u=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(u)||/Mac/.test(u)&&navigator.maxTouchPoints>1;
  return ios?T.ios(SHARE(),DOTS()):/Android/.test(u)?T.android(DOTS(1)):T.desk};

/* ---------- ekrany ---------- */
const route=()=>location.hash.slice(1);let quiet='',back=0;
const go=h=>{if(route()==h)render();else location.hash=h};
const ic=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const MENU=ic('<path d="M3 7h18M3 12h18M3 17h18"/>'),SHUT=ic('<path d="M6 6l12 12M18 6L6 18"/>');
const bt=(t,d,k='')=>`<button class="bt cut ${k}" ${d}>${t}</button>`;
const menu=()=>`<button class="ico" data-act="menu" aria-label="${T.menu}">${MENU}</button>`;
// Nagłówek pytania: romby = pytania w kategorii, linia = cały film.
const steps4=x=>x.c.c.map((_,i)=>`<b class="${i==x.i?'cu':got(x.c)[i]>=0?'on':''}"></b>`).join('');
const LINKS=()=>`<nav class="lnk" aria-label="${T.rateOn}">${[['Filmweb','https://www.filmweb.pl'],['IMDb','https://www.imdb.com'],['Rotten Tomatoes','https://www.rottentomatoes.com']].map(([n,u])=>`<a class="cut" target="_blank" rel="noopener" href="${u}">${n}</a>`).join('')}</nav>`;
// Adres Oscars Mates: pusty = reklama bez przycisku. Logo: oryginalny plik z ich repozytorium.
// Napiwek: pusty adres = nigdzie się nie pokazuje.
const MAIL='lunaenumen@gmail.com';
const ALE='https://buy.stripe.com/7sY6ozaCf53sfK4b9N5AQ00',ale=c=>ALE?`<a class="${c}" target="_blank" rel="noopener" href="${ALE}">${T.ale}</a>`:'';
const MATES='https://oscars-mates.kalinka.cat/';
// About. Treść z notatek projektu (Overview): po co oceniać części, jak używać, czemu bez tytułu. Rycina zawsze o tym, co mówi tekst obok.
// Każda rycina w About ma te same proporcje, a pod nią nagłówek w tym samym stylu (pytanie albo przysłowie).
const RY=1.1,cut=(id,x,y,w,ar)=>{const[W,H]=SZ[id];return`<img src="img/${id}.webp" alt="" style="width:${100/w}%;left:${-100*x/w}%;top:${-100*y*H/(w*W/ar)}%">`},strip=(id,z,x,y,w,ar)=>`<div class="str" style="--z:var(--z${z});--ar:${ar}">${cut(id,x,y,w,ar)}<div class="gr"></div></div>`,
pair=(a,b)=>`<div class="str duo" style="--z:var(--z2);--ar:${RY}" aria-hidden="true">${[a,b].map(i=>`<div>${cut(i,i=='gruba'?.2:.24,0,.72,RY/2)}<b>7</b></div>`).join('')}<div class="gr"></div></div>`;
// Afisz Oscars Mates: szerokość słowa w em, żeby każdy wiersz nagłówka zajmował całą szerokość arkusza.
const AFISZ={"Outwatch":3.186,"neighbour":3.607,"Prześcignij":3.946,"bliźniego":3.19};
const INFO=()=>{const t=T.info(PWA),h=x=>`<h2>${x[0]}</h2>${x.slice(1).map(p=>`<p>${p}</p>`).join('')}`,dl=a=>`<dl>${a.map(([k,d])=>`<div><dt>${k}</dt><dd>${d}</dd></div>`).join('')}</dl>`;
return`<section class="gi top1"><h1 tabindex="-1">${t.is[0]}</h1><p class="led">${t.is[1]}</p></section>
<section class="gi"><h2>${t.how}</h2><ol class="stp">${t.steps.map(([k,d],i)=>`<li><b>${k}</b><p>${d}</p>${i==1?'<div class="ans" aria-hidden="true"><i class="p0"></i><i class="p1"></i><i class="p2"></i></div>':''}</li>`).join('')}</ol></section>
${t.why.map(([q,z,...d],i)=>`${[pair('gruba','chuda'),strip('stary',0,0,.265,1,RY),strip('osiol',1,0,0,1,RY),strip('slepa',2,0,.075,1,RY),strip('lustro',0,.15,.27,.85,RY)][i]}<section class="gi he"><h2>${q}</h2>${z?`<p class="prz">${z}</p>`:''}${d.map(p=>`<p>${p}</p>`).join('')}${i==1?`<ul class="osm">${t.eights.map((x,j)=>`<li><i aria-hidden="true">8</i><b>A.D. ${j?1420:1410}</b>${x}</li>`).join('')}</ul>`:''}</section>`).join('\n')}
<section class="gi">${h(t.count)}<ul class="sc">${t.bands.map(([n,r],i)=>`<li class="s${i}"><b>${n}</b>${r}</li>`).join('')}</ul></section>
<section class="gi sv">${h(t.saved)}${PWA?dl(t.keep):''}</section>
<section class="ad"><div class="pla"><p class="oto">${t.ad[1]}</p><h2>${t.ad[0].map(x=>AFISZ[x]?`<span style="--w:${AFISZ[x]}">${x}</span>`:`<i>${x}</i>`).join(' ')}</h2><div class="zn"><img src="img/oscarsmates.svg" width="179" height="267" alt="Oscars Mates"></div><p class="kto">${t.ad[2].replace(/: (.*)/,': <b>$1</b>')}</p>${MATES?`<a class="bt cut" target="_blank" rel="noopener" href="${MATES}">${t.ad[3]}</a>`:''}</div>${t.ad[4]?`<small>${t.ad[4]}</small>`:''}</section>
<section class="gi cr"><h2>${t.cred[0]}</h2>${dl(t.cred[1])}<p>${t.cred[2]}</p><h2 class="ct">${t.contact}</h2><p><a class="ml" href="mailto:${MAIL}">${MAIL}</a></p></section>`};
// Odważnik z uchem: trzy rozmiary to trzy wagi, pełny = wybrany.
const WT='<svg viewBox="0 0 28 30" aria-hidden="true"><circle cx="14" cy="5.500" r="4"/><path d="M10 9.500h8l1 4c3 .8 4.600 2.600 5.100 5.200l1.700 8.600a1.200 1.200 0 0 1-1.200 1.400H3.400a1.200 1.200 0 0 1-1.200-1.400l1.700-8.600c.5-2.600 2.100-4.400 5.100-5.200z"/></svg>';
const V={
info(){app.className='inf z1';app.innerHTML=`<div class="view">${film('waga','now')}<div class="gr"></div></div><button class="ico x" data-act="leave" aria-label="${T.close}">${SHUT}</button><main class="pan"><div class="lo">${INFO()}</div></main>`;
  fit($('.film'),[.47,.43,1])},
welcome(){const p=started();app.className='wel z0';app.innerHTML=`<div class="view">${film('judge')}<div class="gr"></div></div><main class="pan"><h1 tabindex="-1"><span>Film</span> Purgatory</h1>${menu()}<p>${T.start}</p>${bt(done()?T.see:p?T.cont:T.open,S.set.ready?'data-act="resume"':'data-go="weights"')}<div class="un"><button data-go="weights">${T.weights}</button>${p?`<button data-act="reset">${T.fresh}</button>`:''}</div></main>`;
  const f=$('.film');fit(f,[.5,.24,1])},
weights(){app.className='wts z1';app.innerHTML=`<div class="view side">${film('judge')}<div class="gr"></div></div><main class="pan"><div class="hd"><h1 tabindex="-1">${T.what}</h1><button data-act="even">${T.reset}</button></div><p class="say" aria-live="polite"></p><div class="sets" role="group" aria-label="${T.sets}">${VIBES.map((v,i)=>`<button data-set="${i}"><i style="--p:url(img/${KEYS[i]}.png)"></i>${v[0]}</button>`).join('')}</div><div class="mx"><div class="hdr" aria-hidden="true"><span></span>${T.imp.map(t=>`<span>${t}</span>`).join('')}</div>${CATS.map((c,i)=>`<div class="r" data-w="${i}" role="radiogroup" aria-label="${c.n}"><button class="nm" data-guide="${i}">${nm(c)}</button>${T.imp.map((t,k)=>`<button role="radio" class="d d${k}" data-k="${k}" aria-label="${t}">${k?WT:'<i></i>'}</button>`).join('')}</div>`).join('')}</div></main><footer class="ft">${bt(done()?T.see:started()?T.back2:T.open,'data-act="resume"')}</footer>`;
  const f=$('.film');fit(f,[.86,.56,.5]);paint()},
rate(i){const x=Q[i];app.className='rate';app.innerHTML=`<div class="view"></div><main class="pan"><header class="top"><h1 tabindex="-1"></h1><span class="lz" role="img"></span>${menu()}</header><div class="rule" role="img"><i></i></div><div class="ask" aria-live="polite"></div><div class="pads" role="radiogroup" aria-label="${T.answer}">${T.ans.map((t,v)=>`<button class="pad cut p${v}" role="radio" data-v="${v}"><i></i><span>${t}</span></button>`).join('')}</div><div class="un"><button data-act="prev">${T.back}</button><button class="nx cut" data-act="next">${T.next}</button></div></main>`;
  qi=i;lastC=null;pads($('.pads'));show()},
score(){const s=total(),n=Math.round(s),b=band(n),P=active();
  const st=n==10?0:n>=7?1:n>=4?2:n>=2?3:4,ART=[['fame','top'],['angel',''],['limbo',''],['fall',''],['demons','']];
  app.className='end z'+b;app.innerHTML=`<div class="view"><div class="world">${ART.map(([id],k)=>`<div class="st s${k}"><img src="img/${id}.webp" alt=""></div>`).join('')}<div class="gr"></div></div><b class="num${n>9?' two':''}">${n}</b></div><main class="pan"><h1 tabindex="-1">${T.line[n]}</h1><p class="dec">${T.dec(s)}</p><ul class="cs" style="--n:${Math.ceil(P.length/2)}">${[...P].sort((x,y)=>mark10(part(y))-mark10(part(x))).map(c=>`<li>${nm(c)}<b>${mark10(part(c))}</b></li>`).join('')}</ul>${LINKS()}${bt(T.another,'data-act="reset"')}<div class="un"><button data-act="last">${T.back}</button>${ale('ale')}<button data-go="weights">${T.weights}</button></div></main>`;
  ride(st,n)}};

/* ---------- wagi ---------- */
let vi=-1;
const say=()=>{const w=W(),m=Math.max(...w),f=x=>CATS.filter((c,i)=>x(w[i])).map(nm);return T.say(f(v=>v),f(v=>v==m))};
function paint(){const w=W();vi=VIBES.findIndex(v=>v[2].join()==w.join());
  $$('[data-set]').forEach((b,i)=>b.setAttribute('aria-pressed',i==vi));$('.say').textContent=vi<0?say():VIBES[vi][1]+'.';$('[data-act=even]').style.visibility=w.every(v=>v==2)?'hidden':'';
  $$('.r').forEach((r,i)=>{r.classList.toggle('off',!w[i]);$$('.d',r).forEach((b,k)=>{b.setAttribute('aria-checked',k==w[i]);b.tabIndex=k==w[i]?0:-1})})}
const setW=(i,k)=>{if(W()[i]==k)return;if(!k&&active().length==1){$('.say').textContent=T.one;return}W()[i]=k;saveSet();paint();buzz()};

/* ---------- ocenianie ---------- */
let Q=[],qi=0,lastC=null,lock=0;
const at=i=>{qi=i;quiet='rate-'+(i+1);location.hash=quiet;if(route()!=quiet)quiet=''};
const tint=b=>app.style.setProperty('--z',`var(--z${b??1})`); // 0-2, bez odpowiedzi złoto
function show(){const x=Q[qi],c=x.c,v=$('.view'),was=ansOf(x);
  const p=pic(c.id,x.i);if(lastC!==p){const same=lastC&&PIC[c.id]?.includes(lastC);const old=$('.film',v)?.parentElement;const d=document.createElement('div');d.className='wit';d.innerHTML=film(p,'now')+'<div class="gr"></div>';v.append(d);fit(d.firstChild,CAM[c.id][x.i]);
    if(old&&!still)d.animate(same?[{opacity:0},{opacity:1}]:[{transform:'translateY(100%)'},{transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'}).onfinish=()=>old.remove();else old?.remove();
    d.firstChild.getBoundingClientRect();d.firstChild.classList.remove('now');lastC=p}
  else fit($('.wit:last-child .film',v),CAM[c.id][x.i]);
  const n=Q[qi+1];if(n)new Image().src=`img/${pic(n.c.id,n.i)}.webp`;
  tint(was);$('.top h1').textContent=nm(c);const L=$('.lz'),R=$('.rule');L.innerHTML=steps4(x);L.setAttribute('aria-label',T.qOf(x.i+1,c.c.length));R.firstChild.style.width=(qi+1)/Q.length*100+'%';R.setAttribute('aria-label',T.allOf(qi+1,Q.length));
  $('.ask').innerHTML=`<div class="in"><h2>${x.t}</h2><p>${x.h}</p></div>`;sel($('.pads'),was);
  $('[data-act=prev]').style.visibility=qi?'':'hidden';$('[data-act=next]').style.visibility=was==null?'hidden':''}
const sel=(p,w)=>$$('.pad',p).forEach((b,k)=>{const v=+b.dataset.v;b.classList.remove('dn','hit','not');b.setAttribute('aria-checked',v===w);b.tabIndex=v===w||w==null&&!k?0:-1});
function commit(v){if(lock)return;lock=1;const x=Q[qi],a=A();if(!Array.isArray(a[x.c.id]))a[x.c.id]=x.c.c.map(()=>-1);a[x.c.id][x.i]=v;local();buzz(14);
  $$('.pad').forEach(b=>{const h=+b.dataset.v==v;b.classList.remove('dn');b.classList.toggle('hit',h);b.classList.toggle('not',!h)});tint(v);
  setTimeout(()=>{lock=0;step()},still?90:290)}
function step(){const x=Q[qi];if(qi==Q.length-1){const t=todo();if(t>=0){at(t);return show()}S.ride=1;return go('score')}at(qi+1);show()}
// Przycisk reaguje od razu pod palcem; można przesunąć na sąsiedni, a zjechanie poza pola anuluje.
function pads(p){const B=$$('.pad',p);let z=null,on=false;
  const aim=e=>{const r=p.getBoundingClientRect(),out=e.clientY<r.top-24||e.clientY>r.bottom+24||e.clientX<r.left-24||e.clientX>r.right+24,k=out?null:B[Math.max(0,Math.min(2,Math.floor((e.clientX-r.left)/r.width*3)))];if(k===z)return;z=k;B.forEach(b=>b.classList.toggle('dn',b===z));if(z&&e.type!='pointerdown')buzz(5)};
  const stop=ok=>{if(!on)return;on=false;B.forEach(b=>b.classList.remove('dn'));if(ok&&z)commit(+z.dataset.v)};
  p.addEventListener('pointerdown',e=>{if(e.button||on||lock)return;on=true;z=null;try{p.setPointerCapture(e.pointerId)}catch{}aim(e)});
  p.addEventListener('pointermove',e=>on&&aim(e));p.addEventListener('pointerup',()=>stop(true));p.addEventListener('pointercancel',()=>stop(false));
  p.addEventListener('click',e=>{const b=e.target.closest('.pad');if(b&&e.detail===0)commit(+b.dataset.v)})}

/* ---------- sąd ostateczny ---------- */
let rt=0;
function ride(st,n){const w=$('.world'),el=$('.num'),tone=v=>{for(const k of[0,1,2])app.classList.toggle('z'+k,k==band(v))},end=()=>{tone(n);cancelAnimationFrame(rt);w.style.transform=`translateY(${-st*20}%)`;el.textContent=n;app.classList.add('in');buzz([12,70,40])};
  const run=S.ride;delete S.ride;local();if(!run||still)return end();
  const d=1100+(4-st)*560,t0=performance.now();w.style.transform='translateY(-80%)';el.textContent=1;tone(1);
  const f=t=>{const k=Math.min(1,(t-t0-350)/d);if(k<0){rt=requestAnimationFrame(f);return}const e=k<.5?2*k*k:1-(2-2*k)**2/2;w.style.transform=`translateY(${-(80-(4-st)*20*e)}%)`;const v=Math.max(1,Math.round(1+(n-1)*e));el.textContent=v;tone(v);if(k<1)rt=requestAnimationFrame(f);else end()};
  rt=requestAnimationFrame(f);$('.view').addEventListener('click',end,{once:true})}

/* ---------- okna i zdarzenia ---------- */
const sheet=(h,k='')=>{dlg.className=k;dlg.innerHTML=`<button class="ico" data-close="1" aria-label="${T.close}">${SHUT}</button>${h}`;edges(dlg);dlg.showModal();dlg.scrollTop=0};
const guide=i=>{const c=CATS[i];sheet(`<div class="gp">${film(pic(c.id),'now')}<div class="gr"></div></div><div class="gt"><h2 id="help-title">${c.n}</h2><p>${c.lead}</p>${c.c.map(k=>`<h3>${k[0]}</h3><p>${k[3]}</p>`).join('')}<h3>${T.not}</h3><p>${c.not.join('. ')}.</p></div>`,'gd');fit($('.film',dlg),CAM[c.id][0])};
// Cofnięcie skasowanych odpowiedzi: pasek na górze przez 7 sekund, nie zasłania pól.
let ut=0;const U=$('#undo'),undo=f=>{clearTimeout(ut);const off=()=>{clearTimeout(ut);U.hidden=true};U.innerHTML=`<div class="cut"><span>${T.cleared}</span><button>${T.undo}</button></div>`;U.hidden=false;edges(U);$('button',U).onclick=()=>{off();f();buzz()};ut=setTimeout(off,7000)};
const ACT={
menu(){sheet(`<h2 id="help-title" class="sr">${T.menu}</h2>${started()||/^(rate|score)/.test(route())?`<button class="cut nw" data-menu="new">${T.over}</button>`:''}<div class="ap">${bt(T.weights,'data-menu="weights"')}${canAdd()?bt(T.install,'data-menu="install"'):''}${bt(T.about,'data-menu="info"')}${ale('bt cut ink')}</div><button class="lg" lang="en" data-menu="swap">${T.swap}</button>`,'mn')},
// Zmiana języka: ten sam ekran, wagi i odpowiedzi zostają.
swap(){S.lang=S.lang=='pl'?'en':'pl';local();speak(S.lang);app.innerHTML='';render()},
async install(){if(ip){const e=ip;ip=null;e.prompt();return}sheet(`<div class="gt add"><h2 id="help-title">${T.install}</h2><ol>${steps().map(s=>`<li><span>${s}</span></li>`).join('')}</ol></div>`)},
leave(){back?history.back():go('welcome')},
even(){S.set.w=Array(9).fill(2);saveSet();paint();buzz()},
resume(){S.set.ready=true;saveSet();const t=todo();if(t<0)return go('score');go('rate-'+(t+1))},
reset(){const d=S.draft,h=route(),was=started();S.draft={a:{}};local();Q=list();go('rate-1');if(was)undo(()=>{S.draft=d;local();Q=list();go(h)})},last(){go('rate-'+list().length)},
prev(){if(lock)return;if(qi){at(qi-1);show()}},next(){if(lock||ansOf(Q[qi])==null)return;step()}};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b){if(e.target==dlg)dlg.close();return}const d=b.dataset;
  if(d.close)return dlg.close();if(d.guide){if(dlg.open)dlg.close();return guide(+d.guide)}
  if(d.menu){dlg.close();return ACT[d.menu]?ACT[d.menu]():d.menu=='new'?ACT.reset():go(d.menu)}
  if(d.go)return go(d.go);if(d.act)return ACT[d.act]();
  if(d.set){S.set.w=[...VIBES[+d.set][2]];saveSet();paint();buzz();return}
  if(d.k)setW(+b.closest('.r').dataset.w,+d.k)});
document.addEventListener('keydown',e=>{if(dlg.open||e.ctrlKey||e.metaKey||e.altKey)return;const r=e.target.closest?.('[role=radiogroup]'),s={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];
  if(r&&s){e.preventDefault();const B=$$('[role=radio]',r),b=B[Math.max(0,Math.min(B.length-1,B.indexOf(document.activeElement)+s))];b.focus();if(b.dataset.k)setW(+r.dataset.w,+b.dataset.k);return}
  if(!$('.pads'))return;
  const k={1:0,2:1,3:2,n:0,m:1,y:2}[e.key.toLowerCase()];if(k!=null)commit(k);if(e.key=='Backspace')ACT.prev()});
function render(){cancelAnimationFrame(rt);lock=0;let[h,a]=route().split('-');if(h=='settings')h='weights';if(!Object.hasOwn(V,h))h='welcome';Q=list();
  if(h=='rate'&&(!S.set.ready||!Q[a-1])||h=='score'&&!done())h='welcome';
  if(h=='rate'&&$('.pads')){qi=a-1;return show()}
  app.removeAttribute('style');V[h](a-1);edges(app);scrollTo(0,0);app.scrollTop=0;$('h1[tabindex]')?.focus({preventScroll:true})}
addEventListener('hashchange',()=>{back=1;if(quiet&&route()===quiet){quiet='';return}quiet='';if(dlg.open)dlg.close();render()});
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{const h=route().split('-')[0];if(h=='rate'&&$('.wit')){$$('.film').forEach(f=>fit(f,CAM[Q[qi].c.id][Q[qi].i]))}else if($('.film',app))fit($('.film',app),h=='weights'?[.86,.56,.5]:h=='info'?[.47,.43,1]:[.5,.24,1])},80)});
render();
}
