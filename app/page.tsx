const PAYMENT_LINK = "https://buy.stripe.com/14AeVedhOeXl22m64zeMV08";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[var(--cream)]/80 border-b border-[var(--charcoal)]/5">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          className="text-xl font-semibold tracking-tight"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          La Table
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[var(--charcoal-light)]">
          <a href="#how-it-works" className="hover:text-[var(--charcoal)] transition-colors">
            How it works
          </a>
          <a href="#features" className="hover:text-[var(--charcoal)] transition-colors">
            Features
          </a>
          <a href="#pricing" className="hover:text-[var(--charcoal)] transition-colors">
            Pricing
          </a>
          <a href="#faq" className="hover:text-[var(--charcoal)] transition-colors">
            FAQ
          </a>
        </div>
        <a
          href={PAYMENT_LINK}
          className="text-sm font-medium px-5 py-2.5 rounded-full transition-all text-white hover:opacity-90"
          style={{ background: "var(--terracotta)" }}
        >
          Get started
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden noise-bg">
      <div
        className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20"
        style={{ background: "var(--terracotta-light)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-[100px] opacity-15"
        style={{ background: "var(--gold-light)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="max-w-3xl">
          <div className="animate-fade-in-up">
            <span
              className="inline-flex items-center gap-2 text-sm font-medium px-4 py-1.5 rounded-full mb-8 text-white"
              style={{ background: "var(--terracotta)", opacity: 0.9 }}
            >
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
              Now available — limited launch price
            </span>
          </div>

          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-medium leading-[1.08] tracking-tight mb-8 animate-fade-in-up delay-100"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Give your restaurant a beautiful website{" "}
            <span style={{ color: "var(--terracotta)" }}>
              — in minutes, for one price
            </span>
          </h1>

          <p
            className="text-lg md:text-xl leading-relaxed max-w-2xl mb-10 animate-fade-in-up delay-200"
            style={{ color: "var(--charcoal-light)" }}
          >
            No subscriptions. No hidden fees. No tech skills needed. Pay once,
            get a stunning single-page website with your menu, photos, and
            reservation form — ready to share with customers.
          </p>

          <div className="flex flex-col sm:flex-row items-start gap-4 animate-fade-in-up delay-300">
            <a href={PAYMENT_LINK} className="btn-primary">
              Get your website — $49
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#demo" className="btn-secondary">
              See a demo
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-6 mt-10 animate-fade-in-up delay-400">
            {["One-time payment", "Live in minutes", "No tech skills needed"].map((item) => (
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

function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Sign up & pay",
      description: "One simple payment of $49. No subscriptions, no surprises. You're in.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--terracotta)" strokeWidth="1.5">
          <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
          <line x1="1" y1="10" x2="23" y2="10" />
        </svg>
      ),
    },
    {
      number: "02",
      title: "Add your content",
      description: "Upload your menu, photos, hours, and contact info. Add a reservation form if you'd like. It's all drag-and-drop simple.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--terracotta)" strokeWidth="1.5">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="12" y1="18" x2="12" y2="12" />
          <line x1="9" y1="15" x2="15" y2="15" />
        </svg>
      ),
    },
    {
      number: "03",
      title: "Go live",
      description: "Hit publish and share your link. Your restaurant now has a professional online presence — just like that.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--terracotta)" strokeWidth="1.5">
          <path d="M22 2L11 13" />
          <path d="M22 2L15 22L11 13L2 9L22 2Z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="how-it-works" className="py-24 md:py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-sm font-medium tracking-wide uppercase" style={{ color: "var(--terracotta)" }}>
            How it works
          </span>
          <h2
            className="text-3xl md:text-5xl font-medium tracking-tight mt-4"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Three steps. That&apos;s it.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step) => (
            <div key={step.number} className="relative group">
              <div
                className="rounded-2xl p-8 transition-all duration-300 group-hover:-translate-y-1 h-full"
                style={{ background: "var(--warm-white)", border: "1px solid var(--cream-dark)" }}
              >
                <div className="flex items-center gap-4 mb-5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: "var(--cream-dark)" }}
                  >
                    {step.icon}
                  </div>
                  <span
                    className="text-xs font-semibold tracking-widest uppercase"
                    style={{ color: "var(--terracotta)", opacity: 0.6 }}
                  >
                    Step {step.number}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-3" style={{ fontFamily: "'Fraunces', serif" }}>
                  {step.title}
                </h3>
                <p className="leading-relaxed" style={{ color: "var(--charcoal-light)" }}>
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
  return (
    <section id="demo" className="py-24 md:py-32 relative noise-bg" style={{ background: "var(--charcoal)" }}>
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-medium tracking-wide uppercase" style={{ color: "var(--terracotta-light)" }}>
            See it in action
          </span>
          <h2
            className="text-3xl md:text-5xl font-medium tracking-tight mt-4"
            style={{ fontFamily: "'Fraunces', serif", color: "var(--cream)" }}
          >
            This is what your customers will see
          </h2>
          <p className="mt-4 text-lg max-w-xl mx-auto" style={{ color: "var(--cream-dark)", opacity: 0.7 }}>
            A real example of a restaurant page built with La Table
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
              className="h-64 md:h-80 relative flex items-end"
              style={{ background: "linear-gradient(135deg, #3D2B1F 0%, #5C3D2E 40%, #2C2C2C 100%)" }}
            >
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <svg width="200" height="200" viewBox="0 0 24 24" fill="white">
                  <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z" />
                </svg>
              </div>
              <div className="relative z-10 p-8 md:p-10 w-full" style={{ background: "linear-gradient(transparent, rgba(0,0,0,0.7))" }}>
                <h3 className="text-3xl md:text-4xl font-medium text-white" style={{ fontFamily: "'Fraunces', serif" }}>
                  Bella Vita
                </h3>
                <p className="text-white/70 mt-1">Authentic Italian &bull; Downtown Portland</p>
              </div>
            </div>

            {/* Info bar */}
            <div className="flex flex-wrap gap-6 px-8 md:px-10 py-5 text-sm border-b" style={{ borderColor: "var(--cream-dark)" }}>
              {[
                { icon: "M12 6v6l4 2", circle: true, text: "Tue–Sun, 5pm–10pm" },
                { icon: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z", text: "742 NW 11th Ave" },
                { icon: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07", text: "(503) 555-0142" },
              ].map((item) => (
                <span key={item.text} className="flex items-center gap-2" style={{ color: "var(--charcoal-light)" }}>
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
            <div className="px-8 md:px-10 py-8">
              <h4 className="text-lg font-semibold mb-6" style={{ fontFamily: "'Fraunces', serif" }}>
                Our Menu
              </h4>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { name: "Bruschetta al Pomodoro", price: "$14", desc: "Grilled sourdough, heirloom tomato, fresh basil, aged balsamic" },
                  { name: "Risotto ai Funghi", price: "$26", desc: "Arborio rice, wild mushrooms, parmesan, truffle oil" },
                  { name: "Branzino al Forno", price: "$34", desc: "Mediterranean sea bass, lemon, capers, roasted vegetables" },
                  { name: "Tiramisu della Casa", price: "$14", desc: "House-made with mascarpone, espresso, cocoa" },
                ].map((item) => (
                  <div key={item.name} className="flex justify-between items-start p-4 rounded-lg" style={{ background: "var(--cream)" }}>
                    <div className="flex-1 mr-4">
                      <div className="font-medium text-sm">{item.name}</div>
                      <div className="text-xs mt-1" style={{ color: "var(--charcoal-light)" }}>{item.desc}</div>
                    </div>
                    <span className="text-sm font-semibold whitespace-nowrap" style={{ color: "var(--terracotta)" }}>{item.price}</span>
                  </div>
                ))}
              </div>

              {/* Reservation CTA */}
              <div className="mt-8 text-center p-6 rounded-xl" style={{ background: "var(--cream)" }}>
                <p className="font-medium mb-3" style={{ fontFamily: "'Fraunces', serif" }}>Reserve a table</p>
                <div className="flex gap-3 max-w-md mx-auto">
                  {["Sat, Mar 28", "7:00 PM", "2 guests"].map((val) => (
                    <div key={val} className="flex-1 px-3 py-2 rounded-lg text-sm" style={{ background: "white", border: "1px solid var(--cream-dark)", color: "var(--charcoal-light)" }}>
                      {val}
                    </div>
                  ))}
                </div>
                <button className="mt-4 px-6 py-2.5 rounded-full text-sm font-medium text-white" style={{ background: "var(--terracotta)" }}>
                  Request reservation
                </button>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center mt-8 text-sm" style={{ color: "var(--cream-dark)", opacity: 0.5 }}>
          Example restaurant page — your site will look just as good
        </p>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    {
      title: "Single-page website",
      description: "Everything your customers need in one clean, scrollable page. No confusing navigation.",
      icon: <><rect x="3" y="3" width="18" height="18" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /></>,
    },
    {
      title: "Menu display",
      description: "Showcase your dishes with descriptions and prices. Easy to update whenever your menu changes.",
      icon: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></>,
    },
    {
      title: "Photo gallery",
      description: "Let your food and ambiance do the talking. Upload your best photos and wow potential guests.",
      icon: <><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></>,
    },
    {
      title: "Reservation form",
      description: "Let customers request a table right from your page. You get notified by email instantly.",
      icon: <><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>,
    },
    {
      title: "Mobile-friendly",
      description: "Most of your customers will visit on their phone. Your site looks perfect on every screen size.",
      icon: <><rect x="5" y="2" width="14" height="20" rx="2" ry="2" /><line x1="12" y1="18" x2="12.01" y2="18" /></>,
    },
    {
      title: "Lightning fast",
      description: "Your site loads in under a second. No heavy plugins, no bloat — just clean, fast performance.",
      icon: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />,
    },
  ];

  return (
    <section id="features" className="py-24 md:py-32" style={{ background: "var(--warm-white)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-sm font-medium tracking-wide uppercase" style={{ color: "var(--terracotta)" }}>
            Features
          </span>
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight mt-4" style={{ fontFamily: "'Fraunces', serif" }}>
            Everything your restaurant needs online
          </h2>
          <p className="mt-4 text-lg max-w-xl mx-auto" style={{ color: "var(--charcoal-light)" }}>
            No bloat, no complexity. Just the essentials — done beautifully.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-7 rounded-2xl transition-all duration-300 hover:-translate-y-1"
              style={{ background: "var(--cream)" }}
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5" style={{ background: "var(--cream-dark)" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--terracotta)" strokeWidth="1.5">
                  {feature.icon}
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--charcoal-light)" }}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const included = [
    "Professional single-page website",
    "Menu display with categories",
    "Photo gallery",
    "Reservation request form",
    "Mobile-optimized design",
    "Fast, reliable hosting included",
    "Custom link to share",
    "Edit anytime — it's yours",
  ];

  return (
    <section id="pricing" className="py-24 md:py-32 relative noise-bg">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full blur-[150px] opacity-10"
        style={{ background: "var(--terracotta)" }}
      />
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-medium tracking-wide uppercase" style={{ color: "var(--terracotta)" }}>
            Pricing
          </span>
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight mt-4" style={{ fontFamily: "'Fraunces', serif" }}>
            One price. No surprises.
          </h2>
        </div>

        <div className="max-w-lg mx-auto">
          <div
            className="rounded-3xl p-10 md:p-12 text-center relative overflow-hidden"
            style={{ background: "var(--warm-white)", border: "1px solid var(--cream-dark)", boxShadow: "0 20px 60px rgba(0,0,0,0.06)" }}
          >
            <div className="absolute top-0 right-0 w-40 h-40 rounded-full blur-[60px] opacity-20" style={{ background: "var(--gold-light)" }} />

            <div className="relative z-10">
              <span className="inline-block text-sm font-medium px-4 py-1 rounded-full mb-6" style={{ background: "var(--cream-dark)", color: "var(--terracotta)" }}>
                One-time payment
              </span>

              <div className="flex items-baseline justify-center gap-1 mb-2">
                <span className="text-6xl md:text-7xl font-medium tracking-tight" style={{ fontFamily: "'Fraunces', serif" }}>$49</span>
              </div>
              <p className="text-sm mb-8" style={{ color: "var(--charcoal-light)" }}>
                Pay once. Yours forever. No monthly fees.
              </p>

              <div className="space-y-3 text-left mb-10 max-w-xs mx-auto">
                {included.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="mt-0.5 flex-shrink-0">
                      <circle cx="12" cy="12" r="10" fill="var(--olive)" opacity="0.15" />
                      <path d="M8 12l3 3 5-5" stroke="var(--olive)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>

              <a href={PAYMENT_LINK} className="btn-primary w-full justify-center">
                Get your website now
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>

              <p className="mt-5 text-xs" style={{ color: "var(--charcoal-light)" }}>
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
  const faqs = [
    { q: "Do I need any technical skills?", a: "Not at all. If you can type and upload photos, you can build your website with La Table. We handle all the technical stuff — hosting, design, performance — so you can focus on your restaurant." },
    { q: "Is it really a one-time payment?", a: "Yes! $49 once and the website is yours. No monthly fees, no annual renewals, no hidden charges. We include hosting for your site at no extra cost." },
    { q: "Can I update my menu and photos later?", a: "Absolutely. You can log in and change your menu, photos, hours, or any other details whenever you want. It's your site." },
    { q: "Will my website work on phones?", a: "Yes. Every La Table website is fully responsive and looks beautiful on phones, tablets, and desktops. Since most restaurant searches happen on mobile, we optimize for that experience first." },
    { q: "What if I'm not satisfied?", a: "We offer a 100% money-back guarantee. If you're not happy with your website, reach out to us and we'll refund your payment — no questions asked." },
    { q: "Do I get my own domain name?", a: "Your site gets a clean link like yourrestaurant.latable.co that you can share anywhere. If you already own a custom domain, we can help you connect it." },
    { q: "How long does it take to set up?", a: "Most restaurant owners have their site live within 15 minutes. Just add your info, upload some photos, and publish. It's that simple." },
  ];

  return (
    <section id="faq" className="py-24 md:py-32" style={{ background: "var(--warm-white)" }}>
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-medium tracking-wide uppercase" style={{ color: "var(--terracotta)" }}>FAQ</span>
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight mt-4" style={{ fontFamily: "'Fraunces', serif" }}>
            Common questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq) => (
            <details key={faq.q} className="faq-item group rounded-xl overflow-hidden" style={{ background: "var(--cream)", border: "1px solid var(--cream-dark)" }}>
              <summary className="flex items-center justify-between p-6 font-medium cursor-pointer select-none">
                <span>{faq.q}</span>
                <span className="faq-icon ml-4 flex-shrink-0 text-xl" style={{ color: "var(--terracotta)" }}>+</span>
              </summary>
              <div className="px-6 pb-6 -mt-1">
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
  return (
    <section className="py-24 md:py-32 relative noise-bg" style={{ background: "var(--charcoal)" }}>
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[120px] opacity-15"
        style={{ background: "var(--terracotta)" }}
      />
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <h2
          className="text-3xl md:text-5xl font-medium tracking-tight"
          style={{ fontFamily: "'Fraunces', serif", color: "var(--cream)" }}
        >
          Your restaurant deserves to be found online
        </h2>
        <p className="mt-6 text-lg" style={{ color: "var(--cream-dark)", opacity: 0.7 }}>
          Join the restaurants already using La Table. One payment, one beautiful website, zero headaches.
        </p>
        <div className="mt-10">
          <a href={PAYMENT_LINK} className="btn-primary text-lg">
            Get started — $49
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 border-t" style={{ borderColor: "var(--cream-dark)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="text-lg font-semibold tracking-tight" style={{ fontFamily: "'Fraunces', serif" }}>
              La Table
            </span>
            <span className="text-sm" style={{ color: "var(--charcoal-light)" }}>
              Beautiful websites for restaurants
            </span>
          </div>
          <div className="flex items-center gap-6 text-sm" style={{ color: "var(--charcoal-light)" }}>
            <a href="mailto:hello@latable.co" className="hover:text-[var(--charcoal)] transition-colors">hello@latable.co</a>
            <a href="#faq" className="hover:text-[var(--charcoal)] transition-colors">FAQ</a>
            <a href="#pricing" className="hover:text-[var(--charcoal)] transition-colors">Pricing</a>
          </div>
        </div>
        <div className="mt-8 text-center text-xs" style={{ color: "var(--charcoal-light)", opacity: 0.5 }}>
          &copy; {new Date().getFullYear()} La Table. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <HowItWorks />
      <DemoMockup />
      <Features />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
