export const WISHLIST_KEY = 'elossence_wishlist';

const ROOT_IMAGES = [
  'backImageMen.jpeg',
  'cash,mereOvercoatMen.jpeg',
  'ivoryWomen.jpeg',
  'noirWomen.jpeg',
  'onyxMen.jpeg',
  'pleatedtrousersMen.jpeg',
  'ribbedMockWOmen.jpeg',
  'signatureMen.jpeg',
  'signinImage.jpeg',
  'toppick.jpeg',
  'wideLegWomen.jpeg',
];

export function resolveWishlistImagePath(image, category, name, currentPathname = '') {
  if (!image) return 'images/signatureMen.jpeg';

  if (image.includes('picsum.photos/seed/trad-0') || name === 'Silk saree + statement jewellery') {
    return 'women/images2/traditional1.jpeg';
  }
  if (image.includes('picsum.photos/seed/trad-1') || name === 'Anarkali suit + juttis') {
    return 'women/images2/traditional2.jpeg';
  }
  if (image.includes('picsum.photos/seed/trad-2') || name === 'Lehenga choli + potli bag') {
    return 'women/images2/traditional3.jpeg';
  }
  if (image.includes('picsum.photos/seed/trad-3') || name === 'Embroidered kurta + churidar') {
    return 'women/images2/traditional4.jpeg';
  }
  if (image.includes('picsum.photos/seed/trad-4') || name === 'Banarasi dupatta + fitted blouse') {
    return 'women/images2/traditional5.jpeg';
  }
  if (image.includes('picsum.photos/seed/trad-5') || name === 'Sharara set + oxidised jewellery') {
    return 'women/images2/traditional6.jpeg';
  }

  if (image.startsWith('http://') || image.startsWith('https://') || image.startsWith('data:')) {
    return image;
  }

  const clean = image.replace(/^\.\//, '').replace(/^\//, '');

  if (clean.startsWith('women/') || clean.startsWith('men/')) {
    return clean;
  }

  const filename = clean.split('/').pop();
  if (clean.startsWith('images/') && ROOT_IMAGES.includes(filename)) {
    return clean;
  }

  const cat = (category || '').toLowerCase();
  const normalizedPath = currentPathname.replace(/\\/g, '/');
  const isWomen = cat.includes('women') || normalizedPath.includes('/women/');
  const isMen = cat.includes('men') || normalizedPath.includes('/men/');

  if (isWomen) {
    return 'women/' + clean;
  }
  if (isMen) {
    return 'men/' + clean;
  }

  if (clean.startsWith('images2/') || clean.includes('streetwear') || clean.includes('casual')) {
    return 'women/' + clean;
  }

  return clean;
}

export function getWishlistFallbackImage(origImage, category) {
  const clean = (origImage || '').replace(/^\.\//, '').replace(/^\//, '');
  const cat = (category || '').toLowerCase();

  if (cat.includes('women') && !clean.startsWith('women/')) {
    return 'women/' + clean;
  }
  if (cat.includes('men') && !clean.startsWith('men/')) {
    return 'men/' + clean;
  }
  return 'images/signatureMen.jpeg';
}

export function getWishlist(currentPathname = '') {
  try {
    let items = JSON.parse(localStorage.getItem(WISHLIST_KEY)) || [];
    let updated = false;

    items = items.map((item) => {
      if (!item || !item.image) return item;
      const fixed = resolveWishlistImagePath(item.image, item.category, item.name, currentPathname);
      if (fixed !== item.image) {
        updated = true;
        return { ...item, image: fixed };
      }
      return item;
    });

    if (updated) {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(items));
    }
    return items;
  } catch {
    return [];
  }
}

export function saveWishlist(items) {
  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(items));
  } catch (e) {
    console.warn('Storage error on wishlist:', e);
  }
}
