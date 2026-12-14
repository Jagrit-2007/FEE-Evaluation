import { Link } from 'react-router-dom';

const FOOTER_LINK_VARIANTS = {
  index: {
    discover: [
      { label: 'Heritage Collection', to: '#' },
      { label: "Women's Showcase", to: '#' },
      { label: "Men's Showcase", to: '#' },
      { label: 'Editorials', to: '#' },
    ],
    maison: [
      { label: 'About Us', to: '#' },
      { label: 'Ateliers', to: '#' },
      { label: 'Craftsmanship', to: '#' },
      { label: 'Sustainability', to: '#' },
    ],
    services: [
      { label: 'Contact Us', to: '/contact.html' },
      { label: 'Bespoke Appointments', to: '/contact.html' },
      { label: 'Garment Care', to: '/about.html' },
      { label: 'Private Viewing', to: '/contact.html' },
    ],
  },
  about: {
    discover: [
      { label: 'Heritage Collection', to: '/' },
      { label: "Women's Showcase", to: '/women/index.html' },
      { label: "Men's Showcase", to: '/men/men.html' },
      { label: 'Your Wishlist', to: '/wishlist.html' },
    ],
    maison: [
      { label: 'About Us', to: '/about.html' },
      { label: 'Ateliers', to: '/about.html' },
      { label: 'Craftsmanship', to: '/about.html' },
      { label: 'Sustainability', to: '/about.html' },
    ],
    services: [
      { label: 'Contact Us', to: '/contact.html' },
      { label: 'Bespoke Appointments', to: '/contact.html' },
      { label: 'Garment Care', to: '/about.html' },
      { label: 'Private Viewing', to: '/contact.html' },
    ],
  },
  contact: {
    discover: [
      { label: 'Heritage Collection', to: '/#heritage' },
      { label: "Women's Showcase", to: '/women/index.html' },
      { label: "Men's Showcase", to: '/men/men.html' },
      { label: 'Editorials', to: '/#trending' },
    ],
    maison: [
      { label: 'About Us', to: '/about.html' },
      { label: 'Ateliers', to: '/about.html' },
      { label: 'Craftsmanship', to: '/about.html' },
      { label: 'Sustainability', to: '/about.html' },
    ],
    services: [
      { label: 'Contact Us', to: '/contact.html' },
      { label: 'Bespoke Appointments', to: '/contact.html' },
      { label: 'Garment Care', to: '/about.html' },
      { label: 'Private Viewing', to: '/contact.html' },
    ],
  },
  thankyou: {
    discover: [
      { label: 'Heritage Collection', to: '/' },
      { label: "Women's Showcase", to: '/women/index.html' },
      { label: "Men's Showcase", to: '/men/men.html' },
      { label: 'Editorials', to: '/' },
    ],
    maison: [
      { label: 'About Us', to: '/about.html' },
      { label: 'Ateliers', to: '/about.html' },
      { label: 'Craftsmanship', to: '/about.html' },
      { label: 'Sustainability', to: '/about.html' },
    ],
    services: [
      { label: 'Contact Us', to: '/contact.html' },
      { label: 'Bespoke Appointments', to: '/contact.html' },
      { label: 'Garment Care', to: '/about.html' },
      { label: 'Private Viewing', to: '/contact.html' },
    ],
  },
  womenShowcase: {
    discover: [
      { label: 'Heritage Collection', to: '#' },
      { label: "Women's Showcase", to: '/women.html' },
      { label: "Men's Showcase", to: '#' },
      { label: 'Editorials', to: '#' },
    ],
    maison: [
      { label: 'About Us', to: '#' },
      { label: 'Ateliers', to: '#' },
      { label: 'Craftsmanship', to: '#' },
      { label: 'Sustainability', to: '#' },
    ],
    services: [
      { label: 'Contact Us', to: '/contact.html' },
      { label: 'Bespoke Appointments', to: '#' },
      { label: 'Garment Care', to: '#' },
      { label: 'Private Viewing', to: '#' },
    ],
  },
};

export default function Footer({ variant = 'index' }) {
  const columns = FOOTER_LINK_VARIANTS[variant] || FOOTER_LINK_VARIANTS.index;

  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo-area" style={{ marginBottom: '1rem' }}>
              <div className="logo-mark">
                <span className="loop loop-left"></span>
                <span className="loop loop-right"></span>
              </div>
              <span className="logo-text">elossence</span>
            </div>
            <p>
              Elevating everyday style with delicate, luxurious essentials
              designed for the modern aesthetic.
            </p>
          </div>
          <div className="footer-links">
            <h4>Discover</h4>
            <ul>
              {columns.discover.map((item) => (
                <li key={item.label}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-links">
            <h4>Maison</h4>
            <ul>
              {columns.maison.map((item) => (
                <li key={item.label}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-links">
            <h4>Client Services</h4>
            <ul>
              {columns.services.map((item) => (
                <li key={item.label}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Elossence. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
