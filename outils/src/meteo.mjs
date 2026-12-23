// Relevés météo par région et par mois, et les deux blocs qui les affichent.
// Source : https://www.climatestotravel.com/climate/madagascar (températures 1991-2020), relevé le 23 décembre 2026.
// Ordre des mois : janvier à décembre. min et max en °C, pluie en mm, jours = jours de pluie, mer en °C.
export const VILLES=[
 {id:'tana',en:['Highlands','Antananarivo'],min:[17.4,17.5,17.2,15.9,14,11.6,10.7,10.9,12.2,14.3,15.9,17.1],max:[26.4,26.3,26.2,25.5,23.5,21.3,20.4,21.6,23.9,26,27.1,27.1],pluie:[310,235,155,45,15,5,5,5,10,40,115,225],jours:[17,14,11,4,2,1,1,1,1,4,9,14]},
 {id:'nosybe',en:['North-west','Nosy Be'],min:[23.9,24,24.1,23.7,22.3,20.6,19.5,19.5,20.5,22.3,23.4,23.9],max:[31.5,31.5,31.9,32.2,31.4,30.2,29.7,30,30.6,31.8,31.9,31.6],pluie:[395,335,280,105,35,30,20,25,35,30,135,300],jours:[20,17,16,9,5,4,3,4,4,4,10,16],mer:[29,29,29,29,28.5,27,26,25.5,26,26.5,27.5,28.5]},
 {id:'morondava',en:['West','Morondava'],min:[24.4,24.1,23.8,21.7,18.7,16.4,16,17.1,19,21.3,23.2,24.2],max:[31.8,31.9,32.4,32,30.8,29.5,29.2,29.5,30.4,31.1,32,32.2],pluie:[290,195,75,15,5,5,0,0,0,10,25,90],jours:[14,10,6,2,0,0,0,0,0,1,2,7],mer:[29.5,29.5,29.5,28.5,27.5,26,25,25,25,26,27.5,28.5]},
 {id:'toliara',en:['South-west','Toliara'],min:[23.7,23.6,22.8,20.6,17.9,15.9,15.1,15.9,17.3,19.7,21.6,23.1],max:[32.9,32.9,32.8,31.6,29.8,28.2,27.8,28.5,29.7,30.7,31.8,32.4],pluie:[125,90,40,10,10,10,5,5,5,10,15,35],jours:[7,6,3,1,1,1,1,1,1,1,2,4],mer:[28.5,29,28.5,27.5,26,24.5,23.5,23.5,24,25,26.5,27.5]},
 {id:'toamasina',en:['East','Toamasina'],min:[23.2,23.1,23,21.9,20.2,18.7,17.4,17.3,17.8,19.3,20.8,22.3],max:[30.7,30.9,30.4,29.5,28,26.4,25.2,25.5,26.3,27.5,28.9,30.2],pluie:[410,440,455,300,270,275,280,180,120,100,120,250],jours:[18,17,20,16,17,20,21,17,14,12,11,15],mer:[28.5,28.5,28.5,28,27,26,24.5,24,24,25,26,27.5]}];
const MOIS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const r=Math.round,f=c=>r(c*9/5+32);
// Couleur d'une case, d'après le nombre de jours de pluie seulement
const etat=j=>j<=5?['sec','Mostly dry']:j<=10?['mixte','Some rain']:['pluie','Often wet'];

// Calendrier de l'année : une ligne par mois, une colonne par région
export const calendrier=()=>`<div class="meteo"><ul class="meteo-l"><li class="sec">Mostly dry <small>up to 5 rainy days</small></li><li class="mixte">Some rain <small>6 to 10</small></li><li class="pluie">Often wet <small>11 or more</small></li></ul>
<table><caption>Average daytime high and number of rainy days in each region</caption><thead><tr><th scope="col"><span class="lu">Month</span></th>${VILLES.map(v=>`<th scope="col">${v.en[0]}<small>${v.en[1].replace('Antananarivo','Antana&shy;narivo')}</small></th>`).join('')}</tr></thead><tbody>${MOIS.map((m,i)=>`<tr><th scope="row"><a href="#${m.toLowerCase()}"><abbr title="${m}">${m.slice(0,3)}</abbr></a></th>${VILLES.map(v=>{const [c,n]=etat(v.jours[i]);return`<td class="${c}"><b>${r(v.max[i])}°C</b><span>${v.jours[i]} ${v.jours[i]===1?'day':'days'}</span><span class="lu">${n}</span></td>`}).join('')}</tr>`).join('')}</tbody></table>
<p class="note">Choose a month to see its details, in °C and °F. The colour only depends on the number of rainy days.</p></div>`;

// Relevé détaillé d'un mois (1 à 12)
export const releve=n=>{const i=n-1;return`<div class="tableau releve" tabindex="0" role="region" aria-label="Table: weather in ${MOIS[i]}"><table><thead><tr><th scope="col">Where</th><th scope="col">Day / night</th><th scope="col">Rain</th><th scope="col">Rainy days</th><th scope="col">Sea</th></tr></thead><tbody>${VILLES.map(v=>`<tr><th scope="row">${v.en[1]}</th><td>${r(v.max[i])} / ${r(v.min[i])} °C<small>${f(v.max[i])} / ${f(v.min[i])} °F</small></td><td>${v.pluie[i]} mm</td><td>${v.jours[i]}</td><td>${v.mer?`${r(v.mer[i])} °C<small>${f(v.mer[i])} °F</small>`:'<span aria-label="no sea">–</span>'}</td></tr>`).join('')}</tbody></table></div>`};
