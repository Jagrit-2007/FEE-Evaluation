import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useWishlist } from '../hooks/useWishlist';
import { useToast } from '../hooks/useToast';

export default function Header({
  clickableLogo = false,
  activeNav = 'none',
  recentlyViewedHref = '/#recently-viewed',
  recentlyViewedHasClass = false,
  wishlistSolid = false,
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logoutSession } = useAuth();
  const { wishlistCount } = useWishlist();
  const { showToast } = useToast();

  const routeKey = `${location.pathname}${location.search}${location.hash}`;
  const [openRouteKey, setOpenRouteKey] = useState(null);
  const menuOpen = openRouteKey === routeKey;

  const hamburgerRef = useRef(null);
  const navLinksRef = useRef(null);
  const logoutTimerRef = useRef(null);

  useEffect(() => {
    function handleDocumentClick(e) {
      if (
        hamburgerRef.current &&
        navLinksRef.current &&
        !hamburgerRef.current.contains(e.target) &&
        !navLinksRef.current.contains(e.target)
      ) {
        setOpenRouteKey(null);
      }
    }
    document.addEventListener('click', handleDocumentClick);
    return () => {
      document.removeEventListener('click', handleDocumentClick);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (logoutTimerRef.current) {
        clearTimeout(logoutTimerRef.current);
      }
    };
  }, []);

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

  function handleRecentlyViewedClick() {
    setOpenRouteKey(null);
    if (recentlyViewedHref === '#recently-viewed') {
      const target = document.getElementById('recently-viewed');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  const firstName =
    currentUser && currentUser.name ? currentUser.name.split(' ')[0] : '';

  return (
    <header>
      <div className="container nav-wrapper">
        <div
          className="logo-area"
          onClick={clickableLogo ? () => navigate('/') : undefined}
          style={clickableLogo ? { cursor: 'pointer' } : undefined}
        >
          <div className="logo-mark">
            <span className="loop loop-left"></span>
            <span className="loop loop-right"></span>
          </div>
          <span className="logo-text">elossence</span>
        </div>

        <nav
          ref={navLinksRef}
          className={`nav-links${menuOpen ? ' active' : ''}`}
        >
          <Link to="/" className={activeNav === 'home' ? 'active' : undefined}>
            Home
          </Link>
          <Link
            to="/men/men.html"
            className={activeNav === 'men' ? 'active' : undefined}
          >
            Men
          </Link>
          <Link
            to="/women/index.html"
            className={activeNav === 'women' ? 'active' : undefined}
          >
            Women
          </Link>
          <Link
            to="/about.html"
            className={activeNav === 'about' ? 'active' : undefined}
          >
            About Us
          </Link>
          <Link
            to="/contact.html"
            className={activeNav === 'contact' ? 'active' : undefined}
          >
            Contact Us
          </Link>
          <Link
            to={recentlyViewedHref}
            className={recentlyViewedHasClass ? 'nav-recently' : undefined}
            onClick={handleRecentlyViewedClick}
          >
            Recently Viewed
          </Link>
          <Link
            to="/wishlist.html"
            className={`wishlist-nav${activeNav === 'wishlist' ? ' active' : ''}`}
            style={wishlistSolid ? { color: 'var(--rose)' } : undefined}
          >
            <span className="nav-heart">{wishlistSolid ? '♥' : '♡'}</span>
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
              <button className="dark" onClick={() => navigate('/signup.html')}>
                Sign Up
              </button>
            </>
          )}
        </div>

        <div
          ref={hamburgerRef}
          className={`hamburger${menuOpen ? ' active' : ''}`}
          onClick={() =>
            setOpenRouteKey((prev) => (prev === routeKey ? null : routeKey))
          }
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </header>
  );
}
