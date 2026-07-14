import Link from "next/link";
import { db } from "@/lib/db";
import { matchAides, type Profil } from "@/lib/matching";
import { PageHeader } from "@/components/shared/PageHeader";
import { AideCard } from "@/components/aides/AideCard";
import type { Secteur } from "@prisma/client";

export const metadata = {
  title: "Résultats · Grain",
};

// Results depend on live data and query params, so render dynamically.
export const dynamic = "force-dynamic";

export default async function ResultatsPage({
  searchParams,
}: {
  searchParams: { effectif?: string; revenu?: string; secteur?: string; region?: string };
}) {
  const profil: Profil = {
    effectif: Number(searchParams.effectif ?? 0),
    revenu: Number(searchParams.revenu ?? 0),
    secteur: (searchParams.secteur ?? "SERVICES") as Secteur,
    region: searchParams.region || null,
  };

  const aides = await db.aide.findMany({ where: { actif: true } });
  const matches = matchAides(aides, profil);

  return (
    <div>
      <PageHeader
        title="Vos aides"
        subtitle={`${matches.length} aide(s) correspondent à votre profil.`}
      />

      {matches.length === 0 ? (
        <p className="text-grain-600">
          Aucune aide trouvée.{" "}
          <Link href="/simulateur" className="underline">
            Modifier ma recherche
          </Link>
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {matches.map(({ aide, score }) => (
            <AideCard
              key={aide.id}
              nom={aide.nom}
              organisme={aide.organisme}
              description={aide.description}
              categorie={aide.categorie}
              montantMin={aide.montantMin}
              montantMax={aide.montantMax}
              score={score}
            />
          ))}
        </div>
      )}

      <p className="mt-8">
        <Link href="/simulateur" className="text-sm text-grain-600 underline">
          ← Refaire une simulation
        </Link>
      </p>
    </div>
  );
}
