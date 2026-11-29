export type Cat = "marine" | "hvac" | "commercial";
export type Equipment = { id: string; cat: Cat | "other"; fr: string };

export const EQUIPMENTS: Equipment[] = [
  { id: "monobloc", cat: "marine", fr: "Monobloc" },
  { id: "chiller", cat: "marine", fr: "Chiller" },
  { id: "fancoils", cat: "marine", fr: "Fan coils" },
  { id: "seawater", cat: "marine", fr: "Pompe à eau de mer" },
  { id: "onboardfridge", cat: "marine", fr: "Frigo ou cave à vin de bord" },
  { id: "icemaker", cat: "marine", fr: "Machine à glaçons" },
  { id: "watermaker", cat: "marine", fr: "Dessalinisateur" },
  {
    id: "clim",
    cat: "hvac",
    fr: "Climatisation (murale, gainable, cassette, multisplit)",
  },
  { id: "pac", cat: "hvac", fr: "Pompe à chaleur" },
  { id: "dhw", cat: "hvac", fr: "Ballon thermodynamique" },
  { id: "wine", cat: "hvac", fr: "Cave à vin" },
  { id: "coldroom", cat: "commercial", fr: "Chambre froide" },
  { id: "displayfridge", cat: "commercial", fr: "Frigo vitrine" },
];

export const OTHER_EQ: Equipment = { id: "other", cat: "other", fr: "Autre" };

export const CATEGORIES: Cat[] = ["marine", "hvac", "commercial"];

export const GASES = [
  "R410A",
  "R32",
  "R407C",
  "R134a",
  "R404A",
  "R448A / R449A",
  "R452A",
  "R290",
  "Autre à préciser",
  "Je ne sais pas",
];

export const PHONE_DISPLAY = "07 80 16 52 46";
export const PHONE_WA = "33780165246";
export const EMAIL = "apexaquair@gmail.com";
