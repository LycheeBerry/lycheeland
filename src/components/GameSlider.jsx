import { useRef } from 'react'
import PixelSprite from './PixelSprite'

const tints = { pink: 'bg-[#ffb3d6]', blue: 'bg-babyblue', lavender: 'bg-lavender', yellow: 'bg-[#ffd166]' }

// Sliding row of game thumbnails with pink arrow buttons, like an old game-portal menu.
export default function GameSlider({ projects, onOpen }) {
  const track = useRef(null)
  const slide = (dir) => track.current.scrollBy({ left: dir * track.current.clientWidth * 0.6, behavior: 'smooth' })
  const Arrow = ({ dir }) => (
    <button
      onClick={() => slide(dir)}
      aria-label={dir < 0 ? 'Previous games' : 'Next games'}
      className="grid size-12 flex-none place-items-center rounded-full border-[3px] border-ink bg-[radial-gradient(circle_at_35%_30%,#ffe3ef,#ff8fc1_60%,#e04f85)] text-xl text-white shadow-[inset_6px_6px_8px_#fff8] [text-shadow:1px_2px_0_#5a3d7a] transition hover:scale-110 active:scale-95"
    >
      {dir < 0 ? '◀' : '▶'}
    </button>
  )

  return (
    <nav aria-label="All games" data-mascot-avoid className="relative mx-auto w-full max-w-4xl pt-4">
      <span className="absolute left-1/2 top-0 z-10 -translate-x-1/2 rounded-lg border-[3px] border-ink bg-[#ffd166] px-3 font-pixel">✦ all games ✦</span>
      <div className="flex items-center gap-2 rounded-full border-4 border-ink bg-gradient-to-b from-white to-lilac px-3 py-2 shadow-[0_6px_0_#5a3d7a33,inset_0_-8px_0_#c9b6ff66] sm:gap-3">
        <Arrow dir={-1} />
        <div ref={track} className="flex flex-1 snap-x gap-3 overflow-x-auto px-1 py-2 [scrollbar-width:none]">
          {projects.map((p) => (
            <button
              key={p.id}
              onClick={() => onOpen(p)}
              className={`relative flex h-[86px] w-[140px] flex-none snap-start flex-col items-center justify-end overflow-hidden rounded-xl border-[3px] border-ink transition hover:-translate-y-0.5 focus-visible:outline-4 focus-visible:outline-[#ffd166] ${tints[p.color]}`}
            >
              <PixelSprite name={p.sprite} size={42} className="absolute top-1.5" />
              <b className="relative w-full border-t-[3px] border-ink bg-white text-center font-round text-sm leading-normal">{p.title}</b>
            </button>
          ))}
        </div>
        <Arrow dir={1} />
      </div>
    </nav>
  )
}
