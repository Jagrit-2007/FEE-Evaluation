import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../hooks/useWishlist';
import WishlistCard from '../components/WishlistCard';
import RecentlyViewedSection from '../components/RecentlyViewedSection';

export default function WishlistPage() {
  const { wishlistItems, removeFromWishlist } = useWishlist();

  return (
    <Fragment>
      <main className="wishlist-page container">
        <h1 className="serif">My Curated Wishlist</h1>
        <p className="wishlist-subtitle">
          Your personally saved looks and silhouettes, gathered in one atelier
          sanctuary.{' '}
          <Link
            to="#recently-viewed"
            style={{
              display: 'inline-block',
              marginLeft: '8px',
              color: 'var(--rose)',
              fontSize: '13px',
              textDecoration: 'underline',
            }}
            onClick={() =>
              document
                .getElementById('recently-viewed')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            Jump to Recently Viewed &darr;
          </Link>
        </p>

        <div id="wishlist-items" className="wishlist-grid">
          {wishlistItems.length === 0 ? (
            <div
              className="empty-wishlist"
              style={{
                gridColumn: '1 / -1',
                textAlign: 'center',
                padding: '60px 20px',
              }}
            >
              <h2
                style={{
                  fontSize: '2.5rem',
                  color: 'var(--rose)',
                  marginBottom: '10px',
                }}
              >
                Your wishlist is empty ♡
              </h2>
              <p
                style={{
                  color: 'var(--plum-soft)',
                  marginBottom: '24px',
                  fontSize: '1.05rem',
                }}
              >
                Explore curated looks and tap the heart on any outfit to save
                your favorites.
              </p>
              <div>
                <Link
                  to="/men/men.html"
                  style={{
                    color: 'var(--plum)',
                    borderBottom: '1px solid var(--rose)',
                    paddingBottom: '4px',
                    marginRight: '20px',
                    fontWeight: 500,
                  }}
                >
                  Explore Men&apos;s Edit &rarr;
                </Link>{' '}
                <Link
                  to="/women/index.html"
                  style={{
                    color: 'var(--plum)',
                    borderBottom: '1px solid var(--rose)',
                    paddingBottom: '4px',
                    fontWeight: 500,
                  }}
                >
                  Explore Women&apos;s Edit &rarr;
                </Link>
              </div>
            </div>
          ) : (
            wishlistItems.map((item) => (
              <WishlistCard
                key={item.id}
                item={item}
                onRemove={removeFromWishlist}
              />
            ))
          )}
        </div>
      </main>

      <RecentlyViewedSection
        heading="Recently Explored"
        subheading="Silhouettes and edits you've recently viewed across the collections"
      />
    </Fragment>
  );
}
