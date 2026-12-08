import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PurityVerificationSection } from "@/components/PurityVerificationSection";
import { PreparationVideosSection } from "@/components/PreparationVideosSection";
import { BatchTracer } from "@/components/BatchTracer";
import { PROCESS_STEPS } from "@/lib/data";
import { getPreparationVideos, getVerificationConfig } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Lakdi Kolhu Craft & Purity",
  description:
    "How Sona Sarson crushes single-origin Bharatpur mustard seeds below 38°C in solid babool-wood Lakdi Kolhus without solvents or refining.",
};

export default async function OurProcessPage() {
  const [videos, verification] = await Promise.all([
    getPreparationVideos(),
    getVerificationConfig(),
  ]);

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8C3B14]">
            Bharatpur Millhouse · Est. 1984
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold leading-tight text-[#1C1912] sm:text-5xl">
            Pressed at 11 RPM in seasoned babool wood.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#4B4333]">
            Most commercial mustard oils are extracted using high-heat metal screw expellers or chemical hexane solvents, then bleached to mask burnt odors. We still press seeds in wooden Kolhus that keep friction temperature below 38°C—preserving natural tocopherols, omega-3s, and signature Kachi Ghani aroma.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#1C1912] px-6 text-sm font-semibold text-[#FAF6EC] hover:bg-[#B85D19]"
            >
              Shop Fresh Batches
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center rounded-full border border-amber-900/25 bg-white px-6 text-sm font-semibold text-[#1C1912] hover:bg-amber-50"
            >
              Book a Mill Yard Visit
            </Link>
          </div>
        </div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-amber-900/15 shadow-sm">
          <Image
            src="/images/oil-pouring.jpg"
            alt="Golden cold-pressed edible oil pouring from a glass pitcher into a clear glass bowl surrounded by mustard seeds, peanuts, and sesame seeds"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover"
          />
        </div>
      </header>

      <section aria-labelledby="steps-heading" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <h2 id="steps-heading" className="sr-only">
          Four stages of wood-pressed mustard oil production
        </h2>
        {PROCESS_STEPS.map((step) => (
          <article
            key={step.step}
            className="rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-6 shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#B85D19]">STAGE {step.step}</span>
              <span className="rounded-full bg-[#F3E9D2] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#3A4F2B]">
                {step.metric}
              </span>
            </div>
            <h3 className="mt-4 font-serif text-xl font-bold text-[#1C1912]">{step.title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4B4333]">{step.summary}</p>
          </article>
        ))}
      </section>

      {/* Extraction comparison table */}
      <section aria-labelledby="comparison-heading" className="rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-6 sm:p-9">
        <h2 id="comparison-heading" className="font-serif text-2xl font-bold text-[#1C1912] sm:text-3xl">
          Lakdi Kolhu vs. Expeller vs. Solvent Refined
        </h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-amber-900/15 font-mono text-xs uppercase tracking-wider text-[#8C3B14]">
                <th className="py-3 pr-4">Parameter</th>
                <th className="py-3 px-4 text-[#3A4F2B]">Sona Sarson Lakdi Kolhu</th>
                <th className="py-3 px-4">Commercial Screw Expeller</th>
                <th className="py-3 pl-4">Solvent-Refined Oil</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-amber-900/10 text-[#3F3729]">
              <tr>
                <td className="py-4 pr-4 font-semibold">Extraction Temp</td>
                <td className="py-4 px-4 font-mono font-semibold text-[#3A4F2B]">
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-4 w-4" aria-hidden="true" /> 35–38°C (Cold-Pressed)
                  </span>
                </td>
                <td className="py-4 px-4">95–120°C friction heat</td>
                <td className="py-4 pl-4">Up to 240°C steam deodorized</td>
              </tr>
              <tr>
                <td className="py-4 pr-4 font-semibold">Chemical Solvents</td>
                <td className="py-4 px-4 font-semibold text-[#3A4F2B]">None (Mechanical press)</td>
                <td className="py-4 px-4">Usually none</td>
                <td className="py-4 pl-4">Hexane extraction + NaOH wash</td>
              </tr>
              <tr>
                <td className="py-4 pr-4 font-semibold">Natural Vitamin E &amp; AITC</td>
                <td className="py-4 px-4 font-semibold text-[#3A4F2B]">Fully intact</td>
                <td className="py-4 px-4">Partially degraded</td>
                <td className="py-4 pl-4">Stripped; artificial scent added</td>
              </tr>
              <tr>
                <td className="py-4 pr-4 font-semibold">Filtration</td>
                <td className="py-4 px-4 font-semibold text-[#3A4F2B]">72h gravity + muslin cloth</td>
                <td className="py-4 px-4">Filter press pads</td>
                <td className="py-4 pl-4">Bleaching earth &amp; centrifuge</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <PreparationVideosSection videos={videos} />

      <PurityVerificationSection config={verification} />

      <BatchTracer />
    </div>
  );
}
