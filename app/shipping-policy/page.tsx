import type { Metadata } from "next";
import Link from "next/link";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Delivery and Shipping Policy",
  description: "Delivery, dispatch schedule, and shipping fee policy for Sona Sarson orders.",
};

export default async function ShippingPolicyPage() {
  const siteContent = await getSiteContent();

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="border-b border-[#3A4F2B]/15 pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#3A4F2B]">
          Shipping &amp; Dispatch
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[#1C1912]">
          Delivery &amp; Shipping Policy
        </h1>
      </header>

      <div className="space-y-6 rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-6 text-sm leading-relaxed text-[#3F3729] sm:p-9 sm:text-base">
        <section>
          <h2 className="font-serif text-xl font-bold text-[#1C1912]">Dispatch Schedule</h2>
          <p className="mt-2">{siteContent.dispatchNote}</p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-bold text-[#1C1912]">Shipping Charges</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>Orders of ₹1,200 or more qualify for complimentary shipping.</li>
            <li>Orders below ₹1,200 carry a flat ₹90 shipping charge shown clearly at cart and checkout.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-xl font-bold text-[#1C1912]">Delivery Address &amp; Contact</h2>
          <p className="mt-2">
            Please verify your phone number, delivery address, city, state, and 6-digit pincode at checkout. For delivery questions, contact us at{" "}
            <span className="font-mono font-semibold">{siteContent.contactEmail}</span> or{" "}
            <span className="font-mono font-semibold">{siteContent.contactPhone}</span>.
          </p>
        </section>

        <div className="pt-2">
          <Link href="/contact" className="font-semibold text-[#3A4F2B] hover:underline">
            Contact our dispatch team →
          </Link>
        </div>
      </div>
    </div>
  );
}
