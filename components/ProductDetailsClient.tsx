"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Flame, MapPin, Minus, PhoneCall, Plus, ShieldCheck, ShoppingCart, Star, Thermometer } from "lucide-react";
import { MustardProduct } from "@/lib/data";
import type { ProductReview } from "@/lib/db";
import { useCart } from "./CartContext";

export function ProductDetailsClient({
  product,
  reviews = [],
}: {
  product: MustardProduct;
  reviews?: ProductReview[];
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();

  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewBusy, setReviewBusy] = useState(false);
  const [reviewMsg, setReviewMsg] = useState<string | null>(null);

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : null;

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setReviewBusy(true);
    setReviewMsg(null);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          customerName: reviewName,
          rating: reviewRating,
          comment: reviewComment,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setReviewMsg(data.error || "Unable to submit review.");
        return;
      }
      setReviewName("");
      setReviewRating(5);
      setReviewComment("");
      setReviewMsg(data.message);
    } catch {
      setReviewMsg("Network error submitting review.");
    } finally {
      setReviewBusy(false);
    }
  };

  const currentVariant = product.variants[selectedIdx] ?? product.variants[0];
  const maxStock = product.stockQuantity ?? 50;
  const isOutOfStock =
    product.availability === "out-of-stock" || (!product.contactForPrice && maxStock <= 0);

  const handleAddToCart = () => {
    if (!currentVariant || product.contactForPrice || isOutOfStock) return;
    addItem(
      {
        sku: currentVariant.sku,
        productId: product.id,
        name: `${product.name} (${product.hindiName})`,
        size: currentVariant.size,
        priceInr: currentVariant.priceInr,
        imagePath: product.imagePath,
      },
      qty
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#3A4F2B] hover:text-[#1C1912]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to All Oils
      </Link>

      <div className="mt-6 grid gap-8 rounded-3xl border border-[#3A4F2B]/20 bg-[#FFFDF7] p-4 shadow-sm sm:gap-10 sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="overflow-hidden rounded-2xl bg-[#F5EDD9]">
          <Image
            src={product.imagePath}
            alt={`${product.name} (${product.hindiName})`}
            width={640}
            height={520}
            priority
            className="h-full min-h-[240px] w-full object-cover sm:min-h-[300px]"
          />
        </div>

        <div className="space-y-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#8C3B14]">
              {product.subtitle}
            </p>
            <h1 className="mt-2 font-serif text-3xl font-bold text-[#1C1912] sm:text-4xl">
              {product.name}{" "}
              <span className="font-sans text-2xl font-semibold text-[#8C3B14]">
                ({product.hindiName})
              </span>
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#4B4333]">{product.description}</p>
          </div>

          <dl className="grid grid-cols-1 gap-3 rounded-2xl border border-amber-900/15 bg-[#FAF6EC] p-4 text-xs sm:grid-cols-3">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-[#3A4F2B]" aria-hidden="true" />
              <div>
                <dt className="text-[#6B5D4A]">Origin</dt>
                <dd className="font-semibold text-[#1C1912]">{product.origin}</dd>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Thermometer className="h-4 w-4 shrink-0 text-[#3A4F2B]" aria-hidden="true" />
              <div>
                <dt className="text-[#6B5D4A]">Extraction</dt>
                <dd className="font-semibold text-[#1C1912]">{product.extractionTemp}</dd>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Flame className="h-4 w-4 shrink-0 text-[#3A4F2B]" aria-hidden="true" />
              <div>
                <dt className="text-[#6B5D4A]">Smoke Point</dt>
                <dd className="font-semibold text-[#1C1912]">{product.smokePoint}</dd>
              </div>
            </div>
          </dl>

          {/* Pack size selection */}
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#3A4F2B]">
              Select Pack Size
            </p>
            <div
              className="mt-2.5 flex flex-wrap gap-2"
              role="group"
              aria-label={`Pack sizes for ${product.name}`}
            >
              {product.variants.map((variant, idx) => {
                const selected = idx === selectedIdx;
                return (
                  <button
                    key={variant.sku}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSelectedIdx(idx)}
                    className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                      selected
                        ? "border-[#24361A] bg-[#24361A] text-[#FAF6EC]"
                        : "border-amber-900/20 bg-white text-[#3F3729] hover:border-[#3A4F2B]"
                    }`}
                  >
                    {variant.size}
                    {!product.contactForPrice &&
                      ` — ${variant.priceDisplay || `₹${variant.priceInr.toLocaleString("en-IN")}`}`}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price + Quantity + Add to Cart */}
          <div className="rounded-2xl border border-[#3A4F2B]/20 bg-[#EEF2E6]/60 p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="block font-mono text-xs uppercase tracking-wider text-[#3A4F2B]">
                  {currentVariant.size} · {currentVariant.container}
                </span>
                <span className="mt-1 block font-mono text-3xl font-bold text-[#1C1912]">
                  {product.contactForPrice
                    ? "Contact for price"
                    : currentVariant.priceDisplay ||
                      `₹${currentVariant.priceInr.toLocaleString("en-IN")}`}
                </span>
              </div>

              {!product.contactForPrice && !isOutOfStock && (
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-[#3F3729]">Qty:</span>
                  <div className="inline-flex items-center rounded-full border border-[#3A4F2B]/30 bg-white">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-l-full text-[#1C1912] hover:bg-amber-900/5"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="min-w-[2.5ch] text-center font-mono text-base font-bold">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.min(Math.max(1, maxStock), q + 1))}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-r-full text-[#1C1912] hover:bg-amber-900/5"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              {isOutOfStock ? (
                <span className="inline-flex min-h-[48px] items-center rounded-full border border-red-700/25 bg-red-50 px-6 text-sm font-semibold text-red-800">
                  Currently Out of Stock
                </span>
              ) : product.contactForPrice ? (
                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#B85D19] px-7 text-sm font-semibold text-white hover:bg-[#964912]"
                >
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  Contact for Price
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#24361A] px-7 text-sm font-semibold text-[#FAF6EC] transition-colors hover:bg-[#3A4F2B]"
                >
                  <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                  Add to Cart · ₹{(currentVariant.priceInr * qty).toLocaleString("en-IN")}
                </button>
              )}

              <Link
                href="/cart"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#3A4F2B]/35 bg-white px-6 text-sm font-semibold text-[#24361A] hover:bg-[#FAF6EC]"
              >
                View Cart
              </Link>
            </div>
          </div>

          <div className="grid gap-4 border-t border-amber-900/15 pt-5 sm:grid-cols-2">
            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#8C3B14]">
                Tasting Notes
              </h2>
              <ul className="mt-2 space-y-1 text-sm text-[#3F3729]">
                {product.tastingNotes.map((note) => (
                  <li key={note}>• {note}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#3A4F2B]">
                Ideal Uses
              </h2>
              <ul className="mt-2 space-y-1 text-sm text-[#3F3729]">
                {product.idealFor.map((use) => (
                  <li key={use}>• {use}</li>
                ))}
              </ul>
            </div>
          </div>

          <p className="flex items-center gap-2 text-xs text-[#3A4F2B]">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Unrefined first-press oil · Saved automatically to your local cart</span>
          </p>
        </div>
      </div>

      {/* Customer Reviews & Ratings */}
      <section
        aria-labelledby="reviews-heading"
        className="mt-10 grid gap-8 rounded-3xl border border-[#3A4F2B]/20 bg-[#FFFDF7] p-6 sm:p-9 lg:grid-cols-[1.1fr_0.9fr]"
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="reviews-heading" className="font-serif text-2xl font-bold text-[#1C1912]">
              Customer Reviews ({reviews.length})
            </h2>
            {avgRating && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2E6] px-3.5 py-1 font-mono text-xs font-bold text-[#24361A]">
                <Star className="h-3.5 w-3.5 fill-[#D49B1A] text-[#D49B1A]" aria-hidden="true" />
                {avgRating} / 5
              </span>
            )}
          </div>

          {reviews.length === 0 ? (
            <p className="mt-4 text-sm text-[#5D5342]">
              No approved reviews yet for this oil. Share your experience using the form.
            </p>
          ) : (
            <ul className="mt-5 space-y-4">
              {reviews.map((rev) => (
                <li
                  key={rev.id}
                  className="rounded-2xl border border-amber-900/10 bg-[#FAF6EC] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-[#1C1912]">{rev.customerName}</p>
                    <span className="font-mono text-xs font-bold text-[#8C3B14]">
                      {"★".repeat(rev.rating)}
                      {"☆".repeat(5 - rev.rating)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#3F3729]">{rev.comment}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <form
          onSubmit={handleReviewSubmit}
          className="space-y-4 rounded-2xl border border-amber-900/15 bg-[#FAF6EC] p-5"
        >
          <h3 className="font-serif text-xl font-bold text-[#1C1912]">Write a Review</h3>
          <div className="field-group">
            <label htmlFor="review-name" className="field-label">
              Your Name
            </label>
            <input
              id="review-name"
              required
              minLength={2}
              value={reviewName}
              onChange={(e) => setReviewName(e.target.value)}
              className="field-input"
            />
          </div>
          <div className="field-group">
            <label htmlFor="review-rating" className="field-label">
              Rating
            </label>
            <select
              id="review-rating"
              value={reviewRating}
              onChange={(e) => setReviewRating(Number(e.target.value))}
              className="field-input"
            >
              <option value={5}>5 Stars — Excellent</option>
              <option value={4}>4 Stars — Very Good</option>
              <option value={3}>3 Stars — Good</option>
              <option value={2}>2 Stars — Fair</option>
              <option value={1}>1 Star — Poor</option>
            </select>
          </div>
          <div className="field-group">
            <label htmlFor="review-comment" className="field-label">
              Your Review
            </label>
            <textarea
              id="review-comment"
              required
              minLength={5}
              rows={3}
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              className="field-input min-h-[88px]"
            />
          </div>
          <button
            type="submit"
            disabled={reviewBusy}
            className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#24361A] px-6 text-sm font-semibold text-[#FAF6EC] hover:bg-[#3A4F2B] disabled:opacity-60"
          >
            {reviewBusy ? "Submitting…" : "Submit Review"}
          </button>
          {reviewMsg && (
            <p role="status" className="text-xs font-semibold text-[#3A4F2B]">
              {reviewMsg}
            </p>
          )}
        </form>
      </section>
    </div>
  );
}
