/* Hexhold extras 2: character skins for pieces, black player colour */
(function () {
  var css = '.bdt{fill:rgba(0,0,0,.38)}.bsp{fill:rgba(255,255,255,.85)}.bld.blk{stroke:#e8e2cf}.rbk{stroke:#e8e2cf}'
    + '.emb{width:30px;height:28px;flex:none;vertical-align:middle;margin-right:6px;overflow:visible}.emb.big{width:46px;height:46px;margin:0;background:rgba(255,255,255,.92);border-radius:50%;padding:5px;box-shadow:0 2px 8px rgba(0,0,0,.35)}'
    + '.skins{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.skb{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 2px;border-radius:10px;border:1px solid var(--line);background:rgba(0,0,0,.18);cursor:pointer;color:var(--ink);font-size:11px;font-weight:700;line-height:1.15;text-align:center}.skb svg{width:46px;height:42px;overflow:visible}.skb:hover{border-color:var(--accent)}.skb.sel{outline:2px solid var(--accent);background:var(--soft)}'
    + '.sw[title^="Black"]{border-color:#8a96a3}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  PAL.push('#202329'); PAL_NAME.push('Black'); PAL_DARK.push(0);
  var BLACK = PAL.length - 1;

  function circ(cx, cy, r) { return 'M' + (cx - r) + ' ' + cy + 'a' + r + ' ' + r + ' 0 1 0 ' + 2 * r + ' 0a' + r + ' ' + r + ' 0 1 0 ' + (-2 * r) + ' 0Z'; }
  var SK = {
    classic: { n: 'Settlers', s: ['M-9 8V-3L0-12L9-3V8Z'], sd: ['M-2.5 8V2H2.5V8Z'], c: ['M-13 9V-2H-2V-9L5-16L13-9V9Z'], cd: ['M2 9V3H7V9Z'] },
    keep: { n: 'Iron Keep', s: ['M-9 8V-9H-5V-5H-2V-9H2V-5H5V-9H9V8Z'], sd: ['M-2.5 8V3A2.5 2.5 0 0 1 2.5 3V8Z'], c: ['M-14 9V-14H-10V-11H-7V-14H-4V-4H4V-14H7V-11H10V-14H14V9Z'], cd: ['M-3 9V3A3 3 0 0 1 3 3V9Z'] },
    frost: { n: 'Frost Clan', s: ['M-11 8A11 11 0 0 1 11 8Z'], sd: ['M-4 8A4 4 0 0 1 4 8Z'], c: ['M2 9A7 7 0 0 1 16 9Z', 'M-15 9A10.5 10.5 0 0 1 6 9Z'], cd: ['M-8.5 9A4 4 0 0 1-0.5 9Z'] },
    mush: { n: 'Mushroom Folk', s: ['M-4 8V-1H4V8Z', 'M-12-1Q-12-14 0-14Q12-14 12-1Z'], sp: [circ(-5, -6, 1.8), circ(3, -9, 1.6), circ(6, -4, 1.4)], c: ['M-1 9V-2H7V9Z', 'M-10-2Q-10-18 3-18Q16-18 16-2Z', 'M-12 9V3H-7V9Z', 'M-16 3Q-16-5-9.5-5Q-3-5-3 3Z'], cp: [circ(-3, -8, 2), circ(5, -13, 1.8), circ(10, -6, 1.6), circ(-10, -1, 1.2)] },
    star: { n: 'Star Colony', s: ['M-1-5V-12H1V-5Z', 'M-10 8V3H-8A8 8 0 0 1 8 3H10V8Z'], sp: [circ(0, -13, 2)], c: ['M0-18Q7-10 6 2L11 9H-11L-6 2Q-7-10 0-18Z'], cd: ['M-6 2L-11 9H-6Z', 'M6 2L11 9H6Z'], cp: [circ(0, -6, 3)] },
    arcane: { n: 'Arcane Order', s: ['M-6 8V-3H-9L0-17L9-3H6V8Z'], sd: ['M-2 8V3H2V8Z'], sp: [circ(0, -9, 1.6)], c: ['M-13 9V-1H-15L-8-12L-1-1H-3V9Z', 'M-1 9V-6H-4L5-21L14-6H11V9Z'], cd: ['M3 9V3H7V9Z'], cp: [circ(5, -12, 1.8)] },
    lantern: { n: 'Lantern Dynasty', s: ['M-7 8V1H7V8Z', 'M-12 1Q-7-1-6-4H6Q7-1 12 1Z', 'M-4-4V-8H4V-4Z', 'M-8-8Q-4-9-3-12H3Q4-9 8-8Z', 'M-1-12V-16H1V-12Z'], sd: ['M-2 8V4H2V8Z'] },
    nomad: { n: 'Desert Nomads', s: ['M-1-11V-16L5-14L-1-12Z', 'M-11 8L0-11L11 8Z'], sd: ['M-3 8L0 1L3 8Z'], c: ['M4.2-12V-18L10-16L5.5-14.5Z', 'M-15 9L-6-6L3 9Z', 'M-4 9L5-12L14 9Z'], cd: ['M2 9L5 3L8 9Z', 'M-9 9L-6 4L-3 9Z'] }
  };
  var SKN = Object.keys(SK);
  var mySkin = lsGet('hexhold-skin');
  if (!SK[mySkin]) mySkin = null;

  function parts(k, city, mainAttr) {
    var d = SK[k] || SK.classic, scale = city && !d.c, main = city && d.c ? d.c : d.s, det = city && d.c ? d.cd : d.sd, spt = city && d.c ? d.cp : d.sp, o = '';
    main.forEach(function (p) { o += '<path ' + mainAttr + ' d="' + p + '"/>'; });
    (det || []).forEach(function (p) { o += '<path class="bdt" d="' + p + '"/>'; });
    (spt || []).forEach(function (p) { o += '<path class="bsp" d="' + p + '"/>'; });
    return { o: o, scale: scale };
  }
  function piece(k, city, x, y, seat, black) {
    var r = parts(k, city, 'class="bld p' + seat + (black ? ' blk' : '') + '"');
    return '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')' + (r.scale ? ' scale(1.35)' : '') + '">' + r.o + '</g>';
  }
  function mini(k, color, cls, city) {
    var r = parts(k, !!city, 'class="bld' + (color === PAL[BLACK] ? ' blk' : '') + '" style="fill:' + color + '"');
    return '<svg class="' + (cls || 'emb') + '" viewBox="-17 -20 34 31" aria-hidden="true"><g' + (r.scale ? ' transform="scale(1.35)"' : '') + '>' + r.o + '</g></svg>';
  }
  function skinOf(st, seat) { var p = st && st['p' + seat]; return p && SK[p.skin] ? p.skin : 'classic'; }

  var _board2 = boardSVG;
  boardSVG = function (st, hot, lit) {
    var h = _board2(st, hot, lit);
    if (!st || !st.pc || !st.pc.v) return h;
    var keys = Object.keys(st.pc.v), i = 0;
    h = h.replace(/<path class="bld p\d" d="[^"]*"\/>/g, function (m) {
      var k = keys[i++], b = k != null && st.pc.v[k]; if (!b) return m;
      var v = G.V[k]; if (!v) return m;
      return piece(skinOf(st, b[0]), b[1] === 2, v.x, v.y, b[0], colIdx(st, b[0]) === BLACK);
    });
    for (var s = 0; s < 6; s++) if (st['p' + s] && colIdx(st, s) === BLACK) h = h.replace(new RegExp('<line class="roadbg" ([^>]*)/><line class="road s' + s + '"', 'g'), '<line class="roadbg rbk" $1/><line class="road s' + s + '"');
    return h;
  };

  function lobbyPick() {
    if (mode !== 'online' || !S || !S.meta || S.meta.status !== 'lobby' || mySeat < 0 || !mySkin || busyN > 0) return;
    var p = P(S, mySeat); if (!p || p.skin === mySkin) return;
    var before = ser(S); p.skin = mySkin; sync(before);
  }
  var _effects2 = effects;
  effects = function () { _effects2(); try { lobbyPick(); } catch (e) { } };

  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-skin]') : null; if (!t) return;
    e.stopPropagation(); mySkin = t.dataset.skin; lsSet('hexhold-skin', mySkin);
    if (mode === 'online' && S && S.meta && S.meta.status === 'lobby' && mySeat >= 0) { var before = ser(S); P(S, mySeat).skin = mySkin; sync(before); }
    render();
  }, true);

  var _render2 = render;
  render = function () {
    if (mode === 'local' && S && S.meta && S.meta.status === 'play' && S.p0 && S.p0.skin == null) {
      for (var i = 0; i < S.meta.n; i++) P(S, i).skin = SKN[i % SKN.length];
      lsSet('hexhold-local', JSON.stringify(S));
    }
    _render2();
    if (!document.querySelectorAll || !S || !S.meta || !mode) return;
    var rows = document.querySelectorAll('.players .pl'), seats = S.meta.status === 'lobby' ? SEATS.filter(function (i) { return S['p' + i]; }) : SEATS.slice(0, S.meta.n || 0);
    for (var r = 0; r < rows.length && r < seats.length; r++) {
      var nm = rows[r].querySelector('.nm'), sk = skinOf(S, seats[r]);
      if (nm && nm.insertAdjacentHTML) { nm.insertAdjacentHTML('afterbegin', mini(sk, colOf(seats[r]))); rows[r].title = SK[sk].n; }
    }
    var tb = document.querySelector('.turnbar');
    if (tb && tb.insertAdjacentHTML && S.t) { var who = S.t.phase === 'over' ? S.t.winner : S.t.cur; tb.insertAdjacentHTML('afterbegin', mini(skinOf(S, who), colOf(who), 'emb big')); }
    var nameIn = document.getElementById('lname'), card = nameIn && nameIn.closest ? nameIn.closest('.card') : null;
    if (card && S.meta.status === 'lobby') {
      var swRow = card.querySelector('.sw'), field = swRow && swRow.closest ? swRow.closest('.field') : null;
      var selC = card.querySelector('.sw.sel'), col = selC ? PAL[+selC.dataset.i] : (mySeat >= 0 ? colOf(mySeat) : PAL[0]);
      var cur = mySkin || (mySeat >= 0 && P(S, mySeat).skin) || 'classic';
      var html = '<div class="field">Your character<div class="skins">' + SKN.map(function (k) {
        return '<button type="button" class="skb' + (k === cur ? ' sel' : '') + '" data-skin="' + k + '" aria-pressed="' + (k === cur) + '">' + mini(k, col, 'x', false) + SK[k].n + '</button>';
      }).join('') + '</div></div>';
      if (field && field.insertAdjacentHTML) field.insertAdjacentHTML('afterend', html);
    }
  };
  render();
})();
