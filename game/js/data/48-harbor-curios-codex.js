// 48 collectible harbor curios: 36 scene curios + 9 district-perfect
// curios + 3 legend curios (banker, decoy-proof, tide-tamer).
TT.CURIOS = (function () {
  var sceneItems = [
    'Brass Gull', 'Coral Key', 'Tiny Anchor', 'Paper Sail', 'Glass Crab',
    'Teal Bottle', 'Rope Knot', 'Pearl Button', 'Mini Lighthouse', 'Salt Coin',
    'Wooden Whistle', 'Amber Shell', 'Iron Bell', 'Painted Oar', 'Copper Fish',
    'Velvet Flag', 'Stone Cat', 'Ivory Dice', 'Cedar Compass', 'Ruby Buoy',
    'Silver Net', 'Honey Jar', 'Marble Wave', 'Leather Map', 'Opal Tidepool',
    'Bronze Helm', 'Silk Ribbon', 'Crystal Drop', 'Ebony Mast', 'Golden Hook',
    'Porcelain Cup', 'Jade Turtle', 'Scarlet Kite', 'Moon Medallion', 'Sun Dial', 'Final Lantern'
  ];
  var districtItems = [
    'Coral Crown', 'Teal Teapot', 'Sunny Spyglass', 'Plum Parasol', 'Mint Music Box',
    'Amber Abacus', 'Rose Rowboat', 'Indigo Inkwell', 'Golden Beacon'
  ];
  var legendItems = ['Vault Keeper Seal', 'Lie Spotter Lens', 'Tide Tamer Charm'];
  var glyphs = ['anchor', 'key', 'shell', 'bell', 'fish', 'star', 'moon', 'sun', 'wave', 'gem', 'flag', 'lantern'];
  var colors = ['#ff5a4e', '#0e7c86', '#ffb703', '#7b2cbf', '#06d6a0', '#f46036', '#c9184a', '#3a86ff', '#d62828', '#2a9d8f', '#fb8500', '#5e60ce'];
  var out = [], i;
  for (i = 0; i < 36; i++) out.push({ id: i, name: sceneItems[i], kind: 'scene', scene: i, glyph: glyphs[i % 12], color: colors[i % 12], how: 'Clear scene ' + (i + 1) });
  for (i = 0; i < 9; i++) out.push({ id: 36 + i, name: districtItems[i], kind: 'district', district: i, glyph: glyphs[(i + 4) % 12], color: colors[i], how: 'Earn 3 stars in ' + TT.DISTRICTS[i].name });
  for (i = 0; i < 3; i++) out.push({ id: 45 + i, name: legendItems[i], kind: 'legend', glyph: glyphs[(i + 8) % 12], color: colors[(i + 2) % 12], how: ['Bank 12 clues in one scene', 'Win a scene tapping no decoy', 'Win with the tide at street 5'][i] });
  return out;
})();
