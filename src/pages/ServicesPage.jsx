import ServiceRow from '../components/ServiceRow.jsx';
import { PrimaryButton } from '../components/Buttons.jsx';
import { COLORS } from '../styles/tokens.js';
import { services } from '../data/siteData.js';
import { useSiteImages } from '../hooks/useSiteImages.js';

export default function ServicesPage({ goAbout, goContact }) {
  const images = useSiteImages();

  return (
    <div>
      <div style={{ position: 'relative', padding: 'clamp(110px, 20vw, 170px) clamp(20px, 5vw, 32px) clamp(60px, 10vw, 90px)', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <img src={images.brand.photographer} alt="Photographer at work" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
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
            What We Offer
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontWeight: 500, fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', margin: '0 0 20px', color: COLORS.cream }}>
            Our Services
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: 'rgba(243,239,233,0.68)', margin: 0 }}>
            Comprehensive digital solutions designed to elevate your brand and drive meaningful results across every
            touchpoint of your business.
          </p>
        </div>
      </div>

      <div style={{ background: COLORS.cream, color: COLORS.ink, padding: 'clamp(60px, 12vw, 100px) clamp(20px, 5vw, 32px)' }}>
        <div style={{ maxWidth: 1040, margin: '0 auto' }}>
          {services.map((s) => (
            <ServiceRow key={s.title} service={s} image={images.services[s.title]} />
          ))}
        </div>

        <div style={{ maxWidth: 900, margin: '80px auto 0', textAlign: 'center', background: COLORS.bg, color: COLORS.cream, borderRadius: 4, padding: 'clamp(40px, 8vw, 64px) clamp(20px, 5vw, 40px)' }}>
          <h3 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', margin: '0 0 16px' }}>
            Ready to Start Your Project?
          </h3>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'rgba(243,239,233,0.65)', margin: '0 0 32px', maxWidth: 560, marginLeft: 'auto', marginRight: 'auto' }}>
            Let's discuss how our services can help bring your vision to life. Get in touch with our team for a
            personalized consultation.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <PrimaryButton onClick={goContact} style={{ padding: '16px 32px' }}>
              Get Started Today
            </PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  );
}
