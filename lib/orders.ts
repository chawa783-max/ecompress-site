import { kvGet, kvSet } from "./kv-rest";

export type OrderStatus = "nouvelle" | "preparation" | "livree" | "annulee";
export type OrderItem = { name: string; qty: number; price: number };
export type Order = {
  ref: string; date: string; name: string; phone: string;
  mode: "livraison" | "retrait"; quartier: string; fee: number;
  payment: string; txCode: string; items: OrderItem[];
  subtotal: number; total: number; status: OrderStatus;
};

const KEY = "ecompress:orders";
const MAX = 200;

export async function listOrders(): Promise<Order[]> {
  try {
    const arr = await kvGet<Order[]>(KEY);
    return Array.isArray(arr) ? arr : [];
  } catch { return []; }
}

export async function pushOrder(o: Order): Promise<void> {
  try {
    const arr = await listOrders();
    arr.unshift(o);
    await kvSet(KEY, arr.slice(0, MAX));
  } catch {}
}

export async function setOrderStatus(ref: string, status: OrderStatus): Promise<boolean> {
  try {
    const arr = await listOrders();
    const i = arr.findIndex((o) => o.ref === ref);
    if (i < 0) return false;
    arr[i].status = status;
    await kvSet(KEY, arr);
    return true;
  } catch { return false; }
}
