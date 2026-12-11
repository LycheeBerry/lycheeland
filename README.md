# Lychee Land ✦

Leeann's portfolio, built as an early-2000s girls' game portal. Visitors pick a game tile in the lobby,
see a preview window, press **Play** to enter a little interactive room, and click the room's hotspot to
reach the real website.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

## Add a site

Everything lives in [`src/data/projects.js`](src/data/projects.js). Copy an entry, give it a unique `id`,
set its `url`, and optionally add a screenshot to `public/screenshots/` and point `screenshot` at it.
Pick a room with `room: 'stickers'` or `room: 'dolltopia'`.

## Layout

| Path | What it is |
| --- | --- |
| `src/components/RetroWindow.jsx` | Y2K window frame with glossy title bar |
| `src/components/BubbleButton.jsx` | Glossy candy button (button or link) |
| `src/components/GameTile.jsx` | One tile on the lobby grid |
| `src/components/DraggableSticker.jsx` | Pick-up-and-drop sticker for rooms |
| `src/components/SparkleCursor.jsx` | Sparkle trail behind the pointer |
| `src/rooms/StickerRoom.jsx` | Drag-the-stickers room |
| `src/rooms/Dolltopia.jsx` | Starter dress-up room |
| `src/rooms/Hotspot.jsx` | The clickable object that links to the real site |

Rooms use hash links (`#/play/<id>`), so deep links work on any static host with no rewrite rules.

## Coming soon mode

The live site (Vercel production, built from `main`) shows `src/ComingSoon.jsx`. Every preview build, including
the `dev` branch, shows the full lobby so you can check work in progress. To launch, set `comingSoon` to `false` in
`vite.config.js`.

## Deploy

- **Vercel**: import the repo, it detects Vite automatically.
- **Netlify**: import the repo, `netlify.toml` sets the build command and `dist` folder.

Then add the custom domain (for example `lycheeland.com`) in the host's domain settings.
