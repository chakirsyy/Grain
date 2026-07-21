import Link from "next/link";
import { buttonClasses } from "@/components/shared/ui";

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero principal : marketplace de prestataires */}
      <section className="space-y-6 py-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-grain-800 dark:text-grain-100 sm:text-5xl">
          Les meilleurs prestataires pour votre commerce
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-grain-600 dark:text-grain-300">
          Développeurs, graphistes, façadiers, artisans… Trouvez le bon
          professionnel, comparez et contactez-le directement. Simple et sans
          intermédiaire.
        </p>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/prestataires"
            className={buttonClasses({ size: "lg" })}
          >
            Trouver un prestataire →
          </Link>
          <span className="text-sm text-grain-500 dark:text-grain-400">
            Des professionnels vérifiés, près de chez vous
          </span>
        </div>
      </section>

      {/* Section secondaire, plus discrète : simulateur d'aides */}
      <section className="rounded-xl border border-grain-200 bg-grain-50 p-6 dark:border-grain-800 dark:bg-grain-800/40">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-grain-800 dark:text-grain-100">
              Vérifiez les aides auxquelles vous êtes éligibles
            </h2>
            <p className="mt-1 text-sm text-grain-600 dark:text-grain-300">
              Un projet en tête ? Découvrez en quelques minutes les aides et
              subventions qui peuvent le financer.
            </p>
          </div>
          <Link
            href="/simulateur"
            className={buttonClasses({
              variant: "secondary",
              size: "md",
              className: "shrink-0",
            })}
          >
            Simuler mes aides →
          </Link>
        </div>
      </section>
    </div>
  );
}
