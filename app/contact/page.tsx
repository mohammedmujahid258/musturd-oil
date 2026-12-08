import type { Metadata } from "next";
import { Clock, MapPin, Phone, Truck } from "lucide-react";
import { InquiryForm } from "@/components/InquiryForm";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Wholesale, Bulk Tins & Millhouse Contact",
  description:
    "Order 5L or 15L wood-pressed mustard oil tins for restaurants and grocers, or schedule a visit to our Bharatpur Kolhu yard.",
};

export default async function ContactPage() {
  const siteContent = await getSiteContent();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8C3B14]">
              Direct From Our Millhouse
            </p>
            <h1 className="mt-2 font-serif text-4xl font-bold text-[#1C1912] sm:text-5xl">
              Talk to our Millhouse Team
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#4B4333]">
              Whether you run a regional restaurant, curate an organic grocery shelf, or want freshly pressed 15 KG tins or Castor Oil pricing, send a message directly to our team.
            </p>
          </div>

          <div className="space-y-4 rounded-3xl border border-amber-900/15 bg-[#F4ECD8] p-6">
            <div className="flex items-start gap-3.5">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#B85D19]" aria-hidden="true" />
              <div>
                <h2 className="font-serif text-base font-bold text-[#1C1912]">Millhouse Address</h2>
                <p className="mt-0.5 text-sm text-[#4B4333]">{siteContent.contactAddress}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-[#B85D19]" aria-hidden="true" />
              <div>
                <h2 className="font-serif text-base font-bold text-[#1C1912]">
                  Pressing &amp; Tasting Hours
                </h2>
                <p className="mt-0.5 text-sm text-[#4B4333]">{siteContent.contactHours}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-[#B85D19]" aria-hidden="true" />
              <div>
                <h2 className="font-serif text-base font-bold text-[#1C1912]">
                  Phone &amp; Trade Desk
                </h2>
                <p className="mt-0.5 font-mono text-sm text-[#4B4333]">
                  {siteContent.contactPhone} · {siteContent.contactEmail}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Truck className="mt-1 h-5 w-5 shrink-0 text-[#B85D19]" aria-hidden="true" />
              <div>
                <h2 className="font-serif text-base font-bold text-[#1C1912]">Dispatch Schedule</h2>
                <p className="mt-0.5 text-sm text-[#4B4333]">{siteContent.dispatchNote}</p>
              </div>
            </div>
          </div>
        </div>

        <InquiryForm />
      </div>
    </div>
  );
}
