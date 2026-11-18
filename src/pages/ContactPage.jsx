import { PrimaryButton } from '../components/Buttons.jsx';
import { COLORS } from '../styles/tokens.js';
import { useSiteImages } from '../hooks/useSiteImages.js';

export default function ContactPage() {
  const images = useSiteImages();
  const handleSubmit = (e) => e.preventDefault();

  const inputStyle = {
    width: '100%',
    padding: '14px 16px',
    background: COLORS.bg,
    border: '1px solid rgba(243,239,233,0.16)',
    borderRadius: 2,
    color: COLORS.cream,
    fontFamily: "'Rubik', sans-serif",
    fontSize: 14,
  };

  return (
    <div>
      <div style={{ position: 'relative', padding: 'clamp(110px, 20vw, 170px) clamp(20px, 5vw, 32px) clamp(60px, 10vw, 90px)', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <img src={images.brand.photographer} alt="Book a shoot with TOG Pictures" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(21,15,15,0.86)' }} />
        </div>
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <div
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: COLORS.roseLight,
              marginBottom: 18,
            }}
          >
            Let's Work Together
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontWeight: 500, fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', margin: '0 0 20px', color: COLORS.cream }}>
            Book a Shoot
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: 'rgba(243,239,233,0.68)', margin: 0 }}>
            Tell us about your project and we'll get back to you within one business day to schedule your shoot.
          </p>
        </div>
      </div>

      <div style={{ background: COLORS.bg, padding: 'clamp(70px, 14vw, 120px) clamp(20px, 5vw, 32px)' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto' }}>
          <div className="tog-split-grid" style={{ gap: 56 }}>
            <div>
              <h3 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: 20, margin: '0 0 26px', color: COLORS.cream }}>Let's Start a Conversation</h3>
              <p style={{ fontSize: 14.5, lineHeight: 1.75, color: 'rgba(243,239,233,0.62)', margin: '0 0 28px', maxWidth: 400 }}>
                Whether it's a commercial, documentary, music video, or a full brand campaign — we'd love to hear
                about it. Reach out directly or fill out the form and we'll follow up.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <a href="tel:+971501364069" style={{ color: 'rgba(243,239,233,0.7)', fontSize: 14, textDecoration: 'none' }}>
                  <span style={{ display: 'block', fontFamily: "'Poppins', sans-serif", fontSize: 12, color: COLORS.roseLight, marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Phone
                  </span>
                  +971 50 136 4069
                </a>
                <a href="mailto:contact@togpictures.com" style={{ color: 'rgba(243,239,233,0.7)', fontSize: 14, textDecoration: 'none' }}>
                  <span style={{ display: 'block', fontFamily: "'Poppins', sans-serif", fontSize: 12, color: COLORS.roseLight, marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Email
                  </span>
                  contact@togpictures.com
                </a>
                <div style={{ color: 'rgba(243,239,233,0.7)', fontSize: 14 }}>
                  <span style={{ display: 'block', fontFamily: "'Poppins', sans-serif", fontSize: 12, color: COLORS.roseLight, marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Office
                  </span>
                  Bank Street &ndash; Mankhool
                  <br />
                  Dubai, UAE
                </div>
              </div>
            </div>
            <form onSubmit={handleSubmit} style={{ background: COLORS.bgAlt, borderRadius: 4, padding: 'clamp(24px, 5vw, 36px)', display: 'flex', flexDirection: 'column', gap: 18 }}>
              <input type="text" placeholder="Full Name" style={inputStyle} />
              <input type="email" placeholder="Email Address" style={inputStyle} />
              <input type="text" placeholder="Subject" style={inputStyle} />
              <textarea placeholder="Tell us about your project..." rows={5} style={{ ...inputStyle, resize: 'vertical' }} />
              <PrimaryButton type="submit" style={{ padding: 16 }}>
                Send Message
              </PrimaryButton>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
