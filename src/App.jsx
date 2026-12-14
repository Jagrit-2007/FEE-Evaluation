import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ThankYouPage from './pages/ThankYouPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import WishlistPage from './pages/WishlistPage';
import OutfitDetailPage from './pages/OutfitDetailPage';
import MenHubPage from './pages/MenHubPage';
import WomenHubPage from './pages/WomenHubPage';
import WomenShowcasePage from './pages/WomenShowcasePage';
import MenShowcasePage from './pages/MenShowcasePage';
import NotFoundPage from './pages/NotFoundPage';

const MEN_STYLES = [
  'casual',
  'formal',
  'college',
  'party',
  'streetwear',
  'traditional',
  'minimal',
  'y2k',
];

const WOMEN_STYLES = [
  'casual',
  'streetwear',
  'formal',
  'college',
  'party',
  'traditional',
  'minimal',
  'y2k',
];

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="/about.html" element={<AboutPage />} />
        <Route path="/about" element={<Navigate to="/about.html" replace />} />
        <Route path="/contact.html" element={<ContactPage />} />
        <Route path="/contact" element={<Navigate to="/contact.html" replace />} />
        <Route path="/thankyou.html" element={<ThankYouPage />} />
        <Route path="/thankyou" element={<Navigate to="/thankyou.html" replace />} />
        <Route path="/login.html" element={<LoginPage />} />
        <Route path="/login" element={<Navigate to="/login.html" replace />} />
        <Route path="/signup.html" element={<SignupPage />} />
        <Route path="/signup" element={<Navigate to="/signup.html" replace />} />
        <Route path="/wishlist.html" element={<WishlistPage />} />
        <Route path="/wishlist" element={<Navigate to="/wishlist.html" replace />} />
        <Route path="/men/men.html" element={<MenHubPage />} />
        <Route path="/men" element={<Navigate to="/men/men.html" replace />} />
        {MEN_STYLES.map((slug) => (
          <Route
            key={`men-${slug}`}
            path={`/men/${slug}.html`}
            element={<OutfitDetailPage folder="men" slug={slug} />}
          />
        ))}
        {MEN_STYLES.map((slug) => (
          <Route
            key={`men-redir-${slug}`}
            path={`/men/${slug}`}
            element={<Navigate to={`/men/${slug}.html`} replace />}
          />
        ))}
        <Route path="/women/index.html" element={<WomenHubPage />} />
        <Route path="/women" element={<Navigate to="/women/index.html" replace />} />
        <Route path="/women.html" element={<WomenShowcasePage />} />
        <Route path="/men.html" element={<MenShowcasePage />} />
        {WOMEN_STYLES.map((slug) => (
          <Route
            key={`women-${slug}`}
            path={`/women/${slug}.html`}
            element={<OutfitDetailPage folder="women" slug={slug} />}
          />
        ))}
        {WOMEN_STYLES.map((slug) => (
          <Route
            key={`women-redir-${slug}`}
            path={`/women/${slug}`}
            element={<Navigate to={`/women/${slug}.html`} replace />}
          />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
