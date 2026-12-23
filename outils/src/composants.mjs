// Morceaux de pages partagés par toutes les langues
import {cells,bbox,path as trace,boxPath,rng} from '../mosaique.mjs';import {scene} from '../route.mjs';
import {esc,lien,image,faq} from './base.mjs';
const C={rouge:'#c9233f',bleu:'#3b8cc0',peche:'#dd9d74',violet:'#6b3fa0',blanc:'#f3f2ec',gris:'#7d8590',nappe:'#f0c419'};
export const prix=(t,n)=>{const s=String(n).replace(/\B(?=(\d{3})+$)/g,{fr:' ',en:',',de:'.',it:'.',es:'.'}[t.code]);return s+' Ar'};
// Photos de la maison : [fichier, largeur, hauteur, largeurs disponibles]
export const PH={marche:['guide/marche-900.webp',900,600,[480,900]],quartier:['g-quartier-1200.webp',1200,800,[600,1200]],vue:['vue-1100.webp',1100,1027,[480,760,1100]],couple:['lolo-lucile-360.webp',360,480,[]],table:['table-1500.webp',1500,903,[800,1500]],tortue:['tortue-900.webp',900,699,[480,900]],r4:['renault4-900.webp',900,728,[480,900]],lolo:['lolo-tortue-1000.webp',1000,1320,[600,1000]],ch1:['chambre-1-880.webp',880,850,[560,880]],ch2:['chambre-2-880.webp',880,850,[560,880]],balade:['balade-900.webp',900,1110,[560,900]],terrasse:['terrasse-1390.webp',1390,1196,[800,1390]],soir:['soir-1920.webp',1920,1080,[900,1920]],cuisine:['cuisine-1000.webp',1000,750,[560,1000]],salon:['salon-1000.webp',1000,750,[560,1000]]};
export const ph=(t,k,sizes,o={})=>{const [f,w,h,ws]=PH[k];return image(f,o.alt||t.alt[k],{w,h,ws,sizes,...o})};

/* Mosaïque de l'accueil. k : v = vue, titre = dalle du titre, sinon photo ou couleur */
const G={W:1600,H:900,box:[545,0,1055,900],seeds:[{x:300,y:450,w:196000,k:'titre'},{x:840,y:60,k:'v'},{x:1090,y:70,k:'v'},{x:1330,y:40,k:'v'},{x:1545,y:120,k:'v'},{x:985,y:330,w:21000,k:'couple'},{x:1235,y:235,k:'v',w:-3000},{x:1470,y:370,w:9000,k:'table'},{x:830,y:560,w:-9000,k:'rouge'},{x:1245,y:455,k:'v',w:6000},{x:1100,y:590,k:'bleu',w:-15000},{x:930,y:760,w:12000,k:'tortue'},{x:1215,y:745,w:9000,k:'r4'},{x:1400,y:600,k:'peche',w:-15500},{x:1500,y:690,k:'v',w:2000},{x:1420,y:880,k:'v'},{x:1590,y:560,k:'violet',w:-12000},{x:700,y:890,k:'nappe',w:-6000}]};
const M={W:800,H:900,box:[0,0,800,900],seeds:[{x:110,y:60,k:'v'},{x:360,y:40,k:'v'},{x:640,y:70,k:'v'},{x:250,y:300,w:20000,k:'couple'},{x:500,y:210,k:'v',w:-6000},{x:690,y:330,w:9000,k:'table'},{x:20,y:520,k:'rouge',w:-9000},{x:480,y:480,k:'v'},{x:300,y:560,k:'bleu',w:-14000},{x:180,y:740,w:12000,k:'tortue'},{x:530,y:745,w:12000,k:'r4'},{x:640,y:560,k:'peche',w:-14000},{x:760,y:640,k:'v'},{x:770,y:860,k:'violet',w:-3000}]};
const CASES={couple:['lolo-lucile-360.webp',360,480,'50% 20%'],table:['table-800.webp',800,482,'34% 60%'],tortue:['tortue-480.webp',480,373,'60% 50%'],r4:['renault4-480.webp',480,388,'50% 50%']};
const calc=(g,n)=>{const cs=cells(g.seeds,g.W,g.H,13,30),[bl,bt,bw,bh]=g.box,B={l:bl,t:bt,w:bw,h:bh};const defs=[],css=[];
 defs.push(`<clipPath id="${n}-vue" clipPathUnits="objectBoundingBox"><path d="${cs.filter(c=>c.k==='v').map(c=>boxPath(c.poly,B,9)).join('')}"/></clipPath>`);
 for(const k in CASES){const c=cs.find(c=>c.k===k),b=bbox(c.poly);defs.push(`<clipPath id="${n}-${k}" clipPathUnits="objectBoundingBox"><path d="${boxPath(c.poly,b,9)}"/></clipPath>`);css.push([k,[b.l/g.W,b.t/g.H,b.w/g.W,b.h/g.H].map(v=>(v*100).toFixed(2)+'%')])}
 const plein=cs.filter(c=>C[c.k]).map((c,i)=>`<path class="eclat" style="--i:${i}" fill="${C[c.k]}" d="${trace(c.poly,8)}"/>`).join('');const t=cs.find(c=>c.k==='titre');
 return{defs:defs.join(''),css,svg:`<svg class="eclats eclats-${n}" viewBox="0 0 ${g.W} ${g.H}" aria-hidden="true">${t?`<path fill="#fff" d="${trace(t.poly,12)}"/>`:''}${plein}</svg>`}};
const d=calc(G,'g'),m=calc(M,'p');
const regle=(r,n)=>r.css.map(([k,b])=>`.m-${k}{left:${b[0]};top:${b[1]};width:${b[2]};height:${b[3]};clip-path:url(#${n}-${k})}`).join('');
export const mosaique=t=>`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${d.defs}${m.defs}</defs></svg><style>${regle(m,'p')}.m-vue{clip-path:url(#p-vue)}@media(min-width:900px){${regle(d,'g')}.m-vue{left:${G.box[0]/G.W*100}%;width:${G.box[2]/G.W*100}%;clip-path:url(#g-vue)}}</style>
<div class="mosaique"><img class="m-vue" src="/assets/img/vue-1100.webp" srcset="/assets/img/vue-480.webp 480w, /assets/img/vue-760.webp 760w, /assets/img/vue-1100.webp 1100w" sizes="(min-width:900px) 66vw, 100vw" width="1100" height="1027" fetchpriority="high" alt="${esc(t.alt.vue)}">${d.svg}${m.svg}${Object.entries(CASES).map(([k,[f,w,h,p]],i)=>`<img class="inlay m-${k}" style="--i:${i};object-position:${p}" src="/assets/img/${f}" width="${w}" height="${h}" alt="${esc(t.alt[k])}" fetchpriority="${k==='couple'?'high':'low'}">`).join('')}</div>`;

/* Mosaïque des pages intérieures : une photo dans un grand éclat, entourée de carreaux. Chaque page a son dessin. */
const graine=s=>[...s].reduce((a,c)=>Math.imul(a^c.charCodeAt(0),16777619)>>>0,2166136261);
export function eclats(cle,img){const R=rng(graine(cle)),W=900,H=700,n=13,pal=['rouge','bleu','peche','violet','nappe','rouge','nappe'];const s=[{x:W*(.5+R()*.05),y:H*(.48+R()*.04),w:98000,k:'photo'}];const a0=R()*6.28;let der='';
 for(let i=0;i<n;i++){const a=a0+i*6.283/n+(R()-.5)*.3;let k=i%2?'blanc':R()<.28?'gris':pal[Math.floor(R()*pal.length)];if(k===der)k='blanc';if(k!=='blanc')der=k;s.push({x:W/2+Math.cos(a)*(448+R()*34),y:H/2+Math.sin(a)*(345+R()*40),w:(R()-.5)*9000,k})}
 const c=cells(s,W,H,15,26),p=c.find(x=>x.k==='photo'),b=bbox(p.poly),id='e-photo';
 return`<div class="eclats-page"><div class="eclats-c"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><clipPath id="${id}" clipPathUnits="objectBoundingBox"><path d="${boxPath(p.poly,b,10)}"/></clipPath></defs>${c.filter(x=>x!==p).map((x,i)=>`<path class="eclat" style="--i:${i%7}" fill="${C[x.k]}" d="${trace(x.poly,8)}"/>`).join('')}</svg><div class="eclat-photo" style="left:${(b.l/W*100).toFixed(2)}%;top:${(b.t/H*100).toFixed(2)}%;width:${(b.w/W*100).toFixed(2)}%;height:${(b.h/H*100).toFixed(2)}%">${img}</div></div></div>`}
export const miettes=(l,t)=>`<nav class="miettes" aria-label="${{fr:'Fil d’Ariane',en:'Breadcrumb',de:'Brotkrumen',it:'Percorso',es:'Ruta'}[t.code]}"><ol>${l.map(([n,u])=>`<li>${u?`<a href="${u}">${n}</a>`:`<span aria-current="page">${n}</span>`}</li>`).join('')}</ol></nav>`;
export const haut=({cle,h1,intro,img,fil='',actions='',cls='',meta=''})=>`<section class="haut ${cls}"><div class="haut-dalle">${fil}<h1>${h1}</h1>${intro?`<p class="chapeau">${intro}</p>`:''}${meta}${actions?`<div class="actions">${actions}</div>`:''}</div>${eclats(cle,img)}</section>`;

export const bRoute=(t,o={})=>{const r=t.accueil.route;return`<section class="route" id="navette">
${o.titre===false?'':`<div class="cadre route-texte"><h2>${r.h}</h2><p>${r.p}</p>${o.lien?`<p><a class="lien" href="${t.slugs.navette}">${t.ui.voirNavette}</a></p>`:''}</div>`}
<div class="scene">${scene(...t.scene)}</div>
<div class="terre"><div class="cadre trajets"><p><b>${prix(t,55000)}</b><span>${r.jour}</span></p><p><b>${prix(t,70000)}</b><span>${r.nuit}</span></p><p><b>${r.max}</b><span>${r.maxT}</span></p></div></div>
</section>`};
export const bFamille=(t,o={})=>{const f=t.accueil.famille;return`<section class="famille facette"><div class="cadre famille-grille">
<figure class="taille t1">${ph(t,'lolo','(min-width:900px) 38vw, 78vw')}</figure>
<div class="famille-texte"><h2>${f.h}</h2>${f.p.map(p=>`<p>${p}</p>`).join('')}${f.avis.map(([q,a])=>`<blockquote><p>${q}</p><footer>${a}</footer></blockquote>`).join('')}${o.lien||''}</div>
</div></section>`};
export const bChambres=(t,o={})=>{const c=t.accueil.chambres;return`<section class="chambres facette" id="chambres"><div class="cadre"><h2>${c.h}</h2>
<div class="lits">
<figure class="lit"><div class="taille t2">${ph(t,'ch1','(min-width:900px) 40vw, 92vw')}</div><figcaption class="plaque p-rouge"><span>${c.double}</span><b>${prix(t,60000)}</b><small>${c.double2}</small></figcaption></figure>
<figure class="lit"><div class="taille t3">${ph(t,'ch2','(min-width:900px) 40vw, 92vw')}</div><figcaption class="plaque p-bleu"><span>${c.simple}</span><b>${prix(t,50000)}</b><small>${c.simple1}</small></figcaption></figure>
</div>
<div class="clair"><div><h3>${c.compris}</h3><ul class="oui">${c.comprisL.map(x=>`<li>${x}</li>`).join('')}</ul></div><div><h3>${c.savoir}</h3><ul class="non">${c.savoirL.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>
${o.lien?`<p class="suite"><a class="lien" href="${t.slugs.chambres}">${t.ui.voirChambres}</a></p>`:''}</div></section>`};
export const bTable=(t,o={})=>{const c=t.accueil.table;return`<section class="table facette" id="table"><div class="cadre table-grille">
<div><h2>${c.h}</h2><p>${c.p}</p><dl class="ardoise"><div><dt>${c.pdj}</dt><dd>${prix(t,7000)}</dd></div><div><dt>${c.din}<small>${c.dinS}</small></dt><dd>${prix(t,11000)}</dd></div></dl><p class="note">${c.note}</p>${o.lien?`<p><a class="lien" href="${t.slugs.table}">${t.ui.voirTable}</a></p>`:''}</div>
<figure class="taille t4">${ph(t,o.img||'table','(min-width:900px) 60vw, 100vw')}</figure></div></section>`};
export const bCalcul=(t,o={})=>{const c=t.calc,nav=o.nav??1,pas=(id,l,v)=>`<div class="champ"><span id="l-${id}">${l}</span><div class="pas" role="group" aria-labelledby="l-${id}"><button type="button" data-pas="${id}" data-v="-1" aria-label="${l} : ${c.moins}">−</button><output id="${id}">${v}</output><button type="button" data-pas="${id}" data-v="1" aria-label="${l} : ${c.plus}">+</button></div></div>`;
return`<section class="sejour" id="sejour"><div class="cadre sejour-grille">
<form class="fiche" id="calcul" novalidate><h2>${o.h||c.h}</h2>
<div class="champs"><label class="champ" for="date">${c.date}<input type="date" id="date" name="date"></label>${pas('nuits',c.nuits,o.nuits||2)}${pas('pers',c.pers,2)}</div>
<label class="coche" id="separe-ligne"><input type="checkbox" id="separe"><span>${c.separe}</span></label>
<label class="coche"><input type="checkbox" id="petitdej" checked><span>${c.pdjC}</span></label>
<label class="coche"><input type="checkbox" id="diner" checked><span>${c.dinC}</span></label>
<fieldset class="choix"><legend>${c.navT}</legend>${[0,55000,70000].map((v,i)=>`<label><input type="radio" name="navette" value="${v}"${i===nav?' checked':''}><span>${c.navO[i]}</span></label>`).join('')}</fieldset>
<p class="note" id="plus4" hidden>${c.plus4}</p></form>
<div class="ticket"><h3>${c.ticket}</h3><div id="lignes" aria-live="polite"><noscript>${t.accueil.chambres.double} ${prix(t,60000)}, ${t.accueil.chambres.simple} ${prix(t,50000)}, ${t.accueil.table.pdj} ${prix(t,7000)}, ${t.accueil.table.din} ${prix(t,11000)}.</noscript></div>
<p class="total"><span>${c.total}</span><b id="total"></b></p><p class="euros" id="euros"></p>
<a class="bouton b-wa large" id="envoyer" href="https://wa.me/261345080898">${c.envoyer}</a><a class="lien" id="courriel" href="mailto:bidyl1@gmail.com">${c.mail}</a><p class="note">${c.note}</p></div>
</div></section>`};
export const bJournee=(t,o={})=>{const j=t.accueil.journee;return`<section class="journee facette" id="journee"><div class="cadre"><h2>${j.h}</h2><div class="jour-grille">
<figure class="taille t5">${ph(t,'balade','(min-width:900px) 34vw, 92vw')}</figure>
<ul class="sorties">${j.l.map(([h,p])=>`<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ul>
<figure class="taille t6">${ph(t,'terrasse','(min-width:900px) 38vw, 92vw')}</figure></div>${o.lien?`<p class="suite"><a class="lien" href="${t.slugs.balades}">${t.ui.voirBalades}</a></p>`:''}</div></section>`};
export const bFaq=(t,l)=>`<section class="questions facette" id="questions"><div class="cadre questions-grille"><h2>${t.accueil.faq.h}</h2><div>${faq(l)}</div></div></section>`;
export const bSoir=(t,o={})=>`<section class="soir">${ph(t,'soir','100vw')}<div class="soir-dalle"><h2>${o.h||t.accueil.fin}</h2><div class="actions">${lien(t,'bouton b-wa',null,o.wa)}<a class="lien" href="${o.calc||t.slugs.chambres+'#sejour'}">${t.ui.calculer}</a></div></div></section>`;
export const bDeux=(t,b)=>`<section class="deux facette"><div class="cadre deux-grille"><div class="deux-textes"><div><h2>${b.a.h}</h2>${b.a.p.map(p=>`<p>${p}</p>`).join('')}</div><div><h2>${b.b.h}</h2>${b.b.p.map(p=>`<p>${p}</p>`).join('')}</div></div><figure class="taille t6">${ph(t,b.img,'(min-width:900px) 40vw, 92vw')}</figure></div></section>`;
export const bEtapes=(t,b)=>`<section class="etapes facette"><div class="cadre"><h2>${b.h}</h2><ol>${b.l.map(([h,p])=>`<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol></div></section>`;
export const bListe=(t,b)=>`<section class="liste facette"><div class="cadre liste-grille"><div><h2>${b.h}</h2><p>${b.p}</p></div><dl>${b.l.map(([h,p])=>`<div><dt>${h}</dt><dd>${p}</dd></div>`).join('')}</dl></div></section>`;
export const bSorties=(t,b)=>`<section class="sorties-page"><div class="cadre trois">${b.l.map(([h,p,i],n)=>`<article><figure class="taille ${['t2','t3','t5'][n%3]}">${ph(t,i,'(min-width:900px) 30vw, 92vw')}</figure><h2>${h}</h2><p>${p}</p></article>`).join('')}</div></section>`;
