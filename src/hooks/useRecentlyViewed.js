import { useContext } from 'react';
import { RecentlyViewedContext } from '../context/RecentlyViewedContext';

export function useRecentlyViewed() {
  return useContext(RecentlyViewedContext);
}
