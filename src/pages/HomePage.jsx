import { Fragment } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import IntroOverlay from '../components/IntroOverlay';
import WishlistButton from '../components/WishlistButton';
import RecentlyViewedSection from '../components/RecentlyViewedSection';
import NewsletterSection from '../components/NewsletterSection';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';
import { resolveAssetUrl } from '../utils/assets';

const TRENDING_ITEMS = [
  {
    id: 'trend-noir',
    trackName: 'Noir Structured Blazer',
    trackCategory: 'Women · Tailoring',
    image: 'images/noirWomen.jpeg',
    url: 'women/formal.html',
    route: '/women/formal.html',
    wishlistCategory: 'Women',
    displayTitle: 'Noir Structured Blazer',
    subtitle: 'Archival Silhouette',
  },
  {
    id: 'trend-organza',
    trackName: 'Organza Silk Wrap',
    trackCategory: 'Women · Couture',
    image: 'images/ivoryWomen.jpeg',
    url: 'women/traditional.html',
    route: '/women/traditional.html',
    wishlistCategory: 'Women',
    displayTitle: 'Organza Silk Wrap',
    subtitle: 'Bespoke Tailoring',
  },
  {
    id: 'trend-overcoat',
    trackName: 'Cashmere Monochrome Overcoat',
    trackCategory: 'Men · Outerwear',
    image: 'images/cash,mereOvercoatMen.jpeg',
    url: 'men/formal.html',
    route: '/men/formal.html',
    wishlistCategory: 'Men',
    displayTitle: 'Monochrome Overcoat',
    subtitle: "Winter '26 Preview",
  },
  {
    id: 'trend-linen',
    trackName: 'Pleated Linen Resort Trousers',
    trackCategory: 'Men · Mediterranean',
    image: 'images/pleatedtrousersMen.jpeg',
    url: 'men/casual.html',
    route: '/men/casual.html',
    wishlistCategory: 'Men',
    displayTitle: 'Linen Resort Suit',
    subtitle: 'Mediterranean Series',
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const { addRecentlyViewed } = useRecentlyViewed();

  function handleTrendingClick(item) {
    addRecentlyViewed({
      id: item.id,
      name: item.trackName,
      category: item.trackCategory,
      image: item.image,
      url: item.url,
    });
    navigate(item.route);
  }

  return (
    <Fragment>
      <IntroOverlay />

      <section className="hero-full">
        <div className="cinematic-overlay"></div>
        <div className="cinematic-content">
          <h1>
            Elevate Your Style, <br />
            <i>Express Your You.</i>
          </h1>
          <p>
            Discover timeless pieces and modern essentials crafted for every
            moment of your life.
          </p>
          <div className="hero-cta-group">
            <Link
              to="#trending"
              className="btn-light"
              onClick={() =>
                document
                  .getElementById('trending')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              VIEW SHOWCASE
            </Link>
            <Link
              to="#recently-viewed"
              className="btn-outline-light"
              onClick={() =>
                document
                  .getElementById('recently-viewed')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              RECENTLY VIEWED
            </Link>
          </div>
        </div>
      </section>

      <section className="editorial-statement">
        <h2 className="serif">Defining the Modern Epoch</h2>
        <p>
          Elossence curates a visual poetry of garments. Every thread weaves a
          narrative of elegance, designed not just to be worn, but to be
          experienced. We invite you to explore the intersection of classical
          tailoring and contemporary silhouette.
        </p>
      </section>

      <section className="heritage-section">
        <div className="cinematic-overlay"></div>
        <div className="cinematic-content">
          <h2>The Heritage Collection</h2>
          <p>
            An opulent celebration of slow fashion, rooted in tradition and
            tailored for the modern silhouette. Deep hues, rich textures, and
            timeless craftsmanship.
          </p>
          <Link to="#" className="btn-light">
            Discover The Magic
          </Link>
        </div>
      </section>

      <section
        className="editorial-statement"
        style={{ paddingBottom: '4rem' }}
      >
        <h2 className="serif">The Duality of Form</h2>
        <p>
          Exploring the delicate balance between structural mastery and fluid
          grace. Two distinct collections, unified by an uncompromising
          dedication to the art of dress.
        </p>
      </section>

      <section className="container collections">
        <div className="collection-block">
          <div className="collection-img-wrap">
            <img
              src={resolveAssetUrl('images/signatureMen.jpeg')}
              alt="The Men's Edit"
            />
          </div>
          <h3 className="serif">The Men&apos;s Edit</h3>
          <p>
            Sharp tailoring and brooding silhouettes for the modern gentleman.
          </p>
          <Link to="/men/men.html" className="link-arrow-dark">
            Explore Collection
          </Link>
        </div>

        <div className="collection-block">
          <div className="collection-img-wrap">
            <img
              src={resolveAssetUrl('images/toppick.jpeg')}
              alt="The Women's Edit"
            />
          </div>
          <h3 className="serif">The Women&apos;s Edit</h3>
          <p>Delicate fluidity meets architectural structure.</p>
          <Link to="/women/index.html" className="link-arrow-dark">
            Explore Collection
          </Link>
        </div>
      </section>

      <section className="interlude">
        <h2 className="serif">
          &quot;True luxury is not just in what you wear, but in how it makes
          you feel. A garment should act as a second skin, tailored to the
          contours of your spirit.&quot;
        </h2>
        <p>— The Elossence Atelier</p>
      </section>

      <section id="trending" className="trending container">
        <h2 className="section-title serif">Trending Now</h2>
        <div className="grid-4">
          {TRENDING_ITEMS.map((item) => (
            <div
              key={item.id}
              className="product-card"
              onClick={() => handleTrendingClick(item)}
            >
              <div className="trending-img-wrap">
                <img
                  src={resolveAssetUrl(item.image)}
                  alt={item.trackName}
                />
                <WishlistButton
                  id={item.id}
                  name={item.trackName}
                  image={item.image}
                  category={item.wishlistCategory}
                  title="Save to Wishlist"
                />
              </div>
              <div className="product-info">
                <h4 className="serif">{item.displayTitle}</h4>
                <p>
                  {item.subtitle} &middot;{' '}
                  <span className="trend-link">Explore &rarr;</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div style={{ background: 'var(--bg-alt)' }}>
        <section className="container values">
          <h2 className="section-title serif">The Elossence Ethos</h2>
          <div className="grid-3">
            <div className="value-item">
              <h4 className="serif">Finest Materials</h4>
              <p>
                We source only premium, sustainable fabrics that feel as
                luxurious as they look.
              </p>
            </div>
            <div className="value-item">
              <h4 className="serif">Timeless Design</h4>
              <p>
                Pieces crafted not for a single season, but to remain staples in
                your wardrobe forever.
              </p>
            </div>
            <div className="value-item">
              <h4 className="serif">Ethical Craftsmanship</h4>
              <p>
                Every garment is produced with care, respecting both the
                artisans and the environment.
              </p>
            </div>
          </div>
        </section>
      </div>

      <RecentlyViewedSection />

      <NewsletterSection />
    </Fragment>
  );
}
