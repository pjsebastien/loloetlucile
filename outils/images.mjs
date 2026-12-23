// Prépare les photos de la maison. Usage : node outils/images.mjs <dossier contenant node_modules/sharp>
import {createRequire} from 'module';import path from 'path';import fs from 'fs';import {fileURLToPath} from 'url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');const sharp=createRequire(path.join(process.argv[2],'x.js'))('sharp');
const I=path.join(root,'photos-originales'),O=path.join(root,'site/assets/img');
const J=[ // source, sortie, recadrage [l,t,w,h], largeurs, réglages légers
 ['belle-vue-depuis-la-chambre.webp','vue',[800,0,1100,1027],[1100,760,480],{q:56}],
 ['gerants-du-logement-chez-lhabitant-a-Tana.jpg','lolo-lucile',null,[360]],
 ['repas-de-la-table-dhotes-de-Tana.webp','table',[130,330,1760,1060],[1500,800],{b:1.12}],
 ['tortue-dans-le-jardin-de-la-maison-dhote.webp','tortue',[260,0,1400,1088],[900,480]],
 ['voiture-avec-chauffeur-de-la-chambre-dhote-Tana.jpg','renault4',[20,190,940,760],[900,480],{b:1.06}],
 ['laurent-le-proprietaire-de-lhotel-pas-cher-proche-ivato.webp','lolo-tortue',[0,330,1061,1400],[1000,600]],
 ['chambre-1-de-la-chambre-dhote-antannanarivo.jpg','chambre-1',[60,230,880,850],[880,560],{b:1.08}],
 ['chambre-2-de-la-chambre-dhote-antannanarivo.jpg','chambre-2',[0,130,880,850],[880,560],{b:1.08}],
 ['rooftop-de-la-chambre-dhote.webp','terrasse',[330,240,1390,1196],[1390,800],{b:1.06}],
 ['coucher-de-soleil-depuis-la-terrasse-du-logement-chez-lhabitant.webp','soir',[0,300,1920,1080],[1920,900]],
 ['balade-dans-le-quartier-de-Tana.webp','balade',[0,250,1216,1500],[900,560]],
 ['cuisine-du-logement-chez-lhebitant-a-Tana.jpg','cuisine',[60,30,1160,870],[1000,560],{b:1.06}],
 ['salon-de-la-chambre-dhote-antannanarivo.jpg','salon',[0,300,960,720],[1000,560],{b:1.1}],
 // Galerie
 ['belle-vue-depuis-la-chambre.webp','g-vue',[380,40,1300,975],[1200,600]],['cuisine-du-logement-chez-lhebitant-a-Tana.jpg','g-cuisine',null,[1200,600],{b:1.06}],['salle-a-manger-de-la-chambre-dhote-antannanarivo.jpg','g-salon',[0,107,960,1173],[900,600],{b:1.1}],['chambre-dhote-antannanarivo.jpg','g-chambre-3',[0,107,960,1173],[900,600],{b:1.1}],['poule-dans-le-jardin-du-logement-chez-lhabitant.webp','g-poules',[190,0,1535,1025],[1200,600]],['animaux-de-la-chambre-dhote-antannanarivo.jpg','g-chiot',[90,250,780,867],[900,600]],['riziere-pres-du-logement-economique-de-Tana.webp','g-riziere',null,[1200,600]],['couloir-de-la-chambre-dhote-antannanarivo.jpg','g-couloir',[0,107,960,1173],[900,600]],['vue-du-quartier-du-logement-chez-lhabitant-pres-de-laeroport-ivato.webp','g-quartier',[300,0,1618,1079],[1200,600]],['gerant-du-logement-pas-cher-a-Tana.jpg','g-cascade',[0,0,2008,2008],[1200,600]]];
const SEUL=process.argv[3]?.split(',');if(SEUL)J.splice(0,J.length,...J.filter(j=>SEUL.some(x=>j[1].startsWith(x))));
await Promise.all(J.map(async([s,o,c,ws,a])=>{for(const w of ws){let p=sharp(path.join(I,s)).rotate();if(c)p=p.extract({left:c[0],top:c[1],width:c[2],height:c[3]});if(a?.b)p=p.modulate({brightness:a.b});const f=path.join(O,`${o}-${w}.webp`);const r=await p.resize({width:w,withoutEnlargement:true}).webp({quality:a?.q||(w>1000?70:74),effort:5}).toFile(f);console.log(path.basename(f),r.width+'x'+r.height,Math.round(r.size/1024)+'Ko')}}));
await sharp(path.join(I,'favicon-hebergement-pas-cher-a-Tana.png')).resize(96).png({palette:true}).toFile(path.join(O,'logo-96.png'));
await sharp(path.join(I,'favicon-hebergement-pas-cher-a-Tana.png')).resize(180).flatten({background:'#fff'}).png({palette:true}).toFile(path.join(O,'apple-touch-icon.png'));
