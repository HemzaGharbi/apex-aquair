"use client";
import { useMemo, useState, type FormEvent } from "react";
import { useLang } from "./LangProvider";
import {
  CATEGORIES,
  EQUIPMENTS,
  GASES,
  OTHER_EQ,
  type Equipment,
} from "@/lib/equipment";

type ServiceType = "installation" | "depannage" | "entretien" | "diagnostic";
type Status = "idle" | "sending" | "sent" | "error";

const Opt = ({ children }: { children: string }) => (
  <span className="text-[0.82rem] font-normal text-muted">{children}</span>
);
const Req = () => <span className="font-extrabold text-turq">*</span>;
const Label = ({
  htmlFor,
  children,
}: {
  htmlFor?: string;
  children: React.ReactNode;
}) => (
  <label
    htmlFor={htmlFor}
    className="mb-1.5 block text-[0.95rem] font-semibold"
  >
    {children}
  </label>
);

export default function RequestForm() {
  const { lang, t } = useLang();

  const [step, setStep] = useState(1);
  const [types, setTypes] = useState<ServiceType[]>([]);
  const [selected, setSelected] = useState<Equipment[]>([]);
  const [otherText, setOtherText] = useState("");
  const [qty, setQty] = useState<Record<string, string>>({});
  const [files, setFiles] = useState<File[]>([]);
  const [leak, setLeak] = useState(false);
  const [f, setF] = useState({
    brand: "",
    model: "",
    errorCode: "",
    gas: "",
    description: "",
    name: "",
    phone: "",
    address: "",
    boatName: "",
    boatModel: "",
    email: "",
  });
  const [rgpd, setRgpd] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const hasMarine = useMemo(
    () => selected.some((e) => e.cat === "marine"),
    [selected],
  );
  const hasOther = selected.some((e) => e.id === OTHER_EQ.id);
  const hasDepannage =
    types.includes("depannage") || types.includes("diagnostic");

  const set =
    (k: keyof typeof f) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) =>
      setF((p) => ({ ...p, [k]: e.target.value }));

  const eqName = (eq: Equipment) =>
    eq.id === OTHER_EQ.id
      ? `${t.eq.other}${otherText.trim() ? ` : ${otherText.trim()}` : ""}`
      : t.eq[eq.id];

  function toggleType(k: ServiceType) {
    setTypes((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));
  }

  function toggleEquipment(eq: Equipment) {
    setSelected((p) =>
      p.some((x) => x.id === eq.id)
        ? p.filter((x) => x.id !== eq.id)
        : [...p, eq],
    );
  }

  function validate(): boolean {
    setError("");
    const fail = (m: string) => (setError(m), false);
    if (step === 1 && types.length === 0) return fail(t.errType);
    if (step === 2) {
      if (selected.length === 0) return fail(t.errEq);
      if (hasOther && !otherText.trim()) return fail(t.errOther);
    }
    if (step === 3) {
      if (!selected.every((e) => Number(qty[e.id] ?? "1") >= 1))
        return fail(t.errQty);
      if (files.length > 3) return fail(t.errPhotos);
    }
    if (step === 4) {
      if (!f.name.trim() || !f.phone.trim() || !f.address.trim())
        return fail(t.errCoords);
      if (hasMarine && !f.boatName.trim()) return fail(t.errBoat);
      if (!rgpd) return fail(t.errRgpd);
    }
    return true;
  }

  const next = () => validate() && setStep((s) => s + 1);
  const prev = () => {
    setError("");
    setStep((s) => Math.max(1, s - 1));
  };

  function onPhotos(e: React.ChangeEvent<HTMLInputElement>) {
    const list = Array.from(e.target.files ?? []);
    if (list.length > 3) {
      setError(t.errPhotos);
      e.target.value = "";
      setFiles([]);
    } else {
      setError("");
      setFiles(list);
    }
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (honeypot) return;
    if (!validate()) return;

    const payload = {
      language: lang.toUpperCase(),
      types,
      equipments: selected.map((x) => ({
        name: x.id === OTHER_EQ.id ? `Autre : ${otherText.trim()}` : x.fr,
        category: x.cat,
        quantity: Math.max(1, Number(qty[x.id] ?? "1") || 1),
      })),
      details: hasDepannage
        ? {
            brand: f.brand.trim() || null,
            model: f.model.trim() || null,
            errorCode: f.errorCode.trim() || null,
            leakSuspected: leak,
            gas: leak ? f.gas || null : null,
          }
        : null,
      description: f.description.trim() || null,
      contact: {
        name: f.name.trim(),
        phone: f.phone.trim(),
        addressOrPort: f.address.trim(),
        boatName: hasMarine ? f.boatName.trim() : null,
        boatModel: hasMarine ? f.boatModel.trim() || null : null,
        email: f.email.trim() || null,
      },
    };

    const body = new FormData();
    body.append("payload", JSON.stringify(payload));
    body.append("website", honeypot);
    files.forEach((file) => body.append("photos", file));

    setStatus("sending");
    try {
      const res = await fetch("/api/request", { method: "POST", body });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  const typeKeys: ServiceType[] = [
    "installation",
    "depannage",
    "entretien",
    "diagnostic",
  ];

  if (status === "sent") {
    return (
      <section id="formulaire" className="px-4 py-8 sm:py-[46px]">
        <div className="mx-auto max-w-page">
          <div className="card text-turq" role="status">
            {t.sent}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="formulaire"
      className="px-4 py-8 sm:py-[46px]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(26,29,33,.85), rgba(26,29,33,.85)), url('/')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="mx-auto max-w-page">
        <h2 className="section-title">{t.formTitle}</h2>

        <div
          className="card"
          style={{
            backgroundImage:
              "linear-gradient(rgba(26,29,33,.85), rgba(26,29,33,.85)), url('/clim.jpeg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm font-bold text-turq sm:text-base">
            <span>{t.stepOf.replace("{n}", String(step))}</span>
            <span>{t.stepTitles[step - 1]}</span>
          </div>
          <div className="mb-6 h-1.5 w-full overflow-hidden rounded-full bg-field">
            <div
              className="h-full bg-gradient-to-r from-copper to-turq transition-[width] duration-200"
              style={{ width: `${step * 25}%` }}
            />
          </div>

          <form onSubmit={onSubmit} noValidate>
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />

            {/* ÉTAPE 1 */}
            {step === 1 && (
              <div>
                <Label>
                  {t.s1Label} <Req />
                </Label>
                <p className="mb-3 text-[0.92rem] text-muted">{t.s1Hint}</p>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3">
                  {typeKeys.map((k) => (
                    <button
                      key={k}
                      type="button"
                      className="choice-btn"
                      data-selected={types.includes(k)}
                      aria-pressed={types.includes(k)}
                      onClick={() => toggleType(k)}
                    >
                      {t.types[k]}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* ÉTAPE 2 */}
            {step === 2 && (
              <div>
                <p className="mb-3.5 text-[0.92rem] text-muted">
                  {t.s2HintMulti}
                </p>
                {CATEGORIES.map((cat) => (
                  <div key={cat} className="mb-[18px]">
                    <span className="mb-2 block text-[0.9rem] font-bold uppercase text-copper">
                      {t.cat[cat]}
                    </span>
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3">
                      {EQUIPMENTS.filter((e) => e.cat === cat).map((eq) => (
                        <button
                          key={eq.id}
                          type="button"
                          className="choice-btn"
                          data-selected={selected.some((x) => x.id === eq.id)}
                          aria-pressed={selected.some((x) => x.id === eq.id)}
                          onClick={() => toggleEquipment(eq)}
                        >
                          {t.eq[eq.id]}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Autre */}
                <div className="mb-[18px]">
                  <span className="mb-2 block text-[0.9rem] font-bold uppercase text-copper">
                    {t.catOther}
                  </span>
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3">
                    <button
                      type="button"
                      className="choice-btn"
                      data-selected={hasOther}
                      aria-pressed={hasOther}
                      onClick={() => toggleEquipment(OTHER_EQ)}
                    >
                      {t.eq.other}
                    </button>
                  </div>
                  {hasOther && (
                    <div className="mt-3">
                      <Label htmlFor="other">
                        {t.otherLabel} <Req />
                      </Label>
                      <input
                        id="other"
                        className="input"
                        maxLength={100}
                        placeholder={t.otherPlaceholder}
                        value={otherText}
                        onChange={(e) => setOtherText(e.target.value)}
                      />
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ÉTAPE 3 */}
            {step === 3 && (
              <div>
                <div className="mb-4">
                  <Label>{t.qtyTitle}</Label>
                  <div className="mt-3 grid gap-2.5">
                    {selected.map((eq) => (
                      <div
                        key={eq.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-silver/15 bg-field px-3.5 py-2.5"
                      >
                        <span className="min-w-0 flex-1 break-words">
                          {eqName(eq)}
                        </span>
                        <input
                          type="number"
                          min={1}
                          step={1}
                          className="input force-ltr !w-[84px] shrink-0"
                          aria-label={`${t.qtyLabel} - ${eqName(eq)}`}
                          value={qty[eq.id] ?? "1"}
                          onChange={(e) =>
                            setQty((p) => ({ ...p, [eq.id]: e.target.value }))
                          }
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {hasDepannage && (
                  <>
                    <div className="mb-4">
                      <Label htmlFor="brand">
                        {t.brandLabel} <Opt>{t.optTag}</Opt>
                      </Label>
                      <input
                        id="brand"
                        className="input force-ltr"
                        placeholder="Ex. Dometic, Webasto, Daikin, Carrier..."
                        value={f.brand}
                        onChange={set("brand")}
                      />
                    </div>
                    <div className="mb-4">
                      <Label htmlFor="model">
                        {t.modelLabel} <Opt>{t.optTag}</Opt>
                      </Label>
                      <input
                        id="model"
                        className="input force-ltr"
                        placeholder="Ex. Vector HE19 / RXM50..."
                        value={f.model}
                        onChange={set("model")}
                      />
                    </div>
                    <div className="mb-4">
                      <Label htmlFor="err">
                        {t.errorLabel} <Opt>{t.optTag}</Opt>
                      </Label>
                      <input
                        id="err"
                        className="input force-ltr"
                        placeholder="Ex. E04, AL12..."
                        value={f.errorCode}
                        onChange={set("errorCode")}
                      />
                    </div>
                    <div className="mb-4">
                      <div className="mb-3.5 flex items-start gap-2.5 text-[0.92rem]">
                        <input
                          id="leak"
                          type="checkbox"
                          className="mt-0.5 h-[18px] w-[18px] shrink-0 accent-turq"
                          checked={leak}
                          onChange={(e) => setLeak(e.target.checked)}
                        />
                        <label htmlFor="leak">
                          {t.leakLabel} <Opt>{t.optTag}</Opt>
                        </label>
                      </div>
                      {leak && (
                        <>
                          <Label htmlFor="gas">{t.gasLabel}</Label>
                          <select
                            id="gas"
                            className="input force-ltr"
                            value={f.gas}
                            onChange={set("gas")}
                          >
                            <option value="">—</option>
                            {GASES.map((g) => (
                              <option key={g} value={g}>
                                {g}
                              </option>
                            ))}
                          </select>
                        </>
                      )}
                    </div>
                  </>
                )}

                <div className="mb-4">
                  <Label htmlFor="photos">
                    {t.photosLabel} <Opt>{t.optTag}</Opt>
                  </Label>
                  <input
                    id="photos"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={onPhotos}
                    className="w-full max-w-full text-sm"
                  />
                  {files.length > 0 && (
                    <div className="mt-1.5 text-[0.84rem] text-muted">
                      {t.photosCount.replace("{n}", String(files.length))}
                    </div>
                  )}
                </div>
                <div className="mb-4">
                  <Label htmlFor="desc">
                    {t.descLabel} <Opt>{t.optTag}</Opt>
                  </Label>
                  <textarea
                    id="desc"
                    rows={4}
                    className="input"
                    value={f.description}
                    onChange={set("description")}
                  />
                </div>
              </div>
            )}

            {/* ÉTAPE 4 */}
            {step === 4 && (
              <div>
                <div className="mb-4">
                  <Label htmlFor="name">
                    {t.nameLabel} <Req />
                  </Label>
                  <input
                    id="name"
                    className="input"
                    autoComplete="name"
                    value={f.name}
                    onChange={set("name")}
                  />
                </div>
                <div className="mb-4">
                  <Label htmlFor="phone">
                    {t.phoneLabel} <Req />
                  </Label>
                  <input
                    id="phone"
                    type="tel"
                    className="input force-ltr"
                    autoComplete="tel"
                    value={f.phone}
                    onChange={set("phone")}
                  />
                </div>
                <div className="mb-4">
                  <Label htmlFor="address">
                    {t.addressLabel} <Req />
                  </Label>
                  <input
                    id="address"
                    className="input"
                    value={f.address}
                    onChange={set("address")}
                  />
                </div>
                {hasMarine && (
                  <>
                    <div className="mb-4">
                      <Label htmlFor="boat">
                        {t.boatNameLabel} <Req />
                      </Label>
                      <input
                        id="boat"
                        className="input"
                        value={f.boatName}
                        onChange={set("boatName")}
                      />
                    </div>
                    <div className="mb-4">
                      <Label htmlFor="boatModel">
                        {t.boatModelLabel} <Opt>{t.optTag}</Opt>
                      </Label>
                      <input
                        id="boatModel"
                        className="input force-ltr"
                        value={f.boatModel}
                        onChange={set("boatModel")}
                      />
                    </div>
                  </>
                )}
                <div className="mb-4">
                  <Label htmlFor="email">
                    {t.emailLabel} <Opt>{t.optTag}</Opt>
                  </Label>
                  <input
                    id="email"
                    type="email"
                    className="input force-ltr"
                    autoComplete="email"
                    value={f.email}
                    onChange={set("email")}
                  />
                </div>
                <div className="mb-3.5 flex items-start gap-2.5 text-[0.92rem]">
                  <input
                    id="rgpd"
                    type="checkbox"
                    className="mt-0.5 h-[18px] w-[18px] shrink-0 accent-turq"
                    checked={rgpd}
                    onChange={(e) => setRgpd(e.target.checked)}
                  />
                  <label htmlFor="rgpd">
                    {t.rgpdLabel} <Req />
                  </label>
                </div>
              </div>
            )}

            <div
              className="mt-2 min-h-5 text-[0.88rem] text-danger"
              role="alert"
            >
              {error || (status === "error" ? t.sendError : "")}
            </div>

            <div className="mt-6 flex justify-between gap-3">
              <button
                type="button"
                className="btn btn-secondary flex-1 sm:flex-none"
                onClick={prev}
                disabled={step === 1}
              >
                {t.prevBtn}
              </button>
              {step < 4 ? (
                <button
                  type="button"
                  className="btn btn-primary flex-1 sm:flex-none"
                  onClick={next}
                >
                  {t.nextBtn}
                </button>
              ) : (
                <button
                  type="submit"
                  className="btn btn-primary flex-1 sm:flex-none"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? t.sending : t.submitBtn}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
