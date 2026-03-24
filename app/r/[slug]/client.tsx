"use client";

import { useState, type FormEvent } from "react";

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

const CATEGORIES = ["Starter", "Main", "Dessert", "Drink", "Side", "Special"];
const DAY_LABELS: Record<string, string> = {
  monday: "Monday", tuesday: "Tuesday", wednesday: "Wednesday",
  thursday: "Thursday", friday: "Friday", saturday: "Saturday", sunday: "Sunday"
};

export default function RestaurantPageClient({
  restaurant: r, menuItems, photos
}: {
  restaurant: Restaurant;
  menuItems: MenuItem[];
  photos: Photo[];
}) {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [resForm, setResForm] = useState({
    guest_name: "", guest_email: "", guest_phone: "",
    party_size: 2, reservation_date: "", reservation_time: r.time_slots[0] || "19:00",
    notes: "",
  });
  const [resStatus, setResStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const menuByCategory = CATEGORIES.reduce((acc, cat) => {
    const items = menuItems.filter(i => i.category === cat);
    if (items.length > 0) acc[cat] = items;
    return acc;
  }, {} as Record<string, MenuItem[]>);

  const hasMenu = menuItems.length > 0;
  const hasPhotos = photos.length > 0;
  const hasHours = Object.keys(r.hours).length > 0;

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

  return (
    <div className="min-h-screen bg-white">
      {/* Lightbox */}
      {lightboxImg && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setLightboxImg(null)}>
          <img src={lightboxImg} alt="" className="max-w-full max-h-[90vh] object-contain rounded-lg" />
          <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white text-xl" onClick={() => setLightboxImg(null)}>
            &times;
          </button>
        </div>
      )}

      {/* Fixed nav */}
      <nav className="fixed top-0 left-0 right-0 z-40 transition-all" style={{ background: "rgba(255,255,255,0.95)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <span className="text-base font-semibold tracking-tight" style={{ fontFamily: "var(--font-serif)", color: "var(--charcoal)" }}>{r.name}</span>
          <div className="hidden sm:flex items-center gap-6 text-xs font-medium" style={{ color: "var(--charcoal-light)" }}>
            {hasMenu && <a href="#menu" className="hover:text-[var(--terracotta)] transition-colors" onClick={() => setActiveSection("menu")}>Menu</a>}
            {hasPhotos && <a href="#gallery" className="hover:text-[var(--terracotta)] transition-colors">Gallery</a>}
            {r.reservations_enabled && <a href="#reserve" className="px-4 py-1.5 rounded-full text-white transition-colors" style={{ background: "var(--terracotta)" }}>Reserve</a>}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="relative h-[70vh] min-h-[400px] max-h-[700px] flex items-center justify-center text-center"
        style={{ background: r.hero_image ? undefined : "linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #0f3460 100%)" }}>
        {r.hero_image && <img src={r.hero_image} alt={r.name} className="absolute inset-0 w-full h-full object-cover" />}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.55) 100%)" }} />
        <div className="relative z-10 px-6 max-w-2xl mx-auto">
          {r.cuisine_type && (
            <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-white/70 mb-4 font-medium">{r.cuisine_type}</p>
          )}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight" style={{ fontFamily: "var(--font-serif)" }}>
            {r.name}
          </h1>
          {r.tagline && <p className="text-lg sm:text-xl text-white/85 italic font-light">{r.tagline}</p>}
          {r.description && <p className="text-sm text-white/65 mt-4 max-w-lg mx-auto leading-relaxed">{r.description}</p>}
          <div className="flex items-center justify-center gap-4 mt-8">
            {hasMenu && <a href="#menu" className="px-6 py-3 rounded-full text-sm font-medium bg-white text-gray-900 hover:bg-gray-100 transition-all shadow-lg">View our menu</a>}
            {r.reservations_enabled && <a href="#reserve" className="px-6 py-3 rounded-full text-sm font-medium text-white border border-white/30 hover:bg-white/10 transition-all">Reserve a table</a>}
          </div>
        </div>
        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-5 h-5 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
        </div>
      </header>

      {/* Menu Section */}
      {hasMenu && (
        <section id="menu" className="py-16 sm:py-20 px-4 sm:px-6" style={{ background: "var(--cream)" }}>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs uppercase tracking-[0.25em] font-medium mb-2" style={{ color: "var(--terracotta)" }}>Our Selection</p>
              <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: "var(--font-serif)", color: "var(--charcoal)" }}>The Menu</h2>
              <div className="w-16 h-0.5 mx-auto mt-4" style={{ background: "var(--terracotta)" }} />
            </div>

            {Object.entries(menuByCategory).map(([cat, items]) => (
              <div key={cat} className="mb-12 last:mb-0">
                <h3 className="text-lg sm:text-xl font-semibold mb-6 text-center" style={{ fontFamily: "var(--font-serif)", color: "var(--charcoal)" }}>{cat}s</h3>
                <div className="space-y-1">
                  {items.map(item => (
                    <div key={item.id} className="flex items-start gap-4 py-4 border-b" style={{ borderColor: "var(--cream-dark)" }}>
                      {item.image_data && (
                        <img src={item.image_data} alt={item.name} className="w-16 h-16 rounded-lg object-cover shrink-0 shadow-sm" />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-2">
                          <h4 className="text-base font-semibold" style={{ color: "var(--charcoal)" }}>{item.name}</h4>
                          <div className="flex-1 border-b border-dotted" style={{ borderColor: "var(--cream-dark)", minWidth: "20px" }} />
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

      {/* Photo Gallery */}
      {hasPhotos && (
        <section id="gallery" className="py-16 sm:py-20 px-4 sm:px-6 bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs uppercase tracking-[0.25em] font-medium mb-2" style={{ color: "var(--terracotta)" }}>Discover</p>
              <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: "var(--font-serif)", color: "var(--charcoal)" }}>Gallery</h2>
              <div className="w-16 h-0.5 mx-auto mt-4" style={{ background: "var(--terracotta)" }} />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {photos.map((photo, i) => (
                <div key={photo.id}
                  className={`relative overflow-hidden rounded-xl cursor-pointer group ${i === 0 ? "sm:col-span-2 sm:row-span-2" : ""}`}
                  style={{ aspectRatio: i === 0 ? undefined : "1/1" }}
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

      {/* Reservation Form */}
      {r.reservations_enabled && (
        <section id="reserve" className="py-16 sm:py-20 px-4 sm:px-6" style={{ background: "var(--cream)" }}>
          <div className="max-w-xl mx-auto">
            <div className="text-center mb-10">
              <p className="text-xs uppercase tracking-[0.25em] font-medium mb-2" style={{ color: "var(--terracotta)" }}>Book a Table</p>
              <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: "var(--font-serif)", color: "var(--charcoal)" }}>Reservations</h2>
              <div className="w-16 h-0.5 mx-auto mt-4" style={{ background: "var(--terracotta)" }} />
            </div>

            {resStatus === "sent" ? (
              <div className="rounded-2xl p-8 text-center bg-white shadow-sm">
                <svg className="w-14 h-14 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="var(--olive)" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <h3 className="text-xl font-semibold mb-2" style={{ fontFamily: "var(--font-serif)" }}>Reservation Requested!</h3>
                <p className="text-sm" style={{ color: "var(--charcoal-light)" }}>We&apos;ll confirm your reservation shortly. Thank you!</p>
              </div>
            ) : (
              <form onSubmit={handleReservation} className="rounded-2xl p-6 sm:p-8 bg-white shadow-sm space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--charcoal)" }}>Your name *</label>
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
                      required min={new Date().toISOString().split("T")[0]}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none border transition-colors focus:border-[var(--terracotta)]"
                      style={{ borderColor: "var(--cream-dark)", color: "var(--charcoal)" }} />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--charcoal)" }}>Time *</label>
                    <select value={resForm.reservation_time} onChange={e => setResForm(f => ({ ...f, reservation_time: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none border transition-colors focus:border-[var(--terracotta)]"
                      style={{ borderColor: "var(--cream-dark)", color: "var(--charcoal)" }}>
                      {r.time_slots.sort().map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--charcoal)" }}>Guests *</label>
                    <select value={resForm.party_size} onChange={e => setResForm(f => ({ ...f, party_size: parseInt(e.target.value) }))}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none border transition-colors focus:border-[var(--terracotta)]"
                      style={{ borderColor: "var(--cream-dark)", color: "var(--charcoal)" }}>
                      {Array.from({ length: r.max_party_size }, (_, i) => i + 1).map(n => (
                        <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--charcoal)" }}>Special requests</label>
                  <textarea value={resForm.notes} onChange={e => setResForm(f => ({ ...f, notes: e.target.value }))}
                    placeholder="Allergies, special occasion, seating preferences..."
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none border transition-colors resize-none focus:border-[var(--terracotta)]"
                    style={{ borderColor: "var(--cream-dark)", color: "var(--charcoal)" }} />
                </div>

                {resStatus === "error" && <p className="text-sm text-red-600">Something went wrong. Please try again.</p>}

                <button type="submit" disabled={resStatus === "sending"}
                  className="w-full py-3.5 rounded-xl text-sm font-medium text-white transition-all hover:shadow-lg disabled:opacity-60"
                  style={{ background: "var(--terracotta)" }}>
                  {resStatus === "sending" ? "Sending..." : "Request Reservation"}
                </button>
              </form>
            )}
          </div>
        </section>
      )}

      {/* Hours & Contact */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 text-white" style={{ background: "var(--charcoal)" }}>
        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
            {/* Hours */}
            {hasHours && (
              <div>
                <p className="text-xs uppercase tracking-[0.25em] font-medium mb-2" style={{ color: "var(--terracotta-light)" }}>Hours</p>
                <h3 className="text-2xl font-bold mb-6" style={{ fontFamily: "var(--font-serif)" }}>Opening Hours</h3>
                <div className="space-y-2">
                  {Object.entries(DAY_LABELS).map(([day, label]) => {
                    const h = r.hours[day];
                    if (!h) return null;
                    return (
                      <div key={day} className="flex justify-between text-sm">
                        <span className="opacity-70">{label}</span>
                        <span className="font-medium">{h.closed ? "Closed" : `${h.open} - ${h.close}`}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Contact */}
            <div>
              <p className="text-xs uppercase tracking-[0.25em] font-medium mb-2" style={{ color: "var(--terracotta-light)" }}>Visit Us</p>
              <h3 className="text-2xl font-bold mb-6" style={{ fontFamily: "var(--font-serif)" }}>Contact</h3>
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
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 px-4 text-center text-xs" style={{ background: "#1a1a1a", color: "rgba(255,255,255,0.4)" }}>
        <p>Website by <a href="https://latable.nanocorp.app" className="underline hover:text-white/60 transition-colors">La Table</a></p>
      </footer>
    </div>
  );
}
