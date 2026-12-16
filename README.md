# Collectif de Santé de Gilly-Haies — site web

Site vitrine de la maison médicale **Collectif de Santé de Gilly-Haies** (Gilly, Charleroi).

- Adresse : Rue du Calvaire 159, 6060 Gilly (Charleroi)
- Téléphone : +32 71 28 55 77
- E-mail : csgh@csgh.be

## Structure

```
index.html            Accueil, services, équipe, horaires, garde, FAQ, accès et contact
jobs.html             Offres d’emploi
sitemap.xml           Les deux URL canoniques du site
assets/css/styles.css Styles
assets/js/main.js     Menu mobile
assets/img/           Favicon et images
```

Le site est en HTML/CSS statique, sans dépendance ni étape de build.

## Voir le site en local

Ouvrir `index.html` dans un navigateur, ou lancer un petit serveur :

```bash
python3 -m http.server 8000
```

puis aller sur http://localhost:8000.

## Référencement et futur domaine

Les sources ciblent actuellement GitHub Pages. Elles fonctionnent aussi en local.
Pour préparer une copie pour un autre hébergeur, remplacer l’adresse d’exemple
par la future adresse publique complète, avec son éventuel sous-dossier.
Depuis la racine du projet, avec Node.js 22 ou plus récent, lancer

```sh
node scripts/preparer-site.mjs https://www.exemple.be/
```

Le script crée un dossier `dist` sans publier le site. Il actualise les URL
canoniques, les aperçus de partage, les données structurées et le sitemap.
Il crée aussi `robots.txt` si le site est à la racine du domaine.
Si `dist` existe déjà, le renommer avant de relancer la commande.
Publier uniquement son contenu pour garder les fichiers d’impression hors du site.

Après la migration, rediriger si possible les anciennes pages vers leurs
équivalents, vérifier les URL dans Google Search Console et soumettre
`sitemap.xml`. Mettre à jour les données JSON-LD en même temps que les
horaires, services, coordonnées, conditions d’inscription ou offres d’emploi.

## À valider avant la mise en ligne

- [ ] Modalités d'inscription des nouveaux patients.
- [ ] Logo officiel, photos des locaux et de l'équipe.
- [ ] Photos et éventuelles précisions sur l'équipe (langues, domaines particuliers).
- [ ] Mentions légales, n° d'entreprise de l'ASBL, politique de confidentialité (RGPD).
- [ ] Nom de domaine et hébergement définitifs.
