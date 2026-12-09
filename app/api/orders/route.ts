import { NextResponse } from "next/server";
import { listOrders, setOrderStatus, type OrderStatus } from "../../../lib/orders";
import { adminOk, dbConfigured } from "../../../lib/products-db";

export async function GET(req: Request) {
  if (!adminOk(req)) return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  if (!dbConfigured()) return NextResponse.json({ error: "Base non configurée." }, { status: 503 });
  return NextResponse.json({ ok: true, orders: await listOrders() });
}

export async function PATCH(req: Request) {
  if (!adminOk(req)) return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  if (!dbConfigured()) return NextResponse.json({ error: "Base non configurée." }, { status: 503 });
  const b = await req.json().catch(() => null);
  const okStates: OrderStatus[] = ["nouvelle", "preparation", "livree", "annulee"];
  if (!b?.ref || !okStates.includes(b.status)) return NextResponse.json({ error: "Statut invalide." }, { status: 400 });
  const done = await setOrderStatus(b.ref, b.status);
  return NextResponse.json({ ok: done });
}
