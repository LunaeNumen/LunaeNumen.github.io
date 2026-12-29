/* Druk: zaokrąglone narożniki, drobne drżenie krawędzi jak po odbitce i delikatny przetarty tusz. Jedno miejsce dla całej aplikacji. */
const rng=s=>{s=(s*7919+13)%2147483647;return()=>(s=(s*16807)%2147483647)/2147483647};
// Drżenie na obwodzie długości len: trzy okresy, zamknięte w pętlę, żeby nie było widać szwu.
const waver=(len,r)=>{const O=[[26,.42],[9,.42],[4.2,.26]].map(([p,a])=>{const n=Math.max(4,Math.round(len/p));return{n,a,v:Array.from({length:n},()=>r()*2-1)}});
  return d=>O.reduce((s,{n,a,v})=>{const x=d/len*n,i=Math.floor(x),f=x-i,t=f*f*(3-2*f);return s+a*(v[i%n]*(1-t)+v[(i+1)%n]*t)},0)};
const edge=(w,h,seed,rad=11,amp=1,ox=0)=>{
  const c=Math.min(rad,w/2,h/2),q=Math.PI*c/2,a=w-2*c,b=h-2*c,len=2*(a+b)+4*q,N=waver(len,rng(seed)),n=Math.max(16,Math.round(len/2)),P=[];
  const S=[[a,c,0,1,0],[b,w,c,0,1],[a,w-c,h,-1,0],[b,0,h-c,0,-1]],C=[[w-c,c],[w-c,h-c],[c,h-c],[c,c]];
  for(let i=0;i<n;i++){const at=i/n*len;let d=at,k=0,x,y,nx,ny;
    for(;k<4;k++){const[l,x0,y0,dx,dy]=S[k];if(d<l){x=x0+dx*d;y=y0+dy*d;nx=-dy;ny=dx;break}d-=l;if(d<q){const t=d/c+(k-1)*Math.PI/2;x=C[k][0]+Math.cos(t)*c;y=C[k][1]+Math.sin(t)*c;nx=-Math.cos(t);ny=-Math.sin(t);break}d-=q}
    if(k>3)continue;const o=(N(at)*.75+.6)*amp;P.push([x+nx*o-ox,y+ny*o])}
  const f=v=>v.toFixed(2),m=P.length,mid=i=>{const s=P[i%m],e=P[(i+1)%m];return f((s[0]+e[0])/2)+' '+f((s[1]+e[1])/2)};
  let D='M'+mid(m-1);for(let i=0;i<m;i++)D+=`Q${f(P[i][0])} ${f(P[i][1])} ${mid(i)}`;return`path("${D}Z")`};
const RO=new ResizeObserver(L=>L.forEach(({target:e})=>cutTo(e)));
const cutTo=e=>{const w=e.offsetWidth,h=e.offsetHeight;if(w&&h)e.style.setProperty('--cut',edge(w,h,e._n))};
const edges=(root=document)=>root.querySelectorAll('.cut').forEach((e,i)=>{if(e._n)return cutTo(e);e._n=i+1;RO.observe(e);cutTo(e)});
// Tusz: chmurki jaśniejszego nadruku i rzadkie drobne przetarcia w kolorze podłoża.
const print=(rgb,name,mist)=>{const Z=288,k=2,c=document.createElement('canvas');c.width=c.height=Z*k;const g=c.getContext('2d'),r=rng(5),im=g.createImageData(Z*k,Z*k);
  const G=[[11,.4],[36,.3],[110,.3]].map(([n,a])=>({n,a,v:Array.from({length:n*n},r)})),s=f=>f*f*(3-2*f);
  for(let y=0;y<Z*k;y++)for(let x=0;x<Z*k;x++){let t=0;for(const{n,a,v}of G){const u=x/(Z*k)*n,w=y/(Z*k)*n,i=u|0,j=w|0,p=s(u-i),q=s(w-j),V=(A,B)=>v[(B%n)*n+A%n];t+=a*((V(i,j)*(1-p)+V(i+1,j)*p)*(1-q)+(V(i,j+1)*(1-p)+V(i+1,j+1)*p)*q)}
    const o=(y*Z*k+x)*4;im.data[o]=rgb[0];im.data[o+1]=rgb[1];im.data[o+2]=rgb[2];im.data[o+3]=Math.max(0,t-.4)*mist}
  g.putImageData(im,0,0);g.fillStyle=`rgb(${rgb})`;
  for(let j=0;j<11;j++){const X=20+r()*(Z-40),Y=20+r()*(Z-40),m=2+r()*7|0;for(let i=0;i<m;i++){const x=X+(r()+r()-1)*22,y=Y+(r()+r()-1)*22,z=.28+r()*r()*.75;g.beginPath();g.ellipse(x*k,y*k,z*k*(1+r()),z*k,r()*3,0,7);g.fill()}}
  document.documentElement.style.setProperty(name,`url(${c.toDataURL()})`)};

