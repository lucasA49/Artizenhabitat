# Artizen Habitat — site vitrine + blog

Next.js 16 (App Router) · Tailwind CSS 4 · MySQL (Drizzle ORM) · panel admin intégré.

## Démarrage local

```bash
npm install
cp .env.example .env.local     # puis remplir DATABASE_URL et SESSION_SECRET
npm run db:migrate             # crée les tables
npm run admin:create -- vous@exemple.fr "MotDePasseDe12Caracteres" "Votre nom"
npm run dev                    # http://localhost:3000  —  admin : /admin
```

## Où modifier quoi

| Quoi | Fichier |
|---|---|
| Nom, description, téléphone, e-mail, adresse, **villes desservies**, réseaux | `src/config/site.ts` |
| Contenu des pages services (textes, prestations, FAQ) | `src/config/services.ts` |
| Avis Google de l'accueil (recopiés mot pour mot) | `src/config/reviews.ts` |
| Couleurs / typographies de la charte | `src/app/globals.css` (`@theme`) |
| Articles de blog | Panel admin `/admin/articles` |
| Demandes de devis reçues | Panel admin `/admin/messages` |

## Scripts

| Commande | Rôle |
|---|---|
| `npm run db:generate` | Génère une migration après modification de `src/db/schema.ts` |
| `npm run db:migrate` | Applique les migrations sur la base de `DATABASE_URL` |
| `npm run admin:create -- email "mdp" "Nom"` | Crée ou réinitialise un compte admin |

## Déploiement sur Hostinger (hébergement web avec Node.js)

1. **Base MySQL** : hPanel → *Bases de données* → *Gestion* → créer une base + utilisateur.
2. **Application Node.js** : hPanel → *Sites web* → ajouter une application **Node.js** (Next.js),
   depuis un dépôt GitHub ou une archive. Version Node : 20 ou plus.
   - Commande de build : `npm run build`
   - Commande de démarrage : `npm start`
3. **Variables d'environnement** : reprendre celles de `.env.example`
   (`NEXT_PUBLIC_SITE_URL`, `DATABASE_URL`, `SESSION_SECRET`, `UPLOAD_DIR`, SMTP…).
   Sur Hostinger, l'hôte MySQL est généralement `localhost`.
4. **Tables + compte admin** : depuis le terminal SSH de Hostinger (ou depuis votre ordinateur
   en autorisant l'accès MySQL distant dans hPanel) :
   ```bash
   npm run db:migrate
   npm run admin:create -- vous@exemple.fr "MotDePasseSolide" "Votre nom"
   ```
5. **Images** : `UPLOAD_DIR` doit pointer vers un dossier qui n'est pas écrasé par les redéploiements
   (ex. `/home/uXXXX/artizen-uploads`). Sauvegardez-le avec la base de données.

## Après la mise en ligne (SEO)

1. Compléter `src/config/site.ts` (téléphone, adresse, villes desservies) — indispensable pour le SEO local.
2. Créer / revendiquer la fiche **Google Business Profile** et l'ajouter dans `social.sameAs`.
3. Ajouter le site dans **Google Search Console** (variable `GOOGLE_SITE_VERIFICATION`) et soumettre
   `https://votre-domaine/sitemap.xml`. Idem **Bing Webmaster Tools**.
4. Publier régulièrement des articles (objectif : score SEO ≥ 80 dans l'éditeur).
5. Ajouter de vraies photos de chantiers : c'est ce qui convertit le plus.
