# 🌾 Grain

Simulateur d'aides pour les entreprises et marketplace de prestataires.

Stack : **Next.js 14** (App Router) · **TypeScript** · **Tailwind CSS** · **Prisma** · **PostgreSQL**.

## Prérequis

- [Node.js](https://nodejs.org/) 18.18+ (testé sur Node 24)
- [Docker](https://www.docker.com/) & Docker Compose (pour la base PostgreSQL locale)

## Installation

```bash
# 1. Installer les dépendances
npm install

# 2. Configurer les variables d'environnement
cp .env.example .env

# 3. Démarrer PostgreSQL (Docker)
npm run db:up

# 4. Générer le client Prisma et appliquer le schéma à la base
npm run prisma:generate
npm run prisma:migrate      # crée la première migration (ou : npm run prisma:push)

# 5. Peupler la base avec des données de démonstration
npm run db:seed

# 6. Lancer le serveur de développement
npm run dev
```

L'application est disponible sur [http://localhost:3000](http://localhost:3000).

## Structure du projet

```
app/
  (aides)/
    simulateur/          Formulaire de simulation d'aides
    resultats/           Aides correspondant au profil saisi
  (marketplace)/
    prestataires/        Liste des prestataires
    prestataires/[id]/   Fiche détaillée d'un prestataire
  api/
    aides/               GET liste · POST scoring d'aides
    health/              Health check (app + base)
lib/
  db.ts                  Instance singleton de PrismaClient
  matching.ts            Logique de scoring aides ↔ profil ↔ prestataires
components/
  aides/                 Composants du parcours "aides"
  marketplace/           Composants de la marketplace
  shared/                Composants transverses (PageHeader, Badge)
prisma/
  schema.prisma          Modèle de données
  seed.ts                Jeu de données de démonstration
docker-compose.yml       PostgreSQL local
```

> Les dossiers `(aides)` et `(marketplace)` sont des *route groups* : ils
> organisent le code sans apparaître dans l'URL. `/simulateur`, `/resultats` et
> `/prestataires` sont donc accessibles à la racine.

## Scripts npm

| Script | Description |
| --- | --- |
| `npm run dev` | Serveur de développement Next.js |
| `npm run build` | Build de production |
| `npm run start` | Démarre le build de production |
| `npm run lint` | Lint ESLint |
| `npm run db:up` / `db:down` | Démarre / arrête PostgreSQL (Docker) |
| `npm run prisma:generate` | Génère le client Prisma |
| `npm run prisma:migrate` | Crée et applique une migration |
| `npm run prisma:push` | Pousse le schéma sans migration |
| `npm run prisma:studio` | Ouvre Prisma Studio |
| `npm run db:seed` | Peuple la base de données |

## Base de données

Les identifiants PostgreSQL par défaut (voir `docker-compose.yml` et
`.env.example`) :

```
user:     grain
password: grain
database: grain
DATABASE_URL="postgresql://grain:grain@localhost:5433/grain?schema=public"
```
