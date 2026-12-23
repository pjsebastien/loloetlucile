// Mosaïque inspirée du sol de la terrasse : diagramme de Voronoï pondéré, joints et coins arrondis.
const clip=(poly,nx,ny,c)=>{const o=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],da=nx*a[0]+ny*a[1]-c,db=nx*b[0]+ny*b[1]-c;if(da<=0)o.push(a);if((da<0&&db>0)||(da>0&&db<0)){const t=da/(da-db);o.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])])}}return o};
export function cells(seeds,W,H,gap,edge=0){return seeds.map((s,i)=>{let p=[[-edge,-edge],[W+edge,-edge],[W+edge,H+edge],[-edge,H+edge]];const g=(s.gap??gap)/2;
  seeds.forEach((t,j)=>{if(i===j||!p.length)return;const dx=t.x-s.x,dy=t.y-s.y,d=Math.hypot(dx,dy);const c=(t.x**2+t.y**2-(t.w||0)-s.x**2-s.y**2+(s.w||0))/2;p=clip(p,dx/d,dy/d,c/d-g)});return{...s,poly:p}}).filter(c=>c.poly.length>2)}
export const bbox=p=>{const x=p.map(a=>a[0]),y=p.map(a=>a[1]);const l=Math.min(...x),t=Math.min(...y);return{l,t,w:Math.max(...x)-l,h:Math.max(...y)-t}};
export function path(p,r=7,f=(x,y)=>[x,y],dec=1){const n=p.length,q=v=>+v.toFixed(dec);let d='';for(let i=0;i<n;i++){const a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n];const la=Math.hypot(a[0]-b[0],a[1]-b[1]),lc=Math.hypot(c[0]-b[0],c[1]-b[1]);const ra=Math.min(r,la/2.2)/la,rc=Math.min(r,lc/2.2)/lc;
  const A=f(b[0]+(a[0]-b[0])*ra,b[1]+(a[1]-b[1])*ra),B=f(...b),C=f(b[0]+(c[0]-b[0])*rc,b[1]+(c[1]-b[1])*rc);d+=`${i?'L':'M'}${q(A[0])} ${q(A[1])}Q${q(B[0])} ${q(B[1])} ${q(C[0])} ${q(C[1])}`}return d+'Z'}
export const boxPath=(p,b,r)=>path(p,r,(x,y)=>[(x-b.l)/b.w,(y-b.t)/b.h],4);
export const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export function terrazzo(size=640,n=120,seed=7){const R=rng(seed),pts=[];let tries=0,min=size/Math.sqrt(n)*.72;while(pts.length<n&&tries++<9000){const x=R()*size,y=R()*size;if(pts.every(p=>{let dx=Math.abs(p.x-x),dy=Math.abs(p.y-y);dx=Math.min(dx,size-dx);dy=Math.min(dy,size-dy);return Math.hypot(dx,dy)>min}))pts.push({x,y,id:pts.length})}
  const all=[];for(const ox of[-1,0,1])for(const oy of[-1,0,1])for(const p of pts)all.push({...p,x:p.x+ox*size,y:p.y+oy*size});
  const pick=()=>{const v=R();return v<.46?'#f3f2ec':v<.62?'#d5d2ca':v<.74?'#7d8590':v<.86?'#c4b7a4':v<.9?'#c9233f':v<.945?'#4a94c4':v<.98?'#dd9d74':'#6b3fa0'};
  const st=pts.map(()=>({c:pick(),g:12+R()*26,skip:R()<.12}));
  let out='';for(const s of all){if(s.x<-90||s.x>size+90||s.y<-90||s.y>size+90)continue;const q=st[s.id];if(q.skip)continue;const near=all.filter(t=>Math.hypot(t.x-s.x,t.y-s.y)<size*.32&&t!==s);const c=cells([{...s,gap:q.g},...near],size,size,q.g,size)[0];if(c&&c.poly.length>2&&Math.hypot(c.x-s.x,c.y-s.y)<1)out+=`<path fill="${q.c}" d="${path(c.poly,3)}"/>`}
  return`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" fill="#a69d90"/>${out}</svg>`}
