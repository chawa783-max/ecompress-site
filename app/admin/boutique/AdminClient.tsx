"use client";
import { useEffect, useState } from "react";
import { CATS, allProducts, loadCustomProducts, saveCustomProducts, fmtMRU, type Product, type Stock } from "../../../lib/boutique";

const ADMIN_CODE = "ecompress2026"; // 👉 Changez ce code d'accès si besoin

const EMPTY = { name: "", cat: "Accessoires", price: "", oldPrice: "", stock: "stock", desc: "", benefits: "", specs: "", image: "" };

function fileToDataUrl(file: File, maxSize = 800): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const r = Math.min(1, maxSize / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * r);
      c.height = Math.round(img.height * r);
      c.getContext("2d")?.drawImage(img, 0, 0, c.width, c.height);
      resolve(c.toDataURL("image/jpeg", 0.82));
      URL.revokeObjectURL(img.src);
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}

export default function AdminClient() {
  const [unlocked, setUnlocked] = useState(false);
  const [code, setCode] = useState("");
  const [customs, setCustoms] = useState<Product[]>([]);
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [okMsg, setOkMsg] = useState("");

  useEffect(() => {
    if (sessionStorage.getItem("ecompress_admin") === "1") setUnlocked(true);
    setCustoms(loadCustomProducts());
    const fn = () => setCustoms(loadCustomProducts());
    window.addEventListener("ecompress-products", fn);
    return () => window.removeEventListener("ecompress-products", fn);
  }, []);

  function login() {
    if (code === ADMIN_CODE) {
      sessionStorage.setItem("ecompress_admin", "1");
      setUnlocked(true); setError("");
    } else setError("Code incorrect.");
  }

  function set<K extends keyof typeof EMPTY>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    try { set("image", await fileToDataUrl(f)); setOkMsg(""); }
    catch { setError("Image illisible."); }
  }

  function submit() {
    const price = Number(String(form.price).replace(/\s/g, ""));
    if (form.name.trim().length < 3) { setError("Nom du produit requis (3 caractères min)."); return; }
    if (!price || price <= 0) { setError("Prix MRU invalide."); return; }
    if (form.desc.trim().length < 10) { setError("Description requise (10 caractères min)."); return; }
    if (!form.image) { setError("Ajoutez une photo (fichier) ou collez une URL d'image."); return; }
    setError("");
    const id = editing ?? ("p-" + Date.now().toString(36));
    const oldPrice = Number(String(form.oldPrice).replace(/\s/g, ""));
    const p: Product = {
      id,
      name: form.name.trim(),
      cat: form.cat as Product["cat"],
      price,
      ...(oldPrice > price ? { oldPrice } : {}),
      stock: form.stock as Stock,
      desc: form.desc.trim(),
      benefits: form.benefits.split("\n").map((s) => s.trim()).filter(Boolean),
      specs: form.specs.split("\n").map((s) => s.trim()).filter(Boolean).map((s) => {
        const i = s.indexOf(":");
        return (i > 0 ? [s.slice(0, i).trim(), s.slice(i + 1).trim()] : ["Détail", s]) as [string, string];
      }),
      image: form.image.trim(),
    };
    const next = editing ? customs.map((x) => (x.id === editing ? p : x)) : [...customs, p];
    saveCustomProducts(next);
    setCustoms(next);
    setOkMsg(editing ? "✅ Produit modifié." : "✅ Produit ajouté au catalogue !");
    setForm(EMPTY); setEditing(null);
  }

  function edit(p: Product) {
    setEditing(p.id);
    setForm({
      name: p.name, cat: p.cat, price: String(p.price), oldPrice: p.oldPrice ? String(p.oldPrice) : "",
      stock: p.stock, desc: p.desc, benefits: p.benefits.join("\n"),
      specs: p.specs.map(([k, v]) => `${k}: ${v}`).join("\n"), image: p.image,
    });
    setOkMsg(""); window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function remove(id: string) {
    if (!confirm("Supprimer ce produit du catalogue ?")) return;
    const next = customs.filter((x) => x.id !== id);
    saveCustomProducts(next); setCustoms(next);
  }

  if (!unlocked) {
    return (
      <div className="max-w-md mx-auto bg-white border border-line rounded-2xl p-8 shadow-card text-center">
        <p className="text-4xl">🔐</p>
        <h1 className="font-display font-extrabold text-2xl mt-3">Espace boutique — accès réservé</h1>
        <p className="text-sm text-slate-500 mt-2">Entrez le code d'accès ECOMPRESS.</p>
        <input type="password" value={code} onChange={(e) => setCode(e.target.value)} onKeyDown={(e) => e.key === "Enter" && login()} className="mt-4 w-full border border-line rounded-lg px-4 py-2.5 text-sm text-center" placeholder="Code d'accès" />
        {error && <p className="text-sm text-red-600 font-medium mt-2">⚠ {error}</p>}
        <button onClick={login} className="btn-primary w-full mt-3 bg-ink text-white font-semibold rounded-xl px-6 py-3">Déverrouiller</button>
      </div>
    );
  }

  const input = "mt-1 w-full border border-line rounded-lg px-4 py-2.5 text-sm bg-white";
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Formulaire */}
      <div className="bg-white border border-line rounded-2xl p-6 shadow-card h-fit">
        <h2 className="font-display font-extrabold text-xl">{editing ? "Modifier le produit" : "＋ Nouveau produit"}</h2>
        <div className="mt-4 space-y-3">
          <div><label className="text-sm font-semibold">Nom du produit *</label><input value={form.name} onChange={(e) => set("name", e.target.value)} className={input} placeholder="Ex. Smartphone Galaxy A15 128 Go" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-sm font-semibold">Catégorie</label><select value={form.cat} onChange={(e) => set("cat", e.target.value)} className={input}>{CATS.filter((c) => c !== "Tous").map((c) => <option key={c}>{c}</option>)}</select></div>
            <div><label className="text-sm font-semibold">Disponibilité</label><select value={form.stock} onChange={(e) => set("stock", e.target.value)} className={input}><option value="stock">En stock à Nouakchott</option><option value="commande">Sur commande</option></select></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-sm font-semibold">Prix (MRU) *</label><input value={form.price} onChange={(e) => set("price", e.target.value)} inputMode="numeric" className={input} placeholder="Ex. 32500" /></div>
            <div><label className="text-sm font-semibold">Ancien prix (promo)</label><input value={form.oldPrice} onChange={(e) => set("oldPrice", e.target.value)} inputMode="numeric" className={input} placeholder="Optionnel" /></div>
          </div>
          <div><label className="text-sm font-semibold">Description (bénéfices) *</label><textarea value={form.desc} onChange={(e) => set("desc", e.target.value)} rows={3} className={input} placeholder="Pourquoi ce produit est parfait pour Nouakchott..." /></div>
          <div><label className="text-sm font-semibold">Atouts (un par ligne)</label><textarea value={form.benefits} onChange={(e) => set("benefits", e.target.value)} rows={2} className={input} placeholder={"Garantie 12 mois\nCoque offerte"} /></div>
          <div><label className="text-sm font-semibold">Caractéristiques (Clé: valeur, une par ligne)</label><textarea value={form.specs} onChange={(e) => set("specs", e.target.value)} rows={2} className={input} placeholder={"Écran: 6,5 pouces\nBatterie: 5000 mAh"} /></div>
          <div>
            <label className="text-sm font-semibold">Photo *</label>
            <div className="flex gap-3 items-start mt-1">
              {form.image ? <img src={form.image} alt="Aperçu" className="w-20 h-20 rounded-xl object-cover border border-line" /> : <div className="w-20 h-20 rounded-xl bg-soft border border-dashed border-line grid place-items-center text-2xl">📷</div>}
              <div className="flex-1 space-y-2">
                <label className="block text-sm bg-soft border border-line rounded-lg px-4 py-2.5 text-center cursor-pointer hover:border-primary">📁 Choisir un fichier<input type="file" accept="image/*" className="hidden" onChange={onFile} /></label>
                <input value={form.image.startsWith("data:") ? "" : form.image} onChange={(e) => set("image", e.target.value)} className={input} placeholder="…ou coller une URL d'image" />
              </div>
            </div>
          </div>
          {error && <p className="text-sm text-red-600 font-medium">⚠ {error}</p>}
          {okMsg && <p className="text-sm text-emerald-700 font-semibold">{okMsg}</p>}
          <div className="flex gap-2">
            <button onClick={submit} className="btn-primary flex-1 bg-primary text-white font-semibold rounded-xl px-6 py-3">{editing ? "Enregistrer" : "＋ Ajouter en 1 clic"}</button>
            {editing && <button onClick={() => { setEditing(null); setForm(EMPTY); }} className="border border-line rounded-xl px-4">Annuler</button>}
          </div>
        </div>
      </div>

      {/* Liste */}
      <div>
        <h2 className="font-display font-extrabold text-xl">Mes produits ajoutés ({customs.length})</h2>
        <p className="text-xs text-slate-500 mt-1">Stockés dans ce navigateur — visibles immédiatement dans la boutique.</p>
        <div className="mt-3 space-y-3">
          {customs.length === 0 && <p className="text-sm text-slate-500 bg-white border border-dashed border-line rounded-xl p-5 text-center">Aucun produit ajouté pour l'instant.</p>}
          {customs.map((p) => (
            <div key={p.id} className="flex gap-3 bg-white border border-line rounded-xl p-3 items-center">
              <img src={p.image} alt={p.name} className="w-14 h-14 rounded-lg object-cover" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold truncate">{p.name}</p>
                <p className="text-xs text-slate-500">{p.cat} • <strong className="text-primary">{fmtMRU(p.price)}</strong> • {p.stock === "stock" ? "En stock" : "Sur commande"}</p>
              </div>
              <button onClick={() => edit(p)} className="text-xs font-semibold text-primary border border-line rounded-lg px-3 py-1.5">Modifier</button>
              <button onClick={() => remove(p.id)} className="text-xs font-semibold text-red-500 border border-line rounded-lg px-3 py-1.5">✕</button>
            </div>
          ))}
        </div>
        <a href="/boutique" className="inline-block mt-4 text-sm font-semibold text-primary hover:underline">Voir la boutique →</a>
      </div>
    </div>
  );
}
