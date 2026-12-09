import type { Metadata } from "next";
import Header from "../../components/Header";
import Reveal from "../../components/Reveal";
import { Footer } from "../../components/Sections";
import BoutiqueClient from "./BoutiqueClient";

export const metadata: Metadata = {
  title: "Boutique — Nos packs web, apps & accompagnement | ECOMPRESS",
  description:
    "Composez votre demande : sites vitrines, e-commerce, applications de gestion, refonte, maintenance. Ajoutez des packs au panier et recevez un devis groupé gratuit sous 24/48h via WhatsApp.",
};

export default function BoutiquePage() {
  return (
    <Reveal>
      <Header />
      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-70" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-8 lg:pt-20">
            <p className="font-mono text-xs text-primary font-medium">BOUTIQUE — NOUAKCHOTT</p>
            <h1 className="font-display font-extrabold tracking-tight text-4xl sm:text-5xl mt-2 max-w-3xl">
              High-tech <span className="text-primary">livré en 24h.</span>
            </h1>
            <p className="mt-4 text-slate-600 max-w-2xl">Smartphones, informatique et accessoires aux prix affichés en Ouguiya. Payez cash ou Mobile Money, recevez en 24h partout à Nouakchott.</p>
          </div>
        </section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
          <BoutiqueClient />
        </div>
      </main>
      <Footer />
    </Reveal>
  );
}
