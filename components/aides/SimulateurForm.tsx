"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input, Select } from "@/components/shared/ui";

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

const STEPS = [
  { title: "Votre entreprise" },
  { title: "Votre activité" },
  { title: "Votre localisation" },
] as const;

export function SimulateurForm() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [effectif, setEffectif] = useState(10);
  const [revenu, setRevenu] = useState(500000);
  const [secteur, setSecteur] = useState<(typeof SECTEURS)[number]>("SERVICES");
  const [region, setRegion] = useState("");

  const isLastStep = step === STEPS.length - 1;

  // On non-final steps, advance instead of submitting (also handles Enter key).
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isLastStep) {
      setStep((s) => s + 1);
      return;
    }
    const params = new URLSearchParams({
      effectif: String(effectif),
      revenu: String(revenu),
      secteur,
    });
    if (region) params.set("region", region);
    router.push(`/resultats?${params.toString()}`);
  }

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <form onSubmit={handleSubmit} className="max-w-md">
      <div className="mb-8">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium text-grain-700 dark:text-grain-200">
            {STEPS[step].title}
          </span>
          <span className="text-grain-500 dark:text-grain-400">
            Étape {step + 1} sur {STEPS.length}
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-grain-100 dark:bg-grain-800">
          <div
            className="h-full rounded-full bg-grain-600 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="space-y-5">
        {step === 0 ? (
          <>
            <div>
              <label className="mb-1 block text-sm font-medium" htmlFor="effectif">
                Effectif (nombre de salariés)
              </label>
              <Input
                id="effectif"
                type="number"
                min={0}
                value={effectif}
                onChange={(e) => setEffectif(Number(e.target.value))}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium" htmlFor="revenu">
                Chiffre d&apos;affaires annuel (€)
              </label>
              <Input
                id="revenu"
                type="number"
                min={0}
                step={1000}
                value={revenu}
                onChange={(e) => setRevenu(Number(e.target.value))}
              />
            </div>
          </>
        ) : null}

        {step === 1 ? (
          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="secteur">
              Secteur d&apos;activité
            </label>
            <Select
              id="secteur"
              value={secteur}
              onChange={(e) =>
                setSecteur(e.target.value as (typeof SECTEURS)[number])
              }
            >
              {SECTEURS.map((s) => (
                <option key={s} value={s}>
                  {s.charAt(0) + s.slice(1).toLowerCase()}
                </option>
              ))}
            </Select>
          </div>
        ) : null}

        {step === 2 ? (
          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="region">
              Région (code ISO, ex. FR-IDF)
            </label>
            <Input
              id="region"
              type="text"
              value={region}
              placeholder="Optionnel"
              onChange={(e) => setRegion(e.target.value.toUpperCase())}
            />
          </div>
        ) : null}
      </div>

      <div className="mt-8 flex items-center justify-between">
        {step > 0 ? (
          <Button
            type="button"
            variant="secondary"
            onClick={() => setStep((s) => s - 1)}
          >
            ← Précédent
          </Button>
        ) : (
          <span />
        )}
        <Button type="submit">
          {isLastStep ? "Voir mes aides" : "Suivant →"}
        </Button>
      </div>
    </form>
  );
}

export default SimulateurForm;
