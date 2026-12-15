// Project each tilted orbit onto two SVG planes on either side of the portrait.
const hero = document.querySelector('.intro');
const stage = hero.querySelector('.orbit');
const canvas = hero.querySelector('canvas');
const ctx = canvas.getContext('2d');
const objects = [...stage.querySelectorAll('.satellite')].map((node) => ({
  node,
  ...Object.fromEntries(Object.entries(node.dataset).map(([k, v]) => [k, Number(v)])),
}));
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const stars = Array.from({ length: 360 }, () => [Math.random(), Math.random(), Math.random()]);
let width,
  height,
  frame,
  last = 0,
  time = 0,
  visible = true;
let mouseX = 0,
  mouseY = 0,
  x = 0,
  y = 0;
const paused = () => reduced.matches || document.body.classList.contains('motion-paused');

function resize() {
  const scale = Math.min(1.25, devicePixelRatio, 1600 / hero.clientWidth);
  width = hero.clientWidth;
  height = hero.clientHeight;
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  ctx?.setTransform(scale, 0, 0, scale, 0, 0);
  paint();
}

function paint() {
  const still = paused();
  const scroll = still ? 0 : Math.min(1, Math.max(0, scrollY / height));
  x += (mouseX - x) * 0.07;
  y += (mouseY - y) * 0.07;
  stage.style.transform =
    still || !(x || y || scroll)
      ? ''
      : `translate3d(${x * 8}px,${y * 5 + scroll * 70}px,0) rotate(${x * 0.7}deg)`;
  for (const { node, rx, ry, rate, phase, front } of objects) {
    const t = phase + time * rate + scroll * Math.sign(rate) * 1.25;
    const depth = Math.sin(t);
    const show = depth >= 0 === Boolean(front);
    node.setAttribute('opacity', show ? '1' : '0');
    if (show) {
      node.setAttribute('cx', rx * Math.cos(t));
      node.setAttribute('cy', ry * depth);
    }
  }
  if (!ctx) return;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#9fc8ff';
  for (const [u, v, z] of stars) {
    ctx.globalAlpha =
      (width > 800 && u < 0.48 ? 0.32 : 0.8) * z * (0.65 + 0.35 * Math.sin(time * z + u * 30));
    ctx.fillRect(u * width - x * z * 10, v * height + scroll * z * 110, 0.4 + z * 1.45, 0.4 + z * 1.45);
  }
  // Reuse the same wave sampling grid at each depth, drawing one path per row.
  const span = Math.min(height, 740);
  const rows = width < 800 ? 15 : 26;
  const step = Math.max(5, width / 155);
  for (let j = 0; j < rows; j++) {
    const z = j / rows;
    ctx.beginPath();
    for (let i = -step; i < width + step; i += step) {
      const u = i / width;
      const h =
        Math.sin(8 * u + 2 * z + time * 0.24) * 0.058 + Math.sin(13 * u - 2.8 * z - time * 0.19) * 0.036;
      const py = height - span * (0.08 + z * 0.1 + h * (0.4 + u) + 0.24 * Math.pow(u, 6)) + scroll * 50 * z;
      if (i < 0) ctx.moveTo(i, py);
      else ctx.lineTo(i, py);
    }
    ctx.globalAlpha = 0.05 + 0.28 * Math.pow(Math.cos(z * 6 + time * 0.17), 8);
    ctx.strokeStyle = j % 3 ? '#2372ff' : '#54acff';
    ctx.lineWidth = j % 6 ? 0.55 : 1;
    ctx.stroke();
  }
}
function animate(now) {
  if (now - last > 32) {
    time += Math.min(now - last, 60) / 1000;
    last = now;
    paint();
  }
  frame = requestAnimationFrame(animate);
}
function update() {
  cancelAnimationFrame(frame);
  if (!visible || document.hidden) return;
  paint();
  if (!paused()) frame = requestAnimationFrame(animate);
}
hero.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'mouse') {
    mouseX = e.clientX / width - 0.5;
    mouseY = e.clientY / height - 0.5;
  }
});
hero.addEventListener('pointerleave', () => {
  mouseX = mouseY = 0;
});
new ResizeObserver(resize).observe(hero);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  update();
}).observe(hero);
reduced.addEventListener('change', update);
document.addEventListener('motionchange', update);
document.addEventListener('visibilitychange', update);
