import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const MAX_PHOTOS = 3;
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const MAX_EQUIPMENTS = 20;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const TYPE_FR = {
  installation: "Installation",
  depannage: "Dépannage",
  entretien: "Entretien",
  diagnostic: "Diagnostic",
} as const;
type ServiceType = keyof typeof TYPE_FR;

type Payload = {
  language: string;
  types: ServiceType[];
  equipments: { name: string; category: string; quantity: number }[];
  details: {
    brand: string | null;
    model: string | null;
    errorCode: string | null;
    leakSuspected: boolean;
    gas: string | null;
  } | null;
  description: string | null;
  contact: {
    name: string;
    phone: string;
    addressOrPort: string;
    boatName: string | null;
    boatModel: string | null;
    email: string | null;
  };
};

// kay7yyed les retours à la ligne w kay9ss l'tul
const clean = (v: unknown, max = 200): string =>
  String(v ?? "")
    .replace(/[\r\n]+/g, " ")
    .trim()
    .slice(0, max);

const cleanOrNull = (v: unknown, max = 200): string | null =>
  clean(v, max) || null;

const typesLabel = (types: ServiceType[]) =>
  types.map((k) => TYPE_FR[k]).join(" + ");

function sanitize(p: Payload): Payload {
  // kan7ebssou ghir les types l'ma3rufin, bla tkrar
  const types = Array.from(
    new Set(p.types.filter((k): k is ServiceType => k in TYPE_FR)),
  );

  return {
    language: clean(p.language, 5),
    types,
    equipments: p.equipments.slice(0, MAX_EQUIPMENTS).map((e) => ({
      name: clean(e.name),
      category: clean(e.category, 20),
      quantity: Math.min(99, Math.max(1, Math.floor(Number(e.quantity) || 1))),
    })),
    details: p.details && {
      brand: cleanOrNull(p.details.brand),
      model: cleanOrNull(p.details.model),
      errorCode: cleanOrNull(p.details.errorCode),
      leakSuspected: Boolean(p.details.leakSuspected),
      gas: cleanOrNull(p.details.gas, 50),
    },
    description: p.description
      ? String(p.description).trim().slice(0, 3000) || null
      : null,
    contact: {
      name: clean(p.contact.name, 100),
      phone: clean(p.contact.phone, 30),
      addressOrPort: clean(p.contact.addressOrPort, 200),
      boatName: cleanOrNull(p.contact.boatName, 100),
      boatModel: cleanOrNull(p.contact.boatModel, 100),
      email:
        p.contact.email && EMAIL_RE.test(clean(p.contact.email, 150))
          ? clean(p.contact.email, 150)
          : null,
    },
  };
}

function buildText(p: Payload): string {
  const lines = [
    `Type(s) : ${typesLabel(p.types)}`,
    `Langue du client : ${p.language}`,
    "",
    "Équipements :",
    ...p.equipments.map((e) => `- ${e.name} × ${e.quantity}`),
  ];
  if (p.details) {
    lines.push(
      "",
      "Détails dépannage :",
      `- Marque : ${p.details.brand ?? "—"}`,
      `- Modèle : ${p.details.model ?? "—"}`,
      `- Code d'erreur : ${p.details.errorCode ?? "—"}`,
      `- Fuite suspectée : ${p.details.leakSuspected ? "oui" : "non"}`,
      `- Fluide : ${p.details.gas ?? "—"}`,
    );
  }
  lines.push(
    "",
    `Descriptif : ${p.description ?? "—"}`,
    "",
    "Contact :",
    `- Nom : ${p.contact.name}`,
    `- Téléphone : ${p.contact.phone}`,
    `- Adresse / port : ${p.contact.addressOrPort}`,
  );
  if (p.contact.boatName) {
    lines.push(
      `- Bateau : ${p.contact.boatName} (${p.contact.boatModel ?? "modèle non précisé"})`,
    );
  }
  lines.push(`- E-mail : ${p.contact.email ?? "—"}`);
  return lines.join("\n");
}

export async function POST(req: Request) {
  try {
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.error("SMTP_USER / SMTP_PASS manquants dans .env.local");
      return NextResponse.json({ error: "config" }, { status: 500 });
    }

    const form = await req.formData();

    // Honeypot : on répond "ok" sans rien envoyer
    if (form.get("website")) return NextResponse.json({ ok: true });

    const raw = form.get("payload");
    if (typeof raw !== "string" || raw.length > 20_000) {
      return NextResponse.json({ error: "bad_request" }, { status: 400 });
    }

    const input = JSON.parse(raw) as Payload;
    if (
      !Array.isArray(input.types) ||
      !input.types.some((k) => k in TYPE_FR) ||
      !Array.isArray(input.equipments) ||
      !input.equipments.length ||
      !input.contact?.name ||
      !input.contact?.phone ||
      !input.contact?.addressOrPort
    ) {
      return NextResponse.json({ error: "invalid" }, { status: 400 });
    }
    const p = sanitize(input);

    const photos = form
      .getAll("photos")
      .filter((x): x is File => x instanceof File && x.size > 0);
    if (
      photos.length > MAX_PHOTOS ||
      photos.some(
        (x) => x.size > MAX_PHOTO_BYTES || !x.type.startsWith("image/"),
      )
    ) {
      return NextResponse.json({ error: "photos" }, { status: 400 });
    }

    const attachments = await Promise.all(
      photos.map(async (file) => ({
        filename: clean(file.name, 80) || "photo.jpg",
        content: Buffer.from(await file.arrayBuffer()),
        contentType: file.type,
      })),
    );

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });

    const equipmentSummary = p.equipments
      .map((e) => e.name)
      .join(", ")
      .slice(0, 120);

    await transporter.sendMail({
      from: `"APEX AQUAIR site" <${process.env.SMTP_USER}>`,
      to: process.env.MAIL_TO ?? process.env.SMTP_USER,
      replyTo: p.contact.email ?? undefined,
      subject: `[${typesLabel(p.types)}] ${equipmentSummary} — ${p.contact.name}`,
      text: buildText(p),
      attachments,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("request api error", err);
    return NextResponse.json({ error: "server" }, { status: 500 });
  }
}
