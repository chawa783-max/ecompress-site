import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, phone, desc } = body ?? {};
    if (!name || String(name).trim().length < 2)
      return NextResponse.json({ error: "Nom complet requis." }, { status: 400 });
    if (!phone || String(phone).trim().length < 6)
      return NextResponse.json({ error: "Téléphone / WhatsApp valide requis." }, { status: 400 });
    if (!desc || String(desc).trim().length < 10)
      return NextResponse.json({ error: "Description trop courte (10 caractères min)." }, { status: 400 });

    // TODO: brancher ici Resend / Nodemailer / WhatsApp Cloud API / CRM.
    console.log("[ECOMPRESS lead]", { ...body, receivedAt: new Date().toISOString() });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }
}
