import type { Metadata } from "next";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms and conditions for ordering products from Sona Sarson.",
};

export default async function TermsPage() {
  const siteContent = await getSiteContent();

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="border-b border-[#3A4F2B]/15 pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#3A4F2B]">
          Storefront Terms
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[#1C1912]">
          Terms &amp; Conditions
        </h1>
      </header>

      <div className="space-y-6 rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-6 text-sm leading-relaxed text-[#3F3729] sm:p-9 sm:text-base">
        <section>
          <h2 className="font-serif text-xl font-bold text-[#1C1912]">Pricing &amp; Availability</h2>
          <p className="mt-2">
            All listed prices are in Indian Rupees (₹) and are subject to stock availability. Items marked &ldquo;Out of Stock&rdquo; or &ldquo;Contact for price&rdquo; cannot be ordered directly online until confirmed with our millhouse team.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-bold text-[#1C1912]">Order Acceptance</h2>
          <p className="mt-2">
            Submitting an order at checkout generates an Order ID with an initial status of Pending. Our team reviews stock and delivery coverage before marking the order Confirmed and dispatching it.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-bold text-[#1C1912]">Payment Terms</h2>
          <p className="mt-2">
            Currently, orders are accepted via Cash on Delivery. Customers agree to provide accurate contact and delivery details so the courier can complete handover.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-bold text-[#1C1912]">Business Contact</h2>
          <p className="mt-2">
            {siteContent.contactAddress} ·{" "}
            <span className="font-mono font-semibold">{siteContent.contactEmail}</span> ·{" "}
            <span className="font-mono font-semibold">{siteContent.contactPhone}</span>
          </p>
        </section>
      </div>
    </div>
  );
}
