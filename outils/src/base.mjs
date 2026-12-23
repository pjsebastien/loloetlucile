// Gabarit commun à toutes les pages
export const SITE='https://www.chambre-hote-antananarivo.com';
export const TEL='261345080898';
export const FB='https://www.facebook.com/people/Chez-Lolo-et-Lucile-maison-et-table-dh%C3%B4te-Tana-proche-Ivato/100064226040775/';
import frText from './langues/fr.mjs';
const FRC=(({n,p,dbl,spl,pdj,din,navJ,navN,traj,preciser,m1,mA,mQ,total})=>({n,p,dbl,spl,pdj,din,navJ,navN,traj,preciser,m1,mA,mQ,total}))(frText.calc);
export const LANGUES=['fr','en','de','it','es'];
export const esc=s=>String(s).replace(/&(?!#?\w+;)/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
export const wa=t=>`https://wa.me/${TEL}?text=${encodeURIComponent(t)}`;
export const lien=(t,cls='bouton b-wa',label,txt)=>`<a class="${cls}" href="${esc(wa(txt||t.wa))}" rel="noopener">${label||t.ui.ecrire}</a>`;
export const image=(src,alt,o={})=>{const {w,h,ws=[],sizes='100vw',haut=false,cls=''}=o;const n=src.replace(/-\d+\.webp$/,'');return`<img${cls?` class="${cls}"`:''} src="/assets/img/${src}"${ws.length?` srcset="${ws.map(x=>`/assets/img/${n}-${x}.webp ${x}w`).join(', ')}" sizes="${sizes}"`:''} width="${w}" height="${h}"${haut?' fetchpriority="high"':' loading="lazy" decoding="async"'} alt="${esc(alt)}">`};
export const maison={'@type':'BedAndBreakfast','@id':SITE+'/#maison',name:'Chez Lolo et Lucile',url:SITE+'/',image:[SITE+'/assets/img/terrasse-1390.webp',SITE+'/assets/img/chambre-1-880.webp',SITE+'/assets/img/table-1500.webp'],telephone:'+261345080898',email:'bidyl1@gmail.com',address:{'@type':'PostalAddress',streetAddress:'Lot IA50, Fokontany Antsakambahiny, Antehiroka Ambohijanahary',addressLocality:'Antananarivo',addressCountry:'MG'},priceRange:'50 000 - 60 000 Ar',currenciesAccepted:'MGA',paymentAccepted:'Cash',numberOfRooms:2,availableLanguage:['mg','fr','en'],amenityFeature:[['Navette aéroport',true],['Table d’hôtes',true],['Wi-Fi',false]].map(([n,v])=>({'@type':'LocationFeatureSpecification',name:n,value:v})),makesOffer:[['Chambre double',60000],['Chambre simple',50000]].map(([n,p])=>({'@type':'Offer',name:n,price:p,priceCurrency:'MGA'})),sameAs:[FB]};
export const fil=l=>({'@type':'BreadcrumbList',itemListElement:l.map(([n,u],i)=>({'@type':'ListItem',position:i+1,name:n,item:SITE+u}))});
export const faqLd=l=>({'@type':'FAQPage',mainEntity:l.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a.replace(/<[^>]+>/g,'')}}))});
export const faq=(l,ouvert=true)=>l.map(([q,a],i)=>`<details${i||!ouvert?'':' open'}><summary>${q}</summary><p>${a}</p></details>`).join('\n');

export function page({t,url,title,desc,corps,alternes,ld=[],type='website',img='/assets/img/partage.jpg',noindex=false,cls='',barre=true,preload='',canon}){
 const S=t.slugs,N=t.nav,alt=alternes||null;const liens=[[S.chambres,N.chambres],[S.navette,N.navette],[S.table,N.table],[S.balades,N.balades],...(t.code==='fr'?[['/blog/',N.blog]]:[]),[S.contact,N.contact]];
 const nav=liens.map(([u,n])=>`<a href="${u}"${u===url||(u==='/blog/'&&cls.includes('article'))?' aria-current="page"':''}>${n}</a>`).join('');
 const lang=LANGUES.map(c=>`<a href="${alt?.[c]||(c==='fr'?'/':`/${c}/`)}" hreflang="${c}" lang="${c}"${c===t.code?' aria-current="true"':''}>${{fr:'Français',en:'English',de:'Deutsch',it:'Italiano',es:'Español'}[c]}</a>`).join('');
 const calcul=S.chambres+'#sejour';const ici=cls.includes('a-calcul')?'#sejour':calcul;
 return`<!doctype html>
<html lang="${t.code}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">${noindex?'\n<meta name="robots" content="noindex,follow">':`\n<link rel="canonical" href="${SITE}${canon||url}">`}
${alt?LANGUES.filter(c=>alt[c]).map(c=>`<link rel="alternate" hreflang="${c}" href="${SITE}${alt[c]}">`).join('')+`<link rel="alternate" hreflang="x-default" href="${SITE}${alt.en||alt.fr}">\n`:''}<meta property="og:type" content="${type}"><meta property="og:site_name" content="Chez Lolo &amp; Lucile"><meta property="og:locale" content="${t.locale.replace('-','_')}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}${url}"><meta property="og:image" content="${SITE}${img}"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff">${url==='/'?'\n<meta name="google-site-verification" content="yGsjdnyw0sK7dWN4SnbohrK3_aIIDKoqVHPgUpFidBA">':''}
<link rel="icon" href="/assets/img/logo-96.png"><link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/shrikhand.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/fonts/familjen-grotesk.woff2" as="font" type="font/woff2" crossorigin>${preload}
<link rel="stylesheet" href="/assets/css/style.css">
<script src="/assets/js/site.js" defer></script>
${ld.length?`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':ld}).replace(/</g,'\\u003c')}</script>\n`:''}</head>
<body class="${cls}">
<a class="evite" href="#contenu">${t.ui.aller}</a>
<header class="tete">
<a class="marque" href="${S.accueil}"><img src="/assets/img/logo-96.png" width="40" height="40" alt=""><span>Lolo & Lucile</span></a>
<nav class="menu" aria-label="${N.principal}">${nav}</nav>
<div class="tete-fin"><details class="langues"><summary aria-label="${t.code.toUpperCase()}, ${N.langue}">${t.code.toUpperCase()}</summary><div>${lang}</div></details>${lien(t,'bouton b-wa petit tete-wa','WhatsApp')}
<details class="tiroir"><summary>${N.menu}</summary><nav aria-label="${N.menu}">${nav}<a class="fort" href="${ici}">${t.ui.calculer}</a></nav></details></div>
</header>
<main id="contenu">
${corps}
</main>
<footer class="pied">
<div class="cadre pied-grille">
<div><p class="pied-nom">Chez Lolo & Lucile</p><address>Lot IA50, Fokontany Antsakambahiny<br>Antehiroka Ambohijanahary<br>Antananarivo, Madagascar</address></div>
<div><p class="pied-t">${t.pied.reserver}</p><p><a href="tel:+261345080898">+261 34 50 808 98</a><br><a href="tel:+261327128090">+261 32 71 280 90</a><br><a href="mailto:bidyl1@gmail.com">bidyl1@gmail.com</a><br><a href="mailto:malagasy.myfamily@gmail.com">malagasy.myfamily@gmail.com</a><br><a href="${FB}" rel="noopener">Facebook</a></p></div>
<div><p class="pied-t">${t.pied.maison}</p><ul>${liens.map(([u,n])=>`<li><a href="${u}">${n}</a></li>`).join('')}${t.code==='fr'?'<li><a href="/a-propos/">Qui sommes-nous</a></li><li><a href="/galerie/">Photos</a></li>':t.code==='en'?'<li><a href="/en/madagascar-weather/">Madagascar weather</a></li>':''}</ul></div>
<div>${t.code==='fr'?`<p class="pied-t">Guides utiles</p><ul><li><a href="/hotels-aeroport-ivato/">Dormir près d’Ivato</a></li><li><a href="/aeroport-ivato-arrivee-infos/">Arriver à Ivato</a></li><li><a href="/partir-madagascar-climat-conseils/">Quand partir</a></li><li><a href="/budget-voyage-madagascar/">Budget de voyage</a></li><li><a href="/taxi-brousse-madagascar/">Taxi-brousse</a></li></ul>`:`<p class="pied-t">${N.langue}</p><ul class="pied-l">${LANGUES.map(c=>`<li><a href="${alt?.[c]||(c==='fr'?'/':`/${c}/`)}" hreflang="${c}" lang="${c}">${{fr:'Français',en:'English',de:'Deutsch',it:'Italiano',es:'Español'}[c]}</a></li>`).join('')}</ul>`}</div>
</div>
<div class="cadre pied-bas"><a href="/mentions-legales/" hreflang="fr">${t.pied.legal}</a><a href="/politique-confidentialite/" hreflang="fr">${t.pied.confid}</a><a href="/cookies/" hreflang="fr">Cookies</a><a href="/credits-photos/" hreflang="fr">${t.pied.credits}</a></div>
</footer>
${barre?`<div class="barre" id="barre"><a class="bouton b-rouge" href="${ici}">${t.ui.prix}</a>${lien(t,'bouton b-wa','WhatsApp')}</div>`:''}
<script type="application/json" id="cfg">${JSON.stringify(cls.includes('a-calcul')?{l:t.locale,...(({n,p,dbl,spl,pdj,din,navJ,navN,traj,preciser,euros,m1,mA,mQ,sujet,lg,total})=>({n,p,dbl,spl,pdj,din,navJ,navN,traj,preciser,euros,m1,mA,mQ,sujet,lg,total}))(t.calc),...(t.code==='fr'?{}:{fr:FRC})}:{l:t.locale}).replace(/</g,'\\u003c')}</script>
</body>
</html>
`}
