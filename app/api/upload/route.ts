import { NextResponse } from "next/server";

// Stockage Blob désactivé : les photos produits sont stockées réduites
// (dataURL) directement dans la base partagée. Aucun module externe requis.
export async function POST() {
  return NextResponse.json(
    { error: "Envoi de fichier désactivé : la photo est intégrée au produit." },
    { status: 410 }
  );
}
