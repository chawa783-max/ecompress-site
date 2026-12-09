import { NextResponse } from "next/server";
import { getAllProducts, getCustomProducts, saveCustomProducts, dbConfigured, adminOk, type Product } from "../../../lib/products-db";

export async function GET() {
  try {
    const products = await getAllProducts();
    return NextResponse.json({ ok: true, products, shared: dbConfigured() });
  } catch {
    const { PRODUCTS } = await import("../../../lib/boutique");
    return NextResponse.json({ ok: true, products: PRODUCTS, shared: false });
  }
}

export async function POST(req: Request) {
  if (!adminOk(req)) return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  if (!dbConfigured()) return NextResponse.json({ error: "Base non configurée (créez le store KV sur Vercel)." }, { status: 503 });
  try {
    const p = (await req.json()) as Product;
    if (!p.name || p.name.trim().length < 3) return NextResponse.json({ error: "Nom requis." }, { status: 400 });
    if (!p.price || p.price <= 0) return NextResponse.json({ error: "Prix invalide." }, { status: 400 });
    if (!p.image) return NextResponse.json({ error: "Photo requise." }, { status: 400 });
    const list = await getCustomProducts();
    const id = p.id || ("p-" + Date.now().toString(36));
    const idx = list.findIndex((x) => x.id === id);
    const item: Product = { ...p, id, name: p.name.trim() };
    if (idx >= 0) list[idx] = item; else list.push(item);
    await saveCustomProducts(list);
    return NextResponse.json({ ok: true, product: item });
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  if (!adminOk(req)) return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  if (!dbConfigured()) return NextResponse.json({ error: "Base non configurée." }, { status: 503 });
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    const list = (await getCustomProducts()).filter((x) => x.id !== id);
    await saveCustomProducts(list);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }
}
