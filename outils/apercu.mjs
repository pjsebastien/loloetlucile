// Aperçu du site sur cet ordinateur : node outils/apercu.mjs. S'arrête seul après 20 minutes sans visite.
import http from 'http';import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';import {exec} from 'child_process';
const S=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../site'),PORT=4321,ADR=`http://localhost:${PORT}/`;
const T={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2','.xml':'application/xml','.txt':'text/plain; charset=utf-8','.json':'application/json','.ico':'image/x-icon'};
const R=JSON.parse(fs.readFileSync(path.join(S,'vercel.json'))).redirects.filter(r=>!/[:(]/.test(r.source));
let fin;const relance=()=>{clearTimeout(fin);fin=setTimeout(()=>{console.log('Aperçu arrêté.');process.exit(0)},20*60e3)};
const srv=http.createServer((q,r)=>{relance();let u;try{u=decodeURIComponent(q.url.split('?')[0])}catch{r.writeHead(400);return r.end()}
 const d=R.find(x=>x.source===u);if(d){r.writeHead(301,{location:d.destination});return r.end()}
 let p=path.normalize(path.join(S,u));if(p!==S&&!p.startsWith(S+path.sep)){r.writeHead(403);return r.end()}
 if(u.endsWith('/'))p=path.join(p,'index.html');else if(fs.existsSync(path.join(p,'index.html'))){r.writeHead(308,{location:u+'/'});return r.end()}
 fs.readFile(p,(e,b)=>{if(e){r.writeHead(404,{'content-type':T['.html']});return r.end(fs.readFileSync(path.join(S,'404.html')))}r.writeHead(200,{'content-type':T[path.extname(p)]||'application/octet-stream','cache-control':'no-store'});r.end(b)})});
const ouvre=()=>process.argv.includes('--sans-navigateur')||exec(process.platform==='win32'?`start "" "${ADR}"`:`open "${ADR}"`);
srv.on('error',e=>{if(e.code==='EADDRINUSE'){console.log("L'aperçu tourne déjà.");ouvre();setTimeout(()=>process.exit(0),1500)}else throw e});
srv.listen(PORT,'127.0.0.1',()=>{console.log(`Le site est visible ici : ${ADR}\nFermez cette fenêtre pour arrêter.`);relance();ouvre()});
