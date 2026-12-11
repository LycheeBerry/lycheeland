import { projects } from './data/projects'
import Shop from './components/Shop'
import GameSlider from './components/GameSlider'
import Doll from './components/Doll'

const Cloud = ({ className }) => (
  <div className={`absolute h-10 rounded-full bg-white/90 before:absolute before:-top-6 before:left-5 before:size-12 before:rounded-full before:bg-white after:absolute after:-top-9 after:left-14 after:size-16 after:rounded-full after:bg-white ${className}`} />
)

// The lobby: a little street of shops plus a sliding menu of every game.
export default function Town({ onOpen }) {
  return (
    <div className="flex min-h-screen flex-col">
      <section className="relative flex flex-1 flex-col bg-gradient-to-b from-[#bfe6ff] to-[#e8f6ff] pt-6">
        <Cloud className="left-[8%] top-36 w-36" />
        <Cloud className="right-[10%] top-28 w-40" />
        <Cloud className="left-[46%] top-52 w-24 scale-75" />
        <header className="relative text-center">
          <a href="#/" className="absolute left-4 top-0 rounded-full border-[3px] border-ink bg-white px-3 py-0.5 font-round text-berry shadow-[0_3px_0_#5a3d7a33]">◀ home</a>
          <h1 className="font-round text-6xl font-extrabold leading-none text-white [-webkit-text-stroke:4px_var(--color-berry)] [paint-order:stroke] [text-shadow:0_6px_0_var(--color-bubblegum),0_10px_0_#5a3d7a33] sm:text-7xl">
            Lychee Land
          </h1>
          <p className="mt-3 inline-block border-[3px] border-ink bg-lavender px-8 py-0.5 font-pixel text-lg text-white [clip-path:polygon(0_0,100%_0,96%_50%,100%_100%,0_100%,4%_50%)] [text-shadow:2px_2px_0_var(--color-ink)]">
            ✦ welcome to town! ✦
          </p>
        </header>
        <div className="relative mt-auto flex items-end gap-6 overflow-x-auto px-6 pt-10 [scrollbar-width:none] lg:justify-center">
          {projects.filter((p) => p.shop).map((p) => <Shop key={p.id} project={p} onOpen={onOpen} />)}
        </div>
      </section>

      <div className="h-12 border-y-4 border-ink bg-[repeating-linear-gradient(90deg,#fff_0_40px,#ffe3ef_40px_80px)]" />

      <section className="relative bg-gradient-to-b from-[#ffe3ef] to-[#ffd0e3] px-4 pb-6 pt-4">
        <div className="absolute -top-[14.25rem] left-4 z-10 hidden flex-col-reverse items-start gap-1 md:flex">
          <Doll className="ml-2 h-40 w-24" />
          <p className="rounded-2xl border-[3px] border-ink bg-white px-3 py-1.5 text-sm">click a shop to walk in! ♡</p>
        </div>
        <GameSlider projects={projects} onOpen={onOpen} />
      </section>
    </div>
  )
}
