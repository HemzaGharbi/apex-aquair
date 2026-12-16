"use client";
import Image from "next/image";
import { useLang } from "./LangProvider";

export default function InfoSections() {
  const { t } = useLang();

  const cols = [
    {
      title: t.qual1Title,
      items: t.qual1,
      color: "text-copper",
      img: "/certif.jpeg",
    },
    {
      title: t.qual2Title,
      items: t.qual2,
      color: "text-turq",
      img: "/sect.jpeg",
    },
    {
      title: t.qual3Title,
      items: t.qual3,
      color: "text-silver",
      img: "/zones.jpeg",
    },
  ];
  const pricingItems = [t.pricingText, t.pricingText2];

  return (
    <section id="services" className="px-4 py-8 sm:py-[46px]">
      <div className="mx-auto max-w-page">
        <div className="mb-8">
          <div className="card">
            <h2 className="section-title">{t.pricingTitle}</h2>
            <ul className="list-clean grid list-none gap-2.5 text-[0.95rem] text-muted">
              {pricingItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="relative mt-4 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-silver/15 sm:aspect-[21/9]">
            <Image
              src="/tarif.jpeg"
              alt={t.pricingTitle}
              fill
              sizes="(min-width: 1120px) 1080px, 100vw"
              className="object-cover object-[center_35%]"
            />
          </div>
        </div>

        <h2 className="section-title">{t.qualTitle}</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-6">
          {cols.map((c) => (
            <div key={c.title} className="flex flex-col gap-4">
              <div className="card flex-1">
                <h3 className={`mb-2.5 font-bold ${c.color}`}>{c.title}</h3>
                <ul className="list-clean grid list-none gap-2 text-[0.95rem] text-muted">
                  {c.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-silver/15">
                <Image
                  src={c.img}
                  alt={c.title}
                  fill
                  sizes="(min-width: 1120px) 360px, (min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
