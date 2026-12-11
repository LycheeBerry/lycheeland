import { useState } from 'react'
import BubbleButton from '../components/BubbleButton'
import Hotspot from './Hotspot'

// Dolltopia: a starter dress-up room. Each wardrobe button cycles one layer.
const wardrobe = {
  hair: ['#6b3e26', '#f7d774', '#ff8fc1', '#5a3d7a'],
  top: ['#a9dcff', '#ff8fc1', '#c9b6ff', '#ffffff'],
  skirt: ['#c9b6ff', '#a9dcff', '#ffd166', '#ff8fc1'],
}

function Doll({ look }) {
  return (
    <svg viewBox="0 0 100 180" className="h-full drop-shadow-[4px_6px_0_#5a3d7a22]" aria-label="Paper doll">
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

export default function Dolltopia({ project }) {
  const [picks, setPicks] = useState({ hair: 0, top: 0, skirt: 0 })
  const look = Object.fromEntries(Object.entries(picks).map(([k, i]) => [k, wardrobe[k][i]]))
  const next = (part) => setPicks((p) => ({ ...p, [part]: (p[part] + 1) % wardrobe[part].length }))

  return (
    <div className="relative flex h-[60vh] min-h-80 items-center justify-center gap-8 overflow-hidden bg-gradient-to-b from-lilac to-blush p-6">
      <div className="h-full py-4"><Doll look={look} /></div>
      <div className="flex flex-col gap-3">
        <p className="font-pixel text-xl">Dolltopia wardrobe</p>
        {Object.keys(wardrobe).map((part, i) => (
          <BubbleButton key={part} color={['pink', 'blue', 'lavender'][i]} onClick={() => next(part)}>
            change {part}
          </BubbleButton>
        ))}
      </div>
      <Hotspot project={project} className="bottom-[8%] right-[6%]" />
    </div>
  )
}
