// Simple paper doll. `look` sets the hair, top and skirt colors.
export default function Doll({ look = { hair: '#6b3e26', top: '#a9dcff', skirt: '#ff8fc1' }, className = 'h-full' }) {
  return (
    <svg viewBox="0 0 100 180" className={`${className} drop-shadow-[4px_6px_0_#5a3d7a22]`} aria-label="Paper doll">
      <path d="M28 40 Q50 0 72 40 L76 78 Q50 70 24 78 Z" fill={look.hair} />
      <rect x="44" y="58" width="12" height="12" fill="#ffe0cc" />
      <circle cx="50" cy="42" r="20" fill="#ffe0cc" />
      <path d="M30 38 Q50 14 70 38 Q60 26 50 28 Q40 26 30 38" fill={look.hair} />
      <circle cx="43" cy="44" r="2.5" fill="#5a3d7a" /><circle cx="57" cy="44" r="2.5" fill="#5a3d7a" />
      <circle cx="39" cy="50" r="3" fill="#ffb3d6" /><circle cx="61" cy="50" r="3" fill="#ffb3d6" />
      <path d="M46 52 Q50 56 54 52" stroke="#d6337a" strokeWidth="1.5" fill="none" />
      <path d="M34 70 H66 L64 102 H36 Z" fill={look.top} stroke="#5a3d7a" strokeWidth="1.5" />
      <path d="M36 100 H64 L76 134 H24 Z" fill={look.skirt} stroke="#5a3d7a" strokeWidth="1.5" />
      <rect x="40" y="134" width="6" height="34" fill="#ffe0cc" /><rect x="54" y="134" width="6" height="34" fill="#ffe0cc" />
      <ellipse cx="42" cy="170" rx="7" ry="4" fill="#d6337a" /><ellipse cx="58" cy="170" rx="7" ry="4" fill="#d6337a" />
    </svg>
  )
}
