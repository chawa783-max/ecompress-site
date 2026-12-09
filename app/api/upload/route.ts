import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { adminOk } from "../../../lib/products-db";

export async function POST(req: Request) {
  if (!adminOk(req)) return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  if (!process.env.BLOB_READ_WRITE_TOKEN)
    return NextResponse.json({ error: "Stockage Blob non configuré (créez le store Blob sur Vercel)." }, { status: 503 });
  try {
    const form = await req.formData();
    const file = form.get("file") as File | null;
    if (!file || file.size === 0) return NextResponse.json({ error: "Fichier vide." }, { status: 400 });
    if (file.size > 4 * 1024 * 1024) return NextResponse.json({ error: "Image trop lourde (max 4 Mo)." }, { status: 400 });
    const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z]/g, "") || "jpg";
    const blob = await put(`boutique/p-${Date.now()}.${ext}`, file, { access: "public" });
    return NextResponse.json({ ok: true, url: blob.url });
  } catch {
    return NextResponse.json({ error: "Envoi impossible." }, { status: 400 });
  }
}
