# Site de Chez Lolo & Lucile : mode d'emploi

## Voir le site sur ton ordinateur

Double-clique sur `site/index.html`. Tu peux ensuite naviguer dans tout le site.

Pour tester aussi les anciennes adresses et la page d'erreur, double-clique plutôt sur `voir-le-site.cmd`.
Ferme la fenêtre noire pour arrêter. Sinon, elle s'arrête seule après 20 minutes sans visite.

## Mettre le site en ligne sur Vercel

Le site est sur GitHub : https://github.com/pjsebastien/loloetlucile. Vercel le lit là-bas et le publie.

1. Sur vercel.com, connecte-toi avec ton compte GitHub.
2. Clique sur « Add New », puis « Project », et importe `loloetlucile`.
3. **Root Directory** : clique sur « Edit » et choisis le dossier `site`. C'est le réglage le plus important.
4. Framework Preset : « Other ». Laisse les commandes de construction vides.
5. Clique sur « Deploy ». Vercel te donne une adresse de test en `.vercel.app`. Vérifie-la avant de toucher au domaine.
6. Sauvegarde l'ancien WordPress depuis le cPanel d'o2switch.
7. Dans Vercel, ouvre « Settings », puis « Domains ». Ajoute `www.chambre-hote-antananarivo.com` et `chambre-hote-antananarivo.com`. Choisis la version avec `www` comme adresse principale.
8. Dans le cPanel d'o2switch, ouvre « Zone Editor » et change seulement deux lignes, avec les valeurs affichées par Vercel : la ligne A de `chambre-hote-antananarivo.com` et la ligne CNAME de `www`.

Ne touche pas aux lignes `mail`, `MX` et `TXT`, ni aux serveurs de noms : elles servent aux e-mails du domaine.
Ne résilie pas o2switch sans avoir déplacé ces réglages : le domaine ne mènerait plus au site.

## Envoyer une modification en ligne

Après avoir changé un texte et reconstruit les pages, tape dans le dossier du projet :

    git add -A
    git commit -m "Mise à jour des textes"
    git push

Vercel publie la nouvelle version tout seul.

Les dossiers `photos-originales`, `photos-libres` et `shorts` ne sont pas envoyés sur GitHub : garde-les sur ton ordinateur.

## Juste après la mise en ligne

- Dans Google Search Console, ouvre « Sitemaps » et envoie `sitemap.xml`.
- Toujours dans la Search Console, demande l'indexation de l'accueil, de la page chambres et de la page navette.
- Ouvre deux anciennes adresses, par exemple `/madagascar-janvier-activites/`, pour vérifier qu'elles mènent au bon article.
- Mets la nouvelle adresse sur la fiche Google, Facebook et les autres annonces.

## Changer un texte ou un prix

| Quoi | Où |
| --- | --- |
| Un article du guide | `outils/src/articles/nom-de-l-article.md` |
| La page météo en anglais | `outils/src/articles-en/madagascar-weather.md` (les textes) et `outils/src/meteo.mjs` (les chiffres) |
| Les pages de vente et l'accueil | `outils/src/langues/fr.mjs` (et `en`, `de`, `it`, `es`) |
| Mentions légales, confidentialité, cookies, à propos, galerie | `outils/src/francais.mjs` |
| Les couleurs et la mise en page | `site/assets/css/style.css` |
| Le calculateur | `site/assets/js/site.js` |

Ensuite, reconstruis les pages depuis le dossier du projet :

    node outils/construire.mjs

Ne modifie pas directement les pages `index.html` du dossier `site` : elles sont réécrites à chaque construction.

**Si un prix change**, il faut le corriger à plusieurs endroits : cherche l'ancien montant (par exemple `60 000`, et `60,000` pour les pages en anglais) dans tout le dossier `outils/src`, puis `60000` dans `outils/src/composants.mjs`, `outils/src/base.mjs` et `outils/construire.mjs`, et `6e4` dans `site/assets/js/site.js`.

**Si le taux de l'euro change beaucoup**, corrige `EURO=4922` en haut de `site/assets/js/site.js`, puis cherche `4 922` et `4922` dans `outils/src`.

## Écrire un nouvel article

Copie un fichier de `outils/src/articles` et garde la même forme. Le nom du fichier devient l'adresse de la page.

- En haut : titre, description, catégorie (`arriver`, `preparer`, `tana` ou `ailleurs`), photo, puis les points « en bref ».
- `## Titre` et `### Sous-titre` pour les parties.
- `::appel | nuit-arrivee` pour un encart de réservation. Autres choix : `veille-depart`, `route`, `tana`, `table`, `budget`.
- `::photo | nom | légende` pour une photo. Les noms sont dans `outils/src/photos.json`.
- `> **Titre** texte` pour un encadré.
- `=== faq` pour les questions et `=== sources` pour les sources, à la fin.

Pour un guide en anglais, fais pareil dans `outils/src/articles-en`. Il n'y a pas de catégorie, et les encarts possibles sont `nuit-arrivee` et `route`. Si le même sujet existe en français, relie les deux pages : `fr: /adresse-francaise/` en haut de la page anglaise, et `en: /en/adresse-anglaise/` en haut de la page française.

## Ce que contient le dossier

- `site` : le site prêt à mettre en ligne.
- `outils` : les textes et le programme qui fabrique les pages.
- `photos-originales` : les photos de la maison, récupérées de l'ancien site.
- `photos-libres` : les photos sous licence libre utilisées dans le guide. Les auteurs sont cités sur la page « Crédits photos » : ne retire pas ces crédits.
- `shorts` : les trois vidéos et leurs textes de publication. Le sous-dossier `montage` contient les fichiers techniques qui ont servi à les fabriquer.
