"use client";
import { useState } from "react";
import Link from "next/link";
import type { Product } from "../../../lib/boutique";
import { PRODUCTS, fmtMRU } from "../../../lib/boutique";
import { addToCart } from "../../../lib/cart";
import { CONTACT } from "../../../lib/data";
import ShopCart from "../../../components/ShopCart";

export default function ProductClient({ product, related }: { product: Product; related: Product[] }) {
  const [qty, setQty] = useState(1);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState("");

  function add() {
    addToCart(product.id, qty);
    setToast(`✓ ${qty} × ${product.name} ajouté`);
    setTimeout(() => setToast(""), 2000);
  }
  function orderWA() {
    const msg = encodeURIComponent(`Bonjour ECOMPRESS,\n\nJe veux commander :\n• ${product.name} x${qty} = ${fmtMRU(product.price * qty)}\n\nMerci de me confirmer.`);
    window.open(`https://wa.me/${CONTACT.waNumber}?text=${msg}`, "_blank");
  }

  return (
    <div>
      <div className="grid md:grid-cols-2 gap-8">
        {/* Galerie */}
        <div>
          <div className="bg-white border border-line rounded-2xl overflow-hidden shadow-card relative">
            <img src={product.image} alt={product.name} className="w-full aspect-square object-cover" />
            {product.oldPrice && <span className="absolute top-3 left-3 text-xs font-bold bg-red-500 text-white rounded-full px-3 py-1.5">-{Math.round((1 - product.price / product.oldPrice) * 100)}% PROMO</span>}
          </div>
          <div className="grid grid-cols-3 gap-2 mt-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className={`border rounded-xl overflow-hidden ${i === 0 ? "border-primary" : "border-line opacity-70"}`}>
                <img src={product.image} alt={`${product.name} vue ${i + 1}`} className="w-full aspect-square object-cover" loading="lazy" />
              </div>
            ))}
          </div>
        </div>

        {/* Infos */}
        <div>
          <Link href="/boutique" className="text-sm text-slate-500 hover:text-primary">← Retour au catalogue</Link>
          <p className="font-mono text-[11px] text-slate-400 mt-2">{product.cat.toUpperCase()}</p>
          <h1 className="font-display font-extrabold text-3xl tracking-tight mt-1">{product.name}</h1>
          <span className={`inline-block mt-2 text-xs font-mono rounded-full px-3 py-1 ${product.stock === "stock" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
            {product.stock === "stock" ? "● En stock à Nouakchott — expédition 24h" : "○ Sur commande — délai 5 à 10 jours"}
          </span>
          <div className="flex items-baseline gap-3 mt-3">
            <span className="font-display font-extrabold text-3xl text-primary">{fmtMRU(product.price)}</span>
            {product.oldPrice && <span className="text-slate-400 line-through">{fmtMRU(product.oldPrice)}</span>}
          </div>
          <p className="text-slate-600 mt-3 leading-relaxed">{product.desc}</p>

          <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 mt-4 text-sm text-emerald-800">
            🛡️ <strong>Produit authentique</strong> — garanti ECOMPRESS, testé avant livraison, facture fournie.
          </div>

          <ul className="mt-4 space-y-1.5 text-sm">{product.benefits.map((b) => <li key={b}>✓ {b}</li>)}</ul>

          {/* Quantité + double CTA */}
          <div className="flex items-center gap-3 mt-5">
            <div className="flex items-center gap-2 border border-line rounded-xl px-2 py-1.5 bg-white">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-8 h-8 font-bold text-lg" aria-label="Moins">−</button>
              <span className="font-mono w-8 text-center">{qty}</span>
              <button onClick={() => setQty(Math.min(9, qty + 1))} className="w-8 h-8 font-bold text-lg" aria-label="Plus">+</button>
            </div>
            <span className="font-display font-extrabold">{fmtMRU(product.price * qty)}</span>
          </div>
          <div className="grid sm:grid-cols-2 gap-3 mt-3">
            <button onClick={add} className="btn-primary bg-ink hover:bg-primary text-white font-semibold rounded-xl px-6 py-3.5">🛒 Ajouter au panier</button>
            <button onClick={orderWA} className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl px-6 py-3.5">💬 Commander via WhatsApp</button>
          </div>
          <button onClick={() => setCartOpen(true)} className="mt-2 text-sm text-primary font-semibold hover:underline">Voir mon panier →</button>

          {/* Caractéristiques */}
          <div className="mt-6">
            <h2 className="font-display font-bold">Caractéristiques</h2>
            <dl className="mt-2 text-sm bg-white border border-line rounded-xl divide-y divide-line">
              {product.specs.map(([k, v]) => (
                <div key={k} className="flex justify-between px-4 py-2.5"><dt className="text-slate-500">{k}</dt><dd className="font-medium text-right">{v}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Associés */}
      {related.length > 0 && (
        <div className="mt-14">
          <h2 className="font-display font-extrabold text-2xl">Souvent achetés ensemble</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
            {related.map((p) => (
              <Link key={p.id} href={`/boutique/${p.id}`} className="card bg-white border border-line rounded-2xl overflow-hidden">
                <img src={p.image} alt={p.name} className="w-full aspect-square object-cover" loading="lazy" />
                <div className="p-3"><p className="text-sm font-bold leading-snug">{p.name}</p><p className="text-primary font-extrabold mt-1">{fmtMRU(p.price)}</p></div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {toast && <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-ink text-white text-sm font-medium rounded-full px-5 py-2.5 shadow-lg">{toast}</div>}
      <ShopCart open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
