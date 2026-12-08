import type { Metadata } from "next";
import Header from "../../components/Header";
import ContactForm from "../../components/ContactForm";
import Reveal from "../../components/Reveal";
import { Footer } from "../../components/Sections";
import MapTabs from "./MapTabs";
import { CONTACT } from "../../lib/data";

export const metadata: Metadata = {
  title: "Contact — Devis gratuit sous 24/48h | ECOMPRESS SARLU",
  description:
    "Contactez ECOMPRESS : WhatsApp Business, email, zones d'intervention Bamako • Nouakchott • Afrique de l'Ouest. Demande de devis, audit gratuit de 30 min, réponse sous 24h ouvrées.",
};

const waMsg = encodeURIComponent("Bonjour ECOMPRESS, je souhaite discuter de mon projet.");
const waLink = `https://wa.me/${CONTACT.waNumber}?text=${waMsg}`;
const waLinkML = `https://wa.me/${CONTACT.waNumberML}?text=${waMsg}`;

export default function ContactPage() {
  return (
    <Reveal>
      <Header />
      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-70" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-10 lg:pt-20">
            <p className="font-mono text-xs text-primary font-medium">CONTACT</p>
            <h1 className="font-display font-extrabold tracking-tight text-4xl sm:text-5xl mt-2 max-w-3xl">
              Parlons de votre projet. <span className="text-primary">Réponse sous 24h ouvrées.</span>
            </h1>
            <p className="mt-4 text-slate-600 max-w-2xl">3 façons de nous joindre : WhatsApp (le plus rapide), email (pour les dossiers), ou le formulaire de devis ci-dessous avec estimation instantanée.</p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-6 pb-6">
          {/* WhatsApp card */}
          <div className="reveal bg-ink text-white rounded-2xl p-7 sm:p-8 relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-64 h-64 bg-emerald-500/20 blur-[70px] rounded-full" />
            <p className="font-mono text-xs text-emerald-400">⚡ CANAL LE PLUS RAPIDE</p>
            <h2 className="font-display font-extrabold text-2xl mt-2">WhatsApp Business</h2>
            <p className="text-slate-300 text-sm mt-2">Écrivez-nous directement : cadrage, questions, suivi de projet. En général on répond en quelques heures ouvrées.</p>
            <div className="font-mono text-sm mt-4 space-y-1 text-slate-300">
              <p>🇲🇷 {CONTACT.waDisplay}</p>
              <p>🇲🇷 {CONTACT.waDisplayMR2}</p>
              <p>🇲🇱 {CONTACT.waDisplayML}</p>
            </div>
            <div className="relative mt-5 flex flex-col sm:flex-row gap-3">
              <a href={waLink} target="_blank" rel="noopener" className="bg-emerald-500 hover:bg-emerald-600 font-semibold rounded-xl px-6 py-3.5 text-center">💬 WhatsApp Mauritanie</a>
              <a href={waLinkML} target="_blank" rel="noopener" className="bg-white/10 border border-white/20 hover:bg-white/20 font-semibold rounded-xl px-6 py-3.5 text-center">💬 WhatsApp Mali</a>
            </div>
            <p className="relative inline-flex items-center gap-1.5 text-xs font-mono text-emerald-300 mt-3"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> en ligne en journée (GMT)</p>
            <p className="text-xs text-slate-400 mt-4">Horaires : lun–sam, 9h–18h GMT • Nouakchott & Bamako</p>
          </div>

          {/* Email + infos */}
          <div className="space-y-4">
            <a href={`mailto:${CONTACT.email}`} className="reveal card block bg-white border border-line rounded-2xl p-6 shadow-card">
              <p className="font-mono text-[11px] text-slate-400">✉️ EMAIL PROFESSIONNEL</p>
              <p className="font-display font-bold text-xl mt-1">{CONTACT.email}</p>
              <p className="text-sm text-slate-500 mt-1">Idéal pour : dossiers détaillés, pièces jointes, demandes institutionnelles. Réponse sous 24/48h.</p>
            </a>
            <div className="reveal grid sm:grid-cols-2 gap-4">
              <div className="bg-white border border-line rounded-2xl p-6">
                <p className="font-mono text-[11px] text-slate-400">📍 ZONES</p>
                <p className="font-semibold mt-1 text-sm">Bamako • Nouakchott</p>
                <p className="text-xs text-slate-500 mt-1">Afrique de l&apos;Ouest & international à distance (visio + suivi hebdo).</p>
              </div>
              <div className="bg-white border border-line rounded-2xl p-6">
                <p className="font-mono text-[11px] text-slate-400">🎯 AUDIT GRATUIT</p>
                <p className="font-semibold mt-1 text-sm">30 min, sans engagement</p>
                <p className="text-xs text-slate-500 mt-1">Analyse de l&apos;existant + plan d&apos;action + devis ferme.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
          <div className="reveal">
            <MapTabs />
          </div>
          <p className="text-xs text-slate-400 mt-3 font-mono">Carte : OpenStreetMap — positions indicatives, rendez-vous sur confirmation (présentiel Bamako/Nouakchott, visio ailleurs).</p>
        </div>

        <ContactForm />
      </main>
      <Footer />
    </Reveal>
  );
}
