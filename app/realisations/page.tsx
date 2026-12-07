import type { Metadata } from "next";
import Header from "../../components/Header";
import Reveal from "../../components/Reveal";
import { Footer } from "../../components/Sections";
import PortfolioClient from "./PortfolioClient";

export const metadata: Metadata = {
  title: "Nos Réalisations — Web, Apps Métier, E-commerce | ECOMPRESS",
  description:
    "Études de cas : application de gestion commerciale, plateforme e-commerce avec Mobile Money, portail institutionnel multilingue, solution de réservation. Problème, solution, impact chiffré.",
};

export default function RealisationsPage() {
  return (
    <Reveal>
      <Header />
      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-70" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-10 lg:pt-20">
            <p className="font-mono text-xs text-primary font-medium">NOS RÉALISATIONS</p>
            <h1 className="font-display font-extrabold tracking-tight text-4xl sm:text-5xl mt-2 max-w-3xl">
              Des cas d&apos;usage <span className="text-primary">qui parlent chiffres.</span>
            </h1>
            <p className="mt-4 text-slate-600 max-w-2xl">Filtrez par catégorie. Chaque projet : problématique client, solution technique livrée, stack et impact mesuré.</p>
          </div>
        </section>
        <PortfolioClient />
        <section className="bg-ink text-white mt-4">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 text-center">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl">Votre projet sera la prochaine étude de cas.</h2>
            <p className="text-slate-300 mt-3">Cadrage gratuit de 30 min + devis ferme sous 24/48h.</p>
            <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
              <a href="/#contact" className="btn-primary bg-primary font-semibold rounded-xl px-7 py-3.5">Démarrer un projet →</a>
              <a href="/services" className="bg-white/10 border border-white/20 font-semibold rounded-xl px-7 py-3.5">Revoir nos services</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </Reveal>
  );
}
