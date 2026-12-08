import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  Droplets,
  Headphones,
  Leaf,
  ShieldCheck,
  Sprout,
  Star,
} from "lucide-react";
import { ProductShowcase } from "@/components/ProductShowcase";
import { PricingSection } from "@/components/PricingSection";
import { PurityVerificationSection } from "@/components/PurityVerificationSection";
import { PreparationVideosSection } from "@/components/PreparationVideosSection";
import { BatchTracer } from "@/components/BatchTracer";
import { RecipesSection } from "@/components/RecipesSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { InquiryForm } from "@/components/InquiryForm";
import {
  getAllReviews,
  getPreparationVideos,
  getProducts,
  getSiteContent,
  getVerificationConfig,
} from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [products, verification, videos, siteContent, allReviews] = await Promise.all([
    getProducts(),
    getVerificationConfig(),
    getPreparationVideos(),
    getSiteContent(),
    getAllReviews(),
  ]);
  const approvedReviews = allReviews.filter((r) => r.status === "approved");
  const heroImage = siteContent.heroBannerImage || "/images/hero-oils.jpg";

  return (
    <div className="pb-20">
      {/* 1. Full-Width Commercial Hero Section */}
      <section className="relative overflow-hidden border-b border-[#3A4F2B]/15 bg-[#24361A] text-[#FAF6EC]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:py-20">
          <div className="hero-fade-in">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F4C531]/35 bg-[#3A4F2B]/70 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#F4C531]">
              <Sprout className="h-3.5 w-3.5" aria-hidden="true" />
              {siteContent.heroBadge}
            </div>

            <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Pure, transparent edible oils crafted from whole Indian seeds.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E3EAD8] sm:text-lg">
              {siteContent.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#product-showcase"
                className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#D49B1A] px-7 text-sm font-bold text-[#1C1912] shadow-sm transition-colors hover:bg-[#F4C531]"
              >
                Explore Our Oils
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/products"
                className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-[#FAF6EC]/35 bg-white/10 px-7 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                Shop Now
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-white/15 pt-7 sm:grid-cols-4">
              <div>
                <dt className="text-xs text-[#C5D1B8]">Oil Collection</dt>
                <dd className="mt-1 font-mono text-lg font-bold text-[#F4C531]">
                  {products.length} Varieties
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#C5D1B8]">Pack Sizes</dt>
                <dd className="mt-1 font-mono text-lg font-bold text-white">100g – 15 KG</dd>
              </div>
              <div>
                <dt className="text-xs text-[#C5D1B8]">Payment</dt>
                <dd className="mt-1 font-mono text-lg font-bold text-white">COD Ready</dd>
              </div>
              <div>
                <dt className="text-xs text-[#C5D1B8]">Delivery</dt>
                <dd className="mt-1 font-mono text-lg font-bold text-[#F4C531]">Pan-India</dd>
              </div>
            </dl>
          </div>

          <div className="hero-fade-in relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#F4C531]/30 shadow-2xl">
              <Image
                src={heroImage}
                alt="Golden edible oils in glass bottles alongside black mustard seeds, yellow mustard seeds, groundnuts, and white sesame seeds"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/15 bg-[#1B2913]/85 px-4 py-3 text-xs text-[#E3EAD8]">
              <span>Mustard · Yellow Mustard · Groundnut · Sesame · Coconut &amp; More</span>
              <Link href="#price-list" className="font-mono font-semibold text-[#F4C531] hover:underline">
                See Rate Card →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Why Choose Us */}
      <section
        id="why-choose-us"
        aria-labelledby="why-choose-heading"
        className="border-b border-amber-900/10 bg-[#F3EBD8]"
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#3A4F2B]">
                Why Choose Us
              </p>
              <h2 id="why-choose-heading" className="mt-1.5 font-serif text-2xl font-bold text-[#1C1912] sm:text-3xl">
                Honest ingredients, clear pricing, and direct millhouse service
              </h2>
            </div>
            <Link
              href="/about"
              className="text-sm font-semibold text-[#8C3B14] hover:text-[#1C1912]"
            >
              Read About Us →
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Leaf,
                title: "Whole Single-Origin Seeds",
                desc: "Crafted from selected mustard, groundnut, sesame, coconut, almond, kalonji, flax, and castor seeds.",
              },
              {
                icon: Droplets,
                title: "Preparation Transparency",
                desc: "We share real preparation videos and honest process details without exaggerated claims.",
              },
              {
                icon: ShieldCheck,
                title: "Verifiable Quality Records",
                desc: "Dedicated verification space for FSSAI, organic certificates, and lab PDFs as they are published.",
              },
              {
                icon: Headphones,
                title: "Direct Customer Support",
                desc: "Easy Cash on Delivery checkout, live order tracking, and direct enquiry support.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-amber-900/15 bg-[#FFFDF7] p-5 shadow-2xs"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#24361A] text-[#F4C531]">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-base font-bold text-[#1C1912]">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4B4333]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Product Showcase */}
      <section
        id="product-showcase"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8C3B14]">
              Our Edible &amp; Wellness Oil Collection
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#1C1912] sm:text-4xl">
              Explore all {products.length} pure oils &amp; tins
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8C3B14] hover:text-[#1C1912]"
          >
            View full catalog page
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ProductShowcase products={products} />
      </section>

      {/* 4. Responsive Product Pricing Table Section */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <PricingSection products={products} />
      </section>

      {/* 5. Our Preparation Process ("From Seeds to Pure Oil") */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <PreparationVideosSection videos={videos} heading="From Seeds to Pure Oil" />
      </section>

      {/* 6. Purity & Organic Transparency */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <PurityVerificationSection config={verification} />
      </section>

      {/* 7. Interactive Batch Lookup */}
      <section id="batch-tracer" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-20 sm:px-6 lg:px-8">
        <BatchTracer />
      </section>

      {/* 8. Genuine Customer Testimonials (rendered only when approved reviews exist) */}
      {approvedReviews.length > 0 && (
        <section
          aria-labelledby="testimonials-heading"
          className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8"
        >
          <div className="rounded-3xl border border-[#3A4F2B]/20 bg-[#F4ECD8] p-6 sm:p-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#3A4F2B]">
                  Verified Customer Reviews
                </p>
                <h2 id="testimonials-heading" className="mt-2 font-serif text-3xl font-bold text-[#1C1912]">
                  What our customers say
                </h2>
              </div>
              <Award className="h-6 w-6 text-[#D49B1A]" aria-hidden="true" />
            </div>

            <div className="mt-7 grid gap-5 md:grid-cols-3">
              {approvedReviews.slice(0, 6).map((rev) => (
                <article
                  key={rev.id}
                  className="rounded-2xl border border-amber-900/15 bg-[#FFFDF7] p-5 shadow-2xs"
                >
                  <div className="flex items-center gap-1 text-[#D49B1A]">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#3F3729]">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                  <p className="mt-4 font-serif text-sm font-bold text-[#1C1912]">
                    — {rev.customerName}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. Culinary & Wellness Journal */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8C3B14]">
              Culinary &amp; Kitchen Guide
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#1C1912] sm:text-4xl">
              Traditional cooking &amp; pantry pairings
            </h2>
          </div>
          <Link
            href="/recipes"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8C3B14] hover:text-[#1C1912]"
          >
            All kitchen methods
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <RecipesSection bannerImage={siteContent.culinaryBannerImage} />
      </section>

      {/* 10. FAQ + Direct Inquiry */}
      <section className="mx-auto grid max-w-7xl gap-12 px-4 pt-20 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <FaqAccordion />
        <InquiryForm />
      </section>
    </div>
  );
}
