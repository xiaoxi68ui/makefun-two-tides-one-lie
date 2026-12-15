// Big tappable slots only. Every slot is drawn large enough to read at
// thumbnail size and to tap without precision: radius is a share of
// panel width, never below 0.055 (about 34px on the cover).
// x/y are panel-normalised. `side` slots sit on the giant hero itself.
TT.SLOTS = [
  { id: 'sun',     name: 'the sun',          x: 0.16, y: 0.18, r: 0.085 },
  { id: 'cloud',   name: 'the cloud',        x: 0.84, y: 0.14, r: 0.075 },
  { id: 'gulls',   name: 'the gulls',        x: 0.33, y: 0.11, r: 0.065 },
  { id: 'star',    name: 'the star',         x: 0.69, y: 0.10, r: 0.055 },
  { id: 'flag',    name: 'the hero flag',    x: 0.50, y: 0.07, r: 0.060 },
  { id: 'clock',   name: 'the hero clock',   x: 0.50, y: 0.36, r: 0.075 },
  { id: 'stripe',  name: 'the hero stripe',  x: 0.50, y: 0.66, r: 0.075 },
  { id: 'lamp',    name: 'the harbor lamp',  x: 0.23, y: 0.47, r: 0.065 },
  { id: 'anchor',  name: 'the anchor sign',  x: 0.76, y: 0.38, r: 0.065 },
  { id: 'window',  name: 'the lit window',   x: 0.87, y: 0.66, r: 0.065 },
  { id: 'door',    name: 'the red door',     x: 0.14, y: 0.78, r: 0.065 },
  { id: 'barrel',  name: 'the barrels',      x: 0.35, y: 0.74, r: 0.065 },
  { id: 'crate',   name: 'the crates',       x: 0.70, y: 0.82, r: 0.065 },
  { id: 'cat',     name: 'the harbor cat',   x: 0.28, y: 0.90, r: 0.060 },
  { id: 'sail',    name: 'the boat sail',    x: 0.84, y: 0.87, r: 0.075 },
  { id: 'buoy',    name: 'the buoy',         x: 0.58, y: 0.90, r: 0.055 }
];
TT.slotById = function (id) {
  for (var i = 0; i < TT.SLOTS.length; i++) if (TT.SLOTS[i].id === id) return TT.SLOTS[i];
  return null;
};
