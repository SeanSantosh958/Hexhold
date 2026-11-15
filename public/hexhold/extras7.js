/* Hexhold extras 7: bots, friends, wins board, hidden point display */
(function () {
  var css = '.pl .note{display:flex;align-items:center;gap:6px;justify-content:flex-end;white-space:nowrap}.pl .note .btn{padding:3px 9px;font-size:12px}.botrow{align-items:center;flex-wrap:nowrap}.botrow select{flex:1 1 0;min-width:0;width:auto;border:1px solid var(--line);background:var(--bg);border-radius:9px;padding:8px 10px;color:var(--ink);font:inherit}.botrow .btn{flex:none}.hv{font-style:normal;color:var(--accent);font-size:16px;margin-left:4px}'
    + '#hxf{position:fixed;inset:0;z-index:70;background:rgba(3,10,18,.74);display:grid;place-items:center;padding:16px}#hxf .mbox{animation:hxfin .5s cubic-bezier(.2,.8,.3,1) both}@keyframes hxfin{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}.frbody{display:flex;flex-direction:column;gap:10px}#hxf h3{font-family:var(--display);font-size:24px;padding-right:70px;margin:0}#hxf h4{margin:6px 0 0;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}.frl{display:flex;flex-direction:column;gap:6px}.frr{display:grid;grid-template-columns:26px minmax(0,1fr) auto auto;gap:8px;align-items:center;padding:8px 10px;border-radius:10px;background:rgba(0,0,0,.2);border:1px solid var(--line)}.frr.me{border-color:var(--accent)}.frr .rk{font-family:var(--display);font-weight:800;color:var(--muted);text-align:center}.frr .fn{font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.frr .fw{font-variant-numeric:tabular-nums;font-weight:700;white-space:nowrap}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var NAMES = ['Ada', 'Bram', 'Cleo', 'Dax', 'Edda', 'Finn', 'Gus', 'Hilde', 'Ivo', 'Juno', 'Kip', 'Lena'];
  var BSK = ['keep', 'frost', 'mush', 'star', 'arcane', 'lantern', 'nomad', 'classic'];
  var LV = { easy: 'Easy', normal: 'Normal', hard: 'Hard' };
  var botLv = lsGet('hexhold-botlv'); if (!LV[botLv]) botLv = 'normal';
  function isBot(p) { return !!(p && p.bot); }
  function host() { return !!(mode === 'online' && S && S.meta && S.meta.host === pid); }
  function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
  function au() { try { return window.HexAuth && window.HexAuth.user ? window.HexAuth.user() : null; } catch (e) { return null; } }
  function okId(x) { return typeof x === 'string' && /^[0-9a-fA-F-]{36}$/.test(x); }

  /* ----- bots: lobby ----- */
  function addBot() {
    if (!host() || S.meta.status !== 'lobby') return;
    var free = SEATS.filter(function (i) { return !S['p' + i]; });
    if (!free.length) { toast('All six seats are taken.'); return; }
    var all = SEATS.map(function (i) { return S['p' + i]; }).filter(Boolean);
    var color = PAL.findIndex(function (c, i) { return !all.some(function (p) { return p.color === i; }); });
    var nm = NAMES.filter(function (x) { return !all.some(function (p) { return p.name === 'Bot ' + x; }); });
    var sk = BSK.filter(function (x) { return !all.some(function (p) { return p.skin === x; }); });
    var before = ser(S), p = newPlayer('bot_' + Math.random().toString(36).slice(2, 10), 'Bot ' + rnd(nm.length ? nm : NAMES), color);
    p.bot = botLv; p.skin = rnd(sk.length ? sk : BSK);
    S['p' + free[0]] = p; sync(before); render();
  }
  function rmBot(i) {
    if (!host() || S.meta.status !== 'lobby' || !isBot(S['p' + i])) return;
    var before = ser(S); S['p' + i] = null; sync(before); render();
  }

  /* ----- bots: brain ----- */
  function pip(n) { return n ? 6 - Math.abs(7 - n) : 0; }
  function allV() { return G.V.map(function (_, i) { return i; }); }
  function allE() { return G.E.map(function (_, i) { return i; }); }
  function prodOf(seat) {
    var o = hand0(), k;
    for (k in S.pc.v) { var b = S.pc.v[k]; if (b[0] !== seat) continue; G.V[k].hex.forEach(function (h) { var x = S.board.hex[h]; if (x.res !== 'desert') o[x.res] += pip(x.num) * b[1]; }); }
    return o;
  }
  function portAt(v) { return S.board.ports.some(function (p) { var e = G.E[p.e]; return e.a === v || e.b === v; }); }
  function vScore(v, lv, pr) {
    var sc = 0, kinds = {};
    G.V[v].hex.forEach(function (h) { var x = S.board.hex[h]; if (x.res === 'desert') return; sc += pip(x.num); kinds[x.res] = 1; if (lv === 'hard' && pr && !pr[x.res]) sc += 1.2; });
    if (lv !== 'easy') sc += Object.keys(kinds).length * 0.8;
    if (lv === 'hard' && portAt(+v)) sc += 1;
    return sc;
  }
  function choose(list, fn, lv) {
    if (!list.length) return null;
    var arr = list.map(function (x) { return { x: x, s: fn(x) }; }).sort(function (a, b) { return b.s - a.s; });
    var k = lv === 'hard' ? 1 : lv === 'normal' ? Math.min(2, arr.length) : Math.max(1, Math.ceil(arr.length * 0.6));
    return arr[Math.floor(Math.random() * k)].x;
  }
  function roadScore(seat, e, lv, pr) {
    var ed = G.E[e], best = 0;
    [ed.a, ed.b].forEach(function (x) {
      if (S.pc.v[x]) return;
      if (G.V[x].edges.some(function (f) { return f !== e && S.pc.e[f] === seat; })) return;
      if (canSettle(S, seat, x, true)) { best = Math.max(best, 10 + vScore(x, lv, pr)); return; }
      G.V[x].edges.forEach(function (f) {
        if (f === e || S.pc.e[f] != null) return;
        var w = G.E[f].a === x ? G.E[f].b : G.E[f].a;
        if (canSettle(S, seat, w, true)) best = Math.max(best, vScore(w, lv, pr));
      });
    });
    return best + Math.random() * 0.5;
  }
  function discardPick(me, easy) {
    var cards = hand0(), h = Object.assign({}, me.hand), d;
    for (d = me.disc; d > 0; d--) {
      var pool = RES.filter(function (r) { return h[r] > 0; }), r;
      if (easy) r = rnd(pool);
      else { pool.sort(function (a, b) { return (h[b] - h[a]) || (Math.random() - 0.5); }); r = pool[0]; }
      h[r]--; cards[r]++;
    }
    return cards;
  }
  function miss(h, c) { return RES.reduce(function (a, r) { return a + Math.max(0, (c[r] || 0) - h[r]); }, 0); }
  function spare(h, c, tc) { return RES.every(function (r) { return !(c[r] || 0) || h[r] - c[r] >= (tc[r] || 0); }); }
  function goals(seat) {
    var me = P(S, seat), g = [], cityV = [], k;
    for (k in S.pc.v) if (S.pc.v[k][0] === seat && S.pc.v[k][1] === 1) cityV.push(+k);
    var spots = countV(S, seat, 1) < 5 ? allV().filter(function (v) { return canSettle(S, seat, v, false); }) : [];
    var roads = countE(S, seat) < 15 ? allE().filter(function (e) { return roadOK(S, seat, e); }) : [];
    if (cityV.length && countV(S, seat, 2) < 4) g.push({ k: 'city', c: COST.city, w: 0, list: cityV });
    if (spots.length) g.push({ k: 'settle', c: COST.settle, w: 0.1, list: spots });
    else if (roads.length && countV(S, seat, 1) < 5) g.push({ k: 'road', c: COST.road, w: 0.6, list: roads });
    if (S.dk.length) g.push({ k: 'dev', c: COST.dev, w: 1.2 });
    g.forEach(function (x) { x.m = miss(me.hand, x.c); });
    return g.sort(function (a, b) { return (a.m + a.w) - (b.m + b.w); });
  }
  function onMine(seat) { return G.hex[S.t.robber].v.some(function (v) { var b = S.pc.v[v]; return b && b[0] === seat; }); }
  function devMove(seat, lv, target) {
    var me = P(S, seat); if (me.playedDev || !me.dev.length) return null;
    if (lv === 'easy' && Math.random() < 0.6) return null;
    var hasC = function (c) { return me.dev.indexOf(c) >= 0; }, tc = target ? target.c : {};
    if (hasC('K') && (lv === 'hard' || onMine(seat) || Math.random() < 0.4)) return { k: 'playDev', card: 'K' };
    if (hasC('R') && countE(S, seat) < 14 && allE().some(function (e) { return roadOK(S, seat, e); })) return { k: 'playDev', card: 'R' };
    if (hasC('P')) {
      var bk = bank(S), want = [], h = Object.assign({}, me.hand), i;
      for (i = 0; i < 2; i++) {
        var r = RES.filter(function (x) { return bk[x] > 0; }).sort(function (a, b) { return ((tc[b] || 0) - h[b]) - ((tc[a] || 0) - h[a]); })[0];
        if (!r) break; want.push(r); h[r]++; bk[r]--;
      }
      if (want.length === 2) return { k: 'playDev', card: 'P', res: want };
    }
    if (hasC('M')) {
      var tot = function (r) { var s = 0, j; for (j = 0; j < S.meta.n; j++) if (j !== seat) s += P(S, j).hand[r]; return s; };
      var best = RES.slice().sort(function (a, b) { return tot(b) - tot(a); })[0];
      if (lv === 'easy') return { k: 'playDev', card: 'M', res: rnd(RES) };
      if (tot(best) >= (lv === 'hard' ? 3 : 2)) return { k: 'playDev', card: 'M', res: best };
    }
    return null;
  }
  var turnKey = '', turnActs = 0;
  function mainMove(seat, lv) {
    var me = P(S, seat), key = S.t.turnN + ':' + seat, pr = prodOf(seat), i;
    if (key !== turnKey) { turnKey = key; turnActs = 0; }
    if (++turnActs > 30) return { k: 'end' };
    if (lv === 'easy' && Math.random() < 0.25) return { k: 'end' };
    var gs = goals(seat), target = gs[0], dv = devMove(seat, lv, target); if (dv) return dv;
    for (i = 0; i < gs.length; i++) {
      var g = gs[i]; if (g.m) continue;
      if (lv === 'hard' && g !== target && target.m <= 2 && !spare(me.hand, g.c, target.c)) continue;
      if (g.k === 'city') return { k: 'city', v: choose(g.list, function (v) { return vScore(v, lv, null); }, lv) };
      if (g.k === 'settle') return { k: 'settle', v: choose(g.list, function (v) { return vScore(v, lv, pr); }, lv) };
      if (g.k === 'road') return { k: 'road', e: choose(g.list, function (e) { return roadScore(seat, e, lv, pr); }, lv) };
      if (g.k === 'dev') return { k: 'buyDev' };
    }
    if (target && target.m && !(lv === 'easy' && Math.random() < 0.6)) {
      var bk = bank(S), tc = target.c;
      var need = RES.filter(function (r) { return (tc[r] || 0) > me.hand[r] && bk[r] > 0; });
      var give = RES.filter(function (r) { return me.hand[r] - (tc[r] || 0) >= ratio(S, seat, r) + (lv === 'easy' ? 1 : 0); }).sort(function (a, b) { return (me.hand[b] - (tc[b] || 0)) - (me.hand[a] - (tc[a] || 0)); });
      if (need.length && give.length) return { k: 'bank', give: give[0], get: need[0] };
    }
    return { k: 'end' };
  }
  function robberMove(seat, lv) {
    var t = S.t, hs = G.hex.map(function (_, i) { return i; }).filter(function (i) { return i !== t.robber; });
    var safe = hs.filter(function (i) { return !G.hex[i].v.some(function (v) { var b = S.pc.v[v]; return b && b[0] === seat; }); });
    if (safe.length) hs = safe;
    if (lv === 'easy') return { k: 'robber', h: rnd(hs) };
    return { k: 'robber', h: choose(hs, function (i) {
      var x = S.board.hex[i], s = 0;
      G.hex[i].v.forEach(function (v) { var b = S.pc.v[v]; if (!b) return; s += pip(x.num) * b[1] * (lv === 'hard' ? 1 + vp(S, b[0], false) / 4 : 1) + (total(P(S, b[0]).hand) ? 1 : 0); });
      return s + Math.random() * 0.3;
    }, 'hard') };
  }
  function wantTrade(seat, lv) {
    var me = P(S, seat), tr = S.tr;
    if (!has(me.hand, tr.get)) return false;
    if (lv === 'easy') return Math.random() < (total(tr.give) >= total(tr.get) ? 0.65 : 0.25);
    if (lv === 'hard' && vp(S, S.t.cur, false) >= (S.meta.goal || 10) - 2) return false;
    var target = goals(seat)[0], c = target ? target.c : {}, gain = 0, loss = 0;
    RES.forEach(function (r) {
      if (tr.give[r]) gain += tr.give[r] * ((c[r] || 0) > me.hand[r] ? 2 : me.hand[r] === 0 ? 1 : 0.6);
      if (tr.get[r]) loss += tr.get[r] * (me.hand[r] - tr.get[r] < (c[r] || 0) ? 2 : 0.6);
    });
    return gain >= loss * (lv === 'hard' ? 1.2 : 1);
  }
  function decide(pd) {
    var seat = pd.s, me = P(S, seat), lv = LV[me.bot] ? me.bot : 'normal', t = S.t, pr;
    if (pd.k === 'discard') return { k: 'discard', cards: discardPick(me, lv === 'easy') };
    if (pd.k === 'discDone') return { k: 'discDone' };
    if (pd.k === 'answer') return { k: 'answer', yes: wantTrade(seat, lv) };
    pr = prodOf(seat);
    if (t.phase === 'setupS') return { k: 'settle', v: choose(allV().filter(function (v) { return canSettle(S, seat, v, true); }), function (v) { return vScore(v, lv, pr); }, lv) };
    if (t.phase === 'setupR') return { k: 'road', e: choose(G.V[t.lastSet].edges.filter(function (e) { return S.pc.e[e] == null; }), function (e) { return roadScore(seat, e, lv, pr); }, lv) };
    if (t.phase === 'roll') return lv !== 'easy' && !me.playedDev && me.dev.indexOf('K') >= 0 && onMine(seat) ? { k: 'playDev', card: 'K' } : { k: 'roll' };
    if (t.phase === 'robber') return robberMove(seat, lv);
    if (t.phase === 'steal') return { k: 'steal', from: lv === 'easy' ? rnd(t.cands) : t.cands.slice().sort(function (a, b) { return lv === 'hard' ? vp(S, b, false) - vp(S, a, false) : total(P(S, b).hand) - total(P(S, a).hand); })[0] };
    if (t.phase === 'freeRoad') { var es = allE().filter(function (e) { return roadOK(S, seat, e); }); return es.length ? { k: 'road', e: choose(es, function (e) { return roadScore(seat, e, lv, pr); }, lv) } : { k: 'skipFree' }; }
    if (t.phase === 'main') return mainMove(seat, lv);
    return null;
  }

  /* ----- bots: driver (the host's browser plays them; another player takes over if the host is gone) ----- */
  function pending() {
    var t = S.t, n = S.meta.n, i, left = 0;
    if (!t || t.phase === 'over') return null;
    if (t.phase === 'discard') {
      for (i = 0; i < n; i++) { if (P(S, i).disc) { left++; if (isBot(P(S, i))) return { s: i, k: 'discard' }; } }
      return !left && isBot(P(S, t.cur)) ? { s: t.cur, k: 'discDone' } : null;
    }
    if (S.tr && !isBot(P(S, t.cur))) { for (i = 0; i < n; i++) if (i !== t.cur && isBot(P(S, i)) && P(S, i).ans == null) return { s: i, k: 'answer' }; }
    return isBot(P(S, t.cur)) ? { s: t.cur, k: 'turn' } : null;
  }
  var lastSig = '', lastT = Date.now(), took = false;
  function sigNow() { return JSON.stringify([S.t, S.tr, S.pc, SEATS.map(function (i) { var p = S['p' + i]; return p ? [p.hand, p.ans, p.disc, p.dev ? p.dev.length : 0] : 0; })]); }
  function botTick() {
    if (mode !== 'online' || !S || !S.meta || S.meta.status !== 'play' || !S.t || !S.pc || busyN > 0) return;
    var h = host(); if (!h && mySeat < 0) return;
    var sig = sigNow(); if (sig !== lastSig) { lastSig = sig; lastT = Date.now(); }
    var pd = pending(); if (!pd) return;
    var need = h ? (pd.k === 'turn' ? 1500 : 900) : (took ? 4000 : 9000) + mySeat * 1500;
    if (Date.now() - lastT < need) return;
    if (!h) took = true;
    useShape(S.board.shape);
    var before = ser(S), a = null, err = 'x';
    try { a = decide(pd); } catch (e) { a = null; }
    if (a) err = act(S, pd.s, a);
    if (err && pd.k === 'turn') forceStep(S);
    else if (err && pd.k === 'answer') act(S, pd.s, { k: 'answer', yes: false });
    else if (err && pd.k === 'discard') act(S, pd.s, { k: 'discard', cards: discardPick(P(S, pd.s), true) });
    lastSig = sigNow(); lastT = Date.now();
    sync(before); render();
  }
  setInterval(botTick, 400);

  /* ----- friends and wins ----- */
  var fr = null, frOpen = false, F = null, lastUid = null, sentName = '', frBusy = false, wins = {}, winKey = '';
  function isFriend(id) { return !!(fr && fr.friends && fr.friends.some(function (f) { return f.id === id; })); }
  function loadFr(name) {
    if (!au()) { fr = null; return; }
    window.HexAuth.rpc('hex_friends', { p_name: name || null }).then(function (d) { if (d && d.me) { fr = d; render(); drawF(); } }, function () { });
  }
  function frCall(fn, id) {
    if (frBusy || !au()) return; frBusy = true;
    window.HexAuth.rpc(fn, { p_id: id }).then(function (d) { frBusy = false; if (d && d.me) fr = d; toast(fn === 'hex_add_friend' ? 'Friend added.' : 'Friend removed.'); render(); drawF(); }, function (err) { frBusy = false; toast(err && err.message ? err.message : 'That did not work. Try again.'); });
  }
  function syncMe() {
    var u = au(), uid = u ? u.id : null, nm = (S && mode === 'online' && mySeat >= 0 && P(S, mySeat) ? P(S, mySeat).name : '') || '';
    if (uid !== lastUid) { lastUid = uid; fr = null; sentName = nm; if (uid) loadFr(nm || lsGet('hexhold-name')); }
    else if (uid && fr && nm && nm !== sentName) { sentName = nm; loadFr(nm); }
  }
  function loadWins() {
    var ids = SEATS.map(function (i) { return S['p' + i] && S['p' + i].auth; }).filter(okId), key = ids.slice().sort().join(',');
    if (!ids.length || key === winKey || !window.HexAuth) return; winKey = key;
    window.HexAuth.rpc('hex_wins', { p_ids: ids }).then(function (d) { if (d && d.forEach) { d.forEach(function (x) { wins[x.id] = x.wins; }); render(); } }, function () { });
  }
  function winTxt(n) { return n + (n === 1 ? ' win' : ' wins'); }
  function frRow(x, i, btn) { return '<div class="frr' + (x.me ? ' me' : '') + '"><span class="rk">' + (i == null ? '' : i + 1) + '</span><span class="fn">' + esc(x.name) + (x.me ? ' (you)' : '') + '</span><span class="fw">' + (x.wins == null ? '' : winTxt(x.wins)) + '</span>' + (btn || '<span></span>') + '</div>'; }
  function frHTML() {
    var u = au();
    if (!u) return '<h3>Friends</h3><p>Sign in with Google to add friends and see who has the most wins.</p><div class="row"><button class="btn primary" data-hx="login">Sign in</button></div>';
    if (!fr) return '<h3>Friends</h3><p class="note">Loading your friends...</p>';
    var board = [{ id: fr.me.id, name: fr.me.name, wins: fr.me.wins, me: 1 }].concat(fr.friends).sort(function (a, b) { return b.wins - a.wins; });
    var h = '<h3>Friends</h3><h4>Wins board</h4><div class="frl">' + board.map(function (x, i) { return frRow(x, i, x.me ? '' : '<button class="btn small" data-fr="rm" data-id="' + esc(x.id) + '">Remove</button>'); }).join('') + '</div>';
    var here = S && mode === 'online' ? SEATS.map(function (i) { return S['p' + i]; }).filter(function (p) { return p && okId(p.auth) && p.auth !== u.id && !isFriend(p.auth); }) : [];
    if (here.length) h += '<h4>In this room</h4><div class="frl">' + here.map(function (p) { return frRow({ name: p.name, wins: wins[p.auth] }, null, '<button class="btn small primary" data-fr="add" data-id="' + esc(p.auth) + '">Add friend</button>'); }).join('') + '</div>';
    if (fr.incoming && fr.incoming.length) h += '<h4>Added you</h4><div class="frl">' + fr.incoming.map(function (x) { return frRow(x, null, '<button class="btn small primary" data-fr="add" data-id="' + esc(x.id) + '">Add back</button>'); }).join('') + '</div>';
    return h + '<p class="note">To add someone, join the same room while you are both signed in. Wins count in online games with at least two human players.</p>';
  }
  function drawF() {
    if (!frOpen) { if (F) F.hidden = true; return; }
    if (!F) { F = document.createElement('div'); F.id = 'hxf'; F.innerHTML = '<div class="mbox sm" role="dialog" aria-modal="true" aria-label="Friends"><div class="frbody"></div><button class="btn small mx" data-fr="close">Close</button></div>'; }
    if (!F.isConnected) document.body.appendChild(F);
    F.hidden = false; F.querySelector('.frbody').innerHTML = frHTML();
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && frOpen) { frOpen = false; drawF(); } });
  document.addEventListener('change', function (e) { if (e.target && e.target.id === 'botlv' && LV[e.target.value]) { botLv = e.target.value; lsSet('hexhold-botlv', botLv); } });
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    if (F && e.target === F) { frOpen = false; drawF(); return; }
    var b = e.target.closest('[data-bot]');
    if (b && !b.disabled) { if (b.dataset.bot === 'add') addBot(); else rmBot(+b.dataset.s); return; }
    var f = e.target.closest('[data-fr]');
    if (f && !f.disabled) {
      var a = f.dataset.fr, id = f.dataset.id;
      if (a === 'open') { frOpen = true; if (au()) loadFr(); drawF(); }
      else if (a === 'close') { frOpen = false; drawF(); }
      else if (a === 'add' && okId(id)) frCall('hex_add_friend', id);
      else if (a === 'rm' && okId(id)) frCall('hex_remove_friend', id);
      return;
    }
    if (frOpen && e.target.closest('[data-hx]')) { frOpen = false; drawF(); }
  });

  /* ----- page hooks ----- */
  function lobbyRows() {
    var rows = document.querySelectorAll('.players .pl'), seats = SEATS.filter(function (i) { return S['p' + i]; }), h = host(), u = au(), r;
    for (r = 0; r < rows.length && r < seats.length; r++) {
      var p = S['p' + seats[r]], note = rows[r].querySelector('.note'), html; if (!note) continue;
      if (p.bot) html = '<span>' + (LV[p.bot] || 'Normal') + ' bot</span>' + (h ? '<button class="btn small" data-bot="rm" data-s="' + seats[r] + '">Remove</button>' : '');
      else {
        html = note.textContent ? '<span>' + esc(note.textContent) + '</span>' : '';
        if (okId(p.auth) && wins[p.auth] != null) html += '<span title="Online wins">' + winTxt(wins[p.auth]) + '</span>';
        if (u && okId(p.auth) && p.auth !== u.id) html += isFriend(p.auth) ? '<span class="tag">Friend</span>' : '<button class="btn small" data-fr="add" data-id="' + esc(p.auth) + '">Add friend</button>';
      }
      note.innerHTML = html;
    }
    var pl = document.querySelector('.players');
    if (h && seats.length < 6 && pl && pl.insertAdjacentHTML) pl.insertAdjacentHTML('afterend', '<div class="row botrow"><select id="botlv" aria-label="Bot difficulty">' + Object.keys(LV).map(function (k) { return '<option value="' + k + '"' + (k === botLv ? ' selected' : '') + '>' + LV[k] + ' bot</option>'; }).join('') + '</select><button class="btn" data-bot="add">Add bot</button></div>');
  }
  function hiddenPoints() {
    if (mode !== 'online' || mySeat < 0 || !S.t || S.t.phase === 'over') return;
    var me = P(S, mySeat), n = me.dev.concat(me.newDev).filter(function (c) { return c === 'V'; }).length; if (!n) return;
    var rows = document.querySelectorAll('.players .pl'), el = rows[mySeat] && rows[mySeat].querySelector('.vp'), sm = el && el.querySelector('small');
    if (sm && sm.insertAdjacentHTML) sm.insertAdjacentHTML('beforebegin', '<em class="hv" title="Your real total with your hidden victory point cards. Only you can see this.">(' + vp(S, mySeat, true) + ')</em>');
  }
  var _r7 = render;
  render = function () {
    _r7();
    try {
      syncMe();
      var bar = document.querySelector('#roomBar');
      if (bar && bar.insertAdjacentHTML) bar.insertAdjacentHTML('beforeend', ' <button class="btn small" data-fr="open">Friends' + (fr && fr.incoming && fr.incoming.length ? ' (' + fr.incoming.length + ')' : '') + '</button>');
      if (mode === 'online' && S && S.meta) {
        if (S.meta.status === 'lobby') { loadWins(); lobbyRows(); }
        else if (S.meta.status === 'play') hiddenPoints();
      }
    } catch (e) { }
  };
  render();
})();
