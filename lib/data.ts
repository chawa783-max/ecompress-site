export const CONTACT = {
  email: "chawa783@gmail.com",
  waNumber: "22291571680",
  waDisplay: "+222 91 57 16 80 (Mauritanie)",
  waNumberMR2: "22233770156",
  waDisplayMR2: "+222 33 77 01 56 (Mauritanie)",
  waNumberML: "22391571680",
  waDisplayML: "+223 91 57 16 80 (Mali)",
  waLink: (msg: string) => `https://wa.me/22291571680?text=${msg}`,
  waLinkML: (msg: string) => `https://wa.me/22391571680?text=${msg}`,
  zones: "Bamako • Nouakchott • Afrique de l'Ouest & International",
};

export type ProjectType =
  | "Site vitrine"
  | "E-commerce / Réservation"
  | "App de gestion / SaaS"
  | "API / Paiement / Cloud"
  | "Refonte / Maintenance / SEO"
  | "Autre / Conseil";

export const PROJECT_TYPES: ProjectType[] = [
  "Site vitrine",
  "E-commerce / Réservation",
  "App de gestion / SaaS",
  "API / Paiement / Cloud",
  "Refonte / Maintenance / SEO",
  "Autre / Conseil",
];

export const DEADLINES = ["Urgent (< 1 mois)", "1–2 mois", "2–4 mois", "Flexible / phasé"];

