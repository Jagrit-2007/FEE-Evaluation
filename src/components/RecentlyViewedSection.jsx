import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';
import { resolveAssetUrl } from '../utils/assets';
import { resolveRoutePath } from '../utils/paths';
import WishlistButton from './WishlistButton';

export default function RecentlyViewedSection({
  heading = 'Recently Viewed',
  subheading = "Curated pieces and silhouettes you've recently explored",
}) {
  const { recentItems, refreshRecentlyViewed, clearRecentlyViewed } =
    useRecentlyViewed();

  useEffect(() => {
    refreshRecentlyViewed();
  }, [refreshRecentlyViewed]);

  return (
    <section id="recently-viewed" className="recently-viewed-section">
      <div className="container">
        <div className="recently-viewed-header">
          <div className="recently-viewed-header-left">
            <h2 className="serif">{heading}</h2>
            <p>{subheading}</p>
          </div>
          <button
            id="btnClearRecent"
            className="btn-clear-recent"
            onClick={clearRecentlyViewed}
            style={{
              display: recentItems.length === 0 ? 'none' : 'inline-block',
            }}
          >
            Clear History
          </button>
        </div>

        <div id="recently-viewed-container">
          {recentItems.length === 0 ? (
            <div className="recently-viewed-empty">
              <p>
                No recently viewed outfits yet. Explore our curated collections
                to build your browsing history.
              </p>
              <div className="recently-viewed-empty-links">
                <Link to="/men/men.html">Explore Men&apos;s Edit &rarr;</Link>
                <Link to="/women/index.html">
                  Explore Women&apos;s Edit &rarr;
                </Link>
              </div>
            </div>
          ) : (
            <div className="recently-grid">
              {recentItems.map((item) => {
                const resolvedImg = resolveAssetUrl(item.image);
                const resolvedUrl = resolveRoutePath(item.url);

                return (
                  <div className="recent-card" key={item.id}>
                    <div className="recent-img-wrap">
                      <Link to={resolvedUrl}>
                        <img
                          src={resolvedImg}
                          alt={item.name}
                          loading="lazy"
                        />
                      </Link>
                      <WishlistButton
                        id={item.id}
                        name={item.name}
                        image={item.image}
                        category={item.category}
                        title="Save to Wishlist"
                      />
                    </div>
                    <div className="recent-info">
                      <span className="recent-tag">{item.category}</span>
                      <h4 className="serif">
                        <Link to={resolvedUrl}>{item.name}</Link>
                      </h4>
                      <Link to={resolvedUrl} className="recent-link">
                        View Look &rarr;
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
