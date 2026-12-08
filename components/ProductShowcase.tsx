"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, Flame, MapPin, Minus, PhoneCall, Plus, Search, ShieldCheck, Thermometer, X } from "lucide-react";
import { MustardProduct, PRODUCTS } from "@/lib/data";
import { useCart } from "./CartContext";

type CategoryFilter = "all" | "cooking-oils" | "wellness-specialty";
type PriceFilter = "all" | "under-350" | "350-750" | "above-750";

const CATEGORIES: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "All 9 Oils" },
  { id: "cooking-oils", label: "Cooking Oils (5)" },
  { id: "wellness-specialty", label: "Wellness & Specialty (4)" },
];

export function ProductShowcase({
  limit,
  products = PRODUCTS,
}: {
  limit?: number;
  products?: MustardProduct[];
}) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [selectedVariants, setSelectedVariants] = useState<Record<string, number>>({});
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [quickViewProduct, setQuickViewProduct] = useState<MustardProduct | null>(null);
  const quickViewDialogRef = useRef<HTMLDialogElement | null>(null);
  const { addItem } = useCart();

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filtered = products.filter((p) => {
    if (activeCategory !== "all" && p.category !== activeCategory) return false;
    if (normalizedQuery) {
      const hay = `${p.name} ${p.hindiName} ${p.subtitle} ${p.description} ${p.origin}`.toLowerCase();
      if (!hay.includes(normalizedQuery)) return false;
    }
    if (priceFilter !== "all") {
      const basePrice = p.variants[0]?.priceInr ?? 0;
      if (p.contactForPrice) return false;
      if (priceFilter === "under-350" && basePrice >= 350) return false;
      if (priceFilter === "350-750" && (basePrice < 350 || basePrice > 750)) return false;
      if (priceFilter === "above-750" && basePrice <= 750) return false;
    }
    return true;
  });
  const visibleProducts = limit ? filtered.slice(0, limit) : filtered;

  useEffect(() => {
    const dialog = quickViewDialogRef.current;
    if (!dialog) return;

    const onClose = () => {
      dialog.returnValue = "";
    };
    dialog.addEventListener("close", onClose);

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype)) {
        pressedOutside = isOutside(e);
      }
    };
    const onUp = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype) && pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const openQuickView = (product: MustardProduct) => {
    setQuickViewProduct(product);
    quickViewDialogRef.current?.showModal();
  };

  const closeQuickView = () => {
    quickViewDialogRef.current?.close();
  };

  const getVariantIndex = (product: MustardProduct) => selectedVariants[product.id] ?? 0;
  const getQty = (productId: string) => quantities[productId] ?? 1;
  const adjustQty = (product: MustardProduct, delta: number) => {
    const maxStock = Math.max(1, product.stockQuantity ?? 50);
    setQuantities((prev) => ({
      ...prev,
      [product.id]: Math.max(1, Math.min(maxStock, (prev[product.id] ?? 1) + delta)),
    }));
  };

  return (
    <div className="space-y-8">
      {/* Search + Category & Price Filters */}
      <div className="flex flex-col gap-4 rounded-2xl border border-amber-900/15 bg-[#FFFDF7] p-4 sm:p-5">
        <div className="grid gap-3 md:grid-cols-[1fr_220px]">
          <search>
            <label htmlFor="product-search-input" className="sr-only">
              Search edible oils by name or Hindi name
            </label>
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-4 h-4 w-4 text-[#6B5D4A]"
                aria-hidden="true"
              />
              <input
                id="product-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search oils (e.g. Mustard, सरसों, Almond, Kalonji)…"
                className="field-input w-full rounded-full pl-10"
              />
            </div>
          </search>

          <div>
            <label htmlFor="price-filter-select" className="sr-only">
              Filter by price range
            </label>
            <select
              id="price-filter-select"
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value as PriceFilter)}
              className="field-input w-full rounded-full"
            >
              <option value="all">All Prices</option>
              <option value="under-350">Under ₹350</option>
              <option value="350-750">₹350 – ₹750</option>
              <option value="above-750">Above ₹750</option>
            </select>
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter cold-pressed oils by category"
          className="flex flex-wrap gap-2.5"
        >
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(cat.id)}
                className={`min-h-[42px] rounded-full border px-5 py-1.5 text-sm font-semibold transition-colors ${
                  active
                    ? "border-[#1C1912] bg-[#1C1912] text-[#FAF6EC]"
                    : "border-amber-900/20 bg-white/80 text-[#3F3729] hover:border-[#B85D19] hover:bg-amber-50"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {visibleProducts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-amber-900/25 bg-[#FFFDF7] p-10 text-center">
          <p className="font-serif text-xl font-bold text-[#1C1912]">
            No oils match your search or price filter
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setPriceFilter("all");
              setActiveCategory("all");
            }}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-full bg-[#24361A] px-6 text-sm font-semibold text-[#FAF6EC] hover:bg-[#3A4F2B]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
      /* Product Subgrid */
      <div className="product-subgrid">
        {visibleProducts.map((product) => {
          const variantIdx = getVariantIndex(product);
          const currentVariant = product.variants[variantIdx] ?? product.variants[0];

          return (
            <article
              key={product.id}
              className="product-subgrid-card group rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-4 shadow-xs transition-shadow hover:shadow-md sm:p-6"
            >
              {/* Row 1: Visual + Badge */}
              <div className="relative overflow-hidden rounded-2xl bg-[#F5EDD9]">
                {product.badge && (
                  <span className="absolute left-3.5 top-3.5 z-10 rounded-full bg-[#1C1912]/90 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F4C531]">
                    {product.badge}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => openQuickView(product)}
                  className="absolute right-3 top-3 z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white/90 text-[#1C1912] shadow-xs transition-colors hover:bg-[#1C1912] hover:text-white"
                  aria-label={`Quick view ${product.name}`}
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                </button>
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={product.imagePath}
                    alt={`${product.name} (${product.hindiName}) cold-pressed oil bottle`}
                    width={480}
                    height={360}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Row 2: Title & Description */}
              <div className="pt-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#8C3B14]">
                  {product.pungencyLevel} · {product.extractionTemp}
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-bold text-[#1C1912]">
                  <Link
                    href={`/products/${product.slug}`}
                    className="hover:text-[#B85D19] hover:underline"
                  >
                    {product.name}{" "}
                    <span className="font-sans text-base font-semibold text-[#8C3B14]">
                      ({product.hindiName})
                    </span>
                  </Link>
                </h3>
                <p className="mt-0.5 text-xs font-medium text-[#6B5D4A]">{product.subtitle}</p>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#4B4333]">
                  {product.description}
                </p>
              </div>

              {/* Row 3: Variant Selector */}
              <div className="pt-4">
                <div
                  className="flex flex-wrap gap-1.5"
                  role="group"
                  aria-label={`Choose pack size for ${product.name}`}
                >
                  {product.variants.map((variant, idx) => {
                    const selected = idx === variantIdx;
                    return (
                      <button
                        key={variant.sku}
                        type="button"
                        aria-pressed={selected}
                        onClick={() =>
                          setSelectedVariants((prev) => ({ ...prev, [product.id]: idx }))
                        }
                        className={`min-h-[40px] rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                          selected
                            ? "border-[#B85D19] bg-[#B85D19]/12 text-[#8C3B14]"
                            : "border-amber-900/15 bg-white text-[#4B4333] hover:border-amber-900/35"
                        }`}
                      >
                        {variant.size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 4: CTA Footer */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-amber-900/10 pt-4">
                <div>
                  <span className="block font-mono text-lg font-bold text-[#1C1912]">
                    {product.contactForPrice
                      ? "Contact for price"
                      : currentVariant.priceDisplay ||
                        `₹${currentVariant.priceInr.toLocaleString("en-IN")}`}
                  </span>
                  <span className="block text-[11px] text-[#6B5D4A]">
                    {currentVariant.container}
                  </span>
                </div>
                {product.availability === "out-of-stock" ||
                (!product.contactForPrice && (product.stockQuantity ?? 50) <= 0) ? (
                  <span className="inline-flex min-h-[46px] items-center rounded-full border border-red-700/25 bg-red-50 px-5 text-sm font-semibold text-red-800">
                    Out of Stock
                  </span>
                ) : product.contactForPrice ? (
                  <Link
                    href="/contact"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#B85D19] bg-[#B85D19]/10 px-5 text-sm font-semibold text-[#8C3B14] transition-colors hover:bg-[#B85D19] hover:text-white"
                  >
                    <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    Inquire
                  </Link>
                ) : (
                  <div className="flex items-center gap-2">
                    <div className="inline-flex items-center rounded-full border border-amber-900/20 bg-white">
                      <button
                        type="button"
                        onClick={() => adjustQty(product, -1)}
                        className="inline-flex min-h-[44px] min-w-[38px] items-center justify-center rounded-l-full text-[#1C1912] hover:bg-amber-900/5"
                        aria-label={`Decrease quantity for ${product.name}`}
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="min-w-[2ch] text-center font-mono text-xs font-semibold">
                        {getQty(product.id)}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustQty(product, 1)}
                        className="inline-flex min-h-[44px] min-w-[38px] items-center justify-center rounded-r-full text-[#1C1912] hover:bg-amber-900/5"
                        aria-label={`Increase quantity for ${product.name}`}
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        addItem(
                          {
                            sku: currentVariant.sku,
                            productId: product.id,
                            name: `${product.name} (${product.hindiName})`,
                            size: currentVariant.size,
                            priceInr: currentVariant.priceInr,
                            imagePath: product.imagePath,
                          },
                          getQty(product.id)
                        )
                      }
                      className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full bg-[#24361A] px-4 text-sm font-semibold text-[#FAF6EC] transition-colors hover:bg-[#3A4F2B]"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      Add to Cart
                    </button>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
      )}

      {/* Native Modal Quick-View Dialog */}
      <dialog
        ref={quickViewDialogRef}
        aria-labelledby="quick-view-title"
        className="quick-view-dialog"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        {quickViewProduct && (
          <div className="bg-[#FAF6EC] text-[#1C1912]">
            <div className="flex items-start justify-between gap-4 border-b border-amber-900/15 px-6 py-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#8C3B14]">
                  {quickViewProduct.subtitle}
                </p>
                <h1 id="quick-view-title" className="mt-1 font-serif text-2xl font-bold">
                  {quickViewProduct.name} ({quickViewProduct.hindiName})
                </h1>
              </div>
              <button
                type="button"
                onClick={closeQuickView}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-amber-900/20 bg-white text-[#1C1912] hover:bg-amber-900/10"
                aria-label="Close product details"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid gap-6 p-6 md:grid-cols-[220px_1fr]">
              <div className="flex items-center justify-center rounded-2xl bg-[#F3EBD8] p-4">
                <Image
                  src={quickViewProduct.imagePath}
                  alt={`${quickViewProduct.name} (${quickViewProduct.hindiName})`}
                  width={180}
                  height={180}
                  className="h-44 w-44 object-contain"
                />
              </div>

              <div className="space-y-4">
                <p className="text-sm leading-relaxed text-[#4B4333]">
                  {quickViewProduct.description}
                </p>

                <dl className="grid grid-cols-1 gap-2.5 rounded-2xl border border-amber-900/15 bg-white/80 p-4 text-xs sm:grid-cols-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-[#B85D19]" aria-hidden="true" />
                    <div>
                      <dt className="text-[#6B5D4A]">Origin</dt>
                      <dd className="font-semibold">{quickViewProduct.origin}</dd>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Thermometer className="h-4 w-4 shrink-0 text-[#B85D19]" aria-hidden="true" />
                    <div>
                      <dt className="text-[#6B5D4A]">Pressing</dt>
                      <dd className="font-semibold">{quickViewProduct.extractionTemp}</dd>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Flame className="h-4 w-4 shrink-0 text-[#B85D19]" aria-hidden="true" />
                    <div>
                      <dt className="text-[#6B5D4A]">Smoke Point</dt>
                      <dd className="font-semibold">{quickViewProduct.smokePoint}</dd>
                    </div>
                  </div>
                </dl>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#8C3B14]">
                      Tasting Notes
                    </h2>
                    <ul className="mt-2 space-y-1 text-sm text-[#3F3729]">
                      {quickViewProduct.tastingNotes.map((note) => (
                        <li key={note}>• {note}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#3A4F2B]">
                      Ideal Kitchen Uses
                    </h2>
                    <ul className="mt-2 space-y-1 text-sm text-[#3F3729]">
                      {quickViewProduct.idealFor.map((use) => (
                        <li key={use}>• {use}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-amber-900/15 pt-4">
                  <div className="flex items-center gap-2 text-xs text-[#3A4F2B]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Zero argemone · Triple muslin filtered</span>
                  </div>
                  {quickViewProduct.contactForPrice ? (
                    <Link
                      href="/contact"
                      onClick={closeQuickView}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#B85D19] px-6 text-sm font-semibold text-white hover:bg-[#964912]"
                    >
                      <PhoneCall className="h-4 w-4" aria-hidden="true" />
                      Contact for price
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        const v =
                          quickViewProduct.variants[getVariantIndex(quickViewProduct)] ??
                          quickViewProduct.variants[0];
                        closeQuickView();
                        addItem(
                          {
                            sku: v.sku,
                            productId: quickViewProduct.id,
                            name: `${quickViewProduct.name} (${quickViewProduct.hindiName})`,
                            size: v.size,
                            priceInr: v.priceInr,
                            imagePath: quickViewProduct.imagePath,
                          },
                          getQty(quickViewProduct.id)
                        );
                      }}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#24361A] px-6 text-sm font-semibold text-[#FAF6EC] hover:bg-[#3A4F2B]"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      Add to Cart (
                      {
                        (
                          quickViewProduct.variants[getVariantIndex(quickViewProduct)] ??
                          quickViewProduct.variants[0]
                        ).size
                      }
                      )
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
