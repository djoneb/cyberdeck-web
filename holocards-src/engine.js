// ═══════════════════════ Rareté, familles, règles
const RAR = {
  bronze: { name: 'BRONZE', hex: '#cd8b5a' }, silver: { name: 'ARGENT', hex: '#cfe3ec' }, gold: { name: 'OR', hex: '#ffd27a' },
  common: { name: 'COMMUNE', hex: '#9fb3bd' }, rare: { name: 'RARE', hex: '#5ce1e6' }, epic: { name: 'ÉPIQUE', hex: '#b98cff' },
  leg: { name: 'LÉGENDAIRE', hex: '#ffd27a' }, ghost: { name: 'FANTÔME', hex: '#ff3b4e' }, myth: { name: 'MYTHIQUE', hex: '#ff4fd8' }, secret: { name: 'SECRÈTE', hex: '#f4fbff' },
};
const FAMILIES = {
  portrait: { name: 'PORTRAITS', hex: '#cd8b5a', txt: '3 portraits holo par contact : bronze à 30 d\'affinité, argent à 60, or à 90.' },
  amitie: { name: 'AMITIÉ', hex: '#e8505b', txt: '5 cartes par contact, de commune à mythique, à 20, 40, 60, 80 puis 100 d\'affinité.' },
  reputation: { name: 'RÉPUTATION', hex: '#8fb7ff', txt: '3 cartes par quartier : à 10, 25 puis 50 points de réputation.' },
  contrat: { name: 'CONTRATS', hex: '#ffd27a', txt: 'Une carte par contrat et par histoire : répéter le contrat, réussir un imprévu risqué, finir l\'histoire.' },
  secret: { name: 'SECRÈTES', hex: '#f4fbff', txt: 'Aucun indice. Une réponse, un événement ou une rencontre précise les fait tomber.' },
  dossier: { name: 'DOSSIERS', hex: '#6ff3f0', txt: 'Une carte par contact : compléter son dossier du holophone à 100 %.' },
};
const TIERS = [[20, 'common', 'Contact', 20, 0], [40, 'rare', 'Allié·e', 50, 0], [60, 'epic', 'Ami·e', 100, 30], [80, 'leg', 'Confident·e', 200, 80], [100, 'myth', 'Proche', 400, 150]];
const FRIEND_TITLES = {
  vasko: ['Premier contact', 'Le comptoir de la gare', 'Parole de fixer', 'Les sous-sols de Zéro', 'Famille de la Zone'],
  mira: ['Signal stable', 'Second regard', 'Équipe de nuit', 'Trois heures du matin', 'Moth'],
  ferrant: ['Consultation', 'Ordonnance du jour', 'Constantes parfaites', 'Le tiroir aux puces', 'Patient préféré'],
  lou: ['Sur la guest-list', 'Le set de ce soir', 'Basses à fond', 'Juste des vibes', 'Bisous néon'],
  okoro: ['L\'indic', 'Patrouille doublée', 'La vieille photo', 'Le banc du parc', 'Bonne mémoire'],
  veuve: ['Une rose noire', 'Les filles de la Veuve', 'Dettes en fleurs', 'Porte Rouge', 'Loyauté'],
  kenji: ['Fenêtre de transmission', 'Étage 90', 'Témoin silencieux', 'Couverture', 'Supprimer après lecture'],
  rook: ['Convoyeur', 'Feu de camp', 'Le turbo', 'Aurores des badlands', 'La route'],
  pixie: ['Opération Patate', 'High score', 'Nouilles de minuit', 'Easter egg', 'Meilleur coéquipier'],
  ivana: ['Source anonyme', 'Ceux qui oublient', 'L\'article', 'Carnet de notes', 'Rendez-vous manqué'],
  sora: ['Fragment', 'La pluie', 'Clés de HAKONE', 'Bonne nuit ?', 'Entier·ère'],
  vex: ['Mnémosyne', 'Trente heures', 'Lina', 'Antidote', 'Hors de Léthé'],
};
const REP_TITLES = {
  midi: ['Visage connu de la Zone', 'Respect de la gare Zéro', 'Légende de la Zone Zéro'],
  matonge: ['Habitué·e du Bazar', 'Parole d\'or au marché', 'Légende du Bazar Néon'],
  ixelles: ['Nom sur la liste', 'Entrée par la grande porte', 'Légende de Chromeville'],
  canal: ['Ombre des quais', 'Respect des dockers', 'Légende des Docks Noirs'],
};
const REP_QUOTES = {
  midi: ['Le barman du Néon Noir te sert sans demander.', 'Les fixers baissent la voix quand tu passes.', 'Dans la Zone, ton nom ouvre toutes les portes. Même celle du Bunker.'],
  matonge: ['Les vendeurs te gardent les meilleures pièces.', 'On te fait crédit sans signature.', 'Le Bazar parle de toi en trois langues.'],
  ixelles: ['Le videur du club Ondes connaît ton prénom.', 'Les bornes de l\'Arcade affichent tes records.', 'Chromeville brille un peu plus quand tu es là.'],
  canal: ['Les barges te laissent monter à bord.', 'Les grues s\'arrêtent pour te laisser passer.', 'Les Docks Noirs n\'ont plus de secrets pour toi.'],
};
const PORTRAIT_TITLES = ['Holo bronze', 'Holo argent', 'Holo or'];
const SECRETS = [
  ['s_blackout', 'Ville éteinte', 'Pour une nuit, NEO-BXL n\'avait plus d\'yeux. Et toi, tu voyais tout.', 'Réussir la mission de l\'événement « Coupure réseau ».', { t: 'bool', f: 'cyberdeck_b6', k: 'ce_blackout' }],
  ['s_storm', 'Sous la pluie acide', 'Les patrouilles se terraient. Les netrunners, eux, sortaient.', 'Réussir la mission de l\'événement « Tempête acide ».', { t: 'bool', f: 'cyberdeck_b6', k: 'ce_storm' }],
  ['s_raid', 'Le raid', 'Kurogane fouillait chaque immeuble. Il n\'a jamais trouvé le tien.', 'Réussir la mission de l\'événement « Raid corpo ».', { t: 'bool', f: 'cyberdeck_b6', k: 'ce_raid' }],
  ['s_neon', 'Nuit des néons', 'Toute la ville au même tempo. Et Lou qui t\'a dédié le dernier morceau.', 'Réussir la mission de l\'événement « Nuit des néons ».', { t: 'bool', f: 'cyberdeck_b6', k: 'ce_neon' }],
  ['s_spectre', 'Chasseur de spectre', 'Il croyait être un fantôme. Tu lui as montré ce qu\'est la vraie disparition.', 'Battre le hacker rival Spectre 3 fois.', { t: 'int', f: 'cyberdeck_b9', k: 'rival_wins', v: 3 }],
  ['s_cats', 'Chats contre Kurogane', 'Toutes les pubs de la tour remplacées par des chats. Kurogane n\'a jamais rien vu venir.', 'Encourager Mira quand elle parle de son virus à chats.', { t: 'eq', f: 'cyberdeck_b6', k: 'cva_mira2', v: 0 }],
  ['s_loyal', 'Ce qui nous reste', 'La Veuve a posé une rose noire sur ton palier. Cette fois, tu peux la toucher.', 'Dire à la Veuve que la loyauté, c\'est tout ce qui nous reste.', { t: 'eq', f: 'cyberdeck_b6', k: 'cva_veuve2', v: 0 }],
  ['s_coffee', 'Café du canal', 'Cinq minutes de Léthé, pas une de plus. Le reste n\'appartenait qu\'à vous.', 'Accepter le café d\'Ivana au petit bar près du canal.', { t: 'eq', f: 'cyberdeck_b6', k: 'cva_ivana2', v: 0 }],
  ['s_bunker', 'Le Bunker Zéro', 'Une porte blindée, un escalier, et en bas, les meilleurs runners de la ville. Bienvenue.', 'Entrer pour la première fois dans le Bunker Zéro.', { t: 'int', f: 'cyberdeck_b8', k: 'met_bunker', v: 1 }],
  ['s_zero', 'Heure zéro', 'Même les drones Kurogane dorment. Pas toi.', 'Visiter un lieu de la ville entre 3 h et 4 h du matin.', { t: 'bool', f: 'cyberdeck_b8', k: 'h3visit' }],
  ['s_cat', 'Chat errant', 'Il ronronne en fréquence modulée. Son propriétaire te doit une fière chandelle.', 'Croiser le chat cybernétique en ville et lire son collier.', { t: 'bool', f: 'cyberdeck_b8', k: 'metcat' }],
  ['s_bond', 'Lien neural', 'Deux signaux, une seule fréquence.', 'Atteindre le niveau 5 de lien avec ton ou ta partenaire.', { t: 'bond', v: 400 }],
  ['s_ascend', 'Ascension', 'Merci, netrunner. Je n\'ai jamais été aussi… entière.', 'Faire évoluer NEURA jusqu\'à sa forme Ascendante.', { t: 'bool', f: 'cyberdeck_b5', k: 'own_neura_evo5' }],
  ['s_bad', 'Mauvais jour', 'Le deck fume, la paie fond. Demain sera meilleur. Peut-être.', 'Rater trois imprévus risqués d\'expédition.', { t: 'int', f: 'cyberdeck_b9', k: 'rfail', v: 3 }],
];
const ABBR = { vasko: 'VSK', mira: 'MKD', ferrant: 'FRT', lou: 'LOU', okoro: 'OKR', veuve: 'VEV', kenji: 'KNJ', rook: 'ROK', pixie: 'PXE', ivana: 'IVM', sora: 'SRA', vex: 'VEX', runner: 'RUN' };
const CHAIN_NAMES = { vasko: 'Réunion de famille', mira: 'L\'autre Moth', ferrant: 'La clinique libre', lou: 'Nuit éternelle', okoro: 'Justice', pixie: 'Champions de NEO-BXL' };
const DISTRICT_ID = { midi: 'ZZ', matonge: 'BN', ixelles: 'CV', canal: 'DN' };
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const xp = (m) => m <= 15 ? 30 : m <= 20 ? 40 : m <= 30 ? 60 : 120;
const rw = (x, e, extra) => ({ xp: x, ed: e, txt: `+${x} XP${e ? ` · +${e} €$` : ''}${extra ? ' · ' + extra : ''}` });

// ═══════════════════════ La collection
const CARDS = [];
Object.keys(FRIEND_TITLES).forEach((cid) => {
  const ct = DATA.c[cid]; if (!ct) return;
  [30, 60, 90].forEach((aff, n) => CARDS.push({ id: `p_${cid}_${n + 1}`, fam: 'portrait', rar: ['bronze', 'silver', 'gold'][n], art: 'portrait', tier: n, contact: cid,
    title: `${ct.name} · ${PORTRAIT_TITLES[n]}`, tag: `${['◆◇◇', '◆◆◇', '◆◆◆'][n]} · AFFINITÉ ${aff}`, quote: [ct.hello[0], ct.thanks[0], ct.close[0]][n],
    serial: `PRT-${ABBR[cid]}-${n + 1}`, cond: `Atteindre ${aff} d'affinité avec ${ct.name}.`, reward: rw([20, 40, 80][n], 0),
    rule: { t: 'or', a: [{ t: 'aff', c: cid, v: aff }, { t: 'bool', f: 'cyberdeck_b7', k: `card_${cid}_${n + 1}` }] } }));
  TIERS.forEach(([aff, rar, rel, x, e], n) => CARDS.push({ id: `a_${cid}_${n + 1}`, fam: 'amitie', rar, art: 'friend', glyph: `f_${cid}_${n + 1}`, tier: n, contact: cid,
    title: FRIEND_TITLES[cid][n], tag: `${'◆'.repeat(n + 1)}${'◇'.repeat(4 - n)} · AFFINITÉ ${aff}`,
    quote: [ct.hello[1] || ct.hello[0], ct.offer[0], ct.thanks[1] || ct.thanks[0], ct.idle[0], ct.close[1] || ct.close[0]][n],
    serial: `AMI-${ABBR[cid]}-${n + 1}`, cond: `Atteindre ${aff} d'affinité avec ${ct.name} (relation « ${rel} »).`, reward: rw(x, e, n === 4 ? 'carte animée' : ''),
    rule: { t: 'aff', c: cid, v: aff } }));
});
DATA.d.forEach((d) => [[10, 'rare', 60, 0], [25, 'epic', 150, 50], [50, 'leg', 300, 150]].forEach(([pts, rar, x, e], n) => CARDS.push({
  id: `r_${d.id}_${n + 1}`, fam: 'reputation', rar, art: 'glyph', glyph: 'd_' + d.id, tier: n, district: d, title: REP_TITLES[d.id][n], tag: `${pts} PTS · ${d.name.toUpperCase()}`,
  quote: REP_QUOTES[d.id][n], serial: `REP-${DISTRICT_ID[d.id]}-${n + 1}`, cond: `Atteindre ${pts} points de réputation dans le quartier ${d.name}.`, reward: rw(x, e),
  rule: { t: 'int', f: 'cyberdeck_b9', k: 'rep_' + d.id, v: pts } })));
const perContact = {};
DATA.e.forEach((e) => {
  perContact[e.c] = (perContact[e.c] || 0) + 1;
  const rar = e.c === 'runner' ? 'ghost' : e.m <= 20 ? 'rare' : e.m <= 30 ? 'epic' : 'leg', who = DATA.c[e.c]?.name || '';
  const n = { t: 'int', f: 'cyberdeck_b8', k: 'xc_' + e.id };
  const rule = rar === 'rare' ? { ...n, v: 3 } : rar === 'epic' ? { t: 'and', a: [{ ...n, v: 3 }, { t: 'bool', f: 'cyberdeck_b8', k: 'xr_' + e.id }] }
    : rar === 'leg' ? { t: 'and', a: [{ ...n, v: 5 }, { t: 'aff', c: e.c, v: 90 }] } : { t: 'and', a: [{ ...n, v: 2 }, { t: 'int', f: 'cyberdeck_b8', k: 'xn_' + e.id, v: 1 }] };
  const cond = { rare: 'Réussir ce contrat 3 fois.', epic: 'Réussir ce contrat 3 fois, dont au moins une avec l\'imprévu « risqué » gagnant (+60 %).',
    leg: `Réussir ce contrat 5 fois et atteindre 90 d'affinité avec ${who}.`, ghost: 'Croiser ce runner en ville, accepter son contrat 2 fois et le réussir, dont une fois après avoir négocié.' }[rar];
  const reward = { rare: rw(75, 0), epic: rw(150, 50), leg: rw(300, 150), ghost: rw(200, 100) }[rar];
  CARDS.push({ id: 'x_' + e.id, fam: 'contrat', rar, art: 'glyph', glyph: e.id, title: e.t, tag: `${e.m} MIN · +${xp(e.m)} XP`, place: e.p, contact: e.c === 'runner' ? null : e.c, runner: e.c === 'runner',
    quote: e.r, serial: `CTR-${ABBR[e.c]}-${String(perContact[e.c]).padStart(2, '0')}`, cond, reward, brief: e.b, rule });
});
DATA.ch.forEach((ch) => CARDS.push({ id: 'h_' + ch.c, fam: 'contrat', rar: 'myth', art: 'glyph', glyph: 'chain_' + ch.c, title: CHAIN_NAMES[ch.c], tag: '3 ÉPISODES', place: 'Histoire de contact',
  contact: ch.c, quote: ch.last, serial: `HIS-${ABBR[ch.c]}`, cond: `Terminer les 3 épisodes de l'histoire de ${DATA.c[ch.c]?.name || ''}.`, reward: rw(500, 0, 'carte animée'), eps: ch.eps,
  rule: { t: 'int', f: 'cyberdeck_b9', k: 'chain_' + ch.c, v: 3 } }));
Object.keys(FRIEND_TITLES).forEach((cid) => {
  const ct = DATA.c[cid]; if (!ct) return;
  CARDS.push({ id: `d_${cid}`, fam: 'dossier', rar: 'leg', art: 'portrait', tier: 2, contact: cid, title: `${ct.name} · Dossier complet`, tag: 'DOSSIER 100 %',
    quote: (DATA.dos && DATA.dos[cid]) || ct.close[0], serial: `DOS-${ABBR[cid]}`, cond: `Compléter le dossier de ${ct.name} à 100 % (holophone › Dossiers).`, reward: rw(300, 150),
    rule: { t: 'bool', f: 'cyberdeck_b6', k: 'doss_' + cid } });
});
SECRETS.forEach(([id, title, quote, cond, rule], n) => CARDS.push({ id, fam: 'secret', rar: 'secret', art: 'glyph', glyph: id === 's_coffee' ? 'ivana_source' : id, title, tag: 'SECRÈTE', quote,
  serial: `SEC-${String(n + 1).padStart(2, '0')}`, cond, reward: rw(250, 100), secret: true, rule }));
CARDS.forEach((c, i) => { c.no = i + 1; });
const BY_ID = Object.fromEntries(CARDS.map(c => [c.id, c]));

// ═══════════════════════ Règles de déblocage (évaluées sur la sauvegarde, identiques partout)
function test(r, get) {
  switch (r.t) {
    case 'or': return r.a.some(x => test(x, get));
    case 'and': return r.a.every(x => test(x, get));
    case 'aff': return (get('cyberdeck_holophone', 'aff_' + r.c, 0) || 0) >= r.v;
    case 'int': return (Number(get(r.f, r.k, 0)) || 0) >= r.v;
    case 'bool': return get(r.f, r.k, false) === true;
    case 'eq': return get(r.f, r.k, -1) === r.v;
    case 'bond': { const p = get('cyberdeck_holophone', 'partner', null); return !!p && (get('cyberdeck_b6', 'bond_' + p, 0) || 0) >= r.v; }
  }
  return false;
}
/** Cartes méritées mais pas encore dans la collection. */
function pending(get, got) { return CARDS.filter(c => !got.has(c.id) && test(c.rule, get)); }

// ═══════════════════════ Dessins
function portrait(cv, c) {
  const g = cv.getContext('2d'), w = cv.width, h = cv.height, CY = '#6ff3f0';
  const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#5a1a22'); bg.addColorStop(1, '#2a0b10'); g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(232,80,91,.18)'; g.beginPath(); g.arc(w * .5, h * .42, w * .2, 0, 7); g.fill();
  g.beginPath(); g.moveTo(w * .12, h); g.bezierCurveTo(w * .15, h * .68, w * .85, h * .68, w * .88, h); g.closePath(); g.fillStyle = 'rgba(232,80,91,.16)'; g.fill();
  g.strokeStyle = CY; g.fillStyle = CY; g.lineWidth = w * .045; g.lineCap = 'round'; g.lineJoin = 'round';
  const cx = w / 2, cy = h / 2, a = w * .27;
  g.beginPath();
  switch (c.emblem) {
    case 'dice': g.strokeRect(cx - a, cy - a * .7, a * .95, a * .95); g.strokeRect(cx + a * .05, cy - a * .2, a * .95, a * .95);
      [[.25, .25], [.75, .75], [.5, .5]].forEach(([u, v]) => { g.beginPath(); g.arc(cx - a + a * .95 * u, cy - a * .7 + a * .95 * v, w * .03, 0, 7); g.fill(); }); break;
    case 'eye': g.moveTo(cx - a * 1.2, cy); g.quadraticCurveTo(cx, cy - a, cx + a * 1.2, cy); g.quadraticCurveTo(cx, cy + a, cx - a * 1.2, cy); g.stroke(); g.beginPath(); g.arc(cx, cy, a * .38, 0, 7); g.stroke(); g.beginPath(); g.arc(cx, cy, a * .16, 0, 7); g.fill(); break;
    case 'chip': g.strokeRect(cx - a * .8, cy - a * .8, a * 1.6, a * 1.6); g.strokeRect(cx - a * .35, cy - a * .35, a * .7, a * .7);
      for (let i = 0; i < 4; i++) { const o = -a * .6 + i * a * .4; g.beginPath(); g.moveTo(cx + o, cy - a * .8); g.lineTo(cx + o, cy - a * 1.15); g.moveTo(cx + o, cy + a * .8); g.lineTo(cx + o, cy + a * 1.15); g.stroke(); } break;
    case 'star': for (let i = 0; i < 10; i++) { const r = i % 2 ? a * .45 : a * 1.1, an = -Math.PI / 2 + i * Math.PI / 5; i ? g.lineTo(cx + Math.cos(an) * r, cy + Math.sin(an) * r) : g.moveTo(cx + Math.cos(an) * r, cy + Math.sin(an) * r); } g.closePath(); g.stroke(); break;
    case 'shield': g.moveTo(cx, cy - a); g.lineTo(cx + a * .85, cy - a * .6); g.lineTo(cx + a * .7, cy + a * .35); g.quadraticCurveTo(cx + a * .4, cy + a * .85, cx, cy + a); g.quadraticCurveTo(cx - a * .4, cy + a * .85, cx - a * .7, cy + a * .35); g.lineTo(cx - a * .85, cy - a * .6); g.closePath(); g.stroke();
      g.beginPath(); g.moveTo(cx - a * .4, cy); g.lineTo(cx + a * .4, cy); g.moveTo(cx, cy - a * .45); g.lineTo(cx, cy + a * .45); g.stroke(); break;
    case 'rose': for (let i = 1; i <= 3; i++) { g.beginPath(); g.arc(cx, cy - a * .3, a * .25 * i, i, i + 4.4); g.stroke(); } g.beginPath(); g.moveTo(cx, cy + a * .4); g.lineTo(cx, cy + a * 1.2); g.stroke(); break;
    case 'cube': [[0, -a, -a * .87, -a * .5], [0, -a, a * .87, -a * .5], [-a * .87, -a * .5, 0, 0], [a * .87, -a * .5, 0, 0], [0, 0, 0, a], [-a * .87, -a * .5, -a * .87, a * .5], [a * .87, -a * .5, a * .87, a * .5], [-a * .87, a * .5, 0, a], [a * .87, a * .5, 0, a]].forEach(([x1, y1, x2, y2]) => { g.moveTo(cx + x1, cy + y1); g.lineTo(cx + x2, cy + y2); }); g.stroke(); break;
    case 'wolf': g.moveTo(cx - a, cy - a * .9); g.lineTo(cx - a * .45, cy - a * .35); g.lineTo(cx + a * .45, cy - a * .35); g.lineTo(cx + a, cy - a * .9); g.lineTo(cx + a * .8, cy + a * .1); g.lineTo(cx + a * .25, cy + a * .95); g.lineTo(cx - a * .25, cy + a * .95); g.lineTo(cx - a * .8, cy + a * .1); g.closePath(); g.stroke(); break;
    case 'cat': g.arc(cx, cy + a * .15, a, 0, 7); g.stroke(); g.beginPath(); g.moveTo(cx - a * .85, cy - a * .3); g.lineTo(cx - a * .7, cy - a * 1.2); g.lineTo(cx - a * .2, cy - a * .75); g.moveTo(cx + a * .85, cy - a * .3); g.lineTo(cx + a * .7, cy - a * 1.2); g.lineTo(cx + a * .2, cy - a * .75); g.stroke(); break;
    default: g.strokeRect(cx - a * .4, cy - a * .95, a * .8, a * 1.3); g.beginPath(); g.moveTo(cx, cy + a * .55); g.lineTo(cx, cy + a); g.moveTo(cx - a * .4, cy + a); g.lineTo(cx + a * .4, cy + a); g.stroke();
  }
  g.fillStyle = 'rgba(0,0,0,.22)'; for (let y = 0; y < h; y += 3) g.fillRect(0, y, w, 1);
  g.strokeStyle = 'rgba(232,80,91,.9)'; g.lineWidth = w * .05; g.strokeRect(0, 0, w, h);
}
// Portrait holo en grand : ornements selon le palier et la rareté
function bigPortrait(cv, c, rar, tier) {
  const g = cv.getContext('2d'), W = cv.width, hex = RAR[rar].hex, cx = W / 2, cy = W / 2;
  g.clearRect(0, 0, W, W); g.strokeStyle = hex; g.fillStyle = hex;
  const rays = [10, 18, 30][tier] || 10;
  for (let i = 0; i < rays; i++) { const a = i / rays * Math.PI * 2; g.globalAlpha = .4; g.lineWidth = W * .012;
    g.beginPath(); g.moveTo(cx + Math.cos(a) * W * .36, cy + Math.sin(a) * W * .36); g.lineTo(cx + Math.cos(a) * W * (.44 + (i % 2) * .04), cy + Math.sin(a) * W * (.44 + (i % 2) * .04)); g.stroke(); }
  for (let r = 0; r <= tier + 1; r++) { g.globalAlpha = .2 + r * .1; g.lineWidth = W * .008; g.beginPath(); g.arc(cx, cy, W * (.31 + r * .035), 0, 7); g.stroke(); }
  if (tier >= 2) { const gr = g.createRadialGradient(cx, cy, W * .2, cx, cy, W * .5); gr.addColorStop(0, hex + '00'); gr.addColorStop(1, hex + '55'); g.globalAlpha = 1; g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, W * .5, 0, 7); g.fill(); }
  g.globalAlpha = 1;
  const t = document.createElement('canvas'); t.width = t.height = 240; portrait(t, c);
  const s = W * .56, x = cx - s / 2, y = cy - s / 2;
  g.drawImage(t, x, y, s, s); g.strokeStyle = hex; g.lineWidth = W * .014; g.strokeRect(x, y, s, s);
  const k = s * .2; g.lineWidth = W * .02;
  [[x, y, 1, 1], [x + s, y, -1, 1], [x, y + s, 1, -1], [x + s, y + s, -1, -1]].forEach(([px, py, dx, dy]) => { g.beginPath(); g.moveTo(px + dx * k, py); g.lineTo(px, py); g.lineTo(px, py + dy * k); g.stroke(); });
}
// Décor des cartes d'amitié : rayons, anneaux et étincelles qui grandissent avec le palier
function friendBackdrop(cv, rar, tier, seed) {
  const g = cv.getContext('2d'), W = cv.width, H = cv.height, hex = RAR[rar].hex, cx = W / 2, cy = H * .47;
  g.clearRect(0, 0, W, H); g.strokeStyle = hex; g.fillStyle = hex;
  let s = seed; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const rays = [0, 10, 16, 24, 36][tier];
  for (let i = 0; i < rays; i++) { const a = i / rays * Math.PI * 2 + seed; g.globalAlpha = .28; g.lineWidth = 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * H * .34, cy + Math.sin(a) * H * .34); g.lineTo(cx + Math.cos(a) * H * (.42 + rnd() * .1), cy + Math.sin(a) * H * (.42 + rnd() * .1)); g.stroke(); }
  for (let r = 0; r <= tier; r++) { g.globalAlpha = .14 + r * .07; g.lineWidth = 1.4; g.setLineDash(r % 2 ? [4, 6] : []); g.beginPath(); g.arc(cx, cy, H * (.3 + r * .045), 0, 7); g.stroke(); }
  g.setLineDash([]);
  for (let i = 0; i < 6 + tier * 8; i++) { g.globalAlpha = .25 + rnd() * .55; g.beginPath(); g.arc(rnd() * W, rnd() * H, .8 + rnd() * (tier >= 3 ? 2.2 : 1.2), 0, 7); g.fill(); }
  if (tier >= 4) { const gr = g.createRadialGradient(cx, cy, H * .1, cx, cy, H * .6); gr.addColorStop(0, hex + '44'); gr.addColorStop(1, hex + '00'); g.globalAlpha = 1; g.fillStyle = gr; g.fillRect(0, 0, W, H); }
  g.globalAlpha = 1;
}
function skyline(seed, hex) {
  let s = seed, out = '';
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 14; i++) { const h = 20 + rnd() * 70; out += `<rect x="${i * 7.2}" y="${100 - h}" width="6" height="${h}" fill="${hex}" opacity="${(.12 + rnd() * .18).toFixed(2)}"/>`; }
  return `<svg class="hc-sky" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${out}</svg>`;
}

// ═══════════════════════ Rendu d'une carte
function cardHtml(c, owned, fresh) {
  const r = RAR[c.rar], fam = FAMILIES[c.fam], ct = c.contact ? DATA.c[c.contact] : null;
  const num = `${String(c.no).padStart(3, '0')}/${CARDS.length}`;
  if (!owned) return `<button type="button" class="hc-card hc-locked" style="--k:${r.hex}" data-id="${c.id}" aria-label="Carte ${c.secret ? 'secrète' : r.name} non obtenue. Retourner la carte.">
    <div class="hc-inner"><div class="hc-face"><div class="hc-top"><span>${c.secret ? 'SEC-??' : c.serial.replace(/[^-]+$/, '??')}</span><span class="hc-rar">◆ ${r.name}</span></div>
      <div class="hc-art hc-qmbox"><span class="hc-qm">?</span></div><span class="hc-cat" style="color:${fam.hex};border-color:${fam.hex}55">${fam.name}</span>
      <div class="hc-title">${c.secret ? 'Carte secrète' : 'Carte verrouillée'}</div>
      <div class="hc-quote hc-dimq">${c.secret ? 'On ne sait pas encore ce qu\'elle cache. Elle se révèle le jour où tu l\'obtiens.' : 'Son illustration et son texte se révèlent quand tu l\'obtiens.'}</div>
      <div class="hc-foot"><span class="hc-serial">NEO-BXL · 2089</span><span>${num}</span></div></div>
      <div class="hc-face hc-back"><h3>◆ ${r.name} · ${fam.name}</h3><div class="hc-t">???</div>
        ${c.secret ? '<p>Aucun indice : certaines réponses, certains événements et certaines rencontres font tomber ces cartes.</p>' : `<div class="hc-cond"><b>COMMENT L'OBTENIR</b>${esc(c.cond)}</div><div class="hc-reward">RÉCOMPENSE : ${c.reward.txt}</div>`}
        <div class="hc-flipnote">Clique pour retourner la carte</div></div></div></button>`;
  let art;
  if (c.art === 'portrait') art = `<canvas class="hc-big" width="300" height="300" data-portrait="${c.contact}" data-rar="${c.rar}" data-tier="${c.tier}"></canvas>`;
  else if (c.art === 'friend') art = `<canvas class="hc-fx" width="300" height="200" data-fx="${c.rar}" data-tier="${c.tier}" data-seed="${c.no * 37}"></canvas><svg class="hc-g" viewBox="0 0 100 100" aria-hidden="true">${G[c.glyph] || ''}</svg><canvas class="hc-medal" width="72" height="72" data-mini="${c.contact}"></canvas>`;
  else art = `<svg class="hc-g" viewBox="0 0 100 100" aria-hidden="true">${G[c.glyph] || ''}</svg>`;
  // Illustration retouchée (cards/<id>.webp) : remplace le dessin vectoriel quand elle existe
  const photo = typeof window !== 'undefined' && window.HC_PHOTOS !== false;
  if (photo) art = `<img class="hc-photo" src="${(typeof window !== 'undefined' && window.HC_IMG) || 'cards/'}${c.id}.webp" alt="" loading="lazy" decoding="async" onerror="this.remove()">${art}`;
  const who = ct ? `<div class="hc-who"><canvas width="68" height="68" data-mini="${c.contact}"></canvas><div><b>${esc(ct.name.toUpperCase())}</b><span>${esc(ct.role)}</span></div></div>`
    : c.runner ? '<div class="hc-who"><div><b>RUNNER INCONNU</b><span>Croisé·e en ville</span></div></div>'
    : c.district ? `<div class="hc-who"><div><b style="color:${c.district.color}">${esc(c.district.name.toUpperCase())}</b><span>Quartier de NEO-BXL</span></div></div>` : '';
  const back = c.eps ? `<ol class="hc-eps">${c.eps.map(t => `<li>${esc(t)}</li>`).join('')}</ol>` : c.brief ? `<p><b>Brief :</b> « ${esc(c.brief)} »</p><p class="hc-reward">LIEU : ${esc(c.place)}</p>`
    : c.secret ? '<p>Carte secrète : invisible dans la collection tant qu\'elle n\'est pas obtenue.</p>' : '';
  const anim = c.rar === 'myth' || c.rar === 'secret' || c.rar === 'gold';
  return `<button type="button" class="hc-card ${anim ? 'hc-anim' : ''} ${c.rar === 'secret' ? 'hc-secretc' : ''} ${fresh ? 'hc-fresh' : ''}" style="--k:${r.hex}" data-id="${c.id}" aria-label="${esc(c.title)}, carte ${r.name}. Retourner la carte.">
    <div class="hc-inner">
      <div class="hc-face"><span class="hc-foil"></span>
        <div class="hc-top"><span>${c.serial}</span><span class="hc-rar">◆ ${r.name}</span></div>
        <div class="hc-art">${skyline(c.no * 97 + 13, r.hex)}${art}<span class="hc-min">${esc(c.tag)}</span>${c.place ? `<span class="hc-place">${esc(c.place)}</span>` : ''}</div>
        <span class="hc-cat" style="color:${fam.hex};border-color:${fam.hex}55">${fam.name}</span>
        <div class="hc-title">${esc(c.title)}</div>${who}
        <div class="hc-quote">« ${esc(c.quote)} »</div>
        <div class="hc-foot"><span class="hc-serial">NEO-BXL · 2089</span><span>${num}</span></div>
      </div>
      <div class="hc-face hc-back"><span class="hc-foil"></span>
        <h3>◆ ${r.name} · ${c.serial}</h3><div class="hc-t">${esc(c.title)}</div>${back}
        <div class="hc-cond"><b>OBTENUE</b>${esc(c.cond)}</div><div class="hc-reward">RÉCOMPENSE : ${c.reward.txt}</div>
        <div class="hc-flipnote">Clique pour retourner la carte</div>
      </div>
    </div></button>`;
}
function paintCanvases(root) {
  root.querySelectorAll('canvas[data-mini]').forEach(cv => portrait(cv, DATA.c[cv.dataset.mini]));
  // Dessins de secours sous la photo : seulement si la photo manque (évite de dessiner pour rien des dizaines de cartes)
  const paint = (cv) => { if (cv.dataset.done) return; cv.dataset.done = 1;
    if (cv.dataset.portrait) bigPortrait(cv, DATA.c[cv.dataset.portrait], cv.dataset.rar, +cv.dataset.tier);
    else friendBackdrop(cv, cv.dataset.fx, +cv.dataset.tier, +cv.dataset.seed); };
  root.querySelectorAll('canvas[data-portrait], canvas[data-fx]').forEach((cv) => {
    const img = cv.parentElement && cv.parentElement.querySelector('.hc-photo');
    if (!img) { paint(cv); return; }
    if (img.complete && !img.naturalWidth) { paint(cv); return; }
    img.addEventListener('error', () => paint(cv), { once: true });
  });
}
function wireCards(root) {
  root.addEventListener('click', (ev) => { const c = ev.target.closest('.hc-card'); if (c && root.contains(c)) c.classList.toggle('hc-flip'); });
  root.addEventListener('pointermove', (ev) => { const c = ev.target.closest('.hc-card'); if (!c) return; const b = c.getBoundingClientRect();
    c.style.setProperty('--mx', ((ev.clientX - b.left) / b.width * 100) + '%'); c.style.setProperty('--my', ((ev.clientY - b.top) / b.height * 100) + '%'); });
}

// ═══════════════════════ Galerie
/** Affiche la collection. opts : { got: Set, fresh: Set } */
function gallery(root, opts) {
  if (opts.modern) return galleryModern(root, opts);
  const got = opts.got, fresh = opts.fresh || new Set();
  let filter = 'all';
  const famCount = {}, famGot = {};
  CARDS.forEach(c => { famCount[c.fam] = (famCount[c.fam] || 0) + 1; if (got.has(c.id)) famGot[c.fam] = (famGot[c.fam] || 0) + 1; });
  const total = CARDS.filter(c => got.has(c.id)).length;
  root.classList.add('hc');
  root.innerHTML = `<div class="hc-head"><div><div class="hc-eyebrow">COLLECTION HOLO // NEO-BXL</div><h1 class="hc-h1">Cartes holo</h1></div>
      <div class="hc-progress"><b>${total}</b><span>/ ${CARDS.length} cartes</span><i><u style="width:${total / CARDS.length * 100}%"></u></i></div></div>
    <p class="hc-lead">Toutes les cartes restent cachées derrière un « ? » jusqu'à leur obtention. Au verso, les cartes normales indiquent comment les obtenir ; les secrètes ne disent rien. Dans « Mes decks », tes cartes obtenues sont empilées : ouvre un deck et sors une carte pour la faire pivoter dans tous les sens.</p>
    <div class="hc-filters hc-modes" role="group" aria-label="Affichage"><button type="button" data-m="decks" style="--k:#ffd27a" aria-pressed="true">◫ MES DECKS</button><button type="button" data-m="coll" style="--k:#00d8f0" aria-pressed="false">▦ COLLECTION COMPLÈTE</button></div>
    <div class="hc-decks"></div>
    <div class="hc-coll" hidden>
    <div class="hc-legend">${Object.entries(FAMILIES).map(([k, f]) => `<div class="hc-lg" style="--k:${f.hex}"><b><span>${f.name}</span><span>${famGot[k] || 0}/${famCount[k]}</span></b><p>${f.txt}</p></div>`).join('')}</div>
    <div class="hc-filters" role="group" aria-label="Filtrer les cartes">${[['all', 'TOUTES', '#00d8f0'], ['owned', 'OBTENUES', '#7cf29a'], ...Object.entries(FAMILIES).map(([k, f]) => [k, f.name, f.hex])]
      .map(([k, l, hex]) => `<button type="button" data-f="${k}" style="--k:${hex}" aria-pressed="${k === 'all'}">${l}</button>`).join('')}</div>
    <div class="hc-grid"></div></div>`;
  const grid = root.querySelector('.hc-grid');
  const draw = () => {
    let html = '';
    Object.keys(FAMILIES).forEach((f) => {
      if (filter !== 'all' && filter !== 'owned' && filter !== f) return;
      const list = CARDS.filter(c => c.fam === f && (filter !== 'owned' || got.has(c.id)));
      if (!list.length) return;
      html += `<div class="hc-section">${FAMILIES[f].name} · ${famGot[f] || 0}/${famCount[f]}</div>` + list.map(c => cardHtml(c, got.has(c.id), fresh.has(c.id))).join('');
    });
    grid.innerHTML = html || '<p class="hc-lead">Aucune carte obtenue pour l\'instant. Monte l\'amitié de tes contacts pour la première.</p>';
    paintCanvases(grid);
  };
  // filtres de la collection complète (pas les boutons Decks / Collection ni le rangement des decks)
  const filters = root.querySelector('.hc-coll .hc-filters');
  filters.addEventListener('click', (ev) => { const b = ev.target.closest('button[data-f]'); if (!b) return; filter = b.dataset.f;
    filters.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  wireCards(grid);
  // ── Mes decks : les cartes obtenues, empilées par personnage, famille ou rareté
  const decksBox = root.querySelector('.hc-decks'), collBox = root.querySelector('.hc-coll');
  let sort = 'perso', openDeck = null;
  const drawDecks = () => {
    const groups = new Map();
    CARDS.forEach((c) => { const [k, name, hex] = deckKey(c, sort); if (!groups.has(k)) groups.set(k, { k, name, hex, all: [], own: [] });
      const g = groups.get(k); g.all.push(c); if (got.has(c.id)) g.own.push(c); });
    const list = [...groups.values()];
    if (openDeck && groups.has(openDeck)) {
      const g = groups.get(openDeck), own = [...g.own].sort((x, y) => RANK.indexOf(y.rar) - RANK.indexOf(x.rar));
      decksBox.innerHTML = `<div class="hc-dkhead"><button type="button" class="hc-btn hc-back2">‹ Tous les decks</button>
        <div><b style="color:${g.hex}">${esc(g.name.toUpperCase())}</b><span>${g.own.length}/${g.all.length} cartes · touche une carte pour la sortir du deck</span></div></div>
        <div class="hc-fan">${own.map((c, i) => `<div class="hc-fanc" style="--i:${i};--n:${own.length}" data-pick="${c.id}">${cardHtml(c, true, fresh.has(c.id))}</div>`).join('') || '<p class="hc-lead">Aucune carte de ce deck pour l\'instant.</p>'}</div>`;
      paintCanvases(decksBox);
      decksBox.querySelector('.hc-back2').onclick = () => { openDeck = null; drawDecks(); };
      decksBox.querySelectorAll('[data-pick]').forEach(el => el.onclick = () => inspect(BY_ID[el.dataset.pick]));
      return;
    }
    decksBox.innerHTML = `<div class="hc-filters hc-sorts" role="group" aria-label="Ranger les decks">${[['perso', 'PAR PERSONNAGE'], ['fam', 'PAR FAMILLE'], ['rar', 'PAR RARETÉ']]
        .map(([k, l]) => `<button type="button" data-s="${k}" style="--k:#00d8f0" aria-pressed="${k === sort}">${l}</button>`).join('')}</div>
      <div class="hc-deckgrid">${list.map((g) => { const top = [...g.own].sort((x, y) => RANK.indexOf(y.rar) - RANK.indexOf(x.rar));
        return `<div role="button" tabindex="0" class="hc-deck ${g.own.length ? '' : 'hc-dempty'}" data-deck="${g.k}" style="--k:${g.hex}" aria-label="Deck ${esc(g.name)}, ${g.own.length} cartes sur ${g.all.length}">
          <div class="hc-stack">${top.slice(0, 3).reverse().map((c, i, arr) => `<div class="hc-sc" style="--d:${arr.length - 1 - i}">${cardHtml(c, true, false)}</div>`).join('') || '<div class="hc-sc hc-scq">?</div>'}</div>
          <b>${esc(g.name)}</b><span>${g.own.length}/${g.all.length}</span><i><u style="width:${g.own.length / g.all.length * 100}%"></u></i></div>`; }).join('')}</div>`;
    paintCanvases(decksBox);
    decksBox.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { sort = b.dataset.s; drawDecks(); });
    decksBox.querySelectorAll('[data-deck]').forEach(b => { const open = () => { const g = groups.get(b.dataset.deck); if (!g.own.length) return; openDeck = b.dataset.deck; drawDecks(); };
      b.onclick = open; b.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } }; });
  };
  root.querySelector('.hc-modes').addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (!b) return;
    root.querySelectorAll('.hc-modes button').forEach(x => x.setAttribute('aria-pressed', x === b));
    const decks = b.dataset.m === 'decks'; decksBox.hidden = !decks; collBox.hidden = decks; });
  drawDecks();
  draw();
}
// ═══════════════════════ Galerie modernisée (appli « jeu », version bêta)
const HM_COLS = ['#ff4fd8', '#ffb547', '#ffd27a', '#5ce1e6', '#b98cff', '#e8505b', '#7cf29a', '#8fb7ff', '#ff8a5c', '#6ff3f0', '#f4fbff', '#c7a6ff'];
/** Ajuste la taille des cartes (dessinées pour 260 px) à leur case. */
function hmFit(root) { root.querySelectorAll('.hm-cell').forEach((cell) => { const w = cell.clientWidth; if (w) cell.firstElementChild.style.zoom = w / 260; }); }
function hmCell(c, owned, fresh) { return `<div class="hm-cell" data-id="${c.id}" data-own="${owned ? 1 : 0}" data-fresh="${fresh ? 1 : 0}"><div class="hm-z"></div></div>`; }
let hmObs = null;
/** Les cartes de la grille ne sont construites qu'en approchant de l'écran (défilement fluide, ouverture immédiate). */
function hmLazy(root) {
  if (hmObs) hmObs.disconnect();
  const fill = (cell) => { const z = cell.firstElementChild; if (z.firstChild) return;
    z.innerHTML = cardHtml(BY_ID[cell.dataset.id], cell.dataset.own === '1', cell.dataset.fresh === '1'); paintCanvases(z);
    const w = cell.clientWidth; if (w) z.style.zoom = w / 260; };
  const cells = root.querySelectorAll('.hm-cell');
  if (!('IntersectionObserver' in window)) { cells.forEach(fill); return; }
  hmObs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { fill(e.target); hmObs.unobserve(e.target); } }), { rootMargin: '600px 0px' });
  cells.forEach(c => hmObs.observe(c));
}
function galleryModern(root, opts) {
  const got = opts.got, fresh = opts.fresh || new Set();
  root.classList.add('hc', 'hm');
  const total = CARDS.filter(c => got.has(c.id)).length;
  const famCount = {}, famGot = {};
  CARDS.forEach(c => { famCount[c.fam] = (famCount[c.fam] || 0) + 1; if (got.has(c.id)) famGot[c.fam] = (famGot[c.fam] || 0) + 1; });
  let mode = 'decks', sort = 'perso', openDeck = null, fam = null, onlyOwn = false, deckFam = null, info = false;
  const contactCol = {}; Object.keys(DATA.c).forEach((k, i) => { contactCol[k] = HM_COLS[i % HM_COLS.length]; });
  const keyOf = (c) => { const r = deckKey(c, sort); if (sort === 'perso' && c.contact && contactCol[c.contact]) r[2] = contactCol[c.contact]; return r; };
  const rarRows = () => RANK.filter(k => !['bronze', 'silver', 'gold'].includes(k)).map((k) => {
    const all = CARDS.filter(c => c.rar === k); if (!all.length) return '';
    const g = all.filter(c => got.has(c.id)).length;
    return `<div class="hm-rr" style="--k:${RAR[k].hex}"><span>${RAR[k].name}</span><i><u style="width:${g / all.length * 100}%"></u></i><em>${g}/${all.length}</em></div>`; }).join('');
  const top = (sub) => `<div class="hm-top"><button type="button" class="hm-bk" data-a="close" aria-label="Fermer">‹</button>
      <div class="hm-tt"><b>CARTES HOLO</b><span>${sub}</span></div><button type="button" class="hm-info" data-a="info" aria-label="Aide">?</button></div>
    ${info ? `<div class="hm-lead">Toutes les cartes restent cachées derrière un « ? » jusqu'à leur obtention. Touche une carte verrouillée pour voir comment l'obtenir (les secrètes ne disent rien). Touche une carte obtenue pour la sortir et la faire pivoter dans tous les sens.</div>` : ''}`;
  const seg = () => `<div class="hm-seg"><button type="button" data-m="decks" class="${mode === 'decks' ? 'on' : ''}">◫ Mes decks</button><button type="button" data-m="coll" class="${mode === 'coll' ? 'on' : ''}">▦ Collection complète</button></div>`;
  const groups = () => { const m = new Map(); CARDS.forEach((c) => { const [k, name, hex] = keyOf(c); if (!m.has(k)) m.set(k, { k, name, hex, all: [], own: [] }); const g = m.get(k); g.all.push(c); if (got.has(c.id)) g.own.push(c); }); return m; };
  const draw = () => {
    let h = '';
    if (mode === 'decks' && openDeck) {
      const g = groups().get(openDeck); if (!g) { openDeck = null; return draw(); }
      const best = [...g.own].sort((x, y) => RANK.indexOf(y.rar) - RANK.indexOf(x.rar))[0];
      const img = best ? `<img src="${(window.HC_IMG || 'cards/')}${best.id}.webp" alt="" onerror="this.remove()">` : '';
      const fams = Object.keys(FAMILIES).filter(f => g.all.some(c => c.fam === f));
      h += `<div class="hm-hero" style="--k:${g.hex}">${img}<button type="button" class="hm-bk" data-a="back" aria-label="Tous les decks">‹</button>
        <div class="hm-htx"><b>${esc(g.name.toUpperCase())}</b><span>${g.own.length === g.all.length ? 'Deck complet' : 'Touche une carte pour la sortir'}</span></div><div class="hm-hpc">${g.own.length}<small> / ${g.all.length}</small></div></div>`;
      if (fams.length > 1) h += `<div class="hm-chips">${[[null, 'Toutes'], ...fams.map(f => [f, FAMILIES[f].name.charAt(0) + FAMILIES[f].name.slice(1).toLowerCase()])].map(([k, l]) => `<button type="button" data-df="${k || ''}" class="${deckFam === k ? 'on' : ''}">${l}</button>`).join('')}</div>`;
      fams.filter(f => !deckFam || f === deckFam).forEach((f) => { const list = g.all.filter(c => c.fam === f); const n = list.filter(c => got.has(c.id)).length;
        h += `<div class="hm-sect">${FAMILIES[f].name} · ${n} / ${list.length}</div><div class="hm-g3">${list.map(c => hmCell(c, got.has(c.id), fresh.has(c.id))).join('')}</div>`; });
    } else if (mode === 'decks') {
      h += top('Collection NEO-BXL · 2089');
      h += `<div class="hm-prog"><div class="hm-ring" style="--p:${total / CARDS.length * 100}%"><div><b>${total}</b><span>/ ${CARDS.length}</span></div></div><div class="hm-rars">${rarRows()}</div></div>`;
      h += seg() + `<div class="hm-sect">RANGER PAR</div><div class="hm-chips">${[['perso', 'Personnage'], ['fam', 'Famille'], ['rar', 'Rareté']].map(([k, l]) => `<button type="button" data-s="${k}" class="${sort === k ? 'on' : ''}">${l}</button>`).join('')}</div>`;
      h += `<div class="hm-decks">${[...groups().values()].map((g) => { const tp = [...g.own].sort((x, y) => RANK.indexOf(y.rar) - RANK.indexOf(x.rar)).slice(0, 3).reverse();
        return `<div role="button" tabindex="0" class="hm-deck ${g.own.length ? '' : 'hm-empty'}" data-deck="${g.k}" style="--k:${g.hex}">
          <div class="hm-pk">${tp.map((c, i) => `<div class="hm-pc" style="--i:${i - (tp.length - 1) / 2}">${cardHtml(c, true, false)}</div>`).join('') || '<div class="hm-pq">?</div>'}</div>
          <b>${esc(g.name.toUpperCase())}</b><span>${g.own.length} / ${g.all.length} cartes</span><i><u style="width:${g.own.length / g.all.length * 100}%"></u></i></div>`; }).join('')}</div>`;
    } else {
      h += top(`${total} / ${CARDS.length} cartes`) + seg();
      h += `<div class="hm-fams">${Object.entries(FAMILIES).map(([k, f]) => `<button type="button" class="hm-fm ${fam === k ? 'on' : ''}" data-fam="${k}" style="--k:${f.hex}"><i>${f.name}</i><b>${famGot[k] || 0}<small> / ${famCount[k]}</small></b><em><u style="width:${(famGot[k] || 0) / famCount[k] * 100}%"></u></em></button>`).join('')}</div>`;
      if (fam) h += `<div class="hm-ftxt" style="--k:${FAMILIES[fam].hex}">${esc(FAMILIES[fam].txt)}</div>`;
      h += `<label class="hm-tg"><span>Seulement les cartes obtenues</span><input type="checkbox" data-a="own" ${onlyOwn ? 'checked' : ''}><i></i></label>`;
      let any = false;
      Object.keys(FAMILIES).filter(f => !fam || f === fam).forEach((f) => { const list = CARDS.filter(c => c.fam === f && (!onlyOwn || got.has(c.id))); if (!list.length) return; any = true;
        h += `<div class="hm-sect">${FAMILIES[f].name} · ${famGot[f] || 0} / ${famCount[f]}</div><div class="hm-g2">${list.map(c => hmCell(c, got.has(c.id), fresh.has(c.id))).join('')}</div>`; });
      if (!any) h += '<p class="hm-none">Aucune carte obtenue ici pour l\'instant.</p>';
    }
    root.innerHTML = h;
    paintCanvases(root); hmFit(root); hmLazy(root);
  };
  root.onclick = (ev) => {
    const t = ev.target;
    const a = t.closest('[data-a]')?.dataset.a;
    if (a === 'close') { opts.onClose ? opts.onClose() : (window.CD && CD.close()); return; }
    if (a === 'info') { info = !info; draw(); return; }
    if (a === 'back') { openDeck = null; deckFam = null; draw(); window.scrollTo(0, 0); return; }
    if (a === 'own') { onlyOwn = t.checked; draw(); return; }
    const m = t.closest('[data-m]'); if (m) { mode = m.dataset.m; openDeck = null; draw(); return; }
    const s = t.closest('[data-s]'); if (s) { sort = s.dataset.s; draw(); return; }
    const df = t.closest('[data-df]'); if (df) { deckFam = df.dataset.df || null; draw(); return; }
    const fm = t.closest('[data-fam]'); if (fm) { fam = fam === fm.dataset.fam ? null : fm.dataset.fam; draw(); return; }
    const d = t.closest('[data-deck]'); if (d) { if (d.classList.contains('hm-empty')) return; openDeck = d.dataset.deck; deckFam = null; draw(); window.scrollTo(0, 0); return; }
    const cell = t.closest('.hm-cell'); if (cell) { if (cell.dataset.own === '1') inspect(BY_ID[cell.dataset.id]); else cell.querySelector('.hc-card')?.classList.toggle('hc-flip'); }
  };
  window.addEventListener('resize', () => hmFit(root));
  draw();
}
const RANK = ['common', 'bronze', 'rare', 'silver', 'epic', 'gold', 'leg', 'ghost', 'myth', 'secret'];
/** Deck d'une carte selon le rangement choisi : [clé, nom, couleur]. */
function deckKey(c, sort) {
  if (sort === 'fam') return ['f_' + c.fam, FAMILIES[c.fam].name, FAMILIES[c.fam].hex];
  if (sort === 'rar') return ['r_' + c.rar, RAR[c.rar].name, RAR[c.rar].hex];
  if (c.contact && DATA.c[c.contact]) return ['c_' + c.contact, DATA.c[c.contact].name, '#e8505b'];
  if (c.district) return ['d_' + c.district.id, c.district.name, c.district.color];
  if (c.runner) return ['runner', 'Runners inconnus', '#ff3b4e'];
  return ['secret', 'Événements secrets', '#f4fbff'];
}
/** Sortir une carte du deck : on la fait pivoter à gauche et à droite (glisser), on la retourne, on zoome. La carte a une épaisseur. */
function inspect(c) {
  const ov = document.createElement('div'); ov.className = 'hc hc-insp';
  ov.innerHTML = `<div class="hc-istage"><div class="hc-icard">${cardHtml(c, true, false)}</div></div>
    <div class="hc-ihint">Glisse à gauche ou à droite pour faire pivoter la carte · double-touche pour la retourner</div>
    <div class="hc-ibar"><button type="button" class="hc-btn" data-a="face">⟲ Face</button><button type="button" class="hc-btn" data-a="flip">⇄ Retourner</button><button type="button" class="hc-btn" data-a="close">✕ Ranger dans le deck</button></div>`;
  document.body.appendChild(ov); paintCanvases(ov);
  const card = ov.querySelector('.hc-card'), inner = ov.querySelector('.hc-inner'), stage = ov.querySelector('.hc-istage');
  // Épaisseur : tranches empilées entre le recto et le verso, visibles quand la carte est de profil
  card.classList.add('hc-thick');
  inner.insertAdjacentHTML('afterbegin', Array.from({ length: 13 }, (_, i) => `<i class="hc-edge" style="--z:${(i / 12 - 0.5).toFixed(3)}"></i>`).join(''));
  let rx = 0, ry = -18, vx = 0, vy = 0, zoom = 1, drag = null, raf = 0, animT = 0, target = null;
  const apply = () => {
    inner.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    card.style.transform = `scale(${zoom})`;
    const fy = ((ry % 360) + 360) % 360;
    card.style.setProperty('--mx', (50 + Math.sin(ry * Math.PI / 180) * 50) + '%'); card.style.setProperty('--my', (50 - Math.sin(rx * Math.PI / 180) * 50) + '%');
    card.classList.toggle('hc-showback', fy > 90 && fy < 270);
  };
  const loop = () => {
    if (target) { rx += (target[0] - rx) * 0.15; ry += (target[1] - ry) * 0.15; if (Math.abs(target[0] - rx) + Math.abs(target[1] - ry) < 0.3) { rx = target[0]; ry = target[1]; target = null; } }
    else if (!drag) { rx += vx; ry += vy; vx *= 0.94; vy *= 0.94; if (Math.abs(vx) + Math.abs(vy) < 0.02) { vx = vy = 0; } }
    apply(); raf = (drag || target || vx || vy) ? requestAnimationFrame(loop) : 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
  stage.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY }; vx = vy = 0; target = null; stage.setPointerCapture(e.pointerId); kick(); });
  stage.addEventListener('pointermove', (e) => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag = { x: e.clientX, y: e.clientY };
    ry += dx * 0.5; vy = dx * 0.5; apply(); });   // rotation horizontale seulement (pas de bascule haut/bas)
  const up = () => { drag = null; kick(); };
  stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
  stage.addEventListener('wheel', (e) => { e.preventDefault(); zoom = Math.max(0.6, Math.min(1.8, zoom - e.deltaY * 0.0015)); apply(); }, { passive: false });
  // retourner : vers le côté opposé à celui qu'on voit, au plus court
  const flipTarget = () => { const f = Math.round(ry / 360) * 360, bk = Math.round((ry - 180) / 360) * 360 + 180; return [0, Math.abs(ry - f) <= Math.abs(ry - bk) ? bk : f]; };
  stage.addEventListener('dblclick', () => { target = flipTarget(); kick(); });
  ov.querySelector('.hc-ibar').addEventListener('click', (e) => { const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
    if (a === 'close') { cancelAnimationFrame(raf); ov.remove(); return; }
    if (a === 'face') { target = [0, Math.round(ry / 360) * 360]; zoom = 1; }
    if (a === 'flip') target = flipTarget();
    kick(); });
  // petite entrée : la carte sort du deck en tournant
  ry = -200; target = [0, -18]; kick();
}
/** Révélation des nouvelles cartes, une par une. */
function reveal(ids, onDone) {
  const list = ids.map(id => BY_ID[id]).filter(Boolean);
  if (!list.length) { onDone && onDone(); return; }
  const ov = document.createElement('div'); ov.className = 'hc hc-reveal';
  let i = 0;
  const show = () => {
    const c = list[i];
    ov.innerHTML = `<div class="hc-rv"><div class="hc-eyebrow">NOUVELLE CARTE ${list.length > 1 ? `· ${i + 1}/${list.length}` : ''}</div>
      <div class="hc-rvcard">${cardHtml(c, true, true)}</div><div class="hc-rvtxt">+ ${esc(c.reward.txt)}</div>
      <button type="button" class="hc-btn">${i + 1 < list.length ? 'Carte suivante ›' : 'Ajouter à la collection'}</button></div>`;
    paintCanvases(ov); wireCards(ov.querySelector('.hc-rvcard'));
    ov.querySelector('.hc-btn').onclick = () => { i++; if (i < list.length) show(); else { ov.remove(); onDone && onDone(); } };
  };
  document.body.appendChild(ov); show();
}
