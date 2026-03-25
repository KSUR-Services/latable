"use client";

import { useEffect, useState, useRef, useCallback, type FormEvent } from "react";
import { useRouter } from "next/navigation";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

interface User {
  id: number;
  email: string;
  restaurant_name: string | null;
  plan: string;
  slug: string | null;
  cuisine_type: string | null;
  address: string | null;
  phone: string | null;
  description: string | null;
  tagline: string | null;
  hours: Record<string, { open: string; close: string; closed?: boolean }>;
  published: boolean;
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
  sort_order: number;
}

interface Photo {
  id: number;
  photo_type: string;
  image_data: string;
  caption: string;
  sort_order: number;
}

interface Reservation {
  id: number;
  guest_name: string;
  guest_email: string | null;
  guest_phone: string | null;
  party_size: number;
  reservation_date: string;
  reservation_time: string;
  notes: string | null;
  status: string;
  created_at: string;
}

type Tab = "info" | "menu" | "photos" | "reservations" | "design" | "preview";

const PAYMENT_LINK = "https://buy.stripe.com/aFafZi1z6cPd36q0KfeMV0a";
const CATEGORIES = ["Starter", "Main", "Dessert", "Drink", "Side", "Special"];
const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
const DAY_LABELS: Record<string, string> = { monday: "Mon", tuesday: "Tue", wednesday: "Wed", thursday: "Thu", friday: "Fri", saturday: "Sat", sunday: "Sun" };
const DEFAULT_TIME_SLOTS = ["12:00", "12:30", "13:00", "13:30", "19:00", "19:30", "20:00", "20:30", "21:00"];

const DEFAULT_NAV_SECTIONS: NavSection[] = [
  { id: "menu", label_en: "Menu", label_fr: "Carte", active: true },
  { id: "gallery", label_en: "Gallery", label_fr: "Galerie", active: true },
  { id: "reserve", label_en: "Reservations", label_fr: "R\u00e9servations", active: true },
  { id: "hours", label_en: "Hours", label_fr: "Horaires", active: true },
  { id: "contact", label_en: "Contact", label_fr: "Contact", active: true },
];

const LAYOUTS = [
  { id: "classic", name: "Classic", description: "Centered, elegant layout with traditional menu styling", heroDesc: "Centered hero, classic menu dotted lines, featured gallery" },
  { id: "modern", name: "Modern", description: "Full-height hero, left-aligned text, card-based menu", heroDesc: "Full-screen hero, card grid menu, 3-column gallery" },
  { id: "minimal", name: "Minimal", description: "Compact hero, clean dividers, tight photo grid", heroDesc: "Short hero, minimal dividers, 4-column compact gallery" },
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function compressImage(file: File, maxWidth = 800, quality = 0.7): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let w = img.width, h = img.height;
        if (w > maxWidth) { h = (h * maxWidth) / w; w = maxWidth; }
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("No canvas context"));
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = reject;
      img.src = e.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").substring(0, 80);
}

/* ------------------------------------------------------------------ */
/* Main Component                                                      */
/* ------------------------------------------------------------------ */

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>("info");
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");
  const router = useRouter();

  // Restaurant info form
  const [form, setForm] = useState({
    restaurant_name: "", cuisine_type: "", address: "", phone: "",
    description: "", tagline: "", slug: "",
    hours: {} as Record<string, { open: string; close: string; closed?: boolean }>,
  });

  // Menu state
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [menuLoading, setMenuLoading] = useState(false);
  const [showMenuForm, setShowMenuForm] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [menuForm, setMenuForm] = useState({ name: "", description: "", price: "", category: "Main", image_data: null as string | null });
  const [menuSaving, setMenuSaving] = useState(false);
  const [dragItem, setDragItem] = useState<number | null>(null);

  // Photo state
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [photosLoading, setPhotosLoading] = useState(false);
  const [photoUploading, setPhotoUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const menuImageRef = useRef<HTMLInputElement>(null);
  const heroImageRef = useRef<HTMLInputElement>(null);

  // Reservation state
  const [resForm, setResForm] = useState({
    reservations_enabled: false, max_party_size: 10,
    available_days: [...DAYS], time_slots: [...DEFAULT_TIME_SLOTS],
  });
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [resLoading, setResLoading] = useState(false);
  const [newSlot, setNewSlot] = useState("");

  // Design state
  const [pageLayout, setPageLayout] = useState("classic");
  const [navSections, setNavSections] = useState<NavSection[]>([...DEFAULT_NAV_SECTIONS]);

  // Publish state
  const [publishing, setPublishing] = useState(false);

  /* ------------------------------------------------------------------ */
  /* Load data                                                           */
  /* ------------------------------------------------------------------ */

  const loadRestaurant = useCallback(async () => {
    try {
      const res = await fetch("/api/restaurant");
      const data = await res.json();
      if (!res.ok) return;
      const r = data.restaurant;
      setUser({
        id: r.id, email: r.email, restaurant_name: r.restaurant_name,
        plan: r.plan, slug: r.slug, cuisine_type: r.cuisine_type,
        address: r.address, phone: r.phone, description: r.description,
        tagline: r.tagline, hours: r.hours || {},
        published: r.published, hero_image: r.hero_image,
        reservations_enabled: r.reservations_enabled,
        max_party_size: r.max_party_size,
        available_days: Array.isArray(r.available_days) ? r.available_days : DAYS,
        time_slots: Array.isArray(r.time_slots) ? r.time_slots : DEFAULT_TIME_SLOTS,
        page_layout: r.page_layout || "classic",
        nav_sections: Array.isArray(r.nav_sections) ? r.nav_sections : [],
      });
      setForm({
        restaurant_name: r.restaurant_name || "",
        cuisine_type: r.cuisine_type || "",
        address: r.address || "",
        phone: r.phone || "",
        description: r.description || "",
        tagline: r.tagline || "",
        slug: r.slug || "",
        hours: (r.hours && typeof r.hours === "object" && !Array.isArray(r.hours)) ? r.hours : {},
      });
      setResForm({
        reservations_enabled: r.reservations_enabled || false,
        max_party_size: r.max_party_size || 10,
        available_days: Array.isArray(r.available_days) ? [...r.available_days] : [...DAYS],
        time_slots: Array.isArray(r.time_slots) ? [...r.time_slots] : [...DEFAULT_TIME_SLOTS],
      });
      setPageLayout(r.page_layout || "classic");
      setNavSections(r.nav_sections && r.nav_sections.length > 0 ? r.nav_sections : [...DEFAULT_NAV_SECTIONS]);
    } catch {}
  }, []);

  useEffect(() => {
    fetch("/api/auth/session")
      .then((res) => res.json())
      .then((data) => {
        if (!data.authenticated) { router.replace("/auth/signin"); return; }
        setLoading(false);
        loadRestaurant();
      })
      .catch(() => router.replace("/auth/signin"));
  }, [router, loadRestaurant]);

  useEffect(() => { if (!loading && user) { setMenuLoading(true); fetch("/api/menu").then(r => r.json()).then(d => setMenuItems(d.items || [])).catch(() => {}).finally(() => setMenuLoading(false)); } }, [loading, user]);
  useEffect(() => { if (!loading && user) { setPhotosLoading(true); fetch("/api/photos").then(r => r.json()).then(d => setPhotos(d.photos || [])).catch(() => {}).finally(() => setPhotosLoading(false)); } }, [loading, user]);
  useEffect(() => {
    if (!loading && user && tab === "reservations") {
      setResLoading(true);
      fetch("/api/reservations").then(r => r.json()).then(d => setReservations(d.reservations || [])).catch(() => {}).finally(() => setResLoading(false));
    }
  }, [loading, user, tab]);

  /* ------------------------------------------------------------------ */
  /* Handlers                                                            */
  /* ------------------------------------------------------------------ */

  async function handleSignOut() {
    await fetch("/api/auth/signout", { method: "POST" });
    router.replace("/auth/signin");
  }

  async function handleSaveInfo(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaveMsg("");
    try {
      const payload = { ...form, slug: form.slug || slugify(form.restaurant_name), page_layout: pageLayout, nav_sections: navSections };
      const res = await fetch("/api/restaurant", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await res.json();
      if (res.ok) { setSaveMsg("Saved!"); loadRestaurant(); setTimeout(() => setSaveMsg(""), 2000); }
      else setSaveMsg(data.error || "Error saving");
    } catch { setSaveMsg("Error saving"); }
    setSaving(false);
  }

  async function handleSaveReservationSettings() {
    setSaving(true);
    setSaveMsg("");
    try {
      const res = await fetch("/api/restaurant", {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, ...resForm, page_layout: pageLayout, nav_sections: navSections }),
      });
      if (res.ok) { setSaveMsg("Settings saved!"); loadRestaurant(); setTimeout(() => setSaveMsg(""), 2000); }
      else { const d = await res.json(); setSaveMsg(d.error || "Error"); }
    } catch { setSaveMsg("Error saving"); }
    setSaving(false);
  }

  async function handleSaveDesign() {
    setSaving(true);
    setSaveMsg("");
    try {
      const res = await fetch("/api/restaurant", {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, ...resForm, page_layout: pageLayout, nav_sections: navSections }),
      });
      if (res.ok) { setSaveMsg("Design saved!"); loadRestaurant(); setTimeout(() => setSaveMsg(""), 2000); }
      else { const d = await res.json(); setSaveMsg(d.error || "Error"); }
    } catch { setSaveMsg("Error saving"); }
    setSaving(false);
  }

  async function handleHeroUpload(file: File) {
    try {
      const compressed = await compressImage(file, 1600, 0.8);
      setSaving(true);
      await fetch("/api/restaurant", {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, hero_image: compressed, page_layout: pageLayout, nav_sections: navSections }),
      });
      loadRestaurant();
      setSaving(false);
    } catch { setSaving(false); }
  }

  async function handleUpdateReservationStatus(id: number, status: string) {
    try {
      await fetch("/api/reservations", {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      setReservations(prev => prev.map(r => r.id === id ? { ...r, status } : r));
    } catch {}
  }

  // Menu handlers
  async function handleSaveMenuItem(e: FormEvent) {
    e.preventDefault();
    if (!menuForm.name.trim() || menuSaving) return;
    setMenuSaving(true);
    try {
      if (editingItem) {
        const res = await fetch("/api/menu", {
          method: "PUT", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: editingItem.id, ...menuForm }),
        });
        const data = await res.json();
        if (res.ok && data.item) {
          setMenuItems(prev => prev.map(i => i.id === editingItem.id ? data.item : i));
          setEditingItem(null);
          setShowMenuForm(false);
          resetMenuForm();
        }
      } else {
        const res = await fetch("/api/menu", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify(menuForm),
        });
        const data = await res.json();
        if (res.ok && data.item) {
          setMenuItems(prev => [...prev, data.item]);
          setShowMenuForm(false);
          resetMenuForm();
        }
      }
    } catch {}
    setMenuSaving(false);
  }

  function resetMenuForm() {
    setMenuForm({ name: "", description: "", price: "", category: "Main", image_data: null });
  }

  function startEditItem(item: MenuItem) {
    setEditingItem(item);
    setMenuForm({ name: item.name, description: item.description, price: item.price, category: item.category, image_data: item.image_data });
    setShowMenuForm(true);
  }

  async function handleDeleteMenuItem(id: number) {
    try { await fetch("/api/menu", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) }); setMenuItems(prev => prev.filter(i => i.id !== id)); } catch {}
  }

  function handleMenuDragStart(id: number) { setDragItem(id); }
  async function handleMenuDrop(targetId: number) {
    if (dragItem === null || dragItem === targetId) { setDragItem(null); return; }
    const items = [...menuItems];
    const fromIdx = items.findIndex(i => i.id === dragItem);
    const toIdx = items.findIndex(i => i.id === targetId);
    if (fromIdx === -1 || toIdx === -1) { setDragItem(null); return; }
    const [moved] = items.splice(fromIdx, 1);
    items.splice(toIdx, 0, moved);
    const reordered = items.map((item, idx) => ({ ...item, sort_order: idx }));
    setMenuItems(reordered);
    setDragItem(null);
    try {
      await fetch("/api/menu", {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reorder: true, items: reordered.map(i => ({ id: i.id, sort_order: i.sort_order })) }),
      });
    } catch {}
  }

  // Photo handlers
  async function handlePhotoUpload(files: FileList | null) {
    if (!files || files.length === 0 || photoUploading) return;
    setPhotoUploading(true);
    for (const file of Array.from(files)) {
      if (!file.type.startsWith("image/")) continue;
      try {
        const compressed = await compressImage(file, 1200, 0.75);
        const res = await fetch("/api/photos", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ photo_type: "gallery", image_data: compressed, caption: file.name.replace(/\.\w+$/, "") }),
        });
        const data = await res.json();
        if (res.ok && data.photo) setPhotos(prev => [...prev, data.photo]);
      } catch {}
    }
    setPhotoUploading(false);
  }

  async function handleDeletePhoto(id: number) {
    try { await fetch("/api/photos", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) }); setPhotos(prev => prev.filter(p => p.id !== id)); } catch {}
  }

  // Publish
  async function handlePublish() {
    setPublishing(true);
    try {
      const res = await fetch("/api/restaurant/publish", { method: "POST" });
      const data = await res.json();
      if (res.ok) { loadRestaurant(); setSaveMsg("Published! Your site is live."); setTimeout(() => setSaveMsg(""), 4000); }
      else setSaveMsg(data.error || "Failed to publish");
    } catch { setSaveMsg("Error publishing"); }
    setPublishing(false);
  }

  async function handleUnpublish() {
    setPublishing(true);
    try {
      await fetch("/api/restaurant/publish", { method: "DELETE" });
      loadRestaurant();
      setSaveMsg("Site unpublished");
      setTimeout(() => setSaveMsg(""), 3000);
    } catch {}
    setPublishing(false);
  }

  /* ------------------------------------------------------------------ */
  /* Render                                                              */
  /* ------------------------------------------------------------------ */

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--cream)" }}>
        <div className="text-center">
          <div className="w-8 h-8 border-2 rounded-full animate-spin mx-auto mb-3" style={{ borderColor: "var(--cream-dark)", borderTopColor: "var(--terracotta)" }} />
          <p className="text-sm" style={{ color: "var(--charcoal-light)" }}>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const inputCls = "lt-input w-full";
  const cardStyle = { background: "var(--warm-white)", border: "1px solid var(--cream-dark)" };
  const siteUrl = user?.slug ? `https://latable.nanocorp.app/r/${user.slug}` : null;

  const tabs: { key: Tab; label: string; icon: string }[] = [
    { key: "info", label: "Info", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" },
    { key: "menu", label: "Menu", icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" },
    { key: "photos", label: "Photos", icon: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" },
    { key: "reservations", label: "Reservations", icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" },
    { key: "design", label: "Design", icon: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" },
    { key: "preview", label: "Preview", icon: "M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" },
  ];

  const menuByCategory = CATEGORIES.reduce((acc, cat) => {
    const items = menuItems.filter(i => i.category === cat);
    if (items.length > 0) acc[cat] = items;
    return acc;
  }, {} as Record<string, MenuItem[]>);

  return (
    <div className="min-h-screen" style={{ background: "var(--cream)" }}>
      {/* Nav */}
      <nav className="border-b px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between max-w-7xl mx-auto" style={{ borderColor: "var(--cream-dark)" }}>
        <a href="/" className="text-lg sm:text-xl font-semibold tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>La Table</a>
        <div className="flex items-center gap-2 sm:gap-4">
          {user?.published && siteUrl && (
            <a href={`/r/${user.slug}`} target="_blank" className="text-xs font-medium px-3 py-1.5 rounded-full transition-colors" style={{ background: "var(--olive)", color: "white" }}>
              View live site
            </a>
          )}
          <span className="text-xs hidden sm:inline" style={{ color: "var(--charcoal-light)" }}>{user?.email}</span>
          <button onClick={handleSignOut} className="text-xs font-medium px-3 py-1.5 rounded-full transition-colors" style={{ color: "var(--charcoal-light)", border: "1px solid var(--cream-dark)" }}>
            Sign out
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className="lg:w-56 lg:min-h-[calc(100vh-4rem)] lg:border-r px-4 py-4 lg:py-6 flex lg:flex-col gap-1 overflow-x-auto" style={{ borderColor: "var(--cream-dark)" }}>
          {tabs.map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${tab === t.key ? "shadow-sm" : ""}`}
              style={{
                background: tab === t.key ? "var(--warm-white)" : "transparent",
                color: tab === t.key ? "var(--charcoal)" : "var(--charcoal-light)",
                border: tab === t.key ? "1px solid var(--cream-dark)" : "1px solid transparent",
              }}>
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d={t.icon} /></svg>
              {t.label}
            </button>
          ))}

          <div className="hidden lg:block mt-auto pt-6">
            <div className="rounded-lg p-3" style={cardStyle}>
              <span className="text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full inline-block mb-2" style={{
                background: user?.plan === "pro" ? "var(--terracotta-light)" : "var(--cream-dark)",
                color: user?.plan === "pro" ? "var(--terracotta-dark)" : "var(--charcoal-light)",
              }}>
                {user?.plan === "pro" ? "Pro" : "Free"}
              </span>
              {user?.plan !== "pro" && (
                <a href={PAYMENT_LINK} className="block text-center text-xs font-medium mt-2 px-3 py-2 rounded-full transition-colors" style={{ background: "var(--terracotta)", color: "white" }}>
                  Upgrade to Pro
                </a>
              )}
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 lg:py-8 max-w-4xl">
          {/* Save message toast */}
          {saveMsg && (
            <div className="fixed top-4 right-4 z-50 px-4 py-2.5 rounded-lg text-sm font-medium shadow-lg animate-fade-in" style={{
              background: saveMsg.includes("Error") || saveMsg.includes("Please") ? "#FEE2E2" : "#D1FAE5",
              color: saveMsg.includes("Error") || saveMsg.includes("Please") ? "#991B1B" : "#065F46",
            }}>
              {saveMsg}
            </div>
          )}

          {/* Header with publish */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <div>
              <h1 className="text-xl sm:text-2xl font-medium tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>
                {user?.restaurant_name || "Your Restaurant"}
              </h1>
              {user?.published && siteUrl && (
                <p className="text-xs mt-1" style={{ color: "var(--olive)" }}>
                  Live at <a href={siteUrl} target="_blank" className="underline">{siteUrl.replace("https://", "")}</a>
                </p>
              )}
            </div>
            <div className="flex items-center gap-2">
              {user?.published ? (
                <>
                  <span className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ background: "#D1FAE5", color: "#065F46" }}>Published</span>
                  <button onClick={handleUnpublish} disabled={publishing} className="text-xs font-medium px-4 py-2 rounded-full transition-colors" style={{ border: "1px solid var(--cream-dark)", color: "var(--charcoal-light)" }}>
                    Unpublish
                  </button>
                </>
              ) : (
                <button onClick={handlePublish} disabled={publishing || !user?.restaurant_name}
                  className="btn-primary !text-sm !px-5 !py-2.5 disabled:opacity-50">
                  {publishing ? "Publishing..." : "Publish & Go Live"}
                </button>
              )}
            </div>
          </div>

          {/* ============ INFO TAB ============ */}
          {tab === "info" && (
            <form onSubmit={handleSaveInfo} className="space-y-6">
              {/* Hero image */}
              <div className="rounded-xl overflow-hidden relative" style={cardStyle}>
                <div className="h-48 sm:h-56 relative flex items-center justify-center cursor-pointer"
                  style={{ background: user?.hero_image ? undefined : "linear-gradient(135deg, var(--terracotta-light), var(--gold-light))" }}
                  onClick={() => heroImageRef.current?.click()}>
                  {user?.hero_image && <img src={user.hero_image} alt="Hero" className="absolute inset-0 w-full h-full object-cover" />}
                  <div className="relative z-10 text-center" style={{ color: user?.hero_image ? "white" : "var(--charcoal)" }}>
                    <svg className="w-8 h-8 mx-auto mb-2 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    <p className="text-sm font-medium">{user?.hero_image ? "Change cover photo" : "Add a cover photo"}</p>
                  </div>
                  {user?.hero_image && <div className="absolute inset-0 bg-black/30" />}
                </div>
                <input ref={heroImageRef} type="file" accept="image/*" className="hidden" onChange={e => e.target.files?.[0] && handleHeroUpload(e.target.files[0])} />
              </div>

              <div className="rounded-xl p-5 sm:p-6 space-y-4" style={cardStyle}>
                <h2 className="text-lg font-medium" style={{ fontFamily: "var(--font-serif)" }}>Restaurant Information</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium mb-1.5">Restaurant name *</label>
                    <input value={form.restaurant_name} onChange={e => setForm(f => ({ ...f, restaurant_name: e.target.value }))} required placeholder="My Restaurant" className={inputCls} />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1.5">Cuisine type</label>
                    <input value={form.cuisine_type} onChange={e => setForm(f => ({ ...f, cuisine_type: e.target.value }))} placeholder="French Bistro, Italian, etc." className={inputCls} />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1.5">Tagline</label>
                  <input value={form.tagline} onChange={e => setForm(f => ({ ...f, tagline: e.target.value }))} placeholder="A short catchy phrase for your restaurant" className={inputCls} />
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1.5">Description</label>
                  <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Tell your customers about your restaurant..." rows={3} className={inputCls + " resize-none"} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium mb-1.5">Address</label>
                    <input value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} placeholder="123 Main St, City" className={inputCls} />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1.5">Phone</label>
                    <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="+1 (555) 000-0000" className={inputCls} />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1.5">Website URL slug</label>
                  <div className="flex items-center gap-0">
                    <span className="text-xs px-3 py-2.5 rounded-l-lg shrink-0" style={{ background: "var(--cream-dark)", color: "var(--charcoal-light)", border: "1.5px solid var(--cream-dark)", borderRight: "none" }}>latable.nanocorp.app/r/</span>
                    <input value={form.slug} onChange={e => setForm(f => ({ ...f, slug: slugify(e.target.value) }))} placeholder={slugify(form.restaurant_name || "my-restaurant")} className={inputCls + " rounded-l-none"} />
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="rounded-xl p-5 sm:p-6" style={cardStyle}>
                <h2 className="text-lg font-medium mb-4" style={{ fontFamily: "var(--font-serif)" }}>Hours of Operation</h2>
                <div className="space-y-2">
                  {DAYS.map(day => {
                    const h = form.hours[day] || { open: "11:30", close: "22:00", closed: false };
                    return (
                      <div key={day} className="flex items-center gap-3 flex-wrap">
                        <span className="w-12 text-xs font-medium capitalize">{DAY_LABELS[day]}</span>
                        <label className="lt-checkbox-label">
                          <input type="checkbox" checked={!h.closed}
                            onChange={e => setForm(f => ({ ...f, hours: { ...f.hours, [day]: { ...h, closed: !e.target.checked } } }))}
                            className="lt-checkbox" />
                          <span className="text-xs" style={{ color: "var(--charcoal-light)" }}>Open</span>
                        </label>
                        {!h.closed && (
                          <>
                            <input type="time" value={h.open} onChange={e => setForm(f => ({ ...f, hours: { ...f.hours, [day]: { ...h, open: e.target.value } } }))}
                              className="lt-input text-xs !px-2 !py-1.5 !rounded-lg" />
                            <span className="text-xs" style={{ color: "var(--charcoal-light)" }}>to</span>
                            <input type="time" value={h.close} onChange={e => setForm(f => ({ ...f, hours: { ...f.hours, [day]: { ...h, close: e.target.value } } }))}
                              className="lt-input text-xs !px-2 !py-1.5 !rounded-lg" />
                          </>
                        )}
                        {h.closed && <span className="text-xs italic" style={{ color: "var(--charcoal-light)" }}>Closed</span>}
                      </div>
                    );
                  })}
                </div>
              </div>

              <button type="submit" disabled={saving} className="btn-primary !text-sm !px-6 !py-2.5 disabled:opacity-60">
                {saving ? "Saving..." : "Save information"}
              </button>
            </form>
          )}

          {/* ============ MENU TAB ============ */}
          {tab === "menu" && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium" style={{ fontFamily: "var(--font-serif)" }}>Menu Editor</h2>
                <button onClick={() => { resetMenuForm(); setEditingItem(null); setShowMenuForm(!showMenuForm); }}
                  className="btn-primary !text-sm !px-4 !py-2">
                  {showMenuForm && !editingItem ? "Cancel" : "+ Add item"}
                </button>
              </div>

              {showMenuForm && (
                <form onSubmit={handleSaveMenuItem} className="rounded-xl p-4 sm:p-6 mb-6 space-y-3" style={cardStyle}>
                  <h3 className="text-sm font-semibold">{editingItem ? "Edit item" : "New menu item"}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium mb-1">Name *</label>
                      <input value={menuForm.name} onChange={e => setMenuForm(f => ({ ...f, name: e.target.value }))} required placeholder="e.g. Steak Frites" className={inputCls} />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Price</label>
                      <input value={menuForm.price} onChange={e => setMenuForm(f => ({ ...f, price: e.target.value }))} placeholder="e.g. $24" className={inputCls} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Description</label>
                    <input value={menuForm.description} onChange={e => setMenuForm(f => ({ ...f, description: e.target.value }))} placeholder="Short description" className={inputCls} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium mb-1">Category</label>
                      <select value={menuForm.category} onChange={e => setMenuForm(f => ({ ...f, category: e.target.value }))} className="lt-select w-full">
                        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Photo (optional)</label>
                      <input ref={menuImageRef} type="file" accept="image/*" className="hidden" onChange={e => { if (e.target.files?.[0]) compressImage(e.target.files[0], 400, 0.6).then(d => setMenuForm(f => ({ ...f, image_data: d }))); }} />
                      <button type="button" onClick={() => menuImageRef.current?.click()} className={inputCls + " text-left"}>
                        {menuForm.image_data ? "Image selected" : "Choose image..."}
                      </button>
                    </div>
                  </div>
                  {menuForm.image_data && (
                    <div className="flex items-center gap-3">
                      <img src={menuForm.image_data} alt="Preview" className="w-16 h-16 rounded-lg object-cover" />
                      <button type="button" onClick={() => setMenuForm(f => ({ ...f, image_data: null }))} className="text-xs text-red-500">Remove</button>
                    </div>
                  )}
                  <div className="flex gap-2">
                    <button type="submit" disabled={menuSaving} className="btn-primary !text-sm !px-6 !py-2.5 disabled:opacity-60">
                      {menuSaving ? "Saving..." : editingItem ? "Update item" : "Add to menu"}
                    </button>
                    {editingItem && (
                      <button type="button" onClick={() => { setEditingItem(null); setShowMenuForm(false); resetMenuForm(); }}
                        className="text-sm px-4 py-2.5 rounded-full" style={{ color: "var(--charcoal-light)", border: "1px solid var(--cream-dark)" }}>
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              )}

              {menuLoading ? (
                <p className="text-sm py-8 text-center" style={{ color: "var(--charcoal-light)" }}>Loading menu...</p>
              ) : menuItems.length === 0 ? (
                <div className="rounded-xl p-8 sm:p-12 text-center" style={cardStyle}>
                  <svg className="w-12 h-12 mx-auto mb-3 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                  <p className="text-sm font-medium mb-1">No menu items yet</p>
                  <p className="text-xs" style={{ color: "var(--charcoal-light)" }}>Add your first dish to get started</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {Object.entries(menuByCategory).map(([cat, items]) => (
                    <div key={cat}>
                      <h3 className="text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--terracotta)" }}>{cat}s</h3>
                      <div className="space-y-2">
                        {items.map(item => (
                          <div key={item.id} draggable onDragStart={() => handleMenuDragStart(item.id)} onDragOver={e => e.preventDefault()} onDrop={() => handleMenuDrop(item.id)}
                            className={`flex items-center gap-3 p-3 rounded-xl transition-all cursor-grab active:cursor-grabbing ${dragItem === item.id ? "opacity-50" : ""}`} style={cardStyle}>
                            <svg className="w-4 h-4 shrink-0 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" d="M4 8h16M4 16h16" /></svg>
                            {item.image_data ? (
                              <img src={item.image_data} alt={item.name} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                            ) : (
                              <div className="w-12 h-12 rounded-lg shrink-0 flex items-center justify-center" style={{ background: "var(--cream-dark)" }}>
                                <svg className="w-5 h-5 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253" /></svg>
                              </div>
                            )}
                            <div className="flex-1 min-w-0">
                              <h4 className="text-sm font-semibold truncate">{item.name}</h4>
                              {item.description && <p className="text-xs truncate" style={{ color: "var(--charcoal-light)" }}>{item.description}</p>}
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              {item.price && <span className="text-sm font-bold" style={{ color: "var(--terracotta)" }}>{item.price}</span>}
                              <button onClick={() => startEditItem(item)} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-blue-50 transition-colors" aria-label="Edit">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
                              </button>
                              <button onClick={() => handleDeleteMenuItem(item.id)} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-red-50 transition-colors" aria-label="Delete">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ============ PHOTOS TAB ============ */}
          {tab === "photos" && (
            <div>
              <h2 className="text-lg font-medium mb-4" style={{ fontFamily: "var(--font-serif)" }}>Photo Gallery</h2>

              <div
                className={`rounded-xl p-6 sm:p-10 text-center mb-6 transition-all cursor-pointer ${dragOver ? "scale-[1.01]" : ""}`}
                style={{ background: dragOver ? "var(--terracotta-light)" : "var(--warm-white)", border: `2px dashed ${dragOver ? "var(--terracotta)" : "var(--cream-dark)"}` }}
                onClick={() => fileInputRef.current?.click()}
                onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={e => { e.preventDefault(); setDragOver(false); handlePhotoUpload(e.dataTransfer.files); }}>
                <input ref={fileInputRef} type="file" accept="image/*" multiple className="hidden" onChange={e => handlePhotoUpload(e.target.files)} />
                {photoUploading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 rounded-full animate-spin" style={{ borderColor: "var(--cream-dark)", borderTopColor: "var(--terracotta)" }} />
                    <p className="text-sm" style={{ color: "var(--charcoal-light)" }}>Uploading...</p>
                  </div>
                ) : (
                  <>
                    <svg className="w-10 h-10 mx-auto mb-2 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    <p className="text-sm font-medium mb-1">Drag and drop photos here</p>
                    <p className="text-xs" style={{ color: "var(--charcoal-light)" }}>or click to browse. JPG, PNG, WebP. Auto-compressed.</p>
                  </>
                )}
              </div>

              {photosLoading ? (
                <p className="text-sm py-8 text-center" style={{ color: "var(--charcoal-light)" }}>Loading photos...</p>
              ) : photos.length === 0 ? (
                <div className="rounded-xl p-8 text-center" style={cardStyle}>
                  <p className="text-xs" style={{ color: "var(--charcoal-light)" }}>No photos yet. Add some to make your page shine!</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {photos.map(photo => (
                    <div key={photo.id} className="relative group rounded-xl overflow-hidden aspect-square" style={{ border: "1px solid var(--cream-dark)" }}>
                      <img src={photo.image_data} alt={photo.caption || "Photo"} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center">
                        <button onClick={() => handleDeletePhoto(photo.id)} className="opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8 rounded-full bg-white/90 flex items-center justify-center" aria-label="Delete photo">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                        </button>
                      </div>
                      {photo.caption && <div className="absolute bottom-0 left-0 right-0 px-2 py-1.5 text-xs text-white bg-black/40 truncate">{photo.caption}</div>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ============ RESERVATIONS TAB ============ */}
          {tab === "reservations" && (
            <div className="space-y-6">
              <div className="rounded-xl p-5 sm:p-6" style={cardStyle}>
                <h2 className="text-lg font-medium mb-4" style={{ fontFamily: "var(--font-serif)" }}>Reservation Settings</h2>

                <label className="lt-checkbox-label mb-4">
                  <input type="checkbox" checked={resForm.reservations_enabled}
                    onChange={e => setResForm(f => ({ ...f, reservations_enabled: e.target.checked }))}
                    className="lt-checkbox" />
                  <span className="text-sm font-medium">Enable reservation requests</span>
                </label>

                {resForm.reservations_enabled && (
                  <div className="space-y-4 pl-1">
                    <div>
                      <label className="block text-xs font-medium mb-1.5">Maximum party size</label>
                      <input type="number" min={1} max={50} value={resForm.max_party_size}
                        onChange={e => setResForm(f => ({ ...f, max_party_size: parseInt(e.target.value) || 10 }))}
                        className={inputCls + " max-w-[120px]"} />
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-2">Available days</label>
                      <div className="flex flex-wrap gap-2">
                        {DAYS.map(day => (
                          <button key={day} type="button"
                            onClick={() => setResForm(f => ({
                              ...f, available_days: f.available_days.includes(day) ? f.available_days.filter(d => d !== day) : [...f.available_days, day]
                            }))}
                            className="px-3 py-1.5 rounded-full text-xs font-medium transition-colors"
                            style={{
                              background: resForm.available_days.includes(day) ? "var(--terracotta)" : "var(--cream-dark)",
                              color: resForm.available_days.includes(day) ? "white" : "var(--charcoal-light)",
                            }}>
                            {DAY_LABELS[day]}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-2">Time slots</label>
                      <div className="flex flex-wrap gap-2 mb-2">
                        {resForm.time_slots.sort().map(slot => (
                          <span key={slot} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs" style={{ background: "var(--cream-dark)" }}>
                            {slot}
                            <button onClick={() => setResForm(f => ({ ...f, time_slots: f.time_slots.filter(s => s !== slot) }))}
                              className="text-red-400 hover:text-red-600">
                              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                            </button>
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <input type="time" value={newSlot} onChange={e => setNewSlot(e.target.value)} className="lt-input text-xs !px-2 !py-1.5 !rounded-lg" />
                        <button type="button" onClick={() => { if (newSlot && !resForm.time_slots.includes(newSlot)) { setResForm(f => ({ ...f, time_slots: [...f.time_slots, newSlot] })); setNewSlot(""); } }}
                          className="text-xs font-medium px-3 py-1.5 rounded-full" style={{ background: "var(--cream-dark)" }}>
                          Add slot
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <button type="button" onClick={handleSaveReservationSettings} disabled={saving}
                  className="btn-primary !text-sm !px-5 !py-2.5 mt-4 disabled:opacity-60">
                  {saving ? "Saving..." : "Save settings"}
                </button>
              </div>

              {/* Reservation list */}
              <div className="rounded-xl p-5 sm:p-6" style={cardStyle}>
                <h2 className="text-lg font-medium mb-4" style={{ fontFamily: "var(--font-serif)" }}>Incoming Reservations</h2>
                {resLoading ? (
                  <p className="text-sm text-center py-4" style={{ color: "var(--charcoal-light)" }}>Loading...</p>
                ) : reservations.length === 0 ? (
                  <p className="text-sm text-center py-6" style={{ color: "var(--charcoal-light)" }}>No reservations yet</p>
                ) : (
                  <div className="space-y-3">
                    {reservations.map(r => (
                      <div key={r.id} className="p-4 rounded-xl" style={{ background: "var(--cream)" }}>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold">{r.guest_name}</p>
                            <p className="text-xs mt-0.5" style={{ color: "var(--charcoal-light)" }}>
                              {r.reservation_date} at {r.reservation_time} &middot; {r.party_size} guest{r.party_size !== 1 ? "s" : ""}
                            </p>
                            {r.guest_email && <p className="text-xs mt-0.5" style={{ color: "var(--charcoal-light)" }}>{r.guest_email}</p>}
                            {r.guest_phone && <p className="text-xs mt-0.5" style={{ color: "var(--charcoal-light)" }}>{r.guest_phone}</p>}
                            {r.notes && <p className="text-xs mt-1 italic" style={{ color: "var(--charcoal-light)" }}>&ldquo;{r.notes}&rdquo;</p>}
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <select
                              value={r.status}
                              onChange={e => handleUpdateReservationStatus(r.id, e.target.value)}
                              className="lt-select text-xs !py-1 !px-2 !rounded-lg"
                            >
                              <option value="pending">Pending</option>
                              <option value="confirmed">Confirmed</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ============ DESIGN TAB ============ */}
          {tab === "design" && (
            <div className="space-y-6">
              {/* Layout Picker */}
              <div className="rounded-xl p-5 sm:p-6" style={cardStyle}>
                <h2 className="text-lg font-medium mb-4" style={{ fontFamily: "var(--font-serif)" }}>Page Layout</h2>
                <p className="text-xs mb-4" style={{ color: "var(--charcoal-light)" }}>Choose how your restaurant page looks to visitors.</p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {LAYOUTS.map(l => (
                    <button key={l.id} type="button" onClick={() => setPageLayout(l.id)}
                      className="text-left p-4 rounded-xl transition-all"
                      style={{
                        border: pageLayout === l.id ? "2px solid var(--terracotta)" : "2px solid var(--cream-dark)",
                        background: pageLayout === l.id ? "var(--warm-white)" : "transparent",
                      }}>
                      {/* Layout Preview */}
                      <div className="rounded-lg overflow-hidden mb-3 aspect-[4/3]" style={{ background: "var(--cream-dark)" }}>
                        <div className="w-full h-full flex flex-col">
                          {/* Mini hero */}
                          <div className={`bg-gray-700 flex items-end ${l.id === "modern" ? "h-2/3" : l.id === "minimal" ? "h-1/4" : "h-2/5"}`}>
                            <div className={`p-2 ${l.id === "modern" ? "text-left" : "text-center w-full"}`}>
                              <div className="w-8 h-1 bg-white/60 rounded mb-1" style={l.id === "modern" ? {} : { margin: "0 auto 4px auto" }} />
                              <div className="w-12 h-0.5 bg-white/40 rounded" style={l.id === "modern" ? {} : { margin: "0 auto" }} />
                            </div>
                          </div>
                          {/* Mini content */}
                          <div className="flex-1 p-2 space-y-1" style={{ background: "var(--cream)" }}>
                            {l.id === "modern" ? (
                              <div className="grid grid-cols-2 gap-1">
                                <div className="h-3 rounded bg-white" /><div className="h-3 rounded bg-white" />
                                <div className="h-3 rounded bg-white" /><div className="h-3 rounded bg-white" />
                              </div>
                            ) : l.id === "minimal" ? (
                              <>
                                <div className="h-2 w-full rounded bg-white/60" />
                                <div className="h-2 w-3/4 rounded bg-white/40" />
                                <div className="h-2 w-full rounded bg-white/60" />
                              </>
                            ) : (
                              <>
                                <div className="h-2 w-3/4 rounded bg-white/60 mx-auto" />
                                <div className="h-2 w-1/2 rounded bg-white/40 mx-auto" />
                                <div className="h-2 w-2/3 rounded bg-white/60 mx-auto" />
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <h3 className="text-sm font-semibold mb-1" style={{ color: pageLayout === l.id ? "var(--terracotta)" : "var(--charcoal)" }}>{l.name}</h3>
                      <p className="text-xs leading-relaxed" style={{ color: "var(--charcoal-light)" }}>{l.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Navigation Sections */}
              <div className="rounded-xl p-5 sm:p-6" style={cardStyle}>
                <h2 className="text-lg font-medium mb-4" style={{ fontFamily: "var(--font-serif)" }}>Navigation Sections</h2>
                <p className="text-xs mb-4" style={{ color: "var(--charcoal-light)" }}>Toggle sections on/off and rename them. These appear in the side navigation on your page.</p>

                <div className="space-y-3">
                  {navSections.map((section, idx) => (
                    <div key={section.id} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "var(--cream)" }}>
                      <label className="lt-checkbox-label shrink-0">
                        <input type="checkbox" checked={section.active}
                          onChange={e => {
                            const updated = [...navSections];
                            updated[idx] = { ...updated[idx], active: e.target.checked };
                            setNavSections(updated);
                          }}
                          className="lt-checkbox" />
                      </label>
                      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div>
                          <label className="text-[10px] uppercase tracking-wider font-medium block mb-0.5" style={{ color: "var(--charcoal-light)" }}>English</label>
                          <input value={section.label_en}
                            onChange={e => {
                              const updated = [...navSections];
                              updated[idx] = { ...updated[idx], label_en: e.target.value };
                              setNavSections(updated);
                            }}
                            className="lt-input w-full text-xs !py-1.5 !px-2" />
                        </div>
                        <div>
                          <label className="text-[10px] uppercase tracking-wider font-medium block mb-0.5" style={{ color: "var(--charcoal-light)" }}>French</label>
                          <input value={section.label_fr}
                            onChange={e => {
                              const updated = [...navSections];
                              updated[idx] = { ...updated[idx], label_fr: e.target.value };
                              setNavSections(updated);
                            }}
                            className="lt-input w-full text-xs !py-1.5 !px-2" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button type="button" onClick={handleSaveDesign} disabled={saving}
                className="btn-primary !text-sm !px-6 !py-2.5 disabled:opacity-60">
                {saving ? "Saving..." : "Save design settings"}
              </button>
            </div>
          )}

          {/* ============ PREVIEW TAB ============ */}
          {tab === "preview" && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium" style={{ fontFamily: "var(--font-serif)" }}>Live Preview</h2>
                {user?.published && siteUrl && (
                  <a href={siteUrl} target="_blank" className="text-xs font-medium px-3 py-1.5 rounded-full" style={{ background: "var(--olive)", color: "white" }}>
                    Open live site
                  </a>
                )}
              </div>

              <div className="rounded-xl overflow-hidden shadow-lg" style={{ border: "1px solid var(--cream-dark)" }}>
                {/* Browser chrome */}
                <div className="flex items-center gap-2 px-4 py-2.5" style={{ background: "var(--cream-dark)" }}>
                  <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-yellow-400/60" /><div className="w-2.5 h-2.5 rounded-full bg-green-400/60" /></div>
                  <div className="flex-1 text-center text-xs truncate" style={{ color: "var(--charcoal-light)" }}>
                    {siteUrl ? siteUrl.replace("https://", "") : "latable.nanocorp.app/r/your-restaurant"}
                  </div>
                </div>

                {/* Preview content */}
                <div className="bg-white max-h-[70vh] overflow-y-auto">
                  {/* Hero */}
                  <div className={`relative flex items-center justify-center text-center ${pageLayout === "modern" ? "h-64 items-end" : pageLayout === "minimal" ? "h-40" : "h-56 sm:h-72"}`}
                    style={{ background: user?.hero_image ? undefined : "linear-gradient(135deg, #2C2C2C 0%, #4A4A4A 100%)" }}>
                    {user?.hero_image && <img src={user.hero_image} alt="" className="absolute inset-0 w-full h-full object-cover" />}
                    <div className="absolute inset-0 bg-black/40" />
                    <div className={`relative z-10 px-6 text-white ${pageLayout === "modern" ? "text-left pb-6 pl-8" : ""}`}>
                      <h2 className="text-2xl sm:text-4xl font-bold mb-2" style={{ fontFamily: "var(--font-serif)" }}>
                        {user?.restaurant_name || "Your Restaurant"}
                      </h2>
                      {user?.cuisine_type && <p className="text-sm uppercase tracking-widest opacity-80">{user.cuisine_type}</p>}
                      {user?.tagline && <p className="text-base mt-2 opacity-90 italic">{user.tagline}</p>}
                    </div>
                  </div>

                  {/* Menu preview */}
                  {menuItems.length > 0 && (
                    <div className="px-6 py-8" style={{ background: "var(--cream)" }}>
                      <h3 className="text-xl font-bold text-center mb-6" style={{ fontFamily: "var(--font-serif)" }}>Our Menu</h3>
                      {Object.entries(menuByCategory).map(([cat, items]) => (
                        <div key={cat} className="mb-6">
                          <h4 className="text-sm font-bold uppercase tracking-wider mb-3" style={{ color: "var(--terracotta)" }}>{cat}s</h4>
                          {items.map(item => (
                            <div key={item.id} className="flex justify-between items-start py-2 border-b" style={{ borderColor: "var(--cream-dark)" }}>
                              <div className="flex-1 pr-4">
                                <p className="text-sm font-semibold">{item.name}</p>
                                {item.description && <p className="text-xs mt-0.5" style={{ color: "var(--charcoal-light)" }}>{item.description}</p>}
                              </div>
                              {item.price && <span className="text-sm font-bold shrink-0" style={{ color: "var(--terracotta)" }}>{item.price}</span>}
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Photos preview */}
                  {photos.length > 0 && (
                    <div className="px-6 py-8 bg-white">
                      <h3 className="text-xl font-bold text-center mb-6" style={{ fontFamily: "var(--font-serif)" }}>Gallery</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {photos.slice(0, 6).map(p => (
                          <div key={p.id} className="aspect-square rounded-lg overflow-hidden">
                            <img src={p.image_data} alt={p.caption || ""} className="w-full h-full object-cover" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Contact preview */}
                  <div className="px-6 py-8" style={{ background: "var(--charcoal)", color: "white" }}>
                    <h3 className="text-xl font-bold text-center mb-4" style={{ fontFamily: "var(--font-serif)" }}>Contact</h3>
                    <div className="text-center text-sm space-y-1 opacity-80">
                      {user?.address && <p>{user.address}</p>}
                      {user?.phone && <p>{user.phone}</p>}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
