import type { Metadata } from "next";
import { CheckoutPageClient } from "@/components/CheckoutPageClient";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Checkout & Place Order",
  description:
    "Enter delivery details and place your Cash on Delivery order for cold-pressed edible oils.",
};

export default async function CheckoutPage() {
  const site = await getSiteContent();
  return (
    <CheckoutPageClient
      shippingFeeInr={site.shippingFeeInr}
      freeShippingThresholdInr={site.freeShippingThresholdInr}
    />
  );
}
