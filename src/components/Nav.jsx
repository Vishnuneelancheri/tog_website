import { useState } from 'react';
import { COLORS } from '../styles/tokens.js';
import { useSiteImages } from '../hooks/useSiteImages.js';

function NavLink({ children, onClick }) {
  return (
    <button
      className="tog-nav-glass-button"
      onClick={onClick}
      style={{
        cursor: 'pointer',
        fontFamily: "'Poppins', sans-serif",
        fontSize: 13,
        fontWeight: 500,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: COLORS.cream,
      }}
    >
      {children}
    </button>
  );
}

export default function Nav({ isHome, goHome, goProjects, goAbout, goServices, goContact }) {
  const images = useSiteImages();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (fn) => () => {
    fn();
    setMenuOpen(false);
  };

  return (
    <nav
      style={{
        position: 'fixed',
        top: isHome ? 20 : 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: isHome
          ? 'linear-gradient(180deg, rgba(94, 86, 88, 0.58), rgba(49, 43, 46, 0.46))'
          : 'rgba(21,15,15,0.92)',
        backdropFilter: isHome ? 'blur(16px) saturate(130%)' : 'blur(14px)',
        borderBottom: isHome
          ? '1px solid rgba(255, 250, 245, 0.28)'
          : '1px solid rgba(243,239,233,0.12)',
        boxShadow: isHome ? 'inset 0 1px 0 rgba(255, 250, 245, 0.16)' : undefined,
      }}
    >
      <div
        style={{
          maxWidth: 1240,
          margin: '0 auto',
          padding: '16px clamp(20px, 5vw, 32px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <button
          onClick={handleNav(goHome)}
          style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
        >
          <img src={images.brand.logo} alt="TOG Pictures logo" style={{ height: 40, width: 40, objectFit: 'contain', filter: 'invert(1)' }} />
          <span
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 600,
              fontSize: 15,
              letterSpacing: '0.1em',
              color: COLORS.cream,
              textTransform: 'uppercase',
            }}
          >
            TOG <span style={{ fontWeight: 300, opacity: 0.55 }}>Pictures</span>
          </span>
        </button>

        <button
          className="tog-nav-toggle"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((o) => !o)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8 }}
        >
          <span style={{ display: 'block', width: 22, height: 2, background: COLORS.cream, marginBottom: 5, transition: 'transform 0.2s ease', transform: menuOpen ? 'translateY(7px) rotate(45deg)' : 'none' }} />
          <span style={{ display: 'block', width: 22, height: 2, background: COLORS.cream, marginBottom: 5, opacity: menuOpen ? 0 : 1, transition: 'opacity 0.2s ease' }} />
          <span style={{ display: 'block', width: 22, height: 2, background: COLORS.cream, transition: 'transform 0.2s ease', transform: menuOpen ? 'translateY(-7px) rotate(-45deg)' : 'none' }} />
        </button>

        <div className={`tog-nav-links${menuOpen ? ' tog-nav-open' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <NavLink onClick={handleNav(goHome)}>Home</NavLink>
          <NavLink onClick={handleNav(goProjects)}>Projects</NavLink>
          <NavLink onClick={handleNav(goAbout)}>About</NavLink>
          <NavLink onClick={handleNav(goServices)}>Services</NavLink>
          <NavLink onClick={handleNav(goContact)}>Contact</NavLink>
          <button
            onClick={handleNav(goContact)}
            className="tog-nav-book-btn tog-nav-glass-button"
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: COLORS.cream,
              '--nav-button-border': COLORS.wine,
              padding: '11px 22px',
              cursor: 'pointer',
            }}
          >
            Book a Shoot
          </button>
        </div>
      </div>
    </nav>
  );
}
