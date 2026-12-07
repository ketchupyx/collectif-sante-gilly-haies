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

Les éléments surlignés en jaune (classe `a-confirmer`) sont à vérifier avec l'équipe.
Une fois validés, retirer la classe.

- [ ] **Horaires d'ouverture** : les sources divergent (7h30–19h selon le Guide Social, 8h–18h selon Google).
- [ ] **Numéro de garde** : 1733 (numéro national du médecin de garde) — à confirmer pour le Grand Charleroi.
- [ ] Modalités d'inscription des nouveaux patients.
- [ ] Logo officiel, photos des locaux et de l'équipe.
- [ ] Présentation de l'équipe (médecins, infirmier·es, accueil…).
- [ ] Mentions légales, n° d'entreprise de l'ASBL, politique de confidentialité (RGPD).
- [ ] Nom de domaine et hébergement (ex. GitHub Pages, Netlify).
