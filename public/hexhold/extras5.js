/* Hexhold extras 5: visual polish and longer, smoother animations */
(function () {
  var css = '.card{background:linear-gradient(180deg,rgba(27,60,89,.9),rgba(14,36,56,.92));box-shadow:0 12px 32px rgba(0,0,0,.34),inset 0 1px 0 rgba(255,255,255,.08)}*{scrollbar-color:#2a4a66 transparent}'
    + '.btn{transition:transform .28s cubic-bezier(.2,.8,.2,1),box-shadow .3s ease,border-color .3s ease,background-color .3s ease,opacity .3s ease}.btn:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 8px 18px rgba(0,0,0,.32)}.btn:active:not(:disabled){transform:translateY(1px) scale(.98)}'
    + '.rc,.skb,.sw,.item,.dcard,.stk{transition:transform .3s cubic-bezier(.2,.8,.2,1),box-shadow .3s ease,border-color .3s ease,opacity .3s ease}.rc.pick:hover:not(:disabled),.skb:hover,.item:hover,.dcard:hover{transform:translateY(-3px)}.sw:hover:not(:disabled){transform:scale(1.12)}.field input,.field select,.nick,.joinrow input{transition:border-color .3s ease,box-shadow .3s ease}.field input:focus,.field select:focus,.nick:focus,.joinrow input:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 4px rgba(244,185,66,.2)}'
    + '.hotv,.hote,.hoth{transition:fill .3s ease,stroke .3s ease,fill-opacity .3s ease}.wm b{background:linear-gradient(100deg,#f4b942 25%,#fff3c9 45%,#f4b942 65%);background-size:240% 100%;-webkit-background-clip:text;background-clip:text;color:transparent}.layout .sea svg{position:relative}.layout .sea::before{content:"";position:absolute;inset:4%;border-radius:50%;background:radial-gradient(closest-side,rgba(130,215,245,.24),transparent);pointer-events:none}'
    + '.pop2{display:inline-block}.lognew{border-radius:6px}.cf{position:fixed;top:-24px;width:10px;height:16px;border-radius:2px;z-index:58;pointer-events:none}'
    + '@media (prefers-reduced-motion:no-preference){body::before{inset:0 -160px 0 0;animation:hxwav 18s linear infinite}.layout .sea::before{animation:hxhalo 7s ease-in-out infinite}.wm b{animation:hxshim 6s ease-in-out infinite}.hm .logo{animation:hxfloat 6s ease-in-out infinite}.btn.play:not(:disabled):not(.spin){animation:hxbreath 3.4s ease-in-out infinite}.hdeco{animation:hxdeco 1.8s cubic-bezier(.2,.8,.2,1) both}.hdeco svg{animation:hxdrift 26s ease-in-out infinite alternate}'
    + '#view.scr>.hm>*,#view.scr>.home>.col>*,#view.scr>.layout>.col>*,#view.scr>.inl,#view.scr>.card{animation:hxrise .8s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc((var(--i,0) + var(--c,0))*85ms - var(--el,0ms))}#view.scr .col:nth-child(2){--c:2}#view.scr .col:nth-child(3){--c:4}#view.scr>*>:nth-child(2),#view.scr .col>:nth-child(2){--i:1}#view.scr>*>:nth-child(3),#view.scr .col>:nth-child(3){--i:2}#view.scr>*>:nth-child(4),#view.scr .col>:nth-child(4){--i:3}#view.scr>*>:nth-child(5),#view.scr .col>:nth-child(5){--i:4}#view.scr>*>:nth-child(6),#view.scr .col>:nth-child(6){--i:5}#view.scr>*>:nth-child(7){--i:6}#view.scr>*>:nth-child(8){--i:7}'
    + '.drop>path{transform-box:fill-box;transform-origin:50% 100%;animation:hxdrop .9s cubic-bezier(.2,.9,.3,1) var(--ad,0ms) both}.draw{stroke-dasharray:60;animation:hxdraw .85s ease-out var(--ad,0ms) both}.turnbar.tbin{animation:hxtb .8s cubic-bezier(.2,.8,.2,1) var(--ad,0ms) both}.turnbar.me.tbin{animation:hxtb .8s cubic-bezier(.2,.8,.2,1) var(--ad,0ms) both,glow 1.5s ease-in-out .8s infinite}.roll2{animation:tumble .95s cubic-bezier(.2,.9,.3,1) var(--ad,0ms) both}.pop2{animation:hxpop .85s cubic-bezier(.2,.8,.2,1) var(--ad,0ms) both}.lognew{animation:hxlog 1.6s ease-out var(--ad,0ms) both}.rowin{animation:hxrow .8s cubic-bezier(.2,.8,.2,1) var(--ad,0ms) both}.mpop{animation:hxmpop .5s cubic-bezier(.2,.9,.3,1.1) var(--ad,0ms) both}#hxm:not([hidden]),#hxload:not([hidden]){animation:hxfade .4s ease both}#toast:not([hidden]){animation:hxtoast .5s cubic-bezier(.2,.9,.3,1.15) both}}'
    + '@keyframes hxwav{to{transform:translateX(-160px)}}@keyframes hxhalo{50%{transform:scale(1.09);opacity:.55}}@keyframes hxshim{0%,100%{background-position:100% 0}50%{background-position:0 0}}@keyframes hxfloat{50%{transform:translateY(-9px)}}@keyframes hxbreath{50%{box-shadow:0 14px 44px rgba(244,185,66,.5),inset 0 -5px 0 rgba(0,0,0,.18)}}@keyframes hxdeco{from{opacity:0;transform:translateY(60px)}to{opacity:.34;transform:none}}@keyframes hxdrift{from{transform:translateX(-22px)}to{transform:translateX(22px)}}@keyframes hxrise{from{opacity:0;transform:translateY(24px) scale(.985)}to{opacity:1;transform:none}}@keyframes hxdrop{0%{opacity:0;transform:translateY(-28px) scale(.55)}60%{opacity:1;transform:translateY(2px) scale(1.14)}100%{opacity:1;transform:none}}@keyframes hxdraw{from{stroke-dashoffset:60}to{stroke-dashoffset:0}}@keyframes hxtb{from{opacity:0;transform:translateY(-16px) scale(.98)}to{opacity:1;transform:none}}@keyframes hxpop{0%{transform:scale(1)}35%{transform:scale(1.5)}100%{transform:scale(1)}}@keyframes hxlog{from{background:rgba(244,185,66,.4)}to{background:rgba(244,185,66,0)}}@keyframes hxrow{from{opacity:0;transform:translateX(26px)}to{opacity:1;transform:none}}@keyframes hxmpop{from{opacity:0;transform:translateY(20px) scale(.95)}to{opacity:1;transform:none}}@keyframes hxfade{from{opacity:0}to{opacity:1}}@keyframes hxtoast{from{opacity:0;transform:translate(-50%,18px)}to{opacity:1;transform:translate(-50%,0)}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* card flights last longer */
  var _an = window.Element && Element.prototype.animate;
  if (_an) Element.prototype.animate = function (k, o) { if (this.className === 'fly' && o && o.duration) { o.duration = Math.round(o.duration * 1.5); o.delay = Math.round((o.delay || 0) * 1.4); } return _an.call(this, k, o); };

  var an = {}, prev = null, scrT = 0, robFrom = -1;
  function A(el, cls, key, dur) {
    var t = an[key]; if (!t || !el || !el.classList) return;
    var e = Date.now() - t; if (e >= dur) { delete an[key]; return; }
    el.classList.add(cls); el.style.setProperty('--ad', (-e) + 'ms');
  }
  function kindOf() { return !mode ? 'home' : (!S || !S.meta) ? 'join' : S.meta.status; }
  function snap() {
    var o = { kind: kindOf(), room: code + ':' + mode }, i;
    if (o.kind === 'play' && S.t && S.pc) {
      o.v = {}; for (var k in S.pc.v) o.v[k] = S.pc.v[k][1];
      o.e = {}; for (var j in S.pc.e) o.e[j] = 1;
      o.rob = S.t.robber; o.turn = S.t.turnN + ':' + S.t.cur; o.roll = S.t.rollN; o.over = S.t.phase === 'over';
      o.log = S.lg[S.lg.length - 1] + '|' + S.lg.length + '|' + S.t.rollN + '|' + S.t.turnN;
      o.vp = []; for (i = 0; i < S.meta.n; i++) o.vp.push(vp(S, i, false));
      o.vs = viewSeat(); o.hand = o.vs >= 0 && P(S, o.vs) ? Object.assign({}, P(S, o.vs).hand) : null;
    }
    if (o.kind === 'lobby') { o.u = {}; SEATS.forEach(function (s) { if (S['p' + s]) o.u[S['p' + s].uid] = 1; }); }
    return o;
  }
  function confetti() {
    if (RM || !_an) return;
    for (var i = 0; i < 80; i++) {
      var d = document.createElement('div'); d.className = 'cf'; d.style.left = (Math.random() * 100) + 'vw'; d.style.background = PAL[i % 8];
      document.body.appendChild(d);
      var a = _an.call(d, [{ transform: 'translateY(0) rotate(0deg)', opacity: 1 }, { transform: 'translate(' + (Math.random() * 160 - 80) + 'px,' + (window.innerHeight + 60) + 'px) rotate(' + (Math.random() * 900 - 450) + 'deg)', opacity: .9 }], { duration: 2600 + Math.random() * 2200, delay: Math.random() * 900, easing: 'cubic-bezier(.3,.2,.6,1)' });
      a.onfinish = (function (x) { return function () { x.remove(); }; })(d);
    }
  }
  function diff(p, c) {
    var now = Date.now(), k;
    if (!p || p.kind !== c.kind) scrT = now;
    if (!p || p.room !== c.room) return;
    if (c.kind === 'play' && p.kind === 'play' && p.v && c.v) {
      for (k in c.v) if (p.v[k] !== c.v[k]) an['v' + k] = now;
      for (k in c.e) if (!p.e[k]) an['e' + k] = now;
      if (p.rob !== c.rob) { an.rob = now; robFrom = p.rob; }
      if (p.turn !== c.turn) an.tb = now;
      if (p.roll !== c.roll) an.dice = now;
      if (p.log !== c.log) an.log = now;
      for (var i = 0; i < c.vp.length; i++) if (p.vp[i] !== c.vp[i]) an['vp' + i] = now;
      if (p.hand && c.hand && p.vs === c.vs) RES.forEach(function (r) { if (p.hand[r] !== c.hand[r]) an['h' + r] = now; });
      if (c.over && !p.over) confetti();
    }
    if (c.kind === 'lobby' && p.kind === 'lobby' && p.u) for (k in c.u) if (!p.u[k]) an['lr' + k] = now;
  }
  function apply(c) {
    var view = document.querySelector('#view'); if (!view || !view.querySelectorAll || !view.classList) return;
    var now = Date.now(), i;
    if (scrT) {
      var el = now - scrT;
      if (el < 1900) { view.classList.add('scr'); view.style.setProperty('--el', el + 'ms'); } else { view.classList.remove('scr'); scrT = 0; }
    }
    if (c.kind === 'play' && c.v) {
      var gs = view.querySelectorAll('.sea svg>g:not([class])'), vk = Object.keys(S.pc.v);
      for (i = 0; i < gs.length && i < vk.length; i++) A(gs[i], 'drop', 'v' + vk[i], 900);
      var rs = view.querySelectorAll('.sea svg>line.road'), bs = view.querySelectorAll('.sea svg>line.roadbg'), ek = Object.keys(S.pc.e);
      for (i = 0; i < rs.length && i < ek.length; i++) { A(rs[i], 'draw', 'e' + ek[i], 850); A(bs[i], 'draw', 'e' + ek[i], 850); }
      if (an.rob) {
        var e = now - an.rob, rb = view.querySelector('.sea svg g.robber'), h0 = G.hex[robFrom], h1 = G.hex[S.t.robber];
        if (e >= 1100 || RM) delete an.rob;
        else if (rb && _an && h0 && h1) { var ra = _an.call(rb, [{ transform: 'translate(' + (h0.x - h1.x).toFixed(1) + 'px,' + (h0.y - h1.y).toFixed(1) + 'px)' }, { transform: 'translate(0px,-16px)', offset: .78 }, { transform: 'translate(0px,0px)' }], { duration: 1100, easing: 'cubic-bezier(.4,0,.2,1)' }); ra.currentTime = e; }
      }
      A(view.querySelector('.turnbar'), 'tbin', 'tb', 800);
      var dc = view.querySelectorAll('.dicebox .die'); for (i = 0; i < dc.length; i++) A(dc[i], 'roll2', 'dice', 950);
      A(view.querySelector('.dicebox .sum'), 'pop2', 'dice', 950);
      var rows = view.querySelectorAll('.players .pl');
      for (i = 0; i < rows.length; i++) A(rows[i].querySelector('.vp'), 'pop2', 'vp' + i, 850);
      A(view.querySelector('.log>div'), 'lognew', 'log', 1600);
      var hc = Array.prototype.slice.call(view.querySelectorAll('.layout .card')).filter(function (x) { var h = x.querySelector('h3'); return h && h.textContent.indexOf(' points') > 0; })[0];
      if (hc) { var cells = hc.querySelectorAll('.hand .rc'); RES.forEach(function (r, n) { if (cells[n]) A(cells[n].querySelector('b'), 'pop2', 'h' + r, 850); }); }
    }
    if (c.kind === 'lobby' && c.u) {
      var lr = view.querySelectorAll('.players .pl'), seats = SEATS.filter(function (s) { return S['p' + s]; });
      for (i = 0; i < lr.length && i < seats.length; i++) A(lr[i], 'rowin', 'lr' + S['p' + seats[i]].uid, 800);
    }
  }
  var _r5 = render;
  render = function () {
    _r5();
    try {
      var c = snap(); diff(prev, c); prev = c; apply(c);
      if (scrT) setTimeout(function () { var v = document.querySelector('#view'); if (v && v.classList && scrT && Date.now() - scrT >= 1900) { v.classList.remove('scr'); scrT = 0; } }, 1950);
    } catch (e) { }
  };

  /* modal pop only when it opens, not when its contents refresh */
  if (window.MutationObserver && document.body && document.body.nodeType === 1) {
    var wasOpen = false;
    new MutationObserver(function () {
      var m = document.getElementById('hxm'), open = !!(m && !m.hidden);
      if (open && !wasOpen) an.modal = Date.now();
      wasOpen = open;
      if (open) A(m.querySelector('.mbox'), 'mpop', 'modal', 500);
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
  }
  render();
})();
