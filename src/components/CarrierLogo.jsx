export default function CarrierLogo({ carrier }) {
  switch (carrier) {
    case 'dhl':
      return (
        <svg viewBox="0 0 64 26" className="carrier-logo-svg" aria-hidden="true">
          <rect width="64" height="26" rx="5" fill="#FFCC00" />
          <text
            x="32"
            y="18.5"
            textAnchor="middle"
            fill="#D40511"
            fontSize="15"
            fontWeight="900"
            fontStyle="italic"
            fontFamily="Arial, sans-serif"
          >
            DHL
          </text>
        </svg>
      );
    case 'fedex':
      return (
        <svg viewBox="0 0 64 26" className="carrier-logo-svg" aria-hidden="true">
          <rect width="64" height="26" rx="5" fill="#FFFFFF" />
          <text
            x="32"
            y="18"
            textAnchor="middle"
            fontSize="14.5"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
          >
            <tspan fill="#4D148C">Fed</tspan>
            <tspan fill="#FF6600">Ex</tspan>
          </text>
        </svg>
      );
    case 'ups':
      return (
        <svg viewBox="0 0 64 26" className="carrier-logo-svg" aria-hidden="true">
          <rect width="64" height="26" rx="5" fill="#351C15" stroke="#FFB500" strokeWidth="1.6" />
          <text
            x="32"
            y="18"
            textAnchor="middle"
            fill="#FFB500"
            fontSize="14"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
          >
            UPS
          </text>
        </svg>
      );
    case 'dpd':
      return (
        <svg viewBox="0 0 64 26" className="carrier-logo-svg" aria-hidden="true">
          <rect width="64" height="26" rx="5" fill="#DC0032" />
          <text
            x="32"
            y="18"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="14.5"
            fontWeight="800"
            fontFamily="Arial, sans-serif"
          >
            dpd
          </text>
        </svg>
      );
    case 'aramex':
      return (
        <svg viewBox="0 0 64 26" className="carrier-logo-svg" aria-hidden="true">
          <rect width="64" height="26" rx="5" fill="#E30613" />
          <text
            x="32"
            y="17.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12.5"
            fontWeight="800"
            fontFamily="Arial, sans-serif"
          >
            aramex
          </text>
        </svg>
      );
    case 'cargo':
      return (
        <svg viewBox="0 0 64 26" className="carrier-logo-svg" aria-hidden="true">
          <rect width="64" height="26" rx="5" fill="#06377F" />
          <text
            x="32"
            y="17.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11.5"
            fontWeight="800"
            fontFamily="Arial, sans-serif"
          >
            CARGO
          </text>
        </svg>
      );
    default:
      return null;
  }
}
