{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$('#app'),dlg=$('#help'),KEY='filmappka1',still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const IMP=['Skip','Less','Normal','More'];
// Wyrok na ocenę 1-10
const LINE=[,'Burn the reels','Cast into hell','Damned','On probation','In limbo','Let off','Forgiven','Saved','Damned good','Canonised'];

/* ---------- ryciny ---------- */
// Kadry: środek x, y i szerokość wycinka jako część ryciny; jeden na każde pytanie.
const SZ={acting:[1900,1388],plot:[1500,1939],soundtrack:[1600,2335],mood:[1600,2124],scenography:[1331,1745],composition:[1600,2438],pictures:[1700,1477],essence:[1600,2040],personal:[1600,1779],judge:[1700,2414],fame:[1062,1035],fall:[1600,1609],angel:[1300,1819],demons:[1700,2280],limbo:[1500,1039]};
const CAM={acting:[[.76,.36,.62],[.85,.22,.46],[.28,.36,.62],[.28,.18,.46]],
plot:[[.62,.32,.86],[.5,.42,.5],[.72,.2,.52],[.36,.87,.7],[.28,.14,.62]],
soundtrack:[[.34,.42,.56],[.5,.4,1],[.72,.47,.56]],
mood:[[.6,.42,.92],[.74,.36,.52],[.22,.68,.56]],
scenography:[[.5,.5,1],[.68,.48,.46],[.5,.82,.82]],
composition:[[.55,.32,.95],[.34,.64,.7],[.7,.3,.52],[.84,.78,.46]],
pictures:[[.5,.45,1],[.56,.42,.46],[.2,.6,.5],[.34,.2,.62],[.56,.42,.72],[.76,.36,.54]],
essence:[[.52,.34,.86],[.52,.76,.6]],
personal:[[.5,.42,.92],[.44,.35,.5],[.5,.72,.56]]};
const film=(id,cls='')=>`<img class="film ${cls}" src="img/${id}.webp" width="${SZ[id][0]}" height="${SZ[id][1]}" alt="" data-id="${id}">`;
const fit=(el,[x,y,w])=>{const v=el.parentElement,vw=v.clientWidth,vh=v.clientHeight,[iw,ih]=SZ[el.dataset.id],s=Math.max(vw/(w*iw),(vw+16)/iw,(vh+16)/ih),c=(p,n,m)=>Math.min(-8,Math.max(m-n+8,p));
  el.style.transform=`translate(${c(vw/2-x*iw*s,iw*s,vw)}px,${c(vh*.48-y*ih*s,ih*s,vh)}px) scale(${s})`};

/* ---------- stan ---------- */
const blank={set:{w:Array(9).fill(2),up:0,ready:false},draft:null};
let S;try{S={...blank,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{S=blank}
if(!Array.isArray(S.set?.w)||S.set.w.length!=9)S.set=blank.set;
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
const SHARE='<svg viewBox="0 0 24 24" role="img" aria-label="Share"><path d="M12 15V3M7.500 7L12 2.500 16.500 7M8 10.500H5.500V21h13V10.500H16"/></svg>',DOTS=v=>`<svg viewBox="0 0 24 24" role="img" aria-label="menu"><path stroke-width="4" d="${v?'M12 5v.01M12 12v.01M12 19v.01':'M5 12h.01M12 12h.01M19 12h.01'}"/></svg>`;
const steps=()=>{const u=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(u)||/Mac/.test(u)&&navigator.maxTouchPoints>1;
  return ios?[`Tap ${SHARE} in Safari. If it’s hidden, tap ${DOTS()} first.`,'Choose <b>Add to Home Screen</b>.','Tap <b>Add</b>.']
  :/Android/.test(u)?[`Tap ${DOTS(1)} in Chrome.`,'Choose <b>Install</b> or <b>Add to Home screen</b>.','Confirm.']
  :['In Chrome or Edge, click the install icon in the address bar.','In Safari on a Mac, choose <b>File</b>, then <b>Add to Dock</b>.']};

/* ---------- ekrany ---------- */
const route=()=>location.hash.slice(1);let quiet='',back=0;
const go=h=>{if(route()==h)render();else location.hash=h};
const ic=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const MENU=ic('<path d="M3 7h18M3 12h18M3 17h18"/>'),SHUT=ic('<path d="M6 6l12 12M18 6L6 18"/>');
const bt=(t,d,k='')=>`<button class="bt cut ${k}" ${d}>${t}</button>`;
const menu=`<button class="ico" data-act="menu" aria-label="Menu">${MENU}</button>`;
// Nagłówek pytania: romby = pytania w kategorii, linia = cały film.
const steps4=x=>x.c.c.map((_,i)=>`<b class="${i==x.i?'cu':got(x.c)[i]>=0?'on':''}"></b>`).join('');
const LINKS=`<nav class="lnk" aria-label="Rate it on">${[['Filmweb','https://www.filmweb.pl'],['IMDb','https://www.imdb.com'],['Rotten Tomatoes','https://www.rottentomatoes.com']].map(([n,u])=>`<a class="cut" target="_blank" rel="noopener" href="${u}">${n}</a>`).join('')}</nav>`;
// Adres Oscars Mates: pusty = reklama bez przycisku. Logo: oryginalny plik z ich repozytorium.
// Napiwek: pusty adres = nigdzie się nie pokazuje.
const ALE='https://buy.stripe.com/7sY6ozaCf53sfK4b9N5AQ00',ale=c=>ALE?`<a class="${c}" target="_blank" rel="noopener" href="${ALE}">Buy me an ale</a>`:'';
const MATES='https://oscars-mates.kalinka.cat/';
// About. Treść z notatek projektu (Overview): po co oceniać części, jak używać, czemu bez tytułu. Rycina zawsze o tym, co mówi tekst obok.
const strip=(id,z,x,y,w)=>{const[W,H]=SZ[id];return`<div class="str" style="--z:var(--z${z})"><img src="img/${id}.webp" alt="" style="width:${100/w}%;left:${-100*x/w}%;top:${-100*y*H/(w*W/1.6)}%"><div class="gr"></div></div>`};
const STEPS=()=>[
['Choose what counts most','Take one of the eight ready-made sets, or decide about each category yourself. You only do this once, and you can change it later.'],
['Watch a film and answer',`One question at a time: Yes, Meh or No. It’s easiest right after the film, while you still remember it.${PWA?' It works without internet, so the cinema is fine too.':''}`],
['Read the verdict','You get a score from 1 to 10, and below it a score for each category.'],
['Use the score where you keep your films','On Filmweb, IMDb, Rotten Tomatoes or in your own notebook.']];
const INFO=()=>`<section class="gi top1"><h1 tabindex="-1">What is Film Purgatory?</h1><p class="led">A calculator for film lovers. You answer short questions about a film you’ve seen, and it works out one fair score from 1&nbsp;to&nbsp;10.</p></section>
<section class="gi"><h2>How do I use it?</h2><ol class="stp">${STEPS().map(([t,d],i)=>`<li><b>${t}</b><p>${d}</p>${i==1?'<div class="ans" aria-hidden="true"><i class="p0"></i><i class="p1"></i><i class="p2"></i></div>':''}</li>`).join('')}</ol></section>
${strip('mood',0,.33,.25,.67)}<section class="gi he"><h2>Why not just give it a 7?</h2><p>Because almost everything ends up as a 6, a 7 or an 8, mostly depending on how you feel right after. One film gets its 7 for the music, another for the ending. After a while two films have the same number, though you liked one of them more.</p><p>Here you judge the parts: acting, plot, soundtrack and six more. Every film gets the same questions, so you can compare the scores. The questions also show you what to look out for in the next film.</p></section>
${strip('judge',1,0,0,1)}<section class="gi he"><h2>Why doesn’t it ask for the title?</h2><p>Because it doesn’t need to know. The questions are the same for every film, whichever one you have in mind.</p><p>There’s no list of films here, no ranking and no scores from other people, which could easily sway yours. You probably keep your list somewhere already. This app only helps you with the number.</p></section>
${strip('personal',2,.06,.03,.84)}<section class="gi he"><h2>Is the score objective?</h2><p>No, it’s yours. You give the answers and you decide what counts more. What the film meant to you personally has its own category too, as one of nine, so it counts but doesn’t decide everything.</p></section>
<section class="gi"><h2>How is the score counted?</h2><p>Yes counts in full, Meh counts half and No counts nothing. Each category gets the average of its answers.</p><p>A category set to More weighs three times as much as one set to Less. Skip leaves it out.</p>
<ul class="sc">${[['Damned','1 to 3'],['In limbo','4 to 6'],['Saved','7 to 10']].map(([n,r],i)=>`<li class="s${i}"><b>${n}</b>${r}</li>`).join('')}</ul></section>
<section class="gi sv"><h2>What gets saved?</h2><p>Your weights and the film you’re rating save by themselves. ${PWA?'There’s no account to set up, and nobody else sees them.':'Nobody else sees them.'}</p>${PWA?`<dl>${[['Kept','When you close the app, restart the phone or have no internet.'],['Lost','When you clear the browser’s data or close a private window. Another phone or browser starts from scratch.'],['On iPhone','Safari may erase them after about a week without a visit. To keep them, add the app to your Home Screen. It saves separately from Safari, so set your weights there again.']].map(([t,d])=>`<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>`:''}</section>
<section class="ad"><h2>Outwatch thy neighbour</h2><div><img src="img/oscarsmates.svg" width="179" height="267" alt="Oscars Mates"><p><b>Behold my <span>good-sister’s</span> app.</b>A contest for you and your friends: who watches the most <span>Oscar-nominated</span> films.</p></div>${MATES?`<a class="bt cut" target="_blank" rel="noopener" href="${MATES}">Open Oscars Mates</a>`:''}</section>
<section class="gi cr"><h2>Credits</h2><dl><div><dt>Pictures</dt><dd>Old prints from The Metropolitan Museum of Art, New York. Public domain.</dd></div><div><dt>Typefaces</dt><dd>Grenze by Omnibus-Type. Pirata One by Rodrigo Fuenzalida and Nicolas Massi. SIL Open Font License.</dd></div></dl><p>Film Purgatory: The Last Judgement is not affiliated with Filmweb, IMDb, Rotten Tomatoes or the Academy.</p></section>`;
// Odważnik z uchem: trzy rozmiary to trzy wagi, pełny = wybrany.
const WT='<svg viewBox="0 0 28 30" aria-hidden="true"><circle cx="14" cy="5.500" r="4"/><path d="M10 9.500h8l1 4c3 .8 4.600 2.600 5.100 5.200l1.700 8.600a1.200 1.200 0 0 1-1.200 1.400H3.400a1.200 1.200 0 0 1-1.200-1.400l1.700-8.600c.5-2.600 2.100-4.400 5.100-5.200z"/></svg>';
const V={
info(){app.className='inf z1';app.innerHTML=`<div class="view">${film('pictures','now')}<div class="gr"></div></div><button class="ico x" data-act="leave" aria-label="Close">${SHUT}</button><main class="pan"><div class="lo">${INFO()}</div></main>`;
  fit($('.film'),[.7,.42,.62])},
welcome(){const p=started();app.className='wel z0';app.innerHTML=`<div class="view">${film('judge')}<div class="gr"></div></div><main class="pan"><h1 tabindex="-1"><span>Film</span> Purgatory</h1><p>Saved or damned? You be the judge.</p>${bt(done()?'See the verdict':p?'Continue the trial':'Open the trial',S.set.ready?'data-act="resume"':'data-go="weights"')}<div class="un"><button data-go="weights">Weights</button>${canAdd()?'<button data-act="install">Install app</button>':''}${p?'<button data-act="reset">New film</button>':''}</div></main>`;
  const f=$('.film');fit(f,[.5,.3,1])},
weights(){app.className='wts z1';app.innerHTML=`<div class="view side">${film('judge')}<div class="gr"></div></div><main class="pan"><div class="hd"><h1 tabindex="-1">What counts most?</h1><button data-act="even">Reset</button></div><p class="say" aria-live="polite"></p><div class="sets" role="group" aria-label="Ready-made sets">${VIBES.map((v,i)=>`<button data-set="${i}"><i style="--p:url(img/${v[0].toLowerCase()}.png)"></i>${v[0]}</button>`).join('')}</div><div class="mx"><div class="hdr" aria-hidden="true"><span></span>${IMP.map(t=>`<span>${t}</span>`).join('')}</div>${CATS.map((c,i)=>`<div class="r" data-w="${i}" role="radiogroup" aria-label="${c.n}"><button class="nm" data-guide="${i}">${nm(c)}</button>${IMP.map((t,k)=>`<button role="radio" class="d d${k}" data-k="${k}" aria-label="${t}">${k?WT:'<i></i>'}</button>`).join('')}</div>`).join('')}</div></main><footer class="ft">${bt(done()?'See the verdict':started()?'Back to the trial':'Open the trial','data-act="resume"')}</footer>`;
  const f=$('.film');fit(f,[.86,.56,.5]);paint()},
rate(i){const x=Q[i];app.className='rate';app.innerHTML=`<div class="view"></div><main class="pan"><header class="top"><h1 tabindex="-1"></h1><span class="lz" role="img"></span>${menu}</header><div class="rule" role="img"><i></i></div><div class="ask" aria-live="polite"></div><div class="pads" role="radiogroup" aria-label="Your answer">${[[0,'No'],[1,'Meh'],[2,'Yes']].map(([v,t])=>`<button class="pad cut p${v}" role="radio" data-v="${v}"><i></i><span>${t}</span></button>`).join('')}</div><div class="un"><button data-act="prev">Back</button><button class="nx cut" data-act="next">Next</button></div></main>`;
  qi=i;lastC=null;pads($('.pads'));show()},
score(){const s=total(),n=Math.round(s),b=band(n),P=active();
  const st=n==10?0:n>=7?1:n>=4?2:n>=2?3:4,ART=[['fame','top'],['angel',''],['limbo',''],['fall',''],['demons','']];
  app.className='end z'+b;app.innerHTML=`<div class="view"><div class="world">${ART.map(([id],k)=>`<div class="st s${k}"><img src="img/${id}.webp" alt=""></div>`).join('')}<div class="gr"></div></div><b class="num${n>9?' two':''}">${n}</b></div><main class="pan"><h1 tabindex="-1">${LINE[n]}</h1><p class="dec">${s.toFixed(2)} out of 10</p><ul class="cs" style="--n:${Math.ceil(P.length/2)}">${[...P].sort((x,y)=>mark10(part(y))-mark10(part(x))).map(c=>`<li>${nm(c)}<b>${mark10(part(c))}</b></li>`).join('')}</ul>${LINKS}${bt('Judge another film','data-act="reset"')}<div class="un"><button data-act="last">Back</button>${ale('ale')}<button data-go="weights">Weights</button></div></main>`;
  ride(st,n)}};

/* ---------- wagi ---------- */
let vi=-1;
const say=()=>{const w=W(),a=CATS.filter((c,i)=>w[i]),m=Math.max(...w),t=CATS.filter((c,i)=>w[i]==m).map(nm);
  if(a.length==1)return`Only ${nm(a[0])} counts.`;
  if(t.length==a.length)return`${a.length==9?'All nine':'These '+a.length} count the same.`;
  const j=t.length>1?t.slice(0,-1).join(', ')+' and '+t.at(-1):t[0];if(j.length>38)return`${t.length} categories count most.`;return`${j} ${t.length>1?'count':'counts'} most.`};
function paint(){const w=W();vi=VIBES.findIndex(v=>v[2].join()==w.join());
  $$('[data-set]').forEach((b,i)=>b.setAttribute('aria-pressed',i==vi));$('.say').textContent=vi<0?say():VIBES[vi][1]+'.';$('[data-act=even]').style.visibility=w.every(v=>v==2)?'hidden':'';
  $$('.r').forEach((r,i)=>{r.classList.toggle('off',!w[i]);$$('.d',r).forEach((b,k)=>{b.setAttribute('aria-checked',k==w[i]);b.tabIndex=k==w[i]?0:-1})})}
const setW=(i,k)=>{if(W()[i]==k)return;if(!k&&active().length==1){$('.say').textContent='At least one has to count.';return}W()[i]=k;saveSet();paint();buzz()};

/* ---------- ocenianie ---------- */
let Q=[],qi=0,lastC=null,lock=0;
const at=i=>{qi=i;quiet='rate-'+(i+1);location.hash=quiet;if(route()!=quiet)quiet=''};
const tint=b=>app.style.setProperty('--z',`var(--z${b??1})`); // 0-2, bez odpowiedzi złoto
function show(){const x=Q[qi],c=x.c,v=$('.view'),was=ansOf(x);
  if(lastC!==c){const old=$('.film',v)?.parentElement;const d=document.createElement('div');d.className='wit';d.innerHTML=film(c.id,'now')+'<div class="gr"></div>';v.append(d);fit(d.firstChild,CAM[c.id][x.i]);
    if(old&&!still)d.animate([{transform:'translateY(100%)'},{transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'}).onfinish=()=>old.remove();else old?.remove();
    d.firstChild.getBoundingClientRect();d.firstChild.classList.remove('now');lastC=c;const n=active()[x.ci+1];if(n)new Image().src=`img/${n.id}.webp`}
  else fit($('.wit:last-child .film',v),CAM[c.id][x.i]);
  tint(was);$('.top h1').textContent=nm(c);const L=$('.lz'),R=$('.rule');L.innerHTML=steps4(x);L.setAttribute('aria-label',`Question ${x.i+1} of ${c.c.length}`);R.firstChild.style.width=(qi+1)/Q.length*100+'%';R.setAttribute('aria-label',`${qi+1} of ${Q.length} in all`);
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
const sheet=(h,k='')=>{dlg.className=k;dlg.innerHTML=`<button class="ico" data-close="1" aria-label="Close">${SHUT}</button>${h}`;edges(dlg);dlg.showModal();dlg.scrollTop=0};
const guide=i=>{const c=CATS[i];sheet(`<div class="gp">${film(c.id,'now')}<div class="gr"></div></div><div class="gt"><h2 id="help-title">${c.n}</h2><p>${c.lead}</p>${c.c.map(k=>`<h3>${k[0]}</h3><p>${k[3]}</p>`).join('')}<h3>Don’t rate here</h3><p>${c.not.join('. ')}.</p></div>`,'gd');fit($('.film',dlg),CAM[c.id][0])};
// Cofnięcie skasowanych odpowiedzi: pasek na górze przez 7 sekund, nie zasłania pól.
let ut=0;const U=$('#undo'),undo=f=>{clearTimeout(ut);const off=()=>{clearTimeout(ut);U.hidden=true};U.innerHTML='<div class="cut"><span>Answers cleared</span><button>Undo</button></div>';U.hidden=false;edges(U);$('button',U).onclick=()=>{off();f();buzz()};ut=setTimeout(off,7000)};
const ACT={
menu(){sheet(`<h2 id="help-title" class="sr">Menu</h2>${bt('Weights','data-menu="weights"')}${bt('Start over','data-menu="new"')}<div class="ap">${canAdd()?bt('Install app','data-menu="install"'):''}${bt('About','data-menu="info"')}${ale('bt cut ink')}</div>`,'mn')},
async install(){if(ip){const e=ip;ip=null;e.prompt();return}sheet(`<div class="gt add"><h2 id="help-title">Install app</h2><ol>${steps().map(s=>`<li><span>${s}</span></li>`).join('')}</ol></div>`)},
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
addEventListener('hashchange',()=>{back=1;if(route()===quiet){quiet='';return}quiet='';if(dlg.open)dlg.close();render()});
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{const h=route().split('-')[0];if(h=='rate'&&$('.wit')){$$('.film').forEach(f=>fit(f,CAM[Q[qi].c.id][Q[qi].i]))}else if($('.film',app))fit($('.film',app),h=='weights'?[.86,.56,.5]:h=='info'?[.52,.2,1]:[.5,.3,1])},80)});
render();
}
