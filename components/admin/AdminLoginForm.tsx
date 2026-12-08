"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Lock, LogIn } from "lucide-react";
import { BrandLogoMark } from "@/components/Artworks";

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-md rounded-3xl border border-[#3A4F2B]/25 bg-[#FFFDF7] p-7 shadow-md sm:p-9">
      <div className="flex items-center gap-3">
        <BrandLogoMark className="h-10 w-10" />
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#3A4F2B]">
            Sona Sarson Millhouse
          </p>
          <h1 className="font-serif text-2xl font-bold text-[#1C1912]">Admin Sign In</h1>
        </div>
      </div>

      <p className="mt-3 text-sm text-[#4B4333]">
        Sign in with your administrator email and password configured in your environment variables.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div className="field-group">
          <label htmlFor="admin-email" className="field-label">
            Admin Email
          </label>
          <input
            id="admin-email"
            name="email"
            type="email"
            required
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@sonasarson.in"
            className="field-input"
          />
        </div>

        <div className="field-group">
          <label htmlFor="admin-password" className="field-label">
            Password
          </label>
          <div className="relative flex items-center">
            <input
              id="admin-password"
              name="password"
              type={showPassword ? "text" : "password"}
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="field-input w-full pr-12"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-pressed={showPassword}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2 inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[#5D5342] hover:bg-amber-900/10"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-700/30 bg-red-50 px-4 py-3 text-sm font-medium text-red-900"
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#24361A] px-6 text-sm font-semibold text-[#FAF6EC] transition-colors hover:bg-[#3A4F2B] disabled:opacity-60"
        >
          {loading ? (
            <>
              <Lock className="h-4 w-4" aria-hidden="true" />
              Verifying Session…
            </>
          ) : (
            <>
              <LogIn className="h-4 w-4" aria-hidden="true" />
              Sign In to Admin Panel
            </>
          )}
        </button>
      </form>

      <div className="mt-6 border-t border-amber-900/10 pt-4 text-center text-xs text-[#6B5D4A]">
        <Link href="/" className="font-semibold text-[#8C3B14] hover:underline">
          ← Return to Public Storefront
        </Link>
      </div>
    </div>
  );
}
