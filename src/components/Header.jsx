import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const navigation = [
  { label: 'Perspective', to: '/about' },
  { label: 'Capabilities', to: '/products' },
  { label: 'Journal', to: '/blog' },
];

function ArrowIcon({ diagonal = false }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="bz-arrow-icon">
      {diagonal ? <path d="M5 15 15 5M6 5h9v9" /> : <path d="M3 10h13m-5-5 5 5-5 5" />}
    </svg>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle('bz-menu-is-open', menuOpen);
    return () => document.body.classList.remove('bz-menu-is-open');
  }, [menuOpen]);

  return (
    <>
      <header className={`bz-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="bz-header-inner">
          <Link to="/" className="bz-brand" aria-label="BRENZIL home">
            <img src="/brenzil-logo.png" alt="BRENZIL" className="bz-brand-logo" />
          </Link>

          <nav className="bz-desktop-nav" aria-label="Main navigation">
            {navigation.map((item, index) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `bz-nav-link${isActive ? ' is-active' : ''}`}
              >
                <span className="bz-nav-index">0{index + 1}</span>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="bz-header-actions">
            <Link to="/contact" className="bz-header-cta">
              <span>Start a conversation</span>
              <ArrowIcon diagonal />
            </Link>
            <button
              type="button"
              className={`bz-menu-toggle${menuOpen ? ' is-open' : ''}`}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="brenzil-mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        id="brenzil-mobile-menu"
        className={`bz-mobile-menu${menuOpen ? ' is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="bz-mobile-menu-top">
          <span className="bz-menu-label">MENU / EXPLORE</span>
          <span className="bz-menu-counter">01 — 04</span>
        </div>
        <nav className="bz-mobile-nav" aria-label="Mobile navigation">
          {[{ label: 'Home', to: '/' }, ...navigation, { label: 'Contact', to: '/contact' }].map((item, index) => (
            <NavLink
              key={item.to}
              to={item.to}
              tabIndex={menuOpen ? 0 : -1}
              className={({ isActive }) => `bz-mobile-nav-link${isActive ? ' is-active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              <span className="bz-mobile-nav-number">0{index + 1}</span>
              <span>{item.label}</span>
              <ArrowIcon diagonal />
            </NavLink>
          ))}
        </nav>
        <div className="bz-mobile-menu-bottom">
          <span>BUILT TO MOVE FORWARD.</span>
          <span>BRENZIL © 2026</span>
        </div>
      </div>
    </>
  );
}
