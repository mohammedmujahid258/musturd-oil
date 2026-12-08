"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

export interface CartItem {
  sku: string;
  productId: string;
  name: string;
  size: string;
  priceInr: number;
  imagePath?: string;
  qty: number;
}

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  subtotalInr: number;
  isOpen: boolean;
  lastAddedName: string | null;
  addItem: (item: Omit<CartItem, "qty">, qty?: number) => void;
  updateQty: (sku: string, delta: number) => void;
  removeItem: (sku: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  dialogRef: React.RefObject<HTMLDialogElement | null>;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "sona-sarson-cart-v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [lastAddedName, setLastAddedName] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors
    }
  }, [items, hydrated]);

  const openCart = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      setIsOpen(true);
    }
  }, []);

  const closeCart = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
      setIsOpen(false);
    }
  }, []);

  const addItem = useCallback(
    (item: Omit<CartItem, "qty">, qty = 1) => {
      setItems((prev) => {
        const existing = prev.find((entry) => entry.sku === item.sku);
        if (existing) {
          return prev.map((entry) =>
            entry.sku === item.sku ? { ...entry, qty: entry.qty + qty } : entry
          );
        }
        return [...prev, { ...item, qty }];
      });
      setLastAddedName(`${item.name} (${item.size})`);
      openCart();
    },
    [openCart]
  );

  const updateQty = useCallback((sku: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((entry) =>
          entry.sku === sku ? { ...entry, qty: entry.qty + delta } : entry
        )
        .filter((entry) => entry.qty > 0)
    );
  }, []);

  const removeItem = useCallback((sku: string) => {
    setItems((prev) => prev.filter((entry) => entry.sku !== sku));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items]
  );

  const subtotalInr = useMemo(
    () => items.reduce((sum, item) => sum + item.priceInr * item.qty, 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalCount,
      subtotalInr,
      isOpen,
      lastAddedName,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      openCart,
      closeCart,
      dialogRef,
    }),
    [
      items,
      totalCount,
      subtotalInr,
      isOpen,
      lastAddedName,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      openCart,
      closeCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
