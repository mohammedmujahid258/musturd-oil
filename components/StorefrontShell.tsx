"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { CartDrawerDialog } from "./CartDrawerDialog";
import { WhatsAppButton } from "./WhatsAppButton";
import type { SiteContent } from "@/lib/db";

export function StorefrontShell({
  children,
  siteContent,
  fssaiNumber,
}: {
  children: React.ReactNode;
  siteContent: SiteContent;
  fssaiNumber: string | null;
}) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  if (isAdminRoute) {
    return (
      <main id="main-content" className="min-h-dvh bg-[#F6F4EE]">
        {children}
      </main>
    );
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#1C1912] focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-[#FAF6EC]"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer siteContent={siteContent} fssaiNumber={fssaiNumber} />
      <CartDrawerDialog />
      <WhatsAppButton whatsappNumber={siteContent.whatsappNumber} />
    </>
  );
}
