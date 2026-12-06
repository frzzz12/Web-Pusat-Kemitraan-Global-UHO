// Crisp vector country flags for the 10 supported languages
// (Rendered as SVG rather than Unicode emojis so flags appear consistently on Windows & all browsers)

export default function FlagIcon({ code, className = 'w-5 h-3.5' }) {
  const baseClass = `${className} rounded-[2px] border border-black/10 flex-shrink-0 overflow-hidden inline-block`

  switch (code) {
    case 'id':
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="8" fill="#CE1126" />
          <rect y="8" width="24" height="8" fill="#FFFFFF" />
        </svg>
      )

    case 'en':
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0 L24 16 M24 0 L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
          <path d="M0 0 L24 16 M24 0 L0 16" stroke="#C8102E" strokeWidth="1.6" />
          <path d="M12 0 V16 M0 8 H24" stroke="#FFFFFF" strokeWidth="4.8" />
          <path d="M12 0 V16 M0 8 H24" stroke="#C8102E" strokeWidth="2.8" />
        </svg>
      )

    case 'pt':
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="9.6" height="16" x="0" fill="#006600" />
          <rect width="14.4" height="16" x="9.6" fill="#FF0000" />
          <circle cx="9.6" cy="8" r="3.2" fill="#FFCC00" />
          <rect x="8.3" y="6.6" width="2.6" height="2.8" rx="0.6" fill="#FFFFFF" stroke="#003399" strokeWidth="0.6" />
        </svg>
      )

    case 'tet':
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#DC241F" />
          <polygon points="0,0 12,8 0,16" fill="#FFC726" />
          <polygon points="0,0 8.5,8 0,16" fill="#0A0A0A" />
          <polygon points="3.1,5.6 3.7,7.2 5.4,7.2 4.1,8.2 4.6,9.8 3.1,8.9 1.7,9.8 2.2,8.2 0.9,7.2 2.6,7.2" fill="#FFFFFF" transform="rotate(-18 3.1 8)" />
        </svg>
      )

    case 'ja':
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <circle cx="12" cy="8" r="4.5" fill="#BC002D" />
        </svg>
      )

    case 'ko':
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <circle cx="12" cy="8" r="3.8" fill="#CD2E3A" />
          <path d="M8.2 8 A3.8 3.8 0 0 0 15.8 8 A1.9 1.9 0 0 1 12 8 A1.9 1.9 0 0 0 8.2 8 Z" fill="#0047A0" />
          <g stroke="#0A0A0A" strokeWidth="1" strokeLinecap="butt">
            <line x1="4" y1="4.5" x2="6.2" y2="2.5" />
            <line x1="5" y1="5.5" x2="7.2" y2="3.5" />
            <line x1="17.8" y1="2.5" x2="20" y2="4.5" />
            <line x1="16.8" y1="3.5" x2="19" y2="5.5" />
            <line x1="4" y1="11.5" x2="6.2" y2="13.5" />
            <line x1="5" y1="10.5" x2="7.2" y2="12.5" />
            <line x1="17.8" y1="13.5" x2="20" y2="11.5" />
            <line x1="16.8" y1="12.5" x2="19" y2="10.5" />
          </g>
        </svg>
      )

    case 'zh-CN':
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#DE2910" />
          <polygon points="5,2.2 5.7,4.2 7.8,4.2 6.1,5.4 6.7,7.4 5,6.2 3.3,7.4 3.9,5.4 2.2,4.2 4.3,4.2" fill="#FFDE00" />
          <circle cx="9.5" cy="2.4" r="0.65" fill="#FFDE00" />
          <circle cx="10.8" cy="3.9" r="0.65" fill="#FFDE00" />
          <circle cx="10.8" cy="5.8" r="0.65" fill="#FFDE00" />
          <circle cx="9.5" cy="7.3" r="0.65" fill="#FFDE00" />
        </svg>
      )

    case 'ar':
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#006C35" />
          <path d="M5.5 6.2 H18.5 M7 4.6 H17 M9.5 7.7 H14.5" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M6 10.8 H18 L17 11.7 H6 Z" fill="#FFFFFF" />
        </svg>
      )

    case 'fr':
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="8" height="16" x="0" fill="#002395" />
          <rect width="8" height="16" x="8" fill="#FFFFFF" />
          <rect width="8" height="16" x="16" fill="#ED2939" />
        </svg>
      )

    case 'de':
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="5.33" y="0" fill="#0A0A0A" />
          <rect width="24" height="5.34" y="5.33" fill="#DD0000" />
          <rect width="24" height="5.33" y="10.67" fill="#FFCE00" />
        </svg>
      )

    case 'es':
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="4" y="0" fill="#AA151B" />
          <rect width="24" height="8" y="4" fill="#F1BF00" />
          <rect width="24" height="4" y="12" fill="#AA151B" />
          <rect x="6" y="5.5" width="3" height="5" rx="0.8" fill="#AA151B" />
        </svg>
      )

    default:
      return null
  }
}
