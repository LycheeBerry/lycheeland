import { useEffect, useState } from 'react'
import { getProject } from './data/projects'
import RetroWindow from './components/RetroWindow'
import BubbleButton from './components/BubbleButton'
import Screenshot from './components/Screenshot'
import SparkleCursor from './components/SparkleCursor'
import Lychette from './components/Lychette'
import StickerRoom from './rooms/StickerRoom'
import Dolltopia from './rooms/Dolltopia'
import Town from './Town'
import Home from './Home'
import FlipPhone from './components/FlipPhone'

const rooms = { stickers: StickerRoom, dolltopia: Dolltopia }

// Hash routes keep deep links working on any static host: #/play/<id>
const readRoute = () => getProject(location.hash.match(/^#\/play\/(.+)$/)?.[1])
// '#/town' = the street of shops; anything else that isn't a room = the home page
const readPage = () => (location.hash === '#/town' ? 'town' : 'home')

export default function App() {
  const [playing, setPlaying] = useState(readRoute)
  const [preview, setPreview] = useState(null)
  const [page, setPage] = useState(readPage)

  useEffect(() => {
    const onHash = () => { setPlaying(readRoute()); setPage(readPage()); setPreview(null); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const Room = playing && rooms[playing.room]

  return (
    <>
      <SparkleCursor />
      {/* Lychette waves hello from her corner. The home page has its own perched Lychette. */}
      {(Room || page === 'town') && <Lychette />}
      {/* The pocket pixie's flip phone is docked on every page (home places its own) */}
      {(Room || page === 'town') && <FlipPhone className="fixed bottom-3 left-3 z-30 origin-bottom-left max-sm:scale-75" />}
      <div>
        {Room ? (
          <main className="mx-auto max-w-5xl px-4 py-8">
            <a href="#/town" className="mb-6 block text-center">
              <h1 className="font-round text-5xl font-extrabold text-white [-webkit-text-stroke:3px_var(--color-berry)] [paint-order:stroke] [text-shadow:0_5px_0_var(--color-bubblegum)]">
                Pixie Pop
              </h1>
            </a>
            <RetroWindow title={playing.title} onClose={() => (location.hash = '#/town')} className="animate-pop">
              <Room project={playing} />
            </RetroWindow>
          </main>
        ) : page === 'town' ? (
          <Town onOpen={setPreview} />
        ) : (
          <Home />
        )}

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
      </div>
    </>
  )
}
