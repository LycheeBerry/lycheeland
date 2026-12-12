// "About Leeann" slideshow. Everything in [brackets] is a placeholder for Leeann's own words.
// A line is a list of pieces: plain strings, or { b: 'bold words' } / { ph: '[placeholder]' }.
// cuts = sticker cut-outs that pop in while she talks: [emoji or label, x%, y%, tilt°, size px?, isLabel?]
// (Leeann's own transparent PNGs replace the emoji later: use { img: '/about/x.png' } in the first slot.)
export const slides = [
  { big: "Hi there! I'm Leeann!", pose: 'wave', cuts: [['👋', 8, 10, -12, 70]] },
  {
    h: "Hi there! I'm Leeann!",
    lines: [
      ['I ♡ 2 ', { b: 'make things' }, ': sewing patterns, cute apps, drawings and tiny 3D rooms.'],
      ['I built ', { b: 'Pixie Pop' }, ' so you could play with everything I make, all in one sparkly place.'],
    ],
    pose: 'point',
    cuts: [['🧵', 4, 14, -10], ['💻', 74, 8, 8], ['🎨', 2, 66, 6], ['🧊', 78, 70, -8], ['Pixie Pop!', 12, 46, -6, 0, true]],
  },
  { big: 'The scoop on me…', pose: 'think', cuts: [['❓', 8, 10, -10, 80]] },
  {
    h: 'The scoop on me…',
    lines: [
      ["When I'm ", { b: 'happy' }, ", I sew. When I'm ", { b: 'stuck' }, ', I doodle until it clicks.'],
      [{ ph: '[a fun fact only you would say]' }],
      ['Lychette is my fairy helper. She lives here and tells me when you visit!'],
    ],
    pose: 'excited',
    cuts: [['😊', 2, 12, -8], ['🪡', 78, 10, 10], ['✏️', 4, 70, 12], ['when stuck: doodle!', 0, 46, -5, 0, true]],
  },
  { big: 'About my favorite things…', pose: 'think', cuts: [['💕', 8, 10, -8, 80]] },
  {
    h: 'Likes:',
    lines: [[{ b: 'Sewing' }, ' (Likimi pieces!), ', { b: 'drawing' }, ' in Procreate, ', { b: 'coding' }, ' cute little apps, ', { b: 'Blender' }, ' 3D, ', { ph: '[music you love]' }, ' and ', { ph: '[snack]' }, '.']],
    h2: 'Fave saying:',
    lines2: [[{ ph: '[your motto]' }]],
    pose: 'excited',
    cuts: [['🧶', 2, 10, -10], ['🖌️', 78, 8, 10], ['🎧', 4, 70, 8], ['🍓', 80, 72, -10], ['🧋', 44, 0, 4, 52]],
  },
  { big: 'When I grow up I want 2B…', pose: 'think', cuts: [['🌈', 8, 10, -8, 80]] },
  {
    h: 'When I grow up I want 2B…',
    lines: [['…a designer with my own little ', { b: 'studio' }, ': patterns, games and cozy 3D worlds, all made by me.'], [{ ph: '[your dream in your words]' }]],
    pose: 'point',
    cuts: [['🏡', 2, 10, -8, 74], ['🎮', 78, 10, 10], ['👗', 4, 70, 8], ['my own studio!', 8, 46, -5, 0, true]],
  },
  { big: "Let's hang out online…", pose: 'wave', cuts: [['💌', 8, 10, -10, 80]] },
  {
    h: "Let's hang out online…",
    lines: [
      ['There are so many ', { b: 'games and tools' }, " here that I made myself. Which one do U like best? (Keep coming back, I'm always making new stuff!)"],
      [{ b: 'Right now, my fave project is:' }],
    ],
    fave: { title: 'Misenook', icon: '🍙', url: '#/town' },
    pose: 'excited',
    cuts: [['🍙', 2, 10, -8, 70], ['🍱', 78, 10, 10], ['play now!', 6, 70, -6, 0, true]],
  },
  {
    h: 'Wanna see more?',
    lines: [["Every game up top is a real project of mine. Peek behind the scenes in town, or just come on in and play!"]],
    pose: 'magic',
    end: true,
    cuts: [['🏪', 2, 12, -8], ['📄', 78, 10, 10], ['✉️', 4, 70, 8]],
  },
]
