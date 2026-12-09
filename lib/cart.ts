"use client";
import { useEffect, useState } from "react";

export type Cart = Record<string, number>; // productId -> qty
const KEY = "ecompress_shop_cart";

export function loadCart(): Cart {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Cart) : {};
  } catch { return {}; }
}
export function saveCart(c: Cart) {
  try {
    localStorage.setItem(KEY, JSON.stringify(c));
    window.dispatchEvent(new Event("ecompress-cart"));
  } catch {}
}
export function addToCart(id: string, qty = 1) {
  const c = loadCart();
  c[id] = (c[id] ?? 0) + qty;
  saveCart(c);
}
export function useCart(): [Cart, (c: Cart) => void] {
  const [cart, setCart] = useState<Cart>({});
  useEffect(() => {
    setCart(loadCart());
    const fn = () => setCart(loadCart());
    window.addEventListener("ecompress-cart", fn);
    window.addEventListener("storage", fn);
    return () => {
      window.removeEventListener("ecompress-cart", fn);
      window.removeEventListener("storage", fn);
    };
  }, []);
  return [cart, (c: Cart) => { setCart(c); saveCart(c); }];
}
export const cartCount = (c: Cart) => Object.values(c).reduce((a, b) => a + b, 0);
