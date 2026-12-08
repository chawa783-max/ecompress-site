"use client";
import { useState } from "react";
import { CONTACT, DEADLINES, PROJECT_TYPES, type ProjectType } from "../lib/data";

const icons: Record<ProjectType, string> = {
  "Site vitrine": "🌐", "E-commerce / Réservation": "🛒", "App de gestion / SaaS": "📊",
  "API / Paiement / Cloud": "🔌", "Refonte / Maintenance / SEO": "🛠️", "Autre / Conseil": "💡",
};

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [ptype, setPtype] = useState<ProjectType>("Site vitrine");
  const [deadline, setDeadline] = useState(DEADLINES[1]);
  const [desc, setDesc] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [sending, setSending] = useState(false);


  function validate(): string {
    if (name.trim().length < 2) return "Veuillez indiquer votre nom complet.";
    if (phone.trim().length < 6) return "Veuillez indiquer un numéro de téléphone / WhatsApp valide.";
    if (desc.trim().length < 10) return "Décrivez votre besoin en quelques mots (10 caractères minimum).";
    return "";
  }
  function payload() { return { name: name.trim(), phone: phone.trim(), email: email.trim(), ptype, deadline, desc: desc.trim() }; }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const err = validate();
    setError(err); setSuccess("");
    if (err) return;
    setSending(true);
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload()) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Envoi impossible.");
      try { localStorage.setItem("ecompress_lead", JSON.stringify({ ...payload(), date: new Date().toISOString() })); } catch {}
      if (data.emailSent) {
        setSuccess(`Merci ${name.trim()} ! Votre demande a bien été envoyée par email à notre équipe — nous revenons vers vous sous 24/48h. Pour une réponse plus rapide, utilisez aussi « Envoyer via WhatsApp ».`);
        setName(""); setPhone(""); setEmail(""); setDesc("");
      } else {
        const subject = encodeURIComponent(`[Devis] ${ptype} — ${name.trim()}`);
        const body = encodeURIComponent(`Bonjour ECOMPRESS,\n\nNom : ${name}\nTél : ${phone}\nEmail : ${email || "—"}\nProjet : ${ptype}\nDélai : ${deadline}\n\nDétail :\n${desc}`);
        window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
        setSuccess(`Merci ${name.trim()} ! Votre demande est prête — votre messagerie s'ouvre pour l'envoyer à ${CONTACT.email}. Pour une réponse plus rapide, utilisez aussi « Envoyer via WhatsApp ».`);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Envoi impossible, réessayez.");
    } finally { setSending(false); }
  }

  function sendWhatsApp() {
    const err = validate();
    setError(err);
    if (err) return;
    const d = payload();
    try { localStorage.setItem("ecompress_lead", JSON.stringify({ ...d, date: new Date().toISOString() })); } catch {}
    const msg = encodeURIComponent(`Bonjour ECOMPRESS,\n\nJe suis ${d.name} (${d.phone}${d.email ? " / " + d.email : ""}).\n\nProjet : ${d.ptype}\nDélai : ${d.deadline}\n\nDétail : ${d.desc}\n\nMerci de me recontacter pour un devis sous 24/48h.`);
    window.open(`https://wa.me/${CONTACT.waNumber}?text=${msg}`, "_blank");
  }

  return (
    <section id="contact" className="bg-white border-t border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24 grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <p className="font-mono text-xs text-primary font-medium">06 — CONTACT & ESTIMATION</p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight mt-2">Décrivez votre projet en 60 secondes.</h2>
          <p className="text-slate-600 mt-3 text-sm leading-relaxed">Remplissez le formulaire : vous obtenez une <strong>estimation instantanée</strong> + un message pré-rempli pour WhatsApp et email. Nous revenons vers vous sous 24/48h.</p>
          <div className="mt-6 space-y-3 text-sm">
            <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 bg-soft border border-line rounded-xl px-4 py-3 hover:border-primary/50"><span>✉️</span><span><strong>{CONTACT.email}</strong><br /><span className="text-slate-500">Email professionnel — devis & suivi</span></span></a>
            <a href={`https://wa.me/${CONTACT.waNumber}`} target="_blank" rel="noopener" className="flex items-center gap-3 bg-soft border border-line rounded-xl px-4 py-3 hover:border-emerald-400"><span>💬</span><span><strong>WhatsApp Business</strong><br /><span className="text-slate-500">🇲🇷 +222 91 57 16 80 • +222 33 77 01 56<br />🇲🇱 +223 91 57 16 80</span></span></a>
            <div className="flex items-center gap-3 bg-soft border border-line rounded-xl px-4 py-3"><span>📍</span><span><strong>Bamako • Nouakchott</strong><br /><span className="text-slate-500">Interventions Afrique de l&apos;Ouest & à distance</span></span></div>
          </div>
        </div>

        <form onSubmit={onSubmit} className="lg:col-span-3 bg-soft border border-line rounded-2xl p-6 sm:p-8 space-y-5" noValidate>
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="text-sm font-semibold" htmlFor="name">Nom complet *</label><input id="name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full bg-white border border-line rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" placeholder="Ex. Aïcha Diallo" /></div>
            <div><label className="text-sm font-semibold" htmlFor="phone">Téléphone / WhatsApp *</label><input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1 w-full bg-white border border-line rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" placeholder="+222 / +223 ..." /></div>
          </div>
          <div><label className="text-sm font-semibold" htmlFor="email">Email</label><input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full bg-white border border-line rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" placeholder="vous@entreprise.com" /></div>
          <div>
            <span className="text-sm font-semibold">Type de projet *</span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2">
              {PROJECT_TYPES.map((t) => (
                <label key={t} className="cursor-pointer">
                  <input type="radio" name="ptype" className="peer hidden" checked={ptype === t} onChange={() => setPtype(t)} />
                  <span className="block text-center text-sm border border-line bg-white rounded-lg px-2 py-2.5 peer-checked:border-primary peer-checked:bg-blue-50 peer-checked:text-primary font-medium">{icons[t]} {t.split(" /")[0]}</span>
                </label>
              ))}
            </div>
          </div>
          <div><label className="text-sm font-semibold" htmlFor="deadline">Délai souhaité *</label>
            <select id="deadline" value={deadline} onChange={(e) => setDeadline(e.target.value)} className="mt-1 w-full bg-white border border-line rounded-lg px-4 py-2.5 text-sm">{DEADLINES.map((d) => <option key={d}>{d}</option>)}</select></div>
          <div><label className="text-sm font-semibold" htmlFor="desc">Décrivez votre besoin *</label><textarea id="desc" rows={4} value={desc} onChange={(e) => setDesc(e.target.value)} className="mt-1 w-full bg-white border border-line rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" placeholder="Ex. Je gère une boutique à Nouakchott, je veux suivre stocks + caisse + dettes clients depuis mon téléphone..." /></div>

          <div className="bg-white border border-emerald-200 rounded-xl p-4 text-sm" aria-live="polite">
            <strong>💡 Pas de grille tarifaire imposée :</strong> chaque projet est chiffré sur mesure après l&apos;audit gratuit (30 min). Vous recevez un <strong>devis ferme gratuit sous 24/48h</strong>, sans engagement.
          </div>

          {error && <p className="text-sm text-red-600 font-medium">⚠ {error}</p>}
          <div className="flex flex-col sm:flex-row gap-3">
            <button type="submit" disabled={sending} className="btn-primary flex-1 bg-primary text-white font-semibold rounded-xl px-6 py-3.5 disabled:opacity-60">{sending ? "Envoi…" : "Envoyer ma demande de devis"}</button>
            <button type="button" onClick={sendWhatsApp} className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl px-6 py-3.5">Envoyer via WhatsApp</button>
          </div>
          <p className="text-xs text-slate-400">En envoyant, vous acceptez d&apos;être recontacté sous 24/48h. Aucun spam, vos données restent confidentielles.</p>
          {success && <p className="text-sm bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl p-4 font-medium">✅ {success}</p>}
        </form>
      </div>
    </section>
  );
}
