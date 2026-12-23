(()=>{
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),TEL='261345080898',EURO=4922; // 1 € = 4 922 Ar le 23/12/2026
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches,T=JSON.parse($('#cfg').textContent),FR='fr-FR';
const nb=(n,l=T.l)=>n.toLocaleString(l,{useGrouping:'always'}).replace(/[\u202f\u00a0]/g,' '),ar=(n,l)=>nb(n,l)+' Ar';
const wa=t=>`https://wa.me/${TEL}?text=${encodeURIComponent(t)}`;

// Site ouvert par double-clic : les liens doivent nommer le fichier index.html
if(location.protocol==='file:')$$('a[href]').forEach(a=>{const u=new URL(a.getAttribute('href'),location.href);if(u.protocol==='file:'&&u.pathname.endsWith('/')){u.pathname+='index.html';a.setAttribute('href',u.href)}});

/* Calculateur : les textes viennent de la page (#cfg), les prix sont ici */
const f=$('#calcul');
if(f){const e={nuits:+$('#nuits').textContent,pers:+$('#pers').textContent},max={nuits:30,pers:4},date=$('#date');
const iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);date.min=iso(new Date());
const s=(n,m)=>m[n>1?1:0];
const lignes=(W,l)=>{const {nuits:n,pers:p}=e,sep=p===2&&$('#separe').checked,dbl=p===1||sep?0:Math.floor(p/2),spl=sep?2:p%2,L=[],r=n*p;
  if(dbl)L.push([`${dbl} ${s(dbl,W.dbl)}, ${n} ${s(n,W.n)}`,dbl*n*6e4]);if(spl)L.push([`${spl} ${s(spl,W.spl)}, ${n} ${s(n,W.n)}`,spl*n*5e4]);
  if($('#petitdej').checked)L.push([`${r} ${s(r,W.pdj)}`,r*7e3]);if($('#diner').checked)L.push([`${r} ${s(r,W.din)}`,r*11e3]);
  const nav=+f.navette.value,tr=Math.ceil(p/3);if(nav)L.push([(nav===55e3?W.navJ:W.navN)+(tr>1?', '+W.traj.replace('{n}',tr):''),nav*tr]);return L};
const jour=(W,l)=>date.value?new Date(date.value+'T12:00').toLocaleDateString(l,{weekday:'long',day:'numeric',month:'long',year:'numeric'}):W.preciser;
const message=(W,l,S)=>{const L=lignes(W,l),t=L.reduce((a,x)=>a+x[1],0);return`${W.m1}\n\n${W.mA}${S}: ${jour(W,l)}\n${e.nuits} ${s(e.nuits,W.n)}, ${e.pers} ${s(e.pers,W.p)}\n\n${L.map(x=>`- ${x[0]}${S}: ${ar(x[1],l)}`).join('\n')}\n${W.total}${S}: ${ar(t,l)}\n\n${W.mQ}`};
function calcule(){const {nuits:n,pers:p}=e;$('#separe-ligne').hidden=p!==2;$('#plus4').hidden=p<4;$('#nuits').textContent=n;$('#pers').textContent=p;
  $$('[data-pas]').forEach(b=>{const v=e[b.dataset.pas]+ +b.dataset.v;b.disabled=v<1||v>max[b.dataset.pas]});
  const L=lignes(T,T.l),t=L.reduce((a,l)=>a+l[1],0);$('#lignes').innerHTML=L.map(l=>`<p><span>${l[0]}</span><b>${ar(l[1])}</b></p>`).join('');
  $('#total').textContent=ar(t);$('#euros').textContent=T.euros.replace('{t}',nb(Math.round(t/EURO))).replace('{p}',nb(Math.round(t/EURO/p/n)));
  // Lolo et Lucile lisent le français : les autres langues envoient les deux versions
  const m=T.fr?`${message(T,T.l,'')}\n\n--- Français (je parle ${T.lg}) ---\n${message(T.fr,FR,' ')}`:message(T,T.l,' ');
  $('#envoyer').href=wa(m);$('#courriel').href=`mailto:bidyl1@gmail.com?cc=malagasy.myfamily@gmail.com&subject=${encodeURIComponent(T.sujet)}&body=${encodeURIComponent(m.replace(/\n/g,'\r\n'))}`}
f.addEventListener('click',ev=>{const b=ev.target.closest('[data-pas]');if(b){e[b.dataset.pas]+=+b.dataset.v;calcule()}});f.addEventListener('input',calcule);f.addEventListener('submit',ev=>ev.preventDefault());calcule()}

/* La Renault 4 avance avec le défilement */
const sc=$('#scene'),v=$('#voiture'),tr=$('#trace');
if(sc&&!calme){const fin=1345,deb=205,boite=sc.parentElement,roues=sc.querySelectorAll('.roue');let prevu=false,vu=false;
  const place=()=>{prevu=false;const r=boite.getBoundingClientRect(),h=innerHeight;const p=Math.min(1,Math.max(0,(h*.86-r.top)/(h*.72)));
    const d=deb+(fin-deb)*p,a=tr.getPointAtLength(d-34),b=tr.getPointAtLength(d+34),g=Math.atan2(b.y-a.y,b.x-a.x)*57.3,x=(a.x+b.x)/2,y=(a.y+b.y)/2-10;
    v.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${g.toFixed(2)})`);roues.forEach(o=>o.setAttribute('transform',`rotate(${(d*3.5).toFixed(0)})`));
    const k=sc.clientWidth/1600,trop=sc.clientWidth-boite.clientWidth;sc.style.transform=trop>0?`translateX(${-Math.min(trop,Math.max(0,x*k-boite.clientWidth*.42)).toFixed(1)}px)`:''};
  const dem=()=>{if(vu&&!prevu){prevu=true;requestAnimationFrame(place)}};
  new IntersectionObserver(l=>{vu=l[0].isIntersecting;dem()},{rootMargin:'20%'}).observe(boite);addEventListener('scroll',dem,{passive:true});addEventListener('resize',dem)}

/* Menus : se referment après un choix, un clic dehors ou Échap */
const menus=$$('.tiroir,.langues');document.addEventListener('click',ev=>menus.forEach(m=>{if(!m.contains(ev.target)||ev.target.closest('a'))m.open=false}));document.addEventListener('keydown',ev=>{if(ev.key==='Escape')menus.forEach(m=>{if(m.open){m.open=false;m.querySelector('summary').focus()}})});

/* Barre de réservation sur mobile : visible après le haut de page, cachée devant le calculateur */
const barre=$('#barre'),tete=$('.dalle,.haut-dalle');if(barre&&tete){const etat={haut:true,calc:false},maj=()=>barre.classList.toggle('visible',!etat.haut&&!etat.calc),obs=(el,k)=>el&&new IntersectionObserver(l=>{etat[k]=l[0].isIntersecting;maj()}).observe(el);obs(tete,'haut');obs($('#sejour'),'calc')}

/* Sommaire d'article : indique la partie en cours */
const som=$$('.sommaire a');if(som.length){const o=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting)som.forEach(a=>a.hash==='#'+x.target.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}),{rootMargin:'-15% 0px -70%'});$$('.texte h2[id]').forEach(h=>o.observe(h))}

/* Horloge : l'heure à Antananarivo et chez vous */
const hor=$('#horloge');if(hor){const h=(tz,o)=>new Date().toLocaleTimeString(FR,{hour:'2-digit',minute:'2-digit',timeZone:tz,...o}),dec=tz=>{const d=new Date(),x=z=>new Date(d.toLocaleString('en-US',{timeZone:z}));return Math.round((x('Indian/Antananarivo')-x(tz))/36e5*2)/2};
  const maj=()=>{hor.querySelectorAll('[data-tz]').forEach(b=>{b.textContent=h(b.dataset.tz)});const m=Intl.DateTimeFormat().resolvedOptions().timeZone,n=dec(m);$('#ecart').textContent=n===0?'Vous êtes à la même heure que Madagascar.':`Chez vous, il est ${h(m)}. Madagascar a ${String(Math.abs(n)).replace('.',',')} h ${n>0?'d’avance':'de retard'}.`};maj();setInterval(maj,15e3)}

/* Convertisseur ariary et euro */
const conv=$('#convertir');if(conv){const a=$('#c-ar'),u=$('#c-eu'),x=$('#c-taux'),n=i=>+i.value.replace(/[^\d,.]/g,'').replace(',','.')||0;const deEu=()=>{a.value=nb(Math.round(n(u)*n(x)))},deAr=()=>{u.value=nb(Math.round(n(a)/(n(x)||1)*100)/100)};u.addEventListener('input',deEu);a.addEventListener('input',deAr);x.addEventListener('input',deEu);deEu()}
})();
