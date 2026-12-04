// Saison 4 : logements (« Chez toi »). Mêmes règles que l'appli (data/Homes.kt), même sauvegarde (cyberdeck_b9, clés home_*).
import * as S from './save.js';
import { today, epochDay } from './krand.js';
import { CONTACTS } from './gamedata.js';

const B9 = 'cyberdeck_b9', HP = 'cyberdeck_holophone';
const H = (id, name, rent, price, m2, level, slots, slotPrices, invites, objs) => ({ id, name, rent, price, m2, level, slots, slotPrices, invites, objs: objs.map(([id, name, fx, price]) => ({ id, name, fx, price })) });
export const HOMES = [
  H('capsule', 'Capsule des Docks', 60, 1200, 9, 1, 1, [150, 300], 0, [
    ['pod', 'Pod de sommeil', 'Veille +5 €$', 120], ['radio', 'Radio pirate', "Gigs +5 % d'eddies", 80], ['chauffe', 'Radiateur bricolé', 'Cyberpsychose −5 %', 100]]),
  H('studio', 'Studio néon', 150, 4000, 24, 8, 2, [250, 500, 900], 1, [
    ['capsule', 'Lit capsule', 'Veille +25 €$', 400], ['netrun', 'Station netrun', 'Breach +10 s', 600], ['plante', 'Plante hydro', 'Cyberpsychose −5 %', 150],
    ['vinyle', 'Chaîne vinyle', 'Invités : affinité +2', 250], ['aqua', 'Aquarium holo', "Gigs +5 % d'eddies", 350], ['coffre', 'Coffre-fort', 'Crise : frais −20 %', 300]]),
  H('loft', 'Loft de Chromeville', 350, 12000, 70, 22, 4, [600, 1000, 1600, 2400], 2, [
    ['lit', 'Lit flottant', 'Veille +60 €$', 1200], ['station', 'Station netrun pro', 'Breach +20 s', 1500], ['table', 'Table holo', "Gigs +5 % d'eddies", 900],
    ['bar', 'Barman robot', 'Invités : affinité +2', 700], ['koi', 'Bassin à koïs', 'Cyberpsychose −5 %', 1100], ['jardin', 'Jardin vertical', 'Cyberpsychose −10 %', 600]]),
  // la villa : deux niveaux (rez-de-chaussée spa + cuisine, étage chambre + salon)
  H('villa', 'Villa du Cap', 900, 40000, 300, 30, 6, [1200, 2000, 3000, 4500], 4, [
    ['piscine', 'Piscine', 'Cyberpsychose −10 %', 3000], ['jacuzzi', 'Jacuzzi', 'Cyberpsychose −10 %', 2500], ['sauna', 'Sauna', 'Veille +40 €$', 1800],
    ['cave', 'Cave à vins', 'Invités : affinité +2', 1200], ['drone', 'Drone majordome', 'Crise : frais −30 %', 2000], ['king', 'Lit king-size', 'Veille +100 €$', 2500],
    ['ecran', 'Écran géant', "Gigs +5 % d'eddies", 1500], ['salle', 'Salle netrun', 'Breach +30 s', 3500], ['disco', 'Son & lumières', 'Soirée : affinité +3', 4000]]),
];
/** Contacts de la saison 4 : pas encore de cartes holo pour eux. */
export const S4_CONTACTS = ['tib', 'selin', 'margaux'];
export const byId = (id) => HOMES.find(h => h.id === id) || null;
const fmt = (n) => n.toLocaleString('fr-FR');
const level = () => Math.floor(Math.sqrt(S.xp() / 5)) + 1;
/** Semaine en cours (commence le lundi). */
export const week = (d = epochDay()) => Math.floor((d + 3) / 7);

export const cur = () => S.get(B9, 'home_cur', '');
export const mode = (id) => S.get(B9, 'home_mode_' + id, '');
export const paid = (id) => S.get(B9, 'home_paid_' + id, 0);
export const due = () => S.get(B9, 'home_due', 0);
export const extra = (id) => S.get(B9, 'home_extra_' + id, 0);
export const owned = () => S.get(B9, 'home_own', []);
export const installed = (id) => S.get(B9, 'home_on_' + id, []);
export const guests = () => S.get(B9, 'home_guests', []);
export const invitesToday = () => S.get(B9, 'home_inv_' + today(), 0);
export const guestToday = () => S.get(B9, 'home_guest_' + today(), '');
/** Invités présents en ce moment (la villa en reçoit jusqu'à 4 à la fois, les autres logements un seul). */
export const here = () => S.get(B9, 'home_here_' + today(), null) || (guestToday() ? [guestToday()] : []);
/** Soirée en cours : villa + « Son & lumières » installé, lancée depuis la scène. */
// la soirée ne se lance jamais toute seule : c'est toi qui la lances, et elle s'arrête d'elle-même à minuit
export const fete = () => S.get(B9, 'home_fete', 0) === 1 && S.get(B9, 'home_fete_day', '') === today() && active()?.id === 'villa' && has('disco');
/** Contacts déjà venus aujourd'hui (chacun ne vient qu'une fois par jour). */
export const seenToday = () => S.get(B9, 'home_seen_' + today(), []);
export const slots = (h) => h.slots + extra(h.id);
export const buyPrice = (h) => Math.max(Math.floor(h.price / 2), h.price - Math.floor(paid(h.id) / 4));
export const installedTotal = () => HOMES.reduce((n, h) => n + installed(h.id).length, 0);
export const ownsAny = () => HOMES.some(h => mode(h.id) === 'own');

/** Logement où l'on vit, avec ses avantages (null si aucun, ou loyer impayé depuis 2 semaines). */
export function active() { const h = byId(cur()); return h && due() < 2 ? h : null; }
const has = (o) => { const h = active(); return !!h && installed(h.id).includes(o); };

// ── Avantages
export const veilleBonus = () => (has('pod') ? 5 : 0) + (has('capsule') ? 25 : 0) + (has('lit') ? 60 : 0) + (has('sauna') ? 40 : 0) + (has('king') ? 100 : 0);
export const breachBonus = () => (has('netrun') ? 10 : 0) + (has('station') ? 20 : 0) + (has('salle') ? 30 : 0);
export const psychoCut = () => [['chauffe', 5], ['plante', 5], ['koi', 5], ['jardin', 10], ['piscine', 10], ['jacuzzi', 10]].reduce((n, [o, v]) => n + (has(o) ? v : 0), 0);
export const gigPct = () => ['radio', 'aqua', 'table', 'ecran'].filter(has).length * 5 + ({ loft: 10, villa: 15 }[active()?.id] || 0);
export const crisisCut = () => (has('coffre') ? 20 : 0) + (has('drone') ? 30 : 0);

function spend(n) { if (S.eddies() < n) return false; S.setI('cyberdeck_b5', 'eddies', S.eddies() - n); return true; }
const affinity = (id) => S.get(HP, 'aff_' + id, 0);

/** Prélève les loyers des semaines écoulées. Renvoie un message (ou null). */
export function tick() {
  const h = byId(cur()); if (!h || mode(h.id) !== 'rent') return null;
  const now = week(); let last = S.get(B9, 'home_week', now);
  if (last >= now) return null;
  let d = due(), n = 0, p = paid(h.id);
  while (last < now) { last++; if (spend(h.rent)) { n++; p += h.rent; } else d++; }
  S.setL(B9, 'home_week', now); S.setI(B9, 'home_due', d); S.setI(B9, 'home_paid_' + h.id, p);
  if (d >= 4) {
    S.setS(B9, 'home_cur', ''); S.setS(B9, 'home_mode_' + h.id, ''); S.setI(B9, 'home_due', 0); S.persist();
    return `${h.name} : 4 semaines de loyer impayées. Le propriétaire a changé la serrure. Tes objets sont au garde-meuble.`;
  }
  S.persist();
  if (d > 0) return `${h.name} : loyer impayé (${d} semaine${d > 1 ? 's' : ''}). Règle-le chez toi` + (d >= 2 ? ' : avantages suspendus.' : '.');
  return n > 0 ? `Loyer de ${h.name} prélevé : ${fmt(h.rent * n)} €$.` : null;
}

/** Loyer en retard sur le logement loué où l'on vit : on ne peut ni partir ni acheter avant de le régler. */
const rentLate = () => !!cur() && mode(cur()) === 'rent' && due() > 0;
function leaveRental() { const c = cur(); if (c && mode(c) === 'rent') S.setS(B9, 'home_mode_' + c, ''); }

/** Action venue de la scène ({a, h, k, c}). Renvoie le message à afficher. */
export function act(j) {
  const r = act0(j); S.persist(); return r;
}
function act0(j) {
  const h = byId(j.h) || byId(cur()), lv = level();
  switch (j.a) {
    case 'rent': {
      if (!h) return 'Logement inconnu.';
      if (lv < h.level) return `Il faut le niveau ${h.level} pour louer ${h.name}.`;
      if (mode(h.id)) return 'Tu as déjà ce logement.';
      if (rentLate()) return "Règle d'abord le loyer en retard.";
      if (!spend(h.rent)) return `Il te faut ${fmt(h.rent)} €$ pour la première semaine.`;
      leaveRental();
      S.setS(B9, 'home_mode_' + h.id, 'rent'); S.setS(B9, 'home_cur', h.id); S.setI(B9, 'home_paid_' + h.id, paid(h.id) + h.rent);
      S.setL(B9, 'home_week', week()); S.setI(B9, 'home_due', 0);
      return `Bienvenue chez toi : ${h.name}. Première semaine payée (${fmt(h.rent)} €$), puis prélèvement chaque lundi.`;
    }
    case 'buy': {
      if (!h) return 'Logement inconnu.';
      if (lv < h.level) return `Il faut le niveau ${h.level} pour acheter ${h.name}.`;
      if (mode(h.id) === 'own') return 'Ce logement est déjà à toi.';
      if (rentLate()) return "Règle d'abord le loyer en retard.";
      const price = buyPrice(h);
      if (!spend(price)) return `Il te faut ${fmt(price)} €$ pour acheter ${h.name}.`;
      if (cur() !== h.id) leaveRental();
      S.setS(B9, 'home_mode_' + h.id, 'own'); S.setS(B9, 'home_cur', h.id); S.setI(B9, 'home_due', 0);
      return `${h.name} est à toi. Plus de loyer, jamais.`;
    }
    case 'move': {
      if (!h) return 'Logement inconnu.';
      if (mode(h.id) !== 'own') return "Tu dois d'abord louer ou acheter ce logement.";
      if (cur() === h.id) return 'Tu vis déjà ici.';
      if (rentLate()) return "Règle d'abord le loyer en retard.";
      leaveRental(); S.setS(B9, 'home_cur', h.id); S.setI(B9, 'home_due', 0);
      return `Tu emménages à nouveau : ${h.name}.`;
    }
    case 'pay': {
      const c = byId(cur()); if (!c) return 'Aucun loyer à régler.';
      const n = due() * c.rent; if (!n) return 'Aucun loyer en retard.';
      if (!spend(n)) return `Il te faut ${fmt(n)} €$ pour régler le retard.`;
      S.setI(B9, 'home_due', 0); S.setI(B9, 'home_paid_' + c.id, paid(c.id) + n);
      return `Loyer réglé (${fmt(n)} €$). Le propriétaire te sourit à nouveau.`;
    }
    case 'slot': {
      if (!h) return 'Logement inconnu.';
      if (!mode(h.id)) return "Loue ou achète ce logement d'abord.";
      const price = h.slotPrices[extra(h.id)]; if (price == null) return `${h.name} a déjà tous ses emplacements.`;
      if (!spend(price)) return `Il te faut ${fmt(price)} €$ pour un emplacement de plus.`;
      S.setI(B9, 'home_extra_' + h.id, extra(h.id) + 1);
      return `Emplacement ajouté : ${h.name} en a maintenant ${slots(h)}. Tib a fixé de nouvelles étagères.`;
    }
    case 'obj': {
      if (!h) return 'Logement inconnu.';
      const o = h.objs.find(x => x.id === j.k); if (!o) return 'Objet inconnu.';
      if (!mode(h.id)) return "Loue ou achète ce logement d'abord.";
      const on = installed(h.id);
      if (on.includes(o.id)) { S.setSet(B9, 'home_on_' + h.id, on.filter(x => x !== o.id)); return `${o.name} : rangé au garde-meuble. Tu peux le réinstaller gratuitement.`; }
      if (on.length >= slots(h)) { const next = h.slotPrices[extra(h.id)];
        return next == null ? `${h.name} est plein. Range un objet ou déménage.` : `Tous tes emplacements sont pris. Un emplacement de plus coûte ${fmt(next)} €$.`; }
      const first = !owned().includes(o.id);
      if (first && !spend(o.price)) return `${o.name} coûte ${fmt(o.price)} €$.`;
      if (first) S.setSet(B9, 'home_own', [...owned(), o.id]);
      S.setSet(B9, 'home_on_' + h.id, [...on, o.id]);
      return first ? `${o.name} installé : ${o.fx}.` : `${o.name} réinstallé.`;
    }
    case 'invite': {
      const c = active(); if (!c) return "Il te faut un logement (et un loyer à jour) pour inviter quelqu'un.";
      if (!c.invites) return `Dans ${c.m2} m², tu ne peux recevoir personne. Il faudra un logement plus grand.`;
      if (invitesToday() >= c.invites) return 'Assez de visites pour aujourd\'hui. Reviens demain.';
      const who = CONTACTS.find(x => x.id === j.c); if (!who) return 'Contact inconnu.';
      if (seenToday().includes(who.id)) return `${who.name} t'a déjà rendu visite aujourd'hui. Reviens demain.`;
      const gain = 3 + (has('vinyle') || has('bar') || has('cave') ? 2 : 0) + (fete() ? 3 : 0);
      S.setI(HP, 'aff_' + who.id, Math.max(0, Math.min(100, affinity(who.id) + gain)));
      S.setI(B9, 'home_inv_' + today(), invitesToday() + 1); S.setSet(B9, 'home_guests', [...new Set([...guests(), who.id])]); S.setS(B9, 'home_guest_' + today(), who.id);
      S.setSet(B9, 'home_here_' + today(), c.id === 'villa' ? [...here(), who.id] : [who.id]);
      S.setSet(B9, 'home_seen_' + today(), [...new Set([...seenToday(), who.id])]);
      return `${who.name} ${fete() ? 'rejoint la fête' : 'passe la soirée chez toi'}. Affinité +${gain}.`;
    }
    // l'invité s'en va plus tôt : sa place se libère pour quelqu'un d'autre (il ne revient pas aujourd'hui)
    case 'leave': {
      const id = j.c || guestToday(); if (!id || !here().includes(id)) return "Personne n'est chez toi.";
      const who = CONTACTS.find(x => x.id === id), rest = here().filter(x => x !== id);
      S.setSet(B9, 'home_here_' + today(), rest); S.setS(B9, 'home_guest_' + today(), rest[rest.length - 1] || ''); S.setI(B9, 'home_inv_' + today(), Math.max(0, invitesToday() - 1));
      return `${who ? who.name : id} s'en va. Tu peux inviter quelqu'un d'autre.`;
    }
    // mode soirée de la villa : on lance ou on coupe la musique (les invités présents gagnent +3 d'affinité, une fois par jour)
    case 'fete': {
      const c = active(); if (c?.id !== 'villa' || !has('disco')) return 'Il faut vivre à la villa avec « Son & lumières » installé.';
      if (fete()) { S.setI(B9, 'home_fete', 0); return "La musique s'arrête. Les fêtards rentrent chez eux."; }
      const first = S.get(B9, 'home_fete_day', '') !== today();
      if (first) here().forEach(id => S.setI(HP, 'aff_' + id, Math.max(0, Math.min(100, affinity(id) + 3))));
      S.setI(B9, 'home_fete', 1); S.setS(B9, 'home_fete_day', today());
      return 'La soirée commence ! Des fêtards arrivent.' + (first && here().length ? ' Tes invités : affinité +3.' : '');
    }
  }
  return '';
}

/** État complet envoyé à la scène (même format que l'appli). */
export function state(phase, weather, wend) {
  return {
    eddies: S.eddies(), level: level(), cur: cur(), due: due(), own: owned(),
    homes: HOMES.map(h => ({ id: h.id, mode: mode(h.id), extra: extra(h.id), on: installed(h.id), paid: paid(h.id), buy: buyPrice(h) })),
    contacts: CONTACTS.map(c => ({ id: c.id, name: c.name, aff: affinity(c.id) })).sort((a, b) => b.aff - a.aff),
    inv: invitesToday(), guest: guestToday(), guests: guests().length, here: here(), fete: fete(), phase, weather, wend, caps: { sleep: false, breach: false },
  };
}
