import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Sona Sarson, our oil pressing approach, and our product range.",
};

export default async function AboutPage() {
  const siteContent = await getSiteContent();

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="border-b border-[#3A4F2B]/15 pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#3A4F2B]">
          About Sona Sarson
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[#1C1912]">
          {siteContent.aboutTitle}
        </h1>
      </header>

      <div className="space-y-5 rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-6 text-base leading-relaxed text-[#3F3729] sm:p-9">
        <p>{siteContent.aboutBody}</p>
        <p>
          We supply cold-pressed culinary and wellness oils including Mustard Oil (सरसों), Yellow Mustard (पीली सरसों), Groundnut Oil (मूंगफली), Coconut Oil (नारियल), Sesame Oil (तिल), Almond Oil (बादाम), Black Seed Oil (कलौंजी), Flaxseed Oil (अलसी), and Castor Oil (अरंडी).
        </p>
        <div className="rounded-2xl border border-[#3A4F2B]/20 bg-[#FAF6EC] p-5 text-sm">
          <p className="font-semibold text-[#1C1912]">Millhouse Location &amp; Hours</p>
          <p className="mt-1">{siteContent.contactAddress}</p>
          <p className="mt-1 text-[#5D5342]">{siteContent.contactHours}</p>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/products"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#24361A] px-6 text-sm font-semibold text-[#FAF6EC] hover:bg-[#3A4F2B]"
          >
            Browse Products &amp; Prices
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-[46px] items-center rounded-full border border-amber-900/20 px-6 text-sm font-semibold text-[#1C1912] hover:bg-amber-50"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
