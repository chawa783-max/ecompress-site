"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { PRODUCTS, type Product } from "../../../lib/boutique";
import ProductClient from "./ProductClient";

export default function ProductRouteClient({ id }: { id: string }) {
  const [product, setProduct] = useState<Product | undefined>(() => PRODUCTS.find((x) => x.id === id));
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch("/api/products", { cache: "no-store" });
        const data = await res.json();
        const list: Product[] = Array.isArray(data.products) ? data.products : PRODUCTS;
        if (alive) setProduct(list.find((x) => x.id === id));
      } catch {
        if (alive) setProduct(PRODUCTS.find((x) => x.id === id));
      } finally {
        if (alive) setReady(true);
      }
    })();
    return () => { alive = false; };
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
  const [catalog, setCatalog] = useState<Product[]>(PRODUCTS);
  useEffect(() => {
    fetch("/api/products", { cache: "no-store" }).then((r) => r.json()).then((data) => {
      if (Array.isArray(data.products)) setCatalog(data.products);
    }).catch(() => {});
  }, []);
  const related = catalog.filter((x) => x.id !== product.id && x.cat === product.cat).concat(
    catalog.filter((x) => x.id !== product.id && x.cat !== product.cat)
  ).slice(0, 4);
  return <ProductClient product={product} related={related} />;
}
