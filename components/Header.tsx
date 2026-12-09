import Image from "next/image";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <a href="/" className="flex items-center gap-2 font-display font-extrabold text-lg tracking-tight">
          <Image src="/logo.png" alt="ECOMPRESS" width={32} height={32} className="rounded-lg" />
          ECOMPRESS
          <span className="hidden sm:inline font-mono text-[10px] font-medium bg-slate-100 border border-line rounded px-1.5 py-0.5 text-slate-500">SARLU</span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
          <a href="/#expertises" className="hover:text-primary">Expertises</a>
          <a href="/#methode" className="hover:text-primary">Méthode</a>
          <a href="/realisations" className="hover:text-primary">Réalisations</a>
          <a href="/services" className="hover:text-primary">Services</a>
          <a href="/#equipe" className="hover:text-primary">Équipe</a>
          <a href="/boutique" className="hover:text-primary">Boutique</a>
          <a href="/#faq" className="hover:text-primary">FAQ</a>
          <a href="/contact" className="hover:text-primary">Contact</a>
        </nav>
        <div className="flex items-center gap-2">
          <span className="hidden lg:inline-flex items-center gap-1.5 text-xs font-mono bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full px-3 py-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> dispo • 2 slots ce mois
          </span>
          <a href="/contact" className="btn-primary bg-primary text-white text-sm font-semibold rounded-lg px-4 py-2.5">Démarrer un projet</a>
        </div>
      </div>
    </header>
  );
}
