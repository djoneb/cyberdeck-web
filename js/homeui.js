// Saison 4 : « Chez toi » sur le site. Même scène que l'appli (appart/index.html), règles dans homes.js.
import * as Ho from './homes.js';
import * as Wd from './world.js';

export function openHome(onChange) {
  const ov = document.createElement('div'); ov.className = 'homeov';
  ov.innerHTML = '<iframe src="appart/index.html" title="Chez toi"></iframe>';
  document.body.appendChild(ov);
  const fr = ov.querySelector('iframe');
  const st = () => Ho.state(Wd.phase(), Wd.weather());
  const close = () => { ov.remove(); document.removeEventListener('keydown', esc); onChange && onChange(); };
  const esc = (e) => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', esc);
  fr.onload = () => {
    const w = fr.contentWindow;
    w.CD = { act: (j) => { let a; try { a = JSON.parse(j); } catch { return; } const msg = Ho.act(a); onChange && onChange(); w.update(st(), msg); }, close };
    w.boot(st());
  };
}
