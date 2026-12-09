"use client";
import { useState } from "react";
import Image from "next/image";

const LINKS = [
  ["Expertises", "/#expertises"],
  ["Méthode", "/#methode"],
  ["Réalisations", "/realisations"],
  ["Services", "/services"],
  ["Équipe", "/#equipe"],
  ["Boutique", "/boutique"],
  ["FAQ", "/#faq"],
  ["Contact", "/contact"],
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <a href="/" className="flex items-center gap-2 font-display font-extrabold text-lg tracking-tight" onClick={() => setOpen(false)}>
          <Image src="/logo.png" alt="ECOMPRESS" width={32} height={32} className="rounded-lg" />
          ECOMPRESS
          <span className="hidden sm:inline font-mono text-[10px] font-medium bg-slate-100 border border-line rounded px-1.5 py-0.5 text-slate-500">SARLU</span>
        </a>
        {/* Navigation desktop / grande tablette paysage */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-7 text-sm font-medium text-slate-600">
          {LINKS.map(([label, href]) => (
            <a key={href + label} href={href} className="hover:text-primary whitespace-nowrap">{label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <span className="hidden xl:inline-flex items-center gap-1.5 text-xs font-mono bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full px-3 py-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> dispo • 2 slots ce mois
          </span>
          <a href="/contact" className="btn-primary bg-primary text-white text-sm font-semibold rounded-lg px-3 sm:px-4 py-2.5 whitespace-nowrap">Démarrer un projet</a>
          {/* Hamburger mobile + tablette */}
          <button
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden w-10 h-10 grid place-items-center rounded-lg border border-line bg-white"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
          >
            <span className="relative block w-5 h-5">
              <span className={`absolute left-0 top-1 block w-5 h-0.5 bg-ink rounded transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`absolute left-0 top-[9px] block w-5 h-0.5 bg-ink rounded transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 top-[17px] block w-5 h-0.5 bg-ink rounded transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>
      {/* Panneau mobile */}
      {open && (
        <nav className="lg:hidden border-t border-line bg-white/95 backdrop-blur px-4 py-3 max-h-[70vh] overflow-y-auto">
          {LINKS.map(([label, href]) => (
            <a
              key={href + label}
              href={href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between py-3 border-b border-line last:border-0 font-medium text-slate-700 active:text-primary"
            >
              {label}<span className="text-slate-300">→</span>
            </a>
          ))}
          <a
            href="/contact"
            onClick={() => setOpen(false)}
            className="block text-center mt-2 bg-emerald-500 text-white font-semibold rounded-xl px-4 py-3"
          >
            💬 WhatsApp direct
          </a>
        </nav>
      )}
    </header>
  );
}
