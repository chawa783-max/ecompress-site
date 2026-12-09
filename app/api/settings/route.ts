import { NextResponse } from "next/server";
import { getSettings, saveSettings, sanitizeSettings } from "../../../lib/settings";
import { adminOk, dbConfigured } from "../../../lib/products-db";

export async function GET() {
  try {
    return NextResponse.json({ ok: true, settings: await getSettings(), shared: dbConfigured() });
  } catch {
    const { DEFAULT_SETTINGS } = await import("../../../lib/settings");
    return NextResponse.json({ ok: true, settings: DEFAULT_SETTINGS, shared: false });
  }
}

export async function POST(req: Request) {
  if (!adminOk(req)) return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  if (!dbConfigured()) return NextResponse.json({ error: "Base non configurée (store KV requis)." }, { status: 503 });
  const clean = sanitizeSettings(await req.json().catch(() => null));
  if (!clean) return NextResponse.json({ error: "Réglages invalides." }, { status: 400 });
  await saveSettings(clean);
  return NextResponse.json({ ok: true, settings: clean });
}
