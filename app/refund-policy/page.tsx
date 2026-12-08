import type { Metadata } from "next";
import Link from "next/link";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Cancellation and Refund Policy",
  description: "Order cancellation, damaged item replacement, and refund policy for Sona Sarson.",
};

export default async function RefundPolicyPage() {
  const siteContent = await getSiteContent();

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="border-b border-[#3A4F2B]/15 pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#3A4F2B]">
          Order Support
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[#1C1912]">
          Cancellation &amp; Refund Policy
        </h1>
      </header>

      <div className="space-y-6 rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-6 text-sm leading-relaxed text-[#3F3729] sm:p-9 sm:text-base">
        <section>
          <h2 className="font-serif text-xl font-bold text-[#1C1912]">Order Cancellations</h2>
          <p className="mt-2">
            Orders may be cancelled before they are marked as Shipped. To request a cancellation, please share your Order ID by email at{" "}
            <span className="font-mono font-semibold">{siteContent.contactEmail}</span> or by phone at{" "}
            <span className="font-mono font-semibold">{siteContent.contactPhone}</span>.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-bold text-[#1C1912]">Damaged or Incorrect Items</h2>
          <p className="mt-2">
            Because edible oils are food-grade consumables, opened bottles or tins cannot be returned once delivered unless the parcel arrived damaged, leaking, or with an incorrect item. Please report any transit damage within 48 hours of delivery with your Order ID and photos.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-bold text-[#1C1912]">Cash on Delivery Orders</h2>
          <p className="mt-2">
            For Cash on Delivery orders, payment is collected only upon delivery. Any approved replacement or refund is coordinated directly by our support desk.
          </p>
        </section>

        <div className="pt-2">
          <Link href="/contact" className="font-semibold text-[#3A4F2B] hover:underline">
            Reach our support desk →
          </Link>
        </div>
      </div>
    </div>
  );
}
