// The dilemma in one rule: every wrong tap floods one of six streets.
// The water in both panels rises where everyone can see it. At six,
// the harbor is underwater and the scene is lost.
TT.TIDE_MAX = 6;
TT.wrongTap = function (why) {
  var G = TT.G;
  if (G.over) return 'over';
  if (G.sandbag) {
    G.sandbag = false;
    TT.say('Sandbag held! The street stays dry.', 'good', 2.4);
    return 'blocked';
  }
  if (G.now < G.anchorUntil) {
    TT.say('Anchored: the tide cannot rise.', 'good', 2.4);
    return 'anchored';
  }
  G.tide = Math.min(TT.TIDE_MAX, G.tide + 1);
  G.misses++;
  if (!G.comboNet) G.combo = 0;
  TT.say(why === 'decoy' ? 'DECOY! Tide rises: ' + G.tide + '/6 streets flooded'
                         : 'WRONG TAP! Tide rises: ' + G.tide + '/6 streets flooded',
         'bad', 2.6);
  if (G.tide >= TT.TIDE_MAX) TT.loseScene('Six streets flooded. The harbor drowned.');
  return 'flooded';
};
TT.tideShare = function () { return TT.G.tide / TT.TIDE_MAX; };
