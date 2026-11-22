/* Hexhold extras 8: card pictures, tap-to-pick trades, map looks, knight sounds, road-cut log */
(function () {
  var css = '.ri{width:30px;height:30px;flex:none;fill:rgba(255,255,255,.95);filter:drop-shadow(0 1px 0 rgba(0,0,0,.3))}.ri .d{fill:rgba(0,0,0,.34)}'
    + '.rc.tc{cursor:pointer;border:0;font:inherit;padding:8px 2px 6px;color:#fff}.rc.tc:disabled{opacity:.3;cursor:not-allowed}.rc.tc:hover:not(:disabled){transform:translateY(-3px)}.rc.tc b{font-size:19px}.rc.tc .ri{width:34px;height:34px}.rc.tc.want b{font-size:12px;opacity:.85}'
    + '.tsum{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:8px;align-items:stretch}.tside{display:flex;flex-direction:column;gap:6px;padding:8px;border-radius:12px;background:rgba(0,0,0,.22);border:1px solid var(--line);min-width:0}'
    + '.who{display:flex;align-items:center;gap:6px;font-size:13px;min-width:0}.who b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.who .emb,.trow .emb{width:28px;height:26px;margin:0;flex:none}.anyav{width:28px;height:26px;flex:none;display:inline-grid;place-items:center}.anyav svg{width:26px;height:24px;fill:var(--accent)}'
    + '.tarr{align-self:center;font-size:24px;font-weight:800;color:var(--accent)}.tsel{display:flex;flex-wrap:wrap;gap:5px;min-height:34px;align-items:center}.tsel .note{font-size:12px}'
    + '.tchip{display:inline-flex;align-items:center;gap:3px;border:0;border-radius:8px;padding:3px 8px 3px 3px;color:#fff;font:inherit;font-size:14px;font-weight:800;cursor:pointer;text-shadow:0 1px 1px rgba(0,0,0,.45);box-shadow:inset 0 -3px 0 rgba(0,0,0,.2)}.tchip .ri{width:24px;height:24px}span.tchip{cursor:default}button.tchip:hover{filter:brightness(1.1)}'
    + '.trs{display:flex;flex-direction:column;gap:6px}.trow{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:8px;align-items:center;padding:6px 8px;border-radius:10px;background:rgba(0,0,0,.16)}.trow>b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.trow .tst{display:flex;gap:6px;align-items:center}'
    + '.mts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.mtb{display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 2px;border-radius:10px;border:1px solid var(--line);background:rgba(0,0,0,.18);cursor:pointer;color:var(--ink);font:inherit;font-size:11px;font-weight:700}.mtb svg{width:44px;height:30px}.mtb:hover{border-color:var(--accent)}.mtb.sel{outline:2px solid var(--accent);background:var(--soft)}'
    + '.sharec .field select{margin-top:4px}';

  /* ----- resource pictures ----- */
  var IC = {
    wood: '<path d="M20 4L28.5 15H24L31 25.5H9L16 15H11.5Z"/><path class="d" d="M17.5 25.5H22.5V34H17.5Z"/>',
    brick: '<path d="M4 8H19V15H4ZM21 8H36V15H21ZM4 17H11V24H4ZM13 17H27V24H13ZM29 17H36V24H29ZM4 26H19V33H4ZM21 26H36V33H21Z"/>',
    sheep: '<path class="d" d="M12 26H15.5V34H12ZM23 26H26.5V34H23Z"/><circle cx="12" cy="20" r="6.5"/><circle cx="19" cy="15.5" r="7.5"/><circle cx="26" cy="19" r="6.5"/><circle cx="19" cy="23" r="7.5"/><circle cx="12" cy="24" r="5"/><circle cx="26" cy="24" r="5"/><ellipse class="d" cx="32.5" cy="17" rx="4.5" ry="5.5"/>',
    wheat: '<path d="M19 13H21V36H19Z"/><ellipse cx="20" cy="7" rx="2.8" ry="5"/><ellipse cx="15.5" cy="13" rx="2.8" ry="5.2" transform="rotate(-32 15.5 13)"/><ellipse cx="24.5" cy="13" rx="2.8" ry="5.2" transform="rotate(32 24.5 13)"/><ellipse cx="15.5" cy="20" rx="2.8" ry="5.2" transform="rotate(-32 15.5 20)"/><ellipse cx="24.5" cy="20" rx="2.8" ry="5.2" transform="rotate(32 24.5 20)"/><ellipse cx="15.5" cy="27" rx="2.8" ry="5.2" transform="rotate(-32 15.5 27)"/><ellipse cx="24.5" cy="27" rx="2.8" ry="5.2" transform="rotate(32 24.5 27)"/>',
    ore: '<path d="M4 33L11 19L16 22L23 8L36 33Z"/><path class="d" d="M23 8L20.5 19L26 23L36 33L29.5 20Z"/><path class="d" d="M11 19L9 27L16 22Z"/>'
  };
  var GROUP = '<svg viewBox="0 0 26 24" aria-hidden="true"><circle cx="9" cy="8" r="4"/><path d="M2 21Q2 13.5 9 13.5Q16 13.5 16 21Z"/><circle cx="18.5" cy="7" r="3.4"/><path d="M15.5 12.6Q17 11.6 18.5 11.6Q24.5 11.6 24.5 19H17.6Q17.4 15 15.5 12.6Z"/></svg>';
  var BANK = '<svg viewBox="0 0 26 24" aria-hidden="true"><path d="M13 1.5L24.5 8H1.5Z"/><path d="M3.5 9.5H7V18H3.5ZM11.25 9.5H14.75V18H11.25ZM19 9.5H22.5V18H19Z"/><path d="M1.5 19.5H24.5V22.5H1.5Z"/></svg>';
  function ico(r) { return '<svg class="ri" viewBox="0 0 40 40" aria-hidden="true">' + (IC[r] || '') + '</svg>'; }
  function chip(r, n, act) {
    return act ? '<button class="tchip bg-' + r + '" data-do="step" data-side="' + act + '" data-r="' + r + '" data-d="-1" title="Take one ' + r + ' back">' + ico(r) + 'x' + n + '</button>'
      : '<span class="tchip bg-' + r + '" title="' + n + ' ' + r + '">' + ico(r) + 'x' + n + '</span>';
  }
  function chips(c, act, empty) {
    var o = RES.filter(function (r) { return c[r] > 0; }).map(function (r) { return chip(r, c[r], act); }).join('');
    return o || '<span class="note">' + (empty || 'Nothing yet') + '</span>';
  }
  function giveSeat() { return S.t.phase === 'discard' ? viewSeat() : S.t.cur; }
  function pickCards(side) {
    var h = P(S, giveSeat()).hand, sel = ui.sel[side];
    return '<div class="hand">' + RES.map(function (r) {
      if (side === 'give') { var left = h[r] - sel[r]; return '<button class="rc tc bg-' + r + ' ' + r + '" data-do="step" data-side="give" data-r="' + r + '" data-d="1" title="Give one ' + r + '"' + (left > 0 ? '' : ' disabled') + '>' + ico(r) + '<b>' + left + '</b><span>' + r + '</span></button>'; }
      return '<button class="rc tc want bg-' + r + ' ' + r + '" data-do="step" data-side="get" data-r="' + r + '" data-d="1" title="Ask for one ' + r + '"' + (sel[r] >= 9 ? ' disabled' : '') + '>' + ico(r) + '<b>ask</b><span>' + r + '</span></button>';
    }).join('') + '</div>';
  }
  stepRow = function (side) { return pickCards(side) + '<div class="note">Picked (tap one to put it back)</div><div class="tsel">' + chips(ui.sel[side], side) + '</div>'; };
  pickRow = function (doName, sub, dis, sel) {
    return '<div class="hand">' + RES.map(function (r) {
      return '<button class="rc pick tc bg-' + r + ' ' + r + (sel === r ? ' sel' : '') + '" data-do="' + doName + '" data-r="' + r + '"' + (dis && dis(r) ? ' disabled' : '') + '>' + ico(r) + '<b>' + (sub ? sub(r) : '1') + '</b><span>' + r + '</span></button>';
    }).join('') + '</div>';
  };
  function avOf(seat) {
    var rows = document.querySelectorAll('.players .pl'), sv = rows[seat] && rows[seat].querySelector('svg.emb');
    return sv ? sv.outerHTML : '<i class="dot" style="background:' + colOf(seat) + '"></i>';
  }
  function youOr(seat) { return mode === 'online' && seat === mySeat ? 'You' : esc(P(S, seat).name); }
  function side(head, body) { return '<div class="tside"><div class="who">' + head + '</div><div class="tsel">' + body + '</div></div>'; }
  function tsum(a, b) { return '<div class="tsum">' + a + '<div class="tarr" aria-hidden="true">&#8644;</div>' + b + '</div>'; }

  function tradeViews() {
    if (!S || !S.meta || S.meta.status !== 'play' || !S.t || S.t.phase === 'over') return;
    var c = S.t.cur, ob = document.querySelector('[data-do="offer"]'), card = ob && ob.closest ? ob.closest('.card') : null;
    if (card) {
      var g = ui.sel.give, w = ui.sel.get, ok = total(g) > 0 && total(w) > 0;
      card.innerHTML = '<h3>Offer a trade</h3>'
        + tsum(side(avOf(c) + '<b>' + youOr(c) + ' give' + (youOr(c) === 'You' ? '' : 's') + '</b>', chips(g, 'give', 'Tap your cards below')), side('<span class="anyav">' + GROUP + '</span><b>They give</b>', chips(w, 'get', 'Tap what you want')))
        + '<div class="note">Your cards. Tap one to add it to what you give.</div>' + pickCards('give')
        + '<div class="note">What you want back. Tap to ask for it.</div>' + pickCards('get')
        + '<div class="row"><button class="btn primary" data-do="offer"' + (ok ? '' : ' disabled') + '>Send offer</button><button class="btn" data-tx="clear">Clear</button></div>';
    }
    var bg = document.querySelector('[data-do="bankGive"]'), bc = bg && bg.closest ? bg.closest('.card') : null, h3 = bc && bc.querySelector('h3');
    if (h3 && ui.sel.bg) {
      var give = hand0(); give[ui.sel.bg] = ratio(S, c, ui.sel.bg);
      h3.insertAdjacentHTML('afterend', tsum(side(avOf(c) + '<b>' + youOr(c) + ' give' + (youOr(c) === 'You' ? '' : 's') + '</b>', chips(give)), side('<span class="anyav">' + BANK + '</span><b>Bank gives</b>', '<span class="note">1 card. Pick it below.</span>')));
    }
    if (!S.tr) return;
    var tc = null, hs = document.querySelectorAll('.card h3');
    for (var k = 0; k < hs.length; k++) if (hs[k].textContent === 'Trade offer') { tc = hs[k].parentNode; break; }
    if (!tc) return;
    var me = mode === 'online' ? mySeat : -1, n = S.meta.n, can = ctl(c), rows = '', i;
    for (i = 0; i < n; i++) if (i !== c) {
      var p = P(S, i), r;
      if (p.ans === 'yes') r = '<span class="tag">accepts</span>' + (can ? '<button class="btn small primary" data-do="accept" data-s="' + i + '">Trade</button>' : '');
      else if (p.ans === 'no') r = '<span class="tag">declines</span>';
      else if (ctl(i)) r = '<button class="btn small primary" data-do="ans" data-s="' + i + '" data-y="1"' + (has(p.hand, S.tr.get) ? '' : ' disabled') + '>Accept</button><button class="btn small" data-do="ans" data-s="' + i + '" data-y="0">Decline</button>';
      else r = '<span class="note">thinking</span>';
      rows += '<div class="trow">' + avOf(i) + '<b>' + esc(p.name) + (i === me ? ' (you)' : '') + '</b><span class="tst">' + r + '</span></div>';
    }
    var rt = me >= 0 && me !== c ? avOf(me) + '<b>You give</b>' : '<span class="anyav">' + GROUP + '</span><b>Whoever accepts gives</b>';
    tc.innerHTML = '<h3>Trade offer</h3>' + tsum(side(avOf(c) + '<b>' + youOr(c) + ' give' + (youOr(c) === 'You' ? '' : 's') + '</b>', chips(S.tr.give)), side(rt, chips(S.tr.get)))
      + '<div class="trs">' + rows + '</div>' + (can ? '<div class="row"><button class="btn small" data-do="cancelTrade">Withdraw offer</button></div>' : '');
  }

  /* ----- breaking a long road with a settlement ----- */
  var _ura = updateRoadAward;
  updateRoadAward = function (st) {
    var old = st.aw ? st.aw.road : null; _ura(st);
    if (old != null && st.aw.road !== old && st.lg) {
      var m = P(st, old).name + ' loses Longest Road.';
      if (st.aw.road != null) st.lg.splice(st.lg.length - 1, 0, m); else log(st, m);
    }
  };
  var _act8 = act;
  act = function (st, seat, a) {
    var cut = [];
    try {
      if (a && a.k === 'settle' && st.t && st.t.phase === 'main' && G.V[a.v]) {
        var cnt = {}; G.V[a.v].edges.forEach(function (e) { var o = st.pc.e[e]; if (o != null && o !== seat) cnt[o] = (cnt[o] || 0) + 1; });
        for (var s in cnt) if (cnt[s] >= 2) cut.push(+s);
      }
    } catch (e) { cut = []; }
    var err = _act8(st, seat, a);
    if (!err && cut.length) {
      var nm = P(st, seat).name, at = st.lg.lastIndexOf(nm + ' builds a settlement.');
      var msg = nm + ' cuts ' + cut.map(function (s) { return P(st, s).name; }).join(' and ') + (cut.length > 1 ? "'s roads." : "'s road.");
      if (at >= 0) st.lg.splice(at + 1, 0, msg); else log(st, msg);
      if (st.lg.length > 40) st.lg.shift();
    }
    return err;
  };

  /* ----- knight sounds ----- */
  var kPrev = null, kRob = false;
  function quiet() { return !(window.HXT && window.HXN); }
  function shing() {
    if (quiet()) return; var T = window.HXT, N = window.HXN;
    N(0, .42, .2, 'highpass', 5200); T(900, 0, .3, 'sawtooth', .035, 3800); T(2637, .05, .9, 'sine', .06); T(3951, .08, .7, 'triangle', .025); T(1319, .06, .6, 'sine', .04);
  }
  function gallop() {
    if (quiet()) return; var T = window.HXT, N = window.HXN, i, at;
    for (i = 0; i < 8; i++) { at = Math.floor(i / 2) * .24 + (i % 2) * .085; T(150, at, .09, 'triangle', .16, 70); N(at, .05, .22, 'bandpass', 1100); }
    T(659, 1.0, .35, 'square', .05); T(880, 1.12, .5, 'square', .05);
  }
  if (window.HXSND && window.HXSND.robber) {
    var _rob = window.HXSND.robber;
    window.HXSND.robber = function () { if (kRob) { kRob = false; gallop(); } else _rob(); };
  }
  function knightCheck() {
    if (!(mode && S && S.meta && S.meta.status === 'play' && S.t)) { kPrev = null; kRob = false; return; }
    var tot = 0, i; for (i = 0; i < S.meta.n; i++) tot += P(S, i).knights || 0;
    var key = code + ':' + mode + ':' + (S.meta.gid || '');
    if (kPrev && kPrev.key === key && tot > kPrev.tot && S.t.turnN >= kPrev.turnN) { shing(); kRob = true; }
    kPrev = { key: key, tot: tot, turnN: S.t.turnN || 0, robber: S.t.robber };
  }
  var _fx8 = effects;
  effects = function () { try { knightCheck(); } catch (e) { } _fx8(); };

  /* ----- map looks (each player picks their own) ----- */
  var MT = {
    classic: { n: 'Classic' },
    winter: { n: 'Winter', c: ['#2f6b5f', '#b0645a', '#e8eef2', '#ede3c4', '#93a3b4', '#f6f8fb'], rim: '#ffffff', halo: 'rgba(200,232,255,.38)' },
    autumn: { n: 'Autumn', c: ['#c0612f', '#8f3b2b', '#b9a24a', '#e3a33b', '#6f6a63', '#dcc59b'], rim: '#ead3a4', halo: 'rgba(245,165,80,.28)' },
    sakura: { n: 'Sakura', c: ['#e58aab', '#c45c5c', '#a6dbb0', '#f4d67a', '#a4a9cc', '#fbe8ef'], rim: '#fff1f6', halo: 'rgba(255,175,205,.34)' },
    night: { n: 'Night', c: ['#1f4d3d', '#6f3028', '#3d6a3a', '#7d6c2b', '#3c4656', '#4b4536'], rim: '#28344a', halo: 'rgba(140,120,255,.28)' },
    volcano: { n: 'Volcano', c: ['#3c4a2e', '#d24b28', '#68773a', '#c88f2d', '#4b4249', '#302828'], rim: '#3b302f', halo: 'rgba(255,95,40,.32)' },
    candy: { n: 'Candy', c: ['#79d1c3', '#ff8fa3', '#c6efa0', '#ffe08a', '#b8b2f0', '#fff3e2'], rim: '#ffffff', halo: 'rgba(255,190,230,.34)' },
    neon: { n: 'Neon', c: ['#0d3326', '#3a1420', '#1e3312', '#3a3010', '#1d2236', '#16161c'], g: ['#39ff9e', '#ff4f7b', '#b6ff3c', '#ffd23c', '#7d8cff', '#9aa0b4'], rim: '#0b0d14', halo: 'rgba(80,255,220,.24)' }
  };
  var TILE = ['wood', 'brick', 'sheep', 'wheat', 'ore', 'desert'];
  Object.keys(MT).forEach(function (k) {
    var t = MT[k]; if (!t.c) return;
    var b = '.mt-' + k + ' .sea';
    css += b + '{--sand:' + t.rim + '}' + b + '::before{background:radial-gradient(closest-side,' + t.halo + ',transparent)}' + b + ' .hl{fill:#fff;stroke:rgba(0,0,0,.55);stroke-width:2.6px;paint-order:stroke}';
    TILE.forEach(function (r, i) { css += b + ' .f-' + r + '{fill:' + t.c[i] + '}'; if (t.g) css += b + ' .hx.f-' + r + '{stroke:' + t.g[i] + ';stroke-width:2.5;filter:drop-shadow(0 0 3px ' + t.g[i] + ')}'; });
  });
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var myMT = lsGet('hexhold-maptheme'); if (!MT[myMT]) myMT = 'classic';
  function applyMT() { if (!document.body || !document.body.classList) return; Object.keys(MT).forEach(function (k) { document.body.classList.toggle('mt-' + k, k === myMT); }); }
  function setMT(k) { if (!MT[k]) return; myMT = k; lsSet('hexhold-maptheme', k); applyMT(); render(); }
  function hexAt(x, y, f) { var p = [], a, i; for (i = 0; i < 6; i++) { a = Math.PI / 180 * (60 * i - 90); p.push((x + 8 * Math.cos(a)).toFixed(1) + ',' + (y + 8 * Math.sin(a)).toFixed(1)); } return '<polygon points="' + p.join(' ') + '" style="fill:' + f + ';stroke:' + rimOf() + ';stroke-width:1.4"/>'; }
  var rimOf = function () { return '#ecdcae'; };
  function prev(k) {
    var t = MT[k], col = function (i) { return t.c ? t.c[i] : 'var(--' + TILE[i] + ')'; };
    rimOf = function () { return t.rim || '#ecdcae'; };
    return '<svg viewBox="0 0 44 30" aria-hidden="true">' + hexAt(15, 9, col(0)) + hexAt(29, 9, col(3)) + hexAt(8, 21, col(1)) + hexAt(22, 21, col(2)) + hexAt(36, 21, col(4)) + '</svg>';
  }
  function mtField() {
    return '<div class="field">Map look<div class="mts">' + Object.keys(MT).map(function (k) {
      return '<button type="button" class="mtb' + (k === myMT ? ' sel' : '') + '" data-mt="' + k + '" aria-pressed="' + (k === myMT) + '">' + prev(k) + MT[k].n + '</button>';
    }).join('') + '</div><div class="note">Free. Only changes how the map looks on your screen.</div></div>';
  }
  function mtSelect() {
    return '<label class="field" for="mtSel">Map look<select id="mtSel">' + Object.keys(MT).map(function (k) { return '<option value="' + k + '"' + (k === myMT ? ' selected' : '') + '>' + MT[k].n + '</option>'; }).join('') + '</select></label>';
  }
  document.addEventListener('change', function (e) { if (e.target && e.target.id === 'mtSel') setMT(e.target.value); });
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var m = e.target.closest('[data-mt]'); if (m) { setMT(m.dataset.mt); return; }
    var x = e.target.closest('[data-tx]'); if (x && x.dataset.tx === 'clear') { ui.sel = newSel(); render(); }
  });

  var _r8 = render;
  render = function () {
    _r8();
    try {
      applyMT();
      if (!mode || !S || !S.meta) return;
      if (S.meta.status === 'lobby') {
        var sk = document.querySelector('.skins'), f = sk && sk.closest ? sk.closest('.field') : null;
        if (f && f.insertAdjacentHTML) f.insertAdjacentHTML('afterend', mtField());
      } else if (S.meta.status === 'play') {
        tradeViews();
        if (!document.getElementById('mtSel')) {
          var sc = document.querySelector('.sharec'), pc = document.querySelector('.players'), tgt = sc || (pc && pc.closest ? pc.closest('.card') : null);
          if (tgt && tgt.insertAdjacentHTML) tgt.insertAdjacentHTML('beforeend', mtSelect());
        }
      }
    } catch (e) { }
  };
  render();
})();
