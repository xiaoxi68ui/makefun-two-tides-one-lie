// 9 districts x 4 scenes = 36 scenes. Each district has ONE giant hero
// subject (lighthouse, bell, wheel...) that fills its panel, a palette,
// and four named stops. The hero is the memory point; everything else
// in the panel is a big, tappable difference slot.
TT.DISTRICTS = [
  { name: 'Golden Lighthouse', hero: 'lighthouse',
    pal: { sky1: '#ffd98a', sky2: '#ff9e6b', sea: '#1d7f8c', ground: '#8a5a3b', hero: '#fff3d6', accent: '#d63c2f', roof: '#274156', ink: '#22303c' },
    scenes: ['Golden Lighthouse', 'First Bell Pier', 'Gullmarket Steps', 'Ember Dock'] },
  { name: 'Indigo Wharf', hero: 'bell', night: true,
    pal: { sky1: '#2b3a7a', sky2: '#141c44', sea: '#123a5e', ground: '#3a3358', hero: '#e8ddff', accent: '#ffc93c', roof: '#0f1638', ink: '#10142e' },
    scenes: ['Moon Bell at Indigo Wharf', 'Lantern Row', 'Sleeping Cranes', 'Violet Basin'] },
  { name: 'Clocktower Quay', hero: 'clock',
    pal: { sky1: '#bfe8ff', sky2: '#7fc4e8', sea: '#2a7fa8', ground: '#7a6a52', hero: '#fdf6e3', accent: '#c94f30', roof: '#31556e', ink: '#22303c' },
    scenes: ['Clocktower Quay', 'Minute Hand Market', 'Noon Ferry', 'Pendulum Alley'] },
  { name: 'Windmill Reach', hero: 'windmill',
    pal: { sky1: '#ffe9b8', sky2: '#ffb37a', sea: '#3d9db0', ground: '#6f9e57', hero: '#fff8e6', accent: '#e4572e', roof: '#7a4a2b', ink: '#2c3a24' },
    scenes: ['Windmill Reach', 'Sailcloth Yard', 'Turnip Landing', 'Breeze Chapel'] },
  { name: 'Ferris Fairground', hero: 'wheel',
    pal: { sky1: '#ffd1e8', sky2: '#ff9ec4', sea: '#5b8fd6', ground: '#8a6bb8', hero: '#ffffff', accent: '#e83e6b', roof: '#4a3577', ink: '#33224d' },
    scenes: ['Ferris Fairground', 'Ticket Booth Row', 'Carousel Corner', 'Prize Pier'] },
  { name: 'Pagoda Harbor', hero: 'pagoda',
    pal: { sky1: '#cdeffd', sky2: '#8fd0c2', sea: '#1f7a7a', ground: '#5e7a5a', hero: '#fff2df', accent: '#c0392b', roof: '#1f4d4d', ink: '#1e3333' },
    scenes: ['Pagoda Harbor', 'Tea Lantern Dock', 'Koi Steps', 'Bamboo Ferry'] },
  { name: 'Whalebone Bay', hero: 'whale',
    pal: { sky1: '#ffe3c2', sky2: '#f7a56b', sea: '#146b7d', ground: '#97785a', hero: '#7fb6c9', accent: '#e4572e', roof: '#274156', ink: '#22303c' },
    scenes: ['Whalebone Bay', 'Spoutwatch Rock', 'Rib Arch Landing', 'Amber Shoals'] },
  { name: 'Cathedral of Tides', hero: 'spire',
    pal: { sky1: '#e6dcff', sky2: '#a58fd6', sea: '#3a5f9e', ground: '#6b6486', hero: '#f4efff', accent: '#f2b134', roof: '#3d2f63', ink: '#2a2145' },
    scenes: ['Cathedral of Tides', 'Rose Window Steps', 'Vesper Dock', 'Choir Loft Pier'] },
  { name: 'Last Light Reef', hero: 'ship',
    pal: { sky1: '#ffb37a', sky2: '#e4572e', sea: '#0f4c63', ground: '#5e4632', hero: '#ffe8c9', accent: '#ffd23c', roof: '#33241a', ink: '#2b1c12' },
    scenes: ['Last Light Reef', 'The Lying Tide', 'Six Streets Deep', 'One Lie Remaining'] }
];
TT.SCENES = [];
TT.DISTRICTS.forEach(function (d, di) {
  d.scenes.forEach(function (name, si) {
    TT.SCENES.push({ index: di * 4 + si, district: di, stop: si, name: name, hero: d.hero, pal: d.pal, night: !!d.night });
  });
});
