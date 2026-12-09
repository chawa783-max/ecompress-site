"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { PRODUCTS, allProducts, type Product } from "../../../lib/boutique";
import ProductClient from "./ProductClient";

export default function ProductRouteClient({ id }: { id: string }) {
  const [product, setProduct] = useState<Product | undefined>(() => PRODUCTS.find((x) => x.id === id));
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setProduct(allProducts().find((x) => x.id === id));
    setReady(true);
    const fn = () => setProduct(allProducts().find((x) => x.id === id));
    window.addEventListener("ecompress-products", fn);
    return () => window.removeEventListener("ecompress-products", fn);
  }, [id]);
  if (!ready) return <p className="text-slate-500">Chargement…</p>;
  if (!product) {
    return (
      <div className="text-center py-16">
        <p className="text-5xl">🔍</p>
        <h1 className="font-display font-extrabold text-2xl mt-4">Produit introuvable</h1>
        <Link href="/boutique" className="text-primary font-semibold mt-2 inline-block">← Retour au catalogue</Link>
      </div>
    );
  }
  const related = allProducts().filter((x) => x.id !== product.id && x.cat === product.cat).concat(
    allProducts().filter((x) => x.id !== product.id && x.cat !== product.cat)
  ).slice(0, 4);
  return <ProductClient product={product} related={related} />;
}
