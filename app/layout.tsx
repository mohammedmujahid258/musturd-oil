import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/CartContext";
import { StorefrontShell } from "@/components/StorefrontShell";
import { getSiteContent, getVerificationConfig } from "@/lib/db";

export const dynamic = "force-dynamic";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sona Sarson | Pure Cold-Pressed Edible Oils",
    template: "%s | Sona Sarson",
  },
  description:
    "Pure Indian edible and apothecary oils including Mustard Oil, Yellow Mustard, Groundnut, Coconut, Sesame, Almond, Kalonji, Flaxseed, and Castor oils.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [siteContent, verification] = await Promise.all([
    getSiteContent(),
    getVerificationConfig(),
  ]);

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-dvh flex-col antialiased selection:bg-[#F4C531]/40 selection:text-[#1C1912]">
        <CartProvider>
          <StorefrontShell siteContent={siteContent} fssaiNumber={verification.fssaiNumber}>
            {children}
          </StorefrontShell>
        </CartProvider>
      </body>
    </html>
  );
}
