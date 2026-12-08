"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingCart, Trash2, Truck } from "lucide-react";
import { useCart } from "./CartContext";

export function CartPageClient({
  shippingFeeInr = 90,
  freeShippingThresholdInr = 1200,
}: {
  shippingFeeInr?: number;
  freeShippingThresholdInr?: number;
}) {
  const { items, totalCount, subtotalInr, updateQty, removeItem, clearCart } = useCart();

  const remainingForFreeShipping = Math.max(0, freeShippingThresholdInr - subtotalInr);
  const shippingFee = subtotalInr === 0 || remainingForFreeShipping === 0 ? 0 : shippingFeeInr;
  const grandTotal = subtotalInr + shippingFee;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="border-b border-[#3A4F2B]/15 pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#3A4F2B]">
          Sona Sarson Millhouse Cart
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-[#1C1912] sm:text-4xl">
          Your Shopping Cart ({totalCount} {totalCount === 1 ? "item" : "items"})
        </h1>
      </header>

      {items.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-[#3A4F2B]/30 bg-[#FFFDF7] p-10 text-center sm:p-14">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#3A4F2B]/10 text-[#3A4F2B]">
            <ShoppingCart className="h-8 w-8" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-serif text-2xl font-bold text-[#1C1912]">
            Your cart is empty
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#4B4333]">
            Add cold-pressed Mustard Oil, Yellow Mustard, Groundnut, Coconut, Sesame, or apothecary oils to calculate your order total.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#24361A] px-7 text-sm font-semibold text-[#FAF6EC] hover:bg-[#3A4F2B]"
          >
            Browse Oils &amp; Prices
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
          {/* Cart Items */}
          <div className="space-y-4">
            {items.map((item) => {
              const lineSubtotal = item.priceInr * item.qty;
              return (
                <article
                  key={item.sku}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-amber-900/15 bg-[#FFFDF7] p-4 shadow-2xs sm:flex-row sm:items-center sm:p-5"
                >
                  <div className="flex items-center gap-4">
                    <Image
                      src={item.imagePath || "/images/mustard-oil.svg"}
                      alt={item.name}
                      width={76}
                      height={76}
                      className="h-19 w-19 shrink-0 rounded-xl border border-amber-900/10 bg-[#F5EDD9] object-contain p-1.5"
                    />
                    <div className="min-w-0">
                      <h2 className="font-serif text-lg font-bold text-[#1C1912]">{item.name}</h2>
                      <p className="mt-0.5 text-xs font-medium text-[#6B5D4A]">
                        Pack Size: <strong className="text-[#1C1912]">{item.size}</strong>
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-[#3A4F2B]">
                        Unit Price: ₹{item.priceInr.toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end sm:gap-4">
                    <div className="inline-flex items-center rounded-full border border-[#3A4F2B]/25 bg-white">
                      <button
                        type="button"
                        onClick={() => updateQty(item.sku, -1)}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-l-full text-[#1C1912] hover:bg-amber-900/5"
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span className="min-w-[2.5ch] text-center font-mono text-sm font-bold">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.sku, 1)}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-r-full text-[#1C1912] hover:bg-amber-900/5"
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="min-w-[80px] text-right">
                      <span className="block text-[11px] text-[#6B5D4A]">Subtotal</span>
                      <span className="font-mono text-base font-bold text-[#1C1912]">
                        ₹{lineSubtotal.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.sku)}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-[#6B5D4A] hover:bg-red-50 hover:text-red-700"
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <Link
                href="/products"
                className="text-sm font-semibold text-[#3A4F2B] hover:underline"
              >
                ← Continue Shopping
              </Link>
              <button
                type="button"
                onClick={clearCart}
                className="text-xs font-semibold text-red-700 hover:underline"
              >
                Clear Cart
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <aside className="h-fit rounded-3xl border border-[#3A4F2B]/20 bg-[#F4ECD8] p-6">
            <h2 className="font-serif text-xl font-bold text-[#1C1912]">Order Summary</h2>

            <div className="mt-4 rounded-xl border border-amber-900/15 bg-[#FFFDF7] p-3.5 text-xs text-[#4B4333]">
              <div className="flex items-center gap-2 font-medium">
                <Truck className="h-4 w-4 shrink-0 text-[#3A4F2B]" aria-hidden="true" />
                {remainingForFreeShipping === 0 ? (
                  <span>Complimentary insulated shipping unlocked!</span>
                ) : (
                  <span>
                    Add <strong>₹{remainingForFreeShipping.toLocaleString("en-IN")}</strong> more for free shipping
                  </span>
                )}
              </div>
            </div>

            <dl className="mt-5 space-y-2.5 text-sm">
              <div className="flex justify-between text-[#4B4333]">
                <dt>Items Subtotal ({totalCount})</dt>
                <dd className="font-mono font-semibold text-[#1C1912]">
                  ₹{subtotalInr.toLocaleString("en-IN")}
                </dd>
              </div>
              <div className="flex justify-between text-[#4B4333]">
                <dt>Insulated Shipping</dt>
                <dd className="font-mono font-semibold text-[#1C1912]">
                  {shippingFee === 0 ? "Free" : `₹${shippingFee}`}
                </dd>
              </div>
              <div className="flex justify-between border-t border-amber-900/15 pt-3 text-base font-bold text-[#1C1912]">
                <dt>Total Price</dt>
                <dd className="font-mono text-xl">₹{grandTotal.toLocaleString("en-IN")}</dd>
              </div>
            </dl>

            <Link
              href="/checkout"
              className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#24361A] px-6 text-sm font-semibold text-[#FAF6EC] transition-colors hover:bg-[#3A4F2B]"
            >
              Proceed to Checkout · ₹{grandTotal.toLocaleString("en-IN")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
