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

## Mise en ligne sur Render

Le site est statique : Render le sert tel quel, sans étape de build.
Chaque modification poussée sur `main` est redéployée automatiquement.

### 1. Créer le site
1. Se connecter sur https://dashboard.render.com (« Sign in with GitHub »).
2. **New → Static Site**.
3. Si le dépôt n'apparaît pas : **Configure account** → autoriser Render à accéder à
   `ketchupyx/collectif-sante-gilly-haies`.
4. Réglages :

   | Champ | Valeur |
   |---|---|
   | Name | `collectif-sante-gilly-haies` |
   | Branch | `main` |
   | Root Directory | *(vide)* |
   | Build Command | *(vide)* |
   | Publish Directory | `.` |

5. **Deploy Static Site**. Le site est alors visible sur `https://<name>.onrender.com`.

### 2. Brancher le domaine csgh.be
1. Dans le site Render : **Settings → Custom Domains → Add** → `csgh.be`
   (Render ajoute `www.csgh.be` automatiquement).
2. Demander au gestionnaire DNS (Cloudflare) d'ajouter :

   | Type | Nom | Cible | Proxy |
   |---|---|---|---|
   | CNAME | `@` | `<name>.onrender.com` | DNS only |
   | CNAME | `www` | `<name>.onrender.com` | DNS only |

   - SSL/TLS Cloudflare en mode **Full** ; supprimer les éventuels enregistrements **AAAA**.
   - **Ne pas toucher aux enregistrements e-mail** (MX, TXT SPF, CNAME autodiscover).
3. Dans Render, cliquer sur **Verify** (quelques minutes à quelques heures après l'ajout DNS).
   Le certificat HTTPS est créé automatiquement.

### 3. Après la mise en ligne
- Remplacer `https://ketchupyx.github.io/collectif-sante-gilly-haies/` par `https://www.csgh.be/`
  dans les balises `og:image` et `logo` de `index.html` et `jobs.html`.
- Désactiver GitHub Pages (Settings → Pages) pour ne garder qu'une seule version en ligne.

## À valider avant la mise en ligne

La classe CSS `a-confirmer` permet de surligner en jaune une info à vérifier avec l'équipe.

- [ ] Modalités d'inscription des nouveaux patients.
- [ ] Logo officiel, photos des locaux et de l'équipe.
- [ ] Photos et éventuelles précisions sur l'équipe (langues, domaines particuliers).
- [ ] Mentions légales, n° d'entreprise de l'ASBL, politique de confidentialité (RGPD).
- [ ] Nom de domaine csgh.be branché sur Render (voir ci-dessus).
