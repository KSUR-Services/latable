"use client";

import { useEffect, useState, useRef, type FormEvent } from "react";
import { useRouter } from "next/navigation";

interface User {
  id: number;
  email: string;
  restaurantName: string | null;
  plan: string;
  createdAt: string;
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

const PAYMENT_LINK = "https://buy.stripe.com/aFafZi1z6cPd36q0KfeMV0a";

function compressImage(file: File, maxWidth = 800, quality = 0.7): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let w = img.width;
        let h = img.height;
        if (w > maxWidth) {
          h = (h * maxWidth) / w;
          w = maxWidth;
        }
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

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"menu" | "photos">("menu");
  const router = useRouter();

  // Menu state
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [menuLoading, setMenuLoading] = useState(false);
  const [showMenuForm, setShowMenuForm] = useState(false);
  const [menuName, setMenuName] = useState("");
  const [menuDesc, setMenuDesc] = useState("");
  const [menuPrice, setMenuPrice] = useState("");
  const [menuCategory, setMenuCategory] = useState("Main");
  const [menuImage, setMenuImage] = useState<string | null>(null);
  const [menuSaving, setMenuSaving] = useState(false);

  // Photo state
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [photosLoading, setPhotosLoading] = useState(false);
  const [photoUploading, setPhotoUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const menuImageRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/auth/session")
      .then((res) => res.json())
      .then((data) => {
        if (!data.authenticated) {
          router.replace("/auth/signin");
          return;
        }
        setUser(data.user);
        setLoading(false);
      })
      .catch(() => router.replace("/auth/signin"));
  }, [router]);

  // Load menu items
  useEffect(() => {
    if (!user) return;
    setMenuLoading(true);
    fetch("/api/menu")
      .then((r) => r.json())
      .then((d) => setMenuItems(d.items || []))
      .catch(() => {})
      .finally(() => setMenuLoading(false));
  }, [user]);

  // Load photos
  useEffect(() => {
    if (!user) return;
    setPhotosLoading(true);
    fetch("/api/photos")
      .then((r) => r.json())
      .then((d) => setPhotos(d.photos || []))
      .catch(() => {})
      .finally(() => setPhotosLoading(false));
  }, [user]);

  async function handleSignOut() {
    await fetch("/api/auth/signout", { method: "POST" });
    router.replace("/auth/signin");
  }

  async function handleAddMenuItem(e: FormEvent) {
    e.preventDefault();
    if (!menuName.trim() || menuSaving) return;
    setMenuSaving(true);
    try {
      const res = await fetch("/api/menu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: menuName.trim(), description: menuDesc, price: menuPrice, category: menuCategory, image_data: menuImage }),
      });
      const data = await res.json();
      if (res.ok && data.item) {
        setMenuItems((prev) => [...prev, data.item]);
        setMenuName("");
        setMenuDesc("");
        setMenuPrice("");
        setMenuCategory("Main");
        setMenuImage(null);
        setShowMenuForm(false);
      }
    } catch {}
    setMenuSaving(false);
  }

  async function handleDeleteMenuItem(id: number) {
    try {
      await fetch("/api/menu", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      setMenuItems((prev) => prev.filter((i) => i.id !== id));
    } catch {}
  }

  async function handleMenuImageSelect(file: File) {
    try {
      const compressed = await compressImage(file, 400, 0.6);
      setMenuImage(compressed);
    } catch {}
  }

  async function handlePhotoUpload(files: FileList | null) {
    if (!files || files.length === 0 || photoUploading) return;
    setPhotoUploading(true);
    for (const file of Array.from(files)) {
      if (!file.type.startsWith("image/")) continue;
      try {
        const compressed = await compressImage(file, 1200, 0.75);
        const res = await fetch("/api/photos", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ photo_type: "dish", image_data: compressed, caption: file.name.replace(/\.\w+$/, "") }),
        });
        const data = await res.json();
        if (res.ok && data.photo) {
          setPhotos((prev) => [...prev, data.photo]);
        }
      } catch {}
    }
    setPhotoUploading(false);
  }

  async function handleDeletePhoto(id: number) {
    try {
      await fetch("/api/photos", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      setPhotos((prev) => prev.filter((p) => p.id !== id));
    } catch {}
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--cream)" }}>
        <p style={{ color: "var(--charcoal-light)" }}>Loading...</p>
      </div>
    );
  }

  const inputStyle = {
    background: "var(--warm-white)",
    border: "1.5px solid var(--cream-dark)",
    color: "var(--charcoal)",
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--cream)" }}>
      {/* Nav */}
      <nav className="border-b px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between max-w-6xl mx-auto" style={{ borderColor: "var(--cream-dark)" }}>
        <a href="/" className="text-lg sm:text-xl font-semibold tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>
          La Table
        </a>
        <div className="flex items-center gap-2 sm:gap-4">
          <span className="text-xs sm:text-sm hidden sm:inline" style={{ color: "var(--charcoal-light)" }}>{user?.email}</span>
          <button onClick={handleSignOut} className="text-xs sm:text-sm font-medium px-3 sm:px-4 py-1.5 sm:py-2 rounded-full transition-colors" style={{ color: "var(--charcoal-light)", border: "1px solid var(--cream-dark)" }}>
            Sign out
          </button>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-12">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-medium tracking-tight mb-1 sm:mb-2" style={{ fontFamily: "var(--font-serif)" }}>
            Welcome{user?.restaurantName ? `, ${user.restaurantName}` : ""}
          </h1>
          <p className="text-sm" style={{ color: "var(--charcoal-light)" }}>Manage your restaurant website</p>
        </div>

        {/* Plan card */}
        <div className="rounded-xl p-4 sm:p-6 mb-6 sm:mb-8" style={{ background: "var(--warm-white)", border: "1px solid var(--cream-dark)" }}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full inline-block mb-2" style={{
                background: user?.plan === "pro" ? "var(--terracotta-light)" : "var(--cream-dark)",
                color: user?.plan === "pro" ? "var(--terracotta-dark)" : "var(--charcoal-light)",
              }}>
                {user?.plan === "pro" ? "Pro" : "Free"} plan
              </span>
              <p className="text-sm" style={{ color: "var(--charcoal-light)" }}>
                {user?.plan === "pro"
                  ? "Your Pro website is ready to customize. Add your menu, photos, and go live."
                  : "Upgrade to Pro for unlimited menu items, photo gallery, and reservation form."}
              </p>
            </div>
            {user?.plan !== "pro" && (
              <a href={PAYMENT_LINK} className="btn-primary !text-sm !px-5 !py-2.5 shrink-0 text-center">
                Upgrade to Pro - $49
              </a>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 p-1 rounded-full inline-flex" style={{ background: "var(--cream-dark)" }}>
          {(["menu", "photos"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)} className="px-4 sm:px-6 py-2 rounded-full text-sm font-medium transition-all capitalize" style={{
              background: tab === t ? "white" : "transparent",
              color: tab === t ? "var(--charcoal)" : "var(--charcoal-light)",
              boxShadow: tab === t ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
            }}>
              {t === "menu" ? "Menu Items" : "Photos"}
            </button>
          ))}
        </div>

        {/* Menu Tab */}
        {tab === "menu" && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-medium" style={{ fontFamily: "var(--font-serif)" }}>Your Menu</h2>
              <button onClick={() => setShowMenuForm(!showMenuForm)} className="btn-primary !text-sm !px-4 !py-2">
                {showMenuForm ? "Cancel" : "+ Add item"}
              </button>
            </div>

            {/* Add menu item form */}
            {showMenuForm && (
              <form onSubmit={handleAddMenuItem} className="rounded-xl p-4 sm:p-6 mb-6 space-y-3" style={{ background: "var(--warm-white)", border: "1px solid var(--cream-dark)" }}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium mb-1">Dish name *</label>
                    <input value={menuName} onChange={(e) => setMenuName(e.target.value)} required placeholder="e.g. Steak Frites" className="w-full px-3 py-2.5 rounded-lg text-sm outline-none" style={inputStyle} />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Price</label>
                    <input value={menuPrice} onChange={(e) => setMenuPrice(e.target.value)} placeholder="e.g. $24" className="w-full px-3 py-2.5 rounded-lg text-sm outline-none" style={inputStyle} />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Description</label>
                  <input value={menuDesc} onChange={(e) => setMenuDesc(e.target.value)} placeholder="Short description of the dish" className="w-full px-3 py-2.5 rounded-lg text-sm outline-none" style={inputStyle} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium mb-1">Category</label>
                    <select value={menuCategory} onChange={(e) => setMenuCategory(e.target.value)} className="w-full px-3 py-2.5 rounded-lg text-sm outline-none" style={inputStyle}>
                      {["Starter", "Main", "Dessert", "Drink", "Side", "Special"].map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Photo (optional)</label>
                    <input ref={menuImageRef} type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && handleMenuImageSelect(e.target.files[0])} />
                    <button type="button" onClick={() => menuImageRef.current?.click()} className="w-full px-3 py-2.5 rounded-lg text-sm text-left" style={inputStyle}>
                      {menuImage ? "Image selected" : "Choose image..."}
                    </button>
                  </div>
                </div>
                {menuImage && (
                  <div className="flex items-center gap-3">
                    <img src={menuImage} alt="Preview" className="w-16 h-16 rounded-lg object-cover" />
                    <button type="button" onClick={() => setMenuImage(null)} className="text-xs text-red-500">Remove</button>
                  </div>
                )}
                <button type="submit" disabled={menuSaving} className="btn-primary !text-sm !px-6 !py-2.5 disabled:opacity-60">
                  {menuSaving ? "Saving..." : "Add to menu"}
                </button>
              </form>
            )}

            {/* Menu items list */}
            {menuLoading ? (
              <p className="text-sm py-8 text-center" style={{ color: "var(--charcoal-light)" }}>Loading menu...</p>
            ) : menuItems.length === 0 ? (
              <div className="rounded-xl p-8 sm:p-12 text-center" style={{ background: "var(--warm-white)", border: "1px solid var(--cream-dark)" }}>
                <p className="text-3xl mb-3">&#x1F37D;&#xFE0F;</p>
                <p className="text-sm font-medium mb-1">No menu items yet</p>
                <p className="text-xs" style={{ color: "var(--charcoal-light)" }}>Add your first dish to get started</p>
              </div>
            ) : (
              <div className="space-y-3">
                {menuItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 p-3 sm:p-4 rounded-xl" style={{ background: "var(--warm-white)", border: "1px solid var(--cream-dark)" }}>
                    {item.image_data ? (
                      <img src={item.image_data} alt={item.name} className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg object-cover shrink-0" />
                    ) : (
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg shrink-0 flex items-center justify-center text-xl" style={{ background: "var(--cream-dark)" }}>&#x1F37D;&#xFE0F;</div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h4 className="text-sm font-semibold truncate">{item.name}</h4>
                          {item.description && <p className="text-xs truncate" style={{ color: "var(--charcoal-light)" }}>{item.description}</p>}
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {item.price && <span className="text-sm font-bold" style={{ color: "var(--terracotta)" }}>{item.price}</span>}
                          <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "var(--cream-dark)" }}>{item.category}</span>
                        </div>
                      </div>
                    </div>
                    <button onClick={() => handleDeleteMenuItem(item.id)} className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full hover:bg-red-50 transition-colors" aria-label="Delete">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Photos Tab */}
        {tab === "photos" && (
          <div>
            <h2 className="text-lg font-medium mb-4" style={{ fontFamily: "var(--font-serif)" }}>Your Photos</h2>

            {/* Upload zone */}
            <div
              className={`rounded-xl p-6 sm:p-10 text-center mb-6 transition-all cursor-pointer ${dragOver ? "scale-[1.02]" : ""}`}
              style={{
                background: dragOver ? "var(--terracotta-light)" : "var(--warm-white)",
                border: `2px dashed ${dragOver ? "var(--terracotta)" : "var(--cream-dark)"}`,
              }}
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => { e.preventDefault(); setDragOver(false); handlePhotoUpload(e.dataTransfer.files); }}
            >
              <input ref={fileInputRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => handlePhotoUpload(e.target.files)} />
              {photoUploading ? (
                <p className="text-sm" style={{ color: "var(--charcoal-light)" }}>Uploading and compressing...</p>
              ) : (
                <>
                  <p className="text-3xl mb-2">&#x1F4F7;</p>
                  <p className="text-sm font-medium mb-1">Drag and drop photos here</p>
                  <p className="text-xs" style={{ color: "var(--charcoal-light)" }}>or click to browse. JPG, PNG, WebP. Auto-compressed.</p>
                </>
              )}
            </div>

            {/* Photo grid */}
            {photosLoading ? (
              <p className="text-sm py-8 text-center" style={{ color: "var(--charcoal-light)" }}>Loading photos...</p>
            ) : photos.length === 0 ? (
              <div className="rounded-xl p-8 text-center" style={{ background: "var(--warm-white)", border: "1px solid var(--cream-dark)" }}>
                <p className="text-xs" style={{ color: "var(--charcoal-light)" }}>No photos uploaded yet. Add some to make your page shine!</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {photos.map((photo) => (
                  <div key={photo.id} className="relative group rounded-xl overflow-hidden aspect-square" style={{ border: "1px solid var(--cream-dark)" }}>
                    <img src={photo.image_data} alt={photo.caption || "Photo"} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center">
                      <button onClick={() => handleDeletePhoto(photo.id)} className="opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8 rounded-full bg-white/90 flex items-center justify-center" aria-label="Delete photo">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                      </button>
                    </div>
                    {photo.caption && (
                      <div className="absolute bottom-0 left-0 right-0 px-2 py-1.5 text-xs text-white bg-black/40 truncate">{photo.caption}</div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
