"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Banknote, CreditCard, Lock, ShoppingCart, Truck } from "lucide-react";
import { useCart } from "./CartContext";

export function CheckoutPageClient({
  shippingFeeInr = 90,
  freeShippingThresholdInr = 1200,
}: {
  shippingFeeInr?: number;
  freeShippingThresholdInr?: number;
}) {
  const router = useRouter();
  const { items, totalCount, subtotalInr, clearCart } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");
  const [paymentMethod] = useState<"Cash on Delivery">("Cash on Delivery");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const shippingFee = subtotalInr === 0 || subtotalInr >= freeShippingThresholdInr ? 0 : shippingFeeInr;
  const grandTotal = subtotalInr + shippingFee;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          phone,
          address,
          city,
          state,
          pincode,
          paymentMethod,
          items: items.map((item) => ({
            productId: item.productId,
            sku: item.sku,
            size: item.size,
            qty: item.qty,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to place your order. Please check your details.");
        return;
      }

      clearCart();
      router.push(`/order-confirmation/${encodeURIComponent(data.orderId)}`);
    } catch {
      setError("Network error while placing your order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="border-b border-[#3A4F2B]/15 pb-6">
        <Link
          href="/cart"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#3A4F2B] hover:text-[#1C1912]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Cart
        </Link>
        <h1 className="mt-3 font-serif text-3xl font-bold text-[#1C1912] sm:text-4xl">
          Checkout &amp; Delivery Details
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-[#3A4F2B]/30 bg-[#FFFDF7] p-10 text-center sm:p-14">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#3A4F2B]/10 text-[#3A4F2B]">
            <ShoppingCart className="h-8 w-8" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-serif text-2xl font-bold text-[#1C1912]">
            Your cart is empty
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#4B4333]">
            Add oils to your cart before proceeding to checkout.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex min-h-[48px] items-center rounded-full bg-[#24361A] px-7 text-sm font-semibold text-[#FAF6EC] hover:bg-[#3A4F2B]"
          >
            Browse Oils &amp; Prices
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Checkout Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-4 shadow-xs sm:p-8"
          >
            <h2 className="font-serif text-2xl font-bold text-[#1C1912]">
              1. Customer &amp; Delivery Address
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="field-group">
                <label htmlFor="checkout-name" className="field-label">
                  Full Name <span aria-hidden="true" className="text-[#B85D19]">*</span>
                </label>
                <span id="checkout-name-hint" className="field-hint">
                  Recipient name for delivery
                </span>
                <input
                  id="checkout-name"
                  name="customerName"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  aria-describedby="checkout-name-hint"
                  className="field-input"
                />
                <div className="error-msg">
                  <span role="img" aria-label="Error">!</span> Please enter your full name.
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="checkout-phone" className="field-label">
                  Phone Number <span aria-hidden="true" className="text-[#B85D19]">*</span>
                </label>
                <span id="checkout-phone-hint" className="field-hint">
                  10-digit mobile number for delivery updates
                </span>
                <input
                  id="checkout-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  required
                  pattern="[\d\s+\-()]{10,16}"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  aria-describedby="checkout-phone-hint"
                  className="field-input"
                />
                <div className="error-msg">
                  <span role="img" aria-label="Error">!</span> Enter a valid 10-digit phone number.
                </div>
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="checkout-address" className="field-label">
                Delivery Address <span aria-hidden="true" className="text-[#B85D19]">*</span>
              </label>
              <span id="checkout-address-hint" className="field-hint">
                House/flat number, street, and nearby landmark
              </span>
              <textarea
                id="checkout-address"
                name="address"
                rows={3}
                required
                minLength={6}
                autoComplete="street-address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                aria-describedby="checkout-address-hint"
                className="field-input min-h-[96px]"
              />
              <div className="error-msg">
                <span role="img" aria-label="Error">!</span> Please enter your full delivery address.
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="field-group">
                <label htmlFor="checkout-city" className="field-label">
                  City <span aria-hidden="true" className="text-[#B85D19]">*</span>
                </label>
                <input
                  id="checkout-city"
                  name="city"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="address-level2"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="field-input"
                />
                <div className="error-msg">
                  <span role="img" aria-label="Error">!</span> City is required.
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="checkout-state" className="field-label">
                  State <span aria-hidden="true" className="text-[#B85D19]">*</span>
                </label>
                <input
                  id="checkout-state"
                  name="state"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="address-level1"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="field-input"
                />
                <div className="error-msg">
                  <span role="img" aria-label="Error">!</span> State is required.
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="checkout-pincode" className="field-label">
                  Pincode <span aria-hidden="true" className="text-[#B85D19]">*</span>
                </label>
                <input
                  id="checkout-pincode"
                  name="pincode"
                  type="text"
                  inputMode="numeric"
                  required
                  pattern="\d{6}"
                  maxLength={6}
                  autoComplete="postal-code"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="6 digits"
                  className="field-input"
                />
                <div className="error-msg">
                  <span role="img" aria-label="Error">!</span> Enter a valid 6-digit pincode.
                </div>
              </div>
            </div>

            {/* 2. Payment Options */}
            <fieldset className="rounded-2xl border border-[#3A4F2B]/20 bg-[#F7F1E1] p-5">
              <legend className="px-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#3A4F2B]">
                2. Payment Method
              </legend>
              <div className="mt-2 space-y-3">
                <label className="flex min-h-[56px] cursor-pointer items-center justify-between gap-3 rounded-xl border-2 border-[#24361A] bg-white px-4 py-3">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Cash on Delivery"
                      checked
                      readOnly
                      className="h-4 w-4 accent-[#24361A]"
                    />
                    <Banknote className="h-5 w-5 text-[#3A4F2B]" aria-hidden="true" />
                    <div>
                      <span className="block text-sm font-bold text-[#1C1912]">
                        Cash on Delivery (COD)
                      </span>
                      <span className="block text-xs text-[#5D5342]">
                        Pay in cash or UPI upon delivery of your order
                      </span>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#EEF2E6] px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-[#24361A]">
                    Available
                  </span>
                </label>

                <div className="flex min-h-[56px] items-center justify-between gap-3 rounded-xl border border-amber-900/15 bg-white/50 px-4 py-3 opacity-70">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Online Payment"
                      disabled
                      className="h-4 w-4"
                    />
                    <CreditCard className="h-5 w-5 text-[#6B5D4A]" aria-hidden="true" />
                    <div>
                      <span className="block text-sm font-semibold text-[#4B4333]">
                        Online Payment (UPI / Cards / NetBanking)
                      </span>
                      <span className="block text-xs text-[#6B5D4A]">
                        Gateway integration prepared for future release
                      </span>
                    </div>
                  </div>
                  <span className="rounded-full bg-amber-900/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase text-[#6B5D4A]">
                    Coming Soon
                  </span>
                </div>
              </div>
            </fieldset>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-700/30 bg-red-50 px-4 py-3 text-sm font-medium text-red-900"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#24361A] px-7 text-base font-semibold text-[#FAF6EC] transition-colors hover:bg-[#3A4F2B] disabled:opacity-60"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              {submitting
                ? "Placing Order…"
                : `Place Order (Cash on Delivery) · ₹${grandTotal.toLocaleString("en-IN")}`}
            </button>
          </form>

          {/* Order Summary Sidebar */}
          <aside className="h-fit rounded-3xl border border-[#3A4F2B]/20 bg-[#F4ECD8] p-6">
            <h2 className="font-serif text-xl font-bold text-[#1C1912]">
              Order Summary ({totalCount} {totalCount === 1 ? "item" : "items"})
            </h2>

            <ul className="mt-4 divide-y divide-amber-900/10">
              {items.map((item) => (
                <li key={item.sku} className="flex items-center justify-between gap-3 py-3.5">
                  <div className="flex items-center gap-3">
                    <Image
                      src={item.imagePath || "/images/mustard-oil.svg"}
                      alt={item.name}
                      width={48}
                      height={48}
                      className="h-12 w-12 shrink-0 rounded-lg border border-amber-900/10 bg-[#FFFDF7] object-contain p-1"
                    />
                    <div>
                      <p className="font-serif text-sm font-bold text-[#1C1912]">{item.name}</p>
                      <p className="text-xs text-[#5D5342]">
                        {item.size} × {item.qty}
                      </p>
                    </div>
                  </div>
                  <p className="font-mono text-sm font-bold text-[#1C1912]">
                    ₹{(item.priceInr * item.qty).toLocaleString("en-IN")}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-center gap-2 rounded-xl border border-amber-900/15 bg-[#FFFDF7] p-3 text-xs text-[#4B4333]">
              <Truck className="h-4 w-4 shrink-0 text-[#3A4F2B]" aria-hidden="true" />
              <span>
                {shippingFee === 0
                  ? "Complimentary insulated shipping applied"
                  : `Standard shipping ₹${shippingFeeInr} (Free above ₹${freeShippingThresholdInr.toLocaleString("en-IN")})`}
              </span>
            </div>

            <dl className="mt-5 space-y-2 text-sm">
              <div className="flex justify-between text-[#4B4333]">
                <dt>Subtotal</dt>
                <dd className="font-mono font-semibold text-[#1C1912]">
                  ₹{subtotalInr.toLocaleString("en-IN")}
                </dd>
              </div>
              <div className="flex justify-between text-[#4B4333]">
                <dt>Shipping</dt>
                <dd className="font-mono font-semibold text-[#1C1912]">
                  {shippingFee === 0 ? "Free" : `₹${shippingFee}`}
                </dd>
              </div>
              <div className="flex justify-between border-t border-amber-900/15 pt-3 text-base font-bold text-[#1C1912]">
                <dt>Final Total</dt>
                <dd className="font-mono text-xl">₹{grandTotal.toLocaleString("en-IN")}</dd>
              </div>
            </dl>
          </aside>
        </div>
      )}
    </div>
  );
}
