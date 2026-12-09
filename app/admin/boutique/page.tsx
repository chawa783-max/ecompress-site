import type { Metadata } from "next";
import AdminClient from "./AdminClient";

export const metadata: Metadata = {
  title: "Admin Boutique — ECOMPRESS",
  description: "Ajouter des produits à la boutique.",
};

export default function AdminBoutiquePage() {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <p className="font-mono text-xs text-slate-400">ECOMPRESS — ESPACE RÉSERVÉ</p>
      <h1 className="font-display font-extrabold text-3xl mt-1 mb-6">Gérer les produits</h1>
      <AdminClient />
    </main>
  );
}
