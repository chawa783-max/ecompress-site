import { NextResponse } from "next/server";
import { Resend } from "resend";

const TO = process.env.LEAD_TO_EMAIL ?? "chawa783@gmail.com";

function normalizeFrom(raw: string | undefined): string {
  const fallback = "ECOMPRESS <onboarding@resend.dev>";
  const v = (raw ?? "").trim().replace(/^["'«»]+|["'«»]+$/g, "").trim();
  if (!v) return fallback;
  const m = v.match(/^(.*?)<\s*([^<>\s,;]+@[^<>\s,;]+)\s*>$/);
  if (m) {
    const name = m[1].trim().replace(/^["'«»]+|["'«»]+$/g, "") || "ECOMPRESS";
    return `${name} <${m[2].trim()}>`;
  }
  const email = v.match(/([^\s<>,;]+@[^\s<>,;]+)/)?.[1];
  if (email) return `ECOMPRESS <${email}>`;
  return fallback;
}
const FROM = normalizeFrom(process.env.LEAD_FROM_EMAIL);

const esc = (s: unknown) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const fmt = (n: number) => Number(n || 0).toLocaleString("fr-FR") + " MRU";

type Item = { name: string; qty: number; price: number };

export async function POST(req: Request) {
  try {
    const b = await req.json();
    const { ref, name, phone, mode, quartier, fee, payment, txCode, items, subtotal, total } = b ?? {};
    if (!ref || !name || String(name).trim().length < 2)
      return NextResponse.json({ error: "Nom requis." }, { status: 400 });
    if (!phone || !/^222\d{8}$/.test(String(phone).replace(/[\s.-]/g, "")))
      return NextResponse.json({ error: "Téléphone +222 invalide." }, { status: 400 });
    if (!Array.isArray(items) || items.length === 0)
      return NextResponse.json({ error: "Panier vide." }, { status: 400 });

    const rows = (items as Item[])
      .map((i) => `<tr><td>${esc(i.name)}</td><td style="text-align:center">${i.qty}</td><td style="text-align:right">${fmt(i.price * i.qty)}</td></tr>`)
      .join("");

    try {
      const { pushOrder } = await import("../../../lib/orders");
      await pushOrder({ ref, name: String(name).trim(), phone: String(phone), mode, quartier: String(quartier || ""), fee: Number(fee) || 0, payment: String(payment), txCode: String(txCode || ""), items, subtotal: Number(subtotal) || 0, total: Number(total) || 0, status: "nouvelle", date: new Date().toISOString() });
    } catch {}

    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: FROM,
        to: [TO],
        subject: `Commande ${ref} — ${name} (${fmt(total)})`,
        html: `<h2>Nouvelle commande boutique — ${esc(ref)}</h2>
          <ul><li><strong>Client :</strong> ${esc(name)}</li>
          <li><strong>Tél :</strong> ${esc(phone)}</li>
          <li><strong>Mode :</strong> ${mode === "retrait" ? "Retrait en agence (gratuit)" : `Livraison — ${esc(quartier)}`}</li>
          <li><strong>Paiement :</strong> ${esc(payment)}${txCode ? ` — code : ${esc(txCode)}` : ""}</li></ul>
          <table border="1" cellpadding="6" cellspacing="0" style="border-collapse:collapse">
          <tr><th>Produit</th><th>Qté</th><th>Total</th></tr>${rows}</table>
          <p>Sous-total : ${fmt(subtotal)}<br>Livraison : ${mode === "retrait" ? "Gratuite" : fmt(fee)}<br><strong>Total : ${fmt(total)}</strong></p>`,
      }).catch((e) => console.error("[ECOMPRESS order email]", e));
    } else {
      console.log("[ECOMPRESS order — sans clé Resend]", b);
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }
}
