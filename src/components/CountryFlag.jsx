export default function CountryFlag({ code, className = '' }) {
  switch (code) {
    case 'US':
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="40" fill="#B22234" />
          {[1, 3, 5, 7, 9, 11].map((i) => (
            <rect key={i} y={i * 3.077} width="60" height="3.077" fill="#FFFFFF" />
          ))}
          <rect width="26" height="21.54" fill="#3C3B6E" />
          {[3, 7.5, 12, 16.5].map((y, rowIdx) =>
            [4, 9.5, 15, 20.5].map((x, colIdx) => (
              <circle key={`${rowIdx}-${colIdx}`} cx={x} cy={y} r="1" fill="#FFFFFF" />
            ))
          )}
        </svg>
      );
    case 'GB':
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="40" fill="#012169" />
          <path d="M0,0 L60,40 M60,0 L0,40" stroke="#FFFFFF" strokeWidth="7" />
          <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="3.5" />
          <path d="M30,0 V40 M0,20 H60" stroke="#FFFFFF" strokeWidth="11" />
          <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" strokeWidth="6.5" />
        </svg>
      );
    case 'CA':
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="15" height="40" fill="#D80621" />
          <rect x="15" width="30" height="40" fill="#FFFFFF" />
          <rect x="45" width="15" height="40" fill="#D80621" />
          <path
            d="M30 8 L32.2 14.5 L37.5 13 L35 19 L39 21 L34 24.5 L35 27.5 L30.8 26.8 L30.8 33 L29.2 33 L29.2 26.8 L25 27.5 L26 24.5 L21 21 L25 19 L22.5 13 L27.8 14.5 Z"
            fill="#D80621"
          />
        </svg>
      );
    case 'DE':
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="13.34" y="0" fill="#000000" />
          <rect width="60" height="13.34" y="13.33" fill="#DD0000" />
          <rect width="60" height="13.34" y="26.66" fill="#FFCE00" />
        </svg>
      );
    case 'NZ':
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="40" fill="#00247D" />
          <rect width="28" height="20" fill="#012169" />
          <path d="M0,0 L28,20 M28,0 L0,20" stroke="#FFFFFF" strokeWidth="3.5" />
          <path d="M0,0 L28,20 M28,0 L0,20" stroke="#CC142B" strokeWidth="1.8" />
          <path d="M14,0 V20 M0,10 H28" stroke="#FFFFFF" strokeWidth="5.5" />
          <path d="M14,0 V20 M0,10 H28" stroke="#CC142B" strokeWidth="3" />
          {[
            [45, 9],
            [52, 16],
            [39, 17],
            [45, 30],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="2.2" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.9" />
          ))}
        </svg>
      );
    case 'AU':
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="40" fill="#00008B" />
          <rect width="28" height="20" fill="#012169" />
          <path d="M0,0 L28,20 M28,0 L0,20" stroke="#FFFFFF" strokeWidth="3.5" />
          <path d="M0,0 L28,20 M28,0 L0,20" stroke="#CC142B" strokeWidth="1.8" />
          <path d="M14,0 V20 M0,10 H28" stroke="#FFFFFF" strokeWidth="5.5" />
          <path d="M14,0 V20 M0,10 H28" stroke="#CC142B" strokeWidth="3" />
          {[
            [14, 29, 3.2],
            [45, 9, 1.8],
            [51, 16, 1.8],
            [40, 17, 1.8],
            [45, 30, 1.8],
            [48, 22, 1.3],
          ].map(([cx, cy, r], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={r} fill="#FFFFFF" />
          ))}
        </svg>
      );
    default:
      return null;
  }
}
