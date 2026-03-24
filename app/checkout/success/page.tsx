import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Welcome to La Table!",
  description: "Your payment was successful. Let's get your restaurant online.",
};

export default function CheckoutSuccess() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-5 sm:px-6"
      style={{ background: "var(--cream)" }}
    >
      <div className="max-w-lg text-center">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8"
          style={{ background: "var(--olive)", opacity: 0.9 }}
        >
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h1
          className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight mb-4"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          You&apos;re in! Welcome to La Table.
        </h1>

        <p
          className="text-base sm:text-lg leading-relaxed mb-8"
          style={{ color: "var(--charcoal-light)" }}
        >
          Your payment was successful. We&apos;re setting up your restaurant
          website now. You&apos;ll receive an email shortly with instructions to
          add your menu, photos, and go live.
        </p>

        <div
          className="rounded-xl p-5 sm:p-6 mb-8 text-left"
          style={{
            background: "var(--warm-white)",
            border: "1px solid var(--cream-dark)",
          }}
        >
          <h3 className="font-semibold mb-3">What happens next:</h3>
          <ol
            className="space-y-2 text-sm list-decimal list-inside"
            style={{ color: "var(--charcoal-light)" }}
          >
            <li>Create your account below to get started</li>
            <li>Add your restaurant info, menu, and photos</li>
            <li>Preview your site and hit publish</li>
            <li>Share your new website with customers!</li>
          </ol>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="/auth/signup"
            className="inline-flex items-center justify-center text-sm font-medium px-6 py-3 rounded-full text-white transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
            style={{ background: "var(--terracotta)" }}
          >
            Create your account
          </a>
          <a
            href="/"
            className="inline-flex items-center justify-center text-sm font-medium transition-colors duration-200 hover:opacity-80"
            style={{ color: "var(--terracotta)" }}
          >
            &larr; Back to La Table
          </a>
        </div>
      </div>
    </div>
  );
}
