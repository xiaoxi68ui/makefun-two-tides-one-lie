// 9 districts x 4 scenes = 36. Each district owns a poster palette;
// each scene slot owns a time of day that shifts the sky.
TT.DISTRICTS = [
  { name: 'Coral Quay',      sky: '#ffd9a0', sky2: '#ffb877', sea: '#1fa8a0', ground: '#f7e3bd', accent: '#ff5a4e', roofs: ['#ff5a4e', '#ff8a3d', '#e83e6b', '#ffb703'] },
  { name: 'Teal Market',     sky: '#a8e6d5', sky2: '#6fd3c0', sea: '#0e7c86', ground: '#f2e8c9', accent: '#ff7b54', roofs: ['#0e7c86', '#14b8a6', '#ff7b54', '#f4b942'] },
  { name: 'Sunny Pier',      sky: '#ffe08a', sky2: '#ffc95e', sea: '#219ebc', ground: '#f9e7b2', accent: '#fb8500', roofs: ['#fb8500', '#ffb703', '#219ebc', '#e63946'] },
  { name: 'Plum Harbor',     sky: '#e0b8ff', sky2: '#c48dff', sea: '#5e60ce', ground: '#f6e3d4', accent: '#ff5d8f', roofs: ['#7b2cbf', '#ff5d8f', '#5e60ce', '#ff9e00'] },
  { name: 'Mint Docks',      sky: '#b7f0c8', sky2: '#7fe0a8', sea: '#12836f', ground: '#f4ecd2', accent: '#ef476f', roofs: ['#06d6a0', '#118ab2', '#ef476f', '#ffd166'] },
  { name: 'Amber Bay',       sky: '#ffc49b', sky2: '#ff9e6b', sea: '#177e89', ground: '#f8e3c0', accent: '#db3a34', roofs: ['#db3a34', '#f46036', '#ffc857', '#177e89'] },
  { name: 'Rose Marina',     sky: '#ffb3c6', sky2: '#ff8fab', sea: '#2a9d8f', ground: '#f7ead7', accent: '#c9184a', roofs: ['#c9184a', '#ff7096', '#2a9d8f', '#ffb703'] },
  { name: 'Indigo Wharf',    sky: '#a5c8ff', sky2: '#6ea8fe', sea: '#1d4e89', ground: '#efe6cf', accent: '#ff6b35', roofs: ['#1d4e89', '#3a86ff', '#ff6b35', '#ffbe0b'] },
  { name: 'Golden Lighthouse', sky: '#ffd166', sky2: '#ffab4a', sea: '#0f7a7a', ground: '#f6e7c1', accent: '#d62828', roofs: ['#d62828', '#f77f00', '#fcbf49', '#0f7a7a'] }
];
TT.TIMES = [
  { name: 'Dawn',       skyShift: '#ffe9c9', orb: 'sun' },
  { name: 'Market Noon', skyShift: null,     orb: 'sun' },
  { name: 'Lantern Dusk', skyShift: '#ffd6ba', orb: 'sun' },
  { name: 'Moon Bell',  skyShift: '#7f9fd4', orb: 'moon' }
];
TT.SCENE_NAMES = [];
(function () {
  for (var d = 0; d < 9; d++) {
    for (var s = 0; s < 4; s++) {
      TT.SCENE_NAMES.push(TT.TIMES[s].name + ' at ' + TT.DISTRICTS[d].name);
    }
  }
})();
TT.sceneMeta = function (index) {
  index = TT.clamp(Math.floor(index) || 0, 0, 35);
  var d = Math.floor(index / 4), s = index % 4;
  var pal = TT.cloneObj(TT.DISTRICTS[d]);
  if (TT.TIMES[s].skyShift) pal.sky = TT.TIMES[s].skyShift;
  return {
    index: index, district: d, slot: s,
    name: TT.SCENE_NAMES[index],
    districtName: TT.DISTRICTS[d].name,
    timeName: TT.TIMES[s].name, orb: TT.TIMES[s].orb,
    palette: pal,
    // Later districts are tighter: less clock, faster tide.
    timeLimit: 165 - d * 6 - s * 3,
    tideEvery: 26 - d          // seconds between automatic street floods
  };
};
