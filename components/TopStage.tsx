"use client";
import { useState } from "react";
import { useLang } from "./LangProvider";
import { LANGS } from "@/lib/i18n";
import { PHONE_WA } from "@/lib/equipment";

export default function TopStage() {
  const { lang, setLang, t } = useLang();
  const [logoOk, setLogoOk] = useState(true);
  const waUrl = `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(t.waMsg)}`;

  return (
    <div
      id="top"
      className="hero-bg relative overflow-hidden border-b border-silver/15"
    >
      <video
        className="hero-video pointer-events-none absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/logo.png"
        aria-hidden="true"
      >
        <source src="/hero.webm" type="video/webm" />
        <source src="/vid.mp4" type="video/mp4" />
      </video>

      <div className="pointer-events-none absolute inset-0 bg-[#1A1D21]/75" />

      <div className="relative z-10">
        <header className="border-b border-silver/10 bg-[#111418]/50 backdrop-blur-sm">
          <div className="mx-auto flex max-w-page flex-wrap items-center gap-2 px-4 py-3 sm:gap-3">
            {/* Logo + nom */}
            <a
              href="#top"
              className="order-1 flex items-center gap-2.5 text-silver no-underline sm:me-auto"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[11px] border border-copper bg-field/90 text-sm font-extrabold text-copper sm:h-12 sm:w-12">
                {logoOk ? (
                  <img
                    src="/logo.jpeg"
                    alt="APEX AQUAIR"
                    className="h-full w-full object-cover"
                    onError={() => setLogoOk(false)}
                  />
                ) : (
                  "A"
                )}
              </div>

              <span className="text-[0.95rem] tracking-[0.08em] sm:text-[1.02rem] font-bold">
                <span className="text-yellow-700">Apex</span>{" "}
                <span className="text-blue-500">aqu</span>
                <span className="text-red-500">
                  A<span className="text-white">ir</span>
                </span>
              </span>
            </a>

            {/* Langues */}
            <div
              dir="ltr"
              className="order-2 ms-auto flex gap-1 rounded-lg border border-silver/15 bg-field/80 p-1 sm:order-3 sm:ms-0"
              role="group"
              aria-label="Language"
            >
              {LANGS.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`rounded-md px-2 py-1.5 text-[0.78rem] font-bold uppercase transition sm:px-2.5 sm:text-[0.8rem] ${
                    lang === l ? "bg-turq text-[#0E1316]" : "text-muted"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            {/* Urgence */}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="order-3 w-full rounded-lg border border-copper bg-red-700/40 px-3 py-2 text-center text-[0.82rem] font-bold text-silver transition hover:bg-red-700 sm:order-2 sm:w-auto sm:py-[7px]"
            >
              {t.topUrgence}
            </a>
          </div>
        </header>

        <section className="px-4 pb-10 pt-8 sm:pb-16 sm:pt-[52px]">
          <div className="mx-auto w-full max-w-page">
            <div className="mb-2 inline-block rounded-2xl border border-blue-400 px-3 py-1.5 text-sm font-semibold text-white sm:rounded-full sm:text-xl">
              {t.badge}
            </div>
            <h1 className="mb-24 break-words text-[clamp(1.6rem,6vw,3rem)] font-extrabold uppercase leading-tight tracking-wide text-white">
              {t.slogan}
            </h1>

            <p className="mb-10 max-w-64 text-base text-white sm:text-[1.04rem]">
              {t.heroDesc}
            </p>
            <p className="mb-6 max-w-[720px] text-[0.88rem] font-bold sm:text-[0.92rem]">
              <a
                href="#formulaire"
                className="text-copper hover:underline text-xl underline underline-offset-4"
              >
                {t.langsSpoken}
              </a>
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#formulaire"
                className="btn btn-primary w-full sm:w-auto"
              >
                {t.ctaForm}
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn w-full border-yellow-400 bg-red-700/40 text-silver hover:bg-red-700 sm:w-auto"
              >
                {t.ctaWa}
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
