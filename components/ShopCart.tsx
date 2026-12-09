"use client";
import { useEffect, useMemo, useState } from "react";
import { PRODUCTS, QUARTIERS, PAYMENTS, MERCHANT, fmtMRU, validPhone } from "../lib/boutique";
import { DEFAULT_SETTINGS, type Settings } from "../lib/settings";
import { useCart, saveCart, cartCount } from "../lib/cart";
import { CONTACT } from "../lib/data";

type Mode = "livraison" | "retrait";

export default function ShopCart({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [cart, setCart] = useCart();
  const [step, setStep] = useState<"cart" | "form" | "done">("cart");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [mode, setMode] = useState<Mode>("livraison");
  const [quartier, setQuartier] = useState(QUARTIERS[0].name);
  const [payment, setPayment] = useState<string>("cash");
  const [txCode, setTxCode] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [ref, setRef] = useState("");
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  useEffect(() => {
    fetch("/api/settings", { cache: "no-store" }).then((r) => r.json()).then((data) => {
      if (data.settings) setSettings(data.settings);
    }).catch(() => {});
  }, []);

  const items = PRODUCTS.filter((p) => cart[p.id]);
  const subtotal = items.reduce((s, p) => s + p.price * (cart[p.id] ?? 0), 0);
  const zone = QUARTIERS.find((q) => q.name === quartier)?.zone;
  const fee = mode === "retrait" ? 0 : zone === "périphérie" ? settings.feePeri : settings.feeCentre;
  const total = subtotal + fee;
  const payLabel = PAYMENTS.find((p) => p.id === payment)?.label ?? payment;
  const needTx = payment !== "cash";
  const merchant = payment !== "cash" ? (settings.merchants[payment as keyof Settings["merchants"]] || MERCHANT[payment as keyof typeof MERCHANT]) : "";

  const orderLines = useMemo(
    () => items.map((p) => ({ name: p.name, qty: cart[p.id] ?? 0, price: p.price })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [JSON.stringify(cart)]
  );

  function setQty(id: string, qty: number) {
    const c = { ...cart };
    if (qty <= 0) delete c[id]; else c[id] = qty;
    setCart(c); saveCart(c);
  }
  function clear() { setCart({}); saveCart({}); }

  async function confirm() {
    const cleanPhone = validPhone(phone);
    if (items.length === 0) { setError("Votre panier est vide."); return; }
    if (name.trim().length < 2) { setError("Indiquez votre nom complet."); return; }
    if (!cleanPhone) { setError("Numéro invalide : 8 chiffres, ex. 33 77 01 56 (préfixe +222 accepté)."); return; }
    if (needTx && txCode.trim().length < 4) { setError("Collez le code de transaction Mobile Money (min. 4 caractères)."); return; }
    setError(""); setSending(true);
    const orderRef = "EC-" + Date.now().toString(36).toUpperCase().slice(-6);
    setRef(orderRef);
    const payload = {
      ref: orderRef, name: name.trim(), phone: cleanPhone,
      mode, quartier: mode === "livraison" ? quartier : "",
      fee, payment: payLabel, txCode: needTx ? txCode.trim() : "",
      items: orderLines, subtotal, total,
    };
    try {
      await fetch("/api/order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    } catch {}
    try { localStorage.setItem("ecompress_order", JSON.stringify({ ...payload, date: new Date().toISOString() })); } catch {}
    clear();
    setSending(false);
    setStep("done");
  }

  function followWhatsApp() {
    const lines = orderLines.map((i) => `• ${i.name} x${i.qty} = ${fmtMRU(i.price * i.qty)}`).join("\n");
    const msg = encodeURIComponent(
      `Bonjour ECOMPRESS, suivi de commande ${ref} :\n\n${lines}\nSous-total : ${fmtMRU(subtotal)}\nLivraison : ${mode === "retrait" ? "Retrait gratuit" : quartier + " (" + fmtMRU(fee) + ")"}\nTotal : ${fmtMRU(total)}\nPaiement : ${payLabel}\n\n— ${name} (${phone})`
    );
    window.open(`https://wa.me/${CONTACT.waNumber}?text=${msg}`, "_blank");
  }

  function close() { onClose(); setTimeout(() => setStep("cart"), 300); }

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-ink/50" onClick={close} />
      <aside className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl flex flex-col">
        <div className="flex items-center justify-between p-5 border-b border-line">
          <h2 className="font-display font-extrabold text-xl">
            {step === "cart" && `🛒 Panier (${cartCount(cart)})`}
            {step === "form" && "📝 Votre commande"}
            {step === "done" && "✅ Commande envoyée"}
          </h2>
          <button onClick={close} className="text-3xl text-slate-400 hover:text-ink leading-none">×</button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {step === "cart" && (
            items.length === 0 ? (
              <p className="text-sm text-slate-500">Votre panier est vide. Découvrez le catalogue !</p>
            ) : (
              <>
                <ul className="space-y-3">
                  {items.map((p) => (
                    <li key={p.id} className="flex gap-3 bg-soft border border-line rounded-xl p-3">
                      <img src={p.image} alt={p.name} className="w-16 h-16 rounded-lg object-cover" loading="lazy" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">{p.name}</p>
                        <p className="text-sm font-bold text-primary">{fmtMRU(p.price)}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <button onClick={() => setQty(p.id, (cart[p.id] ?? 1) - 1)} className="w-7 h-7 rounded-full bg-white border border-line font-bold">−</button>
                          <span className="font-mono text-sm w-6 text-center">{cart[p.id]}</span>
                          <button onClick={() => setQty(p.id, (cart[p.id] ?? 0) + 1)} className="w-7 h-7 rounded-full bg-white border border-line font-bold">+</button>
                        </div>
                      </div>
                      <p className="text-sm font-bold">{fmtMRU(p.price * (cart[p.id] ?? 0))}</p>
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between mt-4 font-display font-extrabold text-lg">
                  <span>Sous-total</span><span className="text-primary">{fmtMRU(subtotal)}</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">+ frais de livraison calculés à l'étape suivante.</p>
                <button onClick={() => { setError(""); setStep("form"); }} className="btn-primary w-full mt-4 bg-primary text-white font-semibold rounded-xl px-6 py-3.5">Continuer ma commande →</button>
              </>
            )
          )}

          {step === "form" && (
            <div className="space-y-4">
              <div><label className="text-sm font-semibold" htmlFor="o-name">Nom complet *</label><input id="o-name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full border border-line rounded-lg px-4 py-2.5 text-sm" placeholder="Ex. Aïcha Diallo" /></div>
              <div><label className="text-sm font-semibold" htmlFor="o-phone">Téléphone / WhatsApp (+222) *</label><input id="o-phone" value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" className="mt-1 w-full border border-line rounded-lg px-4 py-2.5 text-sm" placeholder="Ex. 33770156" /></div>

              <div>
                <span className="text-sm font-semibold">Livraison *</span>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <label className="cursor-pointer"><input type="radio" className="peer hidden" checked={mode === "livraison"} onChange={() => setMode("livraison")} /><span className="block text-center text-sm border border-line rounded-lg px-2 py-2.5 peer-checked:border-primary peer-checked:bg-blue-50 peer-checked:text-primary font-medium">🛵 Livraison</span></label>
                  <label className="cursor-pointer"><input type="radio" className="peer hidden" checked={mode === "retrait"} onChange={() => setMode("retrait")} /><span className="block text-center text-sm border border-line rounded-lg px-2 py-2.5 peer-checked:border-primary peer-checked:bg-blue-50 peer-checked:text-primary font-medium">🏪 Retrait gratuit</span></label>
                </div>
                {mode === "livraison" && (
                  <select value={quartier} onChange={(e) => setQuartier(e.target.value)} className="mt-2 w-full border border-line rounded-lg px-4 py-2.5 text-sm bg-white">
                    {QUARTIERS.map((q) => <option key={q.name} value={q.name}>{q.name} — {fmtMRU(q.fee)} ({q.zone})</option>)}
                  </select>
                )}
              </div>

              <div>
                <span className="text-sm font-semibold">Paiement *</span>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {PAYMENTS.map((p) => (
                    <label key={p.id} className="cursor-pointer"><input type="radio" className="peer hidden" checked={payment === p.id} onChange={() => setPayment(p.id)} /><span className="block text-center text-sm border border-line rounded-lg px-2 py-2.5 peer-checked:border-primary peer-checked:bg-blue-50 peer-checked:text-primary font-medium">{p.icon} {p.label}</span></label>
                  ))}
                </div>
                {needTx ? (
                  <div className="mt-2 bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm">
                    <p>Transférez <strong>{fmtMRU(total)}</strong> au <strong>{merchant}</strong> ({payLabel}), puis collez le code :</p>
                    <input value={txCode} onChange={(e) => setTxCode(e.target.value)} className="mt-2 w-full border border-line rounded-lg px-4 py-2.5 text-sm bg-white" placeholder="Code de transaction" />
                  </div>
                ) : (
                  <p className="mt-2 text-xs text-slate-500">💵 Préparez {fmtMRU(total)} en espèces à la réception.</p>
                )}
              </div>

              <div className="bg-soft border border-line rounded-xl p-4 text-sm space-y-1">
                <p className="flex justify-between"><span>Sous-total</span><span>{fmtMRU(subtotal)}</span></p>
                <p className="flex justify-between"><span>Livraison</span><span>{mode === "retrait" ? "Gratuite" : fmtMRU(fee)}</span></p>
                <p className="flex justify-between font-display font-extrabold text-base"><span>Total</span><span className="text-primary">{fmtMRU(total)}</span></p>
              </div>

              {error && <p className="text-sm text-red-600 font-medium">⚠ {error}</p>}
              <div className="flex gap-2">
                <button onClick={() => setStep("cart")} className="border border-line font-semibold rounded-xl px-4 py-3.5">←</button>
                <button onClick={confirm} disabled={sending} className="btn-primary flex-1 bg-primary text-white font-semibold rounded-xl px-6 py-3.5 disabled:opacity-60">{sending ? "Envoi…" : `Confirmer • ${fmtMRU(total)}`}</button>
              </div>
            </div>
          )}

          {step === "done" && (
            <div className="text-center py-6">
              <p className="text-5xl">🎉</p>
              <h3 className="font-display font-extrabold text-2xl mt-3">Merci {name.split(" ")[0]} !</h3>
              <p className="text-sm text-slate-600 mt-2">Commande <strong className="font-mono">{ref}</strong> bien reçue.</p>
              <div className="bg-soft border border-line rounded-xl p-4 text-sm text-left mt-4 space-y-1">
                {orderLines.map((i) => <p key={i.name} className="flex justify-between"><span>{i.name} × {i.qty}</span><span className="font-semibold">{fmtMRU(i.price * i.qty)}</span></p>)}
                <p className="flex justify-between"><span>Livraison</span><span>{mode === "retrait" ? "Retrait gratuit" : `${quartier} (${fmtMRU(fee)})`}</span></p>
                <p className="flex justify-between"><span>Paiement</span><span>{payLabel}</span></p>
                <p className="flex justify-between font-extrabold text-base border-t border-line pt-2"><span>Total</span><span className="text-primary">{fmtMRU(total)}</span></p>
              </div>
              <p className="text-xs text-slate-500 mt-3">Livraison express 24h à Nouakchott (jours ouvrés). Nous vous appelons avant de partir.</p>
              <button onClick={followWhatsApp} className="w-full mt-4 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl px-6 py-3.5">💬 Suivre ma commande sur WhatsApp</button>
              <button onClick={close} className="w-full mt-2 text-sm text-slate-500 hover:text-ink py-2">Continuer mes achats</button>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
