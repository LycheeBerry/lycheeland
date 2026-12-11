// Every game in Lychee Land comes from this list.
// To add a site: copy an entry, give it a unique id, and drop a screenshot in /public/screenshots.
//
// color:      card color, one of 'pink' | 'blue' | 'lavender' | 'yellow'
// sprite:     pixel icon from src/data/sprites.js
// shop:       optional storefront on the town street. building is 'gallery' | 'greenhouse' | 'boutique' | 'arcade'.
//             Projects without a shop still appear in the sliding game menu.
// screenshot: optional path like '/screenshots/my-site.png' (a cute placeholder shows if missing)
// room:       which mini room "Play" opens ('stickers' or 'dolltopia')
// hotspot:    the clickable thing inside the room that sends visitors to the real site

export const projects = [
  {
    id: 'pixel-studio',
    title: 'Pixel Studio',
    tagline: 'Procreate pixel art gallery',
    blurb: 'A tiny gallery of hand-drawn pixel art and illustrations. Placeholder entry, swap in a real site.',
    url: 'https://example.com',
    color: 'pink',
    sprite: 'heart',
    shop: { name: '🎨 Pixel Gallery', building: 'gallery' },
    room: 'stickers',
    stickers: ['🍓', '🌸', '⭐', '🎀', '🍰'],
    hotspot: { label: 'Open the easel', icon: '🖼️' },
  },
  {
    id: 'blender-garden',
    title: 'Blender Garden',
    tagline: '3D models & renders',
    blurb: 'Soft little 3D worlds made in Blender. Placeholder entry, swap in a real site.',
    url: 'https://example.com',
    color: 'blue',
    sprite: 'cube',
    shop: { name: '🧊 Blender Greenhouse', building: 'greenhouse' },
    room: 'stickers',
    stickers: ['🫧', '🐚', '🌙', '💎', '🦋'],
    hotspot: { label: 'Step into the garden', icon: '🌷' },
  },
  {
    id: 'likimi',
    title: 'Likimi',
    tagline: 'Sewing & pattern-making',
    blurb: 'Custom sewing projects and patterns. Placeholder entry, swap in a real site.',
    url: 'https://example.com',
    color: 'lavender',
    sprite: 'spool',
    shop: { name: '🧵 Likimi Boutique', building: 'boutique' },
    room: 'dolltopia',
    hotspot: { label: 'Visit the sewing room', icon: '🪡' },
  },
  {
    id: 'arcade',
    title: 'Arcade',
    tagline: 'Web & game dev',
    blurb: 'Little web games and interactive sites. Placeholder entry, swap in a real site.',
    url: 'https://example.com',
    color: 'yellow',
    sprite: 'pad',
    shop: { name: '🕹️ Arcade', building: 'arcade' },
    room: 'stickers',
    stickers: ['👾', '⭐', '💖', '🍬', '🎮'],
    hotspot: { label: 'Insert a coin', icon: '🪙' },
  },
  {
    id: 'coming-soon',
    title: 'Coming Soon',
    tagline: 'A new game is hatching',
    blurb: 'Something new is on the way. Placeholder entry, swap in a real site.',
    url: 'https://example.com',
    color: 'pink',
    sprite: 'egg',
    room: 'stickers',
    stickers: ['🐣', '💖', '✨', '🍬'],
    hotspot: { label: 'Peek inside the egg', icon: '🥚' },
  },
]

export const getProject = (id) => projects.find((p) => p.id === id)
