// Curio codex: 48 harbor treasures, giant x/48 progress, silhouettes for
// the ones the tide still owns.
TT.drawCurioGlyph = function (ctx, glyph, x, y, r, color) {
  ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 4; ctx.lineCap = 'round';
  switch (glyph) {
    case 'anchor':
      ctx.beginPath(); ctx.moveTo(x, y - r); ctx.lineTo(x, y + r * 0.7); ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y + r * 0.25, r * 0.75, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
      TT.art.circle(ctx, x, y - r * 0.95, r * 0.28, null, color); break;
    case 'key':
      TT.art.circle(ctx, x - r * 0.35, y - r * 0.35, r * 0.5, null, color);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + r * 0.9, y + r * 0.9); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + r * 0.55, y + r * 0.55); ctx.lineTo(x + r * 0.95, y + r * 0.35); ctx.stroke(); break;
    case 'shell':
      ctx.beginPath(); ctx.arc(x, y + r * 0.5, r * 0.95, Math.PI, 0); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#fff7e6';
      [-0.6, 0, 0.6].forEach(function (f) {
        ctx.beginPath(); ctx.moveTo(x, y + r * 0.5); ctx.lineTo(x + f * r, y - r * 0.35); ctx.stroke();
      }); break;
    case 'bell': TT.drawToolIcon(ctx, 'bell', x, y, color); break;
    case 'fish':
      ctx.beginPath(); ctx.ellipse(x - r * 0.15, y, r * 0.8, r * 0.5, 0, 0, Math.PI * 2); ctx.fill();
      TT.art.poly(ctx, [[x + r * 0.55, y], [x + r * 1.05, y - r * 0.55], [x + r * 1.05, y + r * 0.55]], color, null);
      TT.art.circle(ctx, x - r * 0.5, y - r * 0.12, r * 0.12, '#fff7e6', null); break;
    case 'star': {
      ctx.beginPath();
      for (var i = 0; i < 10; i++) {
        var a = -Math.PI / 2 + i * Math.PI / 5;
        var rr = i % 2 === 0 ? r : r * 0.45;
        var px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.fill(); break;
    }
    case 'moon':
      TT.art.circle(ctx, x, y, r * 0.9, color, null);
      TT.art.circle(ctx, x + r * 0.45, y - r * 0.3, r * 0.72, '#fff7e6', null); break;
    case 'sun':
      TT.art.circle(ctx, x, y, r * 0.55, color, null);
      for (var j = 0; j < 8; j++) {
        var a2 = j * Math.PI / 4;
        ctx.beginPath();
        ctx.moveTo(x + Math.cos(a2) * r * 0.72, y + Math.sin(a2) * r * 0.72);
        ctx.lineTo(x + Math.cos(a2) * r * 1.05, y + Math.sin(a2) * r * 1.05);
        ctx.stroke();
      } break;
    case 'wave':
      ctx.beginPath();
      ctx.moveTo(x - r, y + r * 0.3);
      ctx.quadraticCurveTo(x - r * 0.5, y - r * 0.7, x, y + r * 0.1);
      ctx.quadraticCurveTo(x + r * 0.5, y - r * 0.7, x + r, y + r * 0.3);
      ctx.stroke(); break;
    case 'gem':
      TT.art.poly(ctx, [[x - r * 0.8, y - r * 0.4], [x + r * 0.8, y - r * 0.4], [x, y + r]], color, null);
      TT.art.poly(ctx, [[x - r * 0.8, y - r * 0.4], [x - r * 0.35, y - r], [x + r * 0.35, y - r], [x + r * 0.8, y - r * 0.4]], color, null); break;
    case 'flag':
      ctx.beginPath(); ctx.moveTo(x - r * 0.6, y - r); ctx.lineTo(x - r * 0.6, y + r); ctx.stroke();
      TT.art.poly(ctx, [[x - r * 0.6, y - r], [x + r * 0.9, y - r * 0.55], [x - r * 0.6, y - r * 0.1]], color, null); break;
    case 'lantern': TT.drawToolIcon(ctx, 'lamp', x, y, color); break;
    default: TT.art.circle(ctx, x, y, r * 0.7, color, null);
  }
};
TT.drawCodex = function (ctx, save) {
  var owned = save.curios.length;
  TT.art.text(ctx, 'HARBOR CURIOS', 470, 58, 62, TT.INK, 'center', 900);
  ctx.fillStyle = '#ff5a4e';
  TT.art.rr(ctx, 880, 14, 240, 88, 18); ctx.fill();
  ctx.strokeStyle = TT.INK; ctx.lineWidth = 4; ctx.stroke();
  TT.art.text(ctx, owned + '/48', 1000, 60, 58, '#ffffff');
  TT.art.text(ctx, 'Clear scenes, perfect districts, and legend feats unlock curios.', 640, 122, 23, '#5a6b72');
  var cols = 8, cw = 146, ch = 76, x0 = 640 - cols * cw / 2, y0 = 146;
  TT.CURIOS.forEach(function (curio, i) {
    var col = i % cols, row = Math.floor(i / cols);
    var x = x0 + col * cw + 5, y = y0 + row * ch + 4;
    var has = save.curios.indexOf(curio.id) >= 0;
    ctx.fillStyle = has ? '#fff7e6' : '#e3d7bd';
    TT.art.rr(ctx, x, y, cw - 10, ch - 8, 12); ctx.fill();
    ctx.strokeStyle = has ? curio.color : '#b8a888';
    ctx.lineWidth = has ? 4 : 2; ctx.stroke();
    TT.drawCurioGlyph(ctx, curio.glyph, x + 30, y + 34, 17, has ? curio.color : '#a08e6d');
    if (has) {
      var words = curio.name.split(' ');
      TT.art.text(ctx, words.slice(0, -1).join(' ') || curio.name, x + 88, y + 26, 15, TT.INK);
      TT.art.text(ctx, words[words.length - 1], x + 88, y + 46, 15, TT.INK);
    } else {
      TT.art.text(ctx, '? ? ?', x + 88, y + 34, 20, '#a08e6d');
    }
  });
  TT.button(ctx, 540, 656, 200, 52, 'BACK TO GAME', 'back', { size: 20 });
};
