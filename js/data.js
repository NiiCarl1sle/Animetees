/* data.js — all site content that pages render dynamically.
   Edit here to add drops, collections, looks and past events. */
window.AT = window.AT || {};
AT.IMG = 'assets/img/';
AT.data = {
  products: {
    team7: { name: 'Team 7 oversized piece', price: 500, img: 'look-team7.webp', bg: '#eceae4', blurb: 'Orange and blue panels, leaf-village crest, Team 7 on the back.' },
    sage:  { name: 'Sage Mode piece', price: null, img: 'look-sage.webp', bg: '#1a1a17', blurb: 'Red jersey with toad-scroll numbers across the back.' }
  },
  sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  freeShippingOver: 1000,
  drops: [
    { id: 'team7', tag: 'Drop 01', name: 'Team 7', desc: 'Orange and blue panels, leaf-village crest, Team 7 on the back.', products: ['team7'] },
    { id: 'sage',  tag: 'Drop 02', name: 'Sage Mode', desc: 'Red jersey with toad-scroll numbers across the back.', products: ['sage'] }
  ],
  collections: [
    { id: 'willoffire', name: 'Will of fire collection', jp: 'ナルト', color: '#ec4899', desc: 'Believe it. Shinobi stealth meets urban edge.', products: ['team7', 'sage'] },
    { id: 'aot', name: 'Attack on Titan Arc', jp: '進撃の巨人', color: '#a855f7', desc: 'Freedom through fashion. Military-inspired pieces with titan-scale impact.', products: [] },
    { id: 'jjk', name: 'Jujutsu Kaisen Drop', jp: '呪術廻戦', color: '#3b82f6', desc: 'Cursed energy meets street luxury. Dark sorcery in every stitch.', products: [] },
    { id: 'ds',  name: 'Demon Slayer Arc', jp: '鬼滅の刃', color: '#dc2626', desc: 'Water breathing technique translated to fabric. Fluid and fierce.', products: [] },
    { id: 'dbz', name: 'Dragon Ball Z Drop', jp: 'ドラゴンボールZ', color: '#f59e0b', desc: 'Power level: over 9000. Saiyan strength in every piece.', products: [] },
    { id: 'op',  name: 'One Piece Drop', jp: 'ワンピース', color: '#8b5cf6', desc: 'Grand Line luxury. Pirate king style for the modern era.', products: [] }
  ],
  looks: [
    { img: 'look-team7.webp', label: 'Look 01 — Team 7' },
    { img: 'look-02.webp', label: 'Look 02' },
    { img: 'look-sage.webp', label: 'Look 03 — Sage Mode' },
    { img: 'look-team7-wide.webp', label: 'Team 7' },
    { img: 'look-finals.webp', label: 'Team 7 — Finals' }
  ],
  past: [
    { id: 'villains', name: 'Akuyaku no Yoru', sub: 'Night of Villains · 28 November 2026',
      desc: 'Our biggest night yet. Villains, cosplay, games and the Shadow Monarch Competition, all in one place at Gyandu Place.',
      photos: [{ img: 'akuyaku-poster.webp', label: 'Event poster' }] },
    { id: 'arena', name: 'Anime Arena — In The Streets', sub: 'Our first major event',
      desc: 'Relive the energy of our first major event. From the drops to the performances, capture the moments that brought our community together.',
      photos: [{ img: 'event-booth.webp', label: 'Photo opportunities' }] },
    { id: 'nightout', name: 'Anime Night Out', sub: '1 Year Anniversary',
      desc: 'Events Anime Arena’s one-year anniversary night: cosplay, stage moments and an after party.',
      photos: [
        { img: 'event-cosplay.webp', label: 'Cosplay' }, { img: 'event-spider.webp', label: 'Community vibes' },
        { img: 'event-stage.webp', label: 'On stage' }, { img: 'event-after.webp', label: 'After party' }
      ] }
  ],
  event: { name: 'Akuyaku no Yoru', tagline: 'Night of Villains', date: '2026-11-28T18:00:00', dateLabel: '28 November 2026', place: 'Gyandu Place', time: '6:00 PM' },
  tickets: [
    { name: 'Standard', note: 'Entry for one person', price: 150 },
    { name: 'Standard + Meal', note: 'Entry + meal package included', price: 250 },
    { name: 'Double Ticket', note: 'Entry for two people', price: 270 }
  ]
};
