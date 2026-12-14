import { useLocation } from 'react-router-dom';
import { useWishlist } from '../hooks/useWishlist';

export default function WishlistButton({ id, name, image, category, title }) {
  const location = useLocation();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const saved = isWishlisted(id, name);

  return (
    <button
      className={`wishlist-btn${saved ? ' active is-saved' : ''}`}
      title={title}
      onClick={(e) => {
        e.stopPropagation();
        toggleWishlist({
          id,
          name,
          image,
          category,
          pathname: location.pathname,
        });
      }}
    >
      {saved ? '♥' : '♡'}
    </button>
  );
}
