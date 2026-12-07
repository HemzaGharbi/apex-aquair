import { LegalPageLayout } from "@/components/LegalPageLayout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales — APEX AQUAIR",
  description:
    "Mentions légales de l'entreprise Tebaibia (Apea aquAir / APEX AQUAIR) à Fréjus.",
  alternates: { canonical: "/mentions-legales" },
};

export default function MentionsLegalesPage() {
  return (
    <LegalPageLayout
      title="Mentions légales"
      subtitle="Informations légales relatives à l'éditeur et à l'hébergement du site"
    >
      <section className="space-y-2">
        <h2 className="text-xl font-medium">Éditeur du site</h2>
        <p>
          Le présent site est édité par <strong>Tebaibia</strong>, exerçant sous
          le nom commercial <strong>Apea aquAir</strong> (
          <strong>APEX AQUAIR</strong>).
        </p>
        <ul className="list-disc space-y-1 pl-5 opacity-90">
          <li>
            <strong>Adresse :</strong> 340 Route Départementale 7, 83370 Fréjus,
            France
          </li>
          <li>
            <strong>Numéro SIRET :</strong> 13308436800017
          </li>
          <li>
            <strong>E-mail :</strong> apexaquair@gmail.com
          </li>
          <li>
            <strong>Téléphone :</strong> +33 7 80 16 52 46
          </li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-medium">Hébergement</h2>
        <p>
          Le site est hébergé par <strong>Vercel Inc.</strong>, fournisseur
          d&apos;infrastructure cloud et d&apos;hébergement web.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-medium">Propriété intellectuelle</h2>
        <p>
          L&apos;ensemble des contenus présents sur ce site (textes, images,
          graphismes, logos, icônes, mise en page) est protégé par le droit de
          la propriété intellectuelle. Toute reproduction, représentation ou
          diffusion, totale ou partielle, sans autorisation préalable est
          interdite.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-medium">Responsabilité</h2>
        <p>
          Les informations diffusées sur ce site sont fournies à titre indicatif
          et peuvent évoluer. <strong>Apea aquAir</strong> veille à
          l&apos;exactitude des informations publiées mais ne saurait être tenue
          responsable d&apos;omissions, d&apos;inexactitudes ou d&apos;une
          indisponibilité temporaire du service.
        </p>
      </section>
    </LegalPageLayout>
  );
}
