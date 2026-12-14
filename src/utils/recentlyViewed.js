export const RECENT_KEY = 'elossence_recently_viewed';

export function getRecentlyViewed() {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    if (!raw) {
      const now = Date.now();
      const defaultRecent = [
        {
          id: 'trend-noir',
          name: 'Noir Structured Blazer',
          category: 'Women · Formal',
          image: 'images/noirWomen.jpeg',
          url: 'women/formal.html',
          timestamp: now - 3000,
        },
        {
          id: 'men-casual',
          name: "Men's Casual Minimalist Ensemble",
          category: 'Men · Casual',
          image: 'men/images/casual fr.jpg',
          url: 'men/casual.html',
          timestamp: now - 2000,
        },
        {
          id: 'trend-organza',
          name: 'Organza Silk Wrap',
          category: 'Women · Traditional',
          image: 'images/ivoryWomen.jpeg',
          url: 'women/traditional.html',
          timestamp: now - 1000,
        },
        {
          id: 'trend-overcoat',
          name: 'Cashmere Monochrome Overcoat',
          category: 'Men · Formal',
          image: 'images/cash,mereOvercoatMen.jpeg',
          url: 'men/formal.html',
          timestamp: now,
        },
      ];
      localStorage.setItem(RECENT_KEY, JSON.stringify(defaultRecent));
      return defaultRecent;
    }
    return JSON.parse(raw) || [];
  } catch {
    return [];
  }
}

export function saveRecentlyViewed(items) {
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(items));
  } catch (e) {
    console.warn('Storage error on recently viewed:', e);
  }
}
