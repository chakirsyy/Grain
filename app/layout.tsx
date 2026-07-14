import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grain",
  description: "Simulateur d'aides et marketplace de prestataires.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="min-h-screen antialiased">
        <header className="border-b border-grain-100/60 dark:border-grain-800">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <Link href="/" className="text-lg font-semibold text-grain-700 dark:text-grain-200">
              🌾 Grain
            </Link>
            <div className="flex gap-6 text-sm">
              <Link href="/simulateur" className="hover:text-grain-600">
                Simulateur
              </Link>
              <Link href="/prestataires" className="hover:text-grain-600">
                Prestataires
              </Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
      </body>
    </html>
  );
}
