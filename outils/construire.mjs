// Construit tout le site : node outils/construire.mjs  ->  dossier site/
import fs from 'fs';import path from 'path';import {fileURLToPath,pathToFileURL} from 'url';import {createHash} from 'crypto';
import {terrazzo} from './mosaique.mjs';import {SITE,LANGUES,page,maison,fil,faqLd,lien,esc} from './src/base.mjs';import * as K from './src/composants.mjs';import {typo} from './src/markdown.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),S=path.join(root,'site');
export const MAJ='2026-12-23';
const L={};for(const c of LANGUES)L[c]=(await import(`./src/langues/${c}.mjs`)).default;
// Espaces insécables : « 60 000 Ar », « Pourquoi ? » ne se coupent jamais en fin de ligne
const lie=(o,fr,k)=>{if(typeof o==='string')return fr?typo(o):o.replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u00a0').replace(/(\d) (Ar|km|m|h|€)(?![\wéèà])/g,'$1\u00a0$2');if(o&&typeof o==='object')for(const x of Object.keys(o))if(!['slugs','code','locale','img','type','m1','mA','mQ','sujet'].includes(x))o[x]=lie(o[x],fr,x);return o};
for(const c of LANGUES)lie(L[c],c==='fr');
const {articles,pagesFr,redirections}=await import('./src/francais.mjs');
const v=f=>createHash('md5').update(fs.readFileSync(path.join(S,f))).digest('hex').slice(0,8);
fs.writeFileSync(path.join(S,'assets/img/terrasse-motif.svg'),terrazzo());
const V={css:v('assets/css/style.css'),js:v('assets/js/site.js')};
const ecrites=[];
// Chemins relatifs : le site s'affiche aussi en double-cliquant sur un fichier. La page 404 garde les chemins complets, car elle peut apparaître à n'importe quelle adresse
const relatif=(html,url)=>{if(!url.endsWith('/'))return html;const p='../'.repeat(url.split('/').length-2),r=x=>p+x.slice(1)||'./';
 return html.replace(/\b(href|src)="(\/(?!\/)[^"]*)"/g,(m,a,x)=>a+'="'+r(x)+'"').replace(/\b((?:image)?srcset)="([^"]*)"/g,(m,a,x)=>a+'="'+x.split(',').map(y=>y.trim().replace(/^\/(?!\/).*/,r)).join(', ')+'"')};
const ecrire=(url,html,o={})=>{html=relatif(html,url);const f=path.join(S,url.endsWith('/')?url+'index.html':url);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,html.replace('assets/css/style.css','assets/css/style.css?v='+V.css).replace('assets/js/site.js','assets/js/site.js?v='+V.js));ecrites.push({url,...o})};
const pagesVente=['accueil','chambres','navette','table','balades','contact'];
const alternes=k=>Object.fromEntries(LANGUES.map(c=>[c,L[c].slugs[k]]));
const guides=l=>l.map(s=>articles.find(a=>a.slug===s)).filter(Boolean);
const {cartes}=await import('./src/article.mjs');

for(const c of LANGUES){const t=L[c],A=t.accueil,S=t.slugs;
 // Accueil
 const corps=`<section class="accueil">
${K.mosaique(t)}
<div class="dalle"><h1><span class="sur">${A.sur}</span><span class="nom">${A.nom}</span></h1><p>${A.intro}</p><p class="enseigne"><b>${K.prix(t,60000)}</b><span>${A.prix}</span></p><div class="actions"><a class="bouton b-rouge" href="#sejour">${t.ui.calculer}</a>${lien(t,'lien-wa')}</div></div>
</section>
${[K.bRoute(t,{lien:1}),K.bFamille(t),K.bChambres(t,{lien:1}),K.bTable(t,{lien:1}),K.bCalcul(t),K.bJournee(t,{lien:1}),c==='fr'?`<section class="preparer facette"><div class="cadre"><h2>Préparez votre voyage</h2><p class="chapeau">Nos guides pour arriver, circuler et ne pas payer trop cher.</p>${cartes(guides(['aeroport-ivato-arrivee-infos','dormir-antananarivo-quartiers','partir-madagascar-climat-conseils','budget-voyage-madagascar','taxi-brousse-madagascar','faire-antananarivo-visites-activites']))}<p class="suite"><a class="lien" href="/blog/">Voir tous les guides</a></p></div></section>`:'',K.bFaq(t,A.faq.l),K.bSoir(t,{calc:'#sejour'})].join('\n')}`;
 ecrire(S.accueil,page({t,url:S.accueil,title:A.title,desc:A.desc,corps,alternes:alternes('accueil'),cls:'a-calcul page-accueil',ld:[maison,{'@type':'WebSite','@id':SITE+'/#site',url:SITE+'/',name:'Chez Lolo & Lucile',inLanguage:LANGUES},faqLd(A.faq.l)]}),{alt:'accueil',img:['terrasse-1390.webp','chambre-1-880.webp','table-1500.webp']});
 // Pages de vente
 const ph={chambres:'ch1',navette:'r4',table:'table',balades:'vue',contact:'lolo'};
 for(const k of pagesVente.slice(1)){const P=t.pages[k],calc=P.blocs.some(b=>b.type==='calcul');const F=[[t.ui.accueil,S.accueil],[t.nav[k]]];
  const blocs=P.blocs.map(b=>({chambres:()=>K.bChambres(t),calcul:()=>K.bCalcul(t),route:()=>K.bRoute(t,{titre:false}),table:()=>K.bTable(t,{img:'cuisine'}),deux:()=>K.bDeux(t,b),etapes:()=>K.bEtapes(t,b),liste:()=>K.bListe(t,b),sorties:()=>K.bSorties(t,b),faq:()=>K.bFaq(t,b.l),guides:()=>`<section class="preparer facette"><div class="cadre"><h2>À lire avant de partir</h2>${cartes(guides(b.l))}</div></section>`})[b.type]());
  const X=P.contact,ct=X?`<section class="contact"><div class="cadre contact-grille"><div class="contact-voies"><div><h2>${X.wa}</h2><p class="gros"><a href="tel:+261345080898">+261 34 50 808 98</a></p><p class="gros"><a href="tel:+261327128090">+261 32 71 280 90</a></p></div><div><h2>${X.mail}</h2><p><a href="mailto:bidyl1@gmail.com">bidyl1@gmail.com</a><br><a href="mailto:malagasy.myfamily@gmail.com">malagasy.myfamily@gmail.com</a></p></div><div><h2>${X.adr}</h2><address>Lot IA50, Fokontany Antsakambahiny<br>Antehiroka Ambohijanahary<br>Antananarivo, Madagascar</address></div><div><h2>${X.venir}</h2><p>${X.venirP}</p></div></div><div class="ticket contact-note"><h2>${X.quoi}</h2><ul>${X.quoiL.map(x=>`<li>${x}</li>`).join('')}</ul>${lien(t,'bouton b-wa large')}</div></div></section>`:'';
  const q=P.blocs.find(b=>b.type==='faq');
  ecrire(S[k],page({t,url:S[k],title:P.title,desc:P.desc,alternes:alternes(k),cls:calc?'a-calcul':'',corps:K.haut({cle:c+k,h1:P.h1,intro:P.intro,img:K.ph(t,ph[k],'(min-width:900px) 40vw, 66vw',{haut:true}),fil:K.miettes(F,t),actions:`${lien(t)}${k==='contact'?'':`<a class="lien" href="${calc?'#sejour':S.chambres+'#sejour'}">${t.ui.calculer}</a>`}`})+ct+blocs.join('\n')+K.bSoir(t,{calc:calc?'#sejour':''}),ld:[maison,fil([[t.ui.accueil,S.accueil],[t.nav[k],S[k]]]),...(q?[faqLd(q.l)]:[]),...(k==='contact'?[{'@type':'ContactPage',url:SITE+S[k],name:P.title}]:[])]}),{alt:k});
 }}
// Pages françaises : guide, articles, à propos, galerie, pages légales, 404
for(const p of pagesFr({t:L.fr,L,MAJ}))ecrire(p.url,p.html,p);
// Guides en anglais
const {pagesEn}=await import('./src/anglais.mjs');for(const p of pagesEn({t:L.en,MAJ}))ecrire(p.url,p.html,p);

// Plan du site
const index=ecrites.filter(p=>!p.noindex);
fs.writeFileSync(path.join(S,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${index.map(p=>`<url><loc>${SITE}${p.url}</loc><lastmod>${MAJ}</lastmod>${(A=>A?Object.entries(A).map(([c,u])=>`<xhtml:link rel="alternate" hreflang="${c}" href="${SITE}${u}"/>`).join('')+`<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${A.en}"/>`:'')(p.alt?alternes(p.alt):p.alternes)}</url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(S,'robots.txt'),`User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
const cache=(s,d)=>({source:s,headers:[{key:'Cache-Control',value:`public, max-age=${d}`+(d>3e7?', immutable':'')}]});
const vercel={$schema:'https://openapi.vercel.sh/vercel.json',trailingSlash:true,redirects:redirections.flatMap(([a,b])=>(/[*.(]/.test(a)?[a]:[a,a.replace(/\/$/,'')]).map(source=>({source,destination:b,statusCode:301}))),headers:[cache('/assets/fonts/(.*)',31536000),cache('/assets/css/(.*)',31536000),cache('/assets/js/(.*)',31536000),cache('/assets/img/(.*)',2592000),{source:'/(.*)',headers:[{key:'X-Content-Type-Options',value:'nosniff'},{key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},{key:'X-Frame-Options',value:'SAMEORIGIN'},{key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()'}]}]};
// Deux copies : l'une si Vercel lit le dossier site, l'autre s'il lit la racine du dépôt
fs.writeFileSync(path.join(S,'vercel.json'),JSON.stringify(vercel,null,1));
fs.writeFileSync(path.join(S,'..','vercel.json'),JSON.stringify({...vercel,framework:null,outputDirectory:'site'},null,1));
fs.writeFileSync(path.join(root,'outils/pages.json'),JSON.stringify(ecrites.map(({url,alt,noindex})=>({url,alt,noindex})),null,0));
console.log(ecrites.length,'pages,',index.length,'dans le plan du site,',redirections.length,'redirections');
process.exit(0)
