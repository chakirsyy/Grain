"use client";

import { useState } from "react";
import { Badge, Button, Card } from "@/components/shared/ui";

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
  const [open, setOpen] = useState(false);

  const montant =
    montantMin === montantMax
      ? formatEuro(montantMax)
      : `${formatEuro(montantMin)} – ${formatEuro(montantMax)}`;

  return (
    <Card className="flex flex-col p-5">
      <div className="mb-2 flex items-start justify-between gap-4">
        <h3 className="font-semibold text-grain-800 dark:text-grain-100">{nom}</h3>
        {score != null ? (
          <span className="shrink-0 text-sm font-medium text-grain-500">
            {Math.round(score * 100)}%
          </span>
        ) : null}
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        <Badge>{categorie}</Badge>
        <Badge>{organisme}</Badge>
      </div>

      <p className="text-sm text-grain-500 dark:text-grain-400">Montant estimé</p>
      <p className="text-lg font-semibold text-grain-700 dark:text-grain-200">
        {montant}
      </p>

      <div className="mt-4 flex-1">
        {open ? (
          <p className="text-sm text-grain-600 dark:text-grain-300">
            {description}
          </p>
        ) : null}
      </div>

      <div className="mt-4">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          {open ? "Masquer" : "En savoir plus"}
        </Button>
      </div>
    </Card>
  );
}

export default AideCard;
