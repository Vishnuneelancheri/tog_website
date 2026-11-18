export const COLORS = {
  bg: '#150f0f',
  bgAlt: '#221c1c',
  bgMuted: '#353232',
  cream: '#f3efe9',
  wine: '#542929',
  wineHover: '#6b3535',
  roseLight: '#b07a7a',
  roseMid: '#8a4a4a',
  ink: '#150f0f',
  inkMuted: '#5c5450',
};

export const btnPrimary = {
  fontFamily: "'Poppins', sans-serif",
  fontSize: 13,
  fontWeight: 600,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: COLORS.cream,
  background: COLORS.wine,
  border: 'none',
  borderRadius: 2,
  padding: '17px 34px',
  cursor: 'pointer',
  transition: 'background 0.2s ease',
};

export const btnOutline = {
  fontFamily: "'Poppins', sans-serif",
  fontSize: 13,
  fontWeight: 600,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: COLORS.cream,
  background: 'transparent',
  border: '1px solid rgba(243,239,233,0.4)',
  borderRadius: 2,
  padding: '17px 34px',
  cursor: 'pointer',
  transition: 'border-color 0.2s ease',
};
