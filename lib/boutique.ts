// Catalogue & règles métier de la boutique ECOMPRESS (Nouakchott)
// 👉 Pour modifier : changez les produits ci-dessous, le reste suit automatiquement.

export type Stock = "stock" | "commande";

export type Product = {
  id: string;
  name: string;
  cat: "Téléphones" | "Informatique" | "Accessoires" | "Sécurité";
  price: number; // en MRU
  oldPrice?: number; // prix barré (promo)
  stock: Stock;
  desc: string;
  benefits: string[];
  specs: [string, string][];
  image: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "galaxy-a15",
    name: "Smartphone Galaxy A15 128 Go",
    cat: "Téléphones",
    price: 32500,
    oldPrice: 36000,
    stock: "stock",
    desc: "Le smartphone fiable et endurant préféré à Nouakchott : grand écran fluide, batterie 2 jours et double SIM pour vos lignes Mauritel, Mattel et Chinguitel.",
    benefits: ["Garantie ECOMPRESS 12 mois", "Film + coque offerts", "Configuration WhatsApp incluse"],
    specs: [["Écran", "6,5\" Full HD+ 90 Hz"], ["Stockage", "128 Go + microSD"], ["RAM", "6 Go"], ["Batterie", "5 000 mAh, charge 25 W"], ["SIM", "Double SIM"]],
    image: "/boutique/smartphone.jpg",
  },
  {
    id: "hp-i5",
    name: "PC Portable HP 15\" Core i5",
    cat: "Informatique",
    price: 145000,
    stock: "stock",
    desc: "Le compagnon idéal des étudiants, comptables et gestionnaires : rapide, robuste, avec Windows et Pack Office préinstallés en français.",
    benefits: ["Garantie ECOMPRESS 12 mois", "Windows + Office installés", "Sacoche offerte"],
    specs: [["Processeur", "Intel Core i5 12e gén"], ["Mémoire", "8 Go RAM"], ["Stockage", "SSD 512 Go"], ["Écran", "15,6\" Full HD"], ["Système", "Windows 11"]],
    image: "/boutique/laptop.jpg",
  },
  {
    id: "ecouteurs-pro",
    name: "Écouteurs Bluetooth Pro",
    cat: "Accessoires",
    price: 4500,
    stock: "stock",
    desc: "Son clair pour vos appels WhatsApp et votre musique, avec réduction de bruit et boîtier de recharge rapide.",
    benefits: ["Garantie 6 mois", "Testés avant livraison", "Embouts S/M/L inclus"],
    specs: [["Autonomie", "36 h avec boîtier"], ["Bluetooth", "5.3"], ["Micro", "Double micro anti-bruit"], ["Charge", "USB-C, 10 min = 2 h"]],
    image: "/boutique/ecouteurs.jpg",
  },
  {
    id: "montre-fit",
    name: "Montre Connectée Fit S",
    cat: "Accessoires",
    price: 7900,
    stock: "commande",
    desc: "Suivez votre activité et recevez vos notifications WhatsApp au poignet. Compatible Android et iPhone.",
    benefits: ["Garantie 6 mois", "Verre trempé offert", "Notice en français"],
    specs: [["Écran", "1,85\" AMOLED"], ["Batterie", "10 jours"], ["Capteurs", "Cardiaque + SpO2"], ["Étanchéité", "IP68"]],
    image: "/boutique/montre.jpg",
  },
  {
    id: "solaire-20k",
    name: "Chargeur Solaire 20 000 mAh",
    cat: "Accessoires",
    price: 6200,
    stock: "stock",
    desc: "Ne tombez plus jamais en panne de batterie : recharge solaire + 2 ports USB pour téléphone et lampe, parfait pour les coupures.",
    benefits: ["Garantie 6 mois", "Lampe torche intégrée", "Câble 3-en-1 offert"],
    specs: [["Capacité", "20 000 mAh"], ["Panneau", "Solaire 1,5 W"], ["Sorties", "2× USB + USB-C"], ["Résistance", "Antichoc / étanche"]],
    image: "/boutique/solaire.jpg",
  },
  {
    id: "camera-wifi",
    name: "Caméra WiFi 360°",
    cat: "Sécurité",
    price: 9800,
    stock: "stock",
    desc: "Surveillez votre boutique ou votre maison depuis votre téléphone, de jour comme de nuit, avec alertes de mouvement.",
    benefits: ["Garantie 12 mois", "Installation à domicile possible", "Application en français"],
    specs: [["Vidéo", "2K, rotation 360°"], ["Nuit", "Vision infrarouge 10 m"], ["Audio", "Bidirectionnel"], ["Stockage", "Carte SD + cloud"]],
    image: "/boutique/camera.jpg",
  },
];

export const CATS = ["Tous", "Téléphones", "Informatique", "Accessoires", "Sécurité"] as const;

export const PRICE_BANDS = [
  { id: "all", label: "Tous prix", test: (_: number) => true },
  { id: "low", label: "Moins de 10 000 MRU", test: (p: number) => p < 10000 },
  { id: "mid", label: "10 000 – 50 000 MRU", test: (p: number) => p >= 10000 && p <= 50000 },
  { id: "high", label: "Plus de 50 000 MRU", test: (p: number) => p > 50000 },
] as const;

export type Quartier = { name: string; fee: number; zone: "centre" | "périphérie" };

export const QUARTIERS: Quartier[] = [
  { name: "Tevragh-Zeina", fee: 100, zone: "centre" },
  { name: "Ksar", fee: 100, zone: "centre" },
  { name: "Teyarett", fee: 100, zone: "centre" },
  { name: "Sebkha", fee: 100, zone: "centre" },
  { name: "El Mina", fee: 100, zone: "centre" },
  { name: "Arafat", fee: 200, zone: "périphérie" },
  { name: "Dar Naïm", fee: 200, zone: "périphérie" },
  { name: "Toujounine", fee: 200, zone: "périphérie" },
  { name: "Riyadh", fee: 200, zone: "périphérie" },
];

export const PAYMENTS = [
  { id: "cash", label: "Espèces à la livraison", icon: "💵", hint: "Payez en cash à la réception." },
  { id: "bankily", label: "Bankily", icon: "📱", hint: "Transférez puis collez le code." },
  { id: "masrvi", label: "Masrvi", icon: "📲", hint: "Transférez puis collez le code." },
  { id: "sedad", label: "Sedad", icon: "💳", hint: "Transférez puis collez le code." },
  { id: "click", label: "Click", icon: "👆", hint: "Transférez puis collez le code." },
] as const;

// Numéros marchands ECOMPRESS
export const MERCHANT = {
  bankily: "22162212",
  masrvi: "22162212",
  sedad: "22162212",
  click: "22162212",
};

export const fmtMRU = (n: number) => n.toLocaleString("fr-FR") + " MRU";

/** Numéro mauritanien valide : 8 chiffres, préfixe +222 optionnel */
export function validPhone(raw: string): string | null {
  const d = raw.replace(/[\s.-]/g, "");
  const m = d.match(/^(?:\+?222)?([234]\d{7})$/);
  return m ? "222" + m[1] : null;
}


// ---------- Produits personnalisés (ajoutés depuis /admin/boutique) ----------
const CUSTOM_KEY = "ecompress_custom_products";

export function loadCustomProducts(): Product[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CUSTOM_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr.filter((p) => p && p.id && p.name) : [];
  } catch { return []; }
}

export function saveCustomProducts(list: Product[]) {
  try {
    localStorage.setItem(CUSTOM_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event("ecompress-products"));
  } catch {}
}

/** Catalogue complet = démo + personnalisés (côté client). Côté serveur : démo uniquement. */
export function allProducts(): Product[] {
  const customs = loadCustomProducts();
  const ids = new Set(customs.map((p) => p.id));
  return [...customs, ...PRODUCTS.filter((p) => !ids.has(p.id))];
}

export function findProduct(id: string): Product | undefined {
  return allProducts().find((p) => p.id === id);
}
