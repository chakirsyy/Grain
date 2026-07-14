import Link from "next/link";
import { Badge } from "@/components/shared/Badge";

export interface PrestataireCardProps {
  id: string;
  nom: string;
  description: string;
  ville?: string | null;
  region?: string | null;
  categories: string[];
  note: number;
  verifie: boolean;
}

export function PrestataireCard({
  id,
  nom,
  description,
  ville,
  categories,
  note,
  verifie,
}: PrestataireCardProps) {
  return (
    <Link
      href={`/prestataires/${id}`}
      className="block rounded-xl border border-grain-200 p-5 transition hover:border-grain-400 hover:shadow-sm dark:border-grain-800"
    >
      <div className="mb-2 flex items-center justify-between gap-3">
        <h3 className="font-semibold text-grain-800 dark:text-grain-100">
          {nom} {verifie ? <span title="Vérifié">✅</span> : null}
        </h3>
        <span className="shrink-0 text-sm text-grain-500">★ {note.toFixed(1)}</span>
      </div>
      {ville ? (
        <p className="mb-2 text-xs text-grain-500">{ville}</p>
      ) : null}
      <p className="mb-3 line-clamp-2 text-sm text-grain-600 dark:text-grain-300">
        {description}
      </p>
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <Badge key={c}>{c}</Badge>
        ))}
      </div>
    </Link>
  );
}

export default PrestataireCard;
