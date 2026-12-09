"use client";
import { useEffect, useState } from "react";
import { CATS, fmtMRU, type Product, type Stock } from "../../../lib/boutique";
import type { Settings } from "../../../lib/settings";
import type { Order, OrderStatus } from "../../../lib/orders";

const EMPTY = { name: "", cat: "Accessoires", price: "", oldPrice: "", stock: "stock", desc: "", benefits: "", specs: "", image: "" };
const STATUTS: { id: OrderStatus; label: string; cls: string }[] = [
  { id: "nouvelle", label: "🆕 Nouvelle", cls: "bg-blue-100 text-primary" },
  { id: "preparation", label: "📦 En préparation", cls: "bg-amber-100 text-amber-700" },
  { id: "livree", label: "✅ Livrée", cls: "bg-emerald-100 text-emerald-700" },
  { id: "annulee", label: "❌ Annulée", cls: "bg-slate-200 text-slate-500" },
];

function code(): string {
  return sessionStorage.getItem("ecompress_admin_code") || "";
}

export default function AdminClient() {
  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState("");
  const [tab, setTab] = useState<"produits" | "commandes" | "reglages">("produits");
  const [customs, setCustoms] = useState<Product[]>([]);
  const [shared, setShared] = useState<boolean | null>(null);
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [okMsg, setOkMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  async function refreshProducts() {
    try {
      const res = await fetch("/api/products", { cache: "no-store" });
      const data = await res.json();
      setShared(data.shared ?? false);
      const all: Product[] = data.products ?? [];
      setCustoms(all.filter((p) => p.id.startsWith("p-")));
    } catch {}
  }
  async function refreshOrders() {
    try {
      const res = await fetch("/api/orders", { headers: { "x-admin-code": code() }, cache: "no-store" });
      const data = await res.json();
      if (res.ok) setOrders(data.orders ?? []);
    } catch {}
  }
  async function refreshSettings() {
    try {
      const res = await fetch("/api/settings", { cache: "no-store" });
      const data = await res.json();
      if (data.settings) setSettings(data.settings);
    } catch {}
  }

  useEffect(() => {
    if (sessionStorage.getItem("ecompress_admin") === "1") {
      setUnlocked(true);
      refreshProducts(); refreshOrders(); refreshSettings();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function login() {
    if (!pin.trim()) { setError("Entrez le code d'accès."); return; }
    sessionStorage.setItem("ecompress_admin", "1");
    sessionStorage.setItem("ecompress_admin_code", pin.trim());
    setUnlocked(true); setError("");
    refreshProducts(); refreshOrders(); refreshSettings();
  }

  function set<K extends keyof typeof EMPTY>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function fileToDataUrl(file: File, maxSize = 900): Promise<string> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const r = Math.min(1, maxSize / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * r);
        c.height = Math.round(img.height * r);
        c.getContext("2d")?.drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL("image/jpeg", 0.8));
        URL.revokeObjectURL(img.src);
      };
      img.onerror = reject;
      img.src = URL.createObjectURL(file);
    });
  }

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setUploading(true); setError("");
    try {
      set("image", await fileToDataUrl(f));
    } catch {
      setError("Image illisible.");
    } finally { setUploading(false); }
  }

  async function submit() {
    const price = Number(String(form.price).replace(/\s/g, ""));
    if (form.name.trim().length < 3) { setError("Nom du produit requis (3 caractères min)."); return; }
    if (!price || price <= 0) { setError("Prix MRU invalide."); return; }
    if (form.desc.trim().length < 10) { setError("Description requise (10 caractères min)."); return; }
    if (!form.image) { setError("Ajoutez une photo (fichier) ou collez une URL d'image."); return; }
    setError(""); setBusy(true);
    const oldPrice = Number(String(form.oldPrice).replace(/\s/g, ""));
    const payload = {
      id: editing ?? undefined,
      name: form.name.trim(), cat: form.cat, price,
      ...(oldPrice > price ? { oldPrice } : {}),
      stock: form.stock, desc: form.desc.trim(),
      benefits: form.benefits.split("\n").map((s) => s.trim()).filter(Boolean),
      specs: form.specs.split("\n").map((s) => s.trim()).filter(Boolean).map((s) => {
        const i = s.indexOf(":");
        return (i > 0 ? [s.slice(0, i).trim(), s.slice(i + 1).trim()] : ["Détail", s]) as [string, string];
      }),
      image: form.image.trim(),
    };
    try {
      const res = await fetch("/api/products", { method: "POST", headers: { "Content-Type": "application/json", "x-admin-code": code() }, body: JSON.stringify(payload) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Enregistrement impossible.");
      setOkMsg(editing ? "✅ Produit modifié (visible partout)." : "✅ Produit ajouté — visible sur tous les appareils !");
      setForm(EMPTY); setEditing(null);
      refreshProducts();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Enregistrement impossible.");
    } finally { setBusy(false); }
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

  async function remove(id: string) {
    if (!confirm("Supprimer ce produit du catalogue ?")) return;
    await fetch(`/api/products?id=${encodeURIComponent(id)}`, { method: "DELETE", headers: { "x-admin-code": code() } });
    refreshProducts();
  }

  async function setStatus(ref: string, status: OrderStatus) {
    await fetch("/api/orders", { method: "PATCH", headers: { "Content-Type": "application/json", "x-admin-code": code() }, body: JSON.stringify({ ref, status }) });
    refreshOrders();
  }

  async function saveSettings() {
    if (!settings) return;
    setError(""); setOkMsg(""); setBusy(true);
    try {
      const res = await fetch("/api/settings", { method: "POST", headers: { "Content-Type": "application/json", "x-admin-code": code() }, body: JSON.stringify(settings) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Enregistrement impossible.");
      setOkMsg("✅ Réglages enregistrés — appliqués immédiatement en boutique.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Enregistrement impossible.");
    } finally { setBusy(false); }
  }

  if (!unlocked) {
    return (
      <div className="max-w-md mx-auto bg-white border border-line rounded-2xl p-8 shadow-card text-center">
        <p className="text-4xl">🔐</p>
        <h1 className="font-display font-extrabold text-2xl mt-3">Espace boutique — accès réservé</h1>
        <p className="text-sm text-slate-500 mt-2">Entrez le code d'accès ECOMPRESS.</p>
        <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} onKeyDown={(e) => e.key === "Enter" && login()} className="mt-4 w-full border border-line rounded-lg px-4 py-2.5 text-sm text-center" placeholder="Code d'accès" />
        {error && <p className="text-sm text-red-600 font-medium mt-2">⚠ {error}</p>}
        <button onClick={login} className="btn-primary w-full mt-3 bg-ink text-white font-semibold rounded-xl px-6 py-3">Déverrouiller</button>
      </div>
    );
  }

  const input = "mt-1 w-full border border-line rounded-lg px-4 py-2.5 text-sm bg-white";
  const tabs: { id: typeof tab; label: string; badge?: number }[] = [
    { id: "produits", label: "📦 Produits" },
    { id: "commandes", label: "🧾 Commandes", badge: orders.filter((o) => o.status === "nouvelle").length || undefined },
    { id: "reglages", label: "⚙️ Réglages" },
  ];

  return (
    <div>
      {shared === false && (
        <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 text-sm mb-5">
          ⚠️ <strong>Base partagée non configurée.</strong> Vercel → <strong>Storage → KV + Blob</strong> connectés au projet, puis rechargez.
        </div>
      )}
      <div className="flex gap-2 mb-6">
        {tabs.map((t) => (
          <button key={t.id} onClick={() => { setTab(t.id); if (t.id === "commandes") refreshOrders(); }} className={`rounded-full px-5 py-2 text-sm font-semibold ${tab === t.id ? "bg-ink text-white" : "bg-white border border-line hover:border-primary"}`}>
            {t.label}{t.badge ? <span className="ml-1.5 bg-red-500 text-white rounded-full px-2 text-xs">{t.badge}</span> : null}
          </button>
        ))}
      </div>

      {tab === "produits" && (
        <div className="grid lg:grid-cols-2 gap-6">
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
              <div><label className="text-sm font-semibold">Description (bénéfices) *</label><textarea value={form.desc} onChange={(e) => set("desc", e.target.value)} rows={3} className={input} /></div>
              <div><label className="text-sm font-semibold">Atouts (un par ligne)</label><textarea value={form.benefits} onChange={(e) => set("benefits", e.target.value)} rows={2} className={input} /></div>
              <div><label className="text-sm font-semibold">Caractéristiques (Clé: valeur, une par ligne)</label><textarea value={form.specs} onChange={(e) => set("specs", e.target.value)} rows={2} className={input} /></div>
              <div>
                <label className="text-sm font-semibold">Photo *</label>
                <div className="flex gap-3 items-start mt-1">
                  {form.image ? <img src={form.image} alt="Aperçu" className="w-20 h-20 rounded-xl object-cover border border-line" /> : <div className="w-20 h-20 rounded-xl bg-soft border border-dashed border-line grid place-items-center text-2xl">📷</div>}
                  <div className="flex-1 space-y-2">
                    <label className="block text-sm bg-soft border border-line rounded-lg px-4 py-2.5 text-center cursor-pointer hover:border-primary">{uploading ? "Envoi…" : "📁 Choisir un fichier"}<input type="file" accept="image/*" className="hidden" onChange={onFile} disabled={uploading} /></label>
                    <input value={form.image.startsWith("blob:") || form.image.startsWith("data:") ? "" : form.image} onChange={(e) => set("image", e.target.value)} className={input} placeholder="…ou coller une URL d'image" />
                  </div>
                </div>
              </div>
              {error && <p className="text-sm text-red-600 font-medium">⚠ {error}</p>}
              {okMsg && <p className="text-sm text-emerald-700 font-semibold">{okMsg}</p>}
              <div className="flex gap-2">
                <button onClick={submit} disabled={busy} className="btn-primary flex-1 bg-primary text-white font-semibold rounded-xl px-6 py-3 disabled:opacity-60">{busy ? "…" : editing ? "Enregistrer" : "＋ Ajouter en 1 clic"}</button>
                {editing && <button onClick={() => { setEditing(null); setForm(EMPTY); }} className="border border-line rounded-xl px-4">Annuler</button>}
              </div>
            </div>
          </div>
          <div>
            <h2 className="font-display font-extrabold text-xl">Mes produits ajoutés ({customs.length})</h2>
            <div className="mt-3 space-y-3">
              {customs.length === 0 && <p className="text-sm text-slate-500 bg-white border border-dashed border-line rounded-xl p-5 text-center">Aucun produit ajouté pour l'instant.</p>}
              {customs.map((p) => (
                <div key={p.id} className="flex gap-3 bg-white border border-line rounded-xl p-3 items-center">
                  <img src={p.image} alt={p.name} className="w-14 h-14 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold truncate">{p.name}</p>
                    <p className="text-xs text-slate-500">{p.cat} • <strong className="text-primary">{fmtMRU(p.price)}</strong></p>
                  </div>
                  <button onClick={() => edit(p)} className="text-xs font-semibold text-primary border border-line rounded-lg px-3 py-1.5">Modifier</button>
                  <button onClick={() => remove(p.id)} className="text-xs font-semibold text-red-500 border border-line rounded-lg px-3 py-1.5">✕</button>
                </div>
              ))}
            </div>
            <a href="/boutique" className="inline-block mt-4 text-sm font-semibold text-primary hover:underline">Voir la boutique →</a>
          </div>
        </div>
      )}

      {tab === "commandes" && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-extrabold text-xl">Commandes reçues ({orders.length})</h2>
            <button onClick={refreshOrders} className="text-sm border border-line bg-white rounded-lg px-4 py-2 hover:border-primary">↻ Actualiser</button>
          </div>
          {orders.length === 0 && <p className="text-sm text-slate-500 bg-white border border-dashed border-line rounded-xl p-6 text-center">Aucune commande pour l'instant. Elles apparaîtront ici automatiquement.</p>}
          <div className="space-y-3">
            {orders.map((o) => {
              const st = STATUTS.find((s) => s.id === o.status);
              const open = expanded === o.ref;
              return (
                <div key={o.ref} className="bg-white border border-line rounded-xl p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-bold">{o.ref}</span>
                    <span className={`text-xs font-mono rounded-full px-2.5 py-1 ${st?.cls}`}>{st?.label}</span>
                    <span className="text-sm ml-auto"><strong>{o.name}</strong> • {fmtMRU(o.total)}</span>
                    <button onClick={() => setExpanded(open ? null : o.ref)} className="text-xs font-semibold text-primary border border-line rounded-lg px-3 py-1.5">{open ? "Masquer" : "Détail"}</button>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{new Date(o.date).toLocaleString("fr-FR")} • {o.mode === "retrait" ? "Retrait" : o.quartier} • {o.payment}</p>
                  {open && (
                    <div className="mt-3 text-sm border-t border-line pt-3 space-y-1">
                      <p>📞 <a className="font-semibold text-primary" href={`tel:+${o.phone}`}>{o.phone}</a></p>
                      {o.items.map((i, k) => <p key={k}>• {i.name} × {i.qty} = <strong>{fmtMRU(i.price * i.qty)}</strong></p>)}
                      <p>Sous-total : {fmtMRU(o.subtotal)} • Livraison : {fmtMRU(o.fee)}</p>
                      {o.txCode && <p>Code transaction : <strong className="font-mono">{o.txCode}</strong></p>}
                      <div className="flex flex-wrap gap-2 pt-2">
                        <select value={o.status} onChange={(e) => setStatus(o.ref, e.target.value as OrderStatus)} className="border border-line rounded-lg px-3 py-1.5 text-sm bg-white">
                          {STATUTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                        </select>
                        <a href={`https://wa.me/${o.phone}?text=${encodeURIComponent(`Bonjour ${o.name}, votre commande ${o.ref} (${fmtMRU(o.total)}) : `)}`} target="_blank" rel="noopener" className="text-xs font-semibold bg-emerald-500 text-white rounded-lg px-3 py-1.5">💬 WhatsApp client</a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === "reglages" && (
        <div className="max-w-2xl bg-white border border-line rounded-2xl p-6 shadow-card">
          <h2 className="font-display font-extrabold text-xl">Réglages boutique</h2>
          {!settings ? <p className="text-sm text-slate-500 mt-3">Chargement…</p> : (
            <div className="mt-4 space-y-4">
              <div>
                <p className="text-sm font-semibold mb-2">📱 Numéros marchands Mobile Money</p>
                <div className="grid grid-cols-2 gap-3">
                  {(["bankily", "masrvi", "sedad", "click"] as const).map((k) => (
                    <div key={k}><label className="text-xs font-mono text-slate-500 capitalize">{k}</label>
                      <input value={settings.merchants[k]} onChange={(e) => setSettings({ ...settings, merchants: { ...settings.merchants, [k]: e.target.value } })} className={input} inputMode="numeric" /></div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-sm font-semibold">Livraison centre (MRU)</label><input value={settings.feeCentre} onChange={(e) => setSettings({ ...settings, feeCentre: Number(e.target.value) })} inputMode="numeric" className={input} /></div>
                <div><label className="text-sm font-semibold">Livraison périphérie (MRU)</label><input value={settings.feePeri} onChange={(e) => setSettings({ ...settings, feePeri: Number(e.target.value) })} inputMode="numeric" className={input} /></div>
              </div>
              <div><label className="text-sm font-semibold">📢 Bandeau d'annonce (vide = masqué)</label><input value={settings.announcement} onChange={(e) => setSettings({ ...settings, announcement: e.target.value })} className={input} placeholder="Ex. Livraison gratuite ce week-end !" /></div>
              {error && <p className="text-sm text-red-600 font-medium">⚠ {error}</p>}
              {okMsg && <p className="text-sm text-emerald-700 font-semibold">{okMsg}</p>}
              <button onClick={saveSettings} disabled={busy} className="btn-primary bg-primary text-white font-semibold rounded-xl px-6 py-3 disabled:opacity-60">{busy ? "…" : "💾 Enregistrer les réglages"}</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
