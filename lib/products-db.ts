import { kvConfigured } from "./kv-rest";
import { PRODUCTS } from "./boutique";
import type { Product } from "./boutique";
export type { Product } from "./boutique";

import { kvGet, kvSet } from "./kv-rest";

const KEY = "ecompress:products";

/** Produits personnalisés depuis la base partagée. [] si base non configurée. */
export async function getCustomProducts(): Promise<Product[]> {
  const arr = await kvGet<Product[]>(KEY);
  return Array.isArray(arr) ? arr.filter((p) => p && p.id && p.name) : [];
}

export async function saveCustomProducts(list: Product[]): Promise<boolean> {
  return kvSet(KEY, list);
}

/** Catalogue complet : personnalisés (prioritaires) + démo. */
export async function getAllProducts(): Promise<Product[]> {
  const customs = await getCustomProducts();
  const ids = new Set(customs.map((p) => p.id));
  return [...customs, ...PRODUCTS.filter((p) => !ids.has(p.id))];
}

export function dbConfigured(): boolean {
  return kvConfigured();
}

export function adminOk(req: Request): boolean {
  const code = req.headers.get("x-admin-code") || "";
  return code !== "" && code === (process.env.ADMIN_CODE || "ecompress2026");
}
