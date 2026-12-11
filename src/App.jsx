import { useEffect, useState } from 'react'
import { projects, getProject } from './data/projects'
import RetroWindow from './components/RetroWindow'
import BubbleButton from './components/BubbleButton'
import GameTile from './components/GameTile'
import Screenshot from './components/Screenshot'
import SparkleCursor from './components/SparkleCursor'
import StickerRoom from './rooms/StickerRoom'
import Dolltopia from './rooms/Dolltopia'

const rooms = { stickers: StickerRoom, dolltopia: Dolltopia }

// Hash routes keep deep links working on any static host: #/play/<id>
const readRoute = () => getProject(location.hash.match(/^#\/play\/(.+)$/)?.[1])

export default function App() {
  const [playing, setPlaying] = useState(readRoute)
  const [preview, setPreview] = useState(null)

  useEffect(() => {
    const onHash = () => { setPlaying(readRoute()); setPreview(null) }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const Room = playing && rooms[playing.room]

  return (
    <>
      <SparkleCursor />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <header className="mb-8 text-center">
          <a href="#/" className="inline-block">
            <h1 className="font-pixel text-5xl text-berry [text-shadow:3px_3px_0_#fff,5px_5px_0_var(--color-lavender)] sm:text-7xl">
              Lychee Land
            </h1>
          </a>
          <p className="mt-2 font-pixel text-lg">✦ games, art &amp; little websites ✦</p>
        </header>

        {Room ? (
          <RetroWindow title={playing.title} onClose={() => (location.hash = '#/')} className="animate-pop">
            <Room project={playing} />
          </RetroWindow>
        ) : (
          <RetroWindow title="Game Lobby">
            <div className="grid grid-cols-2 gap-6 p-2 sm:grid-cols-3 lg:grid-cols-4">
              {projects.map((p) => <GameTile key={p.id} project={p} onOpen={setPreview} />)}
            </div>
          </RetroWindow>
        )}
      </main>

      {preview && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-ink/30 p-4" onClick={() => setPreview(null)}>
          <div className="w-full max-w-md animate-pop" onClick={(e) => e.stopPropagation()}>
            <RetroWindow title={preview.title} onClose={() => setPreview(null)}>
              <Screenshot project={preview} />
              <p className="my-4">{preview.blurb}</p>
              <div className="text-center">
                <BubbleButton color={preview.color} href={`#/play/${preview.id}`}>
                  ▶ Play
                </BubbleButton>
              </div>
            </RetroWindow>
          </div>
        </div>
      )}
    </>
  )
}
