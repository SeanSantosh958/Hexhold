/* Hexhold extras 4: three-column game layout, loading screens */
(function () {
  var css = '@media (min-width:1100px){body.ingame .layout.l3{grid-template-columns:290px minmax(0,1fr) 340px;gap:14px}body.ingame .l3>.col{min-height:0}body.ingame .l3>.colC>.sea{flex:1;min-height:0}body.ingame .l3>.colC>.event{display:none}body.ingame .l3>.colC>.card{flex:none}body.ingame .l3>.colL{overflow:hidden}body.ingame .l3>.colL>.card{flex:none}body.ingame .l3>.colL>.logc{flex:1;min-height:0}body.ingame .l3>.colL>.logc .log{max-height:none;flex:1;min-height:0;font-size:13.5px;gap:6px}body.ingame .l3>.colL>details{max-height:45%;overflow:auto}body.ingame .l3>.colR{overflow-y:auto;padding-right:6px;scrollbar-width:thin}body.ingame .wrap{max-width:1560px}body.ingame .l3 .dcards{grid-template-columns:repeat(2,minmax(0,1fr))}body.ingame .l3 .dcard{padding:8px 10px;border-top-width:7px;gap:2px}body.ingame .l3 .dcard b{font-size:15px}body.ingame .l3 .dcard small{font-size:11.5px}body.ingame .l3 .dcard .dg{font-size:15px}}'
    + '.sharec .linkrow input{flex:1 1 110px}.sharec .big{font-family:var(--display);font-weight:800;font-size:20px;letter-spacing:.14em}'
    + '#hxload{position:fixed;inset:0;z-index:65;display:grid;place-items:center;background:rgba(7,21,35,.92)}.ldr{display:flex;flex-direction:column;align-items:center;gap:14px;font-family:var(--display);font-size:24px;font-weight:700;color:var(--ink);text-align:center;padding:24px}.ldr small{font-family:var(--body);font-size:14px;color:var(--muted);font-weight:500}.hexspin{width:88px;height:88px;animation:hxrot 1.5s linear infinite}.hexspin polygon{fill:none;stroke:var(--accent);stroke-width:8;stroke-linejoin:round;stroke-linecap:round;stroke-dasharray:70 44}.inl{flex:1;display:grid;place-items:center;min-height:60vh}@keyframes hxrot{to{transform:rotate(360deg)}}'
    + '.btn.spin{position:relative;color:transparent}.btn.spin::after{content:"";position:absolute;left:50%;top:50%;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;border:4px solid rgba(29,21,3,.25);border-top-color:#1d1503;animation:hxrot .8s linear infinite}@media (prefers-reduced-motion:reduce){.hexspin,.btn.spin::after{animation-duration:5s}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ----- loading screens ----- */
  var SPIN = '<svg class="hexspin" viewBox="-50 -50 100 100" aria-hidden="true"><polygon points="0,-38 32.9,-19 32.9,19 0,38 -32.9,19 -32.9,-19"/></svg>';
  function ldr(msg, sub) { return '<div class="ldr" role="status">' + SPIN + '<span>' + msg + '</span>' + (sub ? '<small>' + sub + '</small>' : '') + '</div>'; }
  var L = null, pend = null, t0 = 0;
  function show(kind, msg, sub) {
    if (!L) { L = document.createElement('div'); L.id = 'hxload'; }
    if (!L.isConnected) document.body.appendChild(L);
    L.hidden = false; L.innerHTML = ldr(msg, sub); pend = kind; t0 = Date.now();
  }
  function hide() {
    if (!pend) return; pend = null;
    setTimeout(function () { if (!pend && L) L.hidden = true; }, Math.max(0, 450 - (Date.now() - t0)));
  }
  setInterval(function () {
    if (!pend) return;
    var el = Date.now() - t0, b = document.querySelector('#btnCreate');
    if ((S && S.meta) || el > 15000 || (pend !== 'google' && el > 700 && !mode && b && !b.disabled)) hide();
  }, 250);
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var go = e.target.closest('[data-do]');
    if (go && !go.disabled) {
      if (go.dataset.do === 'create') show('room', 'Creating your room', 'Setting up the island');
      else if (go.dataset.do === 'join') { var rc = document.getElementById('rc'), v = rc ? (rc.value || '').trim() : ''; if (v.length === 4) show('room', 'Joining room ' + esc(v.toUpperCase()), 'Finding your friends'); }
    }
    var g = e.target.closest('[data-hx="google"]');
    if (g && !g.disabled) show('google', 'Opening Google sign-in', 'You will come straight back here');
  }, true);
  var _po = paintOnline;
  paintOnline = function () { _po(); var b = document.querySelector('#btnCreate'); if (b && b.classList) b.classList.toggle('spin', onlineState === 'checking'); };

  /* ----- three-column game layout ----- */
  function layout3() {
    var lay = document.querySelector('.layout');
    if (!lay || !lay.children || lay.children.length !== 2 || !(window.innerWidth >= 1100) || !S || !S.meta || S.meta.status !== 'play') return;
    var c = lay.children[0], r = lay.children[1], cards = Array.prototype.slice.call(r.children), act = cards[0], logc = null, rules = null, pl = null;
    cards.forEach(function (x) { if (x.tagName === 'DETAILS') rules = x; else if (x.querySelector('.log')) logc = x; else if (x.querySelector('.players')) pl = x; });
    var l = document.createElement('div'), m = S.meta, info = 'First to ' + m.goal + ' points · ' + timerName(m.timer || 0) + ' · ' + (SHAPES[S.board.shape] || SHAPES.classic).name;
    l.className = 'col colL'; c.classList.add('colC'); r.classList.add('colR'); lay.classList.add('l3');
    l.innerHTML = mode === 'online'
      ? '<div class="card sharec"><h3>Share this game</h3><div class="row linkrow"><input id="invite" readonly aria-label="Invite link" value="' + esc(location.origin + location.pathname + '#room-' + m.code) + '"><button class="btn small primary" data-do="copy">Copy</button></div><div class="note">' + info + '</div></div>'
      : '<div class="card sharec"><h3>Pass and play</h3><div class="note">' + info + '</div></div>';
    if (logc) { logc.classList.add('logc'); l.appendChild(logc); }
    if (rules) l.appendChild(rules);
    lay.insertBefore(l, c);
    if (act) c.appendChild(act);
    if (pl) r.insertBefore(pl, r.firstChild);
  }
  var _r4 = render;
  render = function () {
    var old = document.querySelector('.l3>.colR'), sc = old ? old.scrollTop : 0;
    _r4();
    var view = document.querySelector('#view'); if (!view || !view.querySelector) return;
    if (mode && (!S || !S.meta)) { view.innerHTML = '<div class="inl">' + ldr('Joining room ' + esc(code || ''), esc(netNote || 'Getting the table ready')) + '</div>'; return; }
    if (S && S.meta) hide();
    layout3();
    var now = document.querySelector('.l3>.colR'); if (now && sc) now.scrollTop = sc;
  };
  var rz = null;
  window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (mode && S && S.meta && S.meta.status === 'play') render(); }, 200); });
  render();
})();
