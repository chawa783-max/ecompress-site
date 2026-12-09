"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { PRODUCTS, CATS, PRICE_BANDS, fmtMRU, type Product } from "../../lib/boutique";
import { addToCart, useCart, cartCount } from "../../lib/cart";
import { CONTACT } from "../../lib/data";
import ShopCart from "../../components/ShopCart";

type Dispo = "all" | "stock" | "commande";

export default function BoutiqueClient() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("Tous");
  const [band, setBand] = useState<string>("all");
  const [dispo, setDispo] = useState<Dispo>("all");
  const [cartOpen, setCartOpen] = useState(false);
  const [cart] = useCart();
  const [toast, setToast] = useState("");
  const [annonce, setAnnonce] = useState("");
  useEffect(() => {
    fetch("/api/settings", { cache: "no-store" }).then((r) => r.json()).then((data) => {
      if (data.settings?.announcement) setAnnonce(data.settings.announcement);
    }).catch(() => {});
  }, []);

  const [catalog, setCatalog] = useState<Product[]>(PRODUCTS);
  useEffect(() => {
    let alive = true;
    async function load() {
      try {
        const res = await fetch("/api/products", { cache: "no-store" });
        const data = await res.json();
        if (alive && Array.isArray(data.products) && data.products.length > 0) setCatalog(data.products);
      } catch {}
    }
    load();
    const fn = () => load();
    window.addEventListener("focus", fn);
    return () => { alive = false; window.removeEventListener("focus", fn); };
  }, []);
  const bandTest = PRICE_BANDS.find((b) => b.id === band)?.test ?? (() => true);
  const list = useMemo(
    () => catalog.filter((p) => (cat === "Tous" || p.cat === cat) && bandTest(p.price) && (dispo === "all" || p.stock === dispo)),
    [catalog, cat, band, dispo, bandTest]
  );

  function quickAdd(id: string, name: string) {
    addToCart(id);
    setToast(`✓ ${name} ajouté au panier`);
    setTimeout(() => setToast(""), 2000);
  }

  function orderWA(id: string, name: string, price: number) {
    const msg = encodeURIComponent(`Bonjour ECOMPRESS,\n\nJe veux commander :\n• ${name} — ${fmtMRU(price)}\n\nMerci de me confirmer la disponibilité.`);
    window.open(`https://wa.me/${CONTACT.waNumber}?text=${msg}`, "_blank");
  }

  return (
    <div>
      {annonce && <div className="bg-primary text-white text-center text-sm font-semibold rounded-xl px-4 py-3 mb-5">📢 {annonce}</div>}
      {/* Bandeau réassurance */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
        {[
          ["🛵", "Livraison express 24h", "Partout à Nouakchott"],
          ["🔒", "Paiement sécurisé", "Mobile Money ou cash"],
          ["💬", "Support WhatsApp", "Réponse en quelques heures"],
        ].map(([i, t, s]) => (
          <div key={t} className="bg-white border border-line rounded-xl px-4 py-3 flex items-center gap-3 shadow-card">
            <span className="text-2xl">{i}</span>
            <span><strong className="text-sm block">{t}</strong><span className="text-xs text-slate-500">{s}</span></span>
          </div>
        ))}
      </div>

      {/* Filtres */}
      <div className="bg-white border border-line rounded-2xl p-4 mb-8 space-y-3">
        <div className="flex flex-wrap gap-2">
          {CATS.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`rounded-full px-4 py-1.5 text-sm font-medium ${cat === c ? "bg-ink text-white" : "bg-slate-100 hover:bg-slate-200"}`}>{c}</button>
          ))}
          <button onClick={() => setCartOpen(true)} className="ml-auto btn-primary bg-primary text-white text-sm font-semibold rounded-full px-5 py-2">
            🛒 Panier {cartCount(cart) > 0 && <span className="ml-1 bg-white/25 rounded-full px-2">{cartCount(cart)}</span>}
          </button>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <select value={band} onChange={(e) => setBand(e.target.value)} className="border border-line rounded-lg px-3 py-2 text-sm bg-white" aria-label="Filtrer par prix">
            {PRICE_BANDS.map((b) => <option key={b.id} value={b.id}>{b.label}</option>)}
          </select>
          <select value={dispo} onChange={(e) => setDispo(e.target.value as Dispo)} className="border border-line rounded-lg px-3 py-2 text-sm bg-white" aria-label="Filtrer par disponibilité">
            <option value="all">Toutes disponibilités</option>
            <option value="stock">En stock à Nouakchott</option>
            <option value="commande">Sur commande</option>
          </select>
        </div>
      </div>

      {/* Grille */}
      {list.length === 0 ? (
        <p className="text-center text-slate-500 py-12">Aucun produit avec ces filtres. <button onClick={() => { setCat("Tous"); setBand("all"); setDispo("all"); }} className="text-primary font-semibold">Tout afficher</button></p>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {list.map((p) => (
            <article key={p.id} className="card bg-white border border-line rounded-2xl overflow-hidden shadow-card flex flex-col">
              <Link href={`/boutique/${p.id}`} className="relative block">
                <img src={p.image} alt={p.name} className="w-full aspect-square object-cover" loading="lazy" />
                {p.oldPrice && <span className="absolute top-2 left-2 text-[11px] font-bold bg-red-500 text-white rounded-full px-2.5 py-1">-{Math.round((1 - p.price / p.oldPrice) * 100)}%</span>}
                <span className={`absolute top-2 right-2 text-[11px] font-mono rounded-full px-2.5 py-1 ${p.stock === "stock" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                  {p.stock === "stock" ? "● En stock" : "○ Sur commande"}
                </span>
              </Link>
              <div className="p-4 flex flex-col flex-1">
                <p className="text-[10px] font-mono text-slate-400">{p.cat.toUpperCase()}</p>
                <Link href={`/boutique/${p.id}`} className="font-display font-bold mt-0.5 hover:text-primary leading-snug">{p.name}</Link>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="font-display font-extrabold text-lg text-primary">{fmtMRU(p.price)}</span>
                  {p.oldPrice && <span className="text-xs text-slate-400 line-through">{fmtMRU(p.oldPrice)}</span>}
                </div>
                <div className="grid grid-cols-2 gap-2 mt-3">
                  <button onClick={() => quickAdd(p.id, p.name)} className="bg-ink text-white hover:bg-primary text-xs sm:text-sm font-semibold rounded-lg px-2 py-2.5">+ Panier</button>
                  <button onClick={() => orderWA(p.id, p.name, p.price)} className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs sm:text-sm font-semibold rounded-lg px-2 py-2.5">💬 WhatsApp</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {toast && <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-ink text-white text-sm font-medium rounded-full px-5 py-2.5 shadow-lg">{toast}</div>}
      <ShopCart open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
