import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Clock, FileDown, MapPin, MessageCircle, PackageCheck, Banknote } from "lucide-react";
import { getOrderByOrderId, getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;
  const order = await getOrderByOrderId(decodeURIComponent(orderId));
  if (!order) {
    notFound();
  }
  const siteContent = await getSiteContent();
  const cleanWaDigits = (siteContent.whatsappNumber || "").replace(/[^\d]/g, "");
  const waHref =
    cleanWaDigits.length >= 10
      ? `https://wa.me/${cleanWaDigits}?text=${encodeURIComponent(
          `Hello Sona Sarson, I placed order ${order.orderId} (Total: Rs. ${order.totalInr}, Payment: ${order.paymentMethod}).`
        )}`
      : null;

  const statusTone =
    order.status === "Delivered"
      ? "bg-[#24361A] text-[#F4C531]"
      : order.status === "Cancelled"
        ? "bg-red-100 text-red-900"
        : order.status === "Shipped" || order.status === "Confirmed"
          ? "bg-[#3A4F2B] text-white"
          : "bg-[#D49B1A]/25 text-[#7C3F0E]";

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="rounded-3xl border border-[#3A4F2B]/25 bg-[#FFFDF7] p-6 shadow-sm sm:p-10">
        <div className="flex flex-col justify-between gap-4 border-b border-amber-900/15 pb-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5">
            <CheckCircle2 className="mt-1 h-9 w-9 shrink-0 text-[#3A4F2B]" aria-hidden="true" />
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#3A4F2B]">
                Order Confirmation
              </p>
              <h1 className="mt-1 font-serif text-2xl font-bold text-[#1C1912] sm:text-3xl">
                Thank you, {order.customerName}!
              </h1>
              <p className="mt-1 text-sm text-[#4B4333]">
                Order ID: <span className="font-mono font-bold text-[#1C1912]">{order.orderId}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-1 sm:items-end">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#6B5D4A]">
              Current Status
            </span>
            <span className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-xs font-bold uppercase ${statusTone}`}>
              <PackageCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {order.status}
            </span>
          </div>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-amber-900/15 bg-[#FAF6EC] p-5">
            <h2 className="flex items-center gap-2 font-serif text-base font-bold text-[#1C1912]">
              <MapPin className="h-4 w-4 text-[#B85D19]" aria-hidden="true" />
              Delivery Details
            </h2>
            <div className="mt-3 space-y-1 text-sm text-[#3F3729]">
              <p className="font-semibold text-[#1C1912]">{order.customerName}</p>
              <p className="font-mono text-xs">{order.phone}</p>
              <p>{order.address}</p>
              <p>
                {order.city}, {order.state} – {order.pincode}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-amber-900/15 bg-[#FAF6EC] p-5">
            <h2 className="flex items-center gap-2 font-serif text-base font-bold text-[#1C1912]">
              <Banknote className="h-4 w-4 text-[#3A4F2B]" aria-hidden="true" />
              Payment &amp; Order Info
            </h2>
            <dl className="mt-3 space-y-1.5 text-sm text-[#3F3729]">
              <div className="flex justify-between">
                <dt className="text-[#6B5D4A]">Payment Method</dt>
                <dd className="font-semibold text-[#1C1912]">{order.paymentMethod}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#6B5D4A]">Placed On</dt>
                <dd className="font-mono text-xs">
                  {new Date(order.createdAt).toLocaleString()}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#6B5D4A]">Last Updated</dt>
                <dd className="font-mono text-xs">
                  {new Date(order.updatedAt).toLocaleString()}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-amber-900/15 bg-[#FAF6EC] p-5">
          <h2 className="font-serif text-lg font-bold text-[#1C1912]">Ordered Items</h2>
          <ul className="mt-3 divide-y divide-amber-900/10 text-sm">
            {order.items.map((item) => (
              <li key={item.sku} className="flex items-center justify-between gap-4 py-3">
                <div>
                  <p className="font-semibold text-[#1C1912]">{item.name}</p>
                  <p className="text-xs text-[#5D5342]">
                    {item.size} × {item.qty} (₹{item.unitPriceInr.toLocaleString("en-IN")} each)
                  </p>
                </div>
                <p className="font-mono font-bold text-[#1C1912]">
                  ₹{item.lineTotalInr.toLocaleString("en-IN")}
                </p>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-1.5 border-t border-amber-900/15 pt-4 text-sm">
            <div className="flex justify-between text-[#4B4333]">
              <dt>Subtotal</dt>
              <dd className="font-mono">₹{order.subtotalInr.toLocaleString("en-IN")}</dd>
            </div>
            <div className="flex justify-between text-[#4B4333]">
              <dt>Shipping</dt>
              <dd className="font-mono">
                {order.shippingInr === 0 ? "Free" : `₹${order.shippingInr}`}
              </dd>
            </div>
            <div className="flex justify-between border-t border-amber-900/10 pt-2 text-base font-bold text-[#1C1912]">
              <dt>Total Amount</dt>
              <dd className="font-mono text-lg">₹{order.totalInr.toLocaleString("en-IN")}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="flex items-center gap-2 text-xs text-[#5D5342]">
            <Clock className="h-4 w-4 text-[#3A4F2B]" aria-hidden="true" />
            Save or bookmark this page URL to track your order status anytime.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`/api/orders/${encodeURIComponent(order.orderId)}/invoice?phone=${encodeURIComponent(order.phone)}`}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#3A4F2B]/30 bg-[#EEF2E6] px-5 text-sm font-semibold text-[#24361A] hover:bg-[#3A4F2B] hover:text-white"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              Download PDF Invoice
            </a>
            {waHref && (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#24361A] bg-white px-5 text-sm font-semibold text-[#24361A] hover:bg-[#EEF2E6]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send via WhatsApp
              </a>
            )}
            <Link
              href="/track-order"
              className="inline-flex min-h-[44px] items-center rounded-full border border-amber-900/20 px-5 text-sm font-semibold text-[#1C1912] hover:bg-amber-50"
            >
              Track Order
            </Link>
            <Link
              href="/products"
              className="inline-flex min-h-[44px] items-center rounded-full bg-[#24361A] px-6 text-sm font-semibold text-[#FAF6EC] hover:bg-[#3A4F2B]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
