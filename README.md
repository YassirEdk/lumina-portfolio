# Lumina Portfolio — Rim Fethi

Portfolio web cinématographique et bilingue (FR / EN) de **Rim Fethi**, actrice marocaine.
Le site est pensé comme une bande-annonce interactive : écran d'intro façon générique de film,
hero plein écran, fond animé avec grain et lumière, sections éditoriales type magazine,
showreel vidéo et statistiques Instagram des collaborations de marque.

> Construit avec React 19, TanStack Start (SSR), Tailwind CSS v4 et Motion.
> Projet connecté à [Lovable](https://lovable.dev).

---

## ✨ Fonctionnalités

- **Écran de chargement** inspiré d'un générique de cinéma, puis transition vers le hero
- **Hero plein écran** avec portrait, nom en grande typographie serif et animation d'entrée
- **Fond animé** (`CinemaBackground`) : dégradés, grain, halos lumineux lents
- **Curseur personnalisé** discret sur desktop
- **Navigation** fixe avec effet glassmorphism au scroll, menu mobile et sélecteur de langue
- **Bilingue FR / EN** : français par défaut, choix mémorisé dans `localStorage`
- **Statistiques Instagram** : chiffres clés et captures d'insights avec lightbox (navigation clavier ←/→, Échap)
- **Collaborations** : grille de marques et d'hôtels (likes, commentaires, vues, reels vidéo)
- **Rôles** : cartes de films (Les Femmes du Pavillon J, Nomades)
- **Showreel** : lecteur vidéo avec image de prévisualisation
- **Galerie** éditoriale avec chargement différé (lazy loading)
- **Behind the Scenes** : vidéos plus personnelles
- **Compétences** révélées au scroll, **Contact** (email, Instagram, téléphone, localisation)
- **Animations de révélation** réutilisables (`Reveal`) et compteurs animés
- **SEO de base** : balises meta, Open Graph, Twitter Card, préchargement de l'image du hero
- **Pages d'erreur** : 404 et page d'erreur SSR personnalisée

---

## 🧱 Stack technique

| Domaine            | Outils                                                        |
| ------------------ | ------------------------------------------------------------- |
| Framework          | [TanStack Start](https://tanstack.com/start) (React 19, SSR)  |
| Routage            | TanStack Router (routage par fichiers)                        |
| Style              | Tailwind CSS v4, `tw-animate-css`                             |
| Animations         | [Motion](https://motion.dev) (ex-Framer Motion)               |
| Composants UI      | shadcn/ui (Radix UI), `lucide-react`                          |
| Données / état     | TanStack Query                                                |
| Build / serveur    | Vite 8, Nitro (cible Cloudflare par défaut)                   |
| Qualité            | TypeScript, ESLint, Prettier                                  |

---

## 📁 Structure du projet

```
lumina-portfolio/
├── public/                  # favicon, image Open Graph, robots.txt
├── src/
│   ├── assets/              # photos et vidéos (portraits, reels, showreel, insights)
│   ├── components/
│   │   ├── site/            # sections du portfolio (Hero, About, Roles, Gallery…)
│   │   └── ui/              # composants shadcn/ui
│   ├── data/
│   │   └── portfolio.ts     # ⭐ tout le contenu éditable du site
│   ├── hooks/               # hooks React (use-mobile)
│   ├── lib/
│   │   ├── i18n.tsx         # traductions FR/EN + contexte de langue
│   │   ├── error-capture.ts # capture des erreurs SSR
│   │   ├── error-page.ts    # rendu de la page d'erreur
│   │   └── utils.ts
│   ├── routes/
│   │   ├── __root.tsx       # layout racine, meta globales, 404
│   │   └── index.tsx        # page d'accueil (assemble toutes les sections)
│   ├── router.tsx
│   ├── server.ts            # entrée serveur (wrapper d'erreurs SSR)
│   ├── start.ts
│   └── styles.css           # styles globaux et thème
├── vite.config.ts
└── package.json
```

### Sections de la page d'accueil

Dans l'ordre d'affichage (`src/routes/index.tsx`) :

`LoadingScreen` → `SiteNav` → `Hero` → `About` → `InstagramAnalytics` → `Collaborations`
→ `Roles` → `Showreel` → `Gallery` → `BehindTheScenes` → `Skills` → `Contact` → footer

---

## 🚀 Démarrage

Prérequis : **Node.js 20+** et npm (ou [Bun](https://bun.sh), un `bun.lock` est fourni).

```bash
git clone https://github.com/YassirEdk/lumina-portfolio.git
cd lumina-portfolio
npm install
npm run dev
```

Le site est alors disponible sur l'URL affichée par Vite (par défaut `http://localhost:5173`).

### Scripts disponibles

| Commande            | Description                                   |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Serveur de développement                      |
| `npm run build`     | Build de production                           |
| `npm run build:dev` | Build en mode développement                   |
| `npm run preview`   | Prévisualisation du build                     |
| `npm run lint`      | Analyse ESLint                                |
| `npm run format`    | Formatage Prettier                            |

---

## ✏️ Modifier le contenu

Tout le contenu se trouve dans **`src/data/portfolio.ts`** — aucune modification des composants n'est nécessaire :

| Export          | Contenu                                                              |
| --------------- | -------------------------------------------------------------------- |
| `actress`       | nom, âge, localisation, bio, langues, spécialités, stats, contact    |
| `collaborations`| marques / hôtels : image, vidéo, lien Instagram, likes, vues…        |
| `roles`         | films : personnage, production, année, type, description, image      |
| `showreel`      | vidéo, image de preview, durée, titre, crédit                        |
| `gallery`       | photos de la galerie et leurs textes alternatifs                     |
| `musicTouch`    | vidéos de la section « Behind the Scenes »                           |

Les textes traduits utilisent le type `Loc` :

```ts
{ fr: "Hôtellerie", en: "Hospitality" }
```

Les libellés de l'interface (navigation, titres de sections, boutons…) sont dans le dictionnaire de **`src/lib/i18n.tsx`**.

Astuce : pour désactiver temporairement le lien d'une collaboration sans le supprimer, ajoutez `linkDisabled: true`.

### Ajouter une image ou une vidéo

1. Déposez le fichier dans `src/assets/`
2. Importez-le en haut de `src/data/portfolio.ts` :
   ```ts
   import nouvellePhoto from "@/assets/nouvelle-photo.jpg";
   ```
3. Utilisez la variable dans la donnée concernée.

---

## 🌍 Déploiement

Le build utilise Nitro, configuré par `@lovable.dev/vite-tanstack-config` avec **Cloudflare** comme cible par défaut.
Le plus simple est de publier depuis l'éditeur Lovable ; sinon, lancez `npm run build` et déployez la sortie générée.

> ⚠️ Ne pas ajouter manuellement les plugins Vite déjà inclus par `@lovable.dev/vite-tanstack-config`
> (TanStack Start, React, Tailwind, alias `@`…) : voir les commentaires de `vite.config.ts`.

---

## 💜 Lovable

Ce projet est synchronisé avec [Lovable](https://lovable.dev/projects/23b963a9-e716-458c-b068-68f62ad12554) :
chaque commit poussé sur `main` revient dans l'éditeur. Évitez de réécrire l'historique déjà publié
(force push, rebase, amend…) pour ne pas perdre l'historique côté Lovable.

---

## 👤 Crédits

- Contenu, photos et vidéos : **Rim Fethi** — tous droits réservés
- Développement : [**&lt;EDDAKHOUCHE /&gt;**](https://eddakhouche-prtfl.vercel.app/)
