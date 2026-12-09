import { kv } from "@vercel/kv";
import { PRODUCTS } from "./boutique";
import type { Product } from "./boutique";
export type { Product } from "./boutique";

const KEY = "ecompress:products";

/** Produits personnalisés depuis la base partagée. [] si base non configurée. */
export async function getCustomProducts(): Promise<Product[]> {
  try {
    const arr = await kv.get<Product[]>(KEY);
    return Array.isArray(arr) ? arr.filter((p) => p && p.id && p.name) : [];
  } catch {
    return [];
  }
}

export async function saveCustomProducts(list: Product[]): Promise<void> {
  await kv.set(KEY, list);
}

/** Catalogue complet : personnalisés (prioritaires) + démo. */
export async function getAllProducts(): Promise<Product[]> {
  const customs = await getCustomProducts();
  const ids = new Set(customs.map((p) => p.id));
  return [...customs, ...PRODUCTS.filter((p) => !ids.has(p.id))];
}

export function dbConfigured(): boolean {
  return !!(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);
}

export function adminOk(req: Request): boolean {
  const code = req.headers.get("x-admin-code") || "";
  return code !== "" && code === (process.env.ADMIN_CODE || "ecompress2026");
}
