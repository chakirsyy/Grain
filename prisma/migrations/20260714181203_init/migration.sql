-- CreateEnum
CREATE TYPE "Categorie" AS ENUM ('RENOVATION', 'EMBAUCHE', 'INNOVATION', 'TRANSITION_ECOLOGIQUE', 'FORMATION', 'EXPORT', 'TRESORERIE');

-- CreateEnum
CREATE TYPE "Secteur" AS ENUM ('AGRICULTURE', 'INDUSTRIE', 'BATIMENT', 'COMMERCE', 'SERVICES', 'TECH', 'SANTE', 'TOURISME');

-- CreateTable
CREATE TABLE "Aide" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "organisme" TEXT NOT NULL,
    "categorie" "Categorie" NOT NULL,
    "montantMin" INTEGER NOT NULL DEFAULT 0,
    "montantMax" INTEGER NOT NULL DEFAULT 0,
    "minEffectif" INTEGER,
    "maxEffectif" INTEGER,
    "minRevenu" INTEGER,
    "maxRevenu" INTEGER,
    "secteurs" "Secteur"[],
    "regions" TEXT[],
    "actif" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Aide_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Prestataire" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "siteWeb" TEXT,
    "email" TEXT,
    "ville" TEXT,
    "region" TEXT,
    "secteurs" "Secteur"[],
    "categories" "Categorie"[],
    "note" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "verifie" BOOLEAN NOT NULL DEFAULT false,
    "actif" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Prestataire_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Simulation" (
    "id" TEXT NOT NULL,
    "effectif" INTEGER NOT NULL,
    "revenu" INTEGER NOT NULL,
    "secteur" "Secteur" NOT NULL,
    "region" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Simulation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SimulationAide" (
    "id" TEXT NOT NULL,
    "simulationId" TEXT NOT NULL,
    "aideId" TEXT NOT NULL,
    "score" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "SimulationAide_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Aide_slug_key" ON "Aide"("slug");

-- CreateIndex
CREATE INDEX "Aide_categorie_idx" ON "Aide"("categorie");

-- CreateIndex
CREATE UNIQUE INDEX "Prestataire_slug_key" ON "Prestataire"("slug");

-- CreateIndex
CREATE INDEX "Prestataire_region_idx" ON "Prestataire"("region");

-- CreateIndex
CREATE UNIQUE INDEX "SimulationAide_simulationId_aideId_key" ON "SimulationAide"("simulationId", "aideId");

-- AddForeignKey
ALTER TABLE "SimulationAide" ADD CONSTRAINT "SimulationAide_simulationId_fkey" FOREIGN KEY ("simulationId") REFERENCES "Simulation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SimulationAide" ADD CONSTRAINT "SimulationAide_aideId_fkey" FOREIGN KEY ("aideId") REFERENCES "Aide"("id") ON DELETE CASCADE ON UPDATE CASCADE;
