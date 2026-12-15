// The clue economy is the dilemma: every difference you find pays one
// clue. Spend clues on tools to survive the tide, or bank them for
// time and score. You cannot do both with the same clue.
TT.TOOLS = [
  { id: 'hint',     name: 'Hint',   icon: '?',  key: '1', cost: 1, desc: 'Pulse a ring on one unfound lie' },
  { id: 'freeze',   name: 'Freeze',      icon: '*',  key: '2', cost: 1, desc: 'Stop the clock for 10 seconds' },
  { id: 'drain',    name: 'Drain',       icon: 'v',  key: '3', cost: 2, desc: 'Drop the tide by one street' },
  { id: 'sandbag',  name: 'Sandbag',     icon: '#',  key: '4', cost: 1, desc: 'Block the next flood completely' },
  { id: 'lantern',  name: 'Lantern',     icon: 'o',  key: '5', cost: 1, desc: 'Expose the 3 decoy reflections' },
  { id: 'compass',  name: 'Compass',     icon: '+',  key: '6', cost: 2, desc: 'Name the half hiding most lies' },
  { id: 'bell',     name: 'Bell', icon: 'B',  key: '7', cost: 1, desc: 'Ring for +8 seconds' },
  { id: 'net',      name: 'Net',   icon: 'x',  key: '8', cost: 1, desc: 'A miss no longer breaks combo' },
  { id: 'anchor',   name: 'Anchor',      icon: 'A',  key: '9', cost: 2, desc: 'Tide cannot rise for 20 seconds' },
  { id: 'spyglass', name: 'Spyglass',    icon: 'O',  key: '0', cost: 1, desc: 'Bigger tap radius for 12 seconds' },
  { id: 'chart',    name: 'Chart',  icon: '=',  key: 'Q', cost: 2, desc: 'Count lies left in each half' },
  { id: 'second',   name: '2nd Bell', icon: '!',  key: 'W', cost: 3, desc: 'The bell finds one lie for you' }
];
TT.toolById = function (id) {
  for (var i = 0; i < TT.TOOLS.length; i++) if (TT.TOOLS[i].id === id) return TT.TOOLS[i];
  return null;
};
TT.BANK_SECONDS_PER_CLUE = 4;
TT.BANK_POINTS_PER_CLUE = 25;
