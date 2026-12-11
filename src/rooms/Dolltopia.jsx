import { useState } from 'react'
import BubbleButton from '../components/BubbleButton'
import Hotspot from './Hotspot'
import Doll from '../components/Doll'

// Dolltopia: a starter dress-up room. Each wardrobe button cycles one layer.
const wardrobe = {
  hair: ['#6b3e26', '#f7d774', '#ff8fc1', '#5a3d7a'],
  top: ['#a9dcff', '#ff8fc1', '#c9b6ff', '#ffffff'],
  skirt: ['#c9b6ff', '#a9dcff', '#ffd166', '#ff8fc1'],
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
