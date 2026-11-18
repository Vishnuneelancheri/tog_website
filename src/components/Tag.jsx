import { COLORS } from '../styles/tokens.js';

export default function Tag({ children }) {
  return (
    <span
      style={{
        fontFamily: "'Poppins', sans-serif",
        fontSize: 11,
        fontWeight: 500,
        letterSpacing: '0.03em',
        color: COLORS.wine,
        border: '1px solid rgba(84,41,41,0.3)',
        borderRadius: 2,
        padding: '6px 12px',
      }}
    >
      {children}
    </span>
  );
}
