import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-grain-100/60 dark:border-grain-800">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-grain-500 dark:text-grain-400 sm:flex-row">
        <p>© {new Date().getFullYear()} Grain. Tous droits réservés.</p>
        <div className="flex gap-6">
          <Link href="/simulateur" className="hover:text-grain-600 dark:hover:text-grain-300">
            Simulateur d&apos;aides
          </Link>
          <Link href="/prestataires" className="hover:text-grain-600 dark:hover:text-grain-300">
            Prestataires
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
