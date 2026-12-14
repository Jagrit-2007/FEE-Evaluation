import { useState, useCallback } from 'react';
import { WishlistContext } from './WishlistContext';
import {
  getWishlist,
  saveWishlist,
  resolveWishlistImagePath,
} from '../utils/wishlist';
import { useToast } from '../hooks/useToast';

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState(() => getWishlist());
  const { showToast } = useToast();

  const refreshWishlist = useCallback((pathname = '') => {
    setWishlistItems(getWishlist(pathname));
  }, []);

  const isWishlisted = useCallback(
    (id, name) => {
      return wishlistItems.some(
        (item) => item.id === id || (name && item.name === name)
      );
    },
    [wishlistItems]
  );

  const toggleWishlist = useCallback(
    ({ id, name, image, category, pathname = '/' }) => {
      const items = [...getWishlist(pathname)];
      const normalizedPath = pathname.replace(/\\/g, '/');
      const uniqueId = id || `${normalizedPath}|${name}`;

      const existingIndex = items.findIndex(
        (item) =>
          item.id === uniqueId ||
          (item.name === name && item.category === category)
      );

      if (existingIndex !== -1) {
        items.splice(existingIndex, 1);
        showToast(`Removed "${name}" from wishlist.`, '♡');
      } else {
        const normalizedImage = resolveWishlistImagePath(
          image,
          category,
          name,
          pathname
        );
        items.push({
          id: uniqueId,
          name,
          image: normalizedImage,
          category,
        });
        showToast(`Added "${name}" to wishlist.`, '♥');
      }

      saveWishlist(items);
      setWishlistItems(items);
    },
    [showToast]
  );

  const removeFromWishlist = useCallback(
    (id) => {
      const items = getWishlist().filter((item) => item.id !== id);
      saveWishlist(items);
      setWishlistItems(items);
      showToast('Item removed from wishlist.', '♡');
    },
    [showToast]
  );

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        wishlistCount: wishlistItems.length,
        refreshWishlist,
        isWishlisted,
        toggleWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}
