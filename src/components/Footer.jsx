import { COLORS } from '../styles/tokens.js';
import { useSiteImages } from '../hooks/useSiteImages.js';

function FooterLink({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: 'none',
        border: 'none',
        padding: 0,
        textAlign: 'left',
        cursor: 'pointer',
        fontSize: 14,
        color: 'rgba(243,239,233,0.6)',
        fontFamily: "'Rubik', sans-serif",
        transition: 'color 0.2s ease',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.color = COLORS.cream)}
      onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(243,239,233,0.6)')}
    >
      {children}
    </button>
  );
}

export default function Footer({ goHome, goProjects, goAbout, goServices, goContact }) {
  const year = new Date().getFullYear();
  const images = useSiteImages();
  return (
    <footer style={{ background: COLORS.bg, borderTop: '1px solid rgba(243,239,233,0.1)', padding: '90px 32px 32px' }}>
      <div
        style={{
          maxWidth: 1240,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 48,
          marginBottom: 64,
        }}
      >
        <div style={{ gridColumn: 'span 2' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <img src={images.brand.logo} alt="TOG Pictures logo" style={{ height: 44, width: 44, objectFit: 'contain', filter: 'invert(1)' }} />
            <span
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 600,
                fontSize: 17,
                letterSpacing: '0.08em',
                color: COLORS.cream,
                textTransform: 'uppercase',
              }}
            >
              TOG Pictures
            </span>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.7, color: 'rgba(243,239,233,0.55)', maxWidth: 380, margin: '0 0 24px' }}>
            Professional media production company specializing in cinematic storytelling, creative content, and
            visual excellence. Bringing stories to life, one frame at a time.
          </p>
          <div style={{ display: 'flex', gap: 12 }}>
            <a
              href="https://www.instagram.com/tog.pictures/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                width: 40,
                height: 40,
                borderRadius: 2,
                border: '1px solid rgba(243,239,233,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: "'Poppins', sans-serif",
                fontSize: 11,
                letterSpacing: '0.02em',
                color: COLORS.cream,
              }}
            >
              IG
            </a>
            <a
              href="https://youtube.com/@togpictures"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                width: 40,
                height: 40,
                borderRadius: 2,
                border: '1px solid rgba(243,239,233,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: "'Poppins', sans-serif",
                fontSize: 11,
                letterSpacing: '0.02em',
                color: COLORS.cream,
              }}
            >
              YT
            </a>
          </div>
        </div>
        <div>
          <h4
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 600,
              fontSize: 13,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: COLORS.cream,
              margin: '0 0 20px',
            }}
          >
            Quick Links
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <FooterLink onClick={goHome}>Home</FooterLink>
            <FooterLink onClick={goProjects}>Projects</FooterLink>
            <FooterLink onClick={goAbout}>About</FooterLink>
            <FooterLink onClick={goServices}>Services</FooterLink>
            <FooterLink onClick={goContact}>Contact</FooterLink>
          </div>
        </div>
        <div>
          <h4
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 600,
              fontSize: 13,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: COLORS.cream,
              margin: '0 0 20px',
            }}
          >
            Get In Touch
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 14, color: 'rgba(243,239,233,0.6)' }}>
            <a href="tel:+971501364069" style={{ color: 'inherit', textDecoration: 'none' }}>
              +971 50 136 4069
            </a>
            <a href="mailto:contact@togpictures.com" style={{ color: 'inherit', textDecoration: 'none' }}>
              contact@togpictures.com
            </a>
            <span>
              Bank Street &ndash; Mankhool
              <br />
              Dubai, UAE
            </span>
          </div>
        </div>
      </div>
      <div
        style={{
          maxWidth: 1240,
          margin: '0 auto',
          borderTop: '1px solid rgba(243,239,233,0.1)',
          paddingTop: 28,
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <p style={{ fontSize: 13, color: 'rgba(243,239,233,0.4)', margin: 0 }}>&copy; {year} TOG Pictures. All rights reserved.</p>
        <div style={{ display: 'flex', gap: 24, fontSize: 13, color: 'rgba(243,239,233,0.4)' }}>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>
            Privacy Policy
          </a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
