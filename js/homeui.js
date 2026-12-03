// Saison 4 : « Chez toi » sur le site. Même scène que l'appli (appart/index.html), règles dans homes.js.
import * as Ho from './homes.js';
import * as Wd from './world.js';

/** Ouvre la scène : « Chez toi », ou l'agence (logements pas encore achetés) si agency. */
export function openHome(onChange, agency = false) {
  if (!Ho.cur()) agency = true;
  const ov = document.createElement('div'); ov.className = 'homeov';
  ov.innerHTML = `<iframe src="appart/index.html${agency ? '?agence=1' : ''}" title="Chez toi"></iframe>`;
  document.body.appendChild(ov);
  const fr = ov.querySelector('iframe');
  const st = () => Ho.state(Wd.phase(), Wd.weather(), Wd.weatherEnd());
  // l'heure et la météo de la carte changent pendant qu'on est chez soi : on renvoie l'état chaque minute
  const iv = setInterval(() => { const w = fr.contentWindow; if (w && w.update) w.update(st(), ''); }, 60000);
  const close = () => { clearInterval(iv); ov.remove(); document.removeEventListener('keydown', esc); onChange && onChange(); };
  const esc = (e) => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', esc);
  fr.onload = () => {
    const w = fr.contentWindow;
    w.CD = { act: (j) => { let a; try { a = JSON.parse(j); } catch { return; } const msg = Ho.act(a); onChange && onChange(); w.update(st(), msg); }, close };
    w.boot(st());
  };
}

/** Ville › onglet « Chez toi » : la scène en grand (aperçu), l'état du logement et ses avantages. */
export function homeTab(body, back) {
  const h = Ho.byId(Ho.cur()); if (!h) return;
  const own = Ho.mode(h.id) === 'own', due = Ho.due();
  const fx = [[Ho.veilleBonus(), v => `Veille +${v} €$`], [Ho.breachBonus(), v => `Breach +${v} s`], [Ho.gigPct(), v => `Gigs +${v} %`],
    [Ho.psychoCut(), v => `Cyberpsychose −${v} %`], [Ho.crisisCut(), v => `Crise −${v} %`]].filter(([v]) => v > 0).map(([v, f]) => f(v));
  body.innerHTML = `<div class="homeprev"><iframe src="appart/index.html?mini=1" title="Aperçu de ton logement" tabindex="-1"></iframe><div class="tapzone"></div></div>
    <div class="hometiles"><div><b>${h.name}</b><span>${own ? 'À toi' : `Loué · ${h.rent} €$/sem`}</span></div><div><b>${Ho.installed(h.id).length} / ${Ho.slots(h)}</b><span>emplacements</span></div>
      <div><b>♥ ${h.invites ? Ho.invitesToday() + '/' + h.invites : '—'}</b><span>invités du jour</span></div></div>
    ${due ? `<p class="homedue">Loyer en retard : ${due} semaine(s), ${due * h.rent} €$${due >= 2 ? ' · avantages suspendus' : ''}. Règle-le en entrant.</p>` : ''}
    <div class="homefx">${fx.length ? fx.map(t => `<span>${t}</span>`).join('') : '<span class="off">Aucun avantage : installe des objets</span>'}</div>
    <div class="homebtns"><button class="btn main" data-go>Entrer ›</button>${Ho.HOMES.some(x => Ho.mode(x.id) !== 'own') ? '<button class="btn" data-ag>Agence</button>' : ''}</div>`;
  const fr = body.querySelector('iframe');
  const st = () => Ho.state(Wd.phase(), Wd.weather(), Wd.weatherEnd());
  fr.onload = () => { fr.contentWindow.boot(st());
    // aperçu : météo et heure de la carte, renvoyées chaque minute tant que l'onglet est affiché
    const iv = setInterval(() => { if (!fr.isConnected) return clearInterval(iv); fr.contentWindow.update(st(), ''); }, 60000); };
  body.querySelectorAll('[data-go], .tapzone').forEach(b => b.onclick = () => openHome(back));
  body.querySelectorAll('[data-ag]').forEach(b => b.onclick = () => openHome(back, true));
}
