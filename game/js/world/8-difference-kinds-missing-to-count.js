// Eight kinds of lie, one per difference in every scene, so a scene
// always teaches all eight: missing, colour, count, flipped, lit,
// size, moved, symbol. The kind decides how the right panel differs.
TT.DIFF_KINDS = [
  { id: 'missing', label: 'gone missing' },
  { id: 'colour',  label: 'changed colour' },
  { id: 'count',   label: 'one more, or one less' },
  { id: 'flipped', label: 'flipped around' },
  { id: 'lit',     label: 'lit, or dark' },
  { id: 'size',    label: 'grown, or shrunk' },
  { id: 'moved',   label: 'moved house' },
  { id: 'symbol',  label: 'swapped its symbol' }
];
