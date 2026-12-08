"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PhoneCall, Plus, Sparkles } from "lucide-react";
import { PRODUCTS, MustardProduct } from "@/lib/data";
import { useCart } from "./CartContext";

type PriceFilter = "all" | "cooking-oils" | "wellness-specialty";

export function PricingSection({ products = PRODUCTS }: { products?: MustardProduct[] }) {
  const [filter, setFilter] = useState<PriceFilter>("all");
  const { addItem } = useCart();

  const rows = products.filter((p) => (filter === "all" ? true : p.category === filter));

  const handleQuickAdd = (oil: MustardProduct) => {
    const firstVariant = oil.variants[0];
    if (!firstVariant || oil.contactForPrice) return;
    addItem({
      sku: firstVariant.sku,
      productId: oil.id,
      name: `${oil.name} (${oil.hindiName})`,
      size: firstVariant.size,
      priceInr: firstVariant.priceInr,
      imagePath: oil.imagePath,
    });
  };

  return (
    <section
      id="price-list"
      aria-labelledby="pricing-heading"
      className="scroll-mt-24 rounded-3xl border border-amber-900/20 bg-gradient-to-b from-[#FFFDF7] to-[#F7EFE0] p-6 shadow-sm sm:p-10"
    >
      <div className="flex flex-col justify-between gap-6 border-b border-amber-900/15 pb-7 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#B85D19]/30 bg-[#B85D19]/10 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#8C3B14]">
            <Sparkles className="h-3.5 w-3.5 text-[#B85D19]" aria-hidden="true" />
            शुद्ध तेल मूल्य सूची · Millhouse Rate Card
          </div>
          <h2 id="pricing-heading" className="mt-3 font-serif text-3xl font-bold text-[#1C1912] sm:text-4xl">
            Transparent Wood-Pressed Oil Pricing
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4B4333] sm:text-base">
            Direct millhouse rates across our 9 cold-pressed culinary and apothecary oils. Compare 1 Litre (910g), 100g, 1 KG, and 15 KG Tin packs at a glance.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter pricing table by oil category"
          className="flex flex-wrap gap-2"
        >
          {[
            { id: "all", label: "All 9 Oils" },
            { id: "cooking-oils", label: "Cooking Oils" },
            { id: "wellness-specialty", label: "Wellness & Specialty" },
          ].map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(tab.id as PriceFilter)}
                className={`min-h-[44px] rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "border-[#1C1912] bg-[#1C1912] text-[#FAF6EC]"
                    : "border-amber-900/20 bg-white text-[#3F3729] hover:border-[#B85D19] hover:bg-amber-50"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Table Region */}
      <div
        tabIndex={0}
        role="region"
        aria-labelledby="pricing-table-caption"
        className="pricing-table-wrapper mt-6"
      >
        <table className="pricing-table w-full text-left text-sm">
          <caption id="pricing-table-caption" className="sr-only">
            Sona Sarson cold-pressed oil product price list with English and Hindi names, 1 Litre or 100g price, 1 KG price, and 15 KG Tin availability
          </caption>
          <thead>
            <tr>
              <th scope="col">Product (English &amp; Hindi)</th>
              <th scope="col">1 Litre (910g) / 100g</th>
              <th scope="col">1 KG</th>
              <th scope="col">15 KG Tin</th>
              <th scope="col" className="text-right">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((oil) => (
              <tr key={oil.id}>
                <th scope="row" className="pricing-row-header">
                  <div className="flex items-center gap-3.5">
                    <Image
                      src={oil.imagePath}
                      alt={`${oil.name} (${oil.hindiName}) bottle`}
                      width={56}
                      height={56}
                      className="h-14 w-14 shrink-0 rounded-xl border border-amber-900/15 bg-[#F5EDD9] object-cover"
                    />
                    <div>
                      <span className="block font-serif text-base font-bold text-[#1C1912]">
                        {oil.name}{" "}
                        <span className="font-sans text-sm font-semibold text-[#8C3B14]">
                          ({oil.hindiName})
                        </span>
                      </span>
                      <span className="block font-mono text-[11px] text-[#6B5D4A]">
                        {oil.extractionTemp} · {oil.origin}
                      </span>
                    </div>
                  </div>
                </th>

                <td data-label="1 Litre (910g) / 100g">
                  {oil.contactForPrice ? (
                    <span className="inline-flex items-center rounded-full bg-amber-900/10 px-3 py-1 text-xs font-semibold text-[#8C3B14]">
                      Contact for price
                    </span>
                  ) : (
                    <div>
                      <span className="block font-mono text-base font-bold text-[#1C1912]">
                        {oil.pricingColumns.smallPackPrice}
                      </span>
                      <span className="block text-[11px] text-[#6B5D4A]">
                        {oil.pricingColumns.smallPackLabel}
                      </span>
                    </div>
                  )}
                </td>

                <td data-label="1 KG">
                  {oil.contactForPrice ? (
                    <span className="text-xs font-medium text-[#6B5D4A]">Contact for price</span>
                  ) : (
                    <span className="font-mono text-base font-bold text-[#1C1912]">
                      {oil.pricingColumns.oneKgPrice}
                    </span>
                  )}
                </td>

                <td data-label="15 KG Tin">
                  {oil.pricingColumns.tin15KgState === "available" && (
                    <span className="inline-flex items-center rounded-full bg-[#3A4F2B]/12 px-3 py-1 font-mono text-sm font-bold text-[#2D3F20]">
                      {oil.pricingColumns.tin15KgStatus}
                    </span>
                  )}
                  {oil.pricingColumns.tin15KgState === "unclear" && (
                    <span className="inline-flex items-center rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-[#8C5819]">
                      {oil.pricingColumns.tin15KgStatus}
                    </span>
                  )}
                  {oil.pricingColumns.tin15KgState === "unavailable" && (
                    <span className="text-xs font-medium text-[#7D705C]">
                      {oil.pricingColumns.tin15KgStatus}
                    </span>
                  )}
                  {oil.pricingColumns.tin15KgState === "contact" && (
                    <span className="text-xs font-medium text-[#8C3B14]">
                      {oil.pricingColumns.tin15KgStatus}
                    </span>
                  )}
                </td>

                <td data-label="Action" className="pricing-action-cell">
                  {oil.availability === "out-of-stock" ? (
                    <span className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-red-700/25 bg-red-50 px-4 text-xs font-semibold text-red-800">
                      Out of Stock
                    </span>
                  ) : oil.contactForPrice ? (
                    <Link
                      href="/contact"
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-[#B85D19] bg-[#B85D19]/10 px-4 text-xs font-semibold text-[#8C3B14] transition-colors hover:bg-[#B85D19] hover:text-white"
                    >
                      <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                      Contact for price
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(oil)}
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#1C1912] px-4 text-xs font-semibold text-[#FAF6EC] transition-colors hover:bg-[#B85D19]"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      Add {oil.pricingColumns.smallPackLabel}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-5 flex flex-col justify-between gap-2 border-t border-amber-900/10 pt-4 text-xs text-[#5D5342] sm:flex-row sm:items-center">
        <p>
          <strong>*</strong> 1 KG Almond Oil (₹3,500*) and 1 KG Black Seed Oil (₹3,000*) are pressed to order in apothecary bulk glass; rates may reflect seasonal seed harvest.
        </p>
        <p className="font-mono text-[#8C3B14]">All prices inclusive of millhouse packaging</p>
      </div>
    </section>
  );
}
