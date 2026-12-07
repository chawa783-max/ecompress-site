import { NextResponse } from "next/server";
import { Resend } from "resend";

/** Normalise l'expéditeur : accepte `Nom <email>`, `<email>`, `email` seul, avec ou sans guillemets/espaces. */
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

const TO = process.env.LEAD_TO_EMAIL ?? "chawa783@gmail.com";
const FROM = normalizeFrom(process.env.LEAD_FROM_EMAIL);

function esc(s: string): string {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, phone, email, ptype, deadline, desc } = body ?? {};
    if (!name || String(name).trim().length < 2)
      return NextResponse.json({ error: "Nom complet requis." }, { status: 400 });
    if (!phone || String(phone).trim().length < 6)
      return NextResponse.json({ error: "Téléphone / WhatsApp valide requis." }, { status: 400 });
    if (!desc || String(desc).trim().length < 10)
      return NextResponse.json({ error: "Description trop courte (10 caractères min)." }, { status: 400 });

    // Sans clé API : on journalise et le formulaire bascule sur mailto (fallback).
    if (!process.env.RESEND_API_KEY) {
      console.log("[ECOMPRESS lead — RESEND_API_KEY manquante]", { ...body, receivedAt: new Date().toISOString() });
      return NextResponse.json({ ok: true, emailSent: false });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: FROM,
      to: [TO],
      replyTo: email && String(email).includes("@") ? String(email) : undefined,
      subject: `[Devis] ${ptype} — ${name}`,
      html: `
        <h2>Nouvelle demande de devis — ECOMPRESS</h2>
        <ul>
          <li><strong>Nom :</strong> ${esc(name)}</li>
          <li><strong>Tél / WhatsApp :</strong> ${esc(phone)}</li>
          <li><strong>Email :</strong> ${esc(email || "—")}</li>
          <li><strong>Type de projet :</strong> ${esc(ptype)}</li>
          <li><strong>Délai souhaité :</strong> ${esc(deadline)}</li>
        </ul>
        <p><strong>Détail du besoin :</strong></p>
        <p>${esc(desc).replace(/\n/g, "<br>")}</p>
        <hr><p style="color:#64748b;font-size:12px">Envoyé automatiquement depuis le formulaire ecompress — répondre sous 24/48h.</p>
      `,
    });

    if (error) {
      console.error("[ECOMPRESS Resend error]", error);
      const detail =
        typeof error === "object" && error !== null && "message" in error
          ? String((error as { message: unknown }).message)
          : String(error);
      return NextResponse.json({ error: "Envoi email impossible, réessayez.", detail }, { status: 502 });
    }
    return NextResponse.json({ ok: true, emailSent: true });
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }
}
