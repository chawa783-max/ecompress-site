export const CONTACT = {
  email: "chawa783@gmail.com",
  waNumber: "22233770156",
  waLink: (msg: string) => `https://wa.me/22233770156?text=${msg}`,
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

