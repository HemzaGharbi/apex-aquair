import { LegalPageLayout } from "@/components/LegalPageLayout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sécurité des données — APEX AQUAIR",
  description:
    "Mesures de sécurité appliquées aux échanges et informations professionnelles chez Apea aquAir.",
  alternates: { canonical: "/securite-des-donnees" },
};

export default function SecuriteDonneesPage() {
  return (
    <LegalPageLayout
      title="Sécurité des données"
      subtitle="Protection des échanges et accès restreint aux informations"
    >
      <section className="space-y-2">
        <h2 className="text-xl font-medium">
          Sécurisation de la diffusion et des échanges
        </h2>
        <p>
          Le site est hébergé sur <strong>Vercel Inc.</strong> avec chiffrement
          des communications (HTTPS/TLS). Les demandes envoyées par les
          utilisateurs arrivent directement via <strong>Gmail</strong> ou{" "}
          <strong>WhatsApp</strong>.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-medium">Accès limité et usage exclusif</h2>
        <p>
          Les informations reçues sont consultées uniquement par{" "}
          <strong>Tebaibia</strong> (<strong>Apea aquAir</strong>) pour traiter
          les demandes, organiser les interventions et assurer la facturation et
          la comptabilité. Aucune base de données publique ou externe n&apos;est
          utilisée pour stocker les messages clients, et les informations ne
          sont pas revendues à des tiers.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-medium">Contact sécurité</h2>
        <p>
          Pour toute question ou signalement relatif à la sécurité des
          informations, vous pouvez contacter{" "}
          <strong>apexaquair@gmail.com</strong> ou appeler le{" "}
          <strong>+33 7 80 16 52 46</strong>.
        </p>
      </section>
    </LegalPageLayout>
  );
}
