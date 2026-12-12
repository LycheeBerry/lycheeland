import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import LychetteSprite from './components/LychetteSprite'
import FlipPhone from './components/FlipPhone'
import AppCarousel from './components/AppCarousel'
import { apps, hotPicks, faves, freebies } from './data/home'
import { useMember, logIn, logOut } from './data/member'

// EverythingGirl-style front page, rebuilt so each block has one portfolio job:
// app bar = launch finished apps, Hot Picks = work in progress, Faves = other artists,
// Freebies = goodies from Leeann's art, heart = points. Lychette perches by the logo
// and flies down onto the heart when you log in.

const script = "font-['Leckerli_One']"
const chunky = "font-['Lilita_One']"

function Ribbon({ children }) {
  return (
    <span className={`absolute -top-5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-md bg-gradient-to-b from-[#ff7aa0] to-[#e8457a] px-6 py-1 text-xl text-white shadow-[0_3px_0_#b01f55] [text-shadow:0_2px_0_#b01f55] sm:text-2xl ${chunky}`}>
      {children}
    </span>
  )
}

// Intro: on the first visit of a page load, every block slaps on like a sticker, one after
// another (~1s total), and the logo goes "pop!". `pop(i)` = the i-th block in that order.
let introPlayed = false
const usePop = () => {
  const [on] = useState(() => !introPlayed)
  useEffect(() => { introPlayed = true }, [])
  return (i) => (on ? { className: 'animate-sticker-in', style: { '--i': i } } : { className: '', style: undefined })
}

const Panel = ({ title, className = '', style, children }) => (
  <section style={style} className={`relative rounded-[22px] border-4 border-white bg-[#fff4f8] px-3.5 pb-4 pt-8 shadow-[0_6px_0_#e7799d,0_10px_20px_#c2245a33] ${className}`}>
    <Ribbon>{title}</Ribbon>
    {children}
  </section>
)

function AppBar({ pop }) {
  return (
    <div style={pop.style} className={`${pop.className} mx-auto mb-3 flex max-w-[1100px] items-center gap-3 rounded-2xl border-4 border-white bg-white px-3 py-1.5 shadow-[0_4px_0_#e7799d]`}>
      <span className="shrink-0 font-pixel text-xs leading-tight text-berry max-sm:hidden">
        play my games at<b className={`block text-xl font-normal text-[#ff4f86] ${script}`}>Pixie Pop</b>
      </span>
      <AppCarousel apps={apps} label="Leeann's games and apps" />
    </div>
  )
}

function Login({ onLogin }) {
  const member = useMember()
  const [nick, setNick] = useState('')
  const field = 'w-full min-w-0 rounded-lg border-2 border-[#c2245a] bg-white px-2 py-0.5 text-base text-ink'
  const go = `inline-grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border-[3px] border-white bg-[radial-gradient(circle_at_35%_30%,#fff_0_8%,#ff9ab8_30%,#e0306a)] text-white shadow-[0_3px_0_#b01f55] ${script}`

  if (member.nick)
    return (
      <div className="relative text-white">
        <h2 className={`text-3xl leading-tight [text-shadow:2px_2px_0_#c2245a] ${chunky}`}>Welcome back, {member.nick}!</h2>
        <p className="mt-1">Lychette saved your spot ✦<br />Your pocket pixie texted you ✉</p>
        <p className="mt-3 inline-block rounded-xl bg-white px-3 py-1 font-pixel text-lg text-ink shadow-[0_3px_0_#c2245a]">✦ {member.points} points</p>
        <button type="button" onClick={logOut} className="ml-3 cursor-pointer text-sm underline">log out</button>
      </div>
    )

  return (
    <form
      className="relative text-white"
      onSubmit={(e) => { e.preventDefault(); onLogin(logIn(nick)) }}
    >
      <h2 className={`flex items-center gap-2 text-3xl [text-shadow:2px_2px_0_#c2245a] ${chunky}`}>
        NEW? Join now! <button type="submit" className={go} aria-label="Join">go</button>
      </h2>
      <h3 className={`mt-1 text-xl ${chunky}`}>Already a member? Log in!</h3>
      <label className="mt-1.5 flex items-center gap-2 font-['Caveat'] text-[22px]">
        Nickname: <input className={field} value={nick} onChange={(e) => setNick(e.target.value)} placeholder="nickname" autoComplete="nickname" />
      </label>
      <label className="mt-1.5 flex items-center gap-2 font-['Caveat'] text-[22px]">
        Password: <input className={field} type="password" placeholder="••••••••" autoComplete="current-password" />
        <button type="submit" className={go} aria-label="Log in">go</button>
      </label>
      <p className="mt-2 text-[11px] opacity-90">preview: any nickname works, nothing leaves your browser</p>
      <a href="#/town" className="mt-2 inline-block rounded-full bg-white px-3 py-0.5 font-round text-sm text-[#e0306a] shadow-[0_2px_0_#c2245a]">✦ just peeking? play as a guest ✦</a>
    </form>
  )
}

function Heart({ member, anchor, pop }) {
  return (
    <a href={member.nick ? '#/play/likimi' : '#/town'} style={pop.style} className={`${pop.className} relative mx-auto block aspect-[250/230] w-[240px] drop-shadow-[0_6px_0_#e7799d] transition-transform hover:scale-105`}>
      <span ref={anchor} className="absolute left-1/2 top-[4%] size-0" aria-hidden />
      <svg viewBox="0 0 250 230" className="absolute inset-0 size-full" aria-hidden>
        <defs>
          <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="2" fill="#fff8" /></pattern>
          <radialGradient id="gold" cx=".4" cy=".3"><stop offset="0" stopColor="#fff7d6" /><stop offset=".5" stopColor="#ffd166" /><stop offset="1" stopColor="#eaa63a" /></radialGradient>
        </defs>
        <path id="heart" d="M125 222C40 160 6 120 8 70 10 30 40 8 72 8c26 0 42 14 53 34C136 22 152 8 178 8c32 0 62 22 64 62 2 50-32 90-117 152Z" fill="url(#gold)" stroke="#fff" strokeWidth="7" />
        <path d="M125 222C40 160 6 120 8 70 10 30 40 8 72 8c26 0 42 14 53 34C136 22 152 8 178 8c32 0 62 22 64 62 2 50-32 90-117 152Z" fill="url(#dots)" />
        <path d="M125 205C52 150 26 116 28 72c2-30 24-46 46-46 22 0 38 14 51 38 13-24 29-38 51-38 22 0 44 16 46 46 2 44-24 78-97 133Z" fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="4 5" />
      </svg>
      <span className="absolute inset-x-5 bottom-[22%] top-[22%] flex flex-col items-center justify-center text-center">
        {member.nick ? (
          <>
            <b className={`text-xl font-normal text-berry ${chunky}`}>My Points</b>
            <b className={`text-4xl font-normal text-[#e0306a] [-webkit-text-stroke:1px_#fff] ${chunky}`}>✦ {member.points}</b>
            <i className={`not-italic text-[#8466d6] underline ${script}`}>spend in Dolltopia ▶</i>
          </>
        ) : (
          <>
            <b className={`text-xl font-normal leading-none text-berry ${chunky}`}>Join the</b>
            <b className={`text-[34px] font-normal leading-none text-[#e0306a] [-webkit-text-stroke:1px_#fff] ${chunky}`}>Sparkle<br />Club!</b>
            <i className={`not-italic text-[#8466d6] underline ${script}`}>earn points ✦</i>
          </>
        )}
      </span>
    </a>
  )
}

export default function Home() {
  const member = useMember()
  const page = useRef(null)
  const perch = useRef(null)
  const heart = useRef(null)
  const [spot, setSpot] = useState(null)
  const pop = usePop()
  const intro = Boolean(pop(0).className)
  const [pose, setPose] = useState(intro ? 'wave' : null) // waves hello as she pops in

  useEffect(() => {
    if (!intro) return
    const t = setTimeout(() => setPose((p) => (p === 'wave' ? null : p)), 2600)
    return () => clearTimeout(t)
  }, [intro])
  const [line, setLine] = useState('Hiii! I’m Lychette. Log in and watch me fly ✦')
  const [burst, setBurst] = useState(0)

  // Lychette's position = the perch by the logo, or the top of the heart once you're logged in.
  useLayoutEffect(() => {
    const place = () => {
      const a = (member.nick ? heart : perch).current, p = page.current
      if (!a || !p) return
      const r = a.getBoundingClientRect(), o = p.getBoundingClientRect()
      const w = member.nick ? 110 : Math.min(160, Math.max(90, o.width * 0.14))
      setSpot({ left: r.left - o.left - w / 2, top: r.top - o.top - w * 1.36, width: w })
    }
    place()
    const ro = new ResizeObserver(place)
    ro.observe(page.current)
    return () => ro.disconnect()
  }, [member.nick])

  const onLogin = (earned) => {
    setPose('leap')
    setBurst((b) => b + 1)
    setLine(earned ? `Yay, you’re here! +${earned} points ✦` : 'Welcome back! See you tomorrow for another point ✦')
    setTimeout(() => setPose('excited'), 700)
    setTimeout(() => setPose(null), 3200)
  }
  const tips = ['Psst! Hidden sparkles are tucked in every shop ✦', 'Check your flip phone, your pixie texts you when something new drops!', 'My Faves are sites Leeann thinks are super cool ♡', 'Hot Picks = what Leeann is making right now!']
  const [tip, setTip] = useState(0)
  const tap = () => {
    setLine(tips[tip % tips.length]); setTip((t) => t + 1)
    setPose('magic'); setTimeout(() => setPose(null), 2200)
  }

  return (
    <div className="min-h-screen bg-[repeating-linear-gradient(135deg,#ffc4da_0_22px,#ffd3e4_22px_44px)] px-3 py-4 sm:px-5">
      <AppBar pop={pop(0)} />
      <main ref={page} className="relative mx-auto max-w-[1100px] overflow-hidden rounded-[22px] border-4 border-ink bg-gradient-to-br from-[#ff8fae] via-[#ffb3c8] to-[#ffe2ec] pb-6">
        <div aria-hidden className="pointer-events-none absolute left-[40%] top-[-120px] h-[420px] w-[520px] bg-[radial-gradient(#fff9,#fff0_65%)]" />

        {/* top: login corner, logo, phone */}
        <div className="relative grid grid-cols-1 gap-4 lg:grid-cols-[360px_1fr_150px]">
          <div style={pop(1).style} className={`${pop(1).className} relative bg-[radial-gradient(circle_at_0_0,#ff6f97_0_70%,transparent_71%)] px-5 pb-6 pt-4 max-lg:bg-[#ff6f97] max-lg:rounded-b-[30px] lg:min-h-[260px]`}>
            <Login onLogin={onLogin} />
          </div>
          <div className="relative flex items-center justify-center pt-2 lg:justify-start">
            <h1 style={pop(2).style} className={`${pop(2).className} -rotate-6 text-[#ff4f86] [-webkit-text-stroke:4px_#fff] [paint-order:stroke] [text-shadow:0_5px_0_#c2245a,0_8px_10px_#c2245a55] leading-[.85] ${script}`}>
              <span className="block text-7xl sm:text-[96px]">Pixie</span>
              <span className="ml-[120px] block text-7xl sm:text-[92px]">Pop<small className="text-3xl"> ✦</small></span>
            </h1>
            {intro && (
              <span aria-hidden className="pointer-events-none absolute left-1/2 top-[18%] z-10 translate-x-[60%] motion-reduce:hidden">
                <span className={`animate-pop-word block rounded-2xl border-[3px] border-ink bg-white px-3 text-3xl text-[#e0306a] shadow-[3px_3px_0_#5a3d7a33] [animation-delay:250ms] ${chunky}`}>pop!</span>
                {Array.from({ length: 8 }, (_, i) => (
                  <span key={i} className="animate-burst absolute left-1/2 top-1/2 text-xl text-white [animation-delay:250ms] [animation-fill-mode:both] [text-shadow:0_0_8px_#ffd166]" style={{ '--deg': `${i * 45}deg` }}>✦</span>
                ))}
              </span>
            )}
            <span ref={perch} aria-hidden className="absolute bottom-[-6px] right-[6%] size-0 lg:right-[2%]" />
          </div>
          <div style={pop(8).style} className={`${pop(8).className} relative flex justify-end px-4 pt-3 max-lg:absolute max-lg:right-0 max-lg:top-0 max-lg:hidden`}>
            <FlipPhone />
          </div>
        </div>

        {/* Lychette: perched by the logo, flies to the heart on login */}
        {spot && (
          <div
            className="pointer-events-none absolute z-20 transition-[left,top,width] duration-[1400ms] ease-[cubic-bezier(.4,-0.3,.3,1.2)]"
            style={spot}
          >
            <button type="button" onClick={tap} aria-label="Lychette, tap for a tip" className="pointer-events-auto block w-full cursor-pointer">
              <div style={pop(9).style} className={pop(9).className}><div className="animate-float"><LychetteSprite pose={pose} /></div></div>
            </button>
            <p role="status" style={pop(10).style} className={`absolute -left-[155px] w-[150px] ${pop(10).className || 'animate-pop'} rounded-2xl border-[3px] border-ink bg-white px-3 py-2 text-sm leading-snug shadow-[3px_3px_0_#5a3d7a33] max-sm:hidden ${member.nick ? 'top-0' : 'top-[66%]'}`} key={line}>
              {line}
            </p>
          </div>
        )}
        {burst > 0 && (
          <div key={burst} aria-hidden className="pointer-events-none absolute z-30" style={{ left: spot?.left + spot?.width / 2, top: (spot?.top || 0) + (spot?.width || 0) * 1.2 }}>
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i} className="animate-burst absolute text-2xl text-white [text-shadow:0_0_10px_#ffd166]" style={{ '--deg': `${i * 30}deg` }}>{i % 2 ? '✦' : '♥'}</span>
            ))}
          </div>
        )}

        {/* body */}
        <div className="relative mt-8 grid grid-cols-1 gap-10 px-4 sm:px-6 lg:mt-2 lg:grid-cols-[320px_250px_1fr] lg:items-start lg:gap-6">
          <Panel title="Lychette's Hot Picks!" style={pop(3).style} className={`${pop(3).className} lg:-rotate-1`}>
            <p className="-mt-1 text-center font-['Caveat'] text-xl text-[#8466d6]">what Leeann's making right now</p>
            {hotPicks.map((h) => (
              <a key={h.label} href={h.url} className="mt-2.5 flex items-center gap-3 rounded-2xl bg-white p-2 shadow-[0_3px_0_#f3b6ca] transition-transform hover:-translate-y-0.5">
                <span className="grid h-[60px] w-[68px] shrink-0 place-items-center rounded-xl border-[3px] border-[#ffb3c8] text-3xl" style={{ background: h.bg }}>{h.icon}</span>
                <span><b className={`block text-[23px] font-normal leading-none ${chunky}`} style={{ color: h.color }}>{h.label}</b><span className="text-sm">{h.text}</span></span>
              </a>
            ))}
          </Panel>

          <div className="flex flex-col items-center gap-4 lg:pt-16">
            <Heart member={member} anchor={heart} pop={pop(4)} />
            <a href="#/town" style={pop(5).style} className={`${pop(5).className} rounded-full bg-white px-4 py-0.5 font-round text-[#4a90c9] shadow-[0_3px_0_#9cc6e8]`}>🏠 enter the town ▶</a>
          </div>

          <div className="flex flex-col gap-10 lg:gap-6 lg:pt-6">
            <Panel title="Lychette's Faves" style={pop(6).style} className={`${pop(6).className} lg:rotate-[.8deg]`}>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {faves.map((f) => (
                  <a key={f.title} href={f.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-xl bg-white p-1.5 text-xs leading-tight shadow-[0_3px_0_#f3b6ca] hover:-translate-y-0.5 transition-transform">
                    <span className="relative h-14 w-[68px] shrink-0 overflow-hidden rounded-lg before:absolute before:inset-x-0 before:top-0 before:h-2 before:bg-black/10" style={{ background: f.shot }} />
                    <span><b className="block font-round text-[15px] leading-none text-berry">{f.title}</b><span className="text-[#8466d6]">{f.note}</span></span>
                  </a>
                ))}
              </div>
              <a href="#" className="absolute -bottom-3.5 right-4 rounded-full bg-[#8466d6] px-3 py-0.5 font-round text-sm text-white shadow-[0_3px_0_var(--color-ink)]">see all faves ▶</a>
            </Panel>
            <section style={pop(7).style} className={`${pop(7).className} flex flex-wrap items-center gap-2 rounded-[22px] border-4 border-white bg-[#fff4f8] px-3 py-2 shadow-[0_6px_0_#e7799d]`}>
              <h2 className={`whitespace-nowrap text-[22px] text-[#ff4f86] ${chunky}`}>Freebies!</h2>
              {freebies.map((f) => (
                <a key={f.label} href={f.url} className="min-w-16 flex-1 rounded-xl border-2 border-[#ffc2d6] bg-white px-1 py-1 text-center font-round text-xs leading-tight">
                  <span className="block text-lg">{f.icon}</span>{f.label}
                </a>
              ))}
            </section>
          </div>
        </div>
      </main>
      <p className="mt-3 text-center font-round text-sm text-[#c2245a]">
        💌 <a href="mailto:hello@example.com" className="underline">Mail Lychette</a> (contact &amp; commissions) · 📄 <a href="#" className="underline">Plain résumé view</a> · 📖 <a href="#" className="underline">Sign the guestbook</a> · © 2026 Leeann
      </p>
      <FlipPhone className="fixed bottom-3 left-3 z-30 origin-bottom-left max-sm:scale-75 lg:hidden" />
    </div>
  )
}
