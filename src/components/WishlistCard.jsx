import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  resolveWishlistImagePath,
  getWishlistFallbackImage,
} from '../utils/wishlist';
import { resolveAssetUrl } from '../utils/assets';

export default function WishlistCard({ item, onRemove }) {
  const [hasErrored, setHasErrored] = useState(false);
  const location = useLocation();

  const resolvedImg = resolveWishlistImagePath(
    item.image,
    item.category,
    item.name,
    location.pathname
  );
  const fallbackImg = getWishlistFallbackImage(item.image, item.category);
  const imgSrc = resolveAssetUrl(hasErrored ? fallbackImg : resolvedImg);

  let catText = item.category || 'Women';
  if (!catText.toUpperCase().includes('COLLECTION')) {
    catText = catText + ' Collection';
  }

  return (
    <div className="wishlist-card">
      <img
        src={imgSrc}
        alt={item.name}
        onError={() => {
          if (!hasErrored) {
            setHasErrored(true);
          }
        }}
      />
      <div className="wishlist-info">
        <h3>{item.name}</h3>
        <p>{catText}</p>
        <button className="remove-wishlist" onClick={() => onRemove(item.id)}>
          Remove ♡
        </button>
      </div>
    </div>
  );
}
