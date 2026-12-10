import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { LangProvider } from "@/components/LangProvider";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1A1D21",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://apexaquair.com"),
  title: "APEX AQUAIR — Précision climatique, en mer comme à terre.",
  description:
    "Installation, entretien, diagnostic et dépannage frigorifique et climatique pour yachts, navires, résidences et locaux professionnels. Var, Alpes-Maritimes, Bouches-du-Rhône.",
  alternates: { canonical: "/" },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "APEX AQUAIR",
    description: "Précision climatique, en mer comme à terre.",
    url: "https://apexaquair.com",
    siteName: "APEX AQUAIR",
    locale: "fr_FR",
    type: "website",
    images: ["/icon.png"],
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
