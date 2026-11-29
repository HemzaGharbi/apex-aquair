"use client";
import { useLang } from "./LangProvider";

export default function InfoSections() {
  const { t } = useLang();
  const cols = [
    { title: t.qual1Title, items: t.qual1, color: "text-copper" },
    { title: t.qual2Title, items: t.qual2, color: "text-turq" },
    { title: t.qual3Title, items: t.qual3, color: "text-silver" },
  ];
  const pricingItems = [t.pricingText, t.pricingText2];

  return (
    <section id="services" className="px-4 py-8 sm:py-[46px]">
      <div className="mx-auto max-w-page">
        <div className="card mb-6">
          <h2 className="section-title">{t.pricingTitle}</h2>

          <ul className="list-clean grid list-none gap-2 text-[0.95rem] text-muted">
            {pricingItems.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                

                <span>{item}</span>
              </li>
            ))}
          </ul>
          <br />
        </div>

        <h2 className="section-title">{t.qualTitle}</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4">
          {cols.map((c) => (
            <div key={c.title} className="card">
              <h3 className={`mb-2.5 font-bold ${c.color}`}>{c.title}</h3>
              <ul className="list-clean grid list-none gap-2 text-[0.95rem] text-muted">
                {c.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
