import { useState, useCallback } from 'react';
import { RecentlyViewedContext } from './RecentlyViewedContext';
import {
  RECENT_KEY,
  getRecentlyViewed,
  saveRecentlyViewed,
} from '../utils/recentlyViewed';
import { useToast } from '../hooks/useToast';

export function RecentlyViewedProvider({ children }) {
  const [recentItems, setRecentItems] = useState(() => getRecentlyViewed());
  const { showToast } = useToast();

  const refreshRecentlyViewed = useCallback(() => {
    setRecentItems(getRecentlyViewed());
  }, []);

  const addRecentlyViewed = useCallback((item) => {
    if (!item || !item.name) return;

    const items = getRecentlyViewed();
    const filtered = items.filter(
      (i) => i.id !== item.id && i.name !== item.name
    );

    filtered.unshift({
      id: item.id || 'recent-' + Date.now(),
      name: item.name,
      category: item.category || 'Curated Look',
      image: item.image,
      url: item.url || '#',
      timestamp: Date.now(),
    });

    const capped = filtered.slice(0, 8);
    saveRecentlyViewed(capped);
    setRecentItems(capped);
  }, []);

  const clearRecentlyViewed = useCallback(() => {
    localStorage.setItem(RECENT_KEY, JSON.stringify([]));
    setRecentItems([]);
    showToast('Recently viewed history cleared.', '✦');
  }, [showToast]);

  return (
    <RecentlyViewedContext.Provider
      value={{
        recentItems,
        refreshRecentlyViewed,
        addRecentlyViewed,
        clearRecentlyViewed,
      }}
    >
      {children}
    </RecentlyViewedContext.Provider>
  );
}
