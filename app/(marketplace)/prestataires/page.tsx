import { db } from "@/lib/db";
import { PageHeader } from "@/components/shared/PageHeader";
import { PrestataireCard } from "@/components/marketplace/PrestataireCard";

export const metadata = {
  title: "Prestataires · Grain",
};

export const dynamic = "force-dynamic";

export default async function PrestatairesPage() {
  const prestataires = await db.prestataire.findMany({
    where: { actif: true },
    orderBy: [{ verifie: "desc" }, { note: "desc" }],
  });

  return (
    <div>
      <PageHeader
        title="Prestataires"
        subtitle="Des experts pour vous accompagner dans le montage de vos dossiers d'aides."
      />

      {prestataires.length === 0 ? (
        <p className="text-grain-600">
          Aucun prestataire pour le moment. Lancez <code>npm run db:seed</code>.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {prestataires.map((p) => (
            <PrestataireCard
              key={p.id}
              id={p.id}
              nom={p.nom}
              description={p.description}
              ville={p.ville}
              region={p.region}
              categories={p.categories}
              note={p.note}
              verifie={p.verifie}
            />
          ))}
        </div>
      )}
    </div>
  );
}
