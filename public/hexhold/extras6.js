/* Hexhold extras 6: one-screen room page, map change animation */
(function () {
  var css = '@media (min-width:1100px){body.inlobby{height:100dvh;overflow:hidden;padding-block:10px}body.inlobby .hxroot,body.inlobby .wrap{height:100%}body.inlobby .wrap{max-width:1560px}body.inlobby #view{flex:1;min-height:0}body.inlobby .home.l3{height:100%;grid-template-columns:340px minmax(0,1fr) 340px;grid-template-rows:minmax(0,1fr);align-items:stretch;gap:14px}body.inlobby .l3>.col{min-height:0}body.inlobby .l3>.colA,body.inlobby .l3>.colC{overflow-y:auto;scrollbar-width:thin;padding-right:4px}body.inlobby .l3>.colA>*,body.inlobby .l3>.colC>*{flex:none}body.inlobby .l3>.colB>.sea{flex:1;min-height:0}body.inlobby .l3>.colB>.sea svg{max-height:none;height:100%}body.inlobby .l3>.colB>*{flex:none}body.inlobby .l3>.colB>.sea{flex:1 1 0}body.inlobby .hero h2{font-size:clamp(26px,3vw,36px)}body.inlobby .hero p{margin-top:4px}body.inlobby .mapc{flex-direction:row;flex-wrap:wrap;align-items:flex-end;gap:10px 14px;padding:12px 14px}body.inlobby .mapc .field{flex:1 1 180px}body.inlobby .mapc .note{flex:1 1 100%;order:3}body.inlobby .l3 .card{gap:8px}body.inlobby .l3 .skb{padding:5px 2px}body.inlobby .l3 .skb svg{width:38px;height:34px}}'
    + '@media (prefers-reduced-motion:no-preference){.mapin>*:not(defs){transform-box:fill-box;transform-origin:center;animation:hxmap .75s cubic-bezier(.2,.9,.3,1.1) both;animation-delay:calc(var(--d,0ms) + var(--ad,0ms))}}@keyframes hxmap{from{opacity:0;transform:scale(.25) rotate(-30deg)}60%{opacity:1}to{opacity:1;transform:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var sig = null, sigRoom = null, mapT = 0;

  function lobby3() {
    var home = document.querySelector('.home');
    if (!home || !home.children || home.children.length !== 2 || !(window.innerWidth >= 1100)) return false;
    var b = home.children[0], c = home.children[1], cards = Array.prototype.slice.call(c.children), seat = null, set = null;
    cards.forEach(function (x) { if (x.querySelector && x.querySelector('#lname')) seat = x; else if (x.querySelector && x.querySelector('#shape')) set = x; });
    var a = document.createElement('div'); a.className = 'col colA'; b.classList.add('colB'); c.classList.add('colC'); home.classList.add('l3');
    if (seat) a.appendChild(seat);
    home.insertBefore(a, b);
    if (set) {
      var sh = set.querySelector('label[for="shape"]'), rr = set.querySelector('[data-do="reroll"]'), note = sh ? sh.nextElementSibling : null;
      if (sh && rr) {
        var m = document.createElement('div'); m.className = 'card mapc';
        m.appendChild(sh); m.appendChild(rr.parentNode); if (note && note.classList && note.classList.contains('note')) m.appendChild(note);
        b.appendChild(m);
      }
    }
    return true;
  }
  function mapAnim() {
    var e = Date.now() - mapT; if (!mapT || e > 1700 || RM) { mapT = 0; return; }
    var svg = document.querySelector('.home .sea svg'); if (!svg || !svg.getBBox || !svg.classList) return;
    var vb = (svg.getAttribute('viewBox') || '0 0 0 0').split(' '), cx = +vb[0] + vb[2] / 2, cy = +vb[1] + vb[3] / 2, kids = svg.children;
    for (var i = 0; i < kids.length; i++) {
      var k = kids[i]; if (k.tagName === 'defs') continue;
      var bb; try { bb = k.getBBox(); } catch (err) { continue; }
      var d = Math.hypot(bb.x + bb.width / 2 - cx, bb.y + bb.height / 2 - cy) * 1.7, late = k.tagName === 'circle' || k.tagName === 'text' || k.tagName === 'g';
      k.style.setProperty('--d', Math.round(d + (late ? 220 : 0)) + 'ms');
    }
    svg.style.setProperty('--ad', (-e) + 'ms'); svg.classList.add('mapin');
  }
  var _r6 = render;
  render = function () {
    var oa = document.querySelector('.l3>.colA'), oc = document.querySelector('.l3>.colC'), sa = oa ? oa.scrollTop : 0, sc = oc ? oc.scrollTop : 0;
    _r6();
    var inL = !!(mode && S && S.meta && S.meta.status === 'lobby' && S.board), wide = false;
    try {
      if (inL) {
        var s = S.board.shape + '|' + S.board.hex.map(function (h) { return h.res.charAt(0) + h.num; }).join(''), room = code + ':' + mode;
        if (sig && sigRoom === room && sig !== s) mapT = Date.now();
        sig = s; sigRoom = room;
        wide = lobby3(); mapAnim();
        var na = document.querySelector('.l3>.colA'), nc = document.querySelector('.l3>.colC'); if (na && sa) na.scrollTop = sa; if (nc && sc) nc.scrollTop = sc;
      } else { sig = null; mapT = 0; }
    } catch (e) { }
    if (document.body.classList) document.body.classList.toggle('inlobby', inL && wide);
  };
  var rz = null;
  window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (mode && S && S.meta && S.meta.status === 'lobby') render(); }, 200); });
  render();
})();
