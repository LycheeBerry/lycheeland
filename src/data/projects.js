// Every game tile in the lobby comes from this list.
// To add a site: copy an entry, give it a unique id, and drop a screenshot in /public/screenshots.
//
// room:     which mini room "Play" opens ('stickers' or 'dolltopia')
// color:    tile color, one of 'pink' | 'blue' | 'lavender'
// screenshot: optional path like '/screenshots/my-site.png' (a cute placeholder shows if missing)
// hotspot:  the clickable thing inside the room that sends visitors to the real site

export const projects = [
  {
    id: 'pixel-studio',
    title: 'Pixel Studio',
    tagline: 'Procreate pixel art gallery',
    blurb: 'A tiny gallery of hand-drawn pixel art and illustrations. Placeholder entry, swap in a real site.',
    url: 'https://example.com',
    color: 'pink',
    icon: '🎨',
    room: 'stickers',
    stickers: ['🍓', '🌸', '⭐', '🎀', '🍰'],
    hotspot: { label: 'Open the easel', icon: '🖼️' },
  },
  {
    id: 'likimi',
    title: 'Likimi',
    tagline: 'Sewing & pattern-making',
    blurb: 'Custom sewing projects and patterns. Placeholder entry, swap in a real site.',
    url: 'https://example.com',
    color: 'lavender',
    icon: '🧵',
    room: 'dolltopia',
    hotspot: { label: 'Visit the sewing room', icon: '🪡' },
  },
  {
    id: 'blender-garden',
    title: 'Blender Garden',
    tagline: '3D models & renders',
    blurb: 'Soft little 3D worlds made in Blender. Placeholder entry, swap in a real site.',
    url: 'https://example.com',
    color: 'blue',
    icon: '🧊',
    room: 'stickers',
    stickers: ['🫧', '🐚', '🌙', '💎', '🦋'],
    hotspot: { label: 'Step into the garden', icon: '🌷' },
  },
  {
    id: 'mystery-game',
    title: 'Coming Soon',
    tagline: 'A new game is hatching',
    blurb: 'Something new is on the way. Placeholder entry, swap in a real site.',
    url: 'https://example.com',
    color: 'pink',
    icon: '🥚',
    room: 'stickers',
    stickers: ['🐣', '💖', '✨', '🍬'],
    hotspot: { label: 'Peek inside the egg', icon: '🥚' },
  },
]

export const getProject = (id) => projects.find((p) => p.id === id)
