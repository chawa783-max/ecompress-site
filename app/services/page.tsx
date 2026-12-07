import type { Metadata } from "next";
import Header from "../../components/Header";
import ContactForm from "../../components/ContactForm";
import Reveal from "../../components/Reveal";
import { Footer } from "../../components/Sections";

export const metadata: Metadata = {
  title: "Nos Services — Développement Web, Apps de Gestion, API & Paiements | ECOMPRESS",
  description:
    "Détail de nos 4 offres : sites web haute performance, applications de gestion & SaaS, intégration Mobile Money & API, maintenance & audit. Livrables, technologies, délais et tarifs.",
};

const offers = [
  {
    icon: "🌐", tag: "OFFRE 01 — REACT / NEXT.JS / NODE.JS", title: "Développement Web & Plateformes sur Mesure",
    intro: "Un site qui charge en moins d'une seconde, visible sur Google et qui transforme vos visiteurs en clients.",
    livrables: ["Site vitrine 5–12 pages, blog, formulaires de contact", "Version multilingue FR/AR, responsive mobile-first", "SEO technique : meta, sitemap, H1–H3, Core Web Vitals", "Analytics + formation à la mise à jour des contenus"],
    technos: "Next.js • TypeScript • Tailwind CSS • CMS headless • Vercel / VPS",
    cible: "PME • commerçants • institutions • ONG • startups",
    delai: "2–4 semaines", prix: "Devis gratuit après cadrage",
  },
  {
    icon: "📊", tag: "OFFRE 02 — GESTION & PILOTAGE", title: "Applications de Gestion & SaaS Métier",
    intro: "Remplacez Excel et les cahiers de caisse par un outil simple que vos équipes adoptent en une journée.",
    livrables: ["Caisse, stocks, factures PDF, créances clients", "Rôles utilisateurs (caissier / manager / admin)", "Tableau de bord dirigeant + exports Excel", "Mode offline-first pour connexions instables"],
    technos: "React • Node.js • PostgreSQL • PWA offline-first",
    cible: "Boutiques • grossistes • pharmacies • prestataires de services",
    delai: "6–12 semaines", prix: "Devis gratuit après cadrage",
  },
  {
    icon: "🔌", tag: "OFFRE 03 — API • CLOUD • SÉCURITÉ", title: "Intégration, API & Paiements",
    intro: "Encaissez en ligne dès le jour J et connectez vos outils existants au lieu de tout ressaisir.",
    livrables: ["Intégration Bankily, Masrvi, Wave, Orange Money + cartes bancaires", "Webhooks, synchronisation stocks / comptabilité", "Migration & déploiement cloud (CI/CD, sauvegardes)", "Durcissement sécurité : HTTPS, rôles, audit d'accès"],
    technos: "REST API • Webhooks • Docker • CI/CD • SSL",
    cible: "E-commerçants • fintech • ONG • entreprises multi-outils",
    delai: "1–4 semaines selon scope", prix: "Devis gratuit après cadrage",
  },
  {
    icon: "🛠️", tag: "OFFRE 04 — DURABILITÉ", title: "Maintenance, Audit & Accompagnement Digital",
    intro: "Un site lent ou obsolète coûte des clients chaque jour. Nous le remettons à niveau, puis nous le gardons en ligne.",
    livrables: ["Audit performance + SEO (rapport chiffré, plan d'action)", "Refonte : vitesse, design, responsive, sécurité", "Hébergement infogéré + sauvegardes quotidiennes", "Support < 24 h ouvrées + conseil stratégique trimestriel"],
    technos: "Lighthouse • Next.js / WordPress • Monitoring uptime",
    cible: "Tout site existant lent, piraté ou abandonné par son prestataire",
    delai: "Audit : 1 semaine", prix: "Devis gratuit après cadrage",
  },
];

const faqs = [
  ["Comment se déroule un projet ?", "Échange de cadrage gratuit (30 min) → devis ferme sous 24/48h → maquette validée → sprints avec démo → mise en ligne + formation + transfert du code."],
  ["Puis-je commencer petit puis évoluer ?", "Oui, c'est recommandé : MVP en 4–6 semaines, puis itérations mensuelles. Votre code reste modulaire et extensible."],
  ["Qui est propriétaire du code ?", "Vous, à 100 %, contractuellement : sources, docs, accès hébergeur remis à la livraison, sans dépendance captive."],
];

export default function ServicesPage() {
  return (
    <Reveal>
      <Header />
      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-70" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-10 lg:pt-20">
            <p className="font-mono text-xs text-primary font-medium">NOS SERVICES</p>
            <h1 className="font-display font-extrabold tracking-tight text-4xl sm:text-5xl mt-2 max-w-3xl">
              4 offres claires, <span className="text-primary">un seul objectif : votre ROI.</span>
            </h1>
            <p className="mt-4 text-slate-600 max-w-2xl">Chaque offre détaille livrables, technologies, profils ciblés, délais et budgets. Devis ferme gratuit sous 24/48h après cadrage.</p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-8 space-y-6">
          {offers.map((o, i) => (
            <article key={o.title} className="card reveal bg-white border border-line rounded-2xl p-7 sm:p-9 shadow-card">
              <div className="flex items-start gap-4">
                <span className="text-4xl">{o.icon}</span>
                <div>
                  <p className="font-mono text-[11px] text-slate-400">{o.tag}</p>
                  <h2 className="font-display font-extrabold text-2xl mt-1">{i + 1}. {o.title}</h2>
                  <p className="text-slate-600 mt-2">{o.intro}</p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <div>
                  <p className="font-mono text-[11px] text-slate-400 mb-2">✓ LIVRABLES INCLUS</p>
                  <ul className="text-sm space-y-1.5 text-slate-700">{o.livrables.map((l) => <li key={l}>✓ {l}</li>)}</ul>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="bg-soft border border-line rounded-xl p-4"><p className="font-mono text-[11px] text-slate-400 mb-1">TECHNOLOGIES</p><p className="font-mono text-xs">{o.technos}</p></div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-soft border border-line rounded-xl p-3"><p className="font-mono text-[10px] text-slate-400">CIBLE</p><p className="text-xs font-medium mt-1">{o.cible}</p></div>
                    <div className="bg-soft border border-line rounded-xl p-3"><p className="font-mono text-[10px] text-slate-400">DÉLAI</p><p className="text-xs font-medium mt-1">{o.delai}</p></div>
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-3"><p className="font-mono text-[10px] text-primary">CHIFFRAGE</p><p className="text-xs font-bold text-primary mt-1">{o.prix}</p></div>
                  </div>
                </div>
              </div>
              <a href="/#contact" className="inline-block mt-5 text-sm font-semibold text-primary hover:underline">Demander ce service →</a>
            </article>
          ))}
        </div>

        <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-center">Questions fréquentes — services</h2>
          <div className="mt-6 space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="bg-white border border-line rounded-xl p-5">
                <summary className="cursor-pointer font-semibold list-none flex justify-between">{q} <span className="text-primary text-xl">+</span></summary>
                <p className="text-sm text-slate-600 mt-2">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <ContactForm />
      </main>
      <Footer />
    </Reveal>
  );
}
