import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { LangProvider } from "@/components/LangProvider";
import "./globals.css";

const SITE_URL = "https://www.apexaquair.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1A1D21",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "APEX AQUAIR — Précision climatique, en mer comme à terre.",
  description:
    "Installation, entretien, diagnostic et dépannage frigorifique et climatique pour yachts, navires, résidences et locaux professionnels. Var, Alpes-Maritimes, Bouches-du-Rhône.",
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/icon.png", sizes: "48x48" },
      { url: "/favicon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "APEX AQUAIR",
    description: "Précision climatique, en mer comme à terre.",
    url: SITE_URL,
    siteName: "APEX AQUAIR",
    locale: "fr_FR",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" dir="ltr">
      <body className="bg-main font-sans leading-[1.55] text-silver antialiased">
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
