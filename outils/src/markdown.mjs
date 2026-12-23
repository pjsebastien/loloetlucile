// Petit convertisseur : fichier d'article -> HTML. Voir LISEZMOI.md pour la syntaxe.
export const ancre=s=>s.replace(/<[^>]+>/g,'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,'-').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60);
export const typo=s=>s.replace(/ ([:;!?»%€])/g,'\u00a0$1').replace(/« /g,'«\u00a0').replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u00a0').replace(/(\d) (Ar|km|h|m|kg|mm|°C|min|Go|€)(?![\wéèà])/g,'$1\u00a0$2').replace(/'/g,'’');
const brut=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
export const ligne=s=>typo(brut(s)).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\[([^\]]+)\]\(([^)]+)\)/g,(m,a,u)=>/^https?:/.test(u)?`<a href="${u.replace(/\u00a0/g,' ').replace(/’/g,"'")}" rel="noopener">${a}</a>`:`<a href="${u}">${a}</a>`);
export function lire(txt){txt=txt.replace(/\r/g,'');const i=txt.indexOf('\n---\n');const m={bref:[],faq:[],sources:[]};let k='';
 for(const l of txt.slice(0,i).split('\n')){if(/^- /.test(l)&&k)(m[k]??=[]).push(l.slice(2));else{const x=l.match(/^(\w+):\s*(.*)$/);if(x){k=x[1];if(x[2])m[k]=x[2];else m[k]=[]}}}
 let corps=txt.slice(i+5);const s=corps.split(/\n=== ?(\w+)\n/);corps=s[0];for(let j=1;j<s.length;j+=2){if(s[j]==='faq')m.faq=s[j+1].trim().split(/\n(?=\? )/).map(b=>{const [q,...r]=b.split('\n');return[ligne(q.slice(2)),ligne(r.join(' ').trim())]});if(s[j]==='sources')m.sources=s[j+1].trim().split('\n').map(x=>ligne(x.replace(/^- /,'')))}
 return{...m,corps}}
export function html(md,bloc){const T=[],out=[];for(const b of md.trim().split(/\n{2,}/)){const l=b.split('\n');
 if(/^## /.test(b)){const x=b.slice(3).match(/^(.*?)(?:\s*\{#([\w-]+)\})?$/),id=x[2]||ancre(x[1]);T.push([id,ligne(x[1])]);out.push(`<h2 id="${id}">${ligne(x[1])}</h2>`)}
 else if(/^### /.test(b)){const x=b.slice(4).split('\n')[0].match(/^(.*?)(?:\s*\{#([\w-]+)\})?$/);out.push(`<h3 id="${x[2]||ancre(x[1])}">${ligne(x[1])}</h3>`);const r=l.slice(1).join(' ');if(r)out.push(`<p>${ligne(r)}</p>`)}
 else if(/^\|/.test(b)){const R=l.map(r=>r.replace(/^\||\|$/g,'').split('|').map(c=>ligne(c.trim())));const [h,,...rs]=R;out.push(`<div class="tableau" tabindex="0" role="region" aria-label="Tableau : ${h.join(', ').replace(/<[^>]+>/g,'')}"><table><thead><tr>${h.map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${rs.map(r=>`<tr>${r.map((c,i)=>i?`<td data-t="${h[i].replace(/<[^>]+>/g,'')}">${c}</td>`:`<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`)}
 else if(/^- /.test(b))out.push(`<ul>${b.split(/\n(?=- )/).map(x=>`<li>${ligne(x.slice(2).replace(/\n/g,' '))}</li>`).join('')}</ul>`);
 else if(/^1\. /.test(b))out.push(`<ol>${b.split(/\n(?=\d+\. )/).map(x=>`<li>${ligne(x.replace(/^\d+\. /,'').replace(/\n/g,' '))}</li>`).join('')}</ol>`);
 else if(/^> /.test(b)){const x=b.replace(/^> ?/gm,'').replace(/\n/g,' '),t=x.match(/^\*\*(.+?)\*\* ?(.*)$/);out.push(`<aside class="astuce">${t?`<p class="astuce-t">${ligne(t[1])}</p><p>${ligne(t[2])}</p>`:`<p>${ligne(x)}</p>`}</aside>`)}
 else if(/^::/.test(b)){const [n,...a]=b.slice(2).split(/\s*\|\s*/);out.push(bloc(n.trim(),a))}
 else out.push(`<p>${ligne(l.join(' '))}</p>`)}
 return{html:out.join('\n'),toc:T}}
// Titres : garde ensemble les mots reliés par un trait d'union (« est-il », « peut-on »)
export const uni=s=>s.replace(/[\wÀ-ÿ’]+(?:-t)?-(?:il|ils|elle|elles|on|nous|vous|ce|je|moi)(?![\wÀ-ÿ])/g,m=>'<span class="uni">'+m+'</span>');
