// The 12-tool belt: icon, name, clue cost and key on every card. Spent or
// unaffordable tools dim; armed effects (sandbag, boots, magnet) glow.
TT.drawToolIcon = function (ctx, icon, x, y, color) {
  ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 4; ctx.lineCap = 'round';
  switch (icon) {
    case 'pump':
      ctx.beginPath(); ctx.moveTo(x - 12, y + 14); ctx.lineTo(x - 12, y - 8); ctx.lineTo(x + 12, y - 8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + 12, y - 8); ctx.lineTo(x + 12, y + 4); ctx.stroke();
      TT.art.circle(ctx, x + 12, y + 12, 4, color, null); break;
    case 'snow':
      for (var i = 0; i < 3; i++) {
        var a = i * Math.PI / 3;
        ctx.beginPath();
        ctx.moveTo(x - Math.cos(a) * 15, y - Math.sin(a) * 15);
        ctx.lineTo(x + Math.cos(a) * 15, y + Math.sin(a) * 15);
        ctx.stroke();
      } break;
    case 'bag':
      TT.art.rr(ctx, x - 16, y - 4, 32, 18, 8); ctx.fill();
      TT.art.rr(ctx, x - 12, y - 16, 24, 14, 7); ctx.fill(); break;
    case 'lamp':
      TT.art.circle(ctx, x, y - 2, 12, '#ffd166', color);
      ctx.beginPath(); ctx.moveTo(x, y + 10); ctx.lineTo(x, y + 17); ctx.stroke(); break;
    case 'mirror':
      ctx.beginPath(); ctx.ellipse(x, y - 4, 12, 15, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, y + 11); ctx.lineTo(x, y + 18); ctx.stroke(); break;
    case 'eye':
      ctx.beginPath(); ctx.ellipse(x, y, 18, 11, 0, 0, Math.PI * 2); ctx.stroke();
      TT.art.circle(ctx, x, y, 6, color, null); break;
    case 'clock':
      TT.art.circle(ctx, x, y, 15, null, color);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 10);
      ctx.moveTo(x, y); ctx.lineTo(x + 8, y + 3); ctx.stroke(); break;
    case 'magnet':
      ctx.beginPath(); ctx.arc(x, y - 2, 13, Math.PI, 0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x - 13, y - 2); ctx.lineTo(x - 13, y + 13);
      ctx.moveTo(x + 13, y - 2); ctx.lineTo(x + 13, y + 13); ctx.stroke(); break;
    case 'chart':
      ctx.strokeRect(x - 15, y - 14, 30, 28);
      ctx.beginPath(); ctx.moveTo(x - 15, y + 4); ctx.lineTo(x + 15, y + 4);
      ctx.moveTo(x - 15, y - 5); ctx.lineTo(x + 15, y - 5); ctx.stroke(); break;
    case 'boot':
      TT.art.poly(ctx, [[x - 8, y - 16], [x + 6, y - 16], [x + 6, y + 4], [x + 17, y + 10], [x + 17, y + 16], [x - 8, y + 16]], color, null); break;
    case 'bell':
      ctx.beginPath();
      ctx.moveTo(x - 13, y + 10);
      ctx.quadraticCurveTo(x - 10, y - 14, x, y - 15);
      ctx.quadraticCurveTo(x + 10, y - 14, x + 13, y + 10);
      ctx.closePath(); ctx.fill();
      TT.art.circle(ctx, x, y + 15, 4, color, null); break;
    case 'vault':
      ctx.strokeRect(x - 15, y - 15, 30, 30);
      TT.art.circle(ctx, x, y, 8, null, color);
      TT.art.circle(ctx, x, y, 3, color, null); break;
  }
};
TT.drawToolBelt = function (ctx, run) {
  var y = TT.LAYOUT.beltY, h = TT.LAYOUT.beltH;
  var w = 98, gap = 5, x0 = 24;
  TT.TOOLS.forEach(function (tool, i) {
    var x = x0 + i * (w + gap);
    var used = run.toolsUsed[tool.id] || 0;
    var spent = used >= tool.uses;
    var afford = run.clues >= tool.cost;
    var armed = (tool.id === 'sandbag' && run.sandbags > 0) ||
                (tool.id === 'boots' && run.dryBootsT > 0) ||
                (tool.id === 'magnet' && run.magnetFinds > 0) ||
                (tool.id === 'freeze' && run.freezeT > 0) ||
                (tool.id === 'mirror' && run.mirrorT > 0) ||
                (tool.id === 'chart' && run.chartT > 0);
    TT.ui.buttons.push({ x: x, y: y, w: w, h: h, label: tool.name, action: 'tool:' + tool.id, disabled: spent || !afford });
    ctx.fillStyle = spent ? '#d8cbb0' : (armed ? '#ffd166' : '#fff7e6');
    TT.art.rr(ctx, x, y, w, h, 12); ctx.fill();
    ctx.strokeStyle = armed ? '#e63946' : TT.INK;
    ctx.lineWidth = armed ? 5 : 3; ctx.stroke();
    ctx.globalAlpha = spent || !afford ? 0.45 : 1;
    TT.drawToolIcon(ctx, tool.icon, x + w / 2, y + 24, TT.INK);
    TT.art.text(ctx, tool.name, x + w / 2, y + 52, tool.name.length > 7 ? 16 : 18, TT.INK);
    var costText = tool.cost === 0 ? 'FREE' : tool.cost + (tool.cost === 1 ? ' CLUE' : ' CLUES');
    TT.art.text(ctx, costText + ' [' + tool.key + ']', x + w / 2, y + 72, 14, '#0e7c86');
    ctx.globalAlpha = 1;
    if (tool.uses > 1 && tool.id !== 'bank') {
      TT.art.text(ctx, 'x' + (tool.uses - used), x + w - 16, y + 14, 15, '#e63946');
    }
  });
};
