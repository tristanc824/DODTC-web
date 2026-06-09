"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import type { Course } from "@/data/courses";

interface CartItem {
  slug: string;
  title: string;
  price: number;
  image: string;
}

interface CartContextValue {
  items: CartItem[];
  addItem: (course: Course) => void;
  removeItem: (slug: string) => void;
  clearCart: () => void;
  count: number;
}

const CartContext = createContext<CartContextValue>({
  items: [],
  addItem: () => {},
  removeItem: () => {},
  clearCart: () => {},
  count: 0,
});

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("dodtc-cart");
      if (stored) setItems(JSON.parse(stored));
    } catch {}
  }, []);

  const persist = (next: CartItem[]) => {
    setItems(next);
    localStorage.setItem("dodtc-cart", JSON.stringify(next));
  };

  const addItem = useCallback((course: Course) => {
    if (!course.price) return;
    setItems((prev) => {
      if (prev.some((i) => i.slug === course.slug)) return prev;
      const next = [...prev, { slug: course.slug, title: course.title, price: course.price!, image: course.image }];
      localStorage.setItem("dodtc-cart", JSON.stringify(next));
      return next;
    });
  }, []);

  const removeItem = useCallback((slug: string) => {
    setItems((prev) => {
      const next = prev.filter((i) => i.slug !== slug);
      localStorage.setItem("dodtc-cart", JSON.stringify(next));
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    persist([]);
  }, []);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, clearCart, count: items.length }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
