"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface User {
  id: number;
  email: string;
  restaurantName: string | null;
  plan: string;
  createdAt: string;
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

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
      .catch(() => {
        router.replace("/auth/signin");
      });
  }, [router]);

  async function handleSignOut() {
    await fetch("/api/auth/signout", { method: "POST" });
    router.replace("/auth/signin");
  }

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "var(--cream)" }}
      >
        <p style={{ color: "var(--charcoal-light)" }}>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "var(--cream)" }}>
      <nav
        className="border-b px-5 sm:px-6 h-16 flex items-center justify-between max-w-6xl mx-auto"
        style={{ borderColor: "var(--cream-dark)" }}
      >
        <span
          className="text-xl font-semibold tracking-tight"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          La Table
        </span>
        <div className="flex items-center gap-4">
          <span className="text-sm" style={{ color: "var(--charcoal-light)" }}>
            {user?.email}
          </span>
          <button
            onClick={handleSignOut}
            className="text-sm font-medium px-4 py-2 rounded-full transition-colors duration-200"
            style={{
              color: "var(--charcoal-light)",
              border: "1px solid var(--cream-dark)",
            }}
          >
            Sign out
          </button>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-5 sm:px-6 py-12">
        <h1
          className="text-2xl sm:text-3xl font-medium tracking-tight mb-2"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Welcome{user?.restaurantName ? `, ${user.restaurantName}` : ""}
        </h1>
        <p className="mb-8" style={{ color: "var(--charcoal-light)" }}>
          Manage your restaurant website
        </p>

        <div
          className="rounded-xl p-6 sm:p-8"
          style={{
            background: "var(--warm-white)",
            border: "1px solid var(--cream-dark)",
          }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span
              className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full"
              style={{
                background:
                  user?.plan === "pro"
                    ? "var(--terracotta-light)"
                    : "var(--cream-dark)",
                color:
                  user?.plan === "pro"
                    ? "var(--terracotta-dark)"
                    : "var(--charcoal-light)",
              }}
            >
              {user?.plan === "pro" ? "Pro" : "Free"} plan
            </span>
          </div>

          <h2
            className="text-lg font-medium mb-4"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Your restaurant website
          </h2>

          <p
            className="text-sm mb-6"
            style={{ color: "var(--charcoal-light)" }}
          >
            {user?.plan === "pro"
              ? "Your Pro website is ready to customize. Add your menu, photos, and go live."
              : "You're on the Free plan. Upgrade to Pro for unlimited menu items, photo gallery, reservation form, and more."}
          </p>

          {user?.plan !== "pro" && (
            <a
              href="https://buy.stripe.com/14AeVedhOeXl22m64zeMV08"
              className="inline-flex text-sm font-medium px-5 py-2.5 rounded-full text-white transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
              style={{ background: "var(--terracotta)" }}
            >
              Upgrade to Pro - $49
            </a>
          )}
        </div>
      </main>
    </div>
  );
}
