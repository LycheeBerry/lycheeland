import { useRef, useState } from 'react'

const LAUNCH_MS = 1400 // how long the little pop-up plays before the page opens

// Placeholder "snippet" of an app until Leeann draws the real one (set `snippet: '/snippets/x.png'`).
function Snippet({ app }) {
  if (app.snippet) return <img src={app.snippet} alt="" className="size-full object-cover" draggable="false" />
  return (
    <span className="relative block size-full" style={{ background: app.bg }}>
      {/* a fake little app window */}
      <span className="absolute inset-x-2 top-1.5 h-[46%] rounded-md bg-white/75 shadow-[0_1px_0_#0002]">
        <span className="absolute left-1.5 top-1.5 flex gap-0.5">
          {['#ff7aa8', '#ffd166', '#7ccf8a'].map((c) => <i key={c} className="size-1.5 rounded-full" style={{ background: c }} />)}
        </span>
        <span className="absolute inset-x-1.5 bottom-1.5 h-1.5 rounded-full bg-black/10" />
        <span className="absolute right-2 top-0 text-2xl leading-[2.2rem]">{app.icon}</span>
      </span>
      <b className="absolute inset-x-0 bottom-1 text-center font-['Lilita_One'] text-[15px] font-normal text-white [text-shadow:0_2px_0_#0004]">{app.title}</b>
    </span>
  )
}

// The tile's EverythingGirl-style "opening..." pop-up, played inside the tile while the page loads.
function Launching({ app }) {
  return (
    <span className="absolute inset-0 grid animate-pop place-items-center overflow-hidden bg-[radial-gradient(circle,#fff_0_35%,#ffd6e8)]">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <span key={i} aria-hidden className="animate-burst absolute left-1/2 top-1/2 text-sm text-[#ff7aa8]" style={{ '--deg': `${i * 60}deg`, animationDelay: `${(i % 3) * 0.15}s`, animationIterationCount: 'infinite' }}>✦</span>
      ))}
      <span className="relative flex flex-col items-center">
        <span className="animate-[tile-bounce_.5s_ease-in-out_infinite_alternate] text-2xl leading-none">{app.icon}</span>
        <span className="mt-1 h-1.5 w-20 overflow-hidden rounded-full border border-ink/40 bg-white">
          <span className="block h-full animate-[tile-load_1.4s_ease-out_forwards] bg-[linear-gradient(90deg,#ff7aa8,#c9b6ff)]" />
        </span>
        <span className="mt-0.5 font-pixel text-[10px] text-berry">opening {app.title}…</span>
      </span>
    </span>
  )
}

// Scrolling game bar like the old portal "more fun sites" strips: rectangle tiles in a glossy frame,
// arrows (or swipe) to scroll, wraps around at the ends. Clicking a tile plays a pop-up inside it, then opens.
export default function AppCarousel({ apps, label }) {
  const track = useRef(null)
  const [opening, setOpening] = useState(null)

  const scroll = (dir) => {
    const el = track.current
    if (!el) return
    const step = el.firstElementChild?.offsetWidth + 10 || 160
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
    const atStart = el.scrollLeft <= 4
    if (dir > 0 && atEnd) el.scrollTo({ left: 0, behavior: 'smooth' })
    else if (dir < 0 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' })
    else el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  const open = (e, app) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return // let new-tab clicks through
    e.preventDefault()
    if (opening) return
    const go = () => { location.href = app.url; setOpening(null) }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return go()
    setOpening(app.id)
    setTimeout(go, LAUNCH_MS)
  }

  const arrow = 'grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border-[3px] border-white bg-[radial-gradient(circle_at_35%_30%,#fff_0_10%,#ff9ab8_35%,#e0306a)] text-white shadow-[0_2px_0_#b01f55] active:translate-y-px focus-visible:outline-3 focus-visible:outline-[#ffd166]'

  return (
    <nav aria-label={label} className="flex min-w-0 flex-1 items-center gap-2 rounded-2xl border-[3px] border-white bg-gradient-to-b from-[#ff8fb8] to-[#e8457a] px-2 py-1.5 shadow-[inset_0_2px_0_#fff6,0_3px_0_#b01f55]">
      <button type="button" onClick={() => scroll(-1)} className={arrow} aria-label="Scroll games left">◀</button>
      <div
        ref={track}
        className="flex min-w-0 flex-1 snap-x snap-mandatory gap-2.5 overflow-x-auto scroll-smooth rounded-lg py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onKeyDown={(e) => { if (e.key === 'ArrowRight') scroll(1); if (e.key === 'ArrowLeft') scroll(-1) }}
      >
        {apps.map((a) => (
          <a
            key={a.id}
            href={a.url}
            onClick={(e) => open(e, a)}
            aria-label={`Play ${a.title}`}
            aria-busy={opening === a.id}
            className={`gloss relative block h-[68px] w-[150px] shrink-0 snap-start overflow-hidden rounded-lg border-[3px] border-white shadow-[0_2px_0_#b01f55] transition-transform hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-3 focus-visible:outline-[#ffd166]`}
          >
            <Snippet app={a} />
            {opening === a.id && <Launching app={a} />}
          </a>
        ))}
      </div>
      <button type="button" onClick={() => scroll(1)} className={arrow} aria-label="Scroll games right">▶</button>
    </nav>
  )
}
