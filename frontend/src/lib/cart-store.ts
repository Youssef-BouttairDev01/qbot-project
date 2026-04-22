import { useState, useCallback } from "react";

export interface CartItem {
  id: string; // slug
  name: string;
  price: number;
  image: string;
  quantity: number;
}

let cartItems: CartItem[] = [];
let listeners: (() => void)[] = [];

function notify() {
  listeners.forEach((l) => l());
}

export function addToCart(item: Omit<CartItem, "quantity">): { success: boolean; message?: string } {
  const existing = cartItems.find((i) => i.id === item.id);
  if (existing) {
    cartItems = cartItems.map((i) =>
      i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
    );
  } else {
    cartItems = [...cartItems, { ...item, quantity: 1 }];
  }
  notify();
  return { success: true };
}

export function removeFromCart(id: string) {
  cartItems = cartItems.filter((i) => i.id !== id);
  notify();
}

export function updateQuantity(id: string, quantity: number): { success: boolean; message?: string } {
  if (quantity <= 0) {
    removeFromCart(id);
    return { success: true };
  }
  cartItems = cartItems.map((i) => (i.id === id ? { ...i, quantity } : i));
  notify();
  return { success: true };
}

export function clearCart() {
  cartItems = [];
  notify();
}

export function getCartItems(): CartItem[] {
  return cartItems;
}

export function getCartTotal(): number {
  return cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
}

export function getCartCount(): number {
  return cartItems.reduce((sum, i) => sum + i.quantity, 0);
}

const TAX_RATE = 0.08;

export function getCartTax(): number {
  return Math.round(getCartTotal() * TAX_RATE * 100) / 100;
}

export function getCartGrandTotal(): number {
  return getCartTotal() + getCartTax();
}

export function useCart() {
  const [, setTick] = useState(0);

  const subscribe = useCallback(() => {
    const listener = () => setTick((t) => t + 1);
    listeners.push(listener);
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  }, []);

  useState(() => {
    const unsub = subscribe();
    return unsub;
  });

  return {
    items: getCartItems(),
    total: getCartTotal(),
    tax: getCartTax(),
    grandTotal: getCartGrandTotal(),
    count: getCartCount(),
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  };
}