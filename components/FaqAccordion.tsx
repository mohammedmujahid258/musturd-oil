import React from "react";
import { FAQS } from "@/lib/data";

export function FaqAccordion() {
  return (
    <section className="faq-accordion" aria-labelledby="faq-heading">
      <div className="mb-8 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8C3B14]">
          Millhouse Answers
        </p>
        <h2 id="faq-heading" className="mt-2 font-serif text-3xl font-bold text-[#1C1912] sm:text-4xl">
          Common questions about wood-pressed mustard oil
        </h2>
      </div>

      <div className="space-y-3">
        {FAQS.map((faq, idx) => (
          <details
            key={faq.id}
            open={idx === 0}
            className="faq-details rounded-2xl border border-amber-900/15 bg-[#FFFDF7] px-5 py-4 shadow-2xs"
          >
            {/* Keep summary text without inner heading tags for assistive tech compatibility */}
            <summary className="faq-summary text-base font-semibold text-[#1C1912] sm:text-lg">
              {faq.question}
            </summary>
            <div className="faq-answer pt-3 text-sm leading-relaxed text-[#4B4333] sm:text-base">
              <p>{faq.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
