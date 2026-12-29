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
  // Figma 원본 그대로: 글자는 Figma에서 뽑은 윤곽선(SVG), 사각형은 세 상태의 좌표.
  // 화면에 도착하면 1 → 2 → 3 순서로 움직이고, 위치·회전·크기를 transform으로만 바꿔 부드럽게 재생한다.
  const S = [
    [[608,93,32,32],[314,98,32,32],[41,93,32,32],[232,284,32,32],[494,309,40,40],[785,309,40,40]],
    [[699,93,41,32],[358,98,32,32],[207,92,32,32],[141,283,32,33],[494,185,40,40],[785,185,40,40]],
    [[699,169,41,32],[320.258,239.273,38.876,32,36.9475],[194.006,211,39.154,35.991,11.2247],[9,284,32,32],[494,309,40,40],[785,69,40,40]]];
  const D = 'M40.5 92.7H215.7V124.8H40.5V92.7ZM12 283.5H263.4V315.6H12V283.5ZM199.5 92.7H239.1V117.3C239.1 128.5 238.9 140.5 238.5 153.3C238.3 166.1 237.3 180.4 235.5 196.2C233.7 212 230.7 230.1 226.5 250.5L186.9 246.3C193.3 218.1 197 193.6 198 172.8C199 151.8 199.5 133.3 199.5 117.3V92.7ZM206.7 159.6V189.9L37.2 198.9L32.1 165L206.7 159.6ZM101.1 216.9H141.3V295.2H101.1V216.9ZM494.077 69.6H534.277V347.4H494.077V69.6ZM352.477 98.1H389.977C389.977 116.9 389.177 134.8 387.577 151.8C385.977 168.8 383.077 185.1 378.877 200.7C374.877 216.1 368.977 231 361.177 245.4C353.577 259.6 343.777 273.4 331.777 286.8L301.477 263.7C311.677 252.3 320.077 240.8 326.677 229.2C333.277 217.4 338.477 205.1 342.277 192.3C346.077 179.5 348.677 165.8 350.077 151.2C351.677 136.4 352.477 120.3 352.477 102.9V98.1ZM314.377 98.1H367.777V130.2H314.377V98.1ZM429.577 98.1H467.077C467.077 117.9 466.377 137.1 464.977 155.7C463.577 174.1 460.977 191.9 457.177 209.1C453.377 226.1 447.877 242.6 440.677 258.6C433.477 274.6 424.177 289.9 412.777 304.5L380.677 282.9C390.677 269.9 398.777 256.7 404.977 243.3C411.377 229.9 416.377 216 419.977 201.6C423.577 187 426.077 171.6 427.477 155.4C428.877 139 429.577 121.3 429.577 102.3V98.1ZM399.577 98.1H445.477V130.2H399.577V98.1ZM785.353 69.3H825.553V348H785.353V69.3ZM609.253 250.8H633.853C650.253 250.8 665.753 250.6 680.353 250.2C694.953 249.6 709.253 248.7 723.253 247.5C737.253 246.1 751.553 244.1 766.153 241.5L770.353 273.6C747.953 277.6 725.853 280.3 704.053 281.7C682.453 282.9 659.053 283.5 633.853 283.5H609.253V250.8ZM608.653 93H739.753V200.7H649.753V263.1H609.253V169.2H699.253V125.1H608.653V93Z';
  const txt = el.querySelector('.t116'); if (txt) txt.style.color = 'transparent';
  const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 858 409'); svg.setAttribute('aria-hidden', 'true');
  svg.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none';
  const path = document.createElementNS(ns, 'path'); path.setAttribute('d', D); path.setAttribute('fill', '#e8e8e8'); svg.append(path);
  const rects = S[0].map(() => { const r = document.createElementNS(ns, 'rect'); r.setAttribute('width', 1); r.setAttribute('height', 1); r.setAttribute('fill', '#628bff'); svg.append(r); return r; });
  $('.sq', el).forEach(e => e.remove()); el.append(svg);
  const set = (i, ms) => rects.forEach((r, j) => { const [x, y, w, h, a = 0] = S[i][j];
    r.style.transition = ms ? `transform ${ms}ms cubic-bezier(.22,.61,.36,1)` : 'none';
    r.style.transform = `translate(${x}px,${y}px) rotate(${a}deg) scale(${w},${h})`; });
  rects.forEach(r => { r.style.transformBox = 'view-box'; r.style.transformOrigin = '0 0'; });
  set(0, 0);
  let timers = [];
  const play = () => { timers.forEach(clearTimeout); timers = []; set(0, 0);
    if (still) { set(2, 0); return; }
    timers.push(setTimeout(() => set(1, 650), 350));
    timers.push(setTimeout(() => set(2, 650), 350 + 650 + 450)); };
  let shown = false;
  new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting && !shown) { shown = true; play(); }
    else if (!en.isIntersecting && en.boundingClientRect.top > 0) { shown = false; timers.forEach(clearTimeout); set(0, 0); }
  }), { threshold: .55 }).observe(el);
  el.onclick = play;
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
