import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { Badge, PageHeader, buttonClasses } from "@/components/shared/ui";
import { ContactForm } from "@/components/marketplace/ContactForm";

export const dynamic = "force-dynamic";

export default async function PrestataireDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const prestataire = await db.prestataire.findUnique({
    where: { id: params.id },
  });

  if (!prestataire) {
    notFound();
  }

  return (
    <div>
      <p className="mb-4">
        <Link href="/prestataires" className="text-sm text-grain-600 underline">
          ← Tous les prestataires
        </Link>
      </p>

      <PageHeader
        title={`${prestataire.nom}${prestataire.verifie ? " ✅" : ""}`}
        subtitle={
          [prestataire.ville, prestataire.region].filter(Boolean).join(" · ") ||
          undefined
        }
      />

      <div className="mb-6 flex flex-wrap gap-2">
        <Badge>★ {prestataire.note.toFixed(1)}</Badge>
        {prestataire.categories.map((c) => (
          <Badge key={c}>{c}</Badge>
        ))}
      </div>

      <p className="mb-6 max-w-2xl text-grain-700 dark:text-grain-200">
        {prestataire.description}
      </p>

      <dl className="space-y-2 text-sm">
        {prestataire.email ? (
          <div className="flex gap-2">
            <dt className="font-medium text-grain-500">Email</dt>
            <dd>
              <a className="underline" href={`mailto:${prestataire.email}`}>
                {prestataire.email}
              </a>
            </dd>
          </div>
        ) : null}
        {prestataire.siteWeb ? (
          <div className="flex gap-2">
            <dt className="font-medium text-grain-500">Site web</dt>
            <dd>
              <a
                className="underline"
                href={prestataire.siteWeb}
                target="_blank"
                rel="noreferrer"
              >
                {prestataire.siteWeb}
              </a>
            </dd>
          </div>
        ) : null}
        <div className="flex gap-2">
          <dt className="font-medium text-grain-500">Secteurs</dt>
          <dd>{prestataire.secteurs.join(", ") || "—"}</dd>
        </div>
      </dl>

      <div className="mt-8 rounded-xl border border-grain-200 bg-grain-50 p-6 dark:border-grain-800 dark:bg-grain-800/40">
        <p className="text-grain-700 dark:text-grain-200">
          Pas encore sûr des aides disponibles pour votre projet ?
        </p>
        <Link href="/simulateur" className={buttonClasses({ className: "mt-3" })}>
          Vérifie tes aides pour ce projet →
        </Link>
      </div>

      <div className="mt-10 max-w-xl">
        <ContactForm
          prestataireId={prestataire.id}
          prestataireNom={prestataire.nom}
        />
      </div>
    </div>
  );
}
