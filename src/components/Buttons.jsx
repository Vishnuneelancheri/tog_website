import { useState } from 'react';
import { COLORS, btnPrimary, btnOutline } from '../styles/tokens.js';

export function PrimaryButton({ children, onClick, style, ...rest }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ ...btnPrimary, ...(hover ? { background: COLORS.wineHover } : {}), ...style }}
      {...rest}
    >
      {children}
    </button>
  );
}

export function OutlineButton({ children, onClick, style, ...rest }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ ...btnOutline, ...(hover ? { borderColor: COLORS.cream } : {}), ...style }}
      {...rest}
    >
      {children}
    </button>
  );
}

export function CarouselArrow({ onClick, label }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: 48,
        height: 48,
        borderRadius: '50%',
        background: hover ? 'rgba(243,239,233,0.14)' : 'rgba(243,239,233,0.06)',
        border: '1px solid rgba(243,239,233,0.16)',
        color: COLORS.cream,
        cursor: 'pointer',
        fontSize: 18,
        flexShrink: 0,
        transition: 'background 0.2s ease',
      }}
    >
      {label}
    </button>
  );
}
