import { createContext, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { useToast } from './ToastContext';

const CART_STORAGE_KEY = 'tapout_access_cart_v1';
const FREE_SHIPPING_THRESHOLD = 1999;
const STANDARD_SHIPPING_FEE = 99;
const VALID_COUPON = { code: 'TAPOUT10', percent: 10 };
const EMPTY_CART = { items: [], coupon: null };

const CartContext = createContext(null);

function loadStoredCart() {
  if (typeof window === 'undefined') return EMPTY_CART;
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return EMPTY_CART;
    const parsed = JSON.parse(raw);
    return {
      items: Array.isArray(parsed.items) ? parsed.items : [],
      coupon: parsed.coupon || null,
    };
  } catch {
    return EMPTY_CART;
  }
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return action.payload;

    case 'ADD_ITEM': {
      const { product, selectedOption, quantity } = action.payload;
      const optionValue = selectedOption || product.options?.values?.[0] || 'Standard';
      const itemKey = `${product.id}__${optionValue}`;

      const existingIndex = state.items.findIndex((item) => item.key === itemKey);
      if (existingIndex > -1) {
        const updatedItems = state.items.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: Math.min(item.quantity + quantity, 10) }
            : item
        );
        return { ...state, items: updatedItems };
      }

      const newItem = {
        key: itemKey,
        id: product.id,
        slug: product.slug,
        name: product.name,
        category: product.category,
        price: product.price,
        comparePrice: product.comparePrice,
        image: product.images[0],
        optionLabel: product.options?.label || 'Option',
        selectedOption: optionValue,
        quantity: Math.min(Math.max(1, quantity), 10),
      };

      return { ...state, items: [...state.items, newItem] };
    }

    case 'UPDATE_QUANTITY': {
      const { key, quantity } = action.payload;
      if (quantity <= 0) {
        return { ...state, items: state.items.filter((item) => item.key !== key) };
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.key === key ? { ...item, quantity: Math.min(quantity, 10) } : item
        ),
      };
    }

    case 'REMOVE_ITEM': {
      return {
        ...state,
        items: state.items.filter((item) => item.key !== action.payload),
      };
    }

    case 'APPLY_COUPON': {
      return { ...state, coupon: action.payload };
    }

    case 'REMOVE_COUPON': {
      return { ...state, coupon: null };
    }

    case 'CLEAR_CART': {
      return { items: [], coupon: null };
    }

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, EMPTY_CART);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const hasHydrated = useRef(false);
  const { addToast } = useToast();

  // Hydrate persisted cart after mount to prevent SSR/prerender hydration mismatch
  useEffect(() => {
    const stored = loadStoredCart();
    if (stored.items.length > 0 || stored.coupon) {
      dispatch({ type: 'HYDRATE', payload: stored });
    }
    hasHydrated.current = true;
  }, []);

  // Persist cart state in localStorage
  useEffect(() => {
    if (!hasHydrated.current) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues silently
    }
  }, [state]);

  const addToCart = (product, selectedOption, quantity = 1, options = { openDrawer: true }) => {
    if (!product.inStock) {
      addToast(`${product.name} is currently out of stock.`, 'error');
      return;
    }
    const chosen = selectedOption || product.options?.values?.[0] || 'Standard';
    dispatch({
      type: 'ADD_ITEM',
      payload: { product, selectedOption: chosen, quantity },
    });
    addToast(`Added ${product.name} (${chosen}) to bag`);
    if (options.openDrawer) {
      setIsCartOpen(true);
    }
  };

  const updateQuantity = (key, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { key, quantity } });
  };

  const removeFromCart = (key, itemName) => {
    dispatch({ type: 'REMOVE_ITEM', payload: key });
    if (itemName) {
      addToast(`Removed ${itemName} from bag`, 'info');
    }
  };

  const applyCoupon = (rawCode) => {
    const normalized = (rawCode || '').trim().toUpperCase();
    if (!normalized) {
      return { ok: false, message: 'Enter a promo code first.' };
    }
    if (normalized === VALID_COUPON.code) {
      dispatch({ type: 'APPLY_COUPON', payload: VALID_COUPON });
      addToast(`Coupon ${VALID_COUPON.code} applied — 10% OFF`);
      return { ok: true, message: '10% discount applied.' };
    }
    return { ok: false, message: 'Invalid promo code. Try TAPOUT10 for 10% off.' };
  };

  const removeCoupon = () => {
    dispatch({ type: 'REMOVE_COUPON' });
    addToast('Promo code removed', 'info');
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const summary = useMemo(() => {
    const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const discountAmount = state.coupon
      ? Math.round((subtotal * state.coupon.percent) / 100)
      : 0;
    const discountedSubtotal = Math.max(0, subtotal - discountAmount);
    const shippingCost =
      state.items.length === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD
        ? 0
        : STANDARD_SHIPPING_FEE;
    const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - discountedSubtotal);
    const grandTotal = discountedSubtotal + shippingCost;

    return {
      totalItems,
      subtotal,
      discountAmount,
      shippingCost,
      amountToFreeShipping,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      grandTotal,
    };
  }, [state.items, state.coupon]);

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        coupon: state.coupon,
        ...summary,
        isCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        isSearchOpen,
        openSearch: () => setIsSearchOpen(true),
        closeSearch: () => setIsSearchOpen(false),
        addToCart,
        updateQuantity,
        removeFromCart,
        applyCoupon,
        removeCoupon,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
