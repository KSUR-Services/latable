"use client";

import { useState } from "react";
import { LanguageProvider, useLanguage } from "@/lib/language-context";
import type { Locale } from "@/lib/translations";

const PAYMENT_LINK = "https://buy.stripe.com/aFafZi1z6cPd36q0KfeMV0a";
const FREE_SIGNUP_LINK = "/auth/signup";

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

function Navbar() {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[var(--cream)]/85 border-b border-[var(--charcoal)]/5">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          className="text-xl font-semibold tracking-tight"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          La Table
        </a>

        <div className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--charcoal-light)]">
          <a href="#how-it-works" className="hover:text-[var(--charcoal)] transition-colors duration-200">
            {t.nav.howItWorks}
          </a>
          <a href="#features" className="hover:text-[var(--charcoal)] transition-colors duration-200">
            {t.nav.features}
          </a>
          <a href="#pricing" className="hover:text-[var(--charcoal)] transition-colors duration-200">
            {t.nav.pricing}
          </a>
          <a href="#faq" className="hover:text-[var(--charcoal)] transition-colors duration-200">
            {t.nav.faq}
          </a>
        </div>

        <div className="flex items-center gap-3">
          <LanguageSelector />
          <a
            href="/auth/signin"
            className="hidden sm:inline-flex text-sm font-medium px-4 py-2 rounded-full transition-colors duration-200"
            style={{ color: "var(--charcoal-light)" }}
          >
            Sign in
          </a>
          <a
            href="/auth/signup"
            className="hidden sm:inline-flex text-sm font-medium px-5 py-2.5 rounded-full transition-all duration-300 text-white hover:shadow-lg hover:-translate-y-0.5"
            style={{ background: "var(--terracotta)" }}
          >
            {t.nav.getStarted}
          </a>
          <button
            className="md:hidden p-2 rounded-lg hover:bg-[var(--cream-dark)] transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--charcoal)" strokeWidth="2">
              {mobileOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--charcoal)]/5 bg-[var(--cream)]/95 backdrop-blur-md animate-fade-in">
          <div className="px-5 py-4 flex flex-col gap-3">
            {[
              { href: "#how-it-works", label: t.nav.howItWorks },
              { href: "#features", label: t.nav.features },
              { href: "#pricing", label: t.nav.pricing },
              { href: "#faq", label: t.nav.faq },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium py-2 text-[var(--charcoal-light)] hover:text-[var(--charcoal)] transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/auth/signup"
              className="btn-primary text-center justify-center text-sm mt-2"
              onClick={() => setMobileOpen(false)}
            >
              {t.nav.getStarted}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative pt-28 pb-16 md:pt-40 md:pb-28 overflow-hidden noise-bg">
      <div
        className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20"
        style={{ background: "var(--terracotta-light)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-[100px] opacity-15"
        style={{ background: "var(--gold-light)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6">
        <div className="max-w-3xl">
          <div className="animate-fade-in-up">
            <span
              className="inline-flex items-center gap-2 text-sm font-medium px-4 py-1.5 rounded-full mb-7"
              style={{ background: "var(--terracotta)", color: "white", opacity: 0.9 }}
            >
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
              {t.hero.badge}
            </span>
          </div>

          <h1
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-medium leading-[1.08] tracking-tight mb-7 animate-fade-in-up delay-100"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {t.hero.headline}{" "}
            <span style={{ color: "var(--terracotta)" }}>
              {t.hero.headlineAccent}
            </span>
          </h1>

          <p
            className="text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl mb-9 animate-fade-in-up delay-200"
            style={{ color: "var(--charcoal-light)" }}
          >
            {t.hero.subheadline}
          </p>

          <div className="flex flex-col sm:flex-row items-start gap-3 animate-fade-in-up delay-300">
            <a href={PAYMENT_LINK} className="btn-primary">
              {t.hero.ctaPrimary}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#demo" className="btn-secondary">
              {t.hero.ctaSecondary}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 mt-9 animate-fade-in-up delay-400">
            {t.hero.badges.map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm" style={{ color: "var(--charcoal-light)" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--olive)" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Problem() {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-28" style={{ background: "var(--warm-white)" }}>
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-sm font-medium tracking-wide uppercase" style={{ color: "var(--terracotta)" }}>
            {t.problem.label}
          </span>
          <h2
            className="text-2xl sm:text-3xl md:text-5xl font-medium tracking-tight mt-4 max-w-3xl mx-auto"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {t.problem.headline}
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 md:gap-8 mb-12">
          {t.problem.stats.map((stat) => (
            <div
              key={stat.value}
              className="text-center p-7 rounded-2xl transition-all duration-300 hover:-translate-y-1"
              style={{ background: "var(--cream)", border: "1px solid var(--cream-dark)" }}
            >
              <div
                className="text-4xl md:text-5xl font-bold mb-3"
                style={{ fontFamily: "var(--font-serif)", color: "var(--terracotta)" }}
              >
                {stat.value}
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "var(--charcoal-light)" }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <p
          className="text-center text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
          style={{ color: "var(--charcoal-light)" }}
        >
          {t.problem.description}
        </p>
      </div>
    </section>
  );
}

function Solution() {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-28 relative noise-bg">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-sm font-medium tracking-wide uppercase" style={{ color: "var(--terracotta)" }}>
            {t.solution.label}
          </span>
          <h2
            className="text-2xl sm:text-3xl md:text-5xl font-medium tracking-tight mt-4"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {t.solution.headline}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {t.solution.points.map((point, i) => (
            <div
              key={i}
              className="p-7 rounded-2xl transition-all duration-300 hover:-translate-y-1"
              style={{ background: "var(--warm-white)", border: "1px solid var(--cream-dark)" }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center mb-5 text-sm font-bold"
                style={{ background: "var(--terracotta)", color: "white" }}
              >
                {i + 1}
              </div>
              <h3
                className="text-lg font-semibold mb-2"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {point.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--charcoal-light)" }}>
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksIllustration({ step }: { step: string }) {
  if (step === "01") {
    return (
      <div className="w-full aspect-[4/3] rounded-xl overflow-hidden flex items-center justify-center relative" style={{ background: "linear-gradient(135deg, var(--cream) 0%, var(--cream-dark) 100%)" }}>
        <div className="absolute inset-4 rounded-lg flex flex-col items-center justify-center gap-4 p-4" style={{ background: "var(--warm-white)", border: "1px solid var(--cream-dark)", boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}>
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: "var(--terracotta)", opacity: 0.9 }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
              <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
              <line x1="1" y1="10" x2="23" y2="10" />
            </svg>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold" style={{ fontFamily: "var(--font-serif)", color: "var(--charcoal)" }}>$49</div>
            <div className="text-xs mt-1" style={{ color: "var(--charcoal-light)" }}>One-time payment</div>
          </div>
          <div className="w-full max-w-[180px] space-y-2">
            <div className="h-2.5 rounded-full" style={{ background: "var(--cream-dark)" }} />
            <div className="h-2.5 rounded-full w-3/4 mx-auto" style={{ background: "var(--cream-dark)" }} />
          </div>
          <div className="px-5 py-2 rounded-full text-xs font-medium text-white" style={{ background: "var(--olive)" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" className="inline mr-1 -mt-0.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            Secure checkout
          </div>
        </div>
      </div>
    );
  }

  if (step === "02") {
    return (
      <div className="w-full aspect-[4/3] rounded-xl overflow-hidden flex items-center justify-center relative" style={{ background: "linear-gradient(135deg, var(--cream) 0%, var(--cream-dark) 100%)" }}>
        <div className="absolute inset-4 rounded-lg flex flex-col p-4 gap-3" style={{ background: "var(--warm-white)", border: "1px solid var(--cream-dark)", boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}>
          <div className="flex items-center gap-2 pb-2" style={{ borderBottom: "1px solid var(--cream-dark)" }}>
            <div className="w-3 h-3 rounded-full" style={{ background: "var(--terracotta-light)" }} />
            <div className="text-xs font-medium" style={{ color: "var(--charcoal-light)" }}>Dashboard</div>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-2">
            <div className="rounded-lg p-2.5 flex flex-col gap-1.5" style={{ background: "var(--cream)" }}>
              <div className="w-full h-8 rounded flex items-center justify-center" style={{ background: "var(--cream-dark)" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--terracotta)" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
              </div>
              <div className="h-1.5 rounded-full w-3/4" style={{ background: "var(--cream-dark)" }} />
              <div className="h-1.5 rounded-full w-1/2" style={{ background: "var(--cream-dark)" }} />
            </div>
            <div className="rounded-lg p-2.5 flex flex-col gap-1.5" style={{ background: "var(--cream)" }}>
              <div className="w-full h-8 rounded flex items-center justify-center" style={{ background: "var(--cream-dark)" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--terracotta)" strokeWidth="1.5">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
              </div>
              <div className="h-1.5 rounded-full w-3/4" style={{ background: "var(--cream-dark)" }} />
              <div className="h-1.5 rounded-full w-1/2" style={{ background: "var(--cream-dark)" }} />
            </div>
            <div className="rounded-lg p-2.5 flex flex-col gap-1.5" style={{ background: "var(--cream)" }}>
              <div className="w-full h-8 rounded flex items-center justify-center" style={{ background: "var(--cream-dark)" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--terracotta)" strokeWidth="1.5">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                </svg>
              </div>
              <div className="h-1.5 rounded-full w-3/4" style={{ background: "var(--cream-dark)" }} />
              <div className="h-1.5 rounded-full w-1/2" style={{ background: "var(--cream-dark)" }} />
            </div>
            <div className="rounded-lg p-2.5 flex flex-col gap-1.5" style={{ background: "var(--cream)" }}>
              <div className="w-full h-8 rounded flex items-center justify-center" style={{ background: "var(--cream-dark)" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--olive)" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div className="h-1.5 rounded-full w-3/4" style={{ background: "var(--cream-dark)" }} />
              <div className="h-1.5 rounded-full w-1/2" style={{ background: "var(--cream-dark)" }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Step 03
  return (
    <div className="w-full aspect-[4/3] rounded-xl overflow-hidden flex items-center justify-center relative" style={{ background: "linear-gradient(135deg, var(--cream) 0%, var(--cream-dark) 100%)" }}>
      <div className="absolute inset-4 rounded-lg flex flex-col items-center justify-center gap-3 p-4" style={{ background: "var(--warm-white)", border: "1px solid var(--cream-dark)", boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}>
        <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "var(--olive)", opacity: 0.9 }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <div className="text-sm font-semibold" style={{ color: "var(--charcoal)" }}>Your site is live!</div>
        <div className="w-full max-w-[200px] rounded-lg p-2 text-center text-xs" style={{ background: "var(--cream)", border: "1px solid var(--cream-dark)", color: "var(--charcoal-light)" }}>
          yourrestaurant.latable.co
        </div>
        <div className="flex gap-2 mt-1">
          <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: "var(--cream-dark)" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--charcoal-light)" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </div>
          <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: "var(--cream-dark)" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--charcoal-light)" strokeWidth="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HowItWorks() {
  const { t } = useLanguage();

  const stepIcons = [
    <svg key="1" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--terracotta)" strokeWidth="1.5">
      <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
      <line x1="1" y1="10" x2="23" y2="10" />
    </svg>,
    <svg key="2" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--terracotta)" strokeWidth="1.5">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="12" y1="18" x2="12" y2="12" />
      <line x1="9" y1="15" x2="15" y2="15" />
    </svg>,
    <svg key="3" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--terracotta)" strokeWidth="1.5">
      <path d="M22 2L11 13" />
      <path d="M22 2L15 22L11 13L2 9L22 2Z" />
    </svg>,
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-28 relative">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-medium tracking-wide uppercase" style={{ color: "var(--terracotta)" }}>
            {t.howItWorks.label}
          </span>
          <h2
            className="text-2xl sm:text-3xl md:text-5xl font-medium tracking-tight mt-4"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {t.howItWorks.headline}
          </h2>
        </div>

        <div className="space-y-10 md:space-y-16">
          {t.howItWorks.steps.map((step, i) => (
            <div
              key={step.number}
              className={`flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8 md:gap-12 items-center`}
            >
              <div className="flex-1 w-full md:w-auto">
                <HowItWorksIllustration step={step.number} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: "var(--cream-dark)" }}
                  >
                    {stepIcons[i]}
                  </div>
                  <span
                    className="text-xs font-semibold tracking-widest uppercase"
                    style={{ color: "var(--terracotta)", opacity: 0.6 }}
                  >
                    Step {step.number}
                  </span>
                </div>
                <h3
                  className="text-xl sm:text-2xl font-semibold mb-3"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {step.title}
                </h3>
                <p className="leading-relaxed text-base" style={{ color: "var(--charcoal-light)" }}>
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DemoMockup() {
  const { t } = useLanguage();

  return (
    <section id="demo" className="py-20 md:py-28 relative noise-bg" style={{ background: "var(--charcoal)" }}>
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-sm font-medium tracking-wide uppercase" style={{ color: "var(--terracotta-light)" }}>
            {t.demo.label}
          </span>
          <h2
            className="text-2xl sm:text-3xl md:text-5xl font-medium tracking-tight mt-4"
            style={{ fontFamily: "var(--font-serif)", color: "var(--cream)" }}
          >
            {t.demo.headline}
          </h2>
          <p className="mt-4 text-base sm:text-lg max-w-xl mx-auto" style={{ color: "var(--cream-dark)", opacity: 0.7 }}>
            {t.demo.subtitle}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="mockup-shadow rounded-xl overflow-hidden" style={{ background: "var(--warm-white)" }}>
            {/* Browser chrome */}
            <div className="flex items-center gap-2 px-4 py-3" style={{ background: "#E8E4DE" }}>
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full" style={{ background: "#D4766A" }} />
                <div className="w-3 h-3 rounded-full" style={{ background: "#D4B96A" }} />
                <div className="w-3 h-3 rounded-full" style={{ background: "#7BBF7A" }} />
              </div>
              <div
                className="flex-1 text-center text-xs font-medium px-4 py-1 rounded-md mx-8"
                style={{ background: "var(--warm-white)", color: "var(--charcoal-light)" }}
              >
                bistro-bella-vita.latable.co
              </div>
            </div>

            {/* Restaurant hero */}
            <div
              className="h-56 sm:h-64 md:h-80 relative flex items-end"
              style={{ background: "linear-gradient(135deg, #3D2B1F 0%, #5C3D2E 40%, #2C2C2C 100%)" }}
            >
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <svg width="200" height="200" viewBox="0 0 24 24" fill="white">
                  <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z" />
                </svg>
              </div>
              <div className="relative z-10 p-6 sm:p-8 md:p-10 w-full" style={{ background: "linear-gradient(transparent, rgba(0,0,0,0.7))" }}>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-medium text-white" style={{ fontFamily: "var(--font-serif)" }}>
                  Bella Vita
                </h3>
                <p className="text-white/70 mt-1 text-sm sm:text-base">Authentic Italian &bull; Downtown Portland</p>
              </div>
            </div>

            {/* Info bar */}
            <div className="flex flex-wrap gap-4 sm:gap-6 px-6 sm:px-8 md:px-10 py-4 sm:py-5 text-sm border-b" style={{ borderColor: "var(--cream-dark)" }}>
              {[
                { icon: "M12 6v6l4 2", circle: true, text: "Tue-Sun, 5pm-10pm" },
                { icon: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z", text: "742 NW 11th Ave" },
                { icon: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07", text: "(503) 555-0142" },
              ].map((item) => (
                <span key={item.text} className="flex items-center gap-2 text-xs sm:text-sm" style={{ color: "var(--charcoal-light)" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    {item.circle && <circle cx="12" cy="12" r="10" />}
                    <path d={item.icon} />
                    {!item.circle && item.text === "742 NW 11th Ave" && <circle cx="12" cy="10" r="3" />}
                  </svg>
                  {item.text}
                </span>
              ))}
            </div>

            {/* Menu preview */}
            <div className="px-6 sm:px-8 md:px-10 py-6 sm:py-8">
              <h4 className="text-lg font-semibold mb-5" style={{ fontFamily: "var(--font-serif)" }}>
                Our Menu
              </h4>
              <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                {[
                  { name: "Bruschetta al Pomodoro", price: "$14", desc: "Grilled sourdough, heirloom tomato, fresh basil, aged balsamic" },
                  { name: "Risotto ai Funghi", price: "$26", desc: "Arborio rice, wild mushrooms, parmesan, truffle oil" },
                  { name: "Branzino al Forno", price: "$34", desc: "Mediterranean sea bass, lemon, capers, roasted vegetables" },
                  { name: "Tiramisu della Casa", price: "$14", desc: "House-made with mascarpone, espresso, cocoa" },
                ].map((item) => (
                  <div key={item.name} className="flex justify-between items-start p-3 sm:p-4 rounded-lg" style={{ background: "var(--cream)" }}>
                    <div className="flex-1 mr-3">
                      <div className="font-medium text-sm">{item.name}</div>
                      <div className="text-xs mt-1" style={{ color: "var(--charcoal-light)" }}>{item.desc}</div>
                    </div>
                    <span className="text-sm font-semibold whitespace-nowrap" style={{ color: "var(--terracotta)" }}>{item.price}</span>
                  </div>
                ))}
              </div>

              {/* Reservation CTA */}
              <div className="mt-6 sm:mt-8 text-center p-5 sm:p-6 rounded-xl" style={{ background: "var(--cream)" }}>
                <p className="font-medium mb-3" style={{ fontFamily: "var(--font-serif)" }}>Reserve a table</p>
                <div className="flex gap-2 sm:gap-3 max-w-md mx-auto">
                  {["Sat, Mar 28", "7:00 PM", "2 guests"].map((val) => (
                    <div key={val} className="flex-1 px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm" style={{ background: "white", border: "1px solid var(--cream-dark)", color: "var(--charcoal-light)" }}>
                      {val}
                    </div>
                  ))}
                </div>
                <button className="mt-4 px-6 py-2.5 rounded-full text-sm font-medium text-white transition-all duration-300 hover:shadow-md" style={{ background: "var(--terracotta)" }}>
                  Request reservation
                </button>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center mt-8 text-sm" style={{ color: "var(--cream-dark)", opacity: 0.5 }}>
          {t.demo.note}
        </p>
      </div>
    </section>
  );
}

function Features() {
  const { t } = useLanguage();

  const featureIcons = [
    <><rect x="3" y="3" width="18" height="18" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /></>,
    <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></>,
    <><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></>,
    <><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>,
    <><rect x="5" y="2" width="14" height="20" rx="2" ry="2" /><line x1="12" y1="18" x2="12.01" y2="18" /></>,
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />,
  ];

  return (
    <section id="features" className="py-20 md:py-28" style={{ background: "var(--warm-white)" }}>
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-medium tracking-wide uppercase" style={{ color: "var(--terracotta)" }}>
            {t.features.label}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-medium tracking-tight mt-4" style={{ fontFamily: "var(--font-serif)" }}>
            {t.features.headline}
          </h2>
          <p className="mt-4 text-base sm:text-lg max-w-xl mx-auto" style={{ color: "var(--charcoal-light)" }}>
            {t.features.subtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {t.features.items.map((feature, i) => (
            <div
              key={feature.title}
              className="group p-6 sm:p-7 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              style={{ background: "var(--cream)", border: "1px solid transparent" }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--cream-dark)")}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "transparent")}
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110" style={{ background: "var(--cream-dark)" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--terracotta)" strokeWidth="1.5">
                  {featureIcons[i]}
                </svg>
              </div>
              <h3 className="text-base sm:text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--charcoal-light)" }}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SocialProof() {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-28 relative noise-bg">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-sm font-medium tracking-wide uppercase" style={{ color: "var(--terracotta)" }}>
            {t.socialProof.label}
          </span>
          <h2
            className="text-2xl sm:text-3xl md:text-5xl font-medium tracking-tight mt-4"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {t.socialProof.headline}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {t.socialProof.testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="p-6 sm:p-7 rounded-2xl transition-all duration-300 hover:-translate-y-1"
              style={{ background: "var(--warm-white)", border: "1px solid var(--cream-dark)" }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="var(--gold)" stroke="none">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--charcoal-light)" }}>
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div>
                <div className="text-sm font-semibold">{testimonial.name}</div>
                <div className="text-xs mt-0.5" style={{ color: "var(--charcoal-light)" }}>{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const { t } = useLanguage();

  return (
    <section id="pricing" className="py-20 md:py-28 relative noise-bg" style={{ background: "var(--warm-white)" }}>
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full blur-[150px] opacity-10"
        style={{ background: "var(--terracotta)" }}
      />
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-sm font-medium tracking-wide uppercase" style={{ color: "var(--terracotta)" }}>
            {t.pricing.label}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-medium tracking-tight mt-4" style={{ fontFamily: "var(--font-serif)" }}>
            {t.pricing.headline}
          </h2>
          <p className="mt-4 text-base sm:text-lg max-w-xl mx-auto" style={{ color: "var(--charcoal-light)" }}>
            {t.pricing.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Free Plan */}
          <div
            className="rounded-2xl sm:rounded-3xl p-7 sm:p-10 relative overflow-hidden transition-all duration-300 hover:-translate-y-1"
            style={{ background: "var(--cream)", border: "1px solid var(--cream-dark)" }}
          >
            <div className="relative z-10">
              <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: "var(--font-serif)" }}>
                {t.pricing.free.name}
              </h3>

              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-4xl sm:text-5xl font-medium tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>{t.pricing.free.price}</span>
                <span className="text-sm" style={{ color: "var(--charcoal-light)" }}>/ {t.pricing.free.period}</span>
              </div>
              <p className="text-sm mb-7" style={{ color: "var(--charcoal-light)" }}>
                {t.pricing.free.description}
              </p>

              <div className="space-y-2.5 mb-8">
                {t.pricing.free.features.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="mt-0.5 flex-shrink-0">
                      <circle cx="12" cy="12" r="10" fill="var(--olive)" opacity="0.15" />
                      <path d="M8 12l3 3 5-5" stroke="var(--olive)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
                {t.pricing.free.limitations.map((item) => (
                  <div key={item} className="flex items-start gap-3 opacity-50">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="mt-0.5 flex-shrink-0">
                      <circle cx="12" cy="12" r="10" fill="var(--charcoal-light)" opacity="0.1" />
                      <path d="M15 9l-6 6M9 9l6 6" stroke="var(--charcoal-light)" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>

              <a
                href={FREE_SIGNUP_LINK}
                className="btn-secondary w-full text-center justify-center block text-sm py-3.5"
              >
                {t.pricing.free.cta}
              </a>
            </div>
          </div>

          {/* Pro Plan */}
          <div
            className="rounded-2xl sm:rounded-3xl p-7 sm:p-10 relative overflow-hidden transition-all duration-300 hover:-translate-y-1"
            style={{
              background: "var(--warm-white)",
              border: "2px solid var(--terracotta)",
              boxShadow: "0 20px 60px rgba(196, 112, 75, 0.12)",
            }}
          >
            <div className="absolute top-0 right-0 w-40 h-40 rounded-full blur-[60px] opacity-15" style={{ background: "var(--gold-light)" }} />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-lg font-semibold" style={{ fontFamily: "var(--font-serif)" }}>
                  {t.pricing.pro.name}
                </h3>
                <span className="text-xs font-semibold px-3 py-1 rounded-full text-white" style={{ background: "var(--terracotta)" }}>
                  {t.pricing.pro.badge}
                </span>
              </div>

              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-4xl sm:text-5xl font-medium tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>{t.pricing.pro.price}</span>
                <span className="text-sm" style={{ color: "var(--charcoal-light)" }}>/ {t.pricing.pro.period}</span>
              </div>
              <p className="text-sm mb-7" style={{ color: "var(--charcoal-light)" }}>
                {t.pricing.pro.description}
              </p>

              <div className="space-y-2.5 mb-8">
                {t.pricing.pro.features.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="mt-0.5 flex-shrink-0">
                      <circle cx="12" cy="12" r="10" fill="var(--olive)" opacity="0.15" />
                      <path d="M8 12l3 3 5-5" stroke="var(--olive)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>

              <a href={PAYMENT_LINK} className="btn-primary w-full justify-center text-sm py-3.5">
                {t.pricing.pro.cta}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>

              <p className="mt-4 text-xs text-center" style={{ color: "var(--charcoal-light)" }}>
                Secure payment via Stripe. 100% money-back guarantee.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const { t } = useLanguage();

  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-5 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-sm font-medium tracking-wide uppercase" style={{ color: "var(--terracotta)" }}>{t.faq.label}</span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-medium tracking-tight mt-4" style={{ fontFamily: "var(--font-serif)" }}>
            {t.faq.headline}
          </h2>
        </div>

        <div className="space-y-3">
          {t.faq.items.map((faq) => (
            <details key={faq.q} className="faq-item group rounded-xl overflow-hidden" style={{ background: "var(--cream)", border: "1px solid var(--cream-dark)" }}>
              <summary className="flex items-center justify-between p-5 sm:p-6 font-medium cursor-pointer select-none text-sm sm:text-base">
                <span>{faq.q}</span>
                <span className="faq-icon ml-4 flex-shrink-0 text-xl" style={{ color: "var(--terracotta)" }}>+</span>
              </summary>
              <div className="px-5 sm:px-6 pb-5 sm:pb-6 -mt-1">
                <p className="leading-relaxed text-sm" style={{ color: "var(--charcoal-light)" }}>{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-28 relative noise-bg" style={{ background: "var(--charcoal)" }}>
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[120px] opacity-15"
        style={{ background: "var(--terracotta)" }}
      />
      <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-6 text-center">
        <h2
          className="text-2xl sm:text-3xl md:text-5xl font-medium tracking-tight"
          style={{ fontFamily: "var(--font-serif)", color: "var(--cream)" }}
        >
          {t.finalCta.headline}
        </h2>
        <p className="mt-5 text-base sm:text-lg" style={{ color: "var(--cream-dark)", opacity: 0.7 }}>
          {t.finalCta.subtitle}
        </p>
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href={PAYMENT_LINK} className="btn-primary text-base sm:text-lg">
            {t.finalCta.cta}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a
            href={FREE_SIGNUP_LINK}
            className="text-sm font-medium transition-colors duration-200"
            style={{ color: "var(--cream-dark)", opacity: 0.7 }}
          >
            {t.finalCta.ctaFree}
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="py-10 sm:py-12 border-t" style={{ borderColor: "var(--cream-dark)" }}>
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <span className="text-lg font-semibold tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>
              La Table
            </span>
            <span className="text-sm" style={{ color: "var(--charcoal-light)" }}>
              {t.footer.tagline}
            </span>
          </div>
          <div className="flex items-center gap-5 sm:gap-6 text-sm" style={{ color: "var(--charcoal-light)" }}>
            <a href={`mailto:${t.footer.email}`} className="hover:text-[var(--charcoal)] transition-colors duration-200">{t.footer.email}</a>
            <a href="#faq" className="hover:text-[var(--charcoal)] transition-colors duration-200">{t.faq.label}</a>
            <a href="#pricing" className="hover:text-[var(--charcoal)] transition-colors duration-200">{t.pricing.label}</a>
          </div>
        </div>
        <div className="mt-7 text-center text-xs" style={{ color: "var(--charcoal-light)", opacity: 0.5 }}>
          &copy; {new Date().getFullYear()} La Table. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

function PageContent() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <HowItWorks />
      <DemoMockup />
      <Features />
      <SocialProof />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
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
