"use client";
import { useState } from "react";

type Cat = "web" | "metier" | "ecommerce";
type P = {
  cats: Cat[]; badge: string; badgeCls: string; title: string; client: string;
  context: string; pb: string; sol: string[]; impact: string[]; tech: string; delai: string;
};

const projects: P[] = [
  { cats: ["metier"], badge: "APP MÉTIER", badgeCls: "bg-blue-100 text-primary", title: "Teranga Gestion", client: "Commerce de gros — Nouakchott",
    context: "Grossiste alimentaire, 8 employés, suivi sur cahiers + Excel.",
    pb: "Écarts de caisse quotidiens inexpliqués, stocks inconnus, dettes clients suivies de tête.",
    sol: ["PWA installable, fonctionne hors-ligne et synchronise", "Rôles caissier / manager, clôture de caisse quotidienne", "Alertes stock critique + historique des mouvements", "Factures PDF + relevés de dettes par client"],
    impact: ["+23 % de marge en 3 mois", "Zéro rupture non détectée", "Clôture de caisse : 2 h → 15 min"],
    tech: "React • Node.js • PostgreSQL • PWA", delai: "10 semaines" },
  { cats: ["ecommerce"], badge: "E-COMMERCE", badgeCls: "bg-emerald-100 text-emerald-700", title: "Sahel Market", client: "Boutique multi-catégories — Bamako",
    context: "Ventes 100 % via WhatsApp, catalogue envoyé en photos, aucune traçabilité.",
    pb: "Commandes perdues, pas de paiement à distance, impossible de suivre les livreurs.",
    sol: ["Boutique Next.js, catalogue + recherche + panier", "Paiement Bankily / Masrvi / Wave + carte bancaire", "Notifications WhatsApp automatiques (confirmation, expédition)", "Back-office : commandes, livreurs, marges"],
    impact: ["x2,4 commandes en 60 jours", "Panier moyen +31 %", "Zéro commande perdue"],
    tech: "Next.js • Node.js • API paiement • Cloud", delai: "7 semaines" },
  { cats: ["web"], badge: "WEB INSTITUTIONNEL", badgeCls: "bg-violet-100 text-violet-700", title: "Portail ONG Horizon", client: "ONG — Nouakchott / Bamako",
    context: "Site WordPress obsolète : 8 s de chargement, non responsive, piraté une fois.",
    pb: "Crédibilité en berne auprès des bailleurs, trafic en chute, contenus impossibles à mettre à jour.",
    sol: ["Refonte complète FR/AR, design institutionnel sobre", "0,8 s de chargement, Lighthouse 98/100", "Espace adhérents + publication d'appels d'offres", "Formation de 2 chargés de communication"],
    impact: ["Trafic x3 en 4 mois", "Dons en ligne : 0 → 18 % des contributions", "Zéro incident de sécurité depuis le lancement"],
    tech: "Next.js • CMS headless • SEO multilingue", delai: "5 semaines" },
  { cats: ["web", "ecommerce"], badge: "RÉSERVATION", badgeCls: "bg-amber-100 text-amber-700", title: "BookSahel", client: "Cabinet de services — Nouakchott",
    context: "Réservations par appels et messages, agenda papier, 40 % de no-shows.",
    pb: "Créneaux perdus, acomptes impossibles à encaisser à distance, planning ingérable.",
    sol: ["Réservation en ligne avec choix du créneau", "Acompte via Mobile Money pour confirmer", "Rappels SMS automatiques J-1", "Planning praticien + file d'attente"],
    impact: ["No-shows −65 %", "Agenda rempli à 92 %", "Acomptes encaissés : 100 % traçés"],
    tech: "React • API Mobile Money • SMS gateway", delai: "6 semaines" },
];

const filters: { k: "all" | Cat; label: string }[] = [
  { k: "all", label: "Tout" }, { k: "web", label: "Web" }, { k: "metier", label: "App Métier" }, { k: "ecommerce", label: "E-commerce" },
];

export default function PortfolioClient() {
  const [filter, setFilter] = useState<"all" | Cat>("all");
  const list = projects.filter((p) => filter === "all" || p.cats.includes(filter));
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
      <div className="flex gap-2 text-sm mb-8">
        {filters.map((f) => (
          <button key={f.k} onClick={() => setFilter(f.k)} className={`rounded-full px-4 py-1.5 font-medium ${filter === f.k ? "bg-ink text-white" : "bg-slate-100 hover:bg-slate-200"}`}>{f.label}</button>
        ))}
      </div>
      <div className="space-y-6">
        {list.map((p) => (
          <article key={p.title} className="card reveal visible bg-white border border-line rounded-2xl p-7 sm:p-9 shadow-card">
            <div className="flex flex-wrap items-center gap-3">
              <span className={`text-[10px] font-mono rounded px-2 py-0.5 ${p.badgeCls}`}>{p.badge}</span>
              <span className="text-xs font-mono text-slate-400">{p.client} • {p.delai}</span>
            </div>
            <h2 className="font-display font-extrabold text-2xl mt-2">{p.title}</h2>
            <p className="text-sm text-slate-500 mt-1">{p.context}</p>
            <div className="grid md:grid-cols-3 gap-6 mt-5">
              <div><p className="font-mono text-[11px] text-red-500 mb-2">◉ PROBLÉMATIQUE</p><p className="text-sm text-slate-700">{p.pb}</p></div>
              <div><p className="font-mono text-[11px] text-primary mb-2">◉ SOLUTION LIVRÉE</p><ul className="text-sm space-y-1 text-slate-700">{p.sol.map((s) => <li key={s}>✓ {s}</li>)}</ul></div>
              <div><p className="font-mono text-[11px] text-emerald-600 mb-2">◉ IMPACT MESURÉ</p><ul className="text-sm space-y-1 font-semibold text-emerald-700">{p.impact.map((s) => <li key={s}>{s}</li>)}</ul></div>
            </div>
            <p className="font-mono text-[11px] text-slate-400 mt-4">{p.tech}</p>
          </article>
        ))}
      </div>
      <p className="text-xs text-slate-400 mt-6 font-mono">* Cas démonstratifs représentatifs de nos standards de livraison.</p>
    </div>
  );
}
