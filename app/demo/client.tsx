"use client";

import { useState } from "react";

/* ------------------------------------------------------------------ */
/* Demo data for Le Petit Comptoir                                     */
/* ------------------------------------------------------------------ */

const RESTAURANT = {
  name: "Le Petit Comptoir",
  cuisine_type: "French Bistro",
  tagline: "Cuisine traditionnelle avec une touche moderne",
  description: "Niché au coeur du Marais, Le Petit Comptoir propose une cuisine française authentique revisitée avec créativité. Produits frais, vins naturels et ambiance chaleureuse.",
  address: "42 Rue des Rosiers, 75004 Paris",
  phone: "+33 1 42 78 91 34",
  hours: {
    monday: { open: "12:00", close: "14:30", closed: true },
    tuesday: { open: "12:00", close: "14:30", closed: false },
    wednesday: { open: "12:00", close: "14:30", closed: false },
    thursday: { open: "12:00", close: "14:30", closed: false },
    friday: { open: "12:00", close: "23:00", closed: false },
    saturday: { open: "12:00", close: "23:00", closed: false },
    sunday: { open: "12:00", close: "16:00", closed: false },
  } as Record<string, { open: string; close: string; closed?: boolean }>,
  time_slots: ["12:00", "12:30", "13:00", "13:30", "19:00", "19:30", "20:00", "20:30", "21:00"],
  max_party_size: 8,
};

const MENU = {
  "Entrées": [
    { name: "Soupe à l'oignon gratinée", description: "Oignon caramélisé, bouillon de boeuf maison, gruyère fondu, croûton doré", price: "12 €" },
    { name: "Tartare de saumon", description: "Saumon frais, avocat, citron vert, ciboulette, chips de wonton", price: "16 €" },
    { name: "Salade de chèvre chaud", description: "Mesclun, noix, miel, toast de chèvre gratiné, vinaigrette balsamique", price: "14 €" },
    { name: "Velouté de champignons", description: "Cèpes et champignons de Paris, crème fraîche, huile de truffe", price: "13 €" },
  ],
  "Plats": [
    { name: "Steak-Frites", description: "Entrecôte maturée 28 jours, frites maison, sauce béarnaise, salade verte", price: "28 €" },
    { name: "Confit de canard", description: "Cuisse confite 12h, pommes sarladaises, salade aux noix", price: "26 €" },
    { name: "Filet de bar rôti", description: "Bar de ligne, risotto au citron, asperges vertes, beurre blanc", price: "29 €" },
    { name: "Coq au vin", description: "Coq fermier braisé, champignons, lardons, pommes de terre fondantes", price: "24 €" },
    { name: "Risotto aux cèpes", description: "Riz arborio, cèpes frais, parmesan 24 mois, huile de truffe noire", price: "22 €" },
  ],
  "Desserts": [
    { name: "Crème brûlée à la vanille", description: "Vanille de Madagascar, caramel craquant, tuile aux amandes", price: "10 €" },
    { name: "Tarte Tatin", description: "Pommes caramélisées, pâte feuilletée, crème fraîche d'Isigny", price: "11 €" },
    { name: "Fondant au chocolat", description: "Chocolat Valrhona 70%, coeur coulant, glace vanille maison", price: "12 €" },
  ],
  "Vins": [
    { name: "Sancerre Blanc 2022", description: "Domaine Vacheron, Loire — Frais, minéral, notes d'agrumes", price: "9 € / 38 €" },
    { name: "Côtes du Rhône Rouge 2021", description: "E. Guigal — Fruits rouges, épices douces, tanins soyeux", price: "8 € / 32 €" },
    { name: "Champagne Brut", description: "Billecart-Salmon — Bulles fines, élégant, brioche et fruits blancs", price: "14 € / 65 €" },
    { name: "Chablis Premier Cru 2020", description: "William Fèvre — Minéralité, poire, fleurs blanches", price: "12 € / 52 €" },
  ],
};

const DAY_LABELS: Record<string, string> = {
  monday: "Lundi", tuesday: "Mardi", wednesday: "Mercredi",
  thursday: "Jeudi", friday: "Vendredi", saturday: "Samedi", sunday: "Dimanche"
};

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export default function DemoPageClient() {
  const [resForm, setResForm] = useState({
    guest_name: "", guest_email: "", party_size: 2,
    reservation_date: "", reservation_time: "19:30", notes: "",
  });
  const [resStatus, setResStatus] = useState<"idle" | "sent">("idle");
  const [showBanner, setShowBanner] = useState(true);

  return (
    <div className="min-h-screen bg-white">
      {/* Demo banner */}
      {showBanner && (
        <div className="fixed top-0 left-0 right-0 z-50 py-2.5 px-4 text-center text-sm font-medium text-white"
          style={{ background: "linear-gradient(90deg, var(--terracotta), var(--terracotta-dark))" }}>
          <span className="hidden sm:inline">This is a demo restaurant page built with La Table. </span>
          <span className="sm:hidden">Demo page by La Table. </span>
          <a href="/auth/signup" className="underline font-semibold hover:text-white/90">Create yours free</a>
          <button onClick={() => setShowBanner(false)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
          </button>
        </div>
      )}

      {/* Navigation */}
      <nav className={`fixed ${showBanner ? "top-10" : "top-0"} left-0 right-0 z-40 transition-all`}
        style={{ background: "rgba(255,255,255,0.95)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <span className="text-base font-semibold tracking-tight" style={{ fontFamily: "var(--font-serif)", color: "var(--charcoal)" }}>Le Petit Comptoir</span>
          <div className="hidden sm:flex items-center gap-6 text-xs font-medium" style={{ color: "var(--charcoal-light)" }}>
            <a href="#menu" className="hover:text-[var(--terracotta)] transition-colors">La Carte</a>
            <a href="#gallery" className="hover:text-[var(--terracotta)] transition-colors">Galerie</a>
            <a href="#hours" className="hover:text-[var(--terracotta)] transition-colors">Horaires</a>
            <a href="#reserve" className="px-4 py-1.5 rounded-full text-white transition-colors" style={{ background: "var(--terracotta)" }}>Réserver</a>
          </div>
          {/* Mobile menu button */}
          <a href="#reserve" className="sm:hidden px-4 py-1.5 rounded-full text-white text-xs font-medium" style={{ background: "var(--terracotta)" }}>Réserver</a>
        </div>
      </nav>

      {/* Hero */}
      <header className={`relative h-[75vh] min-h-[450px] max-h-[750px] flex items-center justify-center text-center ${showBanner ? "pt-10" : ""}`}
        style={{
          background: "linear-gradient(135deg, #1a0f0a 0%, #2c1810 30%, #3d2418 60%, #1a1a2e 100%)",
        }}>
        {/* Decorative overlay pattern */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, rgba(196,112,75,0.3), transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(201,169,110,0.2), transparent 50%),
              radial-gradient(circle at 60% 80%, rgba(196,112,75,0.15), transparent 40%)`,
          }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30" />

        <div className="relative z-10 px-6 max-w-2xl mx-auto">
          <div className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase mb-6"
            style={{ background: "rgba(196,112,75,0.2)", color: "var(--terracotta-light)", border: "1px solid rgba(196,112,75,0.3)" }}>
            French Bistro
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-4 leading-tight" style={{ fontFamily: "var(--font-serif)" }}>
            Le Petit Comptoir
          </h1>
          <p className="text-lg sm:text-xl text-white/80 italic font-light mb-2">Cuisine traditionnelle avec une touche moderne</p>
          <p className="text-sm text-white/50 max-w-md mx-auto leading-relaxed mt-4">{RESTAURANT.description}</p>

          <div className="flex items-center justify-center gap-4 mt-8 flex-wrap">
            <a href="#menu" className="px-7 py-3.5 rounded-full text-sm font-medium bg-white text-gray-900 hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
              Voir la carte
            </a>
            <a href="#reserve" className="px-7 py-3.5 rounded-full text-sm font-medium text-white border border-white/25 hover:bg-white/10 transition-all hover:-translate-y-0.5">
              Réserver une table
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-5 h-5 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
        </div>
      </header>

      {/* Menu */}
      <section id="menu" className="py-16 sm:py-24 px-4 sm:px-6" style={{ background: "var(--cream)" }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-[0.3em] font-medium mb-3" style={{ color: "var(--terracotta)" }}>Notre Sélection</p>
            <h2 className="text-3xl sm:text-5xl font-bold" style={{ fontFamily: "var(--font-serif)", color: "var(--charcoal)" }}>La Carte</h2>
            <div className="w-16 h-0.5 mx-auto mt-5" style={{ background: "var(--terracotta)" }} />
          </div>

          {Object.entries(MENU).map(([category, items]) => (
            <div key={category} className="mb-14 last:mb-0">
              <h3 className="text-xl sm:text-2xl font-semibold mb-8 text-center" style={{ fontFamily: "var(--font-serif)", color: "var(--charcoal)" }}>{category}</h3>
              <div className="space-y-1">
                {items.map(item => (
                  <div key={item.name} className="flex items-start gap-4 py-4 border-b" style={{ borderColor: "var(--cream-dark)" }}>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2">
                        <h4 className="text-base font-semibold" style={{ color: "var(--charcoal)" }}>{item.name}</h4>
                        <div className="flex-1 border-b border-dotted" style={{ borderColor: "var(--cream-dark)", minWidth: "20px" }} />
                        <span className="text-base font-bold shrink-0" style={{ color: "var(--terracotta)" }}>{item.price}</span>
                      </div>
                      <p className="text-sm mt-1.5 leading-relaxed" style={{ color: "var(--charcoal-light)" }}>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-16 sm:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-[0.3em] font-medium mb-3" style={{ color: "var(--terracotta)" }}>Découvrez</p>
            <h2 className="text-3xl sm:text-5xl font-bold" style={{ fontFamily: "var(--font-serif)", color: "var(--charcoal)" }}>Galerie</h2>
            <div className="w-16 h-0.5 mx-auto mt-5" style={{ background: "var(--terracotta)" }} />
          </div>

          {/* CSS-only gallery with colored placeholders */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            {[
              { bg: "linear-gradient(135deg, #8B7355 0%, #6B5B47 100%)", label: "Intérieur chaleureux", span: "sm:col-span-2 sm:row-span-2", aspect: "" },
              { bg: "linear-gradient(135deg, #C4704B 0%, #A85A3A 100%)", label: "Steak-Frites", span: "", aspect: "aspect-square" },
              { bg: "linear-gradient(135deg, #6B7F5E 0%, #4A5C40 100%)", label: "Salade fraîche", span: "", aspect: "aspect-square" },
              { bg: "linear-gradient(135deg, #C9A96E 0%, #A88E52 100%)", label: "Crème brûlée", span: "", aspect: "aspect-square" },
              { bg: "linear-gradient(135deg, #2C2C2C 0%, #4A4A4A 100%)", label: "Ambiance du soir", span: "", aspect: "aspect-square" },
              { bg: "linear-gradient(135deg, #8B4513 0%, #A0522D 100%)", label: "Planche de fromages", span: "", aspect: "aspect-square" },
            ].map((img, i) => (
              <div key={i} className={`relative overflow-hidden rounded-xl group ${img.span} ${img.aspect}`}>
                <div className="w-full h-full min-h-[200px] flex items-end p-4" style={{ background: img.bg }}>
                  <div className="text-white">
                    <p className="text-sm font-medium opacity-90">{img.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reservation Form */}
      <section id="reserve" className="py-16 sm:py-24 px-4 sm:px-6" style={{ background: "var(--cream)" }}>
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.3em] font-medium mb-3" style={{ color: "var(--terracotta)" }}>Votre Table</p>
            <h2 className="text-3xl sm:text-5xl font-bold" style={{ fontFamily: "var(--font-serif)", color: "var(--charcoal)" }}>Réserver</h2>
            <div className="w-16 h-0.5 mx-auto mt-5" style={{ background: "var(--terracotta)" }} />
          </div>

          {resStatus === "sent" ? (
            <div className="rounded-2xl p-8 text-center bg-white shadow-sm">
              <svg className="w-14 h-14 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="var(--olive)" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <h3 className="text-xl font-semibold mb-2" style={{ fontFamily: "var(--font-serif)" }}>Demande envoyée !</h3>
              <p className="text-sm" style={{ color: "var(--charcoal-light)" }}>Nous confirmerons votre réservation rapidement. Merci !</p>
              <p className="text-xs mt-4 italic" style={{ color: "var(--charcoal-light)" }}>(Ceci est une page de démonstration — aucune réservation réelle n&apos;est effectuée)</p>
            </div>
          ) : (
            <form onSubmit={e => { e.preventDefault(); setResStatus("sent"); }} className="rounded-2xl p-6 sm:p-8 bg-white shadow-sm space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--charcoal)" }}>Votre nom *</label>
                  <input value={resForm.guest_name} onChange={e => setResForm(f => ({ ...f, guest_name: e.target.value }))}
                    required placeholder="Jean Dupont"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none border transition-colors focus:border-[var(--terracotta)]"
                    style={{ borderColor: "var(--cream-dark)", color: "var(--charcoal)" }} />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--charcoal)" }}>Email</label>
                  <input type="email" value={resForm.guest_email} onChange={e => setResForm(f => ({ ...f, guest_email: e.target.value }))}
                    placeholder="jean@email.com"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none border transition-colors focus:border-[var(--terracotta)]"
                    style={{ borderColor: "var(--cream-dark)", color: "var(--charcoal)" }} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--charcoal)" }}>Date *</label>
                  <input type="date" value={resForm.reservation_date} onChange={e => setResForm(f => ({ ...f, reservation_date: e.target.value }))}
                    required
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none border transition-colors focus:border-[var(--terracotta)]"
                    style={{ borderColor: "var(--cream-dark)", color: "var(--charcoal)" }} />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--charcoal)" }}>Heure *</label>
                  <select value={resForm.reservation_time} onChange={e => setResForm(f => ({ ...f, reservation_time: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none border transition-colors focus:border-[var(--terracotta)]"
                    style={{ borderColor: "var(--cream-dark)", color: "var(--charcoal)" }}>
                    {RESTAURANT.time_slots.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--charcoal)" }}>Convives *</label>
                  <select value={resForm.party_size} onChange={e => setResForm(f => ({ ...f, party_size: parseInt(e.target.value) }))}
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none border transition-colors focus:border-[var(--terracotta)]"
                    style={{ borderColor: "var(--cream-dark)", color: "var(--charcoal)" }}>
                    {Array.from({ length: RESTAURANT.max_party_size }, (_, i) => i + 1).map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? "personne" : "personnes"}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--charcoal)" }}>Demandes spéciales</label>
                <textarea value={resForm.notes} onChange={e => setResForm(f => ({ ...f, notes: e.target.value }))}
                  placeholder="Allergies, occasion spéciale, préférence de table..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none border transition-colors resize-none focus:border-[var(--terracotta)]"
                  style={{ borderColor: "var(--cream-dark)", color: "var(--charcoal)" }} />
              </div>

              <button type="submit"
                className="w-full py-3.5 rounded-xl text-sm font-medium text-white transition-all hover:shadow-lg hover:-translate-y-0.5"
                style={{ background: "var(--terracotta)" }}>
                Réserver une table
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Hours & Contact */}
      <section id="hours" className="py-16 sm:py-24 px-4 sm:px-6 text-white" style={{ background: "var(--charcoal)" }}>
        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 sm:gap-16">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] font-medium mb-3" style={{ color: "var(--terracotta-light)" }}>Horaires</p>
              <h3 className="text-2xl sm:text-3xl font-bold mb-8" style={{ fontFamily: "var(--font-serif)" }}>Heures d&apos;ouverture</h3>
              <div className="space-y-3">
                {Object.entries(RESTAURANT.hours).map(([day, h]) => (
                  <div key={day} className="flex justify-between text-sm">
                    <span className="opacity-60">{DAY_LABELS[day]}</span>
                    <span className="font-medium">{h.closed ? "Fermé" : `${h.open} - ${h.close}`}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.3em] font-medium mb-3" style={{ color: "var(--terracotta-light)" }}>Nous trouver</p>
              <h3 className="text-2xl sm:text-3xl font-bold mb-8" style={{ fontFamily: "var(--font-serif)" }}>Contact</h3>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 shrink-0 mt-0.5 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  <span className="opacity-80">{RESTAURANT.address}</span>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 shrink-0 mt-0.5 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  <span className="opacity-80">{RESTAURANT.phone}</span>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 shrink-0 mt-0.5 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  <span className="opacity-80">contact@lepetitcomptoir.fr</span>
                </div>
              </div>

              <div className="mt-8 p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.05)" }}>
                <p className="text-xs opacity-50 italic">Métro : Saint-Paul (Ligne 1) ou Hôtel de Ville (Lignes 1, 11)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 text-center" style={{ background: "#1a1a1a" }}>
        <p className="text-xs mb-4" style={{ color: "rgba(255,255,255,0.3)" }}>
          Website by <a href="https://latable.nanocorp.app" className="underline hover:text-white/50 transition-colors">La Table</a>
        </p>
        <div className="max-w-sm mx-auto p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <p className="text-xs font-medium text-white/70 mb-2">Want a website like this for your restaurant?</p>
          <a href="/auth/signup" className="inline-block px-5 py-2 rounded-full text-xs font-medium text-white transition-all hover:shadow-lg hover:-translate-y-0.5" style={{ background: "var(--terracotta)" }}>
            Create yours free
          </a>
        </div>
      </footer>
    </div>
  );
}
