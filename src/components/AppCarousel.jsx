import { useEffect, useRef, useState } from 'react'

const LAUNCH_MS = 1400 // how long the little pop-up plays before the page opens
const COPIES = 3 // the list is drawn 3 times; we stay in the middle copy so it loops with no pause
const TILE = 140 // tile width incl. its white divider; the box is sized so both ends cut a tile exactly in half
const ARROW = 40 // heart arrow button width
const GAP = 6

// Placeholder "snippet" of an app until Leeann draws the real one (set `snippet: '/snippets/x.png'`).
function Snippet({ app }) {
  if (app.snippet) return <img src={app.snippet} alt="" className="size-full object-cover" draggable="false" />
  return (
    <span className="relative block size-full" style={{ background: app.bg }}>
      <span className="absolute inset-x-2 top-1 h-[44%] rounded-md bg-white/75 shadow-[0_1px_0_#0002]">
        <span className="absolute left-1.5 top-1 flex gap-0.5">
          {['#ff7aa8', '#ffd166', '#7ccf8a'].map((c) => <i key={c} className="size-1.5 rounded-full" style={{ background: c }} />)}
        </span>
        <span className="absolute inset-x-1.5 bottom-1 h-1 rounded-full bg-black/10" />
        <span className="absolute right-2 top-0 text-xl leading-[1.6rem]">{app.icon}</span>
      </span>
      <b className="absolute inset-x-0 bottom-0.5 text-center font-['Lilita_One'] text-sm font-normal text-white [text-shadow:0_2px_0_#0004]">{app.title}</b>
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
        <span className="animate-[tile-bounce_.5s_ease-in-out_infinite_alternate] text-xl leading-none">{app.icon}</span>
        <span className="mt-1 h-1.5 w-20 overflow-hidden rounded-full border border-ink/40 bg-white">
          <span className="block h-full animate-[tile-load_1.4s_ease-out_forwards] bg-[linear-gradient(90deg,#ff7aa8,#c9b6ff)]" />
        </span>
        <span className="mt-0.5 font-pixel text-[10px] text-berry">opening {app.title}…</span>
      </span>
    </span>
  )
}

// Hover pop-out: the game's character peeks up over the box with a name tag, like the old portal strips.
// Uses `app.peek` art when Leeann draws it; until then the app's icon in a glossy bubble stands in.
function Peek({ app, x }) {
  return (
    <span aria-hidden className="pointer-events-none absolute bottom-[10px] z-20 flex -translate-x-1/2 flex-col items-center" style={{ left: x }}>
      <span className="animate-[peek-up_.28s_cubic-bezier(.3,1.6,.5,1)_both] origin-bottom">
        {app.peek ? (
          <img src={app.peek} alt="" className="h-20 w-auto drop-shadow-[0_3px_0_#0003]" draggable="false" />
        ) : (
          <span className="grid size-14 place-items-center rounded-full border-[3px] border-white text-3xl shadow-[0_4px_0_#0002,inset_0_-6px_10px_#0002]" style={{ background: `radial-gradient(circle at 40% 30%, #fff, ${app.bg ? '#ffd6e8' : '#ffd6e8'} 55%, #ff9ab8)` }}>
            <span className="animate-[tile-bounce_.5s_ease-in-out_infinite_alternate]">{app.icon}</span>
          </span>
        )}
      </span>
      <span className="-mt-1 animate-[peek-up_.28s_.05s_cubic-bezier(.3,1.6,.5,1)_both] whitespace-nowrap rounded-full border-2 border-white bg-[#a9dcff] px-3 font-round text-xs font-bold text-[#2f5d8a] shadow-[0_2px_0_#5b9bd5]" style={{ transform: 'translateY(28px)' }}>
        {app.title}
      </span>
    </span>
  )
}

// A puffy heart turned on its side so its point is the arrow.
function HeartArrow({ dir, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir < 0 ? 'Scroll games left' : 'Scroll games right'}
      className="w-10 shrink-0 cursor-pointer rounded-full p-0.5 transition-transform hover:scale-110 active:scale-95 focus-visible:outline-3 focus-visible:outline-[#ffd166]"
    >
      <svg viewBox="0 0 40 36" className={`h-8 w-9 drop-shadow-[0_2px_0_#b01f55] ${dir < 0 ? 'rotate-90' : '-rotate-90'}`} aria-hidden>
        <defs>
          <radialGradient id={`ha${dir}`} cx=".35" cy=".3"><stop offset="0" stopColor="#fff" /><stop offset=".35" stopColor="#ff9ab8" /><stop offset="1" stopColor="#e0306a" /></radialGradient>
        </defs>
        <path d="M20 34C8 25 2 19 2 11 2 5 7 1 12 1c4 0 6.5 2 8 5 1.5-3 4-5 8-5 5 0 10 4 10 10 0 8-6 14-18 23Z" fill={`url(#ha${dir})`} stroke="#fff" strokeWidth="2.5" />
        <ellipse cx="11" cy="9" rx="4" ry="2.5" fill="#fff" opacity=".7" transform="rotate(-30 11 9)" />
      </svg>
    </button>
  )
}

// Scrolling game bar like the old portal "more fun sites" strips: tiles boxed edge-to-edge in a glossy frame,
// heart arrows outside the box, swipe on touch. Loops forever with no jump back to the start.
export default function AppCarousel({ apps, label }) {
  const track = useRef(null)
  const nav = useRef(null)
  const [opening, setOpening] = useState(null)
  const [peek, setPeek] = useState(null) // { app, x } of the hovered tile
  const [full, setFull] = useState(3) // whole tiles visible between the two half tiles

  // Fit as many whole tiles as the bar allows, plus a half tile on each end, so both ends match.
  useEffect(() => {
    const el = nav.current
    if (!el) return
    const fit = () => {
      const room = el.clientWidth - 2 * (ARROW + GAP) - 6
      setFull(Math.max(1, Math.floor(room / TILE) - 1))
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const loop = Array.from({ length: COPIES }, (_, c) => apps.map((a) => ({ ...a, key: `${c}-${a.id}`, clone: c !== 1 }))).flat()

  // Keep the view inside the middle copy: when it drifts into a side copy, hop by one copy width (invisible).
  useEffect(() => {
    const el = track.current
    if (!el) return
    const copy = () => el.scrollWidth / COPIES
    el.scrollLeft = copy() - TILE / 2
    let t
    const recenter = () => {
      const w = copy()
      if (el.scrollLeft < w * 0.5) el.scrollLeft += w
      else if (el.scrollLeft > w * 1.5) el.scrollLeft -= w
    }
    const onScroll = () => { setPeek(null); clearTimeout(t); t = setTimeout(recenter, 120) }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => { clearTimeout(t); el.removeEventListener('scroll', onScroll) }
  }, [apps.length])

  const scroll = (dir) => {
    const el = track.current
    el?.scrollBy({ left: dir * TILE, behavior: 'smooth' })
  }

  const showPeek = (e, app) => {
    const r = e.currentTarget.getBoundingClientRect(), n = nav.current.getBoundingClientRect(), t = track.current.getBoundingClientRect()
    const mid = Math.min(Math.max(r.left + r.width / 2, t.left + 30), t.right - 30) // keep it over the visible box
    setPeek({ app, x: mid - n.left })
  }

  const open = (e, app) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return // let new-tab clicks through
    e.preventDefault()
    if (opening) return
    const go = () => { location.href = app.url; setOpening(null) }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return go()
    setOpening(app.key)
    setTimeout(go, LAUNCH_MS)
  }

  return (
    <nav ref={nav} aria-label={label} className="relative flex min-w-0 flex-1 items-center justify-center gap-1.5">
      <HeartArrow dir={-1} onClick={() => scroll(-1)} />
      <div className="shrink-0 rounded-xl bg-[#e0306a] p-[3px] shadow-[inset_0_2px_0_#fff6,0_3px_0_#b01f55]">
        <div
          ref={track}
          style={{ width: (full + 1) * TILE, scrollPaddingInline: TILE / 2 }}
          className="flex snap-x snap-mandatory overflow-x-auto rounded-lg bg-white [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          onKeyDown={(e) => { if (e.key === 'ArrowRight') scroll(1); if (e.key === 'ArrowLeft') scroll(-1) }}
        >
          {loop.map((a) => (
            <a
              key={a.key}
              href={a.url}
              onClick={(e) => open(e, a)}
              onMouseEnter={(e) => showPeek(e, a)}
              onFocus={(e) => showPeek(e, a)}
              onMouseLeave={() => setPeek(null)}
              onBlur={() => setPeek(null)}
              aria-label={`Play ${a.title}`}
              aria-hidden={a.clone || undefined}
              tabIndex={a.clone ? -1 : undefined}
              aria-busy={opening === a.key}
              className="gloss relative block h-[52px] w-[140px] shrink-0 box-border snap-start overflow-hidden border-r-2 border-white hover:brightness-110 focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-[#ffd166]"
            >
              <Snippet app={a} />
              {opening === a.key && <Launching app={a} />}
            </a>
          ))}
        </div>
      </div>
      <HeartArrow dir={1} onClick={() => scroll(1)} />
      {peek && !opening && <Peek key={peek.app.key} app={peek.app} x={peek.x} />}
    </nav>
  )
}
