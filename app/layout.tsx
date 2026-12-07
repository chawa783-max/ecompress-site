import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ECOMPRESS SARLU — Développement Web & Solutions Numériques | Bamako, Nouakchott",
  description:
    "ECOMPRESS SARLU : partenaire technologique agile pour PME, startups et institutions. Sites haute performance, apps de gestion, intégration Mobile Money, maintenance. Devis sous 24/48h.",
  openGraph: {
    title: "ECOMPRESS SARLU — Des outils numériques fiables qui font grandir votre business",
    description: "Sites vitrines, e-commerce, SaaS métier, intégration Mobile Money & API, maintenance. Audit gratuit.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "ECOMPRESS SARLU",
              description: "Développement web et solutions numériques sur mesure pour PME, startups et institutions en Afrique de l'Ouest.",
              areaServed: ["Mali", "Mauritanie", "Afrique de l'Ouest"],
              email: "chawa783@gmail.com",
            }),
          }}
        />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
