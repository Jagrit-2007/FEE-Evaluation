import { Fragment, useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  MEN_SHOWCASE_BLOCKS,
  MEN_SHOWCASE_CATALOG,
} from '../data/menShowcaseCatalog';
import { useAuth } from '../hooks/useAuth';
import { useWishlist } from '../hooks/useWishlist';
import { useToast } from '../hooks/useToast';

export default function MenShowcasePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [overlayCategory, setOverlayCategory] = useState(null);
  const [overlayDisplay, setOverlayDisplay] = useState('none');
  const [overlayActive, setOverlayActive] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  const openTimerRef = useRef(null);
  const closeTimerRef = useRef(null);
  const logoutTimerRef = useRef(null);

  const navigate = useNavigate();
  const { currentUser, logoutSession } = useAuth();
  const { wishlistCount } = useWishlist();
  const { showToast } = useToast();

  useEffect(() => {
    if (overlayDisplay === 'flex') {
      document.body.style.overflow = 'hidden';
    } else if (overlayCategory !== null) {
      document.body.style.overflow = 'auto';
    }
  }, [overlayDisplay, overlayCategory]);

  useEffect(() => {
    return () => {
      if (openTimerRef.current) clearTimeout(openTimerRef.current);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      if (logoutTimerRef.current) clearTimeout(logoutTimerRef.current);
      document.body.style.overflow = '';
    };
  }, []);

  function openPage(categoryTitle) {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    setOverlayCategory(categoryTitle);
    setOverlayDisplay('flex');
    openTimerRef.current = setTimeout(() => {
      setOverlayActive(true);
      openTimerRef.current = null;
    }, 10);
  }

  function closePage() {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    setOverlayActive(false);
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      setOverlayDisplay('none');
      closeTimerRef.current = null;
    }, 400);
  }

  function handleLogout() {
    showToast('Signed out of Elossence.', '✦');
    if (logoutTimerRef.current) {
      clearTimeout(logoutTimerRef.current);
    }
    logoutTimerRef.current = setTimeout(() => {
      logoutSession();
      logoutTimerRef.current = null;
    }, 350);
  }

  function handleHamburgerClick() {
    // Replicates the double toggle in original men.html (inline script + script.js)
    setMenuOpen((prev) => !prev);
    setMenuOpen((prev) => !prev);
  }

  const catalogItems = overlayCategory
    ? MEN_SHOWCASE_CATALOG[overlayCategory] || MEN_SHOWCASE_CATALOG['Top Picks']
    : [];

  const firstName =
    currentUser && currentUser.name ? currentUser.name.split(' ')[0] : '';

  return (
    <Fragment>
      <header>
        <div className="container nav-wrapper">
          <div
            className="logo-area"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="logo-mark">
              <span className="loop loop-left"></span>
              <span className="loop loop-right"></span>
            </div>
            <span className="logo-text">elossence</span>
          </div>

          <nav className={`nav-links${menuOpen ? ' active' : ''}`}>
            <Link to="/">Home</Link>
            <Link to="/men/men.html" className="active">
              Men
            </Link>
            <Link to="/women/index.html">Women</Link>
            <Link to="/about.html">About Us</Link>
            <Link to="/contact.html">Contact Us</Link>
            <Link to="/#recently-viewed">Recently Viewed</Link>
            <Link to="/wishlist.html" className="wishlist-nav">
              <span className="nav-heart">♡</span>{' '}
              <span className="wishlist-count">{wishlistCount}</span>
            </Link>
          </nav>

          <div className="nav-actions">
            {currentUser && currentUser.name ? (
              <>
                <span
                  id="navUserBadge"
                  style={{
                    fontSize: '12px',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--plum)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontWeight: 500,
                    cursor: 'pointer',
                  }}
                  title={`Logged in as ${currentUser.name} (${currentUser.email})`}
                  onClick={() =>
                    showToast(
                      `Account: ${currentUser.name} (${currentUser.email}) - Stored in localStorage`,
                      '✦'
                    )
                  }
                >
                  <span style={{ color: 'var(--rose)' }}>✦</span> {firstName}
                </span>
                <button
                  id="navLogoutBtn"
                  style={{
                    background: 'transparent',
                    border: '1px solid var(--plum)',
                    color: 'var(--plum)',
                    padding: '0.4rem 0.9rem',
                    fontSize: '11px',
                    letterSpacing: '0.1em',
                    cursor: 'pointer',
                    textTransform: 'uppercase',
                    transition: 'all 0.3s ease',
                  }}
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button onClick={() => navigate('/login.html')}>Login</button>
                <button
                  className="dark"
                  onClick={() => navigate('/signup.html')}
                >
                  Sign Up
                </button>
              </>
            )}
          </div>

          <div
            className={`hamburger${menuOpen ? ' active' : ''}`}
            onClick={handleHamburgerClick}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </header>

      <section className="men-intro">
        <h1>The Men&apos;s Edit</h1>
        <p>
          Seven curated looks in contemporary silhouettes and timeless heritage
          tones. Tap any look to see the outfit breakdown.
        </p>
      </section>

      <main className="grid-container" id="collections">
        {MEN_SHOWCASE_BLOCKS.map((block) => (
          <div
            key={block.blockClass}
            className={`block ${block.blockClass}`}
            id={block.id}
          >
            <img className="block-img" src={block.img} alt={block.alt} />
            <div className="block-overlay">
              <span className="tag">{block.tag}</span>
              <h3 className="block-title">{block.title}</h3>
              <p className="block-desc">{block.desc}</p>
              <button
                className="explore-btn"
                onClick={() => openPage(block.category)}
              >
                Explore
              </button>
            </div>
          </div>
        ))}
      </main>

      <div
        className={`page-overlay${overlayActive ? ' active' : ''}`}
        id="pageOverlay"
        style={{ display: overlayDisplay }}
      >
        <button className="close-btn" onClick={closePage}>
          Close [X]
        </button>

        <div className="overlay-header">
          <h2 id="overlayTitle">{overlayCategory || 'Catalog'}</h2>
          <p id="overlaySubtext">
            Engineered for the fashion-forward modern man.
          </p>
        </div>

        <div className="product-grid" id="productGrid">
          {catalogItems.map((item) => (
            <div key={item.name} className="product-card">
              <div style={{ position: 'relative', overflow: 'hidden' }}>
                <img
                  src={item.img}
                  alt={item.name}
                  style={{
                    transition: 'transform 0.5s ease',
                    transform:
                      hoveredCard === item.name ? 'scale(1.05)' : 'scale(1)',
                  }}
                  onMouseEnter={() => setHoveredCard(item.name)}
                  onMouseLeave={() => setHoveredCard(null)}
                />
                <span
                  style={{ position: 'absolute', top: '10px', left: '10px' }}
                  className="badge"
                >
                  {item.badge}
                </span>
              </div>
              <div className="product-info">
                <h4>{item.name}</h4>
                <div className="price-row">
                  <span
                    style={{
                      fontSize: '0.7rem',
                      color: 'var(--brown-light)',
                      textTransform: 'uppercase',
                      fontWeight: 600,
                      cursor: 'pointer',
                      letterSpacing: '1px',
                    }}
                  >
                    Quick Add +
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <footer>
        <p>&copy; 2026 Elossence. All rights reserved.</p>
      </footer>
    </Fragment>
  );
}
