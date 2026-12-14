import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ThankYouPage from './pages/ThankYouPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import WishlistPage from './pages/WishlistPage';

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
      </Route>
    </Routes>
  );
}
