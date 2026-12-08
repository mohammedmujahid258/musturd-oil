import type { Metadata } from "next";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Sona Sarson handles customer order, enquiry, and browser storage information.",
};

export default async function PrivacyPolicyPage() {
  const siteContent = await getSiteContent();

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="border-b border-[#3A4F2B]/15 pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#3A4F2B]">
          Data &amp; Privacy
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[#1C1912]">Privacy Policy</h1>
      </header>

      <div className="space-y-6 rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-6 text-sm leading-relaxed text-[#3F3729] sm:p-9 sm:text-base">
        <section>
          <h2 className="font-serif text-xl font-bold text-[#1C1912]">Information We Collect</h2>
          <p className="mt-2">
            When you place an order or submit an enquiry on our website, we collect only the details you provide: your name, phone number, email address (for enquiries), and delivery address (street, city, state, and pincode).
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-bold text-[#1C1912]">How Information Is Used</h2>
          <p className="mt-2">
            Your order and contact details are used solely to process deliveries, confirm Cash on Delivery orders, respond to enquiries, and update order status.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-bold text-[#1C1912]">Browser Storage</h2>
          <p className="mt-2">
            Your shopping cart items are saved locally in your browser&apos;s{" "}
            <code className="rounded bg-[#F3EBD8] px-1.5 py-0.5 font-mono text-xs">localStorage</code>{" "}
            so your selected products remain available across page refreshes.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-bold text-[#1C1912]">Contact for Privacy Questions</h2>
          <p className="mt-2">
            Write to <span className="font-mono font-semibold">{siteContent.contactEmail}</span> or visit{" "}
            {siteContent.contactAddress}.
          </p>
        </section>
      </div>
    </div>
  );
}
