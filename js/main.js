/* Chandru K portfolio - plain JavaScript */
(function () {
  'use strict';
  var d = document, root = d.documentElement, body = d.body;
  root.classList.remove('no-js');
  var rm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (rm) body.classList.add('rm');
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || d).querySelectorAll(s)); };

  /* theme */
  try { var saved = localStorage.getItem('theme'); if (saved) root.setAttribute('data-theme', saved); } catch (e) {}
  var tbtn = $('.theme');
  if (tbtn) tbtn.addEventListener('click', function () {
    var n = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', n);
    try { localStorage.setItem('theme', n); } catch (e) {}
  });

  /* icons */
  var I = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', up: '<path d="M12 19V5M6 11l6-6 6 6"/>', ext: '<path d="M7 17L17 7M8 7h9v9"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>', phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    chat: '<path d="M4 20l1.4-4.2A8 8 0 1 1 8.4 18.8z"/><path d="M9 9.5c.5 2 2.5 4 5 5l1.2-1.2-2-1-.8.8c-.8-.4-1.6-1.2-2-2l.8-.8-1-2z"/>',
    pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>', code: '<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>', mega: '<path d="M3 11v3a1 1 0 0 0 1 1h3l8 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M18 9a4 4 0 0 1 0 6"/>',
    check: '<path d="M5 12l5 5 9-10"/>', file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
    play: '<path d="M7 4l13 8-13 8z"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', gh: '<path d="M9 19c-4 1.5-4-2-6-2m12 4v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.700 5.700 5.500 6-.6.6-.6 1.200-.5 2V21"/>'
  };
  var sp = '<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true">';
  for (var k in I) sp += '<symbol id="i-' + k + '" viewBox="0 0 24 24">' + I[k] + '</symbol>';
  body.insertAdjacentHTML('afterbegin', sp + '</svg>');

  /* nav */
  var burger = $('.burger'), links = $('.links');
  if (burger) burger.addEventListener('click', function () { var o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o ? 'true' : 'false'); });
  $$('.links a').forEach(function (a) { a.addEventListener('click', function () { links.classList.remove('open'); burger && burger.setAttribute('aria-expanded', 'false'); }); });

  /* intro (staggered) + reveal */
  function runIntro() { $$('.intro').forEach(function (e, i) { if (rm) return e.classList.add('in'); setTimeout(function () { e.classList.add('in'); }, 200 + i * 160); }); }
  if (d.readyState === 'complete') runIntro(); else window.addEventListener('load', runIntro);
  $$('[data-stagger]').forEach(function (p) { $$(':scope > .reveal', p).forEach(function (c, i) { c.style.setProperty('--d', (i * 100) + 'ms'); }); });
  var rv = $$('.reveal');
  if (rm || !('IntersectionObserver' in window)) rv.forEach(function (e) { e.classList.add('in'); });
  else { var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { threshold: .15 }); rv.forEach(function (e) { io.observe(e); }); }

  /* rotating role (starts after a delay) */
  var role = $('.role');
  if (role) {
    var roles = ['UI/UX Designer', 'Digital Marketer', 'Frontend Developer', 'SEO Analyst'], ri = 0, ci = 0, del = false;
    if (rm) role.textContent = roles[0];
    else setTimeout(function tick() {
      var w = roles[ri];
      ci += del ? -1 : 1; role.textContent = w.slice(0, ci);
      var t = del ? 40 : 85;
      if (!del && ci === w.length) { del = true; t = 1500; }
      else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; t = 350; }
      setTimeout(tick, t);
    }, 1400);
  }

  /* word-by-word highlight on scroll */
  var big = $('.big');
  if (big) {
    var txt = big.textContent.trim().split(/\s+/); big.innerHTML = txt.map(function (w) { return '<span class="w">' + w + '</span>'; }).join(' ');
    var words = $$('.w', big);
    if (rm) words.forEach(function (w) { w.classList.add('on'); });
  }

  /* scroll handlers */
  var prog = $('.prog'), top = $('.top'), proc = $('.proc'), steps = $$('.step'), par = $$('[data-speed]'), secs = $$('main section[id]'), nl = $$('.links a[href^="#"]');
  var tick = false;
  function update() {
    tick = false;
    var y = window.pageYOffset, vh = innerHeight, h = root.scrollHeight - vh;
    if (prog) prog.style.width = (h > 0 ? y / h * 100 : 0) + '%';
    if (top) top.classList.toggle('show', y > 700);
    var cur = '';
    secs.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top < vh * .4 && r.bottom > vh * .4) cur = s.id; });
    nl.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + cur); });
    if (rm) return;
    par.forEach(function (el) { var r = el.parentElement.getBoundingClientRect(); if (r.bottom < -200 || r.top > vh + 200) return; el.style.transform = 'translate3d(0,' + ((r.top + r.height / 2 - vh / 2) * parseFloat(el.getAttribute('data-speed'))).toFixed(1) + 'px,0)'; });
    if (big) { var br = big.getBoundingClientRect(), p = Math.min(1, Math.max(0, (vh * .85 - br.top) / (br.height + vh * .4))); var n = Math.round(p * words.length); words.forEach(function (w, i) { w.classList.toggle('on', i < n); }); }
    if (proc) { var pr = proc.getBoundingClientRect(), q = Math.min(1, Math.max(0, (vh * .75 - pr.top) / (pr.height + 20))); proc.style.setProperty('--p', q.toFixed(3)); steps.forEach(function (s, i) { s.classList.toggle('on', q >= i / steps.length + .02); }); }
  }
  function onScroll() { if (!tick) { tick = true; requestAnimationFrame(update); } }
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); update();
  if (top) top.addEventListener('click', function () { scrollTo({ top: 0, behavior: rm ? 'auto' : 'smooth' }); });

  /* ripple */
  d.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.btn'); if (!b || rm) return;
    var r = b.getBoundingClientRect(), s = Math.max(r.width, r.height) / 2, sp2 = d.createElement('span');
    sp2.className = 'rip'; sp2.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + (e.clientX - r.left - s / 2) + 'px;top:' + (e.clientY - r.top - s / 2) + 'px';
    b.appendChild(sp2); setTimeout(function () { sp2.remove(); }, 650);
  });

  /* glow follows mouse on cards */
  $$('.svc').forEach(function (c) { c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); }); });

  /* custom cursor (mouse only) */
  var cur = $('.cur');
  if (cur && !rm && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    addEventListener('pointermove', function (e) { cur.style.opacity = 1; cur.style.left = e.clientX + 'px'; cur.style.top = e.clientY + 'px'; });
    d.addEventListener('pointerover', function (e) { var t = e.target.closest && e.target.closest('.proj'); cur.classList.toggle('big', !!t); cur.textContent = t ? 'View' : ''; });
  }

  /* project filter */
  $$('.fbtn').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.fbtn').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      var f = b.getAttribute('data-f');
      $$('.proj').forEach(function (p) { var show = f === 'all' || (p.getAttribute('data-cat') || '').split(' ').indexOf(f) > -1; p.classList.toggle('hide', !show); });
    });
  });

  /* modal: live site or Figma prototype */
  var modal = $('.modal'), frame = $('.modal iframe'), mt = $('.mhead b'), ml = $('.mhead a'), last;
  function openM(btn) {
    last = btn; var kind = btn.getAttribute('data-kind'), url = btn.getAttribute('data-url');
    mt.textContent = btn.getAttribute('data-title'); ml.href = url;
    frame.src = kind === 'figma' ? 'https://www.figma.com/embed?embed_host=share&url=' + encodeURIComponent(url) : url;
    modal.classList.add('open'); modal.removeAttribute('aria-hidden'); $('.mclose').focus();
  }
  function closeM() { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); frame.src = 'about:blank'; if (last) last.focus(); }
  $$('[data-open]').forEach(function (b) { b.addEventListener('click', function () { openM(b); }); });
  if (modal) { $('.mclose').addEventListener('click', closeM); modal.addEventListener('click', function (e) { if (e.target === modal) closeM(); }); d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('open')) closeM(); }); }

  /* contact form -> email */
  var form = $('[data-form]');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = new FormData(form), n = String(f.get('name') || '').trim(), m = String(f.get('email') || '').trim(), msg = String(f.get('message') || '').trim();
    $('[data-e=name]').textContent = n.length < 2 ? 'Enter your name.' : '';
    $('[data-e=msg]').textContent = msg.length < 5 ? 'Write a short message.' : '';
    if (n.length < 2 || msg.length < 5 || f.get('website')) return;
    location.href = 'mailto:chandrujeeva118@gmail.com?subject=' + encodeURIComponent('Portfolio enquiry from ' + n) + '&body=' + encodeURIComponent(msg + '\n\nFrom: ' + n + (m ? ' (' + m + ')' : ''));
  });
  $$('[data-year]').forEach(function (e) { e.textContent = new Date().getFullYear(); });
})();
