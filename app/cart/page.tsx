import type { Metadata } from "next";
import { CartPageClient } from "@/components/CartPageClient";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description:
    "Review your selected cold-pressed edible oils, adjust pack quantities, and calculate your order total.",
};

export default async function CartPage() {
  const site = await getSiteContent();
  return (
    <CartPageClient
      shippingFeeInr={site.shippingFeeInr}
      freeShippingThresholdInr={site.freeShippingThresholdInr}
    />
  );
}
