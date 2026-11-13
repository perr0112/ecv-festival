# App Festival

Application web de festival (programmation, intervenants, programme personnel, profil) construite avec **Vue 3**, **TypeScript**, **Vite**, **Pinia** et **Supabase** (authentification + base de données).

## Prérequis

- [Node.js](https://nodejs.org/) 20 ou plus récent
- npm
- Un projet [Supabase](https://supabase.com/) (URL + clé publishable)

## Variables d'environnement

Créer un fichier `.env.local` à la racine du projet:

```env
# URL du projet Supabase (Project Settings > API)
VITE_SUPABASE_URL=<URL_SUPABASE>

# Clé publique "publishable" (ou anon) du projet Supabase (Project Settings > API Keys)
VITE_SUPABASE_PUBLISHABLE_KEY=<votre-cle>
```

| Variable | Description |
| --- | --- |
| `VITE_SUPABASE_URL` | URL de l'API du projet Supabase |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Clé publique utilisée côté client (jamais la clé `service_role`) |

> Les variables doivent être préfixées par `VITE_` pour être exposées au front par Vite.

## Lancer le projet

```bash
npm install
```

```bash
npm run dev
```

L'application est alors disponible sur [http://localhost:5173](http://localhost:5173)

## Compte de test

| E-mail | Mot de passe |
| --- | --- |
| `craftedbyclement@gmail.com` | `test123` |

Il est aussi possible de créer un compte depuis la page `/login` (« Créer un compte »).

## Librairies principales

| Librairie | Rôle |
| --- | --- |
| [Pinia](https://pinia.vuejs.org/) | Stores globaux (pour utilisateur, favoris, festival, loader) |
| [Supabase JS](https://supabase.com/docs/reference/javascript) | Client Supabase : authentification et requêtes à la db |
| [vue-sonner](https://vue-sonner.vercel.app/) | Notifications toast (« Connexion réussie »…) |

## Arborescence

```
app-festival/
├── public/                 # Fichiers statiques (images, icônes)
├── src/
│   ├── main.ts             # Entrypoint
│   ├── App.vue             # Composant racine
│   ├── router.ts           # Déclaration des routes + middlewares
│   ├── views/              # Une page par dossier
│   │   └── ...             # Vue par dossier (fichiers .vue et .css)
│   ├── components/         # Composants réutilisables (Button, Input, Card, Filter, SidePanel…)
│   ├── composables/        # Logique partagée réutilisable (useAuth, side panel)
│   ├── stores/             # Stores Pinia (auth, favorites, festival, loader)
│   ├── utils/
│   │   ├── supabase.ts     # Client Supabase (lit les variables d'environnement)
│   │   ├── handlers/       # Accès aux données -> events, speakers, categories, user…
│   │   └── *.ts            # Helpers (dates, formatage, erreurs d'auth, router…)
│   ├── types/              # Types TypeScript (Event, Speaker, User…)
│   ├── data/               # Données JSON statiques
│   ├── styles/             # Reset, tokens (couleurs, espacements, rayons) et styles de base
└── .env.local              # Variables d'environnement (à créer, non versionné)
```

Chaque composant et chaque page vit dans son propre dossier avec son fichier `.css`, importé dans le bloc `<style>` du `.vue`.
