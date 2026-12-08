"use client";

import React, { useEffect, useRef, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

type InquiryType = "household" | "wholesale" | "restaurant" | "mill-visit";

export function InquiryForm() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const announcerRef = useRef<HTMLDivElement | null>(null);
  const announceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [inquiryType, setInquiryType] = useState<InquiryType>("wholesale");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    ok: boolean;
    referenceId?: string;
    message: string;
  } | null>(null);

  // Sync aria-invalid and dynamic error aria-describedby only after user interaction
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const announceError = (el: HTMLElement) => {
      const errorId = el.dataset.error;
      const errorEl = errorId ? document.getElementById(errorId) : null;
      const announcer = announcerRef.current;
      if (!errorEl || !announcer) return;

      const labelEl = (el as HTMLInputElement).labels?.[0];
      const labelText = labelEl ? `${labelEl.textContent?.trim()}: ` : "";

      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
      announcer.textContent = "";
      announceTimerRef.current = setTimeout(() => {
        announcer.textContent = labelText + (errorEl.textContent?.trim() || "");
      }, 500);
    };

    const syncAria = (el: EventTarget | null, shouldAnnounce = false) => {
      if (!(el instanceof HTMLElement)) return;
      if (!el.matches("input, select, textarea")) return;
      if ((el as HTMLInputElement).type === "radio") return;

      let invalid = false;
      try {
        invalid = el.matches(":user-invalid");
      } catch {
        invalid = el.classList.contains("user-invalid-fallback");
      }

      if (invalid) {
        if (shouldAnnounce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
      }
    };

    form.querySelectorAll("input, select, textarea").forEach((el) => {
      if ((el as HTMLInputElement).type !== "radio") {
        el.setAttribute("aria-invalid", "false");
      }
    });

    const onBlur = (e: FocusEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        if (!CSS.supports("selector(:user-invalid)") && e.target.value.trim().length >= 0) {
          e.target.classList.toggle("user-invalid-fallback", !e.target.validity.valid);
        }
      }
      syncAria(e.target, true);
    };

    const onInput = (e: Event) => {
      const target = e.target;
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
        if (target.classList.contains("user-invalid-fallback") && target.validity.valid) {
          target.classList.remove("user-invalid-fallback");
        }
        if (target.hasAttribute("aria-invalid")) syncAria(target, false);
      }
    };

    const onInvalid = (e: Event) => {
      if (e.target instanceof HTMLElement) {
        if (!CSS.supports("selector(:user-invalid)")) {
          e.target.classList.add("user-invalid-fallback");
        }
        announced.add(e.target);
        syncAria(e.target, false);
      }
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("invalid", onInvalid, true);

    return () => {
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("invalid", onInvalid, true);
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      return;
    }

    setIsSubmitting(true);
    setSubmitResult(null);

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      inquiryType: String(formData.get("inquiryType") || inquiryType),
      message: String(formData.get("message") || ""),
    };

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitResult({
          ok: false,
          message: data.error || "Please review your details and try again.",
        });
      } else {
        setSubmitResult({
          ok: true,
          referenceId: data.referenceId,
          message: data.message,
        });
        form.reset();
        setInquiryType("wholesale");
        form.querySelectorAll("input, textarea").forEach((el) => {
          el.setAttribute("aria-invalid", "false");
          el.classList.remove("user-invalid-fallback");
        });
      }
    } catch {
      setSubmitResult({
        ok: false,
        message: "Unable to send right now. Please try again in a moment.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-6 shadow-xs sm:p-9">
      <h2 id="inquiry-form-heading" className="font-serif text-2xl font-bold text-[#1C1912] sm:text-3xl">
        Bulk Tins, Restaurant Supply &amp; Farm Visits
      </h2>
      <p className="mt-2 text-sm text-[#4B4333]">
        Looking for 15-litre tins, seasonal wedding favours, or a morning tour of our Bharatpur Kolhu yard? Send a note directly to our millhouse team.
      </p>

      {/* Single polite live region for field validation error announcements */}
      <div ref={announcerRef} aria-live="polite" className="visually-hidden" />

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        aria-labelledby="inquiry-form-heading"
        className="mt-7 space-y-6"
      >
        <div className="field-group">
          <label htmlFor="contact-name" className="field-label">
            Full name <span aria-hidden="true" className="text-[#B85D19]">*</span>
          </label>
          <span id="name-hint" className="field-hint">
            Enter your name or kitchen/company name.
          </span>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
            enterKeyHint="next"
            aria-describedby="name-hint"
            data-error="name-error"
            className="field-input"
          />
          <div id="name-error" className="error-msg">
            <span role="img" aria-label="Error">!</span> Please enter at least 2 characters for your name.
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="field-group">
            <label htmlFor="contact-email" className="field-label">
              Email address <span aria-hidden="true" className="text-[#B85D19]">*</span>
            </label>
            <span id="email-hint" className="field-hint">
              Format: you@example.com
            </span>
            <input
              id="contact-email"
              name="email"
              type="email"
              inputMode="email"
              required
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              aria-describedby="email-hint"
              data-error="email-error"
              className="field-input"
            />
            <div id="email-error" className="error-msg">
              <span role="img" aria-label="Error">!</span> Enter an email address in the format you@example.com.
            </div>
          </div>

          <div className="field-group">
            <label htmlFor="contact-phone" className="field-label">
              Phone number (optional)
            </label>
            <span id="phone-hint" className="field-hint">
              Include country code if outside India, e.g. +91 98100 00000.
            </span>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              pattern="[\d\s+\-()]{7,20}"
              enterKeyHint="next"
              aria-describedby="phone-hint"
              data-error="phone-error"
              className="field-input"
            />
            <div id="phone-error" className="error-msg">
              <span role="img" aria-label="Error">!</span> Enter a valid phone number (7–20 digits, spaces, or + / -).
            </div>
          </div>
        </div>

        {/* 4 mutually exclusive options -> visible radio buttons inside fieldset/legend */}
        <fieldset className="rounded-2xl border border-amber-900/15 bg-[#F7F1E1] p-4">
          <legend className="px-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#8C3B14]">
            What can we help you press?
          </legend>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            {[
              { value: "wholesale", label: "Wholesale & Grocery Stockist" },
              { value: "restaurant", label: "Restaurant & Cloud Kitchen Tins" },
              { value: "household", label: "Family Pantry & Gift Boxes" },
              { value: "mill-visit", label: "Bharatpur Kolhu Yard Visit" },
            ].map((opt) => (
              <label
                key={opt.value}
                className="flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border border-amber-900/15 bg-white/80 px-3.5 py-2 text-sm font-medium text-[#1C1912] has-[:checked]:border-[#B85D19] has-[:checked]:bg-amber-50"
              >
                <input
                  type="radio"
                  name="inquiryType"
                  value={opt.value}
                  checked={inquiryType === opt.value}
                  onChange={() => setInquiryType(opt.value as InquiryType)}
                  className="h-4 w-4 accent-[#B85D19]"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="field-group">
          <label htmlFor="contact-message" className="field-label">
            Order volume or message <span aria-hidden="true" className="text-[#B85D19]">*</span>
          </label>
          <span id="message-hint" className="field-hint">
            Mention bottle/tin quantities, city, or preferred seed variety (Kali vs. Pili Sarson).
          </span>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            minLength={10}
            maxLength={1000}
            enterKeyHint="done"
            aria-describedby="message-hint"
            data-error="message-error"
            className="field-input min-h-[120px] resize-y"
          />
          <div id="message-error" className="error-msg">
            <span role="img" aria-label="Error">!</span> Please write at least 10 characters describing your inquiry.
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#1C1912] px-7 text-sm font-semibold text-[#FAF6EC] transition-colors hover:bg-[#B85D19] disabled:opacity-60"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            {isSubmitting ? "Sending to Millhouse…" : "Send Millhouse Inquiry"}
          </button>
          <p className="text-xs text-[#6B5D4A]">
            Typical reply within 1 business day from Bharatpur.
          </p>
        </div>

        {submitResult && (
          <div
            role="status"
            aria-live="polite"
            className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
              submitResult.ok
                ? "border-[#3A4F2B]/30 bg-[#3A4F2B]/10 text-[#1C1912]"
                : "border-red-700/30 bg-red-50 text-red-900"
            }`}
          >
            {submitResult.ok && (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#3A4F2B]" aria-hidden="true" />
            )}
            <div>
              <p className="font-semibold">{submitResult.message}</p>
              {submitResult.referenceId && (
                <p className="mt-1 font-mono text-xs text-[#3A4F2B]">
                  Reference ID: {submitResult.referenceId}
                </p>
              )}
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
