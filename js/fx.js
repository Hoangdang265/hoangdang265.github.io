// Hiệu ứng. Mọi hàm chỉ vẽ thêm, không giữ trạng thái học; tắt được bằng cài đặt hoặc theo máy.
const calm = () => document.documentElement.dataset.fx === 'light' || matchMedia('(prefers-reduced-motion: reduce)').matches;
export const buzz = ms => { if (!calm() && navigator.userActivation?.hasBeenActive) navigator.vibrate?.(ms); };

let cv, bits = [], raf = 0, last = 0;
function draw(now) {
  const g = cv.getContext('2d'), dt = Math.min(40, now - last) / 16.7; last = now;
  g.clearRect(0, 0, cv.width, cv.height);
  bits = bits.filter(b => (b.t += dt) < b.life && b.y < innerHeight + 30);
  for (const b of bits) {
    b.vy += b.g * dt; b.vx *= .985 ** dt; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.va * dt;
    g.save(); g.globalAlpha = Math.min(1, (b.life - b.t) / 18); g.translate(b.x, b.y); g.rotate(b.a); g.fillStyle = b.c;
    if (b.round) { g.beginPath(); g.arc(0, 0, b.s / 2, 0, 7); g.fill(); } else g.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2);
    g.restore();
  }
  if (bits.length) raf = requestAnimationFrame(draw); else { cv.remove(); cv = null; raf = 0; }
}
function add(list) {
  if (calm()) return;
  if (!cv) { cv = document.createElement('canvas'); cv.className = 'fx'; cv.setAttribute('aria-hidden', 'true'); cv.width = innerWidth; cv.height = innerHeight; document.body.append(cv); }
  bits.push(...list);
  if (!raf) { last = performance.now(); raf = requestAnimationFrame(draw); }
}
const COLORS = ['#ffd166', '#ff8fa0', '#5fd6c0', '#8bbcff', '#fff'];
const rnd = (a, b) => a + Math.random() * (b - a);
/** Chùm hạt nhỏ tại nơi vừa trả lời đúng. */
export function burst(x, y, n = 18) {
  add(Array.from({ length: n }, (_, i) => { const a = i / n * 6.283, v = rnd(3, 7); return { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, g: .22, a: 0, va: .1, s: rnd(5, 10), c: COLORS[i % 4], round: i % 2, t: 0, life: rnd(28, 44) }; }));
}
/** Pháo giấy khi xong một lượt. */
export function confetti() {
  add(Array.from({ length: 110 }, (_, i) => { const left = i % 2; return { x: left ? -10 : innerWidth + 10, y: innerHeight * .62, vx: (left ? 1 : -1) * rnd(3, 13), vy: rnd(-17, -7), g: .34, a: rnd(0, 6), va: rnd(-.2, .2), s: rnd(8, 14), c: COLORS[i % 5], round: i % 3 === 0, t: 0, life: rnd(80, 130) }; }));
}
/** Đếm số lên. Chữ cuối luôn đúng, kể cả khi tắt hiệu ứng. */
export function countUp(el, from) {
  const to = +el.textContent; if (calm() || !(to > from)) return;
  const t0 = performance.now();
  const step = t => { if (!el.isConnected) return; const k = Math.min(1, (t - t0) / 900); el.textContent = Math.round(from + (to - from) * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
/** Dọn bản sao còn sót khi trình duyệt tạm dừng chuyển động ở tab chạy nền. */
export const sweep = () => document.querySelectorAll('.flying').forEach(e => e.remove());
/** Đổi thẻ: bản sao của thẻ cũ bay hoặc lật đi, nội dung mới đã nằm sẵn bên dưới. how: 'flip' | 'out' */
export function swap(old, how, dir = -1) {
  if (calm() || !old) return () => {};
  const r = old.getBoundingClientRect(), c = old.cloneNode(true);
  c.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'));
  c.classList.add('flying'); c.inert = true; c.setAttribute('aria-hidden', 'true'); c.removeAttribute('data-act'); c.querySelectorAll('[data-act]').forEach(e => e.removeAttribute('data-act'));
  Object.assign(c.style, { position: 'fixed', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', margin: 0, zIndex: 6, pointerEvents: 'none', transition: 'none', animation: 'none', transform: 'none', backfaceVisibility: 'hidden' });
  return () => {
    sweep(); document.body.append(c); setTimeout(() => c.remove(), 600);
    const now = document.querySelector('.card');
    const frames = how === 'flip' ? [{ transform: 'perspective(1100px) rotateY(0)' }, { transform: 'perspective(1100px) rotateY(-90deg)' }] : [{ transform: 'none', opacity: 1 }, { transform: `translateX(${dir * 115}vw) rotate(${dir * 14}deg)`, opacity: .9 }];
    c.animate(frames, { duration: how === 'flip' ? 170 : 300, easing: 'ease-in', fill: 'forwards' }).finished.finally(() => c.remove());
    now?.animate(how === 'flip' ? [{ transform: 'perspective(1100px) rotateY(90deg)' }, { transform: 'perspective(1100px) rotateY(0)' }] : [{ transform: 'scale(.93) translateY(14px)', opacity: .4 }, { transform: 'none', opacity: 1 }], { duration: how === 'flip' ? 260 : 320, delay: how === 'flip' ? 170 : 60, easing: 'cubic-bezier(.2,.9,.3,1)', fill: 'backwards' });
  };
}
/** Kéo ngang thẻ để sang thẻ sau; kéo dọc vẫn cuộn trang. done(dir) chạy khi kéo đủ xa. */
export function swipe(sel, done) {
  let el, x0, y0, dx = 0, on = false;
  document.addEventListener('pointerdown', e => { if (!e.isPrimary || e.button) return; el = e.target.closest(sel); x0 = e.clientX; y0 = e.clientY; dx = 0; on = false; });
  document.addEventListener('pointermove', e => {
    if (!el?.isConnected) return;
    dx = e.clientX - x0;
    if (!on && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(e.clientY - y0) * 1.4) { on = true; el.style.transition = 'none'; }
    if (on) el.style.transform = `translateX(${dx}px) rotate(${dx / 26}deg)`;
  });
  const end = e => {
    if (!el) return;
    const card = el, far = on && e.type === 'pointerup' && Math.abs(dx) > Math.min(110, innerWidth * .24), dragged = on; el = null; on = false;
    if (dragged) addEventListener('click', stop, { capture: true, once: true }), setTimeout(() => removeEventListener('click', stop, true), 60); // đừng coi cú kéo là cú chạm
    if (far) done(Math.sign(dx)); else if (dragged) { card.style.transition = 'transform .25s'; card.style.transform = ''; }
  };
  const stop = e => { e.stopPropagation(); e.preventDefault(); };
  document.addEventListener('pointerup', end); document.addEventListener('pointercancel', end);
}
