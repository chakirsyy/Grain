import { Badge } from "@/components/shared/Badge";

export interface AideCardProps {
  nom: string;
  organisme: string;
  description: string;
  categorie: string;
  montantMin: number;
  montantMax: number;
  score?: number;
}

function formatEuro(n: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(n);
}

export function AideCard({
  nom,
  organisme,
  description,
  categorie,
  montantMin,
  montantMax,
  score,
}: AideCardProps) {
  return (
    <article className="rounded-xl border border-grain-200 p-5 dark:border-grain-800">
      <div className="mb-2 flex items-start justify-between gap-4">
        <h3 className="font-semibold text-grain-800 dark:text-grain-100">{nom}</h3>
        {score != null ? (
          <span className="shrink-0 text-sm font-medium text-grain-500">
            {Math.round(score * 100)}%
          </span>
        ) : null}
      </div>
      <div className="mb-3 flex flex-wrap gap-2">
        <Badge>{categorie}</Badge>
        <Badge>{organisme}</Badge>
      </div>
      <p className="mb-3 text-sm text-grain-600 dark:text-grain-300">{description}</p>
      <p className="text-sm font-medium text-grain-700 dark:text-grain-200">
        {montantMin === montantMax
          ? formatEuro(montantMax)
          : `${formatEuro(montantMin)} – ${formatEuro(montantMax)}`}
      </p>
    </article>
  );
}

export default AideCard;
