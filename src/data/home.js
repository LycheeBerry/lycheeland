// Content for the home page. Every entry here is a placeholder: swap in real titles, links and art.
// Each section has one job (see the concepts board), so nothing repeats:
//   apps      = finished apps, launched only from the top carousel.
//               snippet: optional '/snippets/<id>.png' (a 150x68 crop of the app). Without it a placeholder is drawn.
//   hotPicks  = what Leeann is making right now
//   faves     = a webring of other artists' sites Leeann admires
//   freebies  = printable / downloadable goodies made from Leeann's art

export const apps = [
  { id: 'misenook', title: 'Misenook', icon: '🍙', url: 'https://example.com', bg: 'linear-gradient(135deg,#ffcf6b,#ff9e6b)' },
  { id: 'pattern-studio', title: 'Pattern Studio', icon: '✂️', url: 'https://example.com', bg: 'repeating-linear-gradient(45deg,#b48cff 0 10px,#c9a8ff 10px 20px)' },
  { id: 'mypocketpup', title: 'MyPocketPup', icon: '🐾', url: 'https://example.com', bg: 'linear-gradient(135deg,#7fd38a,#5fb6e8)' },
  { id: 'dolltopia', title: 'Dolltopia', icon: '👗', url: '#/play/likimi', bg: 'linear-gradient(135deg,#ff8fae,#c46cf0)' },
  { id: 'pixie-garden', title: 'Pixie Garden', icon: '🌷', url: '#/town', bg: 'linear-gradient(135deg,#8fd88a,#c9f0a0)' },
  { id: 'ringtones', title: 'Ringtone Maker', icon: '🎵', url: '#/town', bg: 'linear-gradient(135deg,#a9dcff,#c9b6ff)' },
  { id: 'cottage', title: 'Dollhouse', icon: '🏠', url: '#/town', bg: 'linear-gradient(135deg,#ffd166,#ff9ab8)' },
]

export const hotPicks = [
  { label: 'Brand New', text: 'Puff-sleeve top pattern', icon: '🧵', color: '#8466d6', bg: '#f0e4ff', url: '#/town' },
  { label: 'In Progress', text: 'Tiny Blender bento café', icon: '🧊', color: '#4a90c9', bg: '#e0f4ff', url: '#/town' },
  { label: 'Sketchbook', text: 'Pixel pup sprite sheet', icon: '🎨', color: '#d77a2a', bg: '#ffeede', url: '#/town' },
]

export const faves = [
  { title: "Pixel pal's portfolio", note: 'pixel artist I adore', url: 'https://example.com', shot: 'linear-gradient(135deg,#ffd6e8,#c9b6ff)' },
  { title: 'Cozy 3D rooms', note: 'Blender inspo', url: 'https://example.com', shot: 'linear-gradient(135deg,#bfe6ff,#e8fff2)' },
  { title: 'Indie sewing blog', note: 'patterns I love', url: 'https://example.com', shot: 'repeating-linear-gradient(45deg,#ffe0a3 0 8px,#fff3d6 8px 16px)' },
  { title: 'My Likimi shop', note: 'handmade by me ✂', url: 'https://example.com', shot: 'linear-gradient(135deg,#ff9ab8,#ffd166)' },
]

export const freebies = [
  { label: 'Coloring', icon: '🖍️', url: '#' },
  { label: 'Wallpapers', icon: '📱', url: '#' },
  { label: 'Free pattern', icon: '✂️', url: '#' },
  { label: 'Stickers', icon: '⭐', url: '#' },
]

// What the pixel pal texts you about. Newest first.
export const texts = [
  'omg Leeann just posted a new pattern!! go see ✦',
  'psst… the Blender café is almost done 🧊',
  'new pixel pup sprites in the sketchbook 🐶',
]
