"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

export function WhatsAppButton({ whatsappNumber }: { whatsappNumber?: string }) {
  const cleanDigits = (whatsappNumber || "").replace(/[^\d]/g, "");
  const isConfigured = cleanDigits.length >= 10;

  if (isConfigured) {
    const message = encodeURIComponent(
      "Hello Sona Sarson team, I would like to enquire about your edible oils / an order."
    );
    return (
      <a
        href={`https://wa.me/${cleanDigits}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp about products and orders"
        className="fixed bottom-5 right-5 z-40 inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#24361A] bg-[#24361A] px-5 text-sm font-semibold text-[#FAF6EC] shadow-lg transition-transform hover:scale-[1.03] hover:bg-[#3A4F2B]"
      >
        <MessageCircle className="h-5 w-5 text-[#F4C531]" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
      </a>
    );
  }

  return (
    <Link
      href="/contact"
      title="WhatsApp number placeholder: configure in Admin → Website Content or NEXT_PUBLIC_WHATSAPP_NUMBER"
      aria-label="Enquire about products and orders (WhatsApp placeholder — configure number in Admin)"
      className="fixed bottom-5 right-5 z-40 inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#3A4F2B] bg-[#FFFDF7] px-4 text-xs font-semibold text-[#24361A] shadow-lg transition-colors hover:bg-[#EEF2E6]"
    >
      <MessageCircle className="h-5 w-5 text-[#3A4F2B]" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp / Enquiry</span>
    </Link>
  );
}
