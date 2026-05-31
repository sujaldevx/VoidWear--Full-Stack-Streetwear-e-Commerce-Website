'use client';
import { createContext, useContext, useEffect, useReducer, ReactNode } from 'react';
import { CartItem } from '@/types';

// ─── State ────────────────────────────────────────────────────────────────────
interface CartState { items: CartItem[] }

type Action =
  | { type: 'ADD_ITEM';    payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: { productId: string; size: string } }
  | { type: 'UPDATE_QTY';  payload: { productId: string; size: string; quantity: number } }
  | { type: 'CLEAR' }
  | { type: 'HYDRATE';     payload: CartItem[] };

function reducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case 'HYDRATE':
      return { items: action.payload };

    case 'ADD_ITEM': {
      const key = (i: CartItem) => `${i.productId}__${i.size}`;
      const exists = state.items.find(i => key(i) === key(action.payload));
      if (exists) {
        return {
          items: state.items.map(i =>
            key(i) === key(action.payload)
              ? { ...i, quantity: i.quantity + action.payload.quantity }
              : i
          ),
        };
      }
      return { items: [...state.items, action.payload] };
    }

    case 'REMOVE_ITEM':
      return {
        items: state.items.filter(
          i => !(i.productId === action.payload.productId && i.size === action.payload.size)
        ),
      };

    case 'UPDATE_QTY':
      if (action.payload.quantity < 1) {
        return {
          items: state.items.filter(
            i => !(i.productId === action.payload.productId && i.size === action.payload.size)
          ),
        };
      }
      return {
        items: state.items.map(i =>
          i.productId === action.payload.productId && i.size === action.payload.size
            ? { ...i, quantity: action.payload.quantity }
            : i
        ),
      };

    case 'CLEAR':
      return { items: [] };

    default:
      return state;
  }
}

// ─── Context ─────────────────────────────────────────────────────────────────
interface CartContext extends CartState {
  addItem:    (item: CartItem) => void;
  removeItem: (productId: string, size: string) => void;
  updateQty:  (productId: string, size: string, quantity: number) => void;
  clearCart:  () => void;
  totalItems: number;
  totalPrice: number;
}

const Ctx = createContext<CartContext | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [] });

  // Hydrate from localStorage once on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem('voidwear_cart');
      if (raw) dispatch({ type: 'HYDRATE', payload: JSON.parse(raw) });
    } catch {}
  }, []);

  // Persist on every change
  useEffect(() => {
    localStorage.setItem('voidwear_cart', JSON.stringify(state.items));
  }, [state.items]);

  const totalItems = state.items.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = state.items.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <Ctx.Provider value={{
      ...state,
      addItem:    p => dispatch({ type: 'ADD_ITEM', payload: p }),
      removeItem: (pid, sz) => dispatch({ type: 'REMOVE_ITEM', payload: { productId: pid, size: sz } }),
      updateQty:  (pid, sz, qty) => dispatch({ type: 'UPDATE_QTY', payload: { productId: pid, size: sz, quantity: qty } }),
      clearCart:  () => dispatch({ type: 'CLEAR' }),
      totalItems,
      totalPrice,
    }}>
      {children}
    </Ctx.Provider>
  );
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
