/* Hexhold extras: one-screen layout, map zoom, card pickup animation, sound effects */
(function () {
  var css = '@media (min-width:941px){body.ingame{height:100dvh;overflow:hidden;padding-block:10px}body.ingame .hxroot,body.ingame .wrap{height:100%}body.ingame #view{flex:1;min-height:0}body.ingame .layout{height:100%;align-items:stretch;grid-template-rows:minmax(0,1fr)}body.ingame .layout>.col{min-height:0}body.ingame .layout>.col:first-child>.sea{flex:1;min-height:0}body.ingame .layout .sea svg{max-height:none;height:100%}body.ingame .layout>.col:last-child{overflow-y:auto;padding-right:6px;scrollbar-width:thin}body.ingame .layout>.col:last-child>*{flex:none}body.ingame .turnbar{position:relative;top:0}}'
    + '.layout .sea{position:relative}.zoomc{position:absolute;right:8px;top:8px;display:flex;gap:6px;z-index:3}.zoomc button{min-width:38px;height:38px;border-radius:10px;border:1px solid var(--line);background:rgba(16,39,60,.92);color:var(--ink);font-weight:800;font-size:18px;cursor:pointer;padding:0 10px}.zoomc button:hover{border-color:var(--accent)}.zoomc .zr{font-size:13px}.sea.zoomed svg{cursor:grab;touch-action:none}'
    + '.fly{position:fixed;left:0;top:0;width:24px;height:32px;margin:-16px 0 0 -12px;border-radius:5px;border:2px solid rgba(255,255,255,.75);box-shadow:0 4px 10px rgba(0,0,0,.5);opacity:0;z-index:55;pointer-events:none}.rc{position:relative}.gainb{position:absolute;top:-9px;right:-5px;background:var(--accent);color:var(--on-accent);font-weight:800;font-size:13px;border-radius:999px;padding:1px 7px;box-shadow:0 2px 6px rgba(0,0,0,.5)}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ----- sound ----- */
  var AC = null, muted = lsGet('hexhold-mute') === '1';
  function ac() { if (muted) return null; try { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC; } catch (e) { return null; } }
  function tone(f, at, dur, type, vol, f2) {
    var a = ac(); if (!a) return;
    var o = a.createOscillator(), g = a.createGain(), t = a.currentTime + at;
    o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  function noise(at, dur, vol, type, freq) {
    var a = ac(); if (!a) return;
    var n = Math.floor(a.sampleRate * dur), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    var s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    s.buffer = b; f.type = type; f.frequency.value = freq; g.gain.value = vol; s.connect(f); f.connect(g); g.connect(a.destination); s.start(a.currentTime + at);
  }
  var snd = {
    turn: function () { tone(988, 0, .5, 'sine', .16); tone(1319, .14, .75, 'sine', .16); tone(1976, .14, .5, 'sine', .05); },
    dice: function () { for (var i = 0; i < 7; i++) noise(i * .06 + Math.random() * .03, .035, .24, 'bandpass', 1800 + Math.random() * 1800); },
    cards: function (n, at) { for (var i = 0; i < Math.min(n, 5); i++) { noise(at + i * .09, .05, .2, 'highpass', 3500); tone(700 + i * 120, at + i * .09, .09, 'triangle', .07); } },
    discard: function (at) { noise(at, .35, .16, 'lowpass', 900); tone(392, at, .18, 'triangle', .11, 330); tone(294, at + .2, .34, 'triangle', .11, 196); },
    robber: function () { tone(98, 0, .34, 'sawtooth', .13, 92); tone(73, .36, .6, 'sawtooth', .15, 65); noise(0, .5, .07, 'lowpass', 300); },
    build: function () { tone(190, 0, .12, 'square', .07, 95); noise(0, .06, .16, 'lowpass', 700); },
    win: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * .13, .5, 'triangle', .14); }); }
  };
  beep = function () { snd.turn(); };
  document.addEventListener('pointerdown', function () { ac(); }, true);

  /* ----- map zoom ----- */
  var Z = { k: 1, x: 0, y: 0, shape: null }, drag = null, sup = false;
  function inGame() { return !!(mode && S && S.meta && S.meta.status === 'play' && S.board); }
  function vbNow() {
    var b = G.vb, w = b[2] / Z.k, h = b[3] / Z.k, mx = (b[2] - w) / 2, my = (b[3] - h) / 2;
    Z.x = Math.max(-mx, Math.min(mx, Z.x)); Z.y = Math.max(-my, Math.min(my, Z.y));
    return [b[0] + b[2] / 2 + Z.x - w / 2, b[1] + b[3] / 2 + Z.y - h / 2, w, h].map(function (n) { return Math.round(n * 10) / 10; }).join(' ');
  }
  function seaSvg() { return document.querySelector('.layout .sea svg'); }
  function applyZoom() { var s = seaSvg(); if (!s) return; s.setAttribute('viewBox', vbNow()); s.parentNode.classList.toggle('zoomed', Z.k > 1); }
  function svgPt(s, cx, cy) { var m = s.getScreenCTM(); if (!m) return null; var p = s.createSVGPoint(); p.x = cx; p.y = cy; return p.matrixTransform(m.inverse()); }
  function zoomTo(k, cx, cy) {
    var s = seaSvg(); if (!s) return;
    k = Math.max(1, Math.min(4, k));
    var b = G.vb, p = cx == null ? null : svgPt(s, cx, cy), c = [b[0] + b[2] / 2 + Z.x, b[1] + b[3] / 2 + Z.y];
    if (p) { c[0] = p.x + (c[0] - p.x) * (Z.k / k); c[1] = p.y + (c[1] - p.y) * (Z.k / k); }
    Z.k = k; Z.x = c[0] - (b[0] + b[2] / 2); Z.y = c[1] - (b[1] + b[3] / 2); if (k === 1) { Z.x = 0; Z.y = 0; }
    applyZoom();
  }
  var _board = boardSVG;
  boardSVG = function (st, hot, lit) {
    var h = _board(st, hot, lit);
    if (st === S && inGame() && Z.k > 1) h = h.replace(/viewBox="[^"]*"/, 'viewBox="' + vbNow() + '"');
    return h;
  };
  document.addEventListener('wheel', function (e) {
    if (!inGame() || !e.target.closest || !e.target.closest('.layout .sea')) return;
    e.preventDefault(); zoomTo(Z.k * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX, e.clientY);
  }, { passive: false });
  document.addEventListener('pointerdown', function (e) {
    if (Z.k > 1 && inGame() && e.target.closest && e.target.closest('.layout .sea svg')) drag = { x: e.clientX, y: e.clientY, moved: false };
  });
  document.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var s = seaSvg(), m = s && s.getScreenCTM(); if (!m) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 6) return;
    drag.moved = true; drag.x = e.clientX; drag.y = e.clientY; Z.x -= dx / m.a; Z.y -= dy / m.d; applyZoom();
  });
  document.addEventListener('pointerup', function () { if (drag && drag.moved) { sup = true; setTimeout(function () { sup = false; }, 0); } drag = null; });
  document.addEventListener('click', function (e) {
    if (sup) { sup = false; e.stopPropagation(); e.preventDefault(); return; }
    var t = e.target.closest ? e.target.closest('[data-z],[data-mute]') : null; if (!t) return;
    if (t.dataset.mute != null) { muted = !muted; lsSet('hexhold-mute', muted ? '1' : '0'); if (!muted) snd.turn(); render(); return; }
    if (t.dataset.z === 'in') zoomTo(Z.k * 1.4); else if (t.dataset.z === 'out') zoomTo(Z.k / 1.4); else zoomTo(1);
  }, true);

  /* ----- card pickup animation ----- */
  function fly(gains, rolled) {
    var sea = document.querySelector('.layout .sea'), rows = document.querySelectorAll('.players .pl');
    if (!sea || !rows.length || !document.body.animate || !sea.getBoundingClientRect) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!FX.isConnected) document.body.appendChild(FX);
    var lit = Array.prototype.slice.call(document.querySelectorAll('.tk.lit')), sr = sea.getBoundingClientRect(), side = rows[0].parentNode.parentNode.parentNode.getBoundingClientRect(), j = 0;
    gains.forEach(function (g) {
      var row = rows[g.i]; if (!row) return;
      var rr = row.getBoundingClientRect(), ty = Math.max(side.top + 12, Math.min(Math.min(side.bottom, window.innerHeight) - 12, rr.top + rr.height / 2)), tx = rr.left + 34;
      var show = rolled || S.meta.openHands || (mode === 'online' && g.i === mySeat);
      for (var c = 0; c < Math.min(g.d, 4); c++, j++) {
        if (j > 17) return;
        var src = rolled && lit.length ? lit[Math.floor(Math.random() * lit.length)].getBoundingClientRect() : sr;
        var sx = src.left + src.width / 2, sy = src.top + src.height / 2, el = document.createElement('div');
        el.className = 'fly'; el.style.background = show ? 'var(--' + g.r + ')' : '#b9a877'; FX.appendChild(el);
        var an = el.animate([
          { transform: 'translate(' + sx + 'px,' + sy + 'px) scale(.5) rotate(-25deg)', opacity: 0 },
          { transform: 'translate(' + sx + 'px,' + (sy - 26) + 'px) scale(1.15) rotate(0deg)', opacity: 1, offset: .2 },
          { transform: 'translate(' + tx + 'px,' + ty + 'px) scale(1) rotate(12deg)', opacity: 1, offset: .88 },
          { transform: 'translate(' + tx + 'px,' + ty + 'px) scale(.6) rotate(12deg)', opacity: 0 }
        ], { duration: 900, delay: j * 80, easing: 'cubic-bezier(.3,.6,.2,1)' });
        an.onfinish = (function (x) { return function () { x.remove(); }; })(el);
      }
    });
  }
  function badge(seat, gains) {
    var card = Array.prototype.slice.call(document.querySelectorAll('.layout .card')).filter(function (c) { var h = c.querySelector('h3'); return h && h.textContent.indexOf(' points') > 0; })[0];
    if (!card) return; var cells = card.querySelectorAll('.hand .rc');
    gains.forEach(function (g) {
      if (g.i !== seat) return; var cell = cells[RES.indexOf(g.r)]; if (!cell) return;
      var b = document.createElement('span'); b.className = 'gainb'; b.textContent = '+' + g.d; cell.appendChild(b);
      if (cell.animate) cell.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.22)' }, { transform: 'scale(1)' }], { duration: 520, delay: 650 });
      setTimeout(function () { b.remove(); }, 2600);
    });
  }

  /* ----- hooks ----- */
  var prev = null;
  function snap() {
    var t = S.t, h = []; for (var i = 0; i < S.meta.n; i++) h.push({ hand: Object.assign({}, P(S, i).hand), disc: P(S, i).disc });
    return { room: code + ':' + mode, n: S.meta.n, turnN: t.turnN, rollN: t.rollN, robber: t.robber, phase: t.phase, pieces: Object.keys(S.pc.v).length + Object.keys(S.pc.e).length + Object.keys(S.pc.v).filter(function (k) { return S.pc.v[k][1] === 2; }).length, setup: t.setup, h: h };
  }
  var _effects = effects;
  effects = function () {
    _effects();
    if (!inGame()) { prev = null; return; }
    var cur = snap(), p = prev; prev = cur;
    if (!p || p.room !== cur.room || p.n !== cur.n || cur.turnN < p.turnN) return;
    var t = S.t, rolled = cur.rollN !== p.rollN, me = mode === 'online' ? mySeat : -1, gains = [], mine = 0, all = 0;
    for (var i = 0; i < cur.n; i++) RES.forEach(function (r) { var d = cur.h[i].hand[r] - p.h[i].hand[r]; if (d > 0) { gains.push({ i: i, r: r, d: d }); all += d; if (i === me) mine += d; } });
    if (rolled) snd.dice();
    if (gains.length) { fly(gains, rolled); var seat = viewSeat(); if (mode === 'online' || ui.revealed === seat) badge(seat, gains); }
    var got = mode === 'online' ? mine : all; if (got) snd.cards(got, rolled ? .5 : 0);
    var disc = false; for (var k = 0; k < cur.n; k++) if (cur.h[k].disc > 0 && !p.h[k].disc && (mode === 'local' || k === me)) disc = true;
    if (disc) snd.discard(rolled ? .55 : 0);
    if (cur.robber !== p.robber) snd.robber();
    else if (cur.pieces > p.pieces && cur.setup >= 0) snd.build();
    if (cur.phase === 'over' && p.phase !== 'over') snd.win();
  };
  var _render = render;
  render = function () {
    var side = document.querySelector('.layout>.col:last-child'), sc = side ? side.scrollTop : 0, on = inGame();
    if (!on || Z.shape !== S.board.shape) { Z.k = 1; Z.x = 0; Z.y = 0; Z.shape = on ? S.board.shape : null; }
    _render();
    if (document.body.classList) document.body.classList.toggle('ingame', on);
    var wrap = document.querySelector('.wrap'); if (wrap && wrap.parentNode && wrap.parentNode.classList) wrap.parentNode.classList.add('hxroot');
    var bar = document.querySelector('#roomBar');
    if (bar && bar.insertAdjacentHTML) bar.insertAdjacentHTML('beforeend', ' <button class="btn small" data-mute="1" aria-pressed="' + (muted ? 'true' : 'false') + '">' + (muted ? 'Sound off' : 'Sound on') + '</button>');
    if (!on) return;
    var s2 = document.querySelector('.layout>.col:last-child'); if (s2 && sc) s2.scrollTop = sc;
    var sea = document.querySelector('.layout .sea');
    if (sea && sea.insertAdjacentHTML) { sea.insertAdjacentHTML('beforeend', '<div class="zoomc"><button data-z="in" aria-label="Zoom in">+</button><button data-z="out" aria-label="Zoom out">−</button><button class="zr" data-z="reset">Reset</button></div>'); if (sea.classList) sea.classList.toggle('zoomed', Z.k > 1); }
  };
  render();
})();
