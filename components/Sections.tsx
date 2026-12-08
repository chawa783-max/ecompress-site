"use client";
import { useState } from "react";

const expertises = [
  { icon: "🌐", tag: "PILIER 01 — REACT / NEXT.JS / NODE.JS", title: "Développement Web & Plateformes sur Mesure", desc: "Sites vitrines haute performance, portails institutionnels, e-commerce, web apps métier. Chargement < 1 s, SEO technique inclus.", points: ["Site qui convertit, pas juste qui « fait joli »", "Paiement en ligne & Mobile Money natif"], foot: "Pour : PME • commerçants • institutions • startups" },
  { icon: "📊", tag: "PILIER 02 — GESTION & PILOTAGE", title: "Applications de Gestion & SaaS Métier", desc: "Gestion commerciale, caisse & stocks, facturation, tableaux de bord décisionnels. Fini Excel et les cahiers de caisse.", points: ["Stocks, dettes clients et marges en temps réel", "Fonctionne même avec connexion instable"], foot: "Pour : boutiques • grossistes • pharmacies • services" },
  { icon: "🔌", tag: "PILIER 03 — API • CLOUD • SÉCURITÉ", title: "Intégration, API & Paiements", desc: "Interconnexion de vos outils existants, intégration Mobile Money (Bankily, Masrvi, Wave, Orange Money) et cartes bancaires, déploiement cloud sécurisé.", points: ["Encaissez en ligne dès le jour J", "Données chiffrées, sauvegardées, hébergées cloud"], foot: "Pour : e-commerçants • fintech • ONG • entreprises" },
  { icon: "🛠️", tag: "PILIER 04 — DURABILITÉ", title: "Maintenance, Audit & Accompagnement", desc: "Refonte de sites lents ou obsolètes, optimisation SEO / performance, hébergement infogéré, support continu et conseil stratégique.", points: ["Score Lighthouse > 95 visé", "Un interlocuteur unique, réponse < 24 h"], foot: "Forfait mensuel sur devis — support inclus" },
];

export function Expertises() {
  return (
    <section id="expertises" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
      <p className="font-mono text-xs text-primary font-medium tracking-wide">01 — NOS EXPERTISES</p>
      <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight mt-2">4 piliers, un seul objectif : votre ROI.</h2>
      <p className="text-slate-600 mt-3 max-w-2xl">Chaque mission se termine par un outil que vos équipes utilisent vraiment — rapide, simple, et rentable.</p>
      <div className="grid sm:grid-cols-2 gap-5 mt-10">
        {expertises.map((e) => (
          <article key={e.title} className="card reveal bg-white border border-line rounded-2xl p-7 shadow-card">
            <span className="text-3xl">{e.icon}</span>
            <p className="font-mono text-[11px] text-slate-400 mt-3">{e.tag}</p>
            <h3 className="font-display font-bold text-xl mt-1">{e.title}</h3>
            <p className="text-sm text-slate-600 mt-2">{e.desc}</p>
            <ul className="text-sm mt-3 space-y-1 text-slate-700">{e.points.map((p) => <li key={p}>✓ {p}</li>)}</ul>
            <p className="text-xs font-mono text-slate-400 mt-3">{e.foot}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

const steps = [
  ["STEP_01", "Audit & Cadrage", "Échange de 30 min, analyse de l'existant, périmètre + devis ferme sous 24/48h. Gratuit et sans engagement.", "Livrable : cahier des charges + chiffrage"],
  ["STEP_02", "Design UX/UI & Prototype", "Maquettes cliquables validées avec vous avant la moindre ligne de code. 2 allers-retours inclus.", "Livrable : prototype Figma validé"],
  ["STEP_03", "Développement Agile", "Sprints d'1–2 semaines, démo à chaque étape, tests et sécurité intégrés.", "Livrable : version testable chaque sprint"],
  ["STEP_04", "Déploiement & Maintenance", "Mise en ligne, formation de vos équipes, transfert du code source, garantie 3 mois + support continu.", "Livrable : produit en ligne + docs + sources"],
];

export function Methode() {
  return (
    <section id="methode" className="bg-ink text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
        <p className="font-mono text-xs text-emerald-400 font-medium">02 — MÉTHODOLOGIE</p>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight mt-2">Un cadre simple. Zéro surprise.</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {steps.map(([k, t, d, l]) => (
            <div key={k} className="reveal bg-white/5 border border-white/10 rounded-2xl p-6">
              <p className="font-mono text-emerald-400 text-sm">{k}</p>
              <h3 className="font-bold mt-2">{t}</h3>
              <p className="text-sm text-slate-300 mt-2">{d}</p>
              <p className="font-mono text-[11px] text-slate-500 mt-3">{l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const services = [
  ["🌐 Site vitrine & institutionnel", ["5–12 pages, blog, formulaires, multilingue FR/AR, analytics, SEO de base.", "Next.js • Tailwind • CMS headless", "2–4 semaines. Chiffrage gratuit après cadrage."]],
  ["🛒 E-commerce & réservation", ["Catalogue, panier, paiement Mobile Money + carte, suivi commandes, notifications WhatsApp/SMS.", "Next.js • Node.js • PostgreSQL • API paiement", "4–8 semaines. Chiffrage gratuit après cadrage."]],
  ["📊 Application de gestion / SaaS métier", ["Caisse, stocks, factures PDF, créances clients, rôles utilisateurs, dashboard dirigeant, export Excel.", "React • Node.js • PostgreSQL • PWA offline-first", "6–12 semaines. Sur devis après audit gratuit."]],
  ["🔌 API, paiement & cloud", ["Connexion Bankily / Masrvi / Wave / Orange Money, synchronisation outils, migration cloud, sécurité.", "REST API • Webhooks • Docker • CI/CD • SSL", "1–4 semaines selon scope. Forfait ou régie."]],
];

export function Services() {
  return (
    <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
      <p className="font-mono text-xs text-primary font-medium">03 — SERVICES EN DÉTAIL</p>
      <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight mt-2">Ce que vous recevez, concrètement.</h2>
      <div className="mt-8 space-y-4">
        {services.map(([t, cols], i) => (
          <details key={t as string} className="reveal bg-white border border-line rounded-2xl p-6" open={i === 0}>
            <summary className="cursor-pointer font-display font-bold text-lg list-none flex justify-between items-center">{t} <span className="text-primary text-2xl">+</span></summary>
            <div className="grid md:grid-cols-3 gap-4 mt-4 text-sm">
              <div><p className="font-mono text-[11px] text-slate-400 mb-1">LIVRABLES</p><p className="text-slate-600">{(cols as string[])[0]}</p></div>
              <div><p className="font-mono text-[11px] text-slate-400 mb-1">TECHNOS</p><p className="text-slate-600 font-mono text-xs">{(cols as string[])[1]}</p></div>
              <div><p className="font-mono text-[11px] text-slate-400 mb-1">DÉLAI & DEVIS</p><p className="text-slate-600">{(cols as string[])[2]}</p></div>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

type Cat = "web" | "metier" | "ecommerce";
const projects: { cats: Cat[]; badge: string; badgeCls: string; title: string; stack: string; pb: string; sol: string; impact: string; tech: string }[] = [
  { cats: ["metier"], badge: "APP MÉTIER", badgeCls: "bg-blue-100 text-primary", title: "Teranga Gestion", stack: "caisse • stocks • facturation", pb: "écarts de caisse quotidiens, stocks inconnus.", sol: "PWA offline-first, rôles caissier/manager, alertes stock.", impact: "▲ +23 % de marge en 3 mois, zéro rupture non détectée.", tech: "React • Node.js • PostgreSQL" },
  { cats: ["ecommerce"], badge: "E-COMMERCE", badgeCls: "bg-emerald-100 text-emerald-700", title: "Sahel Market", stack: "catalogue • paiement • livraison", pb: "ventes 100 % WhatsApp, aucune traçabilité.", sol: "boutique + Bankily/Masrvi + notif WhatsApp auto.", impact: "▲ x2,4 commandes en 60 jours, panier moyen +31 %.", tech: "Next.js • API paiement • Cloud" },
  { cats: ["web"], badge: "WEB INSTITUTIONNEL", badgeCls: "bg-violet-100 text-violet-700", title: "Portail ONG Horizon", stack: "FR/AR • dons • actualités", pb: "site obsolète, 8 s de chargement, non responsive.", sol: "refonte, 0,8 s, SEO multilingue, espace adhérents.", impact: "▲ trafic x3, score Lighthouse 98/100.", tech: "Next.js • CMS • SEO" },
  { cats: ["web", "ecommerce"], badge: "RÉSERVATION", badgeCls: "bg-amber-100 text-amber-700", title: "BookSahel", stack: "réservation • acompte MM • planning", pb: "réservations par appels, 40 % de no-shows.", sol: "réservation + acompte Mobile Money + rappels SMS.", impact: "▼ no-shows −65 %, agenda rempli à 92 %.", tech: "React • API MM • SMS gateway" },
];

export function Realisations() {
  const [filter, setFilter] = useState<"all" | Cat>("all");
  const filters: { k: "all" | Cat; label: string }[] = [
    { k: "all", label: "Tout" }, { k: "web", label: "Web" }, { k: "metier", label: "App Métier" }, { k: "ecommerce", label: "E-commerce" },
  ];
  return (
    <section id="realisations" className="bg-white border-y border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
        <p className="font-mono text-xs text-primary font-medium">04 — RÉALISATIONS</p>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight mt-2">Des cas d&apos;usage qui parlent.</h2>
          <div className="flex gap-2 text-sm">
            {filters.map((f) => (
              <button key={f.k} onClick={() => setFilter(f.k)} className={`rounded-full px-4 py-1.5 font-medium ${filter === f.k ? "bg-ink text-white" : "bg-slate-100 hover:bg-slate-200"}`}>{f.label}</button>
            ))}
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {projects.filter((p) => filter === "all" || p.cats.includes(filter)).map((p) => (
            <article key={p.title} className="card reveal visible bg-soft border border-line rounded-2xl p-6">
              <span className={`text-[10px] font-mono rounded px-2 py-0.5 ${p.badgeCls}`}>{p.badge}</span>
              <h3 className="font-display font-bold mt-3">{p.title}</h3>
              <p className="text-xs text-slate-500 font-mono mt-1">{p.stack}</p>
              <p className="text-sm text-slate-600 mt-3"><strong className="text-ink">Problème :</strong> {p.pb}</p>
              <p className="text-sm text-slate-600 mt-1"><strong className="text-ink">Solution :</strong> {p.sol}</p>
              <p className="text-sm mt-2 text-emerald-700 font-semibold">{p.impact}</p>
              <p className="font-mono text-[11px] text-slate-400 mt-2">{p.tech}</p>
            </article>
          ))}
        </div>
        <p className="text-xs text-slate-400 mt-4 font-mono">* Cas démonstratifs représentatifs de nos standards de livraison.</p>
      </div>
    </section>
  );
}

const faqs = [
  ["Quels sont vos délais moyens ?", "Vitrine : 2–4 semaines. E-commerce : 4–8 semaines. App de gestion : 6–12 semaines. Chaque devis inclut un planning contractuel avec jalons et démos."],
  ["Le code source m'appartient-il ?", "Oui, à 100 %. À la livraison : code source complet, documentation, accès hébergement et identifiants. Aucune dépendance captive, c'est contractuel."],
  ["Proposez-vous la maintenance ?", "Oui : garantie 3 mois incluse, puis forfaits mensuels sur devis (hébergement, mises à jour, sauvegardes, support < 24 h)."],
  ["Comment sont fixés les tarifs ?", "Chaque projet est chiffré sur mesure après l'audit gratuit : vous recevez un devis ferme sous 24/48h, sans engagement. Les modalités de paiement sont définies ensemble au démarrage. Mobile Money, virement et espèces acceptés."],
  ["Travaillez-vous à distance ?", "Oui : Bamako et Nouakchott en présentiel, toute l'Afrique de l'Ouest et l'international en visio + suivi hebdomadaire écrit."],
];

export function Faq() {
  return (
    <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
      <p className="font-mono text-xs text-primary font-medium text-center">05 — FAQ</p>
      <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight mt-2 text-center">Vos questions, sans langue de bois.</h2>
      <div className="mt-8 space-y-3">
        {faqs.map(([q, a]) => (
          <details key={q} className="bg-white border border-line rounded-xl p-5">
            <summary className="cursor-pointer font-semibold list-none flex justify-between">{q} <span className="text-primary text-xl">+</span></summary>
            <p className="text-sm text-slate-600 mt-2">{a}</p>
          </details>
        ))}
      </div>
      <div className="mt-12 bg-ink text-white rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-primary/30 blur-[80px] rounded-full" />
        <h2 className="relative font-display font-extrabold text-2xl sm:text-4xl tracking-tight">Un projet ? Recevez un plan d&apos;action + devis sous 24/48h.</h2>
        <p className="relative text-slate-300 mt-3">Réservez votre échange de cadrage gratuit de 30 minutes. Sans engagement.</p>
        <div className="relative mt-6 flex flex-col sm:flex-row justify-center gap-3">
          <a href="#contact" className="btn-primary bg-primary font-semibold rounded-xl px-7 py-3.5">Demander mon devis gratuit</a>
          <a href={`https://wa.me/22233770156?text=${encodeURIComponent("Bonjour ECOMPRESS, je souhaite un cadrage gratuit pour mon projet.")}`} target="_blank" rel="noopener" className="bg-emerald-500 hover:bg-emerald-600 font-semibold rounded-xl px-7 py-3.5">💬 WhatsApp direct</a>
        </div>
        <p className="relative font-mono text-[11px] text-slate-400 mt-4">chawa783@gmail.com • réponse &lt; 24 h ouvrées</p>
      </div>
    </section>
  );
}

const team = [
  { icon: "🎯", initials: "MA", name: "Med Assaleh AG Med Alkhamis", role: "Fondateur & PDG", photo: "/team/med-assaleh.jpg", mission: "Vision, stratégie et relation clients clés. Garant de vos délais et de la qualité livrée." },
  { icon: "🏢", initials: "ME", name: "Mohamed El Moctar Ag Elhousseiny", role: "Directeur Général", photo: "/team/mohamed-el-moctar.jpg", mission: "Pilotage opérationnel et coordination des équipes." },
  { icon: "💻", initials: "MM", name: "Mohamed Ag Mohamed", role: "Développeur Full-Stack Principal", mission: "Architecture technique, qualité du code, React / Next.js / Node.js. Rien ne part en ligne sans sa validation." },
  { icon: "🎨", initials: "EM", name: "Ehya Ag Mohamed", role: "Concepteur UX/UI", mission: "Interfaces simples et rapides, maquettes validées avec vous, expérience mobile-first soignée." },
  { icon: "🔌", initials: "LT", name: "Lehbib Taleb", role: "Développeur Back-End & API", mission: "API, Mobile Money, cloud et sécurité. Vos outils connectés, vos données protégées." },
  { icon: "📋", initials: "OA", name: "Ousmane Ag Almounzer", role: "Chef de Projet", photo: "/team/ousmane.jpg", mission: "Planning contractuel, suivi hebdomadaire, un interlocuteur unique du cadrage à la mise en ligne." },
  { icon: "🤝", initials: "SA", name: "Sayidi Ag Alalaouen", role: "Commercial & Assistance", mission: "Devis sous 24/48h, formation de vos équipes, support réactif après lancement." },
];

export function Equipe() {
  return (
    <section id="equipe" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
      <p className="font-mono text-xs text-primary font-medium">NOTRE ÉQUIPE</p>
      <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight mt-2">Des visages derrière le code.</h2>
      <p className="text-slate-600 mt-3 max-w-2xl">Une équipe resserrée et senior : chaque projet est suivi par des personnes nommées, joignables et responsables.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
        {team.map((m) => (
          <article key={m.role} className="card reveal bg-white border border-line rounded-2xl p-7 shadow-card text-center">
            <div className="relative w-20 h-20 mx-auto">
              {"photo" in m && m.photo ? (
                <img src={m.photo} alt={m.name} className="w-20 h-20 rounded-full object-cover border-2 border-primary/20" />
              ) : (
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-emerald-400 grid place-items-center text-white font-display font-extrabold text-xl">{m.initials}</div>
              )}
              <span className="absolute -bottom-1 -right-1 text-lg bg-white rounded-full shadow">{m.icon}</span>
            </div>
            {"name" in m && m.name ? (
              <>
                {"photo" in m && m.photo ? null : <p className="font-mono text-[11px] text-slate-400 mt-4">PHOTO À VENIR</p>}
                <h3 className="font-display font-bold text-lg mt-1">{m.name}</h3>
              </>
            ) : (
              <>
                <p className="font-mono text-[11px] text-slate-400 mt-4">PHOTO À VENIR</p>
                <h3 className="font-display font-bold text-lg mt-1">Nom à venir</h3>
              </>
            )}
            <p className="text-sm font-semibold text-primary mt-0.5">{m.role}</p>
            <p className="text-sm text-slate-600 mt-2">{m.mission}</p>
          </article>
        ))}
      </div>
      <p className="text-center text-sm text-slate-500 mt-8">Vous travaillez avec nous ? Vos portraits arrivent ici très bientôt. — <a href="/contact" className="font-semibold text-primary hover:underline">Rejoindre l&apos;aventure ? Contactez-nous →</a></p>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-3 gap-8 text-sm">
        <div>
          <p className="text-white font-display font-extrabold text-lg">ECOMPRESS SARLU</p>
          <p className="mt-2 text-slate-400">Partenaire technologique agile des PME, startups, commerçants et institutions. Bamako • Nouakchott • Afrique de l&apos;Ouest & International.</p>
          <p className="font-mono text-[11px] mt-3 text-slate-500">React • Next.js • Node.js • API • Mobile Money • Cloud</p>
        </div>
        <div><p className="text-white font-semibold mb-2">Navigation</p><p className="space-y-1"><a href="/#expertises" className="hover:text-white block">Expertises</a><a href="/#methode" className="hover:text-white block">Méthodologie</a><a href="/realisations" className="hover:text-white block">Réalisations</a><a href="/#contact" className="hover:text-white block">Devis gratuit</a></p></div>
        <div><p className="text-white font-semibold mb-2">Contact</p><p>✉️ chawa783@gmail.com<br />💬 WhatsApp : +222 33 77 01 56 (MR) • +223 91 57 16 80 (ML)<br />📍 Bamako, Mali • Nouakchott, Mauritanie</p></div>
      </div>
      <div className="border-t border-white/10"><div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 text-xs font-mono text-slate-500 flex justify-between"><span>© 2026 ECOMPRESS SARLU — Tous droits réservés.</span><span>Made with rigor in West Africa.</span></div></div>
    </footer>
  );
}
