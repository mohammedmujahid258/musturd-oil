import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Award,
  BadgeCheck,
  FileDown,
  FlaskConical,
  Leaf,
  QrCode,
  ShieldCheck,
  Sprout,
} from "lucide-react";
import { VERIFICATION_CONFIG, VerificationConfig } from "@/lib/data";

export function PurityVerificationSection({
  config = VERIFICATION_CONFIG,
}: {
  config?: VerificationConfig;
}) {
  const {
    organicStatus,
    organicBodyName,
    organicCertNumber,
    organicCertImageUrl,
    fssaiNumber,
    qrVerificationUrl,
    labReports,
  } = config;

  return (
    <section
      id="purity-verification"
      aria-labelledby="purity-verification-heading"
      className="scroll-mt-24 overflow-hidden rounded-3xl border border-[#3A4F2B]/25 bg-gradient-to-br from-[#FAF6EC] via-[#F4ECD8] to-[#EEF2E6] p-6 shadow-sm sm:p-10"
    >
      {/* Top Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#3A4F2B]/15 pb-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#3A4F2B]/30 bg-[#3A4F2B] px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#F4C531]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Purity &amp; Organic Verification
          </div>
          <h2
            id="purity-verification-heading"
            className="mt-3 font-serif text-3xl font-bold text-[#1C1912] sm:text-4xl"
          >
            How to verify our oil purity &amp; certification status
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#3F3729] sm:text-base">
            We believe trust is built through verifiable records, not vague claims. Below is how we separate agricultural organic status from finished-oil purity testing, along with our live documentation status.
          </p>
        </div>

        {/* FSSAI Licence Pill */}
        <div className="rounded-2xl border border-[#D49B1A]/40 bg-[#FFFDF7] px-5 py-4 shadow-2xs">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#3A4F2B]">
            FSSAI Food Safety Licence
          </p>
          <p className="mt-1 font-serif text-base font-bold text-[#1C1912]">
            {fssaiNumber ? (
              <span className="font-mono">{fssaiNumber}</span>
            ) : (
              "Verification details coming soon"
            )}
          </p>
        </div>
      </div>

      {/* Separate Explanations: Organic Certification vs Oil Purity Testing */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-[#3A4F2B]/25 bg-[#24361A] p-6 text-[#FAF6EC]">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D49B1A] text-[#1C1912]">
              <Leaf className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#F4C531]">
                01 · Farming &amp; Seed Standard
              </p>
              <h3 className="font-serif text-xl font-bold text-white">
                What Organic Certification Means
              </h3>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#E3EAD8]">
            Organic certification audits how the oilseeds are cultivated—verifying soil health, non-GMO seed sourcing, and the absence of synthetic chemical pesticides or fertilizers from farm to storage.
          </p>
          <p className="mt-3 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs text-[#F4C531]">
            An oil is only labelled &ldquo;Certified Organic&rdquo; once an accredited certifying body issues a valid certificate number for that harvest.
          </p>
        </article>

        <article className="rounded-2xl border border-[#D49B1A]/35 bg-[#FFFDF7] p-6 text-[#1C1912]">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3A4F2B] text-[#F4C531]">
              <FlaskConical className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#8C3B14]">
                02 · Finished Oil Analysis
              </p>
              <h3 className="font-serif text-xl font-bold text-[#1C1912]">
                What Oil Purity Testing Means
              </h3>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#4B4333]">
            Oil purity testing checks the pressed oil itself inside an accredited laboratory—screening for argemone or mineral oil adulteration, peroxide freshness, free fatty acid levels, moisture, and natural lipid profile.
          </p>
          <p className="mt-3 rounded-xl border border-[#D49B1A]/30 bg-[#F7EFE0] px-4 py-2.5 text-xs text-[#5D4316]">
            Even conventional or naturally grown seeds require batch-level purity testing to guarantee the bottled oil is 100% single-seed and unblended.
          </p>
        </article>
      </div>

      {/* 4 Verification Cards: Organic Cert, QR Verification, Lab PDFs, Seed & Process */}
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* 1. Organic Certification Details */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#3A4F2B]/20 bg-[#FFFDF7] p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#3A4F2B]">
                Organic Certificate
              </span>
              <Award className="h-4 w-4 text-[#D49B1A]" aria-hidden="true" />
            </div>
            <h3 className="mt-2 font-serif text-lg font-bold text-[#1C1912]">
              {organicStatus === "certified" ? "Certified Organic" : "Status: Pending Upload"}
            </h3>

            {organicCertImageUrl ? (
              <div className="mt-3 overflow-hidden rounded-xl border border-[#3A4F2B]/15 bg-[#FAF6EC] p-2">
                <Image
                  src={organicCertImageUrl}
                  alt="Organic certification document"
                  width={260}
                  height={180}
                  className="h-36 w-full object-contain"
                />
              </div>
            ) : (
              <div className="mt-3 flex h-32 flex-col items-center justify-center rounded-xl border border-dashed border-[#3A4F2B]/30 bg-[#FAF6EC] p-4 text-center">
                <BadgeCheck className="h-7 w-7 text-[#3A4F2B]/50" aria-hidden="true" />
                <p className="mt-2 text-xs font-medium text-[#4B4333]">
                  Certificate preview unavailable
                </p>
              </div>
            )}
          </div>

          <dl className="mt-4 space-y-1 border-t border-amber-900/10 pt-3 text-xs">
            <div className="flex justify-between gap-2">
              <dt className="text-[#6B5D4A]">Cert. No.</dt>
              <dd className="font-mono font-semibold text-[#1C1912]">
                {organicCertNumber ?? "Coming soon"}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#6B5D4A]">Certifier</dt>
              <dd className="font-medium text-[#1C1912]">
                {organicBodyName ?? "Verification details coming soon"}
              </dd>
            </div>
          </dl>
        </div>

        {/* 2. QR-Code Batch Verification */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#3A4F2B]/20 bg-[#FFFDF7] p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#3A4F2B]">
                QR Batch Check
              </span>
              <QrCode className="h-4 w-4 text-[#D49B1A]" aria-hidden="true" />
            </div>
            <h3 className="mt-2 font-serif text-lg font-bold text-[#1C1912]">
              Scan Bottle Label QR
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4B4333]">
              Each bottle is designed to carry a batch QR code linking customers to pressing date, seed lot, and test status.
            </p>

            <div className="mt-3 flex h-28 flex-col items-center justify-center rounded-xl border border-dashed border-[#D49B1A]/45 bg-[#FAF6EC] p-3 text-center">
              <QrCode className="h-8 w-8 text-[#8C3B14]/65" aria-hidden="true" />
              <p className="mt-1.5 text-xs font-medium text-[#4B4333]">
                {qrVerificationUrl ? "QR verification active" : "Verification details coming soon"}
              </p>
            </div>
          </div>

          <div className="mt-4 border-t border-amber-900/10 pt-3">
            {qrVerificationUrl ? (
              <a
                href={qrVerificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] w-full items-center justify-center rounded-full bg-[#3A4F2B] px-4 text-xs font-semibold text-[#FAF6EC] hover:bg-[#24361A]"
              >
                Open Batch Verification Portal
              </a>
            ) : (
              <Link
                href="/contact"
                className="inline-flex min-h-[40px] w-full items-center justify-center rounded-full border border-[#3A4F2B]/30 bg-[#EEF2E6] px-4 text-xs font-semibold text-[#24361A] hover:bg-[#3A4F2B] hover:text-white"
              >
                Request Batch Info
              </Link>
            )}
          </div>
        </div>

        {/* 3. Lab Test Reports (Downloadable PDFs) */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#3A4F2B]/20 bg-[#FFFDF7] p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#3A4F2B]">
                Lab Test PDFs
              </span>
              <FileDown className="h-4 w-4 text-[#D49B1A]" aria-hidden="true" />
            </div>
            <h3 className="mt-2 font-serif text-lg font-bold text-[#1C1912]">
              Downloadable Purity Reports
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4B4333]">
              Independent laboratory PDFs covering fatty acid profile, peroxide value, and adulteration screening.
            </p>
          </div>

          <div className="mt-4 space-y-2.5 border-t border-amber-900/10 pt-3">
            {labReports.length > 0 ? (
              labReports.map((report) => (
                <div
                  key={report.title}
                  className="flex items-center justify-between gap-2 rounded-xl bg-[#FAF6EC] px-3 py-2 text-xs"
                >
                  <div>
                    <p className="font-semibold text-[#1C1912]">{report.title}</p>
                    <p className="font-mono text-[11px] text-[#6B5D4A]">{report.batchLabel}</p>
                  </div>
                  {report.pdfUrl ? (
                    <a
                      href={report.pdfUrl}
                      download
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-full bg-[#1C1912] px-3 font-semibold text-[#FAF6EC]"
                    >
                      <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                      PDF
                    </a>
                  ) : (
                    <span className="text-[11px] text-[#6B5D4A]">Pending</span>
                  )}
                </div>
              ))
            ) : (
              <div className="rounded-xl border border-dashed border-[#3A4F2B]/25 bg-[#FAF6EC] p-3.5 text-center">
                <p className="text-xs font-semibold text-[#24361A]">
                  Verification details coming soon
                </p>
                <p className="mt-1 text-[11px] text-[#5D5342]">
                  Downloadable PDF lab reports will be linked here once uploaded.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* 4. Seed Source & Oil-Making Process */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#3A4F2B]/20 bg-[#FFFDF7] p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#3A4F2B]">
                Seed &amp; Process
              </span>
              <Sprout className="h-4 w-4 text-[#D49B1A]" aria-hidden="true" />
            </div>
            <h3 className="mt-2 font-serif text-lg font-bold text-[#1C1912]">
              Seed Source &amp; Cold Pressing
            </h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#4B4333]">
              <li>
                <strong className="text-[#1C1912]">Seed Selection:</strong> Single-variety mustard, groundnut, sesame, coconut, almond, kalonji, flax, and castor seeds cleaned without chemical washes.
              </li>
              <li>
                <strong className="text-[#1C1912]">Low-Heat Extraction:</strong> Slow mechanical pressing keeps oil naturally aromatic without hexane solvents or bleaching.
              </li>
              <li>
                <strong className="text-[#1C1912]">Natural Settling:</strong> Gravity-settled and cloth-filtered before bottling.
              </li>
            </ul>
          </div>

          <div className="mt-4 border-t border-amber-900/10 pt-3">
            <Link
              href="/our-process"
              className="inline-flex min-h-[40px] w-full items-center justify-center rounded-full bg-[#D49B1A]/20 px-4 text-xs font-semibold text-[#7C3F0E] transition-colors hover:bg-[#D49B1A] hover:text-[#1C1912]"
            >
              Read Full Oil-Making Process
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
