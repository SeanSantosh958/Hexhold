/* Hexhold extras 2b: skins, black colour, home menu, Google sign-in, coins, store */
(function () {
  var css = '.bdt{fill:rgba(0,0,0,.38)}.bsp{fill:rgba(255,255,255,.85)}.bld.blk{stroke:#e8e2cf}.rbk{stroke:#e8e2cf}'
    + '.emb{width:30px;height:28px;flex:none;vertical-align:middle;margin-right:6px;overflow:visible}.emb.big{width:46px;height:46px;margin:0;background:rgba(255,255,255,.92);border-radius:50%;padding:5px;box-shadow:0 2px 8px rgba(0,0,0,.35)}'
    + '.skins{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}.skb{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 2px;border-radius:10px;border:1px solid var(--line);background:rgba(0,0,0,.18);cursor:pointer;color:var(--ink);font-size:11px;font-weight:700;line-height:1.15;text-align:center}.skb svg{width:44px;height:40px;overflow:visible}.skb:hover{border-color:var(--accent)}.skb.sel{outline:2px solid var(--accent);background:var(--soft)}.skb.lock svg{opacity:.45}'
    + '.sw[title^="Black"]{border-color:#8a96a3}'
    + '.coin{display:inline-flex;align-items:center;gap:5px;font-weight:800;font-variant-numeric:tabular-nums}.coin i{width:14px;height:14px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffe9a8,#f4b942 60%,#b97a0c);box-shadow:0 0 0 1px rgba(0,0,0,.4)}'
    + '#toast{z-index:80}#hxm{position:fixed;inset:0;z-index:70;background:rgba(3,10,18,.74);display:grid;place-items:center;padding:16px}.mbox{position:relative;background:linear-gradient(180deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:18px;padding:20px;width:min(720px,100%);max-height:calc(100dvh - 32px);overflow:auto;display:flex;flex-direction:column;gap:12px;box-shadow:0 24px 70px rgba(0,0,0,.6)}.mbox.sm{width:min(420px,100%)}.mbox>h3{font-family:var(--display);font-size:24px;padding-right:70px}.mbox p{margin:0}.mx{position:absolute;right:12px;top:12px}'
    + '.shop{display:grid;grid-template-columns:repeat(auto-fill,minmax(128px,1fr));gap:8px}.item{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 6px;border-radius:12px;border:1px solid var(--line);background:rgba(0,0,0,.2);text-align:center;font-size:13px}.pv{display:flex;gap:6px;align-items:flex-end}.pv svg{width:46px;height:42px;overflow:visible}'
    + 'body.home1 .top h1{display:none}body.home1 #roomBar{margin-left:0;width:100%}body.home1 #roomBar [data-mute]{margin-right:auto}body.home1 #roomBar .btn{background:transparent;border-color:transparent;font-size:15px;padding:8px 12px}body.home1 #roomBar .btn:hover{border-color:var(--line)}body.home1 .wrap{min-height:calc(100dvh - 42px)}body.home1 #view{flex:1;display:flex;flex-direction:column}'
    + '.hm{position:relative;z-index:1;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding-bottom:7vh}.hm .logo{width:clamp(96px,15vh,150px);height:auto;filter:drop-shadow(0 12px 18px rgba(0,0,0,.5))}.wm{font-size:clamp(46px,9vw,96px);font-weight:800;letter-spacing:-.03em;line-height:.95;color:var(--ink)}.wm b{color:var(--accent);font-weight:800}.tgl{font-size:clamp(16px,2.2vw,22px);color:var(--muted);margin:0 0 14px}.item .tag{margin:0}'
    + '.nick{width:min(340px,86vw);padding:13px 16px;border-radius:12px;background:var(--panel2);border:1px solid var(--line);font-size:17px;color:var(--ink)}.btn.play{width:min(340px,86vw);justify-content:center;font-family:var(--display);font-size:30px;font-weight:800;padding:20px;border-radius:14px;box-shadow:0 10px 26px rgba(244,185,66,.25),inset 0 -5px 0 rgba(0,0,0,.18)}.hmr{justify-content:center}.joinrow{justify-content:center}.joinrow input{width:120px;padding:9px 12px;border-radius:10px;background:var(--panel2);border:1px solid var(--line);color:var(--ink);text-transform:uppercase;letter-spacing:.2em;font-weight:800;text-align:center}'
    + '.hdeco{position:fixed;left:0;right:0;bottom:0;height:30vh;pointer-events:none;opacity:.34;z-index:0;-webkit-mask-image:linear-gradient(transparent,#000 70%);mask-image:linear-gradient(transparent,#000 70%)}.hdeco svg{width:100%;height:100%}@media (max-width:560px){.skins{grid-template-columns:repeat(3,minmax(0,1fr))}}';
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
    nomad: { n: 'Desert Nomads', s: ['M-1-11V-16L5-14L-1-12Z', 'M-11 8L0-11L11 8Z'], sd: ['M-3 8L0 1L3 8Z'], c: ['M4.2-12V-18L10-16L5.5-14.5Z', 'M-15 9L-6-6L3 9Z', 'M-4 9L5-12L14 9Z'], cd: ['M2 9L5 3L8 9Z', 'M-9 9L-6 4L-3 9Z'] },
    pirate: { n: 'Pirate Cove', price: 100, s: ['M-1 2V-13H1V2Z', 'M-11 2H11L7 8H-7Z'], sp: ['M2-12L9 0H2Z'], c: ['M-6 3V-13H-4V3Z', 'M4 3V-17H6V3Z', 'M-15 3H15L10 9H-10Z'], cp: ['M-3-12L3 1H-3Z', 'M7-16L14 1H7Z'] },
    crown: { n: 'Royal Court', price: 150, s: ['M-10 8V-7L-5-1L0-11L5-1L10-7V8Z'], sd: ['M-10 8V4H10V8Z'], sp: [circ(0, -1, 1.6), circ(-6, 1, 1.2), circ(6, 1, 1.2)] },
    volcano: { n: 'Ember Forge', price: 150, s: ['M-12 8L-4-8H4L12 8Z'], sp: ['M-4-8H4L2.5-3L0-6L-2.5-2Z', circ(-2, -13, 1.6), circ(3, -15.5, 1.2)] },
    robot: { n: 'Gear Works', price: 200, s: ['M-1-6V-12H1V-6Z', 'M-8 8V-6H8V8Z'], sd: ['M-4 3H4V5H-4Z'], sp: [circ(-3.5, -1.5, 1.8), circ(3.5, -1.5, 1.8), circ(0, -13, 1.8)] },
    ghost: { n: 'Haunted Hollow', price: 200, s: ['M-9 8V-4A9 9 0 0 1 9-4V8L6 5L3 8L0 5L-3 8L-6 5Z'], sd: [circ(-3.5, -4, 1.9), circ(3.5, -4, 1.9)] },
    windmill: { n: 'Windmill Guild', price: 250, s: ['M-5 8L-3-6H3L5 8Z', 'M-1-18H1V-4H-1Z', 'M-8-12H8V-10H-8Z'], sd: ['M-1.5 8V3H1.5V8Z'], sp: [circ(0, -11, 1.5)] },
    candy: { n: 'Candy Kingdom', price: 300, s: ['M-1 8V-2H1V8Z', circ(0, -8, 7.5)], sp: [circ(-2.5, -10.5, 2)] }
  };
  var SKN = Object.keys(SK);
  var mySkin = lsGet('hexhold-skin');
  if (!SK[mySkin]) mySkin = null;
  var auth = null, user = null, prof = null, autoSit = false, claimed = {}, hinted = false, modal = null, M = null, joinOpen = false;
  function owned(k) { return !!SK[k] && (!SK[k].price || !!(prof && prof.skins && prof.skins.indexOf(k) >= 0)); }
  function coin(n) { return '<span class="coin"><i></i>' + n + '</span>'; }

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
    return '<svg class="' + (cls || 'emb') + '" viewBox="-17 -22 34 33" aria-hidden="true"><g' + (r.scale ? ' transform="scale(1.3)"' : '') + '>' + r.o + '</g></svg>';
  }
  function skinOf(st, seat) { var p = st && st['p' + seat]; return p && SK[p.skin] ? p.skin : 'classic'; }

  var _board2 = boardSVG;
  boardSVG = function (st, hot, lit) {
    var h = _board2(st, hot, lit);
    if (!st || !st.pc || !st.pc.v) return h;
    var keys = Object.keys(st.pc.v), i = 0;
    h = h.replace(new RegExp('<path class="bld p[0-9]" d="[^"]*"/>', 'g'), function (m) {
      var k = keys[i++], b = k != null && st.pc.v[k]; if (!b) return m;
      var v = G.V[k]; if (!v) return m;
      return piece(skinOf(st, b[0]), b[1] === 2, v.x, v.y, b[0], colIdx(st, b[0]) === BLACK);
    });
    for (var s = 0; s < 6; s++) if (st['p' + s] && colIdx(st, s) === BLACK) h = h.replace(new RegExp('<line class="roadbg" ([^>]*)/><line class="road s' + s + '"', 'g'), '<line class="roadbg rbk" $1/><line class="road s' + s + '"');
    return h;
  };

  /* ----- game hooks: game id, account link, auto seat, win coins ----- */
  var _sg = startGame;
  startGame = function (e) { var r = _sg(e); e.meta.gid = Math.random().toString(36).slice(2, 10) + Date.now().toString(36); return r; };
  var _np = newPlayer;
  newPlayer = function (u, n, c) { var p = _np(u, n, c); if (u === pid) { if (user) p.auth = user.id; if (mySkin && owned(mySkin)) p.skin = mySkin; } return p; };
  function account() {
    if (mode !== 'online' || !S || !S.meta || busyN > 0) return;
    if (autoSit) { autoSit = false; if (mySeat < 0 && S.meta.status === 'lobby') { sit(); return; } }
    if (mySeat < 0) return;
    var p = P(S, mySeat); if (!p) return;
    var before = ser(S);
    if (S.meta.status === 'lobby') {
      if (mySkin && owned(mySkin)) p.skin = mySkin;
      else if (SK[p.skin] && SK[p.skin].price && !owned(p.skin) && !(user && !prof)) p.skin = 'classic';
    }
    if (user && p.auth !== user.id) p.auth = user.id;
    sync(before);
    if (S.meta.status !== 'play' || S.t.phase !== 'over' || S.t.winner !== mySeat) return;
    if (!user) { if (!hinted) { hinted = true; toast('Sign in with Google from the main menu to earn coins for wins.'); } return; }
    var key = code + ':' + S.meta.gid;
    if (!auth || !prof || !S.meta.gid || claimed[key] || busyN > 0) return;
    claimed[key] = 1;
    auth.rpc('hex_claim_win', { p_code: code }).then(function (r) {
      if (!r) return; var gain = r.coins - prof.coins; prof = r;
      if (gain > 0) toast('You won ' + gain + ' coins!');
      redraw();
    }, function () { delete claimed[key]; });
  }
  var _effects2 = effects;
  effects = function () { _effects2(); try { account(); } catch (e) { } };

  /* ----- sign-in ----- */
  function refresh() {
    user = auth && auth.user ? auth.user() : null;
    if (!user) { prof = null; redraw(); return; }
    auth.rpc('hex_profile', {}).then(function (p) { prof = p; redraw(); }, function () { redraw(); });
  }
  function redraw() { render(); drawModal(); }
  (function wait(n) {
    if (window.HexAuth) { auth = window.HexAuth; Promise.resolve(auth.ready).then(function () { refresh(); auth.onChange(function () { refresh(); }); }, function () { }); }
    else if (n < 150) setTimeout(function () { wait(n + 1); }, 200);
  })(0);

  /* ----- modals: store, sign-in, account, pass and play, rules ----- */
  function storeHTML() {
    var col = S && mySeat >= 0 && mode === 'online' ? colOf(mySeat) : PAL[4];
    return '<h3>Store</h3><div class="row sb"><p class="note">Every online win earns 100 coins. Spend them on new characters.</p>' + (user ? coin(prof ? prof.coins : 0) : '') + '</div><div class="shop">' + SKN.map(function (k) {
      var d = SK[k], a;
      if (!d.price) a = '<span class="tag">Free</span>';
      else if (owned(k)) a = '<span class="tag">Owned</span>';
      else if (!user) a = '<button class="btn small" data-hx="login">' + coin(d.price) + '</button>';
      else a = '<button class="btn small primary" data-buy="' + k + '"' + (prof && prof.coins >= d.price ? '' : ' disabled') + '>Buy ' + coin(d.price) + '</button>';
      return '<div class="item"><div class="pv">' + mini(k, col, 'x', false) + mini(k, col, 'x', true) + '</div><b>' + d.n + '</b>' + a + '</div>';
    }).join('') + '</div>' + (user ? '' : '<div class="row"><button class="btn primary" data-hx="login">Sign in to buy</button></div>');
  }
  function loginHTML() {
    return '<h3>Sign in</h3><p>Connect your Google account to keep your coins and characters. Every online win earns 100 coins.</p><div class="row"><button class="btn primary big" data-hx="google"' + (auth ? '' : ' disabled') + '>Continue with Google</button></div><p class="note">' + (auth ? 'You can play without signing in. You just will not earn coins.' : 'Sign-in is not available right now. Try again in a minute.') + '</p>';
  }
  function accountHTML() {
    var n = prof && prof.skins ? prof.skins.length : 0;
    return '<h3>' + esc(user.name || 'Your account') + '</h3><p class="note">' + esc(user.email || '') + '</p><div class="devs"><div class="dev"><span>Coins</span><b>' + coin(prof ? prof.coins : 0) + '</b></div><div class="dev"><span>Wins</span><b>' + (prof ? prof.wins : 0) + '</b></div><div class="dev"><span>Characters bought</span><b>' + n + '</b></div></div><div class="row"><button class="btn primary" data-hx="store">Open store</button><button class="btn" data-hx="signout">Sign out</button></div>';
  }
  function localHTML() {
    var saved = lsGet('hexhold-local');
    return '<h3>Pass and play</h3><div class="grid2"><label class="field" for="np">Players<select id="np"><option>2</option><option selected>3</option><option>4</option><option>5</option><option>6</option></select></label><label class="field" for="lshape">Map<select id="lshape">' + shapeOptions('classic') + '</select></label></div>' + settingsHTML('l', { goal: 10, timer: 0, showBank: true, openHands: false }) + '<div class="grid2">' + SEATS.map(function (i) {
      return '<label class="field" for="n' + i + '" id="f' + i + '"' + (i > 2 ? ' hidden' : '') + '><span class="row"><i class="dot" style="background:' + PAL[i] + '"></i>Player ' + (i + 1) + '</span><input id="n' + i + '" maxlength="16" value="Player ' + (i + 1) + '"></label>';
    }).join('') + '</div><div class="row"><button class="btn primary" data-do="localStart">Start game</button>' + (saved ? '<button class="btn" data-do="resume">Resume saved game</button>' : '') + '</div>';
  }
  function drawModal() {
    if (!modal) { if (M) { M.hidden = true; M.dataset.k = ''; } return; }
    if (modal === 'account' && !user) modal = 'login';
    if (!M) { M = document.createElement('div'); M.id = 'hxm'; }
    if (!M.isConnected) document.body.appendChild(M);
    if ((modal === 'local' || modal === 'rules') && M.dataset.k === modal && !M.hidden) return;
    var b = modal === 'store' ? storeHTML() : modal === 'login' ? loginHTML() : modal === 'account' ? accountHTML() : modal === 'local' ? localHTML() : '<h3>How to play</h3>' + rulesHTML().replace('<details class="card">', '<details class="card" open>');
    M.hidden = false; M.dataset.k = modal;
    M.innerHTML = '<div class="mbox' + (modal === 'login' || modal === 'account' ? ' sm' : '') + '" role="dialog" aria-modal="true">' + b + '<button class="btn small mx" data-hx="close">Close</button></div>';
  }
  function openModal(k) { modal = k; drawModal(); }

  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal) openModal(null); });
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    if (M && e.target === M) { openModal(null); return; }
    var go = e.target.closest('[data-do]');
    if (go && !go.disabled) {
      var d = go.dataset.do;
      if (d === 'create' || d === 'join') { var nm = (ui.lname || '').trim(); autoSit = !!nm; if (nm) lsSet('hexhold-name', nm.slice(0, 16)); }
      if (d === 'localStart' || d === 'resume') setTimeout(function () { openModal(null); }, 0);
    }
    var b = e.target.closest('[data-buy]');
    if (b && !b.disabled && auth) {
      var k = b.dataset.buy; b.disabled = true;
      auth.rpc('hex_buy_skin', { p_skin: k }).then(function (p) { prof = p; mySkin = k; lsSet('hexhold-skin', k); toast('Unlocked ' + SK[k].n + '. It is now your character.'); redraw(); }, function (err) { toast(err && err.message ? err.message : 'Could not buy that.'); redraw(); });
      return;
    }
    var t = e.target.closest('[data-skin]');
    if (t) {
      e.stopPropagation();
      if (!owned(t.dataset.skin)) { openModal('store'); return; }
      mySkin = t.dataset.skin; lsSet('hexhold-skin', mySkin); render(); return;
    }
    var h = e.target.closest('[data-hx]'); if (!h) return;
    var a = h.dataset.hx;
    if (a === 'close') openModal(null);
    else if (a === 'store' || a === 'login' || a === 'account' || a === 'local' || a === 'rules') openModal(a);
    else if (a === 'joinbox') { joinOpen = !joinOpen; render(); var rc = document.getElementById('rc'); if (joinOpen && rc) rc.focus(); }
    else if (a === 'google' && auth) { h.disabled = true; Promise.resolve(auth.signIn()).then(function () { }, function (err) { h.disabled = false; toast(err && err.message ? err.message : 'Sign-in did not work. Try again.'); }); }
    else if (a === 'signout' && auth) { Promise.resolve(auth.signOut()).then(function () { openModal(null); refresh(); }, function () { }); }
  }, true);

  /* ----- home menu ----- */
  function hexPts(cx, cy, R) { var o = []; for (var k = 0; k < 6; k++) { var an = Math.PI / 180 * (60 * k - 90); o.push((cx + R * Math.cos(an)).toFixed(1) + ',' + (cy + R * Math.sin(an)).toFixed(1)); } return o.join(' '); }
  var LOGO = '<svg class="logo" viewBox="-62 -68 124 122" aria-hidden="true"><polygon class="rim" points="' + hexPts(0, -30, 30) + '"/><polygon class="rim" points="' + hexPts(-26, 15, 30) + '"/><polygon class="rim" points="' + hexPts(26, 15, 30) + '"/><polygon class="hx f-wheat" points="' + hexPts(0, -30, 30) + '"/><polygon class="hx f-wood" points="' + hexPts(-26, 15, 30) + '"/><polygon class="hx f-brick" points="' + hexPts(26, 15, 30) + '"/><g transform="scale(1.5)"><path class="bld" style="fill:#f3f1ea" d="M-9 8V-3L0-12L9-3V8Z"/><path class="bdt" d="M-2.5 8V2H2.5V8Z"/></g></svg>';
  var DECO = (function () {
    var f = ['wood', 'wheat', 'ore', 'sheep', 'brick', 'wheat', 'wood', 'sheep', 'ore', 'brick', 'sheep', 'wood'], o = '';
    for (var r = 0; r < 2; r++) for (var i = -1; i < 12; i++) o += '<polygon class="hx f-' + f[(i + 13 + r * 5) % 12] + '" points="' + hexPts(i * 104 + (r ? 52 : 0), 66 + r * 90, 58) + '"/>';
    return '<div class="hdeco"><svg viewBox="0 0 1144 214" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + o + '</svg></div>';
  })();
  homeHTML = function () {
    var m = new RegExp('^#room-([A-Za-z]{4})$').exec(location.hash || ''), rc = m ? m[1].toUpperCase() : (lsGet('hexhold-room') || '');
    return '<div class="hm">' + LOGO + '<h2 class="wm">HEX<b>HOLD</b></h2><p class="tgl">Claim the island</p>'
      + '<input id="lname" class="nick" maxlength="16" placeholder="Your nickname..." autocomplete="off" aria-label="Your nickname" value="' + esc(ui.lname || '') + '">'
      + '<button class="btn primary play" id="btnCreate" data-do="create" disabled>Play</button>'
      + '<div class="row hmr"><button class="btn" data-hx="joinbox" aria-expanded="' + joinOpen + '">Join with a code</button><button class="btn" data-hx="local">Pass and play</button><button class="btn" data-hx="rules">How to play</button></div>'
      + '<div class="row joinrow"' + (joinOpen ? '' : ' hidden') + '><input id="rc" maxlength="4" value="' + esc(rc) + '" placeholder="ABCD" aria-label="Room code"><button class="btn primary" id="btnJoin" data-do="join" disabled>Join room</button></div>'
      + '<div class="note">Play opens a private room and gives you a link to send to friends.</div><div class="note" id="onlineNote"></div></div>' + DECO;
  };

  var _render2 = render;
  render = function () {
    if (mode === 'local' && S && S.meta && S.meta.status === 'play' && S.p0 && S.p0.skin == null) {
      for (var i = 0; i < S.meta.n; i++) P(S, i).skin = SKN[i % 8];
      lsSet('hexhold-local', JSON.stringify(S));
    }
    _render2();
    if (document.body.classList) document.body.classList.toggle('home1', !mode);
    var bar = document.querySelector('#roomBar'), playing = !!(mode && S && S.meta && S.meta.status === 'play');
    if (bar && bar.insertAdjacentHTML) bar.insertAdjacentHTML('beforeend', (playing ? '' : ' <button class="btn small" data-hx="store">Store</button>') + (user ? ' <button class="btn small" data-hx="account">' + coin(prof ? prof.coins : 0) + ' ' + esc((user.name || 'Account').split(' ')[0]) + '</button>' : (playing ? '' : ' <button class="btn small" data-hx="login">Login</button>')));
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
      var cur = mySkin && owned(mySkin) ? mySkin : (mySeat >= 0 && SK[P(S, mySeat).skin] ? P(S, mySeat).skin : 'classic');
      var html = '<div class="field">Your character<div class="skins">' + SKN.map(function (k) {
        var lock = !owned(k);
        return '<button type="button" class="skb' + (k === cur ? ' sel' : '') + (lock ? ' lock' : '') + '" data-skin="' + k + '" aria-pressed="' + (k === cur) + '">' + mini(k, col, 'x', false) + SK[k].n + (lock ? coin(SK[k].price) : '') + '</button>';
      }).join('') + '</div></div>';
      if (field && field.insertAdjacentHTML) field.insertAdjacentHTML('afterend', html);
    }
  };
  render();
})();
