// Guides en anglais : un fichier par article dans articles-en/
import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';import {lire} from './markdown.mjs';import {article} from './article.mjs';
const dossier=path.join(path.dirname(fileURLToPath(import.meta.url)),'articles-en');
// Cartes affichées en bas de chaque guide : les pages de réservation
const SUITE=[
 {slug:'en/rooms-rates',photo:'maison:ch1',alt:'Room with a double bed, window and wooden floor',titre:'Rooms and rates',resume:'Two rooms in a family home. 60,000 Ar a night for two, about €12.'},
 {slug:'en/ivato-airport-transfer',photo:'maison:r4',alt:'Lolo’s white Renault 4',titre:'Airport pickup, day or night',resume:'Lolo meets you at Ivato Airport. Fixed price, up to three people.'},
 {slug:'en/things-to-do-antananarivo',photo:'maison:terrasse',alt:'The terrace with its broken-tile floor and rice field view',titre:'Things to do around Tana',resume:'Village walks, markets, and the city centre by car with a driver.'}];
export const pagesEn=({t,MAJ})=>fs.readdirSync(dossier).filter(f=>f.endsWith('.md')).map(f=>{const a=lire(fs.readFileSync(path.join(dossier,f),'utf8'));a.slug='en/'+f.replace(/\.md$/,'');return article(a,t,SUITE,MAJ)});
