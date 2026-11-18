import { COLORS } from '../styles/tokens.js';

export default function TestimonialCard({ t, background }) {
  return (
    <div
      className="tog-card-hover tog-testimonial-card"
      style={{
        padding: 32,
        borderRadius: 8,
        background,
        border: '1px solid rgba(243,239,233,0.14)',
      }}
    >
      <p style={{ fontStyle: 'italic', fontSize: 15, lineHeight: 1.7, color: COLORS.cream, margin: '0 0 24px' }}>
        &ldquo;{t.quote}&rdquo;
      </p>
      <div style={{ borderTop: '1px solid rgba(243,239,233,0.16)', paddingTop: 18 }}>
        <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: 15, color: COLORS.cream }}>{t.author}</div>
        <div style={{ fontSize: 13, color: COLORS.roseLight, marginTop: 2 }}>
          {t.position}, {t.company}
        </div>
        {t.project && (
          <div style={{ fontSize: 12, color: 'rgba(243,239,233,0.45)', marginTop: 6 }}>{t.project}</div>
        )}
      </div>
    </div>
  );
}
