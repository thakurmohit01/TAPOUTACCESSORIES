import { createContext, useContext, useEffect, useMemo, useReducer, useRef } from 'react';
import { products } from '../data/products';
import { useToast } from './ToastContext';

const WISHLIST_STORAGE_KEY = 'tapout_access_wishlist_v1';
const EMPTY_WISHLIST = { ids: [] };

const WishlistContext = createContext(null);

function loadStoredWishlist() {
  if (typeof window === 'undefined') return EMPTY_WISHLIST;
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return EMPTY_WISHLIST;
    const parsed = JSON.parse(raw);
    return { ids: Array.isArray(parsed.ids) ? parsed.ids : [] };
  } catch {
    return EMPTY_WISHLIST;
  }
}

function wishlistReducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return action.payload;
    case 'TOGGLE_ITEM': {
      const id = action.payload;
      const exists = state.ids.includes(id);
      return {
        ids: exists ? state.ids.filter((item) => item !== id) : [...state.ids, id],
      };
    }
    case 'REMOVE_ITEM': {
      return {
        ids: state.ids.filter((id) => id !== action.payload),
      };
    }
    case 'CLEAR_WISHLIST': {
      return { ids: [] };
    }
    default:
      return state;
  }
}

export function WishlistProvider({ children }) {
  const [state, dispatch] = useReducer(wishlistReducer, EMPTY_WISHLIST);
  const hasHydrated = useRef(false);
  const { addToast } = useToast();

  useEffect(() => {
    const stored = loadStoredWishlist();
    if (stored.ids.length > 0) {
      dispatch({ type: 'HYDRATE', payload: stored });
    }
    hasHydrated.current = true;
  }, []);

  useEffect(() => {
    if (!hasHydrated.current) return;
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const isInWishlist = (productId) => state.ids.includes(productId);

  const toggleWishlist = (product) => {
    const exists = state.ids.includes(product.id);
    dispatch({ type: 'TOGGLE_ITEM', payload: product.id });
    if (exists) {
      addToast(`Removed ${product.name} from wishlist`, 'info');
    } else {
      addToast(`Saved ${product.name} to wishlist`);
    }
  };

  const removeFromWishlist = (productId, name) => {
    dispatch({ type: 'REMOVE_ITEM', payload: productId });
    if (name) {
      addToast(`Removed ${name} from wishlist`, 'info');
    }
  };

  const clearWishlist = () => {
    dispatch({ type: 'CLEAR_WISHLIST' });
    addToast('Wishlist cleared', 'info');
  };

  const wishlistItems = useMemo(
    () => products.filter((p) => state.ids.includes(p.id)),
    [state.ids]
  );

  return (
    <WishlistContext.Provider
      value={{
        wishlistIds: state.ids,
        wishlistItems,
        wishlistCount: wishlistItems.length,
        isInWishlist,
        toggleWishlist,
        removeFromWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}
