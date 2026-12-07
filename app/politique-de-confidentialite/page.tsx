import { LegalPageLayout } from "@/components/LegalPageLayout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de confidentialité — APEX AQUAIR",
  description:
    "Politique de confidentialité et gestion des données de contact pour Apea aquAir / APEX AQUAIR.",
  alternates: { canonical: "/politique-de-confidentialite" },
};

export default function PolitiqueConfidentialitePage() {
  return (
    <LegalPageLayout
      title="Politique de confidentialité"
      subtitle="Collecte, utilisation et conservation des informations transmises"
    >
      <section className="space-y-2">
        <h2 className="text-xl font-medium">Responsable du traitement</h2>
        <p>
          Les échanges et informations sont traités par{" "}
          <strong>Tebaibia</strong> (<strong>Apea aquAir</strong>), joignable à{" "}
          <strong>apexaquair@gmail.com</strong> et au{" "}
          <strong>+33 7 80 16 52 46</strong>.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-medium">
          Absence de base de données et mode de réception
        </h2>
        <p>
          Le site ne dispose pas d&apos;une base de données en ligne dédiée au
          stockage des prospects ou comptes clients. Les demandes sont reçues
          directement par <strong>e-mail (Gmail)</strong> ou via{" "}
          <strong>WhatsApp</strong>, puis conservées uniquement par
          l&apos;exploitant pour la gestion des demandes, la facturation et le
          suivi comptable.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-medium">Données collectées</h2>
        <p>
          Lors d&apos;une prise de contact par e-mail ou WhatsApp, les éléments
          suivants peuvent être recueillis :
        </p>
        <ul className="list-disc space-y-1 pl-5 opacity-90">
          <li>Nom et prénom</li>
          <li>Numéro de téléphone</li>
          <li>Adresse e-mail</li>
          <li>
            Détails de la demande (installation, entretien, diagnostic,
            dépannage, intervention maritime ou terrestre)
          </li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-medium">
          Finalités et durée de conservation
        </h2>
        <p>
          Ces informations servent uniquement à répondre aux demandes, planifier
          les visites ou interventions et établir les devis, factures et
          documents comptables. Les échanges de suivi sont conservés le temps du
          traitement de la demande, tandis que les éléments liés à la
          facturation et à la comptabilité sont conservés selon les durées
          légales en vigueur en France.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-medium">
          Outils de mesure d&apos;audience et cookies
        </h2>
        <p>
          Le site peut utiliser <strong>Google Search Console</strong>,{" "}
          <strong>Google Analytics</strong> ainsi que des{" "}
          <strong>cookies</strong> techniques ou statistiques nécessaires au
          fonctionnement et à l&apos;analyse de la fréquentation. Vous pouvez
          configurer votre navigateur pour limiter ou refuser les cookies.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-medium">Vos droits</h2>
        <p>
          Conformément à la réglementation applicable (RGPD), vous pouvez
          demander l&apos;accès, la rectification ou l&apos;effacement de vos
          données (sous réserve des obligations légales de conservation
          comptable) en écrivant à <strong>apexaquair@gmail.com</strong>.
        </p>
      </section>
    </LegalPageLayout>
  );
}
