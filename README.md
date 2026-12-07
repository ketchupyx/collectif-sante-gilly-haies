# Collectif de Santé de Gilly-Haies — site web

Site vitrine de la maison médicale **Collectif de Santé de Gilly-Haies** (Gilly, Charleroi).

- Adresse : Rue du Calvaire 159, 6060 Gilly (Charleroi)
- Téléphone : +32 71 28 55 77
- E-mail : csgh@csgh.be

## Structure

```
index.html            Page unique (accueil, services, horaires, garde, accès, contact)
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

## À valider avant la mise en ligne

La classe CSS `a-confirmer` permet de surligner en jaune une info à vérifier avec l'équipe.

- [ ] Modalités d'inscription des nouveaux patients.
- [ ] Logo officiel, photos des locaux et de l'équipe.
- [ ] Photos et éventuelles précisions sur l'équipe (langues, domaines particuliers).
- [ ] Mentions légales, n° d'entreprise de l'ASBL, politique de confidentialité (RGPD).
- [ ] Nom de domaine et hébergement (ex. GitHub Pages, Netlify).
