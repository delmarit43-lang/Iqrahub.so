export default function IslamicPattern({ opacity = 0.05, className = '' }) {
  return (
    <div 
      className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="islamic-star-pattern" width="80" height="80" patternUnits="userSpaceOnUse">
            {/* 8-point geometric star pattern */}
            <path 
              d="M40 0 L48 24 L72 16 L56 36 L78 50 L54 58 L58 80 L38 66 L20 78 L26 56 L2 48 L22 36 L8 14 L32 22 Z" 
              fill="none" 
              stroke="#0D9488" 
              strokeWidth="0.75" 
            />
            <path 
              d="M40 10 L46 28 L64 22 L52 38 L68 48 L50 54 L54 70 L38 60 L24 68 L28 52 L12 46 L28 38 L16 22 L34 28 Z" 
              fill="none" 
              stroke="#D4AF37" 
              strokeWidth="0.5" 
              strokeDasharray="2,2"
            />
            <circle cx="40" cy="40" r="12" fill="none" stroke="#FFFFFF" strokeWidth="0.5" />
            <circle cx="0" cy="0" r="8" fill="none" stroke="#0D9488" strokeWidth="0.5" />
            <circle cx="80" cy="0" r="8" fill="none" stroke="#0D9488" strokeWidth="0.5" />
            <circle cx="0" cy="80" r="8" fill="none" stroke="#0D9488" strokeWidth="0.5" />
            <circle cx="80" cy="80" r="8" fill="none" stroke="#0D9488" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#islamic-star-pattern)" />
      </svg>
    </div>
  );
}
