import DraggableSticker from '../components/DraggableSticker'
import Hotspot from './Hotspot'

// Decorate the room with stickers, then click the hotspot to visit the site.
export default function StickerRoom({ project }) {
  const stickers = project.stickers ?? ['⭐', '💖', '🌸']
  return (
    <div className="relative h-[60vh] min-h-80 overflow-hidden bg-gradient-to-b from-sky to-blush">
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-[repeating-linear-gradient(90deg,#ffd6e8_0_32px,#ece4ff_32px_64px)] border-t-4 border-ink/30" />
      <p className="absolute left-3 top-3 font-pixel text-sm opacity-70">drag the stickers around ✦</p>
      {stickers.map((s, i) => (
        <DraggableSticker key={i} start={{ x: 12 + i * 15, y: 30 + (i % 2) * 18 }} className="text-5xl">
          {s}
        </DraggableSticker>
      ))}
      <Hotspot project={project} className="bottom-[12%] right-[8%]" />
    </div>
  )
}
