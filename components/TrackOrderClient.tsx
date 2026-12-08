"use client";

import React, { useState } from "react";
import { CheckCircle2, FileDown, PackageCheck, Search, XCircle } from "lucide-react";
import type { CustomerOrder } from "@/lib/db";

export function TrackOrderClient() {
  const [orderId, setOrderId] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<CustomerOrder | null>(null);

  const [cancelReason, setCancelReason] = useState("");
  const [cancelMessage, setCancelMessage] = useState<string | null>(null);
  const [cancelBusy, setCancelBusy] = useState(false);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setCancelMessage(null);

    try {
      const res = await fetch("/api/orders/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, phone }),
      });
      const data = await res.json();
      if (!res.ok) {
        setOrder(null);
        setError(data.error || "Order not found.");
        return;
      }
      setOrder(data.order);
    } catch {
      setError("Network error while looking up your order.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!order) return;
    setCancelBusy(true);
    setCancelMessage(null);
    try {
      const res = await fetch("/api/orders/track", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: order.orderId, phone, reason: cancelReason }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCancelMessage(data.error || "Unable to submit cancellation request.");
        return;
      }
      setOrder(data.order);
      setCancelReason("");
      setCancelMessage("Cancellation / refund request submitted to our team.");
    } catch {
      setCancelMessage("Network error submitting request.");
    } finally {
      setCancelBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#3A4F2B]">
          Order Status &amp; Invoice
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[#1C1912]">Track Your Order</h1>
        <p className="mt-3 text-sm leading-relaxed text-[#4B4333] sm:text-base">
          Enter your Order ID and the phone number used at checkout to check live order status, download your PDF invoice, or request a cancellation.
        </p>
      </header>

      <form
        onSubmit={handleTrack}
        className="mt-8 grid gap-4 rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-6 shadow-xs sm:grid-cols-[1fr_1fr_auto] sm:items-end"
      >
        <div className="field-group">
          <label htmlFor="track-order-id" className="field-label">
            Order ID
          </label>
          <input
            id="track-order-id"
            type="text"
            required
            placeholder="e.g. SS-20261208-1234"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            className="field-input font-mono"
          />
        </div>

        <div className="field-group">
          <label htmlFor="track-phone" className="field-label">
            Phone Number
          </label>
          <input
            id="track-phone"
            type="tel"
            inputMode="tel"
            required
            placeholder="10-digit mobile number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="field-input"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#24361A] px-6 text-sm font-semibold text-[#FAF6EC] hover:bg-[#3A4F2B] disabled:opacity-60"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          {loading ? "Checking…" : "Track Order"}
        </button>
      </form>

      {error && (
        <div
          role="alert"
          className="mt-6 rounded-2xl border border-red-700/30 bg-red-50 px-5 py-4 text-sm font-medium text-red-900"
        >
          {error}
        </div>
      )}

      {order && (
        <div className="mt-8 space-y-6 rounded-3xl border border-[#3A4F2B]/25 bg-[#FFFDF7] p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-amber-900/15 pb-5">
            <div>
              <p className="font-mono text-xs font-bold text-[#8C3B14]">{order.orderId}</p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#1C1912]">
                {order.customerName}
              </h2>
              <p className="text-xs text-[#4B4333]">
                {order.address}, {order.city}, {order.state} – {order.pincode}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#24361A] px-4 py-1.5 font-mono text-xs font-bold uppercase text-[#F4C531]">
                <PackageCheck className="h-4 w-4" aria-hidden="true" />
                {order.status}
              </span>
              <a
                href={`/api/orders/${encodeURIComponent(order.orderId)}/invoice?phone=${encodeURIComponent(phone)}`}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#3A4F2B]/30 bg-[#EEF2E6] px-4 text-xs font-semibold text-[#24361A] hover:bg-[#3A4F2B] hover:text-white"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                Download PDF Invoice
              </a>
            </div>
          </div>

          {order.trackingNote && (
            <div className="rounded-2xl border border-[#D49B1A]/35 bg-[#FAF6EC] p-4 text-sm text-[#3F3729]">
              <strong className="text-[#8C3B14]">Shipping Update:</strong> {order.trackingNote}
            </div>
          )}

          <div>
            <h3 className="font-serif text-lg font-bold text-[#1C1912]">Items</h3>
            <ul className="mt-2 divide-y divide-amber-900/10 text-sm">
              {order.items.map((item) => (
                <li key={item.sku} className="flex justify-between gap-4 py-2.5">
                  <span>
                    <strong>{item.name}</strong> ({item.size} × {item.qty})
                  </span>
                  <span className="font-mono font-bold">
                    ₹{item.lineTotalInr.toLocaleString("en-IN")}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex justify-between border-t border-amber-900/15 pt-3 text-base font-bold text-[#1C1912]">
              <span>Total ({order.paymentMethod})</span>
              <span className="font-mono">₹{order.totalInr.toLocaleString("en-IN")}</span>
            </div>
          </div>

          {/* Cancellation & Refund Request */}
          <div className="border-t border-amber-900/15 pt-5">
            {order.refundStatus !== "none" ? (
              <div className="flex items-center gap-2 rounded-xl bg-[#FAF6EC] p-4 text-sm text-[#3F3729]">
                <CheckCircle2 className="h-4 w-4 text-[#3A4F2B]" aria-hidden="true" />
                <span>
                  Cancellation / Refund Status:{" "}
                  <strong className="uppercase">{order.refundStatus}</strong>
                  {order.cancellationReason ? ` — "${order.cancellationReason}"` : ""}
                </span>
              </div>
            ) : order.status !== "Delivered" && order.status !== "Cancelled" ? (
              <form onSubmit={handleCancelRequest} className="space-y-3">
                <h3 className="flex items-center gap-2 font-serif text-base font-bold text-[#1C1912]">
                  <XCircle className="h-4 w-4 text-[#B85D19]" aria-hidden="true" />
                  Request Cancellation / Refund
                </h3>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    type="text"
                    required
                    minLength={5}
                    placeholder="Reason for cancellation or refund request..."
                    value={cancelReason}
                    onChange={(e) => setCancelReason(e.target.value)}
                    className="field-input flex-1"
                  />
                  <button
                    type="submit"
                    disabled={cancelBusy}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-red-700/30 bg-red-50 px-5 text-xs font-semibold text-red-900 hover:bg-red-100"
                  >
                    {cancelBusy ? "Submitting…" : "Submit Request"}
                  </button>
                </div>
                {cancelMessage && (
                  <p className="text-xs font-semibold text-[#3A4F2B]">{cancelMessage}</p>
                )}
              </form>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
