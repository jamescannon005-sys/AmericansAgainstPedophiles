'use client';

import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { CartItem, CartState, Product } from '@/types';
import { getCartItemKey } from '@/lib/utils';

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; size: string; color: string; quantity: number } }
  | { type: 'REMOVE_ITEM'; payload: { cartKey: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { cartKey: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'OPEN_CART' }
  | { type: 'CLOSE_CART' }
  | { type: 'HYDRATE'; payload: CartItem[] };

interface CartContextValue extends CartState {
  addItem: (product: Product, size: string, color: string, quantity?: number) => void;
  removeItem: (cartKey: string) => void;
  updateQuantity: (cartKey: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  itemCount: number;
  subtotal: number;
}

const CartContext = createContext<CartContextValue | null>(null);

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, size, color, quantity } = action.payload;
      const cartKey = getCartItemKey(product.id, size, color);
      const existing = state.items.find((i) => i.cartKey === cartKey);

      if (existing) {
        return {
          ...state,
          isOpen: true,
          items: state.items.map((i) =>
            i.cartKey === cartKey ? { ...i, quantity: i.quantity + quantity } : i
          ),
        };
      }
      return {
        ...state,
        isOpen: true,
        items: [...state.items, { product, size, color, quantity, cartKey }],
      };
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter((i) => i.cartKey !== action.payload.cartKey) };

    case 'UPDATE_QUANTITY': {
      const { cartKey, quantity } = action.payload;
      if (quantity <= 0) {
        return { ...state, items: state.items.filter((i) => i.cartKey !== cartKey) };
      }
      return {
        ...state,
        items: state.items.map((i) => (i.cartKey === cartKey ? { ...i, quantity } : i)),
      };
    }
    case 'CLEAR_CART':
      return { ...state, items: [] };

    case 'OPEN_CART':
      return { ...state, isOpen: true };

    case 'CLOSE_CART':
      return { ...state, isOpen: false };

    case 'HYDRATE':
      return { ...state, items: action.payload };

    default:
      return state;
  }
}

const STORAGE_KEY = 'sentinel-cart';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], isOpen: false });

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const items: CartItem[] = JSON.parse(stored);
        dispatch({ type: 'HYDRATE', payload: items });
      }
    } catch {
      // corrupted storage — ignore
    }
  }, []);

  // Persist to localStorage on change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
  }, [state.items]);

  const addItem = useCallback(
    (product: Product, size: string, color: string, quantity = 1) =>
      dispatch({ type: 'ADD_ITEM', payload: { product, size, color, quantity } }),
    []
  );
  const removeItem = useCallback(
    (cartKey: string) => dispatch({ type: 'REMOVE_ITEM', payload: { cartKey } }),
    []
  );
  const updateQuantity = useCallback(
    (cartKey: string, quantity: number) =>
      dispatch({ type: 'UPDATE_QUANTITY', payload: { cartKey, quantity } }),
    []
  );
  const clearCart = useCallback(() => dispatch({ type: 'CLEAR_CART' }), []);
  const openCart = useCallback(() => dispatch({ type: 'OPEN_CART' }), []);
  const closeCart = useCallback(() => dispatch({ type: 'CLOSE_CART' }), []);

  const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = parseFloat(
    state.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0).toFixed(2)
  );

  return (
    <CartContext.Provider
      value={{ ...state, addItem, removeItem, updateQuantity, clearCart, openCart, closeCart, itemCount, subtotal }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
