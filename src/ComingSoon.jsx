import RetroWindow from './components/RetroWindow'
import SparkleCursor from './components/SparkleCursor'

// Public placeholder shown on the live site until Lychee Land launches.
export default function ComingSoon() {
  return (
    <main className="grid min-h-screen place-items-center p-4">
      <SparkleCursor />
      <RetroWindow title="lycheeland.exe" className="w-full max-w-md animate-pop text-center">
        <img src="/lychee.svg" alt="" className="animate-bob mx-auto size-24" />
        <h1 className="mt-4 font-pixel text-5xl text-berry [text-shadow:3px_3px_0_var(--color-lilac)]">Lychee Land</h1>
        <p className="mt-3 font-pixel text-xl">✦ coming soon ✦</p>
        <p className="mt-3">A little portal of games, art &amp; websites is being stitched together. Check back soon!</p>
        <div className="mx-auto mt-5 h-4 max-w-60 overflow-hidden pixel-border bg-white">
          <div className="h-full w-2/3 bg-[repeating-linear-gradient(90deg,var(--color-bubblegum)_0_10px,var(--color-lavender)_10px_20px)]" />
        </div>
        <p className="mt-2 font-pixel text-sm opacity-70">loading... 67%</p>
      </RetroWindow>
    </main>
  )
}
