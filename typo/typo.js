(() => {
const $ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const touch = matchMedia('(hover: none)').matches;

// 메뉴
const menu = document.getElementById('menu'), ham = document.querySelector('.ham'), scrim = document.querySelector('.scrim');
const openMenu = on => {
  menu.classList.toggle('on', on); scrim.classList.toggle('on', on); menu.inert = !on;
  ham.setAttribute('aria-expanded', on); on ? menu.querySelector('a').focus({ preventScroll: true }) : ham.focus({ preventScroll: true });
};
if (menu) {
  ham.onclick = () => openMenu(true);
  $('[data-close]').forEach(e => e.onclick = () => openMenu(false));
  addEventListener('keydown', e => e.key === 'Escape' && menu.classList.contains('on') && openMenu(false));
}
$('[data-up]').forEach(e => e.onclick = () => scrollTo({ top: 0 }));

// 화면에 들어오면 나타나기
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); seen.unobserve(e.target); } }), { threshold: .35 });
$('[data-see]').forEach(e => seen.observe(e));

// 누르면 바뀌기
$('[data-click]').forEach(e => e.addEventListener('click', () => {
  if (!e.hasAttribute('data-see')) return e.classList.toggle('on');
  e.classList.remove('on'); setTimeout(() => e.classList.add('on'), still ? 0 : 450);
}));
// 마우스를 올리면 바뀌는 것은 터치 화면에서 누르면 바뀐다
if (touch) $('[data-tap]').forEach(e => e.addEventListener('click', () => e.classList.toggle('on')));

// 01
const kanji = document.querySelector('[data-kanji]');
if (kanji) setTimeout(() => { kanji.classList.add('on'); document.querySelector('.lead').classList.add('on'); }, still ? 0 : 900);
const glyph = document.querySelector('[data-glyph]');
if (glyph && !still) { const g = ['가', 'Aa', 'あ']; let i = 0;
  setInterval(() => { glyph.classList.add('off'); setTimeout(() => { glyph.textContent = g[i = (i + 1) % 3]; glyph.classList.remove('off'); }, 350); }, 1900); }
const el = document.querySelector('[data-eleph]');
if (el) {
  // 사각형은 늘 획 두께와 같은 크기로, 스크롤에 맞춰 획을 따라 움직인다
  const PATH = [[[53,107],[220,107],[216,226]],[[20,300],[253,300]],[[320,113],[344,117],[341,187],[325,250]],[[513,80],[513,333]],[[616,107],[719,107],[719,195],[629,195],[629,266],[757,257]],[[806,333],[806,80]]];
  const sq = $('.sq', el); let ink = null;
  const readInk = () => {
    const t = el.querySelector('.t116'), W = el.offsetWidth, H = el.offsetHeight;
    const box = el.getBoundingClientRect(), k = box.width / W || 1;
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d'), cs = getComputedStyle(t);
    x.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; x.textBaseline = 'alphabetic'; x.fillStyle = '#000';
    const m = x.measureText('코'); const node = t.firstChild, rg = document.createRange();
    for (let n = 0; n < node.length; n++) {
      rg.setStart(node, n); rg.setEnd(node, n + 1); const r = rg.getBoundingClientRect();
      x.fillText(node.data[n], (r.left - box.left) / k, (r.top - box.top) / k + m.fontBoundingBoxAscent);
    }
    const d = x.getImageData(0, 0, W, H).data;
    ink = (px, py) => { px = Math.round(px); py = Math.round(py); return px >= 0 && py >= 0 && px < W && py < H && d[(py * W + px) * 4 + 3] > 127; };
  };
  const run = (x, y, a) => { const dx = Math.cos(a), dy = Math.sin(a); let f = 0, b = 0;
    while (f < 120 && ink(x + dx * (f + 1), y + dy * (f + 1))) f++;
    while (b < 120 && ink(x - dx * (b + 1), y - dy * (b + 1))) b++;
    return [f + b + 1, (f - b) / 2]; };
  const near = (x, y) => { if (ink(x, y)) return [x, y];
    for (let r = 1; r < 60; r++) for (let s = 0; s < 24; s++) { const a = s * Math.PI / 12, nx = x + r * Math.cos(a), ny = y + r * Math.sin(a); if (ink(nx, ny)) return [nx, ny]; }
    return [x, y]; };
  // 경로 방향에 수직인 단면으로 획 가운데를 찾고, 모든 사각형을 같은 획 두께(T)로 그린다
  let T = 0; const mem = [];
  const snap = (j, x, y, a) => {
    [x, y] = near(x, y);
    let best = null;
    const axis = Math.abs(Math.sin(a)) < .04 || Math.abs(Math.cos(a)) < .04;
    for (const d of axis ? [0] : [0, 3, -3, 6, -6, 9, -9, 12, -12, 15, -15, 18, -18, 22, -22]) { const n = a + Math.PI / 2 + d * Math.PI / 180, [L, o] = run(x, y, n); if (!best || L < best[0] - 1.5) best = [L, o, n]; }
    const ok = best[0] > T * .6 && best[0] < T * 1.45;
    if (ok) mem[j] = { o: best[1], s: best[0], r: best[2] - Math.PI / 2 }; else if (!mem[j]) mem[j] = { o: 0, s: T, r: a };
    const m = mem[j], ang = ok ? m.r : a, n = ang + Math.PI / 2, oo = ok ? best[1] : m.o;
    x += Math.cos(n) * oo; y += Math.sin(n) * oo;
    const ux = Math.cos(ang), uy = Math.sin(ang), half = m.s / 2; let g = 0, h = 0;
    while (g < m.s && ink(x + ux * (g + 1), y + uy * (g + 1))) g++; while (h < m.s && ink(x - ux * (h + 1), y - uy * (h + 1))) h++;
    if (g < half && h >= half) { x -= ux * (half - g); y -= uy * (half - g); } else if (h < half && g >= half) { x += ux * (half - h); y += uy * (half - h); }
    return [x, y, m.s, ang];
  };
  const at = (pts, p) => { const seg = []; let L = 0;
    for (let n = 1; n < pts.length; n++) { const l = Math.hypot(pts[n][0] - pts[n - 1][0], pts[n][1] - pts[n - 1][1]); seg.push(l); L += l; }
    let want = p * L;
    for (let n = 0; n < seg.length; n++) { if (want <= seg[n] || n === seg.length - 1) { const q = Math.min(1, want / seg[n]), A = pts[n], B = pts[n + 1];
      return [A[0] + (B[0] - A[0]) * q, A[1] + (B[1] - A[1]) * q, Math.atan2(B[1] - A[1], B[0] - A[0])]; } want -= seg[n]; } };
  // 파란 사각형을 캔버스에 그리고 글자 모양으로 잘라서, 획 폭에 꼭 맞고 흰 틈이 남지 않게 한다
  const cv = document.createElement('canvas'); cv.className = 'sqc'; cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none';
  el.append(cv); sq.forEach(e => e.style.display = 'none');
  let glyphs = null, R = 2;
  const paintText = (x, W, H) => {
    const t = el.querySelector('.t116'), box = el.getBoundingClientRect(), k = box.width / W || 1, cs = getComputedStyle(t);
    x.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; x.textBaseline = 'alphabetic'; x.fillStyle = '#000';
    const m = x.measureText('코'), node = t.firstChild, rg = document.createRange();
    for (let n = 0; n < node.length; n++) { rg.setStart(node, n); rg.setEnd(node, n + 1); const r = rg.getBoundingClientRect();
      x.fillText(node.data[n], (r.left - box.left) / k, (r.top - box.top) / k + m.fontBoundingBoxAscent); }
  };
  const prep = () => { const W = el.offsetWidth, H = el.offsetHeight; R = Math.min(3, (devicePixelRatio || 1) * (el.getBoundingClientRect().width / W || 1)) || 2;
    cv.width = Math.round(W * R); cv.height = Math.round(H * R);
    glyphs = document.createElement('canvas'); glyphs.width = cv.width; glyphs.height = cv.height;
    const g = glyphs.getContext('2d'); g.scale(R, R); paintText(g, W, H); };
  const draw = p => { if (!ink || !glyphs) return; const x = cv.getContext('2d');
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, cv.width, cv.height);
    x.setTransform(R, 0, 0, R, 0, 0); x.fillStyle = '#628bff';
    PATH.forEach((pts, j) => { const [px, py, a0] = at(pts, p), [cx, cy, t, a] = snap(j, px, py, a0), s = t;
      x.save(); x.translate(cx, cy); x.rotate(a); x.fillRect(-s / 2, -s, s, s * 2); x.restore(); });
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'destination-in'; x.drawImage(glyphs, 0, 0); x.globalCompositeOperation = 'source-over'; };
  // 화면에 들어오면 처음부터 끝까지 한 번 재생한다
  let raf = 0;
  const play = () => { cancelAnimationFrame(raf); if (still) { draw(1); return; } const t0 = performance.now(), D = 2600;
    const step = now => { const q = Math.min(1, (now - t0) / D), e = q < .5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2; draw(e); if (q < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step); };
  let seen = false;
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting && !seen) { seen = true; play(); } else if (!en.isIntersecting && en.boundingClientRect.top > 0) { seen = false; cancelAnimationFrame(raf); draw(0); } }), { threshold: .6 });
  const init = () => { try { readInk(); prep(); const [px, py] = PATH[3][0]; T = run(px, py + 120, 0)[0]; } catch (e) { ink = null; } draw(seen ? 1 : 0); };
  document.fonts.ready.then(() => { init(); io.observe(el); }); addEventListener('resize', init);
}
// 02 첫 화면 글자
const h2 = document.querySelector('[data-hero2]');
if (h2) {
  // 자 간 사 이 이 사 행 간
  const S = [
    [[2,9],[82,9],[2,91],[64,91],[65,197],[0,197],[186,9],[186,109]],
    [[0,9],[80,9],[0,197],[326.8,197],[326.8,293],[0,293],[969.8,9],[969.8,109]],
    [[0,15.5],[80,15.5],[0,300],[327,300],[894.9,504],[0,504],[969,16],[969,304]]];
  const sp = $('span', h2); let i = 0;
  const draw = () => { sp.forEach((e, j) => { e.style.left = S[i][j][0] + 'px'; e.style.top = S[i][j][1] + 'px'; }); h2.classList.toggle('line', i === 2); };
  draw(); h2.onclick = () => { i = (i + 1) % 3; draw(); };
}
// 04
const dots = document.querySelector('[data-dots]');
if (dots) {
  const S = [[0,1,2,3],[0,1,4,5],[4,5,6,7],[2,3,6,7],[0,1,6,7],[4,5,2,3],[0,1,2,3,4,5,6,7]], d = $('i', dots); let i = 0;
  const draw = () => d.forEach((e, j) => e.classList.toggle('off', !S[i].includes(j)));
  draw(); if (!still) setInterval(() => { i = (i + 1) % S.length; draw(); }, 1000);
}
// 04 전구: 화면 아래에서 올라오는 동안 회색 도형이 하나씩 색으로 바뀐다
const bulb = document.querySelector('[data-bulb]');
if (bulb) {
  const ps = $('path', bulb); let wait = false;
  const fill = () => {
    wait = false;
    const r = bulb.getBoundingClientRect(), mid = r.top + r.height / 2, h = innerHeight;
    const p = Math.min(1, Math.max(0, (h * .95 - mid) / (h * .4)));
    ps.forEach((e, i) => e.classList.toggle('lit', i < Math.round(p * ps.length)));
  };
  const ask = () => { if (!wait) { wait = true; requestAnimationFrame(fill); } };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); fill();
}
// 05 첫 화면
const h5 = document.querySelector('[data-hero5]');
if (h5) { const t = setTimeout(() => h5.classList.add('on'), still ? 0 : 1400); h5.onclick = () => { clearTimeout(t); h5.classList.toggle('on'); }; }
})();
