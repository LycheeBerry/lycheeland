import { useState } from 'react'
import { texts } from '../data/home'

// Placeholder pocket pixie (Leeann will draw the real one). Each letter is one pixel.
const PAL = {
  idle: ['..k....k..', '.kpk..kpk.', '.kppkkppk.', 'kppppppppk', 'kpkppppkpk', 'kppppppppk', 'kplpwwplpk', '.kppppppk.', '..kkkkkk..'],
  happy: ['..k....k..', '.kpk..kpk.', '.kppkkppk.', 'kppppppppk', 'kkpkppkpkk', 'kppppppppk', 'kplwwwwlpk', '.kppwwppk.', '..kkkkkk..'],
  sleep: ['..........', '..k....k..', '.kpk..kpk.', 'kppkkkkppk', 'kppppppppk', 'kpkkppkkpk', 'kplppppplk', '.kppppppk.', '..kkkkkk..'],
}
const INK = { k: '#5a3d7a', p: '#ffb3d6', w: '#e04f85', l: '#ff7aa8' }

function Pixie({ mood }) {
  const rows = PAL[mood] || PAL.idle
  return (
    <svg viewBox="0 0 10 9" className="mx-auto w-16 animate-bob" shapeRendering="crispEdges" aria-hidden>
      {rows.flatMap((row, y) => [...row].map((c, x) => (c === '.' ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={INK[c]} />)))}
    </svg>
  )
}

const KEYS = [
  { id: 'feed', label: 'feed', say: 'nom nom! sparkle berries are my fave ♡', mood: 'happy' },
  { id: 'play', label: 'play', say: 'wheee! let’s explore the garden soon ✦', mood: 'happy' },
  { id: 'dress', label: 'dress', say: 'new outfits unlock as you explore town!', mood: 'happy' },
  { id: 'nap', label: 'nap', say: 'zzz…', mood: 'sleep' },
  { id: 'txt', label: 'txt', mood: 'idle' },
  { id: 'charm', label: 'charm', say: 'every shop you visit gives me a charm ✧', mood: 'happy' },
]

// The pocket pixie's Y2K flip phone. Closed: a little phone with an unread-text badge.
// Click to flip it open: the pixie on screen + keypad actions. The "txt" key reads the newest news.
export default function FlipPhone({ className = '' }) {
  const [open, setOpen] = useState(false)
  const [msg, setMsg] = useState(0)
  const [line, setLine] = useState('hiii! tap a key ♡')
  const [mood, setMood] = useState('idle')
  const [unread, setUnread] = useState(texts.length)

  const press = (k) => {
    if (k.id === 'txt') {
      setLine(`✉ ${texts[msg % texts.length]}`)
      setMsg((m) => m + 1)
      setUnread((u) => Math.max(0, u - 1))
    } else setLine(k.say)
    setMood(k.mood)
  }

  return (
    <div className={`w-[132px] select-none ${className}`} data-mascot-avoid>
      {/* top half: screen (flips up when opened) */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? 'Close the flip phone' : `Open the flip phone${unread ? `, ${unread} new texts` : ''}`}
        className="relative block w-full cursor-pointer rounded-[22px] border-[3px] border-ink bg-bubblegum p-2.5 shadow-[0_4px_0_#c2245a] focus-visible:outline-4 focus-visible:outline-[#ffd166]"
      >
        <div className="rounded-[10px] border-2 border-ink bg-sky">
          <p className="rounded-t-[8px] bg-babyblue px-1.5 text-left font-pixel text-[10px] leading-4">▮▮▮ ♥ {open ? 'pixie' : '12:04'}</p>
          {open ? (
            <div className="px-1 pb-1.5 pt-1">
              <Pixie mood={mood} />
              <p role="status" className="mt-1 min-h-[2.6em] rounded bg-white px-1 font-pixel text-[10px] leading-tight text-[#e04f85]">{line}</p>
            </div>
          ) : (
            <div className="grid h-[86px] place-items-center">
              <span className="text-3xl">💗</span>
            </div>
          )}
        </div>
        {!open && unread > 0 && (
          <span className="absolute -right-2 -top-2 grid size-7 place-items-center rounded-full border-2 border-white bg-[#e0306a] font-pixel text-sm text-white">✉{unread}</span>
        )}
      </button>

      {open && (
        <div className="animate-pop">
          <div className="mx-auto h-3 w-8 border-x-[3px] border-ink bg-[#e04f85]" />
          <div className="grid grid-cols-3 gap-1.5 rounded-[18px] border-[3px] border-ink bg-blush p-2.5 shadow-[0_4px_0_#c2245a]">
            {KEYS.map((k) => (
              <button
                key={k.id}
                type="button"
                onClick={() => press(k)}
                className="min-h-7 cursor-pointer rounded-full border-2 border-[#c2245a] bg-white font-round text-[11px] leading-none text-[#c2245a] active:translate-y-px focus-visible:outline-2 focus-visible:outline-[#c2245a]"
              >
                {k.label}
              </button>
            ))}
          </div>
          <p className="mt-1 text-center text-lg leading-none" aria-hidden>⭐🍓</p>
        </div>
      )}
    </div>
  )
}
