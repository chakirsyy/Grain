"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const SECTEURS = [
  "AGRICULTURE",
  "INDUSTRIE",
  "BATIMENT",
  "COMMERCE",
  "SERVICES",
  "TECH",
  "SANTE",
  "TOURISME",
] as const;

export function SimulateurForm() {
  const router = useRouter();
  const [effectif, setEffectif] = useState(10);
  const [revenu, setRevenu] = useState(500000);
  const [secteur, setSecteur] = useState<(typeof SECTEURS)[number]>("SERVICES");
  const [region, setRegion] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams({
      effectif: String(effectif),
      revenu: String(revenu),
      secteur,
    });
    if (region) params.set("region", region);
    router.push(`/resultats?${params.toString()}`);
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md space-y-5">
      <div>
        <label className="mb-1 block text-sm font-medium" htmlFor="effectif">
          Effectif (nombre de salariés)
        </label>
        <input
          id="effectif"
          type="number"
          min={0}
          value={effectif}
          onChange={(e) => setEffectif(Number(e.target.value))}
          className="w-full rounded-lg border border-grain-300 px-3 py-2 dark:border-grain-700 dark:bg-grain-900"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium" htmlFor="revenu">
          Chiffre d&apos;affaires annuel (€)
        </label>
        <input
          id="revenu"
          type="number"
          min={0}
          step={1000}
          value={revenu}
          onChange={(e) => setRevenu(Number(e.target.value))}
          className="w-full rounded-lg border border-grain-300 px-3 py-2 dark:border-grain-700 dark:bg-grain-900"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium" htmlFor="secteur">
          Secteur d&apos;activité
        </label>
        <select
          id="secteur"
          value={secteur}
          onChange={(e) => setSecteur(e.target.value as (typeof SECTEURS)[number])}
          className="w-full rounded-lg border border-grain-300 px-3 py-2 dark:border-grain-700 dark:bg-grain-900"
        >
          {SECTEURS.map((s) => (
            <option key={s} value={s}>
              {s.charAt(0) + s.slice(1).toLowerCase()}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium" htmlFor="region">
          Région (code ISO, ex. FR-IDF)
        </label>
        <input
          id="region"
          type="text"
          value={region}
          placeholder="Optionnel"
          onChange={(e) => setRegion(e.target.value.toUpperCase())}
          className="w-full rounded-lg border border-grain-300 px-3 py-2 dark:border-grain-700 dark:bg-grain-900"
        />
      </div>

      <button
        type="submit"
        className="rounded-lg bg-grain-600 px-4 py-2 font-medium text-white transition hover:bg-grain-700"
      >
        Voir mes aides
      </button>
    </form>
  );
}

export default SimulateurForm;
