import Reveal from './Reveal.jsx';
import Tag from './Tag.jsx';
import { COLORS } from '../styles/tokens.js';
import { DEFAULT_IMAGES } from '../hooks/useSiteImages.js';

export default function ServiceRow({ service, image }) {
  const fallback = DEFAULT_IMAGES.services[service.title];
  return (
    <Reveal
      className="tog-card-hover-light tog-service-row"
      style={{
        alignItems: 'center',
        padding: '32px',
        marginBottom: 24,
        borderRadius: 10,
        border: '1px solid rgba(21,15,15,0.08)',
        background: '#fff',
        transitionDuration: '0.7s',
        overflow: 'hidden',
      }}
    >
      <div style={{ overflow: 'hidden', borderRadius: 8 }}>
        <img
          src={image}
          alt={service.title}
          className="tog-img-zoom"
          style={{ width: '100%', height: 220, objectFit: 'cover', display: 'block', borderRadius: 8 }}
          onError={(e) => {
            if (fallback && e.currentTarget.src !== window.location.origin + fallback) {
              e.currentTarget.onerror = null;
              e.currentTarget.src = fallback;
            }
          }}
        />
      </div>
      <div>
        <h3 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: 'clamp(19px, 3.2vw, 24px)', margin: '0 0 12px' }}>{service.title}</h3>
        <p style={{ fontSize: 'clamp(13.5px, 2vw, 15px)', lineHeight: 1.7, color: COLORS.inkMuted, margin: '0 0 18px' }}>{service.description}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {service.features.map((f) => (
            <Tag key={f}>{f}</Tag>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
