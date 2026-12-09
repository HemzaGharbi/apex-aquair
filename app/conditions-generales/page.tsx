import { LegalPageLayout } from "@/components/LegalPageLayout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conditions générales — APEX AQUAIR",
  description:
    "Conditions générales d'utilisation et de prestation de services d'installation, entretien, diagnostic et dépannage.",
  alternates: { canonical: "/conditions-generales" },
};

export default function ConditionsGeneralesPage() {
  return (
    <LegalPageLayout
      title="Conditions générales"
      subtitle="Modalités d'utilisation du site et de réalisation des prestations"
    >
      <section className="space-y-2">
        <h2 className="text-xl font-medium">Objet</h2>
        <p>
          Les présentes conditions régissent l&apos;utilisation du site{" "}
          <strong>ApexaquAir.com</strong> (<strong>APEX AQUAIR</strong>) ainsi que
          les modalités générales de prise de contact et de prestation des
          services d&apos;installation, d&apos;entretien, de diagnostic et de
          dépannage frigorifique et climatique, en milieu maritime comme
          terrestre.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-medium">
          Contact et détermination du tarif
        </h2>
        <p>
          Les demandes s&apos;effectuent par e-mail (
          <strong>apexaquair@gmail.com</strong>) ou par téléphone /{" "}
          <strong>WhatsApp</strong> (<strong>+33 7 80 16 52 46</strong>). Le
          prix d&apos;une intervention ou d&apos;une installation est déterminé
          après échange et <strong>visite ou diagnostic préalable</strong>,
          selon la nature des travaux et les contraintes d&apos;accès.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-medium">Déroulement des interventions</h2>
        <p>
          Les interventions maritimes et terrestres sont planifiées selon les
          disponibilités, les conditions météorologiques ou d&apos;accès au
          navire, au logement ou au local professionnel, et la nature de la
          demande (entretien programmé, diagnostic ou dépannage).
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-medium">Facturation</h2>
        <p>
          Les prestations font l&apos;objet d&apos;une facturation établie par{" "}
          <strong>Tebaibia</strong> (<strong>Apex aquAir</strong>) selon les
          conditions convenues lors de la commande ou de l&apos;intervention.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-medium">Droit applicable et litiges</h2>
        <p>
          Les présentes conditions sont soumises au{" "}
          <strong>droit français</strong>. En cas de litige et à défaut de
          résolution amiable, compétence expresse est attribuée aux{" "}
          <strong>tribunaux français</strong> compétents.
        </p>
      </section>
    </LegalPageLayout>
  );
}
