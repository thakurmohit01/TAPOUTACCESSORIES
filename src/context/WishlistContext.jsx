import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { products } from '../data/products';
import { useToast } from './ToastContext';

const WISHLIST_STORAGE_KEY = 'tapout_access_wishlist_v1';

const WishlistContext = createContext(null);

function loadInitialWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return { ids: [] };
    const parsed = JSON.parse(raw);
    return { ids: Array.isArray(parsed.ids) ? parsed.ids : [] };
  } catch {
    return { ids: [] };
  }
}

function wishlistReducer(state, action) {
  switch (action.type) {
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
  const [state, dispatch] = useReducer(wishlistReducer, undefined, loadInitialWishlist);
  const { addToast } = useToast();

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(state));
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
