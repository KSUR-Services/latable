"use client";

import { useState, useEffect, useRef, useCallback, type FormEvent } from "react";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

interface Restaurant {
  name: string;
  cuisine_type: string | null;
  address: string | null;
  phone: string | null;
  description: string | null;
  tagline: string | null;
  hours: Record<string, { open: string; close: string; closed?: boolean }>;
  slug: string;
  hero_image: string | null;
  reservations_enabled: boolean;
  max_party_size: number;
  available_days: string[];
  time_slots: string[];
  page_layout: string;
  nav_sections: NavSection[];
}

interface NavSection {
  id: string;
  label_en: string;
  label_fr: string;
  active: boolean;
}

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  category: string;
  image_data: string | null;
}

interface Photo {
  id: number;
  image_data: string;
  caption: string;
}

type Locale = "en" | "fr";

const CATEGORIES = ["Starter", "Main", "Dessert", "Drink", "Side", "Special"];
const DAY_LABELS_EN: Record<string, string> = {
  monday: "Monday", tuesday: "Tuesday", wednesday: "Wednesday",
  thursday: "Thursday", friday: "Friday", saturday: "Saturday", sunday: "Sunday"
};
const DAY_LABELS_FR: Record<string, string> = {
  monday: "Lundi", tuesday: "Mardi", wednesday: "Mercredi",
  thursday: "Jeudi", friday: "Vendredi", saturday: "Samedi", sunday: "Dimanche"
};

const DEFAULT_SECTIONS: NavSection[] = [
  { id: "menu", label_en: "Menu", label_fr: "Carte", active: true },
  { id: "gallery", label_en: "Gallery", label_fr: "Galerie", active: true },
  { id: "reserve", label_en: "Reservations", label_fr: "Reservations", active: true },
  { id: "hours", label_en: "Hours", label_fr: "Horaires", active: true },
  { id: "contact", label_en: "Contact", label_fr: "Contact", active: true },
];

const T = {
  en: {
    ourSelection: "Our Selection", theMenu: "The Menu", discover: "Discover",
    bookTable: "Book a Table", reservations: "Reservations", openingHours: "Opening Hours",
    visitUs: "Visit Us", contactTitle: "Contact", viewMenu: "View our menu",
    reserveTable: "Reserve a table", yourName: "Your name", email: "Email", phone: "Phone",
    date: "Date", time: "Time", guests: "Guests", guest: "guest", guestsPlural: "guests",
    specialRequests: "Special requests",
    specialRequestsPlaceholder: "Allergies, special occasion, seating preferences...",
    requestReservation: "Request Reservation", sending: "Sending...",
    reservationRequested: "Reservation Requested!",
    confirmationMessage: "We\u2019ll confirm your reservation shortly. Thank you!",
    makeAnother: "Make another reservation",
    errorMessage: "Something went wrong. Please try again.",
    closed: "Closed", websiteBy: "Website by", sections: "Sections",
  },
  fr: {
    ourSelection: "Notre S\u00e9lection", theMenu: "La Carte", discover: "D\u00e9couvrir",
    bookTable: "R\u00e9server une table", reservations: "R\u00e9servations", openingHours: "Horaires d\u2019ouverture",
    visitUs: "Nous rendre visite", contactTitle: "Contact", viewMenu: "Voir la carte",
    reserveTable: "R\u00e9server une table", yourName: "Votre nom", email: "Email", phone: "T\u00e9l\u00e9phone",
    date: "Date", time: "Heure", guests: "Convives", guest: "convive", guestsPlural: "convives",
    specialRequests: "Demandes sp\u00e9ciales",
    specialRequestsPlaceholder: "Allergies, occasion sp\u00e9ciale, pr\u00e9f\u00e9rences de place...",
    requestReservation: "Demander une r\u00e9servation", sending: "Envoi en cours...",
    reservationRequested: "R\u00e9servation demand\u00e9e !",
    confirmationMessage: "Nous confirmerons votre r\u00e9servation sous peu. Merci !",
    makeAnother: "Faire une autre r\u00e9servation",
    errorMessage: "Une erreur est survenue. Veuillez r\u00e9essayer.",
    closed: "Ferm\u00e9", websiteBy: "Site web par", sections: "Sections",
  },
};

/* ------------------------------------------------------------------ */
/* Main Component                                                      */
/* ------------------------------------------------------------------ */

export default function RestaurantPageClient({
  restaurant: r, menuItems, photos
}: {
  restaurant: Restaurant;
  menuItems: MenuItem[];
  photos: Photo[];
}) {
  const [locale, setLocale] = useState<Locale>("en");
  const [activeSection, setActiveSection] = useState<string>("menu");
  const [resForm, setResForm] = useState({
    guest_name: "", guest_email: "", guest_phone: "",
    party_size: 2, reservation_date: "", reservation_time: r.time_slots[0] || "19:00",
    notes: "",
  });
  const [resStatus, setResStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const t = T[locale];
  const DAY_LABELS = locale === "fr" ? DAY_LABELS_FR : DAY_LABELS_EN;
  const layout = r.page_layout || "classic";

  const sections = (r.nav_sections && r.nav_sections.length > 0 ? r.nav_sections : DEFAULT_SECTIONS)
    .filter(s => s.active);

  const menuByCategory = CATEGORIES.reduce((acc, cat) => {
    const items = menuItems.filter(i => i.category === cat);
    if (items.length > 0) acc[cat] = items;
    return acc;
  }, {} as Record<string, MenuItem[]>);

  const hasMenu = menuItems.length > 0;
  const hasPhotos = photos.length > 0;
  const hasHours = Object.keys(r.hours).length > 0;
  const hasContact = !!(r.address || r.phone);

  const getSectionLabel = useCallback((section: NavSection) => {
    return locale === "fr" ? section.label_fr : section.label_en;
  }, [locale]);

  const visibleSections = sections.filter(s => {
    if (s.id === "menu" && !hasMenu) return false;
    if (s.id === "gallery" && !hasPhotos) return false;
    if (s.id === "reserve" && !r.reservations_enabled) return false;
    if (s.id === "hours" && !hasHours) return false;
    if (s.id === "contact" && !hasContact) return false;
    return true;
  });

  // Scroll spy
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { threshold: 0.3, rootMargin: "-80px 0px -50% 0px" }
    );

    const currentRefs = sectionRefs.current;
    for (const id of Object.keys(currentRefs)) {
      const el = currentRefs[id];
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [hasMenu, hasPhotos, hasHours, hasContact, r.reservations_enabled]);

  // Detect browser locale
  useEffect(() => {
    if (typeof navigator !== "undefined") {
      const lang = navigator.language?.toLowerCase();
      if (lang?.startsWith("fr")) setLocale("fr");
    }
  }, []);

  async function handleReservation(e: FormEvent) {
    e.preventDefault();
    setResStatus("sending");
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ restaurant_slug: r.slug, ...resForm }),
      });
      if (res.ok) setResStatus("sent");
      else setResStatus("error");
    } catch { setResStatus("error"); }
  }

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setMobileNavOpen(false);
    }
  }

  const setSectionRef = useCallback((id: string) => (el: HTMLElement | null) => {
    sectionRefs.current[id] = el;
  }, []);

  /* Layout helpers */
  const heroClass = layout === "modern"
    ? "relative h-screen min-h-[500px] max-h-[900px] flex items-end pb-20 text-left"
    : layout === "minimal"
    ? "relative h-[50vh] min-h-[300px] max-h-[500px] flex items-center justify-center text-center"
    : "relative h-[70vh] min-h-[400px] max-h-[700px] flex items-center justify-center text-center";

  const sectionPadding = layout === "minimal" ? "py-12 sm:py-16" : "py-16 sm:py-20";

  const menuLayoutCls = layout === "modern"
    ? "grid grid-cols-1 sm:grid-cols-2 gap-4"
    : layout === "minimal"
    ? "space-y-0 divide-y"
    : "space-y-1";

  const galleryGrid = layout === "modern"
    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
    : layout === "minimal"
    ? "grid grid-cols-2 sm:grid-cols-4 gap-2"
    : "grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4";

  return (
    <div className="min-h-screen bg-white">
      {/* Lightbox */}
      {lightboxImg && (
        <div className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4 animate-fade-in" onClick={() => setLightboxImg(null)}>
          <img src={lightboxImg} alt="" className="max-w-full max-h-[90vh] object-contain rounded-lg" />
          <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white text-xl hover:bg-white/30 transition-colors" onClick={() => setLightboxImg(null)}>
            &times;
          </button>
        </div>
      )}

      {/* ============ STICKY SIDE NAV (desktop) ============ */}
      <nav className="fixed left-0 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-start pl-5 gap-1" style={{ width: "180px" }}>
        <div className="rounded-2xl p-3 space-y-1 backdrop-blur-xl" style={{ background: "rgba(255,255,255,0.85)", boxShadow: "0 4px 24px rgba(0,0,0,0.08)", border: "1px solid rgba(0,0,0,0.06)" }}>
          {visibleSections.map(section => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all duration-300"
              style={{
                background: activeSection === section.id ? "var(--terracotta)" : "transparent",
                color: activeSection === section.id ? "white" : "var(--charcoal-light)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full shrink-0 transition-all duration-300" style={{
                background: activeSection === section.id ? "white" : "var(--cream-dark)",
              }} />
              {getSectionLabel(section)}
            </button>
          ))}
          <div className="flex items-center gap-1 mt-2 pt-2 border-t" style={{ borderColor: "var(--cream-dark)" }}>
            {(["en", "fr"] as Locale[]).map(l => (
              <button key={l} onClick={() => setLocale(l)}
                className="flex-1 text-[10px] font-bold uppercase tracking-wider py-1.5 rounded-lg transition-all"
                style={{
                  background: locale === l ? "var(--charcoal)" : "transparent",
                  color: locale === l ? "white" : "var(--charcoal-light)",
                }}>
                {l}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ============ MOBILE FLOATING NAV ============ */}
      <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden">
        {!mobileNavOpen && (
          <button
            onClick={() => setMobileNavOpen(true)}
            className="absolute bottom-5 right-5 w-12 h-12 rounded-full flex items-center justify-center shadow-xl transition-transform hover:scale-105 active:scale-95"
            style={{ background: "var(--terracotta)", color: "white" }}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        )}

        {mobileNavOpen && (
          <div className="animate-fade-in">
            <div className="fixed inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setMobileNavOpen(false)} />
            <div className="relative mx-4 mb-5 rounded-2xl p-4 shadow-2xl" style={{ background: "rgba(255,255,255,0.97)", backdropFilter: "blur(20px)", border: "1px solid rgba(0,0,0,0.06)" }}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--charcoal-light)" }}>
                  {t.sections}
                </span>
                <div className="flex items-center gap-1">
                  {(["en", "fr"] as Locale[]).map(l => (
                    <button key={l} onClick={() => setLocale(l)}
                      className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md transition-all"
                      style={{
                        background: locale === l ? "var(--charcoal)" : "transparent",
                        color: locale === l ? "white" : "var(--charcoal-light)",
                      }}>
                      {l}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {visibleSections.map(section => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className="flex flex-col items-center gap-1.5 py-3 rounded-xl text-xs font-medium transition-all"
                    style={{
                      background: activeSection === section.id ? "var(--terracotta)" : "var(--cream)",
                      color: activeSection === section.id ? "white" : "var(--charcoal)",
                    }}
                  >
                    {getSectionLabel(section)}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setMobileNavOpen(false)}
                className="w-full mt-3 py-2.5 rounded-xl text-xs font-medium transition-colors"
                style={{ background: "var(--cream)", color: "var(--charcoal-light)" }}
              >
                &times; Close
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ============ TOP NAV BAR ============ */}
      <nav className="fixed top-0 left-0 right-0 z-40 transition-all" style={{ background: "rgba(255,255,255,0.95)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <span className="text-base font-semibold tracking-tight" style={{ fontFamily: "var(--font-serif)", color: "var(--charcoal)" }}>{r.name}</span>
          <div className="hidden sm:flex lg:hidden items-center gap-6 text-xs font-medium" style={{ color: "var(--charcoal-light)" }}>
            {hasMenu && visibleSections.find(s => s.id === "menu") && (
              <button onClick={() => scrollToSection("menu")} className="hover:text-[var(--terracotta)] transition-colors">
                {getSectionLabel(visibleSections.find(s => s.id === "menu")!)}
              </button>
            )}
            {hasPhotos && visibleSections.find(s => s.id === "gallery") && (
              <button onClick={() => scrollToSection("gallery")} className="hover:text-[var(--terracotta)] transition-colors">
                {getSectionLabel(visibleSections.find(s => s.id === "gallery")!)}
              </button>
            )}
            {r.reservations_enabled && visibleSections.find(s => s.id === "reserve") && (
              <button onClick={() => scrollToSection("reserve")} className="px-4 py-1.5 rounded-full text-white transition-colors hover:opacity-90" style={{ background: "var(--terracotta)" }}>
                {getSectionLabel(visibleSections.find(s => s.id === "reserve")!)}
              </button>
            )}
          </div>
          <div className="flex lg:hidden items-center gap-1">
            {(["en", "fr"] as Locale[]).map(l => (
              <button key={l} onClick={() => setLocale(l)}
                className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md transition-all"
                style={{
                  background: locale === l ? "var(--charcoal)" : "var(--cream-dark)",
                  color: locale === l ? "white" : "var(--charcoal-light)",
                }}>
                {l}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ============ HERO ============ */}
      <header className={heroClass}
        style={{ background: r.hero_image ? undefined : "linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #0f3460 100%)" }}>
        {r.hero_image && <img src={r.hero_image} alt={r.name} className="absolute inset-0 w-full h-full object-cover" />}
        <div className="absolute inset-0" style={{
          background: layout === "modern"
            ? "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.1) 100%)"
            : "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.55) 100%)"
        }} />
        <div className={`relative z-10 px-6 max-w-2xl ${layout === "modern" ? "ml-8 sm:ml-16 lg:ml-52" : "mx-auto"}`}>
          {r.cuisine_type && (
            <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-white/70 mb-4 font-medium">{r.cuisine_type}</p>
          )}
          <h1 className={`font-bold text-white mb-4 leading-tight ${layout === "minimal" ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl md:text-6xl"}`} style={{ fontFamily: "var(--font-serif)" }}>
            {r.name}
          </h1>
          {r.tagline && <p className={`text-white/85 italic font-light ${layout === "minimal" ? "text-base" : "text-lg sm:text-xl"}`}>{r.tagline}</p>}
          {r.description && layout !== "minimal" && <p className={`text-sm text-white/65 mt-4 max-w-lg leading-relaxed ${layout === "modern" ? "" : "mx-auto"}`}>{r.description}</p>}
          <div className={`flex items-center gap-4 mt-8 ${layout === "modern" ? "" : "justify-center"}`}>
            {hasMenu && <button onClick={() => scrollToSection("menu")} className="px-6 py-3 rounded-full text-sm font-medium bg-white text-gray-900 hover:bg-gray-100 transition-all shadow-lg">{t.viewMenu}</button>}
            {r.reservations_enabled && <button onClick={() => scrollToSection("reserve")} className="px-6 py-3 rounded-full text-sm font-medium text-white border border-white/30 hover:bg-white/10 transition-all">{t.reserveTable}</button>}
          </div>
        </div>
        {layout !== "minimal" && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
            <svg className="w-5 h-5 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
          </div>
        )}
      </header>

      {/* Content wrapper - offset for side nav on desktop */}
      <div className="lg:ml-[180px]">

        {/* ============ MENU SECTION ============ */}
        {hasMenu && (
          <section id="menu" ref={setSectionRef("menu")} className={`${sectionPadding} px-4 sm:px-6`} style={{ background: "var(--cream)" }}>
            <div className={layout === "modern" ? "max-w-4xl mx-auto" : "max-w-3xl mx-auto"}>
              <div className={`mb-12 ${layout === "modern" ? "text-left" : "text-center"}`}>
                <p className="text-xs uppercase tracking-[0.25em] font-medium mb-2" style={{ color: "var(--terracotta)" }}>{t.ourSelection}</p>
                <h2 className={`font-bold ${layout === "minimal" ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"}`} style={{ fontFamily: "var(--font-serif)", color: "var(--charcoal)" }}>{t.theMenu}</h2>
                {layout !== "minimal" && <div className={`w-16 h-0.5 mt-4 ${layout === "modern" ? "" : "mx-auto"}`} style={{ background: "var(--terracotta)" }} />}
              </div>

              {Object.entries(menuByCategory).map(([cat, items]) => (
                <div key={cat} className="mb-12 last:mb-0">
                  <h3 className={`text-lg sm:text-xl font-semibold mb-6 ${layout === "modern" ? "text-left" : "text-center"}`} style={{ fontFamily: "var(--font-serif)", color: "var(--charcoal)" }}>{cat}s</h3>
                  <div className={menuLayoutCls} style={layout === "minimal" ? { borderColor: "var(--cream-dark)" } : {}}>
                    {items.map(item => (
                      <div key={item.id} className={`flex items-start gap-4 ${layout === "modern" ? "p-4 rounded-xl bg-white shadow-sm" : "py-4 border-b"}`} style={layout !== "modern" ? { borderColor: "var(--cream-dark)" } : {}}>
                        {item.image_data && (
                          <img src={item.image_data} alt={item.name} className={`object-cover shrink-0 shadow-sm ${layout === "modern" ? "w-20 h-20 rounded-xl" : "w-16 h-16 rounded-lg"}`} />
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-baseline gap-2">
                            <h4 className="text-base font-semibold" style={{ color: "var(--charcoal)" }}>{item.name}</h4>
                            {layout !== "modern" && <div className="flex-1 border-b border-dotted" style={{ borderColor: "var(--cream-dark)", minWidth: "20px" }} />}
                            {item.price && <span className="text-base font-bold shrink-0" style={{ color: "var(--terracotta)" }}>{item.price}</span>}
                          </div>
                          {item.description && <p className="text-sm mt-1 leading-relaxed" style={{ color: "var(--charcoal-light)" }}>{item.description}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ============ PHOTO GALLERY ============ */}
        {hasPhotos && (
          <section id="gallery" ref={setSectionRef("gallery")} className={`${sectionPadding} px-4 sm:px-6 bg-white`}>
            <div className="max-w-5xl mx-auto">
              <div className={`mb-12 ${layout === "modern" ? "text-left" : "text-center"}`}>
                <p className="text-xs uppercase tracking-[0.25em] font-medium mb-2" style={{ color: "var(--terracotta)" }}>{t.discover}</p>
                <h2 className={`font-bold ${layout === "minimal" ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"}`} style={{ fontFamily: "var(--font-serif)", color: "var(--charcoal)" }}>
                  {visibleSections.find(s => s.id === "gallery") ? getSectionLabel(visibleSections.find(s => s.id === "gallery")!) : "Gallery"}
                </h2>
                {layout !== "minimal" && <div className={`w-16 h-0.5 mt-4 ${layout === "modern" ? "" : "mx-auto"}`} style={{ background: "var(--terracotta)" }} />}
              </div>
              <div className={galleryGrid}>
                {photos.map((photo, i) => (
                  <div key={photo.id}
                    className={`relative overflow-hidden cursor-pointer group ${layout === "classic" && i === 0 ? "sm:col-span-2 sm:row-span-2" : ""}`}
                    style={{
                      aspectRatio: layout === "classic" && i === 0 ? undefined : "1/1",
                      borderRadius: layout === "minimal" ? "4px" : "12px",
                    }}
                    onClick={() => setLightboxImg(photo.image_data)}>
                    <img src={photo.image_data} alt={photo.caption || ""} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all" />
                    {photo.caption && (
                      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                        <p className="text-xs text-white">{photo.caption}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ============ RESERVATION FORM ============ */}
        {r.reservations_enabled && (
          <section id="reserve" ref={setSectionRef("reserve")} className={`${sectionPadding} px-4 sm:px-6`} style={{ background: "var(--cream)" }}>
            <div className="max-w-xl mx-auto">
              <div className={`mb-10 ${layout === "modern" ? "text-left" : "text-center"}`}>
                <p className="text-xs uppercase tracking-[0.25em] font-medium mb-2" style={{ color: "var(--terracotta)" }}>{t.bookTable}</p>
                <h2 className={`font-bold ${layout === "minimal" ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"}`} style={{ fontFamily: "var(--font-serif)", color: "var(--charcoal)" }}>{t.reservations}</h2>
                {layout !== "minimal" && <div className={`w-16 h-0.5 mt-4 ${layout === "modern" ? "" : "mx-auto"}`} style={{ background: "var(--terracotta)" }} />}
              </div>

              {resStatus === "sent" ? (
                <div className="rounded-2xl p-8 text-center bg-white shadow-sm animate-scale-in">
                  <svg className="w-14 h-14 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="var(--olive)" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <h3 className="text-xl font-semibold mb-2" style={{ fontFamily: "var(--font-serif)" }}>{t.reservationRequested}</h3>
                  <p className="text-sm mb-6" style={{ color: "var(--charcoal-light)" }}>{t.confirmationMessage}</p>
                  <button
                    onClick={() => { setResStatus("idle"); setResForm(f => ({ ...f, guest_name: "", guest_email: "", guest_phone: "", notes: "", reservation_date: "", party_size: 2 })); }}
                    className="text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
                    style={{ background: "var(--cream)", color: "var(--charcoal)" }}
                  >
                    {t.makeAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleReservation} className="rounded-2xl p-6 sm:p-8 bg-white shadow-sm space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--charcoal)" }}>{t.yourName} *</label>
                      <input value={resForm.guest_name} onChange={e => setResForm(f => ({ ...f, guest_name: e.target.value }))}
                        required placeholder="Jean Dupont"
                        className="lt-input w-full" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--charcoal)" }}>{t.email}</label>
                      <input type="email" value={resForm.guest_email} onChange={e => setResForm(f => ({ ...f, guest_email: e.target.value }))}
                        placeholder="jean@email.com"
                        className="lt-input w-full" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--charcoal)" }}>{t.phone}</label>
                    <input type="tel" value={resForm.guest_phone} onChange={e => setResForm(f => ({ ...f, guest_phone: e.target.value }))}
                      placeholder="+1 (555) 000-0000"
                      className="lt-input w-full" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--charcoal)" }}>{t.date} *</label>
                      <input type="date" value={resForm.reservation_date} onChange={e => setResForm(f => ({ ...f, reservation_date: e.target.value }))}
                        required min={new Date().toISOString().split("T")[0]}
                        className="lt-input w-full" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--charcoal)" }}>{t.time} *</label>
                      <select value={resForm.reservation_time} onChange={e => setResForm(f => ({ ...f, reservation_time: e.target.value }))}
                        className="lt-select w-full">
                        {r.time_slots.sort().map(ts => <option key={ts} value={ts}>{ts}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--charcoal)" }}>{t.guests} *</label>
                      <select value={resForm.party_size} onChange={e => setResForm(f => ({ ...f, party_size: parseInt(e.target.value) }))}
                        className="lt-select w-full">
                        {Array.from({ length: r.max_party_size }, (_, i) => i + 1).map(n => (
                          <option key={n} value={n}>{n} {n === 1 ? t.guest : t.guestsPlural}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--charcoal)" }}>{t.specialRequests}</label>
                    <textarea value={resForm.notes} onChange={e => setResForm(f => ({ ...f, notes: e.target.value }))}
                      placeholder={t.specialRequestsPlaceholder}
                      rows={3}
                      className="lt-input w-full resize-none" />
                  </div>

                  {resStatus === "error" && <p className="text-sm text-red-600">{t.errorMessage}</p>}

                  <button type="submit" disabled={resStatus === "sending"}
                    className="w-full py-3.5 rounded-xl text-sm font-medium text-white transition-all hover:shadow-lg disabled:opacity-60"
                    style={{ background: "var(--terracotta)" }}>
                    {resStatus === "sending" ? t.sending : t.requestReservation}
                  </button>
                </form>
              )}
            </div>
          </section>
        )}

        {/* ============ HOURS & CONTACT ============ */}
        <section className={`${sectionPadding} px-4 sm:px-6 text-white`} style={{ background: "var(--charcoal)" }}>
          <div className="max-w-3xl mx-auto">
            <div className={`grid grid-cols-1 ${hasHours && hasContact ? "sm:grid-cols-2" : ""} gap-12`}>
              {hasHours && (
                <div id="hours" ref={setSectionRef("hours")}>
                  <p className="text-xs uppercase tracking-[0.25em] font-medium mb-2" style={{ color: "var(--terracotta-light)" }}>{t.openingHours}</p>
                  <h3 className="text-2xl font-bold mb-6" style={{ fontFamily: "var(--font-serif)" }}>{t.openingHours}</h3>
                  <div className="space-y-2">
                    {Object.entries(DAY_LABELS).map(([day, label]) => {
                      const h = r.hours[day];
                      if (!h) return null;
                      return (
                        <div key={day} className="flex justify-between text-sm">
                          <span className="opacity-70">{label}</span>
                          <span className="font-medium">{h.closed ? t.closed : `${h.open} - ${h.close}`}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {hasContact && (
                <div id="contact" ref={setSectionRef("contact")}>
                  <p className="text-xs uppercase tracking-[0.25em] font-medium mb-2" style={{ color: "var(--terracotta-light)" }}>{t.visitUs}</p>
                  <h3 className="text-2xl font-bold mb-6" style={{ fontFamily: "var(--font-serif)" }}>{t.contactTitle}</h3>
                  <div className="space-y-4 text-sm">
                    {r.address && (
                      <div className="flex items-start gap-3">
                        <svg className="w-5 h-5 shrink-0 mt-0.5 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        <span className="opacity-80">{r.address}</span>
                      </div>
                    )}
                    {r.phone && (
                      <div className="flex items-start gap-3">
                        <svg className="w-5 h-5 shrink-0 mt-0.5 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                        <a href={`tel:${r.phone}`} className="opacity-80 hover:opacity-100 transition-opacity">{r.phone}</a>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-6 px-4 text-center text-xs" style={{ background: "#1a1a1a", color: "rgba(255,255,255,0.4)" }}>
          <p>{t.websiteBy} <a href="https://latable.nanocorp.app" className="underline hover:text-white/60 transition-colors">La Table</a></p>
        </footer>
      </div>
    </div>
  );
}
