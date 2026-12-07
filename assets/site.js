// The practice directory: open columns from 640px, closed groups on a phone.
(() => {
  const phone = matchMedia('(max-width: 639px)'), groups = document.querySelectorAll('.areas details');
  const set = () => groups.forEach(d => { d.open = !phone.matches; d.firstElementChild.tabIndex = phone.matches ? 0 : -1; });
  set(); phone.addEventListener('change', set);
})();
// Email is required only when the visitor asks to be contacted by email.
(() => { const box = document.querySelector('[name="Contact by email"]'), email = document.getElementById('f-email'); if (box) box.addEventListener('change', () => { email.required = box.checked; }); })();
// A click on a menu link closes its panel, so the panel never covers what the link opened.
document.querySelectorAll('.nav__item').forEach(item => {
  item.addEventListener('click', e => { if (e.target.closest('a')) item.classList.add('is-shut'); });
  item.addEventListener('pointerleave', () => item.classList.remove('is-shut'));
  item.addEventListener('focusout', e => { if (!item.contains(e.relatedTarget) && !item.matches(':hover')) item.classList.remove('is-shut'); });
});
// Hover: panels turn to the pointer, buttons lean to it, the testimonial is lit by it. Mouse only; off with reduced motion.
(() => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)'), live = new Set(); let raf = 0, last = 0;
  const step = now => {
    const k = 1 - Math.exp(-Math.min(.05, (now - last) / 1000) * 12); last = now;
    live.forEach(s => { let rest = true; for (const i in s.to) { s.at[i] += (s.to[i] - s.at[i]) * k; if (Math.abs(s.to[i] - s.at[i]) > .02) rest = false; else s.at[i] = s.to[i]; } s.paint(s.at); if (rest) live.delete(s); });
    raf = live.size ? requestAnimationFrame(step) : 0;
  };
  const go = s => { live.add(s); if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
  const follow = (el, aim, paint) => {
    const s = { at: { x: 0, y: 0, z: 0 }, to: { x: 0, y: 0, z: 0 }, paint };
    el.addEventListener('pointermove', e => { if (still.matches) return; const r = el.getBoundingClientRect(); Object.assign(s.to, aim((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height)); go(s); });
    el.addEventListener('pointerleave', () => { Object.assign(s.to, { x: 0, y: 0, z: 0 }); go(s); });
  };
  document.querySelectorAll('[data-tilt]').forEach(el => {
    const max = +el.dataset.tilt, st = el.style;
    follow(el, (x, y) => { st.setProperty('--mx', x * 100 + '%'); st.setProperty('--my', y * 100 + '%'); return { x: (.5 - y) * 2 * max, y: (x - .5) * 2 * max, z: 24 }; }, a => { st.setProperty('--rx', a.x.toFixed(2) + 'deg'); st.setProperty('--ry', a.y.toFixed(2) + 'deg'); st.setProperty('--tz', a.z.toFixed(1) + 'px'); });
  });
  document.querySelectorAll('.btn').forEach(el => follow(el, (x, y) => ({ x: (x - .5) * 12, y: (y - .5) * 8 }), a => { el.style.translate = a.x.toFixed(1) + 'px ' + a.y.toFixed(1) + 'px'; }));
  document.querySelectorAll('[data-spot]').forEach(el => el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.setProperty('--mx', e.clientX - r.left + 'px'); el.style.setProperty('--my', e.clientY - r.top + 'px'); }));
})();
