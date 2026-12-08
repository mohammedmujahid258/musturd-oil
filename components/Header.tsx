"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, ShoppingCart, User, X } from "lucide-react";
import { BrandLogoMark } from "./Artworks";
import { useCart } from "./CartContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About Us" },
  { href: "/our-process", label: "Our Process" },
  { href: "/track-order", label: "Track Order" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const { totalCount, openCart } = useCart();
  const mobileDialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = mobileDialogRef.current;
    if (!dialog) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype)) {
        pressedOutside = isOutside(e);
      }
    };
    const onUp = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype) && pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const openMobileNav = () => {
    mobileDialogRef.current?.showModal();
  };

  const closeMobileNav = () => {
    mobileDialogRef.current?.close();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#3A4F2B]/15 bg-[#FAF6EC]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3A4F2B] sm:gap-3"
        >
          <BrandLogoMark className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10" />
          <div className="min-w-0">
            <span className="block truncate font-serif text-lg font-bold tracking-tight text-[#1C1912] sm:text-xl">
              Sona Sarson
            </span>
            <span className="block truncate font-mono text-[9px] uppercase tracking-[0.12em] text-[#3A4F2B] sm:text-[10px] sm:tracking-[0.18em]">
              Pure Edible Oils
            </span>
          </div>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#24361A] text-[#FAF6EC]"
                    : "text-[#3F3729] hover:bg-[#3A4F2B]/10 hover:text-[#1C1912]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link
            href="/products#product-search-input"
            aria-label="Search products"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-amber-900/20 bg-white/85 text-[#1C1912] transition-colors hover:border-[#3A4F2B] hover:bg-[#EEF2E6]"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            href="/admin"
            aria-label="Admin account portal"
            className="hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-amber-900/20 bg-white/85 text-[#1C1912] transition-colors hover:border-[#3A4F2B] hover:bg-[#EEF2E6] sm:inline-flex"
          >
            <User className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={openCart}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#3A4F2B]/30 bg-white px-2.5 py-2 text-sm font-semibold text-[#1C1912] shadow-xs transition-colors hover:border-[#24361A] hover:bg-[#EEF2E6] sm:gap-2 sm:px-3.5"
            aria-label={`Open shopping cart, ${totalCount} items`}
          >
            <ShoppingCart className="h-4 w-4 text-[#3A4F2B]" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#24361A] px-1.5 font-mono text-xs font-bold text-[#F4C531]">
              {totalCount}
            </span>
          </button>

          <button
            type="button"
            onClick={openMobileNav}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-amber-900/20 bg-white/85 text-[#1C1912] lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Native modal navigation drawer for mobile */}
      <dialog
        ref={mobileDialogRef}
        aria-labelledby="mobile-nav-title"
        className="mobile-nav-dialog"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        <div className="flex h-full flex-col bg-[#FAF6EC] p-6 text-[#1C1912]">
          <div className="flex items-center justify-between border-b border-amber-900/15 pb-4">
            <h1 id="mobile-nav-title" className="font-serif text-xl font-bold">
              Sona Sarson
            </h1>
            <button
              type="button"
              onClick={closeMobileNav}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-amber-900/20"
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMobileNav}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-[48px] items-center rounded-xl px-4 text-base font-medium ${
                    active
                      ? "bg-[#24361A] text-[#FAF6EC]"
                      : "text-[#3F3729] hover:bg-amber-900/10"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/cart"
              onClick={closeMobileNav}
              className="flex min-h-[48px] items-center rounded-xl px-4 text-base font-medium text-[#3F3729] hover:bg-amber-900/10"
            >
              Shopping Cart ({totalCount})
            </Link>
            <Link
              href="/admin"
              onClick={closeMobileNav}
              className="flex min-h-[48px] items-center rounded-xl px-4 text-base font-medium text-[#3F3729] hover:bg-amber-900/10"
            >
              Admin Portal
            </Link>
          </nav>

          <div className="mt-auto rounded-2xl border border-amber-900/15 bg-[#F2E9D5] p-4 text-xs text-[#4B4333]">
            <p className="font-semibold text-[#1C1912]">Sona Sarson Millhouse</p>
            <p className="mt-1">Cash on Delivery available · Track orders anytime with your Order ID.</p>
          </div>
        </div>
      </dialog>
    </header>
  );
}
