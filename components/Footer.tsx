"use client";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa6";
import { useLang } from "./LangProvider";
import { footerText } from "@/lib/footerText";
import { EMAIL, PHONE_DISPLAY, PHONE_WA } from "@/lib/equipment";

// les liens nbadlouham apres
const SOCIALS = [
  { name: "Instagram", href: "https://instagram.com/", Icon: FaInstagram },
  { name: "Facebook", href: "https://facebook.com/", Icon: FaFacebookF },
  { name: "TikTok", href: "https://tiktok.com/", Icon: FaTiktok },
  { name: "LinkedIn", href: "https://linkedin.com/", Icon: FaLinkedinIn },
  { name: "WhatsApp", href: `https://wa.me/${PHONE_WA}`, Icon: FaWhatsapp },
];

const linkClass = "transition hover:text-turq focus-visible:text-turq";
const titleClass =
  "mb-3 text-[0.9rem] font-bold uppercase tracking-wider text-copper";

export default function Footer() {
  const { lang, t } = useLang();
  const f = footerText[lang];
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-silver/15 bg-[#14171B] px-4 pb-6 pt-12 text-[0.9rem] text-muted">
      <div className="mx-auto max-w-page">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand + réseaux */}
          <div>
            <span className="text-[0.95rem] tracking-[0.08em] sm:text-[1.02rem] font-bold">
              <span className="text-yellow-700">Apex</span>{" "}
              <span className="text-blue-500">aqu</span>
              <span className="text-red-500">
                A<span className="text-white">ir</span>
              </span>
            </span>
            <p className="mt-1 text-silver">{t.slogan}</p>
            <p className="mt-3 max-w-xs">{f.about}</p>

            <p className={`${titleClass} mt-6`}>{f.follow}</p>
            <ul className="flex flex-wrap gap-2.5" dir="ltr">
              {SOCIALS.map(({ name, href, Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-silver/15 bg-card text-silver transition hover:border-turq hover:text-turq"
                  >
                    <Icon size={16} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className={titleClass}>{f.servicesTitle}</h3>
            <ul className="grid gap-2">
              {f.services.map((s) => (
                <li key={s}>
                  <Link href="/#formulaire" className={linkClass}>
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className={titleClass}>{f.supportTitle}</h3>
            <ul className="grid gap-2">
              <li>
                <Link href="/faq" className={linkClass}>
                  {f.faq}
                </Link>
              </li>
              <li>
                <Link href="/#formulaire" className={linkClass}>
                  {f.contact}
                </Link>
              </li>
              <li>
                <a
                  href={`https://wa.me/${PHONE_WA}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {f.emergency}
                </a>
              </li>
              <li dir="ltr">
                <a
                  href={`tel:${PHONE_WA.startsWith("+") ? PHONE_WA : `+${PHONE_WA}`}`}
                  className={linkClass}
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li dir="ltr">
                <a
                  href={`mailto:${EMAIL}`}
                  className={`${linkClass} break-all`}
                >
                  {EMAIL}
                </a>
              </li>
            </ul>
          </div>

          {/* Légal */}
          <div>
            <h3 className={titleClass}>{f.legalTitle}</h3>
            <ul className="grid gap-2">
              <li>
                <Link href="/mentions-legales" className={linkClass}>
                  {f.mentions}
                </Link>
              </li>
              <li>
                <Link
                  href="/politique-de-confidentialite"
                  className={linkClass}
                >
                  {f.privacy}
                </Link>
              </li>
              <li>
                <Link href="/securite-des-donnees" className={linkClass}>
                  {f.security}
                </Link>
              </li>
              <li>
                <Link href="/conditions-generales" className={linkClass}>
                  {f.terms}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Barre du bas */}
        <div className="mt-10 flex flex-col gap-2 border-t border-silver/10 pt-5 text-[0.82rem] sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} APEX AQUAIR. {f.rights}
          </span>
          <span>{t.legal}</span>
        </div>
      </div>
    </footer>
  );
}
