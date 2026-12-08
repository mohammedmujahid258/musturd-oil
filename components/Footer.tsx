import React from "react";
import Link from "next/link";
import { BrandLogoMark } from "./Artworks";
import type { SiteContent } from "@/lib/db";

export function Footer({
  siteContent,
  fssaiNumber,
}: {
  siteContent?: SiteContent;
  fssaiNumber?: string | null;
}) {
  const address =
    siteContent?.contactAddress ||
    "Plot 14, Krishi Upaj Mandi Road, Kumher, Bharatpur 321201, Rajasthan";
  const email = siteContent?.contactEmail || "millhouse@sonasarson.example";
  const phone = siteContent?.contactPhone || "+91 141 555 0194";
  const hours = siteContent?.contactHours || "Mon–Sat, 9am–6pm IST";

  return (
    <footer className="border-t border-amber-900/15 bg-[#1C1912] text-[#EDE4CE]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <BrandLogoMark className="h-10 w-10" />
              <div>
                <p className="font-serif text-xl font-bold text-[#FAF6EC]">Sona Sarson</p>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E8B238]">
                  Wood-Pressed Mustard &amp; Edible Oils
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#CFC3A8]">
              Cold-pressed single-origin mustard, groundnut, coconut, sesame, almond, kalonji, flaxseed, and castor oils crafted for pure Indian kitchens and wellness rituals.
            </p>
            <p className="mt-4 font-mono text-xs text-[#B5A78A]">
              FSSAI Licence: {fssaiNumber || "Verification details coming soon"} · Pure Wood-Pressed Oils
            </p>
          </div>

          <div>
            <h2 className="font-serif text-base font-semibold text-[#FAF6EC]">Company &amp; Policies</h2>
            <ul className="mt-4 space-y-2 text-sm text-[#CFC3A8]">
              <li>
                <Link href="/about" className="hover:text-[#F4C531]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F4C531]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="hover:text-[#F4C531]">
                  Delivery &amp; Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-[#F4C531]">
                  Cancellation &amp; Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[#F4C531]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#F4C531]">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-base font-semibold text-[#FAF6EC]">Millhouse</h2>
            <address className="mt-4 space-y-2 text-sm not-italic text-[#CFC3A8]">
              <p>{address}</p>
              <p className="pt-1 font-mono text-xs text-[#E8B238]">{email}</p>
              <p className="font-mono text-xs">{phone}</p>
              <p className="text-xs text-[#A89B7E]">{hours}</p>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#A89B7E] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Sona Sarson Artisanal Oil Mills. All rights reserved.</p>
          <p>
            <Link href="/admin" className="hover:text-[#F4C531]">
              Millhouse Admin
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
