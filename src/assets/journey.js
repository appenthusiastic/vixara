// Moves the home page journey. Time runs from 0 to 35 seconds, then starts again.
(() => {
let stop = null;
window.vixaraJourney = () => {
  stop?.(); stop = null;
  const root = document.getElementById('journey'); if (!root) return;
  const $ = s => root.querySelector(s), view = $('.j-view'), svg = $('#j-svg');
  const T = [0, 5, 9.5, 14.5, 22.5, 27.5, 35], W = 4200, H = 400, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = v => v * v * (3 - 2 * v), lerp = (a, b, v) => a + (b - a) * v;
  const part = (t, a, b) => ease(cl((t - a) / (b - a)));
  const move = (el, x, y) => el.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
  const key = (t, k) => { for (let i = 1; i < k.length; i++) if (t <= k[i][0]) return lerp(k[i - 1][1], k[i][1], part(t, k[i - 1][0], k[i][0])); return k.at(-1)[1]; };
  const el = Object.fromEntries(['box', 'door', 'ship', 'truck1', 'truck2', 'spread', 'rope', 'hook', 'done', 'far', 'waves', 'buoy', 'gulls'].map(n => [n, $('#j-' + n)]));
  const packs = [...root.querySelectorAll('.pack')], drops = [...root.querySelectorAll('.drop')], wheels = [el.truck1, el.truck2].map(t => [...t.querySelectorAll('.wheel')]);
  const btns = [...root.querySelectorAll('.j-steps button')], info = [...root.querySelectorAll('.j-info li')], play = $('#j-play');
  let s = 1, vw = 1, t = calm ? 4.6 : 0, on = !calm, seen = true, last = 0, raf = 0, stage = -1, sea = 0;
  const size = () => { s = view.clientHeight / H; vw = view.clientWidth / s; svg.style.width = W * s + 'px'; svg.style.height = H * s + 'px'; draw(); };

  function draw() {
    const bob = t > 14.5 && t < 22.5 ? Math.sin(sea * 1.7) * 2.4 : 0;
    const sx = lerp(1600, 2630, part(t, 14.5, 22.5)), sy = 270 + bob, slot = 190;
    const x1 = lerp(600, 1365, part(t, 5, 9.5)), x2 = lerp(3185, 3892, part(t, 28, 31.6)), ty = 246;
    // where the yellow container is, and what holds it
    let bx = x1, by = ty, lift = 0;
    const carry = (a, ax, ay, zx, zy) => { const up = part(t, a + .9, a + 2), go = part(t, a + 1.7, a + 3.3), dn = part(t, a + 3.1, a + 4.3); bx = lerp(ax, zx, go); by = lerp(lerp(ay, 128, up), zy, dn); lift = 1; };
    if (t >= 9.5) bx = sx + slot, by = sy - 78;
    if (t >= 9.5 && t < 14.3) carry(9.8, 1365, ty, 1600 + slot, 192);
    if (t >= 22.5) bx = x2, by = ty;
    if (t >= 22.5 && t < 27.4) carry(22.8, 2630 + slot, 192, 3185, ty);
    move(el.box, bx, by); el.door.setAttribute('opacity', t < 4.5 || t > 31.6 ? 1 : 0);
    // crane rope and spreader
    const a = t < 18 ? 9.8 : 22.8, inA = part(t, a, a + .9), outA = part(t, a + 4.3, a + 4.8), show = (t > 9.5 && t < 14.7) || (t > 22.5 && t < 27.8);
    el.hook.setAttribute('opacity', show ? 1 : 0);
    if (show) { const top = lerp(lerp(112, by - 8, inA), 112, outA); move(el.spread, bx, top); el.rope.setAttribute('d', `M${bx + 30} 98V${top}M${bx + 100} 98V${top}`); }
    move(el.ship, sx, sy); move(el.truck1, x1, ty); move(el.truck2, x2, ty);
    [[x1 - 600], [x2 - 3185]].forEach(([d], i) => wheels[i].forEach(w => w.setAttribute('transform', `translate(${w.dataset.x} 78) rotate(${(d * 5.2).toFixed(1)})`)));
    // cartons in and out
    packs.forEach((b, i) => { const p = cl((t - i * .5) / 2.4), x = lerp(196, 612, p), vis = p > 0 && p < .985; b.setAttribute('opacity', vis ? 1 : 0); move(b, x, 276); b.querySelector('.ok').setAttribute('opacity', x > 345 ? 1 : 0); });
    drops.forEach((b, i) => { const a = 31.7 + i * .32, tx = 3540 + (i % 3) * 36, y = 306 - (i / 3 | 0) * 25, p = part(t, a, a + 1.1), d = part(t, a + .95, a + 1.3); b.setAttribute('opacity', t > a ? 1 : 0); move(b, lerp(3888, tx, p), lerp(276, y, d)); b.querySelector('.ok').setAttribute('opacity', d); });
    const dn = part(t, 33.6, 34.1); el.done.setAttribute('transform', `translate(3770 236) scale(${dn.toFixed(3)})`);
    // slow background movement
    move(el.waves, -(sea * 14) % 60, Math.sin(sea) * 1.5); move(el.buoy, 0, Math.sin(sea * 1.4) * 3); move(el.gulls, -sea * 9 % 300, Math.sin(sea * .8) * 6);
    // camera
    const f = key(t, [[0, 400], [5, 560], [9.5, 1480], [14.5, 1830], [22.5, 2860], [27.5, 3190], [31.6, 3790], [35, 3760]]);
    const cam = cl(f - vw / 2, 0, Math.max(0, W - vw)); svg.style.transform = `translate3d(${(-cam * s).toFixed(2)}px,0,0)`;
    move(el.far, cam * .4, 0);
    // text panel
    const n = Math.min(5, T.findLastIndex(v => t >= v));
    if (n !== stage) { stage = n; btns.forEach((b, i) => b.setAttribute('aria-current', i === n ? 'step' : 'false')); info.forEach((l, i) => l.classList.toggle('on', i === n)); }
    btns.forEach((b, i) => b.style.setProperty('--p', cl((t - T[i]) / (T[i + 1] - T[i]))));
    svg.style.opacity = calm ? 1 : Math.min(1, (35 - t) / .4 + .02, t / .4 + .02);
  }
  const tick = now => { raf = 0; const dt = Math.min(.05, (now - last) / 1000); last = now; t += dt; sea += dt; if (t >= 35) t = 0; draw(); run(); };
  const run = () => { if (on && seen && !document.hidden && !raf) { raf = requestAnimationFrame(tick); } };
  const wake = () => { if (!raf) { last = performance.now(); run(); } };
  const label = () => { play.textContent = on ? 'Pause' : 'Play'; };
  play.onclick = () => { on = !on; label(); on ? wake() : (cancelAnimationFrame(raf), raf = 0); };
  btns.forEach((b, i) => b.onclick = () => { t = calm || !on ? lerp(T[i], T[i + 1], .92) : T[i] + (i ? 0 : .01); draw(); wake(); });
  const io = new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) wake(); }), ro = new ResizeObserver(size);
  io.observe(view); ro.observe(view); document.addEventListener('visibilitychange', wake);
  window.vixaraJourneyRestart = () => { t = calm ? 4.6 : 0; draw(); wake(); };
  window.vixaraJourneyAt = v => { on = false; label(); cancelAnimationFrame(raf); raf = 0; t = v; draw(); };
  stop = () => { cancelAnimationFrame(raf); raf = 0; on = false; io.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', wake); };
  label(); size(); wake();
};
})();
