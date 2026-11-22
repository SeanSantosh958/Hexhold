/* Hexhold extras 9: pictures on build buttons and costs */
(function () {
  var css = '.cost{display:inline-flex;gap:3px;align-items:center;flex-wrap:nowrap}.ci{display:inline-flex;align-items:center;gap:1px;padding:1px 4px 1px 1px;border-radius:6px;font-style:normal;font-size:12px;font-weight:800;color:#fff;line-height:1;text-shadow:0 1px 1px rgba(0,0,0,.5);box-shadow:inset 0 -2px 0 rgba(0,0,0,.2)}.ci.one{padding-right:1px}.ci svg{width:18px;height:18px;fill:rgba(255,255,255,.95)}.ci svg .d{fill:rgba(0,0,0,.34)}'
    + '.pi{width:20px;height:20px;flex:none;fill:currentColor}.pi .h{fill-rule:evenodd}.btn:disabled .ci{filter:grayscale(.6)}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var IC = {
    wood: '<path d="M20 4L28.5 15H24L31 25.5H9L16 15H11.5Z"/><path class="d" d="M17.5 25.5H22.5V34H17.5Z"/>',
    brick: '<path d="M4 8H19V15H4ZM21 8H36V15H21ZM4 17H11V24H4ZM13 17H27V24H13ZM29 17H36V24H29ZM4 26H19V33H4ZM21 26H36V33H21Z"/>',
    sheep: '<path class="d" d="M12 26H15.5V34H12ZM23 26H26.5V34H23Z"/><circle cx="12" cy="20" r="6.5"/><circle cx="19" cy="15.5" r="7.5"/><circle cx="26" cy="19" r="6.5"/><circle cx="19" cy="23" r="7.5"/><circle cx="12" cy="24" r="5"/><circle cx="26" cy="24" r="5"/><ellipse class="d" cx="32.5" cy="17" rx="4.5" ry="5.5"/>',
    wheat: '<path d="M19 13H21V36H19Z"/><ellipse cx="20" cy="7" rx="2.8" ry="5"/><ellipse cx="15.5" cy="13" rx="2.8" ry="5.2" transform="rotate(-32 15.5 13)"/><ellipse cx="24.5" cy="13" rx="2.8" ry="5.2" transform="rotate(32 24.5 13)"/><ellipse cx="15.5" cy="20" rx="2.8" ry="5.2" transform="rotate(-32 15.5 20)"/><ellipse cx="24.5" cy="20" rx="2.8" ry="5.2" transform="rotate(32 24.5 20)"/><ellipse cx="15.5" cy="27" rx="2.8" ry="5.2" transform="rotate(-32 15.5 27)"/><ellipse cx="24.5" cy="27" rx="2.8" ry="5.2" transform="rotate(32 24.5 27)"/>',
    ore: '<path d="M4 33L11 19L16 22L23 8L36 33Z"/><path class="d" d="M23 8L20.5 19L26 23L36 33L29.5 20Z"/><path class="d" d="M11 19L9 27L16 22Z"/>'
  };
  var PI = {
    road: '<path d="M3 17.5L17.5 3L21 6.5L6.5 21Z"/>',
    settle: '<path d="M4 21V11L12 4L20 11V21Z"/>',
    city: '<path d="M2 21V11H9V6.5L14.5 2.5L20 6.5V21Z"/>',
    dev: '<path class="h" d="M5 2H19V22H5ZM7 4V20H17V4Z"/><path d="M12 7L13.4 10.4L17 10.8L14.3 13.2L15.1 16.8L12 14.9L8.9 16.8L9.7 13.2L7 10.8L10.6 10.4Z"/>'
  };
  function pic(k) { return '<svg class="pi" viewBox="0 0 24 24" aria-hidden="true">' + PI[k] + '</svg>'; }
  function costPics() {
    var cs = document.querySelectorAll('.cost'), i;
    for (i = 0; i < cs.length; i++) {
      var c = cs[i], n = {};
      if (c.getAttribute('data-pic')) continue;
      RES.forEach(function (r) { n[r] = c.querySelectorAll('.bg-' + r).length; });
      c.innerHTML = RES.filter(function (r) { return n[r] > 0; }).map(function (r) {
        return '<i class="ci bg-' + r + (n[r] > 1 ? '' : ' one') + '" title="' + n[r] + ' ' + r + '"><svg viewBox="0 0 40 40" aria-hidden="true">' + IC[r] + '</svg>' + (n[r] > 1 ? n[r] : '') + '</i>';
      }).join('');
      c.setAttribute('data-pic', '1');
      c.setAttribute('aria-label', RES.filter(function (r) { return n[r] > 0; }).map(function (r) { return n[r] + ' ' + r; }).join(', '));
    }
    var bs = document.querySelectorAll('[data-do="build"], [data-do="buyDev"]');
    for (i = 0; i < bs.length; i++) {
      var b = bs[i], k = b.getAttribute('data-do') === 'buyDev' ? 'dev' : b.getAttribute('data-x');
      if (PI[k] && !b.querySelector('.pi') && b.insertAdjacentHTML) b.insertAdjacentHTML('afterbegin', pic(k));
    }
  }
  var _r9 = render;
  render = function () { _r9(); try { costPics(); } catch (e) { } };
  document.addEventListener('toggle', function () { try { costPics(); } catch (e) { } }, true);
  render();
})();
