import type { Metadata } from "next";
import { TrackOrderClient } from "@/components/TrackOrderClient";

export const metadata: Metadata = {
  title: "Track Order",
  description:
    "Track your Sona Sarson edible oil order status, download your PDF invoice, or request a cancellation using your Order ID and phone number.",
};

export default function TrackOrderPage() {
  return <TrackOrderClient />;
}
