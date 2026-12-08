"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { BrandLogoMark } from "@/components/Artworks";

export function AdminSetupForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password.length < 12) {
      setError("Password must be at least 12 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/admin/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Initial setup failed.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error during initial setup.");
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
            First-Time Setup
          </p>
          <h1 className="font-serif text-2xl font-bold text-[#1C1912]">Create Admin Account</h1>
        </div>
      </div>

      <p className="mt-3 text-sm text-[#4B4333]">
        No admin account is configured yet. Create the primary administrator account below. This page locks automatically once created.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div className="field-group">
          <label htmlFor="setup-email" className="field-label">
            Admin Email
          </label>
          <input
            id="setup-email"
            type="email"
            required
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="field-input"
          />
        </div>

        <div className="field-group">
          <label htmlFor="setup-password" className="field-label">
            Password (min. 12 characters)
          </label>
          <input
            id="setup-password"
            type="password"
            required
            minLength={12}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="field-input"
          />
        </div>

        <div className="field-group">
          <label htmlFor="setup-confirm" className="field-label">
            Confirm Password
          </label>
          <input
            id="setup-confirm"
            type="password"
            required
            minLength={12}
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="field-input"
          />
        </div>

        {error && (
          <div role="alert" className="rounded-xl border border-red-700/30 bg-red-50 px-4 py-3 text-sm text-red-900">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#24361A] px-6 text-sm font-semibold text-[#FAF6EC] hover:bg-[#3A4F2B] disabled:opacity-60"
        >
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          {loading ? "Creating Admin…" : "Complete Initial Setup"}
        </button>
      </form>
    </div>
  );
}
