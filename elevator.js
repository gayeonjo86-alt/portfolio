// Elevator concept: typed cover title, floor indicator, About blanks and the work index.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = ms => new Promise(r => setTimeout(r, ms));

  /* ---------- Cover title: "(Portfolio)" typed with a block cursor ---------- */
  const title = document.querySelector('.cover-title');

  async function typeTitle() {
    if (!title) return;
    title.setAttribute('aria-label', '(Portfolio)');
    const span = title.querySelector('span');
    span.setAttribute('aria-hidden', 'true');
    if (reduce) return;
    span.innerHTML = '(<span class="type-text"></span><span class="type-cursor"></span>)';
    const text = span.querySelector('.type-text'), cur = span.querySelector('.type-cursor');
    const blink = (ms, period = 900) => cur.animate([{ opacity: 1 }, { opacity: 1, offset: .45 }, { opacity: 0, offset: .55 }, { opacity: 0 }], { duration: period, iterations: ms / period, easing: 'ease-in-out' }).finished;
    await blink(1800);
    for (const ch of 'Portfolio') { text.textContent += ch; await wait(110 + Math.random() * 90); }
    await wait(500);
    await blink(2700);
    await cur.animate([{ opacity: 1, width: '.6em', marginLeft: '.03em' }, { opacity: 0, width: '0em', marginLeft: '0em' }], { duration: 600, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' }).finished;
    cur.remove();
  }
  const intro = document.querySelector('.portfolio-intro');
  if (intro && !intro.hidden) {
    const mo = new MutationObserver(() => { if (intro.hidden) { mo.disconnect(); typeTitle(); } });
    mo.observe(intro, { attributes: true, attributeFilter: ['hidden'] });
  } else typeTitle();

  /* ---------- Floor indicator (dot-matrix LED) ---------- */
  const F={A:'01110,10001,10001,11111,10001,10001,10001',B:'11110,10001,10001,11110,10001,10001,11110',C:'01110,10001,10000,10000,10000,10001,01110',D:'11110,10001,10001,10001,10001,10001,11110',E:'11111,10000,10000,11110,10000,10000,11111',F:'11111,10000,10000,11110,10000,10000,10000',G:'01110,10001,10000,10111,10001,10001,01111',H:'10001,10001,10001,11111,10001,10001,10001',I:'01110,00100,00100,00100,00100,00100,01110',J:'00111,00010,00010,00010,00010,10010,01100',K:'10001,10010,10100,11000,10100,10010,10001',L:'10000,10000,10000,10000,10000,10000,11111',M:'10001,11011,10101,10101,10001,10001,10001',N:'10001,10001,11001,10101,10011,10001,10001',O:'01110,10001,10001,10001,10001,10001,01110',P:'11110,10001,10001,11110,10000,10000,10000',Q:'01110,10001,10001,10001,10101,10010,01101',R:'11110,10001,10001,11110,10100,10010,10001',S:'01111,10000,10000,01110,00001,00001,11110',T:'11111,00100,00100,00100,00100,00100,00100',U:'10001,10001,10001,10001,10001,10001,01110',V:'10001,10001,10001,10001,10001,01010,00100',W:'10001,10001,10001,10101,10101,10101,01010',X:'10001,10001,01010,00100,01010,10001,10001',Y:'10001,10001,01010,00100,00100,00100,00100',Z:'11111,00001,00010,00100,01000,10000,11111',
'0':'01110,10001,10011,10101,11001,10001,01110','1':'00100,01100,00100,00100,00100,00100,01110','2':'01110,10001,00001,00010,00100,01000,11111','3':'11111,00010,00100,00010,00001,10001,01110','4':'00010,00110,01010,10010,11111,00010,00010','5':'11111,10000,11110,00001,00001,10001,01110','6':'00110,01000,10000,11110,10001,10001,01110','7':'11111,00001,00010,00100,01000,01000,01000','8':'01110,10001,10001,01110,10001,10001,01110','9':'01110,10001,10001,01111,00001,00010,01100',
'(':'00010,00100,01000,01000,01000,00100,00010',')':'01000,00100,00010,00010,00010,00100,01000','v':'00000,11111,11111,01110,01110,00100,00000','^':'00000,00100,01110,01110,11111,11111,00000','#':'00000,01110,01110,01110,01110,01110,00000',' ':'00000,00000,00000,00000,00000,00000,00000','&':'01100,10010,10100,01000,10101,10010,01101','/':'00001,00001,00010,00100,01000,10000,10000','-':'00000,00000,00000,11111,00000,00000,00000','.':'00000,00000,00000,00000,00000,01100,01100','·':'00000,00000,00000,00100,00000,00000,00000','|':'00100,00100,00100,00100,00100,00100,00100'};
  const svg = document.querySelector('.floor-bar-led');
  const floors = [
    { el: document.querySelector('.cover'), n: 10, name: 'PORTFOLIO' },
    { el: document.querySelector('.profile'), n: 9, name: 'ABOUT' },
    { el: document.querySelector('.works'), n: 8, name: 'WORKS' },
    { el: document.querySelector('.works-footer'), n: 1, name: 'CONTACT' },
  ].filter(f => f.el);
  const P = 3, R = 1;
  function glyphs(t, x0, y0, on) {
    t = t.toUpperCase().replace(/▼/g, 'v').replace(/▲/g, '^').replace(/■/g, '#');
    let s = '';
    for (let i = 0; i < t.length; i++) {
      const g = (F[t[i]] || F[' ']).split(',');
      for (let r = 0; r < 7; r++) for (let c = 0; c < 5; c++) if (g[r][c] === '1')
        s += '<circle cx="' + (x0 + (i * 6 + c) * P) + '" cy="' + (y0 + r * P) + '" r="' + R + '" fill="' + on + '"/>';
    }
    return s;
  }
  let shown = floors[0] ? floors[0].n : 10, label = floors[0] ? floors[0].name : '', dir = '■', note = '';
  function draw() {
    if (!svg) return;
    const w = innerWidth, y0 = 20 - 3 * P;
    const left = String(shown).padStart(2, '0') + ' ' + dir;
    const right = note || label;
    svg.setAttribute('viewBox', '0 0 ' + w + ' 40');
    const pad = w < 700 ? 20 : 40;
    svg.innerHTML = glyphs(left, pad, y0, '#f4f4f0') + glyphs(right, w - pad - (right.length * 6 - 1) * P, y0, '#f4f4f0');
  }
  let target = shown, stepping = null;
  function goTo(f) {
    label = f.name; target = f.n;
    if (stepping) return draw();
    if (target === shown) { dir = '■'; return draw(); }
    stepping = setInterval(() => {
      if (shown === target) { clearInterval(stepping); stepping = null; dir = '■'; return draw(); }
      dir = target < shown ? '▼' : '▲';
      shown += target < shown ? -1 : 1; draw();
    }, reduce ? 0 : 260);
    dir = target < shown ? '▼' : '▲'; draw();
  }
  function current() {
    const line = innerHeight * .45;
    let pick = floors[0];
    for (const f of floors) if (f.el.getBoundingClientRect().top <= line) pick = f;
    return pick;
  }
  let raf = 0;
  addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const f = current(); if (f && (f.n !== target || f.name !== label)) goTo(f); }); }, { passive: true });
  addEventListener('resize', draw);
  draw();

  /* ---------- About: fill the blank brackets ---------- */
  const introBox = document.querySelector('.profile-intro');
  const blanks = [...document.querySelectorAll('.fill-blank')];
  async function fill(btn) {
    if (btn.dataset.state) return;
    btn.dataset.state = 'typing';
    const word = btn.querySelector('.fill-word');
    const caret = document.createElement('span'); caret.className = 'fill-caret';
    word.append(caret);
    await wait(reduce ? 0 : 450);
    for (const ch of btn.dataset.word) { caret.before(ch); await wait(reduce ? 0 : 140); }
    btn.classList.add('is-filled'); btn.dataset.state = 'done';
    btn.setAttribute('aria-label', btn.dataset.word);
    await wait(1600); caret.remove();
    if (blanks.every(b => b.dataset.state === 'done')) introBox.classList.add('is-complete');
  }
  blanks.forEach(b => { b.setAttribute('aria-label', '빈 괄호 채우기'); b.addEventListener('click', () => fill(b)); });
  if (introBox && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) return;
      io.disconnect();
      setTimeout(async () => { for (const b of blanks) { await fill(b); await wait(300); } }, 3500);
    }, { threshold: .6 });
    io.observe(introBox);
  }

  /* ---------- Works: pinned horizontal strip, hovered project named on the floor bar ---------- */
  const strip = document.querySelector('.work-strip');
  if (strip) {
    const track = strip.querySelector('.work-track');
    const pin = document.createElement('div'); pin.className = 'work-pin';
    strip.before(pin); pin.append(strip);
    const desktop = matchMedia('(min-width: 781px)');
    let span = 0;
    const layout = () => {
      if (!desktop.matches || reduce) { pin.style.height = ''; strip.classList.remove('is-pinned'); track.style.transform = ''; span = 0; return; }
      span = Math.max(0, track.scrollWidth + parseFloat(getComputedStyle(track).paddingRight) - innerWidth);
      pin.style.height = (strip.offsetHeight + span) + 'px';
      strip.style.position = 'sticky';
      strip.style.top = Math.max(130, (innerHeight + 40 - strip.offsetHeight) / 2) + 'px';
      move();
    };
    const move = () => {
      if (!span) return;
      const top = parseFloat(getComputedStyle(strip).top) || 0;
      const prog = Math.min(1, Math.max(0, (top - pin.getBoundingClientRect().top) / span));
      track.style.transform = 'translate3d(' + (-prog * span) + 'px,0,0)';
    };
    addEventListener('scroll', move, { passive: true });
    addEventListener('resize', layout);
    desktop.addEventListener('change', layout);
    addEventListener('load', layout);
    layout();
    strip.querySelectorAll('.work-group').forEach(g => {
      const name = g.querySelector('.work-title').textContent;
      const on = () => { note = name; draw(); }, off = () => { note = ''; draw(); };
      g.addEventListener('pointerenter', on); g.addEventListener('focus', on);
      g.addEventListener('pointerleave', off); g.addEventListener('blur', off);
    });
  }

  /* ---------- Contact: type "Contact" inside the bracket when it comes into view ---------- */
  const ct = document.querySelector('.contact-typed');
  if (ct && !reduce && 'IntersectionObserver' in window) {
    const word = ct.textContent; ct.textContent = '';
    const cur = document.createElement('span'); cur.className = 'type-cursor'; ct.after(cur);
    const io2 = new IntersectionObserver(async entries => {
      if (!entries[0].isIntersecting) return;
      io2.disconnect();
      await wait(700);
      for (const ch of word) { ct.textContent += ch; await wait(110 + Math.random() * 90); }
      cur.animate([{ opacity: 1 }, { opacity: 1, offset: .45 }, { opacity: 0, offset: .55 }, { opacity: 0 }], { duration: 900, iterations: Infinity, easing: 'ease-in-out' });
    }, { threshold: .5 });
    io2.observe(ct.closest('.contact'));
  }
})();
