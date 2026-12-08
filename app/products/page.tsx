import type { Metadata } from "next";
import { ProductShowcase } from "@/components/ProductShowcase";
import { PricingSection } from "@/components/PricingSection";
import { BatchTracer } from "@/components/BatchTracer";
import { getProducts } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Harvest Oils, Price List & Bulk Tins",
  description:
    "Shop cold-pressed Mustard Oil (सरसों), Yellow Mustard (पीली सरसों), Groundnut, Coconut, Sesame, Almond, Black Seed, Flaxseed, and Castor oils with transparent 1L, 1 KG, and 15 KG Tin pricing.",
};

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8C3B14]">
          2026 Rabi Harvest Catalog · {products.length} Cold-Pressed Oils
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[#1C1912] sm:text-5xl">
          Wood-Pressed Oils &amp; Millhouse Rate Card
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4B4333]">
          Compare all {products.length} cold-pressed culinary and apothecary oils in Hindi and English—from everyday Mustard Oil (सरसों) and Groundnut (मूंगफली) in 1 Litre (910g), 1 KG, and 15 KG Tins to small-batch Almond, Kalonji, Flaxseed, and Castor oils.
        </p>
      </header>

      <PricingSection products={products} />

      <section aria-labelledby="catalog-cards-heading" className="space-y-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8C3B14]">
            Pack Selector &amp; Quick View
          </p>
          <h2 id="catalog-cards-heading" className="mt-2 font-serif text-3xl font-bold text-[#1C1912]">
            Explore individual bottles &amp; tins
          </h2>
        </div>
        <ProductShowcase products={products} />
      </section>

      <BatchTracer />
    </div>
  );
}
