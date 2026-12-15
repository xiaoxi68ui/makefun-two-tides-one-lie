// 12 tools bought with clue tokens. Every found difference earns 1 clue;
// spend clues to fight the tide, or bank them for score and stars.
TT.TOOLS = [
  { id: 'drain',   name: 'DRAIN',    full: 'Drain Pump',   key: '1', cost: 2, uses: 2, icon: 'pump',   desc: 'Tide drops 2 streets' },
  { id: 'freeze',  name: 'FREEZE',   full: 'Freeze Tide',  key: '2', cost: 1, uses: 2, icon: 'snow',   desc: 'Tide clock stops 15s' },
  { id: 'sandbag', name: 'SANDBAG',  full: 'Sandbag',      key: '3', cost: 1, uses: 3, icon: 'bag',    desc: 'Blocks the next flood' },
  { id: 'hint',    name: 'HINT',     full: 'Hint Lantern', key: '4', cost: 2, uses: 3, icon: 'lamp',   desc: 'Pulses one difference' },
  { id: 'mirror',  name: 'MIRROR',   full: 'Mirror Check', key: '5', cost: 1, uses: 2, icon: 'mirror', desc: 'Marks lying reflections' },
  { id: 'second',  name: '2ND LOOK', full: 'Second Look',  key: '6', cost: 3, uses: 1, icon: 'eye',    desc: 'Auto-finds one difference' },
  { id: 'clock',   name: '+TIME',    full: 'Clock Wind',   key: '7', cost: 2, uses: 2, icon: 'clock',  desc: 'Adds 20 seconds' },
  { id: 'magnet',  name: 'MAGNET',   full: 'Clue Magnet',  key: '8', cost: 1, uses: 1, icon: 'magnet', desc: 'Next 3 finds earn +1 clue' },
  { id: 'chart',   name: 'CHART',    full: 'Tide Chart',   key: '9', cost: 1, uses: 2, icon: 'chart',  desc: 'Shows left per street' },
  { id: 'boots',   name: 'BOOTS',    full: 'Dry Boots',    key: '0', cost: 2, uses: 1, icon: 'boot',   desc: 'Tap flooded spots 12s, miss is free' },
  { id: 'bell',    name: 'BELL',     full: 'Bell Toll',    key: 'Q', cost: 3, uses: 1, icon: 'bell',   desc: 'Freeze 15s + hint together' },
  { id: 'bank',    name: 'BANK',     full: 'Bank Vault',   key: 'W', cost: 0, uses: 9, icon: 'vault',  desc: 'Bank all clues: +50 score each' }
];
TT.toolById = function (id) {
  for (var i = 0; i < TT.TOOLS.length; i++) if (TT.TOOLS[i].id === id) return TT.TOOLS[i];
  return null;
};
TT.toolByKey = function (key) {
  key = String(key).toUpperCase();
  for (var i = 0; i < TT.TOOLS.length; i++) if (TT.TOOLS[i].key === key) return TT.TOOLS[i];
  return null;
};
