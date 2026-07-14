import { PrismaClient, Categorie, Secteur } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Reset (idempotent seed).
  await prisma.simulationAide.deleteMany();
  await prisma.simulation.deleteMany();
  await prisma.aide.deleteMany();
  await prisma.prestataire.deleteMany();

  const aides = [
    {
      slug: "renovation-energetique-pme",
      nom: "Rénovation énergétique des PME",
      description:
        "Financement des travaux d'isolation et de rénovation énergétique pour les petites et moyennes entreprises.",
      organisme: "ADEME",
      categorie: Categorie.RENOVATION,
      montantMin: 5000,
      montantMax: 50000,
      minEffectif: 1,
      maxEffectif: 250,
      secteurs: [Secteur.BATIMENT, Secteur.INDUSTRIE, Secteur.COMMERCE],
      regions: [],
    },
    {
      slug: "aide-embauche-jeune",
      nom: "Aide à l'embauche d'un jeune",
      description:
        "Prime pour l'embauche en CDI ou CDD de plus de 3 mois d'un salarié de moins de 26 ans.",
      organisme: "État",
      categorie: Categorie.EMBAUCHE,
      montantMin: 4000,
      montantMax: 4000,
      minEffectif: 1,
      maxEffectif: null,
      secteurs: [],
      regions: [],
    },
    {
      slug: "credit-impot-innovation",
      nom: "Crédit d'impôt innovation",
      description:
        "Soutien aux dépenses de conception de prototypes et d'installations pilotes de nouveaux produits.",
      organisme: "État",
      categorie: Categorie.INNOVATION,
      montantMin: 0,
      montantMax: 80000,
      minEffectif: null,
      maxEffectif: 250,
      secteurs: [Secteur.TECH, Secteur.INDUSTRIE, Secteur.SANTE],
      regions: [],
    },
    {
      slug: "transition-eco-idf",
      nom: "Transition écologique Île-de-France",
      description:
        "Subvention régionale pour les projets de décarbonation et d'économie circulaire.",
      organisme: "Région Île-de-France",
      categorie: Categorie.TRANSITION_ECOLOGIQUE,
      montantMin: 10000,
      montantMax: 100000,
      minEffectif: null,
      maxEffectif: null,
      secteurs: [],
      regions: ["FR-IDF"],
    },
    {
      slug: "aide-formation-competences",
      nom: "Plan de développement des compétences",
      description:
        "Prise en charge des coûts pédagogiques de formation des salariés.",
      organisme: "OPCO",
      categorie: Categorie.FORMATION,
      montantMin: 500,
      montantMax: 15000,
      minEffectif: 1,
      maxEffectif: 50,
      secteurs: [],
      regions: [],
    },
  ];

  for (const aide of aides) {
    await prisma.aide.create({ data: aide });
  }
  console.log(`✅ Created ${aides.length} aides`);

  const prestataires = [
    {
      slug: "eco-renov-solutions",
      nom: "Éco Rénov Solutions",
      description:
        "Bureau d'études spécialisé dans l'audit et la rénovation énergétique des bâtiments professionnels.",
      siteWeb: "https://example.com/eco-renov",
      email: "contact@eco-renov.example",
      ville: "Lyon",
      region: "FR-ARA",
      secteurs: [Secteur.BATIMENT, Secteur.INDUSTRIE],
      categories: [Categorie.RENOVATION, Categorie.TRANSITION_ECOLOGIQUE],
      note: 4.6,
      verifie: true,
    },
    {
      slug: "cabinet-innovation-plus",
      nom: "Cabinet Innovation Plus",
      description:
        "Accompagnement au montage de dossiers de crédit d'impôt innovation et recherche.",
      siteWeb: "https://example.com/innovation-plus",
      email: "hello@innovation-plus.example",
      ville: "Paris",
      region: "FR-IDF",
      secteurs: [Secteur.TECH, Secteur.SANTE],
      categories: [Categorie.INNOVATION],
      note: 4.9,
      verifie: true,
    },
    {
      slug: "rh-conseil-recrutement",
      nom: "RH Conseil & Recrutement",
      description:
        "Cabinet de conseil RH pour l'optimisation des aides à l'embauche et à la formation.",
      siteWeb: "https://example.com/rh-conseil",
      email: "contact@rh-conseil.example",
      ville: "Nantes",
      region: "FR-PDL",
      secteurs: [Secteur.SERVICES, Secteur.COMMERCE],
      categories: [Categorie.EMBAUCHE, Categorie.FORMATION],
      note: 4.2,
      verifie: false,
    },
  ];

  for (const p of prestataires) {
    await prisma.prestataire.create({ data: p });
  }
  console.log(`✅ Created ${prestataires.length} prestataires`);

  console.log("🌱 Seeding complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
