"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingCart, Trash2, Truck, X } from "lucide-react";
import { useCart } from "./CartContext";

const FREE_SHIPPING_THRESHOLD = 1200;

export function CartDrawerDialog() {
  const {
    items,
    totalCount,
    subtotalInr,
    lastAddedName,
    updateQty,
    removeItem,
    closeCart,
    dialogRef,
  } = useCart();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
    };
    dialog.addEventListener("close", handleClose);

    // Light-dismiss fallback for browsers without native closedby="any"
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

    const handlePointerDown = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype)) {
        pressedOutside = isOutside(e);
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype) && pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, [dialogRef]);

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotalInr);
  const shippingProgress = Math.min(100, Math.round((subtotalInr / FREE_SHIPPING_THRESHOLD) * 100));
  const shippingFee = subtotalInr === 0 || remainingForFreeShipping === 0 ? 0 : 90;
  const grandTotal = subtotalInr + shippingFee;

  return (
    <dialog
      ref={dialogRef}
      id="cart-drawer-dialog"
      aria-labelledby="cart-dialog-title"
      className="cart-drawer-dialog"
      {...({ closedby: "any" } as Record<string, string>)}
    >
      <div className="flex h-full flex-col bg-[#FAF6EC] text-[#1C1912]">
        <header className="flex items-center justify-between border-b border-amber-900/15 px-6 py-5">
          <div className="flex items-center gap-3">
            <ShoppingCart className="h-5 w-5 text-[#3A4F2B]" aria-hidden="true" />
            <h1 id="cart-dialog-title" className="font-serif text-xl font-semibold">
              Your Cart ({totalCount})
            </h1>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-amber-900/20 bg-white/70 text-[#1C1912] transition-colors hover:bg-amber-900/10"
            aria-label="Close pantry crate"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </header>

        <div className="sr-only" role="status" aria-live="polite">
          {lastAddedName ? `Added ${lastAddedName} to your pantry crate.` : ""}
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 [overscroll-behavior:contain]">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#3A4F2B]/10 text-[#3A4F2B]">
                <ShoppingCart className="h-7 w-7" aria-hidden="true" />
              </div>
              <p className="font-serif text-lg font-medium">Your cart is currently empty</p>
              <p className="mt-1 max-w-xs text-sm text-[#5D5342]">
                Add single-origin Kali Sarson, golden Pili Sarson, or a millhouse tin to prepare your dispatch.
              </p>
              <Link
                href="/products"
                onClick={closeCart}
                className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#B85D19] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#964912]"
              >
                Browse Harvest Oils
              </Link>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Shipping meter */}
              <div className="rounded-xl border border-amber-900/15 bg-[#F3EBD8] p-3.5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#4B4333]">
                  <Truck className="h-4 w-4 text-[#B85D19]" aria-hidden="true" />
                  {remainingForFreeShipping === 0 ? (
                    <span>Unlocked complimentary insulated glass shipping!</span>
                  ) : (
                    <span>
                      Add <strong>₹{remainingForFreeShipping.toLocaleString("en-IN")}</strong> more for free mill-direct shipping
                    </span>
                  )}
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-amber-950/10">
                  <div
                    className="h-full rounded-full bg-[#B85D19] transition-[inline-size] duration-300"
                    style={{ inlineSize: `${shippingProgress}%` }}
                  />
                </div>
              </div>

              <ul className="divide-y divide-amber-900/10">
                {items.map((item) => (
                  <li key={item.sku} className="flex items-start justify-between gap-3 py-4">
                    <Image
                      src={item.imagePath || "/images/mustard-oil.svg"}
                      alt={item.name}
                      width={56}
                      height={56}
                      className="h-14 w-14 shrink-0 rounded-xl border border-amber-900/15 bg-[#F5EDD9] object-contain p-1"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-base font-semibold text-[#1C1912]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#5D5342]">
                        {item.size} · ₹{item.priceInr.toLocaleString("en-IN")} each
                      </p>
                      <div className="mt-3 flex items-center gap-2">
                        <div className="inline-flex items-center rounded-full border border-amber-900/20 bg-white">
                          <button
                            type="button"
                            onClick={() => updateQty(item.sku, -1)}
                            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-l-full text-[#1C1912] hover:bg-amber-900/5"
                            aria-label={`Decrease quantity of ${item.name}`}
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="min-w-[2ch] px-1 text-center font-mono text-sm font-medium">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.sku, 1)}
                            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-r-full text-[#1C1912] hover:bg-amber-900/5"
                            aria-label={`Increase quantity of ${item.name}`}
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.sku)}
                          className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full text-[#6B5D4A] hover:bg-red-50 hover:text-red-700"
                          aria-label={`Remove ${item.name} from crate`}
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <p className="font-mono text-sm font-semibold text-[#1C1912]">
                      ₹{(item.priceInr * item.qty).toLocaleString("en-IN")}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <footer className="border-t border-amber-900/15 bg-[#F4ECD8] px-6 py-5">
            <dl className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#5D5342]">
                <dt>Subtotal</dt>
                <dd className="font-mono">₹{subtotalInr.toLocaleString("en-IN")}</dd>
              </div>
              <div className="flex justify-between text-[#5D5342]">
                <dt>Insulated Shipping</dt>
                <dd className="font-mono">{shippingFee === 0 ? "Free" : `₹${shippingFee}`}</dd>
              </div>
              <div className="flex justify-between border-t border-amber-900/10 pt-2 text-base font-semibold text-[#1C1912]">
                <dt>Estimated Total</dt>
                <dd className="font-mono">₹{grandTotal.toLocaleString("en-IN")}</dd>
              </div>
            </dl>
            <div className="mt-4 grid gap-2.5">
              <Link
                href="/cart"
                onClick={closeCart}
                className="flex min-h-[46px] w-full items-center justify-center rounded-full border border-[#3A4F2B] bg-[#EEF2E6] px-6 text-sm font-semibold text-[#24361A] transition-colors hover:bg-[#3A4F2B] hover:text-white"
              >
                View Full Cart Page
              </Link>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#24361A] px-6 text-sm font-semibold text-[#FAF6EC] transition-colors hover:bg-[#3A4F2B]"
              >
                Proceed to Checkout · ₹{grandTotal.toLocaleString("en-IN")}
              </Link>
            </div>
          </footer>
        )}
      </div>
    </dialog>
  );
}
