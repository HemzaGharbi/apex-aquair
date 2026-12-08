import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { EMAIL, PHONE_DISPLAY, PHONE_WA } from "@/lib/equipment";

export const metadata: Metadata = {
  title: "FAQ — Questions fréquentes | APEX AQUAIR",
  description:
    "Réponses aux questions fréquentes sur l'installation, l'entretien, le diagnostic et le dépannage frigorifique et climatique en mer et à terre avec ApexAquAir.",
  alternates: { canonical: "/faq" },
};

const FAQ_ITEMS = [
  {
    q: "1. Quels sont vos domaines d’intervention en génie climatique et frigorifique ?",
    a: "ApexAquAir est spécialisé dans l'installation, la mise en service, la maintenance préventive, la recherche de fuites et le dépannage d'urgence de tous vos systèmes de climatisation, de réfrigération et de chauffage thermique. Nous intervenons prioritairement dans le domaine maritime ainsi que dans le secteur terrestre (particuliers et professionnels).",
  },
  {
    q: "2. Intervenez-vous aussi bien en mer (yachts et bateaux) que sur terre ?",
    a: "Oui, notre double expertise nous permet d'intervenir à quai et à bord sur des yachts et bateaux de plaisance (jusqu'à 60 mètres), ainsi que dans les villas, appartements, commerces, restaurants et locaux professionnels.",
  },
  {
    q: "3. Quels équipements marins entretenez-vous et dépannez-vous à bord ?",
    a: "En milieu marin, nous assurons l'installation, l'entretien et la réparation des systèmes de climatisation réversible marine (groupes d'eau glacée / chillers, ventilo-convecteurs / fan coils, systèmes autonomes à détente directe), ainsi que la réfrigération embarquée (réfrigérateurs et congélateurs marins, icemakers, caves à vin) et les dessalinisateurs (osmose inverse).",
  },
  {
    q: "4. Sur quels types d’équipements terrestres travaillez-vous ?",
    a: "Sur terre, nous prenons en charge l'ensemble des équipements CVC (Chauffage, Ventilation, Climatisation) et de froid commercial : climatisation et chauffage (systèmes air/air monosplit, multisplit, gainable, cassette, console et systèmes air/eau), énergies renouvelables et eau chaude (pompes à chaleur PAC et ballons thermodynamiques), ainsi que le froid commercial et industriel (chambres froides positives et négatives, vitrines réfrigérées, armoires frigorifiques, cellules de refroidissement et machines à glaçons).",
  },
  {
    q: "5. Proposez-vous un service de dépannage d’urgence et de recherche de fuites ?",
    a: "Oui, nous assurons un service de dépannage rapide en cas de panne critique, de manque de froid ou de dysfonctionnement de climatisation. Équipés d'appareils de détection de précision, nous réalisons la recherche de fuites de fluides frigorigènes, le tirage au vide, la réparation d'étanchéité et la recharge de gaz (R32, R410A, R407C, R134a, R452A, etc.) dans le strict respect des normes environnementales.",
  },
  {
    q: "6. Est-il possible de faire un pré-diagnostic par téléphone avant un déplacement ?",
    a: "Oui, nous proposons une prestation de diagnostic technique à distance par téléphone ou visioconférence. Cela permet d'identifier rapidement l'origine d'un code erreur ou d'une panne simple, d'évaluer l'urgence et de préparer les pièces nécessaires avant toute intervention sur place.",
  },
  {
    q: "7. Proposez-vous des contrats d’entretien et de maintenance annuels ?",
    a: "Oui, nous proposons des contrats de maintenance sur mesure pour les propriétaires ou équipages de yachts, les professionnels de la restauration/alimentation et les particuliers. Un entretien régulier (nettoyage des échangeurs, désinfection, contrôle des pressions et de l'étanchéité) prolonge la durée de vie de vos appareils, réduit votre consommation électrique et évite les pannes en pleine saison.",
  },
  {
    q: "8. Quelle est votre zone géographique d’intervention ?",
    a: "Basés à Fréjus (83), nous intervenons rapidement sur l'ensemble du Var et des Alpes-Maritimes, aussi bien à quai dans tous les ports de plaisance et marinas de la Côte d'Azur qu'à terre : Secteur Fréjus / Saint-Raphaël (Port-Fréjus, Port Santa Lucia, Vieux Port de Saint-Raphaël, Port de Boulouris, Port du Poussaï, Port d'Agay), Golfe de Saint-Tropez & Est Var (Port de Saint-Aygulf, Port Ferréol aux Issambres, Port de Sainte-Maxime, Port de Grimaud, Les Marines de Cogolin, Port de Saint-Tropez, Port de Cavalaire-sur-Mer), Secteur Ouest Var (Port du Lavandou, Port de Bormes-les-Mimosas / La Favière, Port d'Hyères / Port Saint-Pierre, Ports de Toulon, Port de La Seyne-sur-Mer, Port de Sanary-sur-Mer, Port de Bandol), et Alpes-Maritimes & Monaco (Port de Théoule-sur-Mer, Port de Mandelieu-La Napoule / Cannes Marina, Vieux Port de Cannes, Port Canto, Port de Golfe-Juan / Port Camille Rayon, Port de Juan-les-Pins / Gallice, Port Vauban à Antibes, Port de Marina Baie des Anges à Villeneuve-Loubet, Port de Saint-Laurent-du-Var, Port Lympia à Nice, Port de Villefranche-sur-Mer, Port de Beaulieu-sur-Mer, Port de Saint-Jean-Cap-Ferrat, Port de Cap-d'Ail, Port Hercule et Port de Fontvieille à Monaco, Port Garavan à Menton).",
  },
  {
    q: "9. Vos interventions sont-elles certifiées et garanties ?",
    a: "Oui, ApexAquAir dispose de l'attestation d'aptitude à la manipulation des fluides frigorigènes (Catégorie 1), des habilitations électriques requises, ainsi que d'une assurance responsabilité civile professionnelle (RC Pro) et d'une garantie décennale couvrant nos travaux maritimes et terrestres.",
  },
];

const SERVICES_SUMMARY = [
  {
    title: "Climatisation & Froid Marin (Yachts jusqu'à 60 m)",
    text: "Chillers (groupes d'eau glacée), fan coils, climatisations autonomes, frigos marins, icemakers et dessalinisateurs.",
  },
  {
    title: "Climatisation & Chauffage (Terre)",
    text: "Climatisation réversible (split, gainable), pompes à chaleur air/air et air/eau, ballons thermodynamiques.",
  },
  {
    title: "Froid Commercial",
    text: "Chambres froides positives et négatives, vitrines réfrigérées, meubles froids et machines à glaçons.",
  },
  {
    title: "Dépannage & Maintenance",
    text: "Recherche de fuites, manipulation des fluides frigorigènes, détartrage d'échangeurs eau de mer, contrats d'entretien annuels et dépannage d'urgence.",
  },
];

export default function FaqPage() {
  const telHref = `tel:${PHONE_WA.startsWith("+") ? PHONE_WA : `+${PHONE_WA}`}`;
  const waHref = `https://wa.me/${PHONE_WA}`;

  const q10AnswerText = `Pour obtenir un devis clair et détaillé ou planifier une intervention rapide, vous pouvez remplir directement notre formulaire en ligne sur le site, nous appeler au ${PHONE_DISPLAY}, nous contacter via le bouton Urgence WhatsApp ou nous envoyer un e-mail à ${EMAIL}.`;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      ...FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
      {
        "@type": "Question",
        name: "10. Comment obtenir un devis ou planifier une intervention ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: q10AnswerText,
        },
      },
    ],
  };

  return (
    <LegalPageLayout
      title="FAQ — Questions Fréquentes (ApexAquAir)"
      subtitle="Climatisation, réfrigération et génie climatique en mer comme à terre sur la Côte d'Azur"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="space-y-4">
        {FAQ_ITEMS.map((item) => (
          <details
            key={item.q}
            className="group rounded-xl border border-white/10 bg-white/[0.02] p-5"
          >
            <summary className="cursor-pointer list-none font-medium text-silver">
              {item.q}
            </summary>
            <p className="mt-3 text-sm leading-relaxed opacity-85">{item.a}</p>
          </details>
        ))}

        <details
          open
          className="group rounded-xl border border-white/10 bg-white/[0.02] p-5"
        >
          <summary className="cursor-pointer list-none font-medium text-silver">
            10. Comment obtenir un devis ou planifier une intervention ?
          </summary>
          <div className="mt-3 space-y-2 text-sm leading-relaxed opacity-85">
            <p>
              Pour obtenir un devis clair et détaillé ou planifier une
              intervention rapide, vous pouvez :
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                Remplir directement{" "}
                <Link href="/#formulaire" className="underline">
                  notre formulaire en ligne sur le site
                </Link>
                .
              </li>
              <li>
                Nous appeler au{" "}
                <a href={telHref} className="underline">
                  {PHONE_DISPLAY}
                </a>
                .
              </li>
              <li>
                Nous contacter via le bouton{" "}
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  Urgence WhatsApp
                </a>
                .
              </li>
              <li>
                Nous envoyer un e-mail à{" "}
                <a href={`mailto:${EMAIL}`} className="underline">
                  {EMAIL}
                </a>
                .
              </li>
            </ul>
          </div>
        </details>
      </div>

      <section className="space-y-4 rounded-xl border border-white/10 bg-white/[0.02] p-6">
        <h2 className="text-xl font-medium text-silver">
          Maîtrise thermique et génie climatique en mer comme à terre
        </h2>
        <p className="text-sm leading-relaxed opacity-85">
          ApexAquAir accompagne les plaisanciers, les professionnels et les
          particuliers sur toute la Côte d&apos;Azur pour l&apos;installation,
          l&apos;entretien et le dépannage de leurs équipements frigorifiques et
          climatiques :
        </p>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed opacity-85">
          {SERVICES_SUMMARY.map((service) => (
            <li key={service.title}>
              <strong>{service.title} :</strong> {service.text}
            </li>
          ))}
        </ul>
      </section>
    </LegalPageLayout>
  );
}
