"use client";

import React, { useState } from "react";
import { CheckCircle2, FlaskConical, Search, ShieldCheck } from "lucide-react";
import { BATCH_CERTIFICATES, BatchCertificate } from "@/lib/data";

const PRESET_BATCHES = Object.keys(BATCH_CERTIFICATES);

export function BatchTracer() {
  const [query, setQuery] = useState("RJ-408");
  const [cert, setCert] = useState<BatchCertificate>(BATCH_CERTIFICATES["RJ-408"]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const lookupBatch = async (code: string) => {
    const normalized = code.trim().toUpperCase();
    if (!normalized) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/batch?code=${encodeURIComponent(normalized)}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || `No certificate found for batch "${normalized}".`);
      } else {
        setCert(data.certificate);
        setQuery(normalized);
      }
    } catch {
      const fallback = BATCH_CERTIFICATES[normalized];
      if (fallback) {
        setCert(fallback);
      } else {
        setError(`Batch "${normalized}" was not found. Try RJ-408, RJ-412, or RJ-419.`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    lookupBatch(query);
  };

  return (
    <div className="rounded-3xl border border-amber-900/15 bg-[#1C1912] p-4 text-[#FAF6EC] shadow-lg sm:p-10">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F4C531]/30 bg-[#F4C531]/10 px-3.5 py-1.5 font-mono text-xs uppercase tracking-widest text-[#F4C531]">
            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
            Batch Lab Traceability
          </div>
          <h2 className="mt-4 font-serif text-3xl font-bold leading-tight sm:text-4xl">
            Verify every bottle back to the press day.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#CFC3A8]">
            Every Sona Sarson bottle carries a stamped batch number. Enter yours below—or tap a live harvest batch—to inspect its NABL lab purity report, cold-press temperature log, and natural allyl isothiocyanate pungency.
          </p>

          <search className="mt-6">
            <form onSubmit={handleSubmit} className="space-y-3">
              <label
                htmlFor="batch-code-input"
                className="block font-mono text-xs uppercase tracking-wider text-[#E8B238]"
              >
                Bottle Batch Code (Example: RJ-408)
              </label>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <input
                  id="batch-code-input"
                  name="code"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  autoCorrect="off"
                  autoCapitalize="characters"
                  spellCheck={false}
                  placeholder="Enter batch e.g. RJ-408"
                  className="min-h-[48px] flex-1 rounded-full border border-white/20 bg-white/10 px-5 font-mono text-base text-white placeholder:text-white/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4C531]"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#F4C531] px-6 text-sm font-bold text-[#1C1912] transition-colors hover:bg-[#FFD95E]"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                  {loading ? "Checking…" : "Inspect Batch"}
                </button>
              </div>
            </form>
          </search>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-xs text-[#A89B7E]">Active Harvest Batches:</span>
            {PRESET_BATCHES.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => lookupBatch(code)}
                className={`min-h-[44px] rounded-full border px-3.5 font-mono text-xs font-semibold transition-colors ${
                  cert.batchCode === code
                    ? "border-[#F4C531] bg-[#F4C531] text-[#1C1912]"
                    : "border-white/20 bg-white/5 text-[#EDE4CE] hover:border-[#F4C531]/60"
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          {error && (
            <p role="alert" className="mt-4 rounded-xl border border-red-400/40 bg-red-950/50 px-4 py-3 text-sm text-red-200">
              {error}
            </p>
          )}
        </div>

        {/* Certificate card */}
        <div
          aria-live="polite"
          className="rounded-2xl border border-[#F4C531]/25 bg-[#282319] p-4 sm:p-7"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#E8B238]">
                NABL Certificate · {cert.harvestSeason}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-bold text-white">
                Batch #{cert.batchCode}
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3A4F2B] px-3.5 py-1.5 text-xs font-semibold text-[#E8F5DF]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Passed Purity Screen
            </span>
          </div>

          <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-[#A89B7E]">Seed Cultivar</dt>
              <dd className="mt-0.5 font-medium text-[#FAF6EC]">{cert.seedVariety}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#A89B7E]">Farm Cluster</dt>
              <dd className="mt-0.5 font-medium text-[#FAF6EC]">{cert.originDistrict}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#A89B7E]">Pressed Date</dt>
              <dd className="mt-0.5 font-mono text-[#FAF6EC]">{cert.pressedDate}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#A89B7E]">Lakdi Kolhu Peak Temp</dt>
              <dd className="mt-0.5 font-mono font-semibold text-[#F4C531]">
                {cert.pressTempCelsius}°C (Cold-Pressed)
              </dd>
            </div>
          </dl>

          <div className="mt-6 grid grid-cols-1 gap-3 rounded-xl border border-white/10 bg-[#1C1912]/70 p-4 text-center min-[400px]:grid-cols-3">
            <div>
              <p className="font-mono text-lg font-bold text-[#F4C531]">
                {cert.pungencyAitcPercent}%
              </p>
              <p className="mt-0.5 text-[11px] text-[#CFC3A8]">Natural AITC Pungency</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#FAF6EC]">
                {cert.peroxideValueMeqKg}
              </p>
              <p className="mt-0.5 text-[11px] text-[#CFC3A8]">Peroxide (meq/kg)</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#9BD47B]">0.00%</p>
              <p className="mt-0.5 text-[11px] text-[#CFC3A8]">Argemone &amp; Mineral Oil</p>
            </div>
          </div>

          <div className="mt-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#A89B7E]">
              Lipid Profile ({cert.labName})
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
              <div className="rounded-lg bg-white/5 p-2.5">
                <span className="block text-[#A89B7E]">MUFA</span>
                <span className="font-mono font-semibold text-white">{cert.fattyAcids.mufa}</span>
              </div>
              <div className="rounded-lg bg-white/5 p-2.5">
                <span className="block text-[#A89B7E]">PUFA</span>
                <span className="font-mono font-semibold text-white">{cert.fattyAcids.pufa}</span>
              </div>
              <div className="rounded-lg bg-white/5 p-2.5">
                <span className="block text-[#A89B7E]">Omega-3</span>
                <span className="font-mono font-semibold text-white">{cert.fattyAcids.omega3}</span>
              </div>
              <div className="rounded-lg bg-white/5 p-2.5">
                <span className="block text-[#A89B7E]">SFA</span>
                <span className="font-mono font-semibold text-white">{cert.fattyAcids.sfa}</span>
              </div>
            </div>
            <p className="mt-3 flex items-center gap-2 text-xs text-[#9BD47B]">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{cert.erucicNote}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
