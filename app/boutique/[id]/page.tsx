import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "../../../components/Header";
import Reveal from "../../../components/Reveal";
import { Footer } from "../../../components/Sections";
import ProductClient from "./ProductClient";
import { PRODUCTS, fmtMRU } from "../../../lib/boutique";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const p = PRODUCTS.find((x) => x.id === params.id);
  if (!p) return {};
  return {
    title: `${p.name} — ${fmtMRU(p.price)} | Boutique ECOMPRESS Nouakchott`,
    description: `${p.name} à ${fmtMRU(p.price)}. ${p.desc} Livraison 24h à Nouakchott, paiement Mobile Money ou cash.`,
  };
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = PRODUCTS.find((x) => x.id === params.id);
  if (!product) notFound();
  const related = PRODUCTS.filter((x) => x.id !== product.id && x.cat === product.cat).concat(
    PRODUCTS.filter((x) => x.id !== product.id && x.cat !== product.cat)
  ).slice(0, 4);
  return (
    <Reveal>
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-14">
        <ProductClient product={product} related={related} />
      </main>
      <Footer />
    </Reveal>
  );
}
