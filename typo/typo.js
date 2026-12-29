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
  const S = [
    [[608,93,32,32],[314,98,32,32],[41,93,32,32],[232,284,32,32],[494,309,40,40],[785,309,40,40]],
    [[699,93,41,32],[358,98,32,32],[207,92,32,32],[141,283,32,33],[494,185,40,40],[785,185,40,40]],
    [[699,169,41,32],[320.3,239.3,38.9,32,36.9],[194,211,39.2,36,11.2],[9,284,32,32],[494,309,40,40],[785,69,40,40]]];
  const sq = $('.sq', el); let i = 0, ink = null;
  // 글자를 캔버스에 같은 위치로 그려서, 사각형이 획 안에 완전히 들어가는 가장 가까운 자리로 옮긴다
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
    ink = (px, py) => { px = Math.round(px); py = Math.round(py); return px >= 0 && py >= 0 && px < W && py < H && d[(py * W + px) * 4 + 3] > 140; };
  };
  const inside = (x, y, w, h, r) => {
    const a = r * Math.PI / 180, cx = Math.cos(a), sn = Math.sin(a);
    for (let u = 0; u <= 4; u++) for (let v = 0; v <= 4; v++) {
      const px = 1 + (w - 2) * u / 4, py = 1 + (h - 2) * v / 4;
      if (!ink(x + px * cx - py * sn, y + px * sn + py * cx)) return false;
    }
    return true;
  };
  const fit = ([x, y, w, h, r = 0]) => {
    if (!ink || inside(x, y, w, h, r)) return [x, y];
    for (let rad = 2; rad <= 90; rad += 2) for (let s = 0; s < 360; s += 10) {
      const nx = x + rad * Math.cos(s * Math.PI / 180), ny = y + rad * Math.sin(s * Math.PI / 180);
      if (inside(nx, ny, w, h, r)) return [nx, ny];
    }
    return [x, y];
  };
  const draw = () => sq.forEach((e, j) => { const [w, h, r = 0] = S[i][j].slice(2); const [x, y] = fit(S[i][j]); e.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform-origin:0 0;transform:rotate(${r}deg)`; });
  draw(); el.onclick = () => { i = (i + 1) % 3; draw(); };
  document.fonts.ready.then(() => { try { readInk(); } catch (e) { ink = null; } draw(); });
  addEventListener('resize', () => { try { readInk(); } catch (e) {} draw(); });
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
