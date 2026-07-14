import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-grain-800 dark:text-grain-100">
          Trouvez les aides adaptées à votre entreprise
        </h1>
        <p className="max-w-2xl text-grain-600 dark:text-grain-300">
          Grain vous aide à identifier les subventions et dispositifs auxquels
          vous êtes éligible, puis à trouver les prestataires pour vous
          accompagner.
        </p>
      </section>

      <section className="grid gap-6 sm:grid-cols-2">
        <Link
          href="/simulateur"
          className="rounded-xl border border-grain-200 p-6 transition hover:border-grain-400 hover:shadow-sm dark:border-grain-800"
        >
          <h2 className="text-xl font-semibold text-grain-700 dark:text-grain-200">
            Simuler mes aides →
          </h2>
          <p className="mt-2 text-sm text-grain-500 dark:text-grain-400">
            Renseignez votre profil et découvrez les aides correspondantes.
          </p>
        </Link>
        <Link
          href="/prestataires"
          className="rounded-xl border border-grain-200 p-6 transition hover:border-grain-400 hover:shadow-sm dark:border-grain-800"
        >
          <h2 className="text-xl font-semibold text-grain-700 dark:text-grain-200">
            Parcourir les prestataires →
          </h2>
          <p className="mt-2 text-sm text-grain-500 dark:text-grain-400">
            Des experts vérifiés pour monter vos dossiers d&apos;aides.
          </p>
        </Link>
      </section>
    </div>
  );
}
