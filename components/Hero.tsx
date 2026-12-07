import { CONTACT } from "../lib/data";

const bars = [35, 55, 45, 70, 60, 92, 78];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-70" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[380px] bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-12 lg:pt-24 lg:pb-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-5">
            <span className="text-[11px] font-mono bg-white border border-line rounded-full px-3 py-1 text-slate-600">● {CONTACT.zones}</span>
            <span className="text-[11px] font-mono bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-full px-3 py-1">✓ audit gratuit 30 min</span>
          </div>
          <h1 className="font-display font-extrabold tracking-tight text-4xl sm:text-5xl xl:text-[3.6rem] leading-[1.05]">
            Des outils numériques <span className="text-primary">fiables et rapides</span> qui font grandir votre business.
          </h1>
          <p className="mt-5 text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
            ECOMPRESS conçoit sites web haute performance, applications de gestion et intégrations Mobile Money adaptés à vos réalités terrain. Cadrage clair, délais maîtrisés, code dont vous êtes propriétaire.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <a href="#contact" className="btn-primary bg-primary text-white font-semibold rounded-xl px-6 py-3.5 text-center">Démarrer un projet →</a>
            <a href="#expertises" className="bg-white border border-line hover:border-primary/50 font-semibold rounded-xl px-6 py-3.5 text-center">Voir nos solutions</a>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500">
            <span>✓ Devis sous <strong className="text-ink">24/48h</strong></span>
            <span>✓ <strong className="text-ink">Code 100% propriétaire</strong></span>
            <span>✓ Paiement <strong className="text-ink">Mobile Money</strong> intégré</span>
          </div>
        </div>

        {/* UI MOCKUP */}
        <div>
          <div className="bg-white rounded-2xl border border-line shadow-pop overflow-hidden">
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-line bg-slate-50">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span className="ml-3 text-xs font-mono text-slate-400">app.ecompress.dev/dashboard</span>
              <span className="ml-auto text-[10px] font-mono bg-emerald-100 text-emerald-700 rounded px-2 py-0.5">● LIVE</span>
            </div>
            <div className="p-5 grid grid-cols-3 gap-3">
              <div className="bg-soft border border-line rounded-xl p-3">
                <p className="text-[10px] font-mono text-slate-400">CHIFFRE D&apos;AFFAIRES</p>
                <p className="font-display font-extrabold text-lg">4,8 M <span className="text-xs font-medium text-slate-400">MRU</span></p>
                <p className="text-[11px] text-emerald-600 font-semibold">▲ +23 % ce mois</p>
              </div>
              <div className="bg-soft border border-line rounded-xl p-3">
                <p className="text-[10px] font-mono text-slate-400">COMMANDES</p>
                <p className="font-display font-extrabold text-lg">1 284</p>
                <p className="text-[11px] text-emerald-600 font-semibold">▲ +12 % ce mois</p>
              </div>
              <div className="bg-primary text-white rounded-xl p-3">
                <p className="text-[10px] font-mono opacity-70">STOCK CRITIQUE</p>
                <p className="font-display font-extrabold text-lg">7</p>
                <p className="text-[11px] opacity-80">articles à réassortir</p>
              </div>
              <div className="col-span-2 bg-soft border border-line rounded-xl p-3">
                <p className="text-[10px] font-mono text-slate-400 mb-2">VENTES — 7 JOURS</p>
                <div className="flex items-end gap-1.5 h-20">
                  {bars.map((h, i) => (
                    <div key={i} className={`flex-1 rounded ${i === 5 ? "bg-primary" : i === 6 ? "bg-emerald-400" : i > 3 ? "bg-blue-300" : "bg-blue-200"}`} style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
              <div className="bg-soft border border-line rounded-xl p-3">
                <p className="text-[10px] font-mono text-slate-400 mb-2">PAIEMENTS</p>
                <p className="text-xs font-semibold">◉ Bankily <span className="float-right font-mono">62%</span></p>
                <p className="text-xs font-semibold mt-1">◉ Masrvi <span className="float-right font-mono">24%</span></p>
                <p className="text-xs font-semibold mt-1">◉ Carte <span className="float-right font-mono">14%</span></p>
                <p className="mt-2 text-[10px] font-mono bg-white border border-line rounded px-2 py-1 text-slate-500">React • Node.js • API</p>
              </div>
            </div>
          </div>
          <div className="flex gap-3 mt-3">
            <div className="flex-1 bg-white border border-line rounded-xl px-4 py-3 text-xs shadow-card"><span className="font-mono text-emerald-600">✓ déployé</span> <span className="text-slate-500">il y a 2 min — Nouakchott</span></div>
            <div className="flex-1 bg-white border border-line rounded-xl px-4 py-3 text-xs shadow-card"><span className="font-mono text-primary">⚡ 0,8 s</span> <span className="text-slate-500">temps de chargement</span></div>
          </div>
        </div>
      </div>

      <div className="relative border-y border-line bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
          {[["Délais maîtrisés", "planning contractuel + suivi hebdo"], ["Code propriétaire", "sources + docs remises à la livraison"], ["Support réactif", "réponse < 24 h ouvrées"], ["Architecture sécurisée", "HTTPS • sauvegardes • rôles & accès"]].map(([t, s]) => (
            <div key={t}><p className="font-display font-extrabold text-xl">{t}</p><p className="text-xs text-slate-500 font-mono">{s}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
