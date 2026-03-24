"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { LanguageProvider, useLanguage } from "@/lib/language-context";
import type { Locale } from "@/lib/translations";

const PAYMENT_LINK = "https://buy.stripe.com/aFafZi1z6cPd36q0KfeMV0a";
const FREE_SIGNUP_LINK = "/auth/signup";

/* ─── Language Selector ─── */
function LanguageSelector() {
  const { locale, setLocale } = useLanguage();
  return (
    <div className="relative flex items-center gap-1 rounded-full p-0.5" style={{ background: "var(--cream-dark)" }}>
      {(["en", "fr"] as Locale[]).map((lang) => (
        <button
          key={lang}
          onClick={() => setLocale(lang)}
          className="relative px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full transition-all duration-300"
          style={{
            background: locale === lang ? "white" : "transparent",
            color: locale === lang ? "var(--charcoal)" : "var(--charcoal-light)",
            boxShadow: locale === lang ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
          }}
        >
          {lang}
        </button>
      ))}
    </div>
  );
}

/* ─── Navbar ─── */
function Navbar() {
  const { t, locale } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isFr = locale === "fr";

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => { if (window.innerWidth >= 768) setMobileOpen(false); };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const navLinks = [
    { href: "#how-it-works", label: t.nav.howItWorks },
    { href: "#features", label: t.nav.features },
    { href: "#menu-preview", label: "Menu" },
    { href: "#pricing", label: t.nav.pricing },
    { href: "#faq", label: t.nav.faq },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[var(--cream)]/85 border-b border-[var(--charcoal)]/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#" className="text-xl font-semibold tracking-tight shrink-0" style={{ fontFamily: "var(--font-serif)" }}>
          La Table
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium transition-colors duration-200 hover:opacity-70" style={{ color: "var(--charcoal-light)" }}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSelector />
          <a href="/auth/signin" className="hidden sm:inline-flex text-sm font-medium px-4 py-2 rounded-full transition-colors duration-200" style={{ color: "var(--charcoal-light)" }}>
            {isFr ? "Connexion" : "Sign in"}
          </a>
          <a href={FREE_SIGNUP_LINK} className="hidden sm:inline-flex btn-primary text-sm !px-4 !py-2">
            {t.nav.getStarted}
          </a>
          {/* Hamburger */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded-lg" aria-label="Toggle menu">
            <span className="block w-5 h-0.5 rounded-full transition-all duration-300" style={{ background: "var(--charcoal)", transform: mobileOpen ? "rotate(45deg) translate(2px, 2px)" : "none" }} />
            <span className="block w-5 h-0.5 rounded-full mt-1 transition-all duration-300" style={{ background: "var(--charcoal)", opacity: mobileOpen ? 0 : 1 }} />
            <span className="block w-5 h-0.5 rounded-full mt-1 transition-all duration-300" style={{ background: "var(--charcoal)", transform: mobileOpen ? "rotate(-45deg) translate(2px, -2px)" : "none" }} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 top-16 z-40 bg-[var(--cream)] overflow-y-auto">
          <div className="flex flex-col px-6 py-8 gap-1">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="text-lg font-medium py-3 border-b transition-colors" style={{ color: "var(--charcoal)", borderColor: "var(--cream-dark)" }}>
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-3 mt-6">
              <a href="/auth/signin" className="btn-secondary text-center justify-center !text-sm">
                {isFr ? "Connexion" : "Sign in"}
              </a>
              <a href={FREE_SIGNUP_LINK} className="btn-primary text-center justify-center !text-sm">
                {t.nav.getStarted}
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

/* ─── Hero ─── */
function Hero() {
  const { t } = useLanguage();
  return (
    <section className="pt-24 pb-12 sm:pt-28 sm:pb-16 md:pt-36 md:pb-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-6 sm:mb-8 animate-fade-in" style={{ background: "var(--terracotta-light)", color: "var(--terracotta-dark)" }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "var(--terracotta)" }} />
            {t.hero.badge}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.1] mb-4 sm:mb-6 animate-fade-in-up" style={{ fontFamily: "var(--font-serif)" }}>
            {t.hero.headline}
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl font-medium mb-4 sm:mb-6 animate-fade-in-up delay-100" style={{ color: "var(--terracotta)", fontFamily: "var(--font-serif)" }}>
            {t.hero.headlineAccent}
          </p>

          <p className="text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-8 sm:mb-10 animate-fade-in-up delay-200 px-2" style={{ color: "var(--charcoal-light)" }}>
            {t.hero.subheadline}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-10 animate-fade-in-up delay-300">
            <a href={PAYMENT_LINK} className="btn-primary w-full sm:w-auto text-center justify-center">
              {t.hero.ctaPrimary} <span aria-hidden="true">&rarr;</span>
            </a>
            <a href="/demo" className="btn-secondary w-full sm:w-auto text-center justify-center">
              {t.hero.ctaSecondary} <span aria-hidden="true">&rarr;</span>
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-6 animate-fade-in-up delay-400">
            {t.hero.badges.map((badge, i) => (
              <span key={i} className="flex items-center gap-1.5 text-xs sm:text-sm" style={{ color: "var(--charcoal-light)" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--olive)" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12" /></svg>
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Problem ─── */
function Problem() {
  const { t } = useLanguage();
  return (
    <section className="py-12 sm:py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3 sm:mb-4" style={{ color: "var(--terracotta)" }}>{t.problem.label}</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>{t.problem.headline}</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-10">
          {t.problem.stats.map((stat, i) => (
            <div key={i} className="text-center p-4 sm:p-6 rounded-xl" style={{ background: "var(--warm-white)" }}>
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2" style={{ color: "var(--terracotta)", fontFamily: "var(--font-serif)" }}>{stat.value}</div>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--charcoal-light)" }}>{stat.label}</p>
            </div>
          ))}
        </div>

        <p className="text-center text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--charcoal-light)" }}>{t.problem.description}</p>
      </div>
    </section>
  );
}

/* ─── Solution ─── */
function Solution() {
  const { t } = useLanguage();
  return (
    <section className="py-12 sm:py-16 md:py-24" style={{ background: "var(--warm-white)" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3 sm:mb-4" style={{ color: "var(--olive)" }}>{t.solution.label}</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>{t.solution.headline}</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {t.solution.points.map((point, i) => (
            <div key={i} className="text-center p-4 sm:p-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4" style={{ background: "var(--olive-light)", opacity: 0.2 }}>
                <span className="text-base sm:text-lg font-bold" style={{ color: "var(--olive)" }}>{i + 1}</span>
              </div>
              <h3 className="text-base sm:text-lg font-semibold mb-2" style={{ fontFamily: "var(--font-serif)" }}>{point.title}</h3>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--charcoal-light)" }}>{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── How It Works ─── */
function HowItWorksIllustration({ step }: { step: number }) {
  const illustrations = [
    // Step 1: Sign up form
    <div key={0} className="rounded-xl overflow-hidden" style={{ background: "var(--warm-white)", border: "1px solid var(--cream-dark)" }}>
      <div className="p-4 sm:p-6">
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full mb-3 sm:mb-4 flex items-center justify-center" style={{ background: "var(--terracotta-light)" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--terracotta-dark)" strokeWidth="2" strokeLinecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
        </div>
        <div className="space-y-2 sm:space-y-3">
          <div className="h-3 rounded-full w-3/4" style={{ background: "var(--cream-dark)" }} />
          <div className="h-8 sm:h-10 rounded-lg" style={{ background: "var(--cream-dark)" }} />
          <div className="h-3 rounded-full w-1/2" style={{ background: "var(--cream-dark)" }} />
          <div className="h-8 sm:h-10 rounded-lg" style={{ background: "var(--cream-dark)" }} />
          <div className="h-8 sm:h-10 rounded-full mt-3 sm:mt-4" style={{ background: "var(--terracotta)", opacity: 0.7 }} />
        </div>
      </div>
    </div>,
    // Step 2: Content editor
    <div key={1} className="rounded-xl overflow-hidden" style={{ background: "var(--warm-white)", border: "1px solid var(--cream-dark)" }}>
      <div className="p-4 sm:p-6">
        <div className="flex gap-2 mb-3 sm:mb-4">
          <div className="h-6 sm:h-8 px-3 rounded-full flex items-center text-xs font-medium" style={{ background: "var(--terracotta-light)", color: "var(--terracotta-dark)" }}>Menu</div>
          <div className="h-6 sm:h-8 px-3 rounded-full flex items-center text-xs font-medium" style={{ background: "var(--cream-dark)" }}>Photos</div>
          <div className="h-6 sm:h-8 px-3 rounded-full flex items-center text-xs font-medium" style={{ background: "var(--cream-dark)" }}>Info</div>
        </div>
        <div className="space-y-2 sm:space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-2 sm:gap-3 p-2 rounded-lg" style={{ background: "var(--cream)" }}>
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg shrink-0" style={{ background: `hsl(${20 + i * 30}, 40%, 75%)` }} />
              <div className="flex-1 min-w-0">
                <div className="h-2.5 rounded-full w-2/3 mb-1" style={{ background: "var(--cream-dark)" }} />
                <div className="h-2 rounded-full w-1/3" style={{ background: "var(--cream-dark)" }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>,
    // Step 3: Live website
    <div key={2} className="rounded-xl overflow-hidden" style={{ background: "var(--warm-white)", border: "1px solid var(--cream-dark)" }}>
      <div className="p-4 sm:p-6">
        <div className="flex items-center gap-2 mb-3 sm:mb-4 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg" style={{ background: "var(--cream)" }}>
          <div className="flex gap-1">
            <span className="w-2 h-2 rounded-full" style={{ background: "#FF5F56" }} />
            <span className="w-2 h-2 rounded-full" style={{ background: "#FFBD2E" }} />
            <span className="w-2 h-2 rounded-full" style={{ background: "#27C93F" }} />
          </div>
          <div className="text-xs truncate" style={{ color: "var(--charcoal-light)" }}>yourrestaurant.latable.co</div>
        </div>
        <div className="h-16 sm:h-20 rounded-lg mb-2 sm:mb-3 flex items-center justify-center" style={{ background: "linear-gradient(135deg, var(--terracotta-light), var(--gold-light))" }}>
          <span className="text-white text-sm sm:text-base font-medium" style={{ fontFamily: "var(--font-serif)" }}>Restaurant Name</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
          <div className="h-8 sm:h-10 rounded-lg" style={{ background: "var(--cream)" }} />
          <div className="h-8 sm:h-10 rounded-lg" style={{ background: "var(--cream)" }} />
        </div>
        <div className="flex items-center gap-2 mt-3 sm:mt-4">
          <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full flex items-center justify-center" style={{ background: "var(--olive)" }}>
            <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
          </div>
          <span className="text-xs font-medium" style={{ color: "var(--olive)" }}>Live!</span>
        </div>
      </div>
    </div>,
  ];
  return illustrations[step] || null;
}

function HowItWorks() {
  const { t } = useLanguage();
  return (
    <section id="how-it-works" className="py-12 sm:py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-16">
          <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3 sm:mb-4" style={{ color: "var(--terracotta)" }}>{t.howItWorks.label}</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>{t.howItWorks.headline}</h2>
        </div>

        <div className="space-y-10 sm:space-y-16">
          {t.howItWorks.steps.map((step, i) => (
            <div key={i} className={`flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-6 sm:gap-8 md:gap-12`}>
              <div className="w-full md:w-1/2 max-w-sm mx-auto md:max-w-none">
                <HowItWorksIllustration step={i} />
              </div>
              <div className="w-full md:w-1/2 text-center md:text-left">
                <span className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 block" style={{ color: "var(--cream-dark)", fontFamily: "var(--font-serif)" }}>{step.number}</span>
                <h3 className="text-xl sm:text-2xl font-medium tracking-tight mb-2 sm:mb-3" style={{ fontFamily: "var(--font-serif)" }}>{step.title}</h3>
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--charcoal-light)" }}>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Menu Preview ─── */
const DEMO_MENU = [
  { name: "Salade Nicoise", nameEn: "Nicoise Salad", desc: "Thon, olives, haricots verts, oeuf", descEn: "Tuna, olives, green beans, egg", price: "$16", emoji: "\uD83E\uDD57", bg: "linear-gradient(135deg, #a8d5a2, #7bc47f)" },
  { name: "Soupe a l'oignon", nameEn: "French Onion Soup", desc: "Gruyere gratine, croutons", descEn: "Gratined gruyere, croutons", price: "$14", emoji: "\uD83C\uDF72", bg: "linear-gradient(135deg, #f0c27f, #d4a76a)" },
  { name: "Steak Frites", nameEn: "Steak Frites", desc: "Entrecote, frites maison, beurre maitre d'hotel", descEn: "Ribeye, hand-cut fries, maitre d'hotel butter", price: "$32", emoji: "\uD83E\uDD69", bg: "linear-gradient(135deg, #c9877a, #a86555)" },
  { name: "Tarte Tatin", nameEn: "Tarte Tatin", desc: "Pommes caramelisees, creme fraiche", descEn: "Caramelized apples, creme fraiche", price: "$12", emoji: "\uD83C\uDF70", bg: "linear-gradient(135deg, #e8a88a, #c4704b)" },
  { name: "Plateau de fromages", nameEn: "Cheese Board", desc: "Selection de 5 fromages affines", descEn: "Selection of 5 aged cheeses", price: "$18", emoji: "\uD83E\uDDC0", bg: "linear-gradient(135deg, #f5e6c8, #d4c4a0)" },
  { name: "Creme Brulee", nameEn: "Creme Brulee", desc: "Vanille de Madagascar", descEn: "Madagascar vanilla", price: "$11", emoji: "\uD83C\uDF6E", bg: "linear-gradient(135deg, #f7e7a0, #e0cfa0)" },
];

function MenuPreview() {
  const { locale } = useLanguage();
  const isFr = locale === "fr";
  return (
    <section id="menu-preview" className="py-12 sm:py-16 md:py-24" style={{ background: "var(--warm-white)" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3 sm:mb-4" style={{ color: "var(--gold)" }}>
            {isFr ? "Apercu du menu" : "Menu preview"}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight mb-3 sm:mb-4" style={{ fontFamily: "var(--font-serif)" }}>
            {isFr ? "Un menu qui met l'eau a la bouche" : "A menu that makes mouths water"}
          </h2>
          <p className="text-sm sm:text-base max-w-xl mx-auto" style={{ color: "var(--charcoal-light)" }}>
            {isFr ? "Presentez vos plats avec elegance. Nom, description, prix et photo pour chaque creation." : "Showcase your dishes beautifully. Name, description, price, and photo for every creation."}
          </p>
        </div>

        {/* Mock browser frame */}
        <div className="max-w-3xl mx-auto rounded-xl overflow-hidden mockup-shadow" style={{ background: "var(--cream)", border: "1px solid var(--cream-dark)" }}>
          {/* Browser bar */}
          <div className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-3" style={{ background: "var(--cream-dark)", borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#FF5F56" }} />
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#FFBD2E" }} />
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#27C93F" }} />
            </div>
            <div className="flex-1 text-center">
              <span className="text-xs px-3 sm:px-4 py-1 rounded-full" style={{ background: "var(--cream)", color: "var(--charcoal-light)" }}>
                chezantoine.latable.co/menu
              </span>
            </div>
          </div>

          {/* Menu header */}
          <div className="text-center py-4 sm:py-6 px-4" style={{ background: "linear-gradient(135deg, var(--charcoal) 0%, #3d3d3d 100%)" }}>
            <h3 className="text-lg sm:text-xl font-medium text-white mb-1" style={{ fontFamily: "var(--font-serif)" }}>Chez Antoine</h3>
            <p className="text-xs sm:text-sm" style={{ color: "var(--gold-light)" }}>{isFr ? "Cuisine francaise classique" : "Classic French cuisine"}</p>
          </div>

          {/* Menu items grid */}
          <div className="p-3 sm:p-4 md:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {DEMO_MENU.map((item, i) => (
                <div key={i} className="flex gap-3 p-2.5 sm:p-3 rounded-lg transition-all duration-200 hover:shadow-md" style={{ background: "var(--warm-white)", border: "1px solid var(--cream-dark)" }}>
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center shrink-0 text-2xl sm:text-3xl" style={{ background: item.bg }}>
                    {item.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <h4 className="text-sm font-semibold leading-tight truncate">{isFr ? item.name : item.nameEn}</h4>
                      <span className="text-sm font-bold shrink-0" style={{ color: "var(--terracotta)" }}>{item.price}</span>
                    </div>
                    <p className="text-xs mt-0.5 leading-relaxed line-clamp-2" style={{ color: "var(--charcoal-light)" }}>{isFr ? item.desc : item.descEn}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mt-6 sm:mt-8">
          <p className="text-xs sm:text-sm mb-3" style={{ color: "var(--charcoal-light)" }}>
            {isFr ? "Exemple de menu : votre site sera tout aussi appetissant" : "Example menu: your site will look just as appetizing"}
          </p>
          <a href="/demo" className="inline-flex items-center gap-2 text-sm font-semibold transition-all hover:-translate-y-0.5" style={{ color: "var(--terracotta)" }}>
            {isFr ? "Voir un exemple complet" : "See a full example"} <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─── Features ─── */
const FEATURE_ICONS = [
  <svg key="page" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="3" y="3" width="18" height="18" rx="2" /><line x1="9" y1="3" x2="9" y2="21" /></svg>,
  <svg key="menu" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" /></svg>,
  <svg key="photo" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="M21 15l-5-5L5 21" /></svg>,
  <svg key="reservation" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>,
  <svg key="mobile" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="5" y="2" width="14" height="20" rx="2" /><line x1="12" y1="18" x2="12.01" y2="18" /></svg>,
  <svg key="fast" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>,
];

function Features() {
  const { t } = useLanguage();
  return (
    <section id="features" className="py-12 sm:py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3 sm:mb-4" style={{ color: "var(--terracotta)" }}>{t.features.label}</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight mb-3 sm:mb-4" style={{ fontFamily: "var(--font-serif)" }}>{t.features.headline}</h2>
          <p className="text-sm sm:text-base max-w-xl mx-auto" style={{ color: "var(--charcoal-light)" }}>{t.features.subtitle}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {t.features.items.map((item, i) => (
            <div key={i} className="p-5 sm:p-6 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg" style={{ background: "var(--warm-white)", border: "1px solid var(--cream-dark)" }}>
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg flex items-center justify-center mb-3 sm:mb-4" style={{ background: "var(--terracotta-light)", color: "var(--terracotta-dark)" }}>
                {FEATURE_ICONS[i]}
              </div>
              <h3 className="text-base sm:text-lg font-semibold mb-1.5 sm:mb-2">{item.title}</h3>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--charcoal-light)" }}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Social Proof ─── */
function SocialProof() {
  const { t } = useLanguage();
  return (
    <section className="py-12 sm:py-16 md:py-24" style={{ background: "var(--warm-white)" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3 sm:mb-4" style={{ color: "var(--gold)" }}>{t.socialProof.label}</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>{t.socialProof.headline}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {t.socialProof.testimonials.map((testimonial, i) => (
            <div key={i} className="p-5 sm:p-6 rounded-xl" style={{ background: "var(--cream)", border: "1px solid var(--cream-dark)" }}>
              <div className="flex gap-0.5 mb-3 sm:mb-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill="var(--gold)" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                ))}
              </div>
              <p className="text-sm sm:text-base leading-relaxed mb-4 sm:mb-5" style={{ color: "var(--charcoal)" }}>&#34;{testimonial.quote}&#34;</p>
              <div>
                <p className="text-sm font-semibold">{testimonial.name}</p>
                <p className="text-xs" style={{ color: "var(--charcoal-light)" }}>{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Pricing ─── */
function Pricing() {
  const { t } = useLanguage();
  return (
    <section id="pricing" className="py-12 sm:py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3 sm:mb-4" style={{ color: "var(--terracotta)" }}>{t.pricing.label}</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight mb-3 sm:mb-4" style={{ fontFamily: "var(--font-serif)" }}>{t.pricing.headline}</h2>
          <p className="text-sm sm:text-base max-w-xl mx-auto" style={{ color: "var(--charcoal-light)" }}>{t.pricing.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-3xl mx-auto">
          {/* Free tier */}
          <div className="rounded-xl p-5 sm:p-6 md:p-8 flex flex-col" style={{ background: "var(--warm-white)", border: "1px solid var(--cream-dark)" }}>
            <h3 className="text-lg sm:text-xl font-semibold mb-1" style={{ fontFamily: "var(--font-serif)" }}>{t.pricing.free.name}</h3>
            <div className="flex items-baseline gap-1 mb-1 sm:mb-2">
              <span className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: "var(--font-serif)" }}>{t.pricing.free.price}</span>
              <span className="text-sm" style={{ color: "var(--charcoal-light)" }}>{t.pricing.free.period}</span>
            </div>
            <p className="text-xs sm:text-sm mb-5 sm:mb-6" style={{ color: "var(--charcoal-light)" }}>{t.pricing.free.description}</p>
            <ul className="space-y-2 sm:space-y-3 mb-5 sm:mb-6 flex-1">
              {t.pricing.free.features.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-xs sm:text-sm">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--olive)" strokeWidth="2.5" strokeLinecap="round" className="shrink-0 mt-0.5"><polyline points="20 6 9 17 4 12" /></svg>
                  {f}
                </li>
              ))}
              {t.pricing.free.limitations.map((l, i) => (
                <li key={`l-${i}`} className="flex items-start gap-2 text-xs sm:text-sm" style={{ color: "var(--charcoal-light)" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--charcoal-light)" strokeWidth="2" strokeLinecap="round" className="shrink-0 mt-0.5 opacity-40"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                  {l}
                </li>
              ))}
            </ul>
            <a href={FREE_SIGNUP_LINK} className="btn-secondary text-center justify-center !text-sm w-full">{t.pricing.free.cta}</a>
          </div>

          {/* Pro tier */}
          <div className="rounded-xl p-5 sm:p-6 md:p-8 flex flex-col relative" style={{ background: "var(--charcoal)", color: "white" }}>
            {t.pricing.pro.badge && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-semibold" style={{ background: "var(--terracotta)", color: "white" }}>
                {t.pricing.pro.badge}
              </span>
            )}
            <h3 className="text-lg sm:text-xl font-semibold mb-1" style={{ fontFamily: "var(--font-serif)" }}>{t.pricing.pro.name}</h3>
            <div className="flex items-baseline gap-1 mb-1 sm:mb-2">
              <span className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: "var(--font-serif)" }}>{t.pricing.pro.price}</span>
              <span className="text-sm opacity-70">{t.pricing.pro.period}</span>
            </div>
            <p className="text-xs sm:text-sm mb-5 sm:mb-6 opacity-80">{t.pricing.pro.description}</p>
            <ul className="space-y-2 sm:space-y-3 mb-5 sm:mb-6 flex-1">
              {t.pricing.pro.features.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-xs sm:text-sm">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold-light)" strokeWidth="2.5" strokeLinecap="round" className="shrink-0 mt-0.5"><polyline points="20 6 9 17 4 12" /></svg>
                  {f}
                </li>
              ))}
            </ul>
            <a href={PAYMENT_LINK} className="btn-primary text-center justify-center !text-sm w-full !bg-[var(--terracotta)]">{t.pricing.pro.cta}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── FAQ ─── */
function FAQ() {
  const { t } = useLanguage();
  return (
    <section id="faq" className="py-12 sm:py-16 md:py-24" style={{ background: "var(--warm-white)" }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3 sm:mb-4" style={{ color: "var(--terracotta)" }}>{t.faq.label}</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>{t.faq.headline}</h2>
        </div>
        <div className="space-y-3 sm:space-y-4">
          {t.faq.items.map((item, i) => (
            <details key={i} className="faq-item group rounded-xl overflow-hidden" style={{ background: "var(--cream)", border: "1px solid var(--cream-dark)" }}>
              <summary className="flex items-center justify-between p-4 sm:p-5 cursor-pointer">
                <span className="text-sm sm:text-base font-medium pr-4">{item.q}</span>
                <span className="faq-icon shrink-0 w-6 h-6 flex items-center justify-center rounded-full" style={{ background: "var(--cream-dark)" }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--charcoal)" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                </span>
              </summary>
              <div className="px-4 sm:px-5 pb-4 sm:pb-5 -mt-1">
                <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--charcoal-light)" }}>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Final CTA ─── */
function FinalCTA() {
  const { t } = useLanguage();
  return (
    <section className="py-12 sm:py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-2xl p-8 sm:p-10 md:p-16 text-center relative overflow-hidden" style={{ background: "var(--charcoal)" }}>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-white mb-3 sm:mb-4 relative z-10" style={{ fontFamily: "var(--font-serif)" }}>{t.finalCta.headline}</h2>
          <p className="text-sm sm:text-base md:text-lg mb-6 sm:mb-8 max-w-xl mx-auto relative z-10" style={{ color: "var(--cream-dark)" }}>{t.finalCta.subtitle}</p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center relative z-10">
            <a href={PAYMENT_LINK} className="btn-primary w-full sm:w-auto text-center justify-center">{t.finalCta.cta} <span aria-hidden="true">&rarr;</span></a>
            <a href={FREE_SIGNUP_LINK} className="text-sm font-medium transition-opacity hover:opacity-80 w-full sm:w-auto text-center py-2" style={{ color: "var(--cream-dark)" }}>{t.finalCta.ctaFree}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  const { t, locale } = useLanguage();
  const isFr = locale === "fr";
  return (
    <footer className="py-8 sm:py-12" style={{ borderTop: "1px solid var(--cream-dark)" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <span className="text-lg font-semibold tracking-tight block mb-1" style={{ fontFamily: "var(--font-serif)" }}>La Table</span>
            <span className="text-xs sm:text-sm" style={{ color: "var(--charcoal-light)" }}>{t.footer.tagline}</span>
          </div>
          <div className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm" style={{ color: "var(--charcoal-light)" }}>
            <a href={`mailto:${t.footer.email}`} className="hover:opacity-70 transition-opacity">{t.footer.email}</a>
            <a href="/auth/signin" className="hover:opacity-70 transition-opacity">{isFr ? "Connexion" : "Sign in"}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── Email Capture Popup ─── */
function EmailCapturePopup() {
  const { locale } = useLanguage();
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const dismissedRef = useRef(false);
  const triggeredRef = useRef(false);

  const isFr = locale === "fr";

  const triggerPopup = useCallback(() => {
    if (triggeredRef.current || dismissedRef.current) return;
    if (typeof window !== "undefined" && sessionStorage.getItem("email_popup_shown")) return;
    triggeredRef.current = true;
    setShow(true);
    if (typeof window !== "undefined") sessionStorage.setItem("email_popup_shown", "1");
  }, []);

  useEffect(() => {
    // Timer trigger: 6 seconds
    const timer = setTimeout(triggerPopup, 6000);

    // Scroll trigger: 50%
    const handleScroll = () => {
      const scrollPercent = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight;
      if (scrollPercent >= 0.5) triggerPopup();
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [triggerPopup]);

  const handleClose = () => {
    setShow(false);
    dismissedRef.current = true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || submitting) return;
    setSubmitting(true);
    try {
      await fetch("/api/email-capture", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), locale, source: "popup" }),
      });
      setSubmitted(true);
    } catch {
      // Silently fail
    }
    setSubmitting(false);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4" onClick={handleClose}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      {/* Modal */}
      <div className="relative w-full max-w-md rounded-2xl p-6 sm:p-8 animate-fade-in-up" style={{ background: "var(--cream)" }} onClick={(e) => e.stopPropagation()}>
        <button onClick={handleClose} className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full transition-colors" style={{ background: "var(--cream-dark)" }} aria-label="Close">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--charcoal)" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
        </button>

        {submitted ? (
          <div className="text-center py-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "var(--olive-light)", opacity: 0.8 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12" /></svg>
            </div>
            <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: "var(--font-serif)" }}>
              {isFr ? "Merci !" : "Thank you!"}
            </h3>
            <p className="text-sm" style={{ color: "var(--charcoal-light)" }}>
              {isFr ? "On vous contacte tres vite." : "We'll be in touch soon."}
            </p>
          </div>
        ) : (
          <>
            <div className="text-center mb-5 sm:mb-6">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "var(--terracotta-light)" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--terracotta-dark)" strokeWidth="2" strokeLinecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2" style={{ fontFamily: "var(--font-serif)" }}>
                {isFr ? "Besoin d'aide pour creer votre site restaurant ?" : "Need help setting up your restaurant website?"}
              </h3>
              <p className="text-sm" style={{ color: "var(--charcoal-light)" }}>
                {isFr ? "Laissez votre email, notre equipe vous accompagne gratuitement." : "Leave your email and our team will help you get started for free."}
              </p>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isFr ? "votre@email.com" : "your@email.com"}
                className="flex-1 px-4 py-3 rounded-full text-sm outline-none transition-all"
                style={{ background: "var(--warm-white)", border: "1.5px solid var(--cream-dark)", color: "var(--charcoal)" }}
                onFocus={(e) => (e.target.style.borderColor = "var(--terracotta)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--cream-dark)")}
              />
              <button type="submit" disabled={submitting} className="btn-primary !text-sm !px-6 !py-3 shrink-0 justify-center disabled:opacity-60">
                {submitting ? "..." : (isFr ? "Envoyer" : "Send")}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

/* ─── Page Content ─── */
function PageContent() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <HowItWorks />
      <MenuPreview />
      <Features />
      <SocialProof />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
      <EmailCapturePopup />
    </main>
  );
}

export default function Home() {
  return (
    <LanguageProvider>
      <PageContent />
    </LanguageProvider>
  );
}
