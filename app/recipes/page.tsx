import type { Metadata } from "next";
import { RecipesSection } from "@/components/RecipesSection";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Kitchen & Wellness Guide",
  description:
    "How to temper, cook, cure pickles, and practice winter Ayurvedic abhyanga with unrefined Kachi Ghani mustard oil.",
};

export default function RecipesPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8C3B14]">
          Culinary &amp; Wellness Journal
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[#1C1912] sm:text-5xl">
          Mastering the 250°C smoke point &amp; raw finish
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4B4333]">
          Explore regional recipes and traditional household techniques built around genuine wood-pressed black, yellow, and crimson mustard oils.
        </p>
      </header>

      <RecipesSection />

      <div className="max-w-4xl">
        <FaqAccordion />
      </div>
    </div>
  );
}
