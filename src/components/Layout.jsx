import { Fragment, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import RouteStyles from './RouteStyles';
import Header from './Header';
import Footer from './Footer';
import Toast from './Toast';
import { getRouteMeta } from '../styles/routeMeta';
import { useToast } from '../hooks/useToast';
import { useAuth } from '../hooks/useAuth';
import { useWishlist } from '../hooks/useWishlist';

export default function Layout() {
  const location = useLocation();
  const { hideToast } = useToast();
  const { refreshUser } = useAuth();
  const { refreshWishlist } = useWishlist();

  const meta = getRouteMeta(location.pathname);

  useEffect(() => {
    document.title = meta.title;
  }, [meta.title]);

  useEffect(() => {
    document.body.style.overflow = '';
    hideToast();
    refreshUser();
    refreshWishlist(location.pathname);
  }, [location.pathname, location.search, hideToast, refreshUser, refreshWishlist]);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const rafId = requestAnimationFrame(() => {
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView();
        } else {
          window.scrollTo(0, 0);
        }
      });
      return () => cancelAnimationFrame(rafId);
    }

    window.scrollTo(0, 0);
    return undefined;
  }, [location.pathname, location.hash]);

  return (
    <Fragment>
      <RouteStyles styles={meta.styles} fonts={meta.fonts} />
      {meta.header && <Header {...meta.header} />}
      <Fragment key={location.pathname}>
        <Outlet />
      </Fragment>
      {meta.footer && <Footer variant={meta.footer.variant} />}
      <Toast />
    </Fragment>
  );
}
