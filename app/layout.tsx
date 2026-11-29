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
  title:
    "APEX AQUAIR — PRÉCISION CLIMATIQUE EN MER COMME À TERRE MAÎTRISE THERMIQUE & GÉNIE CLIMATIQUE -CVC.",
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
