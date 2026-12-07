import type { ReactNode } from "react";
import Link from "next/link";

interface LegalPageLayoutProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function LegalPageLayout({
  title,
  subtitle,
  children,
}: LegalPageLayoutProps) {
  return (
    <main className="min-h-screen bg-main text-silver">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <div className="mb-8">
          <Link
            href="/"
            className="text-sm opacity-75 transition hover:opacity-100"
          >
            ← Retour à l&apos;accueil
          </Link>
        </div>

        <header className="mb-10 border-b border-white/10 pb-6">
          <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
          {subtitle && <p className="mt-2 text-sm opacity-75">{subtitle}</p>}
        </header>

        <article className="space-y-8 text-[15px] leading-relaxed">
          {children}
        </article>
      </div>
    </main>
  );
}
