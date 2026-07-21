"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { buttonClasses } from "@/components/shared/ui";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b border-grain-100/60 dark:border-grain-800">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-lg font-semibold text-grain-700 dark:text-grain-200"
        >
          🌾 Grain
        </Link>
        <div className="flex items-center gap-3 text-sm sm:gap-5">
          {/* Action principale : la marketplace */}
          <Link
            href="/prestataires"
            className={buttonClasses({ size: "sm" })}
          >
            Trouver un prestataire
          </Link>
          {/* Fonctionnalité complémentaire : lien discret */}
          <Link
            href="/simulateur"
            className={cn(
              "transition hover:text-grain-600 dark:hover:text-grain-300",
              isActive(pathname, "/simulateur")
                ? "font-medium text-grain-700 dark:text-grain-200"
                : "text-grain-500 dark:text-grain-400",
            )}
          >
            Simulateur d&apos;aides
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Header;
