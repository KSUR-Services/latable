"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        setLoading(false);
        return;
      }

      window.location.href = "/dashboard";
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-5 py-12"
      style={{ background: "var(--cream)" }}
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link
            href="/"
            className="text-2xl font-semibold tracking-tight inline-block mb-6"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            La Table
          </Link>
          <h1
            className="text-2xl sm:text-3xl font-medium tracking-tight mb-2"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Welcome back
          </h1>
          <p style={{ color: "var(--charcoal-light)" }} className="text-sm">
            Sign in to manage your restaurant website
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div
              className="rounded-lg px-4 py-3 text-sm"
              style={{
                background: "#FEF2F2",
                color: "#991B1B",
                border: "1px solid #FECACA",
              }}
            >
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium mb-1.5"
            >
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@restaurant.com"
              className="w-full px-4 py-3 rounded-lg text-sm transition-all duration-200 outline-none"
              style={{
                background: "var(--warm-white)",
                border: "1.5px solid var(--cream-dark)",
                color: "var(--charcoal)",
              }}
              onFocus={(e) =>
                (e.target.style.borderColor = "var(--terracotta)")
              }
              onBlur={(e) =>
                (e.target.style.borderColor = "var(--cream-dark)")
              }
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium mb-1.5"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Your password"
              className="w-full px-4 py-3 rounded-lg text-sm transition-all duration-200 outline-none"
              style={{
                background: "var(--warm-white)",
                border: "1.5px solid var(--cream-dark)",
                color: "var(--charcoal)",
              }}
              onFocus={(e) =>
                (e.target.style.borderColor = "var(--terracotta)")
              }
              onBlur={(e) =>
                (e.target.style.borderColor = "var(--cream-dark)")
              }
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full text-sm font-medium text-white transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
            style={{ background: "var(--terracotta)" }}
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p
          className="text-center text-sm mt-6"
          style={{ color: "var(--charcoal-light)" }}
        >
          Don&apos;t have an account?{" "}
          <Link
            href="/auth/signup"
            className="font-medium hover:underline"
            style={{ color: "var(--terracotta)" }}
          >
            Sign up free
          </Link>
        </p>
      </div>
    </div>
  );
}
