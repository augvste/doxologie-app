/* Doxologie · app web interactive (reprise de l'app iPhone, novembre 2026) */
(function () {
'use strict';
const D = window.DX, V = window.VIDEOS, F = window.FOND;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app'), defile = $('#defile'), haut = $('#haut'), onglets = $('#onglets');
const esc = (t) => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- état (gardé sur l'appareil) ---------- */
const lire = (k, d) => { try { const v = localStorage.getItem('dx2-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
const ecrire = (k, v) => { try { localStorage.setItem('dx2-' + k, JSON.stringify(v)); } catch (e) {} };
const AUJ = '2026-11-26';
const etat = {
  compte: lire('compte', null),
  fondCarte: lire('fondCarte', 'plan'),
  jour: AUJ, menu: false, pile: [],
  theme: lire('theme', 'auto'), calendrier: lire('calendrier', 'revise'), bibAff: lire('bibAff', 'versets'), semaine: lire('semaine', 'lundi'), usage: lire('usage', 'slave'),
  police: lire('police', 18), bilingue: lire('bilingue', false), latinSeul: lire('latinSeul', false), langue2: lire('langue2', 'grc'), langue1: lire('langue1', 'fr'), fondBible: lire('fondBible', 'auto'), continue: lire('continue', false),
  nfVidees: lire('nfVidees', false), nfLues: lire('nfLues', []),
  surl: lire('surl', {}), notes: lire('notes', {}), favoris: lire('favoris', []), signets: lire('signets', []),
  notifs: lire('notifs', { matin: true, lectures: true, soir: true, jeunes: true, fetes: true, patron: true, annonces: true }),
  /* heures des notifications, au choix ; celles du matin et du soir règlent aussi la carte « À cette heure » (prière du matin / du soir) */
  heures: Object.assign({ matin: '06:00', soir: '18:00', fetes: '08:00' }, lire('heures', {})),
  ongletSaints: 'synaxaire', verset: null, filtreVideos: 'Toutes', mois: [2026, 10], jourChoisi: null, filtreJur: null,
  carte: null, filtreSauv: 'toutes', paroisse: lire('paroisse', null)
};

/* ---------- icônes ---------- */
const sv = (d, w = 22, extra = '') => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
const I = {
  loupe: sv('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', 24),
  menu: sv('<path d="M4 7h16M4 12h16M4 17h16"/>', 24),
  croix: sv('<path d="M6 6l12 12M18 6L6 18"/>', 22),
  cloche: sv('<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 004 0"/>', 22),
  rouage: sv('<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>', 22),
  gauche: sv('<path d="M15 5l-7 7 7 7"/>', 22), droite: sv('<path d="M9 5l7 7-7 7"/>', 20), bas: sv('<path d="M6 9l6 6 6-6"/>', 16),
  fleche: sv('<path d="M5 12h14M13 6l6 6-6 6"/>', 20), flecheG: sv('<path d="M19 12H5M11 6l-6 6 6 6"/>', 22),
  coeur: sv('<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/>', 22),
  partage: sv('<path d="M12 3.5v11M8 7.5l4-4 4 4"/><path d="M8.5 11H6.5a1.5 1.5 0 00-1.5 1.5v6.5A1.5 1.5 0 006.5 20.5h11a1.5 1.5 0 001.5-1.5v-6.5a1.5 1.5 0 00-1.5-1.5h-2"/>', 22),
  envoyer: sv('<path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 002 2h10a2 2 0 002-2v-6"/>', 22),
  drapeau: sv('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>', 18),
  signet: sv('<path d="M7 3.5h10v17l-5-3.6-5 3.6z"/>', 22), signetPlein: sv('<path d="M7 3.5h10v17l-5-3.6-5 3.6z" fill="currentColor"/>', 22), crayon: sv('<path d="M4 20l1-4 11-11 3 3-11 11z"/><path d="M14 6l3 3"/>', 22),
  copier: sv('<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"/>', 22),
  note: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.2 10.6V7.4L13.6 3.8H6.1A1.6 1.6 0 004.5 5.4v13.2a1.6 1.6 0 001.6 1.6h6.6"/><path d="M13.6 3.8v3.6h3.6"/><path d="M7.6 8.4h3.4M7.6 11.6h6.4M7.6 14.8h5"/><path d="M19.6 12.6l1.3 1.3-6 6-2.3.6.6-2.3z"/><path d="M18.3 13.9l1.3 1.3"/></svg>',
  notePlein: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M6.1 3.2h7.2v3.1c0 .9.7 1.6 1.6 1.6h3v3.3l-5.8 5.8-.9 3.6H6.1a2.2 2.2 0 01-2.2-2.2V5.4c0-1.2 1-2.2 2.2-2.2z"/><path fill="currentColor" d="M14.6 3.4l3.1 3.1h-2.6a.5.5 0 01-.5-.5z"/><path stroke="var(--carte)" stroke-width="1.6" stroke-linecap="round" fill="none" d="M7.4 8.6h3.6M7.4 11.8h6.2M7.4 15h4.2"/><path fill="currentColor" d="M20 11.9l1.6 1.6c.3.3.3.8 0 1.1l-6.3 6.3-3.1.8.8-3.1 6.3-6.3c.2-.3.6-.3.7-.4z"/></svg>',
  bulle: sv('<path d="M4 12a8 8 0 1114.9 4L20 20l-4.2-1.1A8 8 0 014 12z"/>', 18),
  info: sv('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>', 18),
  langue: sv('<path d="M4 5h8M8 3v2M6 5c0 4 3 7 6 8M10 5c0 3-2 6-6 8"/><path d="M13 20l4-9 4 9M14.5 17h5"/>', 20),
  carteLivre: sv('<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>', 22),
  liste: sv('<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>', 24),
  position: `<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 3L3 10.5l7.5 3 3 7.5z" fill="#1d6ff2"/></svg>`,
  calques: sv('<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/><path d="M3 17.5l9 5 9-5" opacity=".0"/>', 24),
  mail: sv('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>', 20),
  tel: sv('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/>', 20),
  nav: sv('<path d="M21 3L3 10.5l7.5 3 3 7.5z"/>', 20),
  globe: sv('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>', 22),
  soleil: sv('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"/>', 20),
  lune: sv('<path d="M19.5 14.5A8 8 0 019.5 4.5a8 8 0 1010 10z"/>', 20),
  luneP: sv('<path d="M19.5 14.5A8 8 0 019.5 4.5a8 8 0 1010 10z" fill="currentColor"/>', 20),
  cal: sv('<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M8.5 3v4M15.5 3v4M4 10h16"/>', 20),
  yt: sv('<rect x="3" y="6" width="18" height="12" rx="3"/><path d="M10.5 9.5l4 2.5-4 2.5z"/>', 22),
  insta: sv('<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="17" cy="7" r=".6" fill="currentColor"/>', 22),
  discord: `<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19 5.6A16 16 0 0015 4.4l-.5 1a15 15 0 00-5 0l-.5-1A16 16 0 005 5.6C2.5 9.4 1.8 13 2.1 16.6a16 16 0 004.9 2.5l1-1.6a10 10 0 01-1.6-.8l.4-.3a11.5 11.5 0 0010.4 0l.4.3-1.6.8 1 1.6a16 16 0 004.9-2.5c.4-4.2-.7-7.8-2.9-11zM8.8 14.4c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2zm6.4 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2z"/></svg>`,
  retourner: sv('<path d="M4 4v5h5"/><path d="M5.5 15a7 7 0 101.6-8.1L4 9"/>', 18),
  lecture: sv('<path d="M8 5l11 7-11 7z" fill="currentColor"/>', 20),
  egliseMini: `<g fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M-5 6V-1h10v7M-7 6h14M0-9v5M-1.8-7.2h3.6"/><path d="M0-4c-2.4 1.5-3.4 2.6-3.4 3.8h6.8C3.4-1.4 2.4-2.5 0-4z"/><path d="M-1.4 6V3.4a1.4 1.4 0 012.8 0V6"/></g>`
};
const ICONES_MENU = { aujourdhui: 'accueil', carte: 'carte', bible: 'bible', calendrier: 'calendrier', prieres: 'prieres' };
/* menu du bas : icônes d'origine (pleines pour l'onglet actif, en contour sinon), sans doré — à garder tel quel */
const icoMenu = (id, plein) => `v/icones/${ICONES_MENU[id]}${plein ? '' : '-contour'}.png?16`;
const ONGLETS = [
  ['aujourdhui', 'Aujourd’hui', '<path class="rempli" d="M4 10.2 12 3.5l8 6.7V19a2 2 0 01-2 2H6a2 2 0 01-2-2z"/><path class="creux" d="M10 21v-4.4a2 2 0 014 0V21"/>'],
  ['carte', 'Carte', '<path class="rempli" d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4" stroke="var(--fond)"/>'],
  ['bible', 'Bible', '<path class="rempli" d="M9.5 4h8.8A1.7 1.7 0 0120 5.7v12.6a1.7 1.7 0 01-1.7 1.7H9.5z"/><path class="rempli" d="M9.5 4 4.6 6.3a1.6 1.6 0 00-.9 1.4v12.1c0 .9.9 1.4 1.7 1L9.5 20z"/><path class="creux" d="M9.5 4.6v14.8"/><path class="creux" d="M14.8 7.6v6.2M12.6 9.9h4.4"/>'],
  ['calendrier', 'Calendrier', '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path class="rempli" d="M3.5 9.6V8a3 3 0 013-3h11a3 3 0 013 3v1.6z"/><path d="M8 3v3.6M16 3v3.6"/><g class="jours-pt"><circle cx="8" cy="13.2" r="1.05"/><circle cx="12" cy="13.2" r="1.05"/><circle cx="16" cy="13.2" r="1.05"/><circle cx="8" cy="17" r="1.05"/><circle cx="12" cy="17" r="1.05"/></g>'],
  ['prieres', 'Prières', '<circle class="rempli" cx="12" cy="4" r="1.6"/><circle class="rempli" cx="16.6" cy="5.6" r="1.6"/><circle class="rempli" cx="18.6" cy="10" r="1.6"/><circle class="rempli" cx="16.8" cy="14.4" r="1.6"/><circle class="rempli" cx="7.4" cy="5.6" r="1.6"/><circle class="rempli" cx="5.4" cy="10" r="1.6"/><circle class="rempli" cx="7.2" cy="14.4" r="1.6"/><path d="M12 16v6M10 19h4"/>']
];

/* ---------- outils ---------- */
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const JSEM = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const dateDe = (iso) => { const [a, m, j] = iso.split('-').map(Number); return new Date(a, m - 1, j); };
const isoDe = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const dateLongue = (iso) => { const d = dateDe(iso); return JSEM[d.getDay()] + ' ' + d.getDate() + ' ' + MOIS[d.getMonth()]; };
const dateCourte = (iso) => { const d = dateDe(iso); return d.getDate() + ' ' + MOIS[d.getMonth()]; };
const jourDonnees = () => D.JOURS[etat.jour] || D.JOURS[AUJ];
/* prière du soir à partir de l'heure choisie pour la notification du soir, jusqu'à l'heure choisie pour celle du matin */
const enMinutes = t => { const [h, m] = String(t).split(':').map(Number); return (h || 0) * 60 + (m || 0); };
const soir = () => { const d = new Date(), n = d.getHours() * 60 + d.getMinutes(), m = enMinutes(etat.heures.matin), s = enMinutes(etat.heures.soir);
  return m < s ? (n >= s || n < m) : (n >= s && n < m); };
/* Bible : avec une langue liturgique affichée sous chaque verset, l'affichage « En continu » n'est pas possible */
const paraBloque = () => etat.bilingue && !etat.latinSeul;
const calLib = () => etat.calendrier === 'julien' ? 'Calendrier julien' : 'Calendrier révisé';
/* orne = vrai : lettrine ornée (feuillage doré) pour toutes les lettres ; vies des saints */
const lettrine = (l, orne) => (orne && /^[A-Z]$/.test(l)) || ['C', 'I', 'N'].includes(l) ? `<img class="lettrine orne" src="v/lettrine-orne-${l}.png" alt="${l}">` : ['N', 'C', 'T', 'L', 'J'].includes(l) ? `<img class="lettrine" src="v/lettrine-${l}.svg" alt="${l}">` : `<span class="lettrine-txt">${l}</span>`;
const SILHOUETTE = '<svg viewBox="0 0 64 80" width="100%" height="100%" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="32" cy="30" r="13" fill="currentColor"/><path d="M8 80c0-15 10.7-25 24-25s24 10 24 25z" fill="currentColor"/></svg>';
const medaillon = (s) => s && s.medaillon ? `<span class="medaillon"><img src="${s.medaillon}" alt=""></span>` : `<span class="medaillon inconnu">${SILHOUETTE}</span>`;

/* ---------- bulle ---------- */
let bulleT;
function dire(msg) {
  const b = $('#bulle'); b.textContent = msg; b.classList.add('vue');
  clearTimeout(bulleT); bulleT = setTimeout(() => b.classList.remove('vue'), 2000);
}
window.dxDire = dire;

/* ---------- langue : anglais (Réglages → Langue). Seule l'interface est traduite (anglais.js) ;
   la Bible, les prières, les vies, les lectures, les hymnes et les citations restent en français ---------- */
etat.langue = lire('langue', 'fr');
const NON_TRADUIT = '.pa-texte,.vi-texte,.lc-texte,.versets,.bib-texte,.pr-texte,.hymne .lecture,.lire-verset .it,.cit-ton blockquote,.bib-cite,.bib-sauv blockquote,script,style,svg,textarea';
function traduireTexte(s) {
  const t = s.replace(/\s+/g, ' ').trim();
  if (!t || !window.EN) return null;
  if (EN.t[t] != null) return s.replace(t, EN.t[t]);
  let x = t; for (const [m, r] of EN.r) x = x.replace(m, r);
  return x === t ? null : s.replace(t, x);
}
function traduireNoeud(n) {
  if (etat.langue !== 'en') return;
  if (n.nodeType === 3) {
    const p = n.parentElement; if (!p || p.closest(NON_TRADUIT)) return;
    const v = traduireTexte(n.nodeValue); if (v != null && v !== n.nodeValue) n.nodeValue = v; return;
  }
  if (n.nodeType !== 1 || n.closest(NON_TRADUIT)) return;
  const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT); let t; const liste = [];
  while ((t = w.nextNode())) liste.push(t);
  liste.forEach(traduireNoeud);
  [n, ...n.querySelectorAll('[aria-label],[placeholder],[title]')].forEach(e => ['aria-label', 'placeholder', 'title'].forEach(a => {
    const v = e.getAttribute && e.getAttribute(a); if (!v) return; const r = traduireTexte(v); if (r != null && r !== v) e.setAttribute(a, r);
  }));
}
new MutationObserver(ms => { if (etat.langue !== 'en') return; for (const m of ms) {
  if (m.type === 'characterData') traduireNoeud(m.target); else m.addedNodes.forEach(traduireNoeud);
} }).observe(document.body, { subtree: true, childList: true, characterData: true });
function appliquerLangue() { document.documentElement.lang = etat.langue === 'en' ? 'en' : 'fr'; if (etat.langue === 'en') traduireNoeud(document.body); }

/* ---------- thème ---------- */
const media = matchMedia('(prefers-color-scheme: dark)');
function appliquerTheme() {
  let t = etat.theme === 'auto' ? (media.matches ? 'profond' : 'clair') : etat.theme; /* sombre par défaut : le noir */
  /* dans la Bible, le fond de lecture choisi passe avant le thème de l'app */
  const fb = route && route.nom === 'bible' ? etat.fondBible : 'auto';
  if (fb === 'blanc' || fb === 'creme') t = 'clair'; else if (fb === 'sombre') t = 'sombre'; else if (fb === 'noir') t = 'profond';
  if (fb === 'creme') document.documentElement.dataset.creme = ''; else delete document.documentElement.dataset.creme;
  /* « profond » : le mode sombre, en noir pur (mêmes règles, couleurs plus profondes) */
  document.documentElement.dataset.dx = t === 'profond' ? 'sombre' : t;
  if (t === 'profond') document.documentElement.dataset.profond = ''; else delete document.documentElement.dataset.profond;
  const m = $('meta[name=theme-color]'); if (m) m.content = t === 'profond' ? '#000000' : t === 'sombre' ? '#141414' : fb === 'creme' ? '#f6efdf' : '#ffffff';
  if (window.dxThemeChange) window.dxThemeChange(etat.theme);
}
media.addEventListener('change', () => etat.theme === 'auto' && appliquerTheme());
window.dxTheme = (t) => { etat.theme = t; ecrire('theme', t); appliquerTheme(); if (route.nom === 'parametres') rendre(); };

/* ---------- routes ---------- */
let route = { nom: 'aujourdhui', p: null };
function lireHash() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'aujourdhui';
  const i = h.indexOf('-');
  const nom = i < 0 ? h : h.slice(0, i), p = i < 0 ? null : h.slice(i + 1);
  return PAGES[nom] ? { nom, p } : { nom: 'aujourdhui', p: null };
}
function aller(cible) {
  etat.menu = false;
  if ('#' + cible === location.hash) { defile.scrollTo({ top: 0, behavior: 'smooth' }); return; }
  etat.pile.push(location.hash.slice(1) || 'aujourdhui');
  etat.avance = true; location.hash = cible;
}
window.dxAller = aller;
function retour() {
  const prec = etat.pile.pop();
  if (prec) { history.back(); } else location.hash = 'aujourdhui';
}
/* ouverture « façon iOS » : on retient le bloc touché (carte, saint, vidéo…) pour faire sortir la nouvelle page de celui-ci */
window.addEventListener('click', e => { /* sur window : passe avant les autres gestionnaires (prières, calendrier…) */
  const b = e.target.closest('[data-go], [data-act]'); if (!b || !defile.contains(b) || b.closest('.feuille') || b.matches('.lien-souligne, .puce, .seg *, .pt')) return;
  const r = b.getBoundingClientRect(); if (r.width < 80 || r.height < 50) return;
  etat.zoom = { r, t: Date.now(), rayon: parseFloat(getComputedStyle(b).borderTopLeftRadius) || 18 };
}, true);
/* position de défilement de chaque page : au retour, on revient là où on était */
const positions = {};
defile.addEventListener('scroll', () => { if (!etat.restaure) positions[location.hash || '#aujourdhui'] = defile.scrollTop; flouFond(); }, { passive: true });
/* fond immobile : plus on descend sous le calendrier, plus il est flou (fondu entre l'image nette et sa copie floutée) */
function flouFond() {
  {
    const fp = document.getElementById('fond-page'); if (!fp) return;
    const net = fp.querySelector('[data-fond]'), flou = fp.querySelector('.fond-flou'); if (!net || !flou) return;
    /* plus de flou progressif : le fond garde le léger flou de l'arrivée sur la page, sans changer en faisant défiler */
    flou.style.setProperty('--flou', 0); net.style.setProperty('--net', 1); fp.style.opacity = ''; return;
    const t = Math.max(0, Math.min(1, (defile.scrollTop - 140) / 320)), e = t * t * (3 - 2 * t);
    flou.style.setProperty('--flou', e);
    net.style.setProperty('--net', 1 - e * .6);
    /* plus bas encore, l'image s'assombrit sans disparaître : elle reste visible, assez sombre (jamais un fond uni noir) */
    const fin = Math.max(600, Math.min(900, defile.scrollHeight - defile.clientHeight - 20)), u = Math.max(0, Math.min(1, (defile.scrollTop - 380) / (fin - 380))), eu = u * u * (3 - 2 * u);
    fp.style.opacity = (1 - eu * .2).toFixed(3);
  }
}
addEventListener('hashchange', () => { route = lireHash(); etat.verset = null; rendre(true); });

/* ---------- barre du haut ---------- */
/* photo du compte (icône du saint patron), sinon l'initiale, sinon une silhouette */
function photoProfil() {
  const c = etat.compte, im = c && c.patron && imageSaint(c.patron);
  if (im) return `<span class="ib-av"><img src="${im}" alt=""></span>`;
  if (c && c.prenom) return `<span class="ib-av ib-av-l">${esc(c.prenom[0].toUpperCase())}</span>`;
  return `<span class="ib-av ib-av-vide"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="8.6" r="3.9" fill="currentColor"/><path d="M4.6 19.4c.9-3.6 3.9-6 7.4-6s6.5 2.4 7.4 6c.15.6-.3 1.1-.9 1.1H5.5c-.6 0-1.05-.5-.9-1.1z" fill="currentColor"/></svg></span>`;
}
/* Bible : la barre « Jean 1 » est placée sous le logo (17 points sous son milieu), mesurée sur l'écran */
function calerBarreBible() {
  const lg = $('#haut .logo'); if (!lg || route.nom !== 'bible' || document.documentElement.classList.contains('haut-cache')) return;
  const k = app.getBoundingClientRect().width / app.offsetWidth || 1, r = lg.getBoundingClientRect();
  const y = (r.top + r.height / 2 - defile.getBoundingClientRect().top) / k - (parseFloat(getComputedStyle(defile).paddingTop) || 0);
  if (y > 20 && y < 200) document.documentElement.style.setProperty('--bib-haut', Math.round(y + 17) + 'px');
}
/* (mesure abandonnée : la position suit la zone de l'heure en CSS) */
function barreHaut(cfg) {
  const logo = `<button class="logo" data-go="aujourdhui" aria-label="Doxologie, accueil"><img src="v/logo-couleur.svg" alt=""><span>Doxologie</span></button>`;
  let g = cfg.sansLogo ? '<span aria-hidden="true"></span>' : logo, d = '';
  if (cfg.haut === 'retour') g = `<button class="ib verre retour" ${cfg.retourVers ? `data-go="${cfg.retourVers}"` : 'data-act="retour"'} aria-label="Retour">${I.gauche}</button>`;
  if (cfg.haut === 'fermer') d = `<button class="ib verre fermer-haut" data-act="retour" aria-label="Fermer">${I.croix}</button>`;
  else if (cfg.haut === 'retour') d = `<button class="ib ib-profil" data-act="menu" aria-label="Profil et menu">${photoProfil()}</button>`;
  else {
    d = etat.menu
      ? `<button class="ib verre" data-act="notifs" aria-label="Notifications">${I.cloche}</button><button class="ib verre ib-profil-menu" data-go="parametres" aria-label="Profil et réglages">${photoProfil()}</button><button class="ib verre" data-act="menu" aria-label="Fermer le menu">${I.croix}</button>`
      : `${route.nom === 'bible' || route.nom === 'aujourdhui' || (PAGES[route.nom] || {}).onglet === 'carte' ? '' : `<button class="ib" data-act="recherche" aria-label="Rechercher">${I.loupe}</button>`}<button class="ib ib-profil" data-act="menu" aria-label="Profil et menu">${photoProfil()}</button>`;
  }
  const nomRevient = haut.classList.contains('menu-ouvert') && !etat.menu; /* menu refermé : le nom « Doxologie » revient en fondu */
  haut.className = 'haut' + (cfg.image ? ' sur-image' : '') + (etat.menu ? ' menu-ouvert' : '') + (nomRevient ? ' nom-revient' : '');
  /* barre inchangée : on ne la redessine pas (sinon les icônes rejouent leur apparition, effet de flash) */
  const html = g + `<div class="icones">${d}</div>`; if (haut._html !== html) { haut.innerHTML = html; haut._html = html; }
}
function majVoile() { const hx = document.querySelector('.heros2'); /* accueil : le dégradé du haut reste tant que l'image du saint passe sous la barre */
  haut.classList.toggle('voile', defile.scrollTop > (hx ? hx.offsetHeight - 150 : 30)); haut.style.setProperty('--voile-haut', Math.min(1, defile.scrollTop / 90).toFixed(3)); const h = $('#enhaut'); if (h) h.hidden = defile.scrollTop < 900; }
defile.addEventListener('scroll', majVoile, { passive: true });
let bibY = 0;
defile.addEventListener('scroll', () => {
  const y = defile.scrollTop, d = y - bibY, racine = document.documentElement;
  const bible = !!defile.querySelector('.bib-barre:not(.fixe)');
  if (!bible || y < 90 || racine.classList.contains('bib-cherche-on')) racine.classList.remove('bib-cache');
  else if (d > 6) racine.classList.add('bib-cache');
  else if (d < -6) racine.classList.remove('bib-cache');
  /* toutes les pages : en descendant, le logo, le nom et les boutons du haut s'effacent ; ils reviennent dès qu'on remonte */
  if (bible || y < 90 || haut.classList.contains('menu-ouvert') || PAGES[route.nom]?.plein) racine.classList.remove('haut-cache');
  else if (d > 6) racine.classList.add('haut-cache');
  else if (d < -6) racine.classList.remove('haut-cache');
  if (Math.abs(d) > 6 || y < 90) bibY = y;
}, { passive: true });
/* Héros de l'accueil : même animation au défilement que sur le site (l'image descend plus lentement et se rapproche,
   le titre, la date puis le texte montent et s'effacent par étages, les petits traits disparaissent en premier) */
let herosRaf = 0;
function herosDefilement() {
  herosRaf = 0;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const y = defile.scrollTop, H = defile.clientHeight;
  /* image de fond des autres pages (vie d'un saint, lectures, hymnographie…) : même mouvement que sur le site */
  const fond = document.querySelector('.heros > img, .heros-hymno > img');
  if (fond) { const m = Math.min(1, Math.max(0, y / H)); fond.style.transform = `translate3d(0, ${22 * m}%, 0) scale(${1 + .14 * m})`; }
  const h = document.querySelector('.heros2'); if (!h) return;
  const t = (a, b) => Math.min(1, Math.max(0, (y - a * H) / ((b - a) * H)));
  const im = h.querySelector('.heros2-imgs'), m = t(0, 1);
  if (im) im.style.transform = `translate3d(0, ${22 * m}%, 0) scale(${1 + .14 * m})`;
  /* mode clair : voile blanc du bas de l'image, plus fort à mesure qu'on descend (« Bonjour… » ne se superpose plus à l'image) */
  h.style.setProperty('--blanchir', t(0, .5).toFixed(3));
  /* le texte reste posé sur l'image (il glisse à la même vitesse qu'elle) et s'efface avant d'en atteindre le haut */
  /* tout le bloc de texte (titre, résumé, « Lire la vie », date) s'efface d'un seul tenant : l'apparition d'un nouveau saint ne peut plus le faire revenir */
  const tx = h.querySelector('.heros2-texte'); if (tx) { tx.style.translate = `0 ${Math.round(y * .153)}px`; tx.style.opacity = (1 - t(.1, .38)).toFixed(3); tx.style.pointerEvents = y > H * .38 ? 'none' : ''; /* s'efface un peu plus tard */ }
  const pts = h.querySelector('.heros2-points'); if (pts) { const k = t(.06, .24); pts.style.opacity = 1 - k; pts.style.transform = `translateY(${12 * k}px)`; }
}
defile.addEventListener('scroll', () => { if (!herosRaf) herosRaf = requestAnimationFrame(herosDefilement); }, { passive: true });

function barreOnglets(actif) {
  onglets.innerHTML = ONGLETS.map(([id, lib]) => `<button data-go="${id}" aria-label="${lib}" title="${lib}" ${id === actif ? 'aria-current="page"' : ''}><span class="ico" style="--ico:url(${icoMenu(id, id === actif)})" aria-hidden="true"></span><span class="lib">${{ aujourdhui: 'Accueil', carte: 'Carte', bible: 'Bible', calendrier: 'Calendrier', prieres: 'Prières' }[id]}</span></button>`).join('');
}

/* ---------- pages ---------- */
const PAGES = {};

/* Aujourd'hui : héros plein écran, un saint du jour par page (on glisse de l'un à l'autre) */
/* nom court pour les cartes « Fêtés ce jour » : « Saint » (ou « Sainte ») + le ou les prénoms seulement */
const TITRES_NOM = new Set('premier première évêque archevêque métropolite higoumène higoumène disciple disciples martyr martyrs moine moines moniale moniales confesseur confesseurs grand-martyr grande-martyre mégalomartyr hiéromartyr hiéromartyrs hiérarque apôtre apôtres prophète juste justes vénérable vénérables père pères mère prince princesse roi reine ermite stylite fondateur fondatrice patriarche pape diacre prêtre vierge vierges thaumaturge beaucoup autres autre compagnons compagnes leurs ses les nouveau nouveaux nouvelle saint sainte saints saintes bienheureux bienheureuse égale égal'.split(' '));
function nomCourt(nom) {
  const fem = /^(Sainte|Saintes|Bienheureuse)\b/.test(nom);
  let reste = nom.replace(/^(Vénérable Père|Vénérable Mère|Saints?|Saintes?|Bienheureux|Bienheureuse|Hiéromartyr)\s+/, '');
  const morceaux = reste.split(/\s*,\s*|\s+et\s+/);
  const prenoms = [];
  const titre = w => TITRES_NOM.has(w.toLowerCase()) || /^[a-zà-ÿ]/.test(w);
  morceaux.forEach(m => {
    let mots = m.trim().split(/\s+/).filter(Boolean);
    while (mots.length && /^(un|une|l’|le|la|Saint|Sainte)$/i.test(mots[0])) mots.shift();
    if (mots[0] && /^autre$/i.test(mots[0])) mots.shift();
    if (!prenoms.length) while (mots.length && titre(mots[0])) mots.shift();   // titres en tête : « Martyrs Moines et Confesseurs… »
    if (!mots.length || titre(mots[0])) return;                                // « Premier Évêque… », « Beaucoup d’autres »
    prenoms.push(mots[0]);
  });
  if (!prenoms.length) return nom;
  const liste = prenoms.length === 2 ? prenoms.join(' et ') : prenoms.join(', ');
  return `${fem ? 'Sainte' : 'Saint'} ${liste}`;
}
function titreCarte(nom) {
  const m = nom.match(/^(Vénérable Père|Saint et Grand-Martyr|Saint Hiéromartyr|Hiéromartyr|Bienheureux|Bienheureuse|Sainte|Saint)\s+(.+)$/);
  return m ? `<span class="pre">${esc(m[1])}</span><span class="n">${esc(m[2])}</span>` : `<span class="n">${esc(nom)}</span>`;
}
/* nom de la paroisse sans « Cathédrale », « Église »… : « Cathédrale de la Sainte-Trinité » → « Sainte-Trinité » */
const nomParoisse = n => { const c = String(n).replace(/^(Cathédrale|Église|Eglise|Paroisse|Chapelle|Communauté)\s+((orthodoxe|russe|grecque|roumaine|serbe|géorgienne|bulgare)\s+)*(de la |de l’|de l'|du |des |de )?/i, '').trim(); return c ? c[0].toUpperCase() + c.slice(1) : n; };
/* jour de fête de l'utilisateur : celle de son saint patron */
const FETES_PATRONS = { 'Séraphim de Sarov': '2 janvier', 'Nicolas de Myre': '6 décembre', 'Marie': '15 août', 'Jean le Théologien': '26 septembre', 'Irénée de Lyon': '23 août', 'Catherine': '25 novembre', 'Anne': '25 juillet', 'Pierre': '29 juin', 'Paul': '29 juin', 'Hélène': '21 mai', 'Nectaire d’Égine': '9 novembre', 'Sophie': '17 septembre', 'Jean de Changhaï': '2 juillet', 'Xénia de Pétersbourg': '24 janvier', 'Germain d’Auxerre': '31 juillet', 'Paisios l’Athonite': '12 juillet', 'Basile le Grand': '1er janvier', 'Jean Chrysostome': '13 novembre', 'Cyrille d’Alexandrie': '18 janvier', 'Augustin d’Hippone': '15 juin' };
const MOIS_ABR = { 'janv.': 'janvier', 'févr.': 'février', 'oct.': 'octobre', 'nov.': 'novembre', 'déc.': 'décembre', 'sept.': 'septembre', 'juil.': 'juillet', 'avr.': 'avril' };
function feteUtilisateur() {
  const p = (etat.compte && etat.compte.patron) || lire('patron', ''); if (!p) return null;
  const sansSaint = n => nomCourt(n).replace(/^(Saint|Sainte|Ste?)\s+/, '');
  const id = Object.keys(D.SAINTS).find(k => sansSaint(D.SAINTS[k].nom) === p);
  const g = D.SAINTS_GAULOIS.find(s => s.nom.replace(/^(Saint|Sainte)\s+/, '').replace(/ de (Paris|Reims)$/, '') === p);
  let f = (id && D.SAINTS[id].fete) || (g && g.fete) || FETES_PATRONS[p] || '';
  f = f.replace(/\b(janv\.|févr\.|avr\.|juil\.|sept\.|oct\.|nov\.|déc\.)/, m => MOIS_ABR[m]);
  return { patron: p, fete: f, id };
}
const puceFete = () => { const f = feteUtilisateur(), ic = sv('<path d="M12 3.2l2.5 5.4 5.8.6-4.3 4 1.2 5.8L12 16.1 6.8 19l1.2-5.8-4.3-4 5.8-.6z"/>', 13);
  if (!f) return `<button class="puce puce-fete" data-act="fete">${ic}<span class="puce-txt">Votre fête</span></button>`;
  return `<button class="puce puce-fete" data-act="fete" aria-label="Votre fête : ${esc(f.fete || 'à préciser')}, saint ${esc(f.patron)}">${ic}<span class="puce-txt">${f.fete ? 'Fête · ' + esc(f.fete) : 'Votre fête'}</span></button>`; };
function titreSaint(nom) {
  const m = nom.match(/^(Vénérable Père|Saint et Grand-Martyr|Sainte|Saint)\s+(.+)$/);
  const lg = t => t.length > 20 ? ' class="nom-tres-long"' : t.length > 15 ? ' class="nom-long"' : ''; /* noms complets (ville, titre) : un peu plus petits s'ils sont longs */
  return m ? `<span class="h-saint">${esc(m[1])}</span><em${lg(m[2])}>${esc(m[2])}</em>` : `<em${lg(nom)}>${esc(nom)}</em>`;
}
/* saints mis en avant dans le héros (3 au plus, avec image) ; « Fêtés ce jour » montre les autres */
/* saints du héros : ceux mis en avant (heros) d'abord, puis le saint du jour et les autres fêtés */
const idsHeros = j => [...(j.heros || []), j.une, ...(j.fetes || [])].filter((id, i, t) => D.SAINTS[id] && D.SAINTS[id].image && t.indexOf(id) === i).slice(0, 3 + (j.heros || []).length);
function herosAccueil(j) {
  const ids = idsHeros(j);
  const date = dateLongue(etat.jour); const dateC = date[0].toUpperCase() + date.slice(1);
  const livre = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.2 3.5h11.3c.6 0 1 .4 1 1v15H7.3a2.3 2.3 0 0 1-2.3-2.3V4.7c0-.7.5-1.2 1.2-1.2z"/><path d="M5 17.2c0-1.2 1-2.2 2.3-2.2h11.2"/><path d="M11.8 6.6v6M9.4 8.7h4.8"/></svg>';
  const v = lire('lecture', 0);
  /* une diapo par saint, puis « Reprendre la lecture » ; on passe de l'une à l'autre en fondu */
  const diapos = [...ids.map(id => { const s = D.SAINTS[id]; return {
    img: s.image, titre: titreSaint(s.nomHeros || nomCourt(s.nom)),
    corps: `<p class="resume">${esc(s.extrait || `${s.type} · fêté le ${s.fete}`)}</p><button class="cta cta-vie" data-go="saint-${id}"><span>Lire la vie</span>${sv('<path d="M5 12h14M13 6l6 6-6 6"/>', 18)}</button><p class="lus">${sv('<path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>', 14)}${nbLecteurs(id).toLocaleString('fr-FR')} personnes ont lu sa vie</p>` }; })
];
  const on = i => i ? '' : ' on';
  return `<div class="heros2" data-saints="${ids.length}"><div class="heros2-diapo">
    <div class="heros2-imgs">${diapos.map((d, i) => `<img class="fondu${on(i)}${i === ids.length ? ' flou' : ''}" src="${d.img}" alt="">`).join('')}</div>
    <div class="heros2-texte">
      <div class="pile pile-blocs">${diapos.map((d, i) => `<div class="bloc fondu${on(i)}${i === ids.length ? ' bloc-bible' : ''}">${d.avant || ""}<h1>${d.titre}</h1>${i < ids.length ? '<span class="date place" aria-hidden="true"></span>' : `<span class="date">Jean 1, verset ${v + 1}</span>`}<div class="corps">${d.corps}</div></div>`).join('')}</div>
      <span class="date date-fixe"><button class="date-fl" data-act="jour-1" aria-label="Jour précédent">${I.gauche}</button><span class="date-txt">${dateC}</span><button class="date-fl" data-act="jour+1" aria-label="Jour suivant">${I.droite}</button></span>
    </div></div>
    <div class="heros2-points">${diapos.map((_, i) => `<button class="pt" aria-label="Diapo ${i + 1}"><i${on(i) ? ' class="on"' : ''}></i></button>`).join('')}</div></div>`;
}
/* Changement de jour dans le héros : l'ancienne image s'efface en douceur pendant que le nouveau saint glisse depuis le côté choisi */
/* nombre de lecteurs d'une vie (démo : chiffre fixe calculé à partir du nom ; dans la vraie app, compté par le serveur) */
function nbLecteurs(id) { let h = 7; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) % 100003; return 380 + h % 4200; }
function changerJourHeros(sens) {
  const avant = $('.heros2 .heros2-imgs img.on');
  const src = avant && avant.getAttribute('src'), flou = avant && avant.classList.contains('flou');
  const plAvant = $('.heros2 .pile-blocs .bloc.on .place'), topAvant = plAvant ? plAvant.offsetTop + 'px' : ''; /* la date garde sa place pendant le glissement */
  rendre();
  const h = $('.heros2'); if (!h || !src) return;
  const o = document.createElement('img'); o.className = 'heros2-ancien' + (flou ? ' flou' : ''); o.src = src; o.alt = '';
  h.querySelector('.heros2-imgs').append(o);
  h.classList.remove('jour-suiv', 'jour-prec'); void h.offsetWidth;
  h.classList.add(sens > 0 ? 'jour-suiv' : 'jour-prec');
  /* replace la date sur l'emplacement du saint une fois la mise en page faite */
  const caler = () => { const df = h.querySelector('.date-fixe'), pl = h.querySelector('.pile-blocs .bloc.on .place'); if (df && pl) df.style.top = pl.offsetTop + 'px'; }; /* position dans la mise en page (sans les transformations de l'animation), comme pour le changement de diapo */
  const dfn = h.querySelector('.date-fixe'); if (dfn && topAvant) dfn.style.top = topAvant; else caler();
  setTimeout(() => { o.remove(); h.classList.remove('jour-suiv', 'jour-prec'); caler(); }, 1000);
}
/* Héros : une diapo toutes les 10 s, en fondu ; glisser du doigt pour changer ; le petit trait actif se remplit */
const HEROS_MS = 10000;
let herosEl = null, herosEtape = 0, herosDebut = 0, herosGarde = null;
/* teinte du héros : la couleur d'ensemble du bas de l'image, qui se fond ensuite dans le fond de page */
const TEINTES = {};
function teinteImage(img) {
  const src = img.getAttribute('src');
  if (TEINTES[src]) return Promise.resolve(TEINTES[src]);
  return (img.complete && img.naturalWidth ? Promise.resolve() : new Promise(r => { img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true }); })).then(() => {
    try {
      const c = document.createElement('canvas'); c.width = 24; c.height = 24; const x = c.getContext('2d', { willReadFrequently: true });
      x.drawImage(img, 0, img.naturalHeight * .45, img.naturalWidth, img.naturalHeight * .4, 0, 0, 24, 24);
      const d = x.getImageData(0, 0, 24, 24).data; let r = 0, g = 0, b = 0, n = 0;
      for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
      r /= n; g /= n; b /= n;
      /* un peu plus vive et plus claire, pour une transition douce vers le blanc */
      const m = (r + g + b) / 3, sat = 1.25, cl = .18;
      const f = v => Math.round(Math.min(255, (m + (v - m) * sat) * (1 - cl) + 255 * cl));
      return (TEINTES[src] = `rgb(${f(r)}, ${f(g)}, ${f(b)})`);
    } catch (e) { return null; }
  });
}
function teinteHeros(h, k) {
  const img = h.querySelectorAll('.heros2-imgs img')[k]; if (!img) return;
  teinteImage(img).then(t => { if (t && herosEtape === k) h.style.setProperty('--teinte', t); });
}
function herosMontrer(h, k) {
  const ns = +h.dataset.saints, pts = h.querySelectorAll('.heros2-points i');
  herosEtape = k; herosDebut = Date.now(); h.classList.remove('heros-retour');
  const choisir = (sel, idx) => { const c = h.querySelector(sel); [...c.children].filter(x => !x.classList.contains('dx-charge') && !x.classList.contains('heros2-ancien')).forEach((x, i) => x.classList.toggle('on', i === idx)); }; /* seulement les vraies diapos (pas le logo de chargement) */
  choisir('.heros2-imgs', k); choisir('.pile-blocs', k); teinteHeros(h, k);
  /* la date reste fixe : posée sur l'emplacement réservé du saint affiché (même hauteur pour tous) */
  const df = h.querySelector('.date-fixe'), pl = h.querySelectorAll('.pile-blocs .bloc')[k].querySelector('.place');
  df.classList.toggle('cache', !pl); if (pl && !h.classList.contains('jour-suiv') && !h.classList.contains('jour-prec')) df.style.top = pl.offsetTop + 'px'; /* pendant le changement de jour, la mise en page bouge : on ne la mesure pas */
  pts.forEach((x, i) => { x.classList.remove('on', 'fait'); if (i < k) x.classList.add('fait'); });
  void pts[k].offsetWidth; pts[k].classList.add('on');
}
/* changement à la main (trait ou doigt) : même cadence qu'en automatique, pas plus d'un saint toutes les 1,7 s (le temps du fondu) */
let herosMain = 0; const herosLibre = () => { if (Date.now() - herosMain < 1700) return false; herosMain = Date.now(); return true; };
document.addEventListener('click', e => { const b = e.target.closest('.heros2-points .pt'); if (!b) return; const h = b.closest('.heros2'); if (!herosLibre()) return; herosMontrer(h, [...h.querySelectorAll('.heros2-points .pt')].indexOf(b)); }, true);
let herosX = null;
document.addEventListener('pointerdown', e => { herosX = e.target.closest('.heros2') ? e.clientX : null; }, true);
document.addEventListener('pointerup', e => {
  const h = e.target.closest('.heros2'); if (herosX == null || !h) return;
  const dx = e.clientX - herosX, n = h.querySelectorAll('.heros2-points i').length; herosX = null;
  if (Math.abs(dx) > 40 && herosLibre()) herosMontrer(h, (herosEtape + (dx < 0 ? 1 : n - 1)) % n);
}, true);
function herosTic() {
  const h = document.querySelector('.heros2');
  if (!h) { if (herosEl) herosGarde = { k: herosEtape, ecoule: Date.now() - herosDebut }; herosEl = null; return; }
  if (h !== herosEl) { herosEl = h;
    /* retour sur l'accueil : on reprend le même saint, au même point, sans rejouer les apparitions */
    if (etat.herosRetour && herosGarde) { etat.herosRetour = false; const g = herosGarde; herosGarde = null;
      herosMontrer(h, Math.min(g.k, h.querySelectorAll('.heros2-points i').length - 1)); h.classList.add('heros-retour'); /* retiré au prochain saint */
      herosDebut = Date.now() - g.ecoule; const pt = h.querySelector('.heros2-points i.on'); if (pt) pt.style.animationDelay = `-${g.ecoule}ms`;
      return; }
    herosMontrer(h, 0); return; }
  if (document.hidden || document.querySelector('#lancement:not(.part)')) { herosDebut = Date.now(); return; } /* pendant l'écran de lancement, le premier saint attend */
  if (Date.now() - herosDebut >= HEROS_MS) herosMontrer(h, (herosEtape + 1) % h.querySelectorAll('.heros2-points i').length);
}
setInterval(herosTic, 200);

/* Radio Doxologie : flux continu du site (Icecast), titre lu sur la page d'état toutes les 20 s */
const RADIO = { flux: 'https://direct.doxologie.fr/radio', etat: 'https://direct.doxologie.fr/status-json.xsl', audio: null, titre: 'Chants liturgiques, en continu', joue: false, charge: false };
/* secours : si le flux est bloqué (ex. dans l'artefact claude.ai), on joue des chants de la radio fournis avec l'app */
RADIO.chants = [{"src": "v/radio/byzantins-002.mp3", "titre": "Tropaires après le ps. 50 (en temps ordinaire) · Stoudion"}, {"src": "v/radio/byzantins-003.mp3", "titre": "Prokimenon (dimanche matin) - Mode 2"}, {"src": "v/radio/byzantins-004.mp3", "titre": "Le Seigneur est Dieu, Apolytikion, Théotokion et Cathismes - Mode 2 · Stoudion"}, {"src": "v/radio/polyphoniques-001.mp3", "titre": "Херувимская песнь (А) · М. Анцев"}, {"src": "v/radio/polyphoniques-002.mp3", "titre": "Единородный Сыне · М. Анцев"}, {"src": "v/radio/polyphoniques-003.mp3", "titre": "Приидите, поклонимся · М. Анцев"}]; RADIO.local = false; RADIO.k = 0;
/* à la demande : les listes du site (data/radio.json) ; « l » = copie jointe à l'app, lisible même si le site est bloqué */
RADIO.listes = [{"id": "byzantins", "titre": "Chants byzantins", "chants": [{"t": "Των Χριστουγέννων (2025). 35. Χερουβικόν Παπανικολάου. Ἦχος α΄", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/001.mp3"}, {"t": "Tropaires après le ps. 50 (en temps ordinaire)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/002.mp3", "a": "Stoudion", "l": "v/radio/byzantins-002.mp3"}, {"t": "Prokimenon (dimanche matin) - Mode 2", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/003.mp3", "l": "v/radio/byzantins-003.mp3"}, {"t": "Le Seigneur est Dieu, Apolytikion, Théotokion et Cathismes - Mode 2", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/004.mp3", "a": "Stoudion", "l": "v/radio/byzantins-004.mp3"}, {"t": "Laudes (Mode 2) , Éothinon 11, Doxologies (Mode 2)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/005.mp3", "a": "Stoudion"}, {"t": "Catavasie de la Croix et plus vénérable que les Chérubins - Mode 8", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/006.mp3", "a": "Stoudion"}, {"t": "Exapostilaire fixe des dimanches et Exapostilaire 11", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/007.mp3", "a": "Stoudion"}, {"t": "Antiennes des Anavathmi - Mode 2", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/008.mp3", "a": "Stoudion/Hamatoura"}, {"t": "Apolytikion et Théotokion - Mode 2", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/009.mp3"}, {"t": "Théotokion dogmatique Mode 2, lumière joyeuse, prokimenon du samedi soir", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/010.mp3"}, {"t": "Stichères du lucernaire du samedi soir - Mode 2 - deuxième partie", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/011.mp3"}, {"t": "Δόξα του Οσίου Δανιήλ του Κατουνακιώτου. Ψάλλουν οι Δανιηλαίοι (Slava Sfântului Daniil Katunakiotul)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/012.mp3"}, {"t": "Δοξολογία ήχος πλ α' πεντάφωνος - Γεώργιου Βιολάκη. Ψαλλει ο Γέρων Δαμασκηνός και o π. Χερουβείμ.", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/013.mp3"}, {"t": "Seigneur je crie vers Toi, Stichologie, Stichères - Mode 2 - première partie", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/014.mp3"}, {"t": "Vous tous qui avez été baptisés en christ", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/015.mp3", "a": "Stoudion"}, {"t": "Le Christ est ressuscité", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/016.mp3", "a": "Stoudion"}, {"t": "Seigneur je crie vers toi - Mode 1", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/017.mp3", "a": "Stoudion"}, {"t": "ΘΕΟΤΟΚΕ ΠΑΡΘΕΝΕ ΜΠΕΡΕΚΕΤΟΥ ΔΑΝΙΗΛΑΙΟΙ", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/018.mp3"}, {"t": "Πολυέλαιοι. Ψάλλει ο γέρων Εφραίμ Ξηροποταμινός ( † 5/12/1984 )", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/019.mp3"}, {"t": "Δοξαστικό Εσπερινού Αγ Γεωργίου, πλ. Β, Ιακ. Πρωτοψ. και Θεοτόκε Παρθένε. Ψάλλει ο Γέρων Δαμασκηνός.", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/020.mp3"}, {"t": "Χερουβικό, ήχος γ΄", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/021.mp3"}, {"t": "π. Ιωάννης Χαματουρίτης - Γεύσασθε και ίδετε", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/022.mp3"}, {"t": "اليوم الذي لا يدنى منه. باللحن الثامن آداء الراهب يوحنا الحمطوري!", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/023.mp3"}, {"t": "Βατοπαιδινοί - Πάντα εν σοφία", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/024.mp3"}, {"t": "π Ακάκιος Δανιηλίδης - ''Άξιον εστίν'', ανωνύμου, Ήχος πλ β'", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/025.mp3"}, {"t": "\"ΚΡΑΤΗΜΑ-ΤΕΡΙΡΕΜ\" ΠΛ.Α' ΧΡΥΣΑΦΟΥ ΑΠΟ ΑΝΑΣΤΑΣΕΩΣ ΗΜΕΡΑ.ΝΙΚΟΥ ΔΗΜΗΤΡΙΟΣ", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/026.mp3"}, {"t": "Α΄Ωδή κανόνων Χριστουγέννων, ήχος α΄ - Γέρων Δανιήλ - μον. Στέφανος Δανιηλίδης", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/027.mp3"}, {"t": "AΞΙΟΝ ΕΣΤΙΝ بواجب الاستئهال للمرتل ثيوفان .آداء الراهب سيرافيم الحمطوري باللحن الثامن", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/028.mp3"}, {"t": "L’ange criait à la pleine de grâce", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/029.mp3", "a": "Stoudion"}, {"t": "Jour de la Résurrection", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/030.mp3", "a": "Stoudion"}, {"t": "En toi se réjouit pleine de grâce", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/031.mp3", "a": "Fedon Nicolaou"}, {"t": "Άξιον εστίν Νεκταρίου Βλάχου, Ήχος Α΄ - Βασίλειος Πρασσάς", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/032.mp3"}, {"t": "Δοξολογία ηχ. πλ. Δ’ - Ιωάννης Χασανίδης, μέλος Ι. Χασανίδη", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/byzantins/033.mp3"}]}, {"id": "polyphoniques", "titre": "Chants polyphoniques", "chants": [{"t": "Херувимская песнь (А)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/001.mp3", "a": "M. Antsev", "l": "v/radio/polyphoniques-001.mp3"}, {"t": "Единородный Сыне", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/002.mp3", "a": "M. Antsev", "l": "v/radio/polyphoniques-002.mp3"}, {"t": "Приидите, поклонимся", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/003.mp3", "a": "M. Antsev", "l": "v/radio/polyphoniques-003.mp3"}, {"t": "Трисвятое", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/004.mp3", "a": "M. Antsev"}, {"t": "Аллилуйя, Слава Тебе Боже", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/005.mp3", "a": "M. Antsev"}, {"t": "Херувимская песнь (вариант Б)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/006.mp3", "a": "M. Antsev"}, {"t": "Просительная ектения, Отца и Сына", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/007.mp3", "a": "M. Antsev"}, {"t": "Символ веры", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/008.mp3", "a": "M. Antsev"}, {"t": "Милость мира", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/009.mp3", "a": "M. Antsev"}, {"t": "Тебе поем (Вариант А)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/010.mp3", "a": "M. Antsev"}, {"t": "Тебе поем (Вариант Б)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/011.mp3", "a": "M. Antsev"}, {"t": "Достойно есть (вариант А)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/012.mp3", "a": "M. Antsev"}, {"t": "Достойно есть (вариант Б)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/013.mp3", "a": "M. Antsev"}, {"t": "Отче наш, Един свят", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/014.mp3", "a": "M. Antsev"}, {"t": "Хвалите Господа с небес (воскресный причастен)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/015.mp3", "a": "M. Antsev"}, {"t": "Окончание Литургии", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/016.mp3", "a": "M. Antsev"}, {"t": "Конец Литургии, Многолетие", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/017.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "По Отче наш", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/018.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Просительная ектения", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/019.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Достойно есть", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/020.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Милость мира", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/021.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Просительная ектения, Отца и Сына", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/022.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Херувимская песнь", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/023.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Сугубая, Заупокойная, Малые ектении", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/024.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Аллилуия", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/025.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Святый Боже", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/026.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Приидите, поклонимся (гарм. греч. расп.)", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/027.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Блаженны", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/028.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Единородный сыне (7-й глас, гарм.сокр. киев. расп.), малая ектения.", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/029.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "1-й и 2-й Антифоны (излож.обих.расп.), малая ектения", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/030.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Великая ектения", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/031.mp3", "a": "Hiérodiacre Michée (Sorret)"}, {"t": "Херувимская песнь", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/032.mp3", "a": "Chœur du monastère de la Rencontre (Sretensky)"}, {"t": "Величит душа моя Господа", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/033.mp3", "a": "Chœur du monastère de la Rencontre (Sretensky)"}, {"t": "С нами Бог, разумейте, языцы, и покаряйтеся", "u": "https://pub-3a8abc22c58f4641a7ec35973bf093b1.r2.dev/polyphoniques/034.mp3", "a": "Chœur des frères du monastère de Valaam"}]}];
RADIO.dem = null; RADIO.bloque = false;
RADIO.listes.forEach(x => x.chants.forEach((c, i) => { c.k = x.id + '/' + String(i + 1).padStart(3, '0'); }));
/* titres français des chants en grec, slavon, latin (data/radio-titres-fr.json du site) */
RADIO.titresFr = {"Των Χριστουγέννων (2025). 35. Χερουβικόν Παπανικολάου. Ἦχος α΄": "Hymne chérubique de Papanikolaou, ton 1", "Δόξα του Οσίου Δανιήλ του Κατουνακιώτου. Ψάλλουν οι Δανιηλαίοι (Slava Sfântului Daniil Katunakiotul)": "Doxastikon de saint Daniel de Katounakia, par la confrérie des Danielaioi", "Δοξολογία ήχος πλ α' πεντάφωνος - Γεώργιου Βιολάκη. Ψαλλει ο Γέρων Δαμασκηνός και o π. Χερουβείμ.": "Grande doxologie, ton 5, de Georges Violakis, par l'ancien Damascène et le père Chérubin", "ΘΕΟΤΟΚΕ ΠΑΡΘΕΝΕ ΜΠΕΡΕΚΕΤΟΥ ΔΑΝΙΗΛΑΙΟΙ": "Réjouis-toi, Mère de Dieu et Vierge, de Pierre Bérékétis, par les Danielaioi", "Πολυέλαιοι. Ψάλλει ο γέρων Εφραίμ Ξηροποταμινός ( † 5/12/1984 )": "Polyéléos, par l'ancien Éphrem de Xiropotamou", "Δοξαστικό Εσπερινού Αγ Γεωργίου, πλ. Β, Ιακ. Πρωτοψ. και Θεοτόκε Παρθένε. Ψάλλει ο Γέρων Δαμασκηνός.": "Doxastikon des vêpres de saint Georges, ton 6, de Jacques le Protopsalte, et « Réjouis-toi, Mère de Dieu », par l'ancien Damascène", "Χερουβικό, ήχος γ΄": "Hymne chérubique, ton 3", "π. Ιωάννης Χαματουρίτης - Γεύσασθε και ίδετε": "Goûtez et voyez combien le Seigneur est bon, par le père Jean de Hamatoura", "اليوم الذي لا يدنى منه. باللحن الثامن آداء الراهب يوحنا الحمطوري!": "Aujourd'hui, l'Inaccessible, ton 8, par le moine Jean de Hamatoura", "Βατοπαιδινοί - Πάντα εν σοφία": "Tu as tout fait avec sagesse, par les moines de Vatopédi", "π Ακάκιος Δανιηλίδης - ''Άξιον εστίν'', ανωνύμου, Ήχος πλ β'": "Il est digne en vérité, mélodie anonyme, ton 6, par le père Akakios Danielidis", "\"ΚΡΑΤΗΜΑ-ΤΕΡΙΡΕΜ\" ΠΛ.Α' ΧΡΥΣΑΦΟΥ ΑΠΟ ΑΝΑΣΤΑΣΕΩΣ ΗΜΕΡΑ.ΝΙΚΟΥ ΔΗΜΗΤΡΙΟΣ": "Kratima « Terirem », ton 5, de Chrysaphès, sur « Jour de la Résurrection », par Dimitrios Nikou", "Α΄Ωδή κανόνων Χριστουγέννων, ήχος α΄ - Γέρων Δανιήλ - μον. Στέφανος Δανιηλίδης": "Première ode des canons de la Nativité, ton 1, de l'ancien Daniel, par le moine Étienne Danielidis", "AΞΙΟΝ ΕΣΤΙΝ بواجب الاستئهال للمرتل ثيوفان .آداء الراهب سيرافيم الحمطوري باللحن الثامن": "Il est digne en vérité, du chantre Théophane, ton 8, par le moine Séraphim de Hamatoura", "Άξιον εστίν Νεκταρίου Βλάχου, Ήχος Α΄ - Βασίλειος Πρασσάς": "Il est digne en vérité, de Nectaire Vlachos, ton 1, par Basile Prassas", "Δοξολογία ηχ. πλ. Δ’ - Ιωάννης Χασανίδης, μέλος Ι. Χασανίδη": "Grande doxologie, ton 8, de et par Jean Chassanidis", "Херувимская песнь (А)": "Hymne chérubique (A)", "Единородный Сыне": "Fils unique et Verbe de Dieu", "Приидите, поклонимся": "Venez, adorons", "Трисвятое": "Hymne trois fois sainte", "Аллилуйя, Слава Тебе Боже": "Alléluia, gloire à toi, ô Dieu", "Херувимская песнь (вариант Б)": "Hymne chérubique (B)", "Просительная ектения, Отца и Сына": "Litanie des demandes et « Le Père, le Fils et le Saint-Esprit »", "Символ веры": "Symbole de la foi", "Милость мира": "Miséricorde de paix", "Тебе поем (Вариант А)": "Nous te chantons (A)", "Тебе поем (Вариант Б)": "Nous te chantons (B)", "Достойно есть (вариант А)": "Il est digne en vérité (A)", "Достойно есть (вариант Б)": "Il est digne en vérité (B)", "Отче наш, Един свят": "Notre Père et « Un seul est saint »", "Хвалите Господа с небес (воскресный причастен)": "Louez le Seigneur du haut des cieux (chant de communion du dimanche)", "Окончание Литургии": "Fin de la Divine Liturgie", "Конец Литургии, Многолетие": "Fin de la Divine Liturgie et « Longues années »", "По Отче наш": "Après le Notre Père", "Просительная ектения": "Litanie des demandes", "Достойно есть": "Il est digne en vérité", "Херувимская песнь": "Hymne chérubique", "Сугубая, Заупокойная, Малые ектении": "Litanie instante, litanie des défunts et petites litanies", "Аллилуия": "Alléluia", "Святый Боже": "Dieu saint", "Приидите, поклонимся (гарм. греч. расп.)": "Venez, adorons (mélodie grecque harmonisée)", "Блаженны": "Les Béatitudes", "Единородный сыне (7-й глас, гарм.сокр. киев. расп.), малая ектения.": "Fils unique (ton 7, chant de Kiev abrégé), petite litanie", "1-й и 2-й Антифоны (излож.обих.расп.), малая ектения": "Première et deuxième antiennes (chant usuel), petite litanie", "Великая ектения": "Grande litanie", "Величит душа моя Господа": "Mon âme magnifie le Seigneur", "С нами Бог, разумейте, языцы, и покаряйтеся": "Dieu est avec nous, sachez-le, nations, et soumettez-vous", "Congaudeant catholici": "Que tous les fidèles se réjouissent ensemble", "Congaudeant Catholici": "Que tous les fidèles se réjouissent ensemble", "Circumdederunt me": "Ils m'ont environné", "École de Notre-Dame: Deus misertus Hominis": "Dieu, ayant eu pitié de l'homme", "Benedicamus Domino": "Bénissons le Seigneur", "Laudamus te Christe": "Nous te louons, ô Christ", "Tecum principium in die virtutis tue": "À toi la souveraineté au jour de ta puissance", "Domine audivi auditum tuum": "Seigneur, j'ai entendu ta parole", "Kyrie": "Seigneur, aie pitié", "Dominus dixit ad me": "Le Seigneur m'a dit", "Tecum Principium": "À toi la souveraineté", "Statuit ei Dominus": "Le Seigneur a conclu avec lui une alliance de paix", "Terra Tremuit": "La terre a tremblé", "In splendoribus sanctorum": "Dans les splendeurs des saints", "Ecce quam bonum et jocundum": "Voici qu'il est bon et doux", "Graduale": "Graduel", "École de Notre-Dame: Benedicamus Domino": "Bénissons le Seigneur", "Beatus vir": "Bienheureux l'homme", "Deus, Deus meus": "Ô Dieu, mon Dieu", "Pascha Nostrum": "Le Christ, notre Pâque", "Dedit Dominus Confessionem Sancto Suo": "Le Seigneur a donné à son saint de le louer", "Dum esset Salvator in monte": "Tandis que le Sauveur était sur la montagne", "Ecce apertum est Templum tabernaculi": "Voici que s'est ouvert le temple du tabernacle", "Inveni David servum meum": "J'ai trouvé David, mon serviteur", "Tibi Laus": "À toi la louange", "Ego Sum Alpha et Omega": "Je suis l'Alpha et l'Oméga", "Benedicamus Domino, Deo gracias": "Bénissons le Seigneur, rendons grâce à Dieu", "Qui habitat in adiutorio altissimi (Part I)": "Celui qui demeure sous la protection du Très-Haut (I)", "Qui habitat in adiutorio altissimi (Part II)": "Celui qui demeure sous la protection du Très-Haut (II)", "Dum Pater Familias": "Quand le Père de famille, Roi de l'univers", "Deum verum": "Le vrai Dieu", "Domine quinque talenta tradidisti michi": "Seigneur, tu m'as confié cinq talents", "Sanctorum Exultatio": "L'allégresse des saints", "Letentur celi et exultet terra": "Que les cieux se réjouissent et que la terre exulte", "Gratias Dei Patris": "Grâces à Dieu le Père", "Surrexit Dominus": "Le Seigneur est ressuscité", "Alleluia. Hodie in Bethlehem puer natus est": "Alléluia. Aujourd'hui, à Bethléem, un enfant nous est né", "Αινείτε τον Κύριον": "Louez le Seigneur", "Itaque Convenit": "Il convient donc", "Crucem Tuam": "Ta Croix, nous l'adorons", "Kyrie eleison": "Seigneur, aie pitié", "Puer natus est nobis": "Un enfant nous est né", "Hec Dies, quam fecit Dominus": "Voici le jour que le Seigneur a fait", "Sanctus": "Saint, saint, saint", "O Quando in Cruce": "Ô, quand sur la Croix", "Congratulamini mihi omnes qui diligitis Dominum": "Réjouissez-vous avec moi, vous tous qui aimez le Seigneur", "Dominus regnavit": "Le Seigneur règne", "Lamentatio Sanctae Matris Ecclesiae Constantinopolitanae": "Lamentation de la sainte Mère Église de Constantinople", "Summe Trinitati": "À la Trinité souveraine", "Exultantes collaudemus": "Dans l'allégresse, louons ensemble", "Veritas mea; Posui adiutorium; Misericordia mea": "Ma vérité ; J'ai placé mon secours ; Ma miséricorde", "Propter Nimiam Caritatem": "À cause du grand amour dont il nous a aimés", "In Exitu Israël": "Quand Israël sortit d'Égypte", "Felix per Omnes dei Plebs": "Heureux en tout lieu le peuple de Dieu", "Venite exultemus": "Venez, exultons", "Salve Regina (ton simple)": "Salut, ô Reine (ton simple)", "Gloria, laus et honor": "Gloire, louange et honneur", "Ave Maria (premier mode)": "Je vous salue, Marie (premier mode)"};
/* paroles : data/radio-textes.json du site (original, traduction, source, contexte), chargées à la première demande */
RADIO.textes = null;
const radioTextes = () => RADIO.textes ? Promise.resolve(RADIO.textes) : fetch('v/radio-textes.json').then(r => r.json()).then(t => (RADIO.textes = t)).catch(() => ({}));
/* chant en cours : à la demande on connaît sa place ; en direct, on le retrouve par son titre */
/* titre affiché : les chants russes (slavon) en français */
function radioTitreFr() {
  const c = /[\u0400-\u04FF]/.test(RADIO.titre) && radioChantCourant(), fr = c && RADIO.titresFr[c.t];
  return fr ? fr + (c.a ? ' · ' + c.a : '') : RADIO.titre;
}
function radioChantCourant() {
  if (RADIO.dem) return RADIO.listes[RADIO.dem.l].chants[RADIO.dem.i];
  const t = RADIO.titre.split(' · ')[0].trim();
  for (const x of RADIO.listes) for (const c of x.chants) if (c.t === t || c.t.startsWith(t)) return c;
  if (RADIO.local) { const s = RADIO.chants[RADIO.k % RADIO.chants.length].src; for (const x of RADIO.listes) for (const c of x.chants) if (c.l === s) return c; }
  return null;
}
function radioLocal() {
  RADIO.local = true; RADIO.k = Math.floor(Math.random() * RADIO.chants.length);
  radioPiste();
}
function radioPiste() {
  const c = RADIO.chants[RADIO.k % RADIO.chants.length];
  RADIO.titre = c.titre; RADIO.audio.src = c.src; RADIO.audio.play().catch(() => {}); radioMaj();
}
const egaliseur = '<span class="eg" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';
function carteRadio() {
  /* onde : barres de hauteurs variées, qui s'animent pendant l'écoute */
  /* onde en miroir : plus haute au centre, chaque barre a son propre rythme (aspect plus organique) */
  const onde = Array.from({ length: 44 }, (_, i) => { const c = Math.sin(Math.PI * (i + .5) / 44), b = .35 + .65 * Math.abs(Math.sin(i * 2.3) * Math.cos(i * .7));
    return `<i style="--h:${(18 + 82 * c * b).toFixed(0)}%;--d:${(-(i * 173) % 1300) / 1000}s;--t:${(.9 + ((i * 37) % 9) / 10).toFixed(1)}s"></i>`; }).join('');
  return `<div class="radio${RADIO.joue ? ' joue' : ''}${RADIO.charge ? ' charge' : ''}">
    <img class="radio-fond" src="v/radio-ange.jpg" alt="">
    <div class="radio-haut"><span class="radio-direct${RADIO.dem ? ' dem' : ''}"><span class="point"></span>${RADIO.dem ? 'À la demande' : 'Direct'}</span><button class="radio-choisir" data-act="radio-demande">${sv('<path d="M4 6h11M4 12h11M4 18h7"/><path d="M17 15.5v-9l4 1.5"/><circle cx="15.5" cy="16.5" r="2"/>', 16)}Choisir un chant</button></div>
    <p class="radio-titre">${esc(radioTitreFr())}</p>
    <div class="radio-bas"><span class="radio-onde" aria-hidden="true">${onde}</span>
      <button class="radio-paroles" data-act="paroles" aria-label="Paroles du chant">${sv('<path d="M4 6h9M4 10h9M4 14h6M17 4.5v11M17 4.5l3.5-1M17 15.5a2.5 2.5 0 1 1-2.5-2.5 2.5 2.5 0 0 1 2.5 2.5"/>', 17)}</button>
      <button class="radio-play" data-act="radio" aria-label="${RADIO.joue ? 'Mettre en pause' : 'Écouter le direct'}">${RADIO.joue ? sv('<path d="M8.5 5v14M15.5 5v14"/>', 24) : sv('<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>', 24)}</button></div>
  </div>`;
}
function radioPop() {
  if ($('#radio-pop')) return fermerRadioPop();
  const p = document.createElement('div'); p.id = 'radio-pop'; p.className = 'rm-pop'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Radio Doxologie');
  /* fenêtre moyenne, minimaliste : petite pochette, « Direct » + titre, choisir un chant, lecture / pause, fermer
     (classes .radio-* reprises : la mise à jour du titre et du bouton se fait toute seule) */
  p.innerHTML = `<div class="radio rm-mini${RADIO.joue ? ' joue' : ''}${RADIO.charge ? ' charge' : ''}">
    <img class="rm-pochette-s" src="v/radio-ange.jpg" alt="">
    <span class="rm-txt"><span class="radio-direct${RADIO.dem ? ' dem' : ''}"><span class="point"></span>${RADIO.dem ? 'À la demande' : 'Direct'}</span><span class="radio-titre">${esc(radioTitreFr())}</span></span>
    <button class="rm-b" data-act="radio-demande" aria-label="Choisir un chant">${sv('<path d="M4 6h11M4 12h11M4 18h7"/><path d="M17 15.5v-9l4 1.5"/><circle cx="15.5" cy="16.5" r="2"/>', 19)}</button>
    <button class="rm-b radio-play" data-act="radio" aria-label="${RADIO.joue ? 'Mettre en pause' : 'Écouter le direct'}">${RADIO.joue ? sv('<path d="M8.5 5v14M15.5 5v14"/>', 22) : sv('<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>', 22)}</button>
    <button class="rm-b rm-x" data-act="radio-pop-fermer" aria-label="Fermer">${sv('<path d="M7 7l10 10M17 7L7 17"/>', 17)}</button>
  </div>`;
  app.appendChild(p); $('.rm-carre')?.setAttribute('aria-expanded', 'true');
}
function fermerRadioPop() {
  const p = $('#radio-pop'); $('.rm-carre')?.setAttribute('aria-expanded', 'false'); if (!p || p.classList.contains('sort')) return;
  p.classList.add('sort'); setTimeout(() => p.remove(), 220);
}
document.addEventListener('pointerdown', e => { if ($('#radio-pop') && !e.target.closest('#radio-pop, .radio-mini, .feuille, .feuille-voile')) fermerRadioPop(); }, true);
function radioMaj() {
  /* mise à jour sur place (sans recréer la carte : l'image et l'onde restent fluides) */
  $$('.radio').forEach(r => { r.classList.toggle('joue', RADIO.joue); r.classList.toggle('charge', RADIO.charge);
    $('.radio-titre', r).textContent = radioTitreFr(); const b = $('.radio-play', r);
    const p = $('.radio-direct', r); p.classList.toggle('dem', !!RADIO.dem); p.lastChild.textContent = RADIO.dem ? 'À la demande' : 'Direct';
    b.setAttribute('aria-label', RADIO.joue ? 'Mettre en pause' : 'Écouter le direct');
    b.innerHTML = RADIO.joue ? sv('<path d="M8.5 5v14M15.5 5v14"/>', 24) : sv('<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>', 24); });
  let m = $('#radio-mini');
  if (RADIO.joue && !$('#defile .radio')) {   /* (la page qui s'efface ne compte pas) */
    if (!m) { m = document.createElement('div'); m.id = 'radio-mini'; app.appendChild(m); }
    m.className = 'radio-mini rm-' + lire('radioCoin', 'bg'); m.innerHTML = `<button class="rm-carre" data-act="radio-pop" aria-label="Radio Doxologie" aria-expanded="${!!$('#radio-pop')}"><img src="v/radio-ange.jpg" alt="">${egaliseur}</button>`;
  } else if (m) m.remove();
}
/* Petit bloc radio rangé en bas : quand un panneau s'ouvre en bas (sélection d'un verset dans la Bible, fiche de la carte),
   il remonte au-dessus de ce panneau au lieu de le cacher, puis redescend quand le panneau se ferme */
(() => {
  let raf = 0;
  const recaler = () => { raf = 0;
    const m = $('#radio-mini'); if (!m) return;
    if (!/rm-b[gd]/.test(m.className) || m.classList.contains('rm-tient')) { m.style.bottom = ''; return; }
    const ra = app.getBoundingClientRect(), k = ra.height / app.offsetHeight || 1;
    let haut = Infinity;
    $$('.bib-sel, #fiche-epingle > *').forEach(p => { if (p.classList.contains('sort')) return; const r = p.getBoundingClientRect(); if (r.height > 0) haut = Math.min(haut, r.top); });
    m.style.bottom = haut === Infinity ? '' : Math.round((ra.bottom - haut) / k + 12) + 'px';
  };
  const plus = () => { if (!raf) raf = requestAnimationFrame(recaler); };
  new MutationObserver(plus).observe(app, { childList: true, subtree: true });
  addEventListener('resize', plus);
})();
/* Petit bloc radio : on le fait glisser avec le doigt, il se range dans le coin le plus proche (haut / bas, gauche / droite) et y reste */
(() => {
  let m = null, x0 = 0, y0 = 0, bx = 0, by = 0, bouge = false, empeche = false;
  document.addEventListener('pointerdown', e => {
    const el = e.target.closest('#radio-mini'); if (!el) return;
    m = el; x0 = e.clientX; y0 = e.clientY; bouge = false;
    const r = el.getBoundingClientRect(), a = app.getBoundingClientRect(); bx = r.left - a.left; by = r.top - a.top;
  });
  document.addEventListener('pointermove', e => {
    if (!m) return;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    if (!bouge) { if (Math.hypot(dx, dy) < 7) return; bouge = true; fermerRadioPop();
      m.style.transition = 'none'; m.style.animation = 'none'; m.style.left = bx + 'px'; m.style.top = by + 'px'; m.style.right = 'auto'; m.style.bottom = 'auto'; m.classList.add('rm-tient'); }
    m.style.transform = `translate(${dx}px, ${dy}px) scale(1.06)`;
    if (e.cancelable) e.preventDefault();
  }, { passive: false });
  const fin = e => {
    if (!m) return; const el = m; m = null; if (!bouge) return;
    empeche = true; setTimeout(() => { empeche = false; }, 350);
    const a = app.getBoundingClientRect(), r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2 - a.left, cy = r.top + r.height / 2 - a.top;
    const coin = (cy < a.height / 2 ? 'h' : 'b') + (cx < a.width / 2 ? 'g' : 'd');
    ecrire('radioCoin', coin);
    /* on mesure la place d'arrivée, puis on y glisse en douceur depuis l'endroit où le doigt l'a lâché */
    el.classList.remove('rm-bg', 'rm-bd', 'rm-hg', 'rm-hd', 'rm-tient'); el.classList.add('rm-' + coin);
    el.style.cssText = 'animation:none'; const r2 = el.getBoundingClientRect();
    el.animate([{ transform: `translate(${r.left - r2.left}px, ${r.top - r2.top}px) scale(1.06)` }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,1.2,.4,1)' });
  };
  document.addEventListener('pointerup', fin); document.addEventListener('pointercancel', fin);
  /* après un glissement, le doigt levé ne doit pas ouvrir la radio */
  document.addEventListener('click', e => { if (empeche && e.target.closest('#radio-mini')) { e.stopPropagation(); e.preventDefault(); } }, true);
})();
async function radioTitre() {
  if (RADIO.local || RADIO.dem) return;
  try { const r = await (await fetch(RADIO.etat, { cache: 'no-store' })).json(); const s = [].concat(r.icestats.source)[0];
    if (s && s.title) { const d = document.createElement('textarea'); d.innerHTML = s.title; RADIO.titre = d.value.replace(' — ', ' · '); radioMaj(); } } catch (e) { RADIO.bloque = true; }
}
function radioBasculer() {
  radioAudio();
  if (RADIO.joue) { RADIO.audio.pause(); RADIO.audio.src = ''; RADIO.joue = RADIO.charge = false; }
  else if (RADIO.dem) return radioDemande(RADIO.dem.l, RADIO.dem.i);
  else radioDirect(true);
  radioMaj();
}
/* écouter un chant choisi ; à la fin, le suivant de la même liste */
function radioDemande(l, i) {
  radioAudio();
  const ch = RADIO.listes[l].chants; i = ((i % ch.length) + ch.length) % ch.length;
  /* site bloqué : on saute au prochain chant joint à l'app */
  if (RADIO.bloque && !ch[i].l) { const k = ch.findIndex((c, n) => n > i && c.l); i = k >= 0 ? k : ch.findIndex(c => c.l); }
  const c = ch[i]; RADIO.dem = { l, i }; RADIO.local = false;
  RADIO.titre = c.t + (c.a ? ' · ' + c.a : '');
  RADIO.audio.src = RADIO.bloque && c.l ? c.l : c.u; RADIO.audio.play().catch(() => {});
  RADIO.joue = RADIO.charge = true; radioMaj(); majListeRadio();
}
/* revenir au direct */
function radioDirect(deja) {
  radioAudio(); RADIO.dem = null;
  if (!deja) { RADIO.titre = 'Chants liturgiques, en continu'; RADIO.local = false; }
  if (RADIO.local) { RADIO.joue = RADIO.charge = true; radioPiste(); }
  else { RADIO.audio.src = RADIO.flux + '?t=' + Date.now(); RADIO.audio.play().catch(() => {}); RADIO.joue = RADIO.charge = true; radioTitre();
    /* flux muet après 7 s : on passe aux chants fournis */
    setTimeout(() => { if (RADIO.joue && RADIO.charge && !RADIO.local && !RADIO.dem) radioLocal(); }, 7000); }
  radioMaj(); majListeRadio();
}
function radioAudio() {
  if (!RADIO.audio) { RADIO.audio = new Audio(); RADIO.audio.preload = 'none';
    RADIO.audio.addEventListener('playing', () => { RADIO.charge = false; radioMaj(); });
    RADIO.audio.addEventListener('ended', () => { if (!RADIO.joue) return; if (RADIO.dem) return radioDemande(RADIO.dem.l, RADIO.dem.i + 1); if (RADIO.local) { RADIO.k++; radioPiste(); } });
    RADIO.audio.addEventListener('error', () => { if (!RADIO.joue) return;
      if (RADIO.dem) { const c = RADIO.listes[RADIO.dem.l].chants[RADIO.dem.i];
        if (c.l && !RADIO.audio.src.endsWith(c.l)) { RADIO.audio.src = c.l; RADIO.audio.play().catch(() => {}); return; }
        RADIO.joue = RADIO.charge = false; radioMaj(); return dire('Ce chant ne peut pas être lu ici'); }
      if (!RADIO.local) return radioLocal();
      RADIO.joue = RADIO.charge = false; radioMaj(); dire('La radio ne répond pas pour le moment'); }); }
}
/* feuille « À la demande » : trois listes, un chant se lance d'un toucher */
let ongletRadio = 0;
/* choix du chapitre (Évangile selon saint Jean : 21 chapitres ; le prototype contient le chapitre 1) */
function feuilleChapitres() {
  feuille(teteFeuille('Évangile selon saint Jean', 'Les', 'chapitres') + `
    <div class="chap-grille">${Array.from({ length: 21 }, (_, i) => `<button data-chap="${i + 1}" class="${i ? '' : 'on'}">${i + 1}</button>`).join('')}</div>
    <p class="chap-note">Dans ce prototype, seul le chapitre 1 est disponible.</p>`, f => {
    f.addEventListener('click', e => { const b = e.target.closest('[data-chap]'); if (!b) return;
      if (b.dataset.chap === '1') { fermerFeuille(); location.hash = '#bible'; } else dire('Chapitre ' + b.dataset.chap + ' : disponible dans l’app iPhone'); });
  });
}
/* feuille des paroles : titre (et sa traduction), puis le texte en traduction, en original ou les deux */
let vueParoles = 'duo';
async function feuilleParoles() {
  const c = radioChantCourant();
  const T = await radioTextes(), x = c && T[c.k];
  if (!x) return dire('Paroles pas encore disponibles pour ce chant');
  const fr = RADIO.titresFr[c.t];
  const bloc = s => s.split(/\n\s*\n/).map(p => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
  const corps = () => vueParoles === 'fr' ? `<div class="pa-texte">${bloc(x.fr)}</div>`
    : vueParoles === 'or' ? `<div class="pa-texte or">${bloc(x.original)}</div>`
    /* interlinéaire : chaque vers dans sa langue, et sa traduction juste dessous */
    : `<div class="pa-duo">${x.original.split(/\n\s*\n/).map((p, i) => { const o = p.split('\n'), t = (x.fr.split(/\n\s*\n/)[i] || '').split('\n');
        return `<div class="pa-strophe">${Array.from({ length: Math.max(o.length, t.length) }, (_, n) => `<p class="pa-o">${esc(o[n] || '')}</p>${t[n] ? `<p class="pa-f">${esc(t[n])}</p>` : ''}`).join('')}</div>`; }).join('')}</div>`;
  feuille(teteFeuille('Paroles · ' + esc(x.langue), esc(fr || c.t).replace(/^(\S+)/, '$1'), '') + `
    ${(() => { /* seulement la date du chant (siècle ou année), tirée de « auteur et date » */
      const d = (x.auteurDate || '').match(/(?:avant le |vers |début |fin |milieu du )?(?:[IVX]+e(?:\s*[-–]\s*[IVX]+e)?\s*s\.?|\b\d{3,4}(?:\s*[-–]\s*\d{3,4})?\b)/);
      const l = [fr ? esc(c.t) : '', d ? `<span class="pa-date">${esc(d[0])}</span>` : ''].filter(Boolean);
      return l.length ? `<p class="pa-orig">${l.join(' · ')}</p>` : ''; })()}
    <div class="pa-zone">${corps()}</div>`, f => {
    f.classList.add('feuille-paroles');
    f.addEventListener('click', e => { const b = e.target.closest('[data-pa]'); if (!b) return; vueParoles = b.dataset.pa;
      $$('[data-pa]', f).forEach(y => y.setAttribute('aria-pressed', y === b)); $('.pa-zone', f).innerHTML = corps(); });
  });
}
function feuilleRadio() {
  if (RADIO.dem) ongletRadio = RADIO.dem.l;
  feuille(teteFeuille('Radio Doxologie', 'À la', 'demande') + `
    <button class="rd-direct" data-rd-direct><span class="radio-direct"><span class="point"></span>Direct</span><span>Revenir au direct</span>${sv('<path d="M9 5l7 7-7 7"/>', 14)}</button>
    <div class="seg2 rd-onglets">${RADIO.listes.map((x, k) => `<button data-rd-onglet="${k}" aria-pressed="${k === ongletRadio}">${x.titre.replace('Chants ', '').replace(/^./, m => m.toUpperCase())}</button>`).join('')}</div>
    ${RADIO.bloque ? '<p class="rd-note">Ici, seuls les chants marqués d’une note se lisent ; tous seront disponibles dans l’app.</p>' : ''}
    <ol class="rd-liste"></ol>`, f => {
    f.classList.add('feuille-radio');
    f.addEventListener('click', e => {
      const o = e.target.closest('[data-rd-onglet]'); if (o) { ongletRadio = +o.dataset.rdOnglet; $$('[data-rd-onglet]', f).forEach(b => b.setAttribute('aria-pressed', b === o)); return majListeRadio(); }
      const c = e.target.closest('[data-rd-chant]'); if (c) return radioDemande(ongletRadio, +c.dataset.rdChant);
      if (e.target.closest('[data-rd-direct]')) { radioDirect(); fermerFeuille(); }
    });
    majListeRadio();
  });
}
function majListeRadio() {
  const ol = $('#fe .rd-liste'); if (!ol) return;
  const x = RADIO.listes[ongletRadio];
  ol.innerHTML = x.chants.map((c, i) => { const ici = RADIO.dem && RADIO.dem.l === ongletRadio && RADIO.dem.i === i, ok = !RADIO.bloque || c.l;
    return `<li><button data-rd-chant="${i}" class="${ici ? 'on' : ''}${ok ? '' : ' off'}"${ok ? '' : ' disabled'}><span class="n">${ici && RADIO.joue ? egaliseur : String(i + 1).padStart(2, '0')}</span><span class="tx">${(() => { const fr = /[\u0400-\u04FF]/.test(c.t) && RADIO.titresFr[c.t]; return fr ? `<span class="t">${esc(fr)}</span><span class="a o">${esc(c.t)}</span>` : `<span class="t">${esc(c.t)}</span>`; })()}${c.a ? `<span class="a">${esc(c.a)}</span>` : ''}</span>${RADIO.bloque && c.l ? sv('<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>', 15) : ''}</button></li>`; }).join('');
}
radioTitre(); setInterval(() => { if (RADIO.joue || $('.radio')) radioTitre(); }, 20000);

/* Bible : bibliothèque des livres et chapitres (maquettes « Lire » et « Chapitres » du canevas) */
const LIVRES = [{"t":"Livres mosaïques","m":"Pentateuque · 5 livres","l":[["Genèse",50,"genese"],["Exode",40,"exode"],["Lévitique",27,"levitique"],["Nombres",36,"nombres"],["Deutéronome",34,"deuteronome"]],"nt":false},{"t":"Livres historiques","m":"De Josué aux Maccabées · 19 livres","l":[["Josué",24,"josue"],["Juges",21,"juges"],["Ruth",4,"ruth"],["1 Règnes",31,"1regnes"],["2 Règnes",24,"2regnes"],["3 Règnes",22,"3regnes"],["4 Règnes",25,"4regnes"],["1 Paralipomènes",29,"1paralipomenes"],["2 Paralipomènes",36,"2paralipomenes"],["1 Esdras",9,"1esdras"],["Esdras",10,"esdras"],["Néhémie",13,"nehemie"],["Esther",10,"esther"],["Judith",16,"judith"],["Tobie",14,"tobie"],["1 Maccabées",16,"1maccabees"],["2 Maccabées",15,"2maccabees"],["3 Maccabées",7,"3maccabees"],["4 Maccabées",18,"4maccabees"]],"nt":false},{"t":"Livres poétiques et sapientiaux","m":"Psautier et Sagesse · 9 livres","l":[["Psautier",151,"psautier"],["Proverbes",31,"proverbes"],["Ecclésiaste",12,"ecclesiaste"],["Cantique des cantiques",8,"cantiquedescantiques"],["Job",42,"job"],["Sagesse de Salomon",19,"sagessedesalomon"],["Sagesse de Sirac",51,"sagessedesirac"],["Psaumes de Salomon",18,"psaumesdesalomon"],["Prière de Manassé",1,"prieredemanasse"]],"nt":false},{"t":"Livres prophétiques","m":"Petits et grands prophètes · 21 livres","l":[["Osée",14,"osee"],["Amos",9,"amos"],["Michée",7,"michee"],["Joël",3,"joel"],["Abdias",1,"abdias"],["Jonas",4,"jonas"],["Nahum",3,"nahum"],["Habacuc",3,"habacuc"],["Sophonie",3,"sophonie"],["Aggée",2,"aggee"],["Zacharie",14,"zacharie"],["Malachie",4,"malachie"],["Isaïe",66,"isaie"],["Jérémie",52,"jeremie"],["Baruch",5,"baruch"],["Lamentations",5,"lamentations"],["Lettre de Jérémie",1,"lettredejeremie"],["Ézéchiel",48,"ezechiel"],["Suzanne",1,"suzanne"],["Daniel",12,"daniel"],["Bel et le dragon",1,"bel"]],"nt":false},{"t":"Évangiles et Actes","m":"Nouveau Testament · 5 livres","l":[["Matthieu",28,"matthieu"],["Marc",16,"marc"],["Luc",24,"luc"],["Jean",21,"jean"],["Actes des Apôtres",28,"actesdesapotres"]],"nt":true},{"t":"Épîtres et Apocalypse","m":"Saint Paul, épîtres catholiques, Apocalypse · 22 livres","l":[["Romains",16,"romains"],["1 Corinthiens",16,"1corinthiens"],["2 Corinthiens",13,"2corinthiens"],["Galates",6,"galates"],["Éphésiens",6,"ephesiens"],["Philippiens",4,"philippiens"],["Colossiens",4,"colossiens"],["1 Thessaloniciens",5,"1thessaloniciens"],["2 Thessaloniciens",3,"2thessaloniciens"],["1 Timothée",6,"1timothee"],["2 Timothée",4,"2timothee"],["Tite",3,"tite"],["Philémon",1,"philemon"],["Hébreux",13,"hebreux"],["Jacques",5,"jacques"],["1 Pierre",5,"1pierre"],["2 Pierre",3,"2pierre"],["1 Jean",5,"1jean"],["2 Jean",1,"2jean"],["3 Jean",1,"3jean"],["Jude",1,"jude"],["Apocalypse",22,"apocalypse"]],"nt":true}];
const COUV = { genese: 'v/livres/genese.jpg', psautier: 'v/livres/psautier.jpg', matthieu: 'v/livres/matthieu.jpg', marc: 'v/livres/marc.jpg', luc: 'v/livres/luc.jpg', jean: 'v/livres/jean.jpg' };
const livreDe = id => { for (const g of LIVRES) for (const l of g.l) if (l[2] === id) return { nom: l[0], n: l[1], id, groupe: g }; return null; };
/* couverture : image si on l'a, sinon couverture typographique (couleur selon le groupe) */
const couverture = (l, k) => COUV[l[2]] ? `<span class="couv"><img src="${COUV[l[2]]}" alt=""></span>`
  : `<span class="couv couv-t couv-${k % 6}"><span>${esc(l[0])}</span></span>`;
let filtreLivres = 'tout';
PAGES.livres = { onglet: 'bible', haut: 'retour', image: true, rendre() {
  /* Tous les livres : même style que la fenêtre « Les livres » (cartes blanches, listes, pas de doré) ; un livre ouvre ses chapitres */
  const v = lire('lecture', 0), pct = Math.max(3, Math.round(100 / 21));
  const abrev = n => { const m = n.match(/^(\d)\s+(.*)$/), b = (m ? m[2] : n).normalize('NFD').replace(/[̀-ͯ]/g, ''); return (m ? m[1] : '') + b[0].toUpperCase() + b[1]; };
  const simple = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const fl = sv('<path d="M9 6l6 6-6 6"/>', 16);
  const groupes = LIVRES.filter(g => filtreLivres === 'tout' || (filtreLivres === 'nt') === g.nt);
  const nb = groupes.reduce((n, g) => n + g.l.length, 0);
  return `<div class="rg lv">
    <div class="lv-heros"><img class="ch-fond" src="${COUV.jean}" alt="">
    <p class="lv-eb pad">La Bible · ${nb} livres</p>
    <h1 class="h1 pad mc-h1" style="font-size:40px;font-weight:600">Les livres</h1>
    <div class="pad">
      <div class="lv-rep lv-rep-h">
        <span class="lv-rep-couv"><img src="${COUV.jean}" alt=""></span>
        <div class="lv-rep-t"><small>Reprendre la lecture</small><b>Jean 1, ${v + 1}</b><span class="lv-barre"><i style="width:${pct}%"></i></span><em>1 chapitre sur 21</em></div>
        <button class="lv-rep-go" data-go="bible" aria-label="Continuer la lecture">${sv('<path d="M7 4.8v14.4a.9.9 0 001.4.8l11.3-7.2a.9.9 0 000-1.6L8.4 4a.9.9 0 00-1.4.8z" fill="currentColor" stroke="none"/>', 16)}</button>
      </div>
    </div></div>
    <div class="pad">
      <label class="fl-cherche lv-cherche">${sv('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', 17)}<input id="lv-q" type="search" placeholder="Chercher un livre" aria-label="Chercher un livre" autocomplete="off"></label>
      <div class="seg fl-seg lv-seg">${[['tout', 'Toute la Bible'], ['at', 'Ancien'], ['nt', 'Nouveau']].map(([k, t]) => `<button data-act="filtre-livres" data-f="${k}" aria-pressed="${k === filtreLivres}">${t}</button>`).join('')}</div>
      <div class="lv-liste">${groupes.map(g => `<section class="lv-g"><p class="fl-groupe">${esc(g.t)}<span>${g.l.length}</span></p>
        <div class="fl-carte">${g.l.map(l => `<button class="fl-nom lv-l${l[2] === 'jean' ? ' actuel' : ''}" data-go="chapitres-${l[2]}" data-n="${esc(simple(l[0]))}"><span class="fl-ab">${abrev(l[0])}${ICONE_LIVRE[l[2]] ? `<img src="v/livres/${ICONE_LIVRE[l[2]]}.jpg" alt="" decoding="async" onerror="this.remove()">` : ''}</span><span class="fl-n">${esc(l[0])}${l[2] === 'jean' ? '<em>En cours</em>' : ''}</span><small>${l[1]} ${l[0] === 'Psautier' ? 'ps.' : 'ch.'}</small><span class="lv-ch">${fl}</span></button>`).join('')}</div></section>`).join('')}
        <p class="fl-aucun lv-aucun" hidden>Aucun livre ne correspond.</p></div>
      <div class="lv-verset"><small>Verset du jour</small><p>« Ta parole est une lampe pour mes pas, une lumière sur ma route. »</p><span>Psaume 118 (119), 105</span></div>
    </div>
  </div>`;
} };
/* recherche dans « Tous les livres » : on masque les livres qui ne correspondent pas, sans redessiner la page */
document.addEventListener('input', e => {
  if (e.target.id !== 'lv-q') return;
  const q = e.target.value.trim().normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  let total = 0;
  $$('#defile .lv-g').forEach(g => { let n = 0; $$('.lv-l', g).forEach(b => { const ok = !q || b.dataset.n.includes(q); b.hidden = !ok; if (ok) n++; }); g.hidden = !n; total += n; });
  const a = $('#defile .lv-aucun'); if (a) a.hidden = total > 0;
});
PAGES.chapitres = { onglet: 'bible', haut: 'retour', image: true, rendre(id) {
  const L = livreDe(id) || livreDe('jean'), jean = L.id === 'jean', k = LIVRES.indexOf(L.groupe);
  const psaumes = L.nom === 'Psautier', unite = psaumes ? 'psaumes' : L.n > 1 ? 'chapitres' : 'chapitre';
  const v = lire('lecture', 0), lus = 0, pct = jean ? Math.round(100 * (v + 1) / D.JEAN1.fr.length / L.n) || 1 : 0;
  /* image du livre : sa couverture si on l'a, sinon l'icône byzantine de son auteur (comme dans la liste des livres) */
  const IMG = COUV[L.id] || (ICONE_LIVRE[L.id] ? `v/livres/${ICONE_LIVRE[L.id]}.jpg` : null);
  const fl = sv('<path d="M9 6l6 6-6 6"/>', 16);
  const jouer = sv('<path d="M7 4.8v14.4a.9.9 0 001.4.8l11.3-7.2a.9.9 0 000-1.6L8.4 4a.9.9 0 00-1.4.8z" fill="currentColor" stroke="none"/>', 15);
  /* anneau de progression : part du livre déjà lue */
  const r = 19, per = 2 * Math.PI * r;
  const anneau = `<svg class="ch-anneau" viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="${r}"/><circle class="p" cx="23" cy="23" r="${r}" style="stroke-dasharray:${per.toFixed(1)};stroke-dashoffset:${(per * (1 - Math.max(pct, 3) / 100)).toFixed(1)}"/></svg>`;
  return `<section class="ch-tete">
    ${IMG ? `<img class="ch-fond" src="${IMG}" alt="">` : `<span class="ch-fond couv-${k % 6}"></span>`}
    <div class="ch-haut">
      ${IMG ? `<span class="ch-couv"><img src="${IMG}" alt=""></span>` : `<span class="ch-couv couv-t couv-${k % 6}"><span>${esc(L.nom)}</span></span>`}
      <div class="ch-info"><p class="ch-eb">${esc(L.groupe.t)}</p><h1>${esc(L.nom)}</h1>
        <p class="ch-meta"><span>${L.n} ${unite}</span>${jean ? `<span>·</span><span>${pct} % lu</span>` : ''}</p></div>
    </div>
  </section>
  <div class="ch-corps">
    <button class="ch-reprendre" ${jean ? 'data-go="bible"' : `data-act="ouvrir-chap" data-livre="${L.id}" data-chap="1"`}>
      <span class="ch-r-ic">${jean ? anneau : ''}<b>${jean ? 1 : sv('<path d="M8 5.2v13.6a.9.9 0 001.4.75l10.2-6.8a.9.9 0 000-1.5L9.4 4.45A.9.9 0 008 5.2z" fill="currentColor" stroke="none"/>', 17)}</b></span>
      <span class="ch-r-tx"><small>${jean ? 'Reprendre' : 'Commencer'}</small><b>${psaumes ? 'Psaume' : 'Chapitre'} 1${jean ? `, verset ${v + 1}` : ''}</b><span>${jean ? esc(D.JEAN1.fr[v]) : `Le début ${psaumes ? 'du Psautier' : 'du livre'}`}</span></span>
      <span class="ch-r-fl">${fl}</span>
    </button>
    <div class="ch-sec"><h2>${psaumes ? 'Psaumes' : 'Chapitres'}</h2><span>${lus} sur ${L.n} ${psaumes ? 'lus' : 'lus'}</span></div>
    <div class="ch-grille">${Array.from({ length: L.n }, (_, i) => { const cours = jean && i === 0;
      return `<button data-act="ouvrir-chap" data-livre="${L.id}" data-chap="${i + 1}"${cours ? ' class="en-cours" aria-current="true"' : ''} aria-label="${psaumes ? 'Psaume' : 'Chapitre'} ${i + 1}${cours ? ', en cours' : ''}">${i + 1}${cours ? `<i style="--p:${Math.round(100 * (v + 1) / D.JEAN1.fr.length)}%"></i>` : ''}</button>`; }).join('')}</div>
    <div class="ch-legende"><span><i class="cours"></i>En cours</span><span><i class="lu"></i>Lu</span><span><i class="alire"></i>À lire</span></div>
    <p class="ch-note">Dans ce prototype, seul le chapitre 1 de saint Jean contient le texte.</p>
  </div>`;
} };

/* Pâques orthodoxe (comput julien, rendu en date civile : +13 jours entre 1900 et 2099) */
function paquesOrthodoxe(an) {
  const a = an % 4, b = an % 7, c = an % 19, d = (19 * c + 15) % 30, e = (2 * a + 4 * b - d + 34) % 7;
  const mois = Math.floor((d + e + 114) / 31), jour = (d + e + 114) % 31 + 1;
  return new Date(an, mois - 1, jour + 13);
}
/* Salutation des grandes fêtes : Noël (selon le calendrier choisi) et le temps pascal, de Pâques à la veille de l'Ascension */
function salutFete(t) {
  const j = new Date(t.getFullYear(), t.getMonth(), t.getDate());
  const noel = etat.calendrier === 'julien' ? j.getMonth() === 0 && j.getDate() === 7 : j.getMonth() === 11 && j.getDate() === 25;
  if (noel) return `Joyeux Noël ${prenomCompte()},`;
  const p = paquesOrthodoxe(j.getFullYear()), ecart = Math.round((j - p) / 864e5);
  if (ecart >= 0 && ecart < 39) return 'Christ est ressuscité !';
  return null;
}
/* Aujourd'hui */
PAGES.aujourdhui = { onglet: 'aujourdhui', image: true, rendre() {
  const j = jourDonnees(), s = D.SAINTS[j.une];
  const heure = new Date().getHours(); /* bonjour 6 h-18 h, bonsoir le reste du temps (soir et nuit) */
  const salut = salutFete(new Date()) || (heure >= 6 && heure < 18 ? 'Bonjour' : 'Bonsoir') + ' ' + prenomCompte() + ',';
  const autre = etat.jour !== AUJ;
  return `
  ${herosAccueil(j)}
  <div class="accueil-jour pad">
    <p class="it salut">${salut}</p>
    <p class="salut-date">${(d => d[0].toUpperCase() + d.slice(1))(dateLongue(etat.jour))}</p>
    <div class="jour-infos"><button class="puce" data-act="ton">Ton ${j.ton}</button><button class="puce" data-act="jeune">${(() => { const c = caremeDu(etat.jour); return c ? `<span class="point point-careme"></span>${esc(c[0])}` : `<span class="point ${j.jeuneNiveau === 'strict' ? 'jeune-strict' : 'jeune-permis'}"></span>${j.jeune}`; })()}</button><button class="puce" data-go="liste-paroisses"><span class="ico-paroisse" aria-hidden="true"></span><span class="puce-txt">${etat.paroisse ? esc(nomParoisse(etat.paroisse)) : 'Votre église'}</span></button>${puceFete()}${autre ? `<button class="puce sombre" data-act="jour-auj">${I.retourner}Aujourd’hui</button>` : ''}</div>
  </div>
  ${blocsAccueil({
    cal: () => `
  ${(() => { /* petit bloc calendrier : la prochaine grande fête (une seule) */
    const f = Object.entries(FETES).filter(([k]) => k >= etat.jour).sort().slice(0, 1);
    if (!f.length) return '';
    const d = dateDe(f[0][0]), titreF = f[0][0] === etat.jour ? 'Fête du jour' : 'Prochaine fête';
    return `<section class="sec sec-cal"><div class="acc-cal-bloc"><button class="acc-cal" data-act="cal-fete-${f[0][0]}">
      ${f[0] && FETES_IMG[f[0][0]] ? `<span class="acc-cal-ico"><img src="${FETES_IMG[f[0][0]]}" alt=""></span>` : `<span class="acc-cal-date"><small>${d.toLocaleDateString('fr-FR', { weekday: 'short' }).replace('.', '')}</small><b>${d.getDate()}</b><small>${MOIS_C[d.getMonth()]}</small></span>`}
      <span class="acc-cal-tx"><span class="acc-cal-h">${titreF}</span>${f.map(([k, n]) => `<span class="acc-cal-f"><b>${+k.slice(8)} ${MOIS[+k.slice(5, 7) - 1]}</b> ${esc(n)}</span>`).join('')}</span>
      <span class="gc-fl acc-cal-fl">${sv('<path d="M9 5l7 7-7 7"/>', 13)}</span></button>${f[0] ? expFete(f[0][0], 'acc') : ''}</div></section>`; })()}`,
    fetes: () => `
  ${j.fetes.some(id => !idsHeros(j).includes(id)) ? '' : '<!--'}<section class="sec">
    <div class="sec-tete"><div><h2 class="h2">Fêtés ce jour</h2></div><button class="lien-souligne" data-go="saints"><span>Tous les saints</span>${I.fleche}</button></div>
    <div class="carrousel">${j.fetes.filter(id => !idsHeros(j).includes(id)).map(id => { const x = D.SAINTS[id]; return `<button class="carte-saint" data-go="saint-${id}">${x.image ? `<img src="${x.image}" alt="">` : `<span class="lettre-fond">${x.nom.replace(/^(Saint|Vénérable Père)\s+/, '')[0]}</span>`}<span class="nom">${titreCarte(nomCourt(x.nom))}${x.auteur ? `<span class="aut">${x.auteur}</span>` : ''}</span><span class="fl">${sv('<path d="M5 12h14M13 6l6 6-6 6"/>', 13)}</span></button>`; }).join('')}</div>
  </section>${j.fetes.some(id => !idsHeros(j).includes(id)) ? '' : '-->'}`,
    priere: () => `
  <section class="sec sec-priere">
    <div class="grandes-cartes">
      ${soir() ? `<button class="grande-carte gc-priere" data-go="priere-soir"><img src="v/bandeau-soir.svg" alt=""><span class="in"><span class="sur">À cette heure</span><span class="t">Prières du soir</span></span><span class="gc-fl">${sv('<path d="M9 5l7 7-7 7"/>', 13)}</span></button>`
        : `<button class="grande-carte gc-priere gc-matin gc-ville" data-go="priere-matin"><img src="v/matin-ville-carte.jpg" alt=""><span class="in"><span class="sur">À cette heure</span><span class="t">Prières du matin</span></span><span class="gc-fl">${sv('<path d="M9 5l7 7-7 7"/>', 13)}</span></button>`}
    </div>
  </section>`,
    radio: () => `
  <section class="sec sec-radio-t">
    <div class="sec-tete"><div><h2 class="h2">Radio</h2></div></div>
    <div class="sec-radio pad">${carteRadio()}</div>
  </section>`,
    lectures: () => `
  <section class="sec">
    <div class="sec-tete"><div><h2 class="h2">Lectures du jour</h2></div></div>
    <div class="grandes-cartes gc-duo">
      <button class="grande-carte gc-ecr" data-go="lecture-apotre"><img src="v/ecritures-manuscrit.jpg" alt=""><span class="in"><span class="t">Saintes Écritures<br>du jour</span><span class="st">L’Apôtre et l’Évangile</span></span><span class="gc-fl">${sv('<path d="M9 5l7 7-7 7"/>', 13)}</span></button>
      <button class="grande-carte gc-hymno" data-go="hymnographie"><img src="v/hymno-bloc.jpg" alt=""><span class="in"><span class="t">Hymnographie<br>du jour</span><span class="st">Tropaires et kondakia</span></span><span class="gc-fl">${sv('<path d="M9 5l7 7-7 7"/>', 13)}</span></button>
    </div>
  </section>`,
    videos: () => `
  <section class="sec">
    <div class="sec-tete"><div><h2 class="h2">Nos vidéos</h2></div><button class="lien-souligne" data-go="videos"><span>Voir tout</span>${I.fleche}</button></div>
    <div class="carrousel videos-accueil">${V.hero.filter(v => v.id !== '3PUnryNS0HM').map(v => carteVideo(v, true)).join('')}</div>
  </section>`,
    carte: () => `
  <section class="sec">
    <div class="grandes-cartes"><button class="grande-carte gc-carte-acc" data-go="carte"><img src="v/gaules-carte.jpg" alt=""><span class="in"><span class="sur">Près de vous</span><span class="t">Églises et reliques</span></span><span class="gc-fl">${sv('<path d="M9 5l7 7-7 7"/>', 13)}</span></button></div>
  </section>`,
    gaules: () => `
  <section class="sec">
    <div class="sec-tete"><div><h2 class="h2">Découvrez nos saints</h2></div></div>
    <div class="grandes-cartes"><button class="grande-carte gc-gaules-acc" data-go="gaules"><img src="v/gaules-carte.jpg" alt=""><span class="in"><span class="sur">Collection</span><span class="t">Vies des saints<br>des Gaules</span><span class="st">Les saints de nos terres</span></span><span class="gc-fl">${sv('<path d="M9 5l7 7-7 7"/>', 13)}</span></button></div>
  </section>`,
    saints: () => `
  <section class="sec">
    <div class="grandes-cartes"><button class="grande-carte gc-saints-acc" data-go="saints"><img src="v/georges-icone.jpg" alt=""><span class="in"><span class="sur">Synaxaire</span><span class="t">Vies des saints</span></span><span class="gc-fl">${sv('<path d="M9 5l7 7-7 7"/>', 13)}</span></button></div>
  </section>`,
  })}
  <div class="signaler acc-bas"><button data-act="perso-accueil">${sv('<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>', 16)}Personnaliser l’accueil</button><button data-act="signaler">${I.drapeau}Signaler un bug ou une erreur</button></div>`;
} };
function carteVideo(v, montrerCat) {
  return `<a class="carte-video" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener"><span class="vign"><img src="v/thumbs/${v.id}.jpg" alt="" loading="lazy">${v.d ? `<span class="duree">${esc(v.d)}</span>` : ''}</span><h4>${esc(v.t)}</h4><span class="meta">${montrerCat ? esc(v.who || v.a || '') : esc((v.a || v.who || '') + (v.v ? ' · ' + v.v : ''))}</span></a>`;
}

/* Vie d'un saint */
/* Page d'une église (depuis la carte ou la liste) : photo, juridiction, nom, ville, calendrier et langues, « Mon église »,
   quatre actions (itinéraire, appeler, écrire, site), adresse, clergé et coordonnées */
PAGES.eglise = { onglet: 'carte', haut: 'fermer', sansLogo: true, image: true, rendre(i) {
  const p = D.PAROISSES[+i] || D.PAROISSES[0], moi = etat.paroisse === p.nom;
  const adr = p.adresse.split(' · ')[0], tel = p.tel || (p.clerge || []).find(c => c.tel)?.tel, mail = p.mail || (p.clerge || []).find(c => c.mail)?.mail;
  const lienTel = t => 'tel:' + t.replace(/[^\d+]/g, '');
  const act = (ic, lib, href) => href ? `<a class="egl-act" href="${href}" ${href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>${ic}<span>${lib}</span></a>` : `<span class="egl-act egl-act-off" aria-disabled="true">${ic}<span>${lib}</span></span>`;
  const ligne = (ic, t, href) => `<a class="egl-lien" href="${href}" ${href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>${ic}<span>${esc(t)}</span></a>`;
  return `<div class="egl">
    <div class="egl-heros"><img src="${p.image}" alt=""></div>
    <div class="egl-tete pad">
      <p class="egl-jur">${esc(p.diocese || p.juridiction)}${p.diocese ? ` <span>${esc(p.juridiction.replace(/^Patriarcat (de |d’|œcuménique)?/, '') || p.juridiction)}</span>` : ''}</p>
      <h1 class="egl-nom">${esc(p.nom)}</h1>
      ${p.credit ? `<p class="egl-credit">Photo : ${esc(p.credit)}</p>` : ''}
      <p class="egl-info">${sv('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>', 20)}<span>${esc((p.ville || adr.split(' ').pop()).toUpperCase())}</span></p>
      <p class="egl-info">${sv('<path d="M4 5h9M8.5 3v2M6 5c.8 3.2 3 5.6 6 7M11 5c-.6 3-3 6-6.5 7.5M13 20l3.5-8 3.5 8M14.2 17.5h4.6"/>', 20)}<span>${esc(p.calendrier)} · ${esc(p.langues)}</span></p>
      <button class="egl-moi${moi ? ' on' : ''}" data-act="choisir-paroisse" data-nom="${esc(p.nom)}" aria-pressed="${moi}">${moi ? sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 20) + 'Mon église' : sv('<path d="M12 5v14M5 12h14"/>', 20) + 'Choisir comme mon église'}</button>
      <div class="egl-acts">
        ${act(I.nav, 'Itinéraire', 'https://maps.apple.com/?q=' + encodeURIComponent(adr))}
        ${act(I.tel, 'Appeler', tel && lienTel(tel))}
        ${act(I.mail, 'Écrire', mail && 'mailto:' + mail)}
        ${act(I.globe, 'Site', p.site && 'https://' + p.site)}
      </div>
      <p class="egl-adr">${esc(adr)}</p>
      ${p.clerge ? `<h2 class="egl-h">Clergé</h2><div class="egl-carte">${p.clerge.map(c => `<div class="egl-l"><span class="egl-cl">${esc(c.nom)}</span>${c.tel ? ligne(I.tel, c.tel, lienTel(c.tel)) : ''}${c.mail ? ligne(I.mail, c.mail, 'mailto:' + c.mail) : ''}</div>`).join('')}</div>` : ''}
      ${tel || mail || p.site ? `<h2 class="egl-h">Coordonnées</h2><div class="egl-carte">${p.tel ? `<div class="egl-l">${ligne(I.tel, p.tel, lienTel(p.tel))}</div>` : ''}${p.mail ? `<div class="egl-l">${ligne(I.mail, p.mail, 'mailto:' + p.mail)}</div>` : ''}${p.site ? `<div class="egl-l">${ligne(I.globe, p.site, 'https://' + p.site)}</div>` : ''}</div>` : ''}
      <div class="signaler" style="margin-top:34px"><button data-act="signaler">${I.drapeau}Signaler une erreur ou suggérer une photo</button></div>
    </div>
  </div>`;
} };
PAGES.saint = { onglet: 'aujourdhui', haut: 'retour', image: true, rendre(id) {
  const s = D.SAINTS[id] || D.SAINTS.alypios;
  const fav = etat.favoris.includes(id);
  /* titre en deux temps : le titre d'honneur en petites capitales, le nom en grand */
  const m = s.nom.match(/^(Saint et juste|Saints?|Sainte|Vénérable Père|Vénérable Mère|Vénérables Pères|Le Bienheureux|La Bienheureuse|Bienheureux|Bienheureuse)\s+(.*)$/);
  const honneur = m ? m[1] : '', nom = m ? m[2] : s.nom;
  const img = s.image ? `<div class="heros vi-heros"><img src="${s.image}" alt=""></div>` : `<div class="heros vi-heros" style="background:linear-gradient(160deg,#7c5a2a,#2b1d10)"><div class="lettre-fond" style="font-size:140px;background:none">${esc(nom[0])}</div></div>`;
  const mots = (s.vie || []).join(' ').split(/\s+/).length, minutes = Math.max(1, Math.round(mots / 200));
  const vie = s.vie ? `
    <div class="lecture pad vi-texte" style="font-size:${etat.police + 2}px">${lettrine(s.lettrine, true)}<p>${esc(s.vie[0])}</p>${s.vie.slice(1).map(p => `<p>${esc(p)}</p>`).join('')}</div>
    <div class="vi-fin"><span class="lc-croix">✣</span>${s.source ? `<p class="vi-src">Extrait du <b>Synaxaire</b> du hiéromoine Macaire de Simonos Pétra</p>${s.sansTome ? '' : '<p class="vi-tome">Tome 2 · Novembre – Décembre</p>'}` : ''}</div>`
    : `<div class="vi-vide pad"><span class="lc-croix">✣</span><p>La vie de ce saint sera bientôt disponible dans l’app.</p></div>`;
  const voir = (s.voirAussi || []).map(k => [k, D.SAINTS[k]]).filter(x => x[1]);
  return `<div class="vi-progres" data-fixe aria-hidden="true"><i></i></div>
  ${img}
  <div class="vi-tete pad">
    <p class="vi-eb">${esc(s.type)}${s.type ? ' · ' : ''}Fêté le ${esc(s.fete)}</p>
    ${honneur ? `<p class="vi-honneur">${esc(honneur)}</p>` : ''}
    <h1 class="vi-nom">${esc(nom)}</h1>
    ${s.vie ? `<p class="vi-duree">${sv('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', 15)}${minutes} min de lecture</p>` : ''}
    <div class="vi-actions">
      <button class="vi-b${fav ? ' on' : ''}" data-act="fav-${id}" aria-pressed="${fav}">${fav ? sv('<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" fill="currentColor"/>', 18) : I.coeur}${fav ? 'Dans vos favoris' : 'Favori'}</button>
      <button class="vi-b" data-act="partager">${I.partage}Partager</button>
    </div>
    <div class="pr-filet"></div>
  </div>
  ${vie}
  ${voir.length ? `<p class="rch-h vi-h">Fêtés le même jour <span>${voir.length}</span></p><div class="rch-g">${voir.map(([k, v]) => `<button class="vi-l" data-go="saint-${k}">${medaillon(v)}<span class="vi-lt">${esc(v.nom)}<small>${esc(v.type)} · ${esc(v.fete)}</small></span><span class="rg-ch">${sv('<path d="M9 6l6 6-6 6"/>', 15)}</span></button>`).join('')}</div>` : ''}
  <div class="signaler" style="margin-top:34px"><button data-act="signaler">${I.drapeau}Signaler un bug ou une erreur</button></div>
  <button id="enhaut" data-fixe hidden data-act="haut" style="position:absolute;top:64px;left:50%;transform:translateX(-50%);z-index:25;height:38px;padding:0 16px;border-radius:999px;background:var(--carte);box-shadow:var(--ombre);font-weight:600;color:var(--titre);display:inline-flex;align-items:center;gap:6px">${sv('<path d="M6 15l6-6 6 6"/>', 16)}En haut</button>`;
} };
/* fine barre de progression de lecture sous la barre du haut */
defile.addEventListener('scroll', () => { const b = $('.vi-progres i'); if (!b) return; const max = defile.scrollHeight - defile.clientHeight; b.style.transform = `scaleX(${max > 0 ? Math.min(1, defile.scrollTop / max) : 0})`; }, { passive: true });

/* Vie des saints du jour */
PAGES.saints = { onglet: 'aujourdhui', haut: 'retour', rendre() {
  const j = jourDonnees(), s = D.SAINTS[j.une];
  const nSyn = j.synaxaire.flat().length, nGau = j.gaulois.length;
  const syn = etat.ongletSaints === 'synaxaire';
  const lignesSyn = j.synaxaire.map(g => `<div class="liste blanche vs-liste">${g.map(id => { const x = D.SAINTS[id]; return `<button class="ligne" data-go="saint-${id}">${medaillon(x)}<span class="t">${esc(x.nom)}${x.type ? `<small>${esc(x.type)}${x.vie ? ' · <b>Vie complète</b>' : ''}</small>` : ''}</span><span class="ch">${I.droite}</span></button>`; }).join('')}</div>`).join('');
  const groupes = [1, 2].map(g => j.gaulois.filter(x => x.groupe === g)).filter(g => g.length);
  const lignesGau = groupes.map(g => `<div class="liste blanche vs-liste">${g.map(x => `<button class="ligne" data-act="bientot">${medaillon(x)}<span class="t">${esc(x.nom)}<small>${esc(x.sous)}</small></span><span class="ch">${I.droite}</span></button>`).join('')}</div>`).join('') || `<p class="pad" style="color:var(--doux)">Aucun saint des Gaules ce jour dans la démo.</p>`;
  const dl = dateLongue(etat.jour), dC = dl[0].toUpperCase() + dl.slice(1);
  const livre = sv('<path d="M6.2 3.5h11.3c.6 0 1 .4 1 1v15H7.3a2.3 2.3 0 0 1-2.3-2.3V4.7c0-.7.5-1.2 1.2-1.2z"/><path d="M5 17.2c0-1.2 1-2.2 2.3-2.2h11.2"/><path d="M11.8 6.6v6M9.4 8.7h4.8"/>', 16);
  return `<div class="vs-heros"><img src="${s.image}" alt="">
    <div class="vs-heros-in">
      <span class="vs-heros-date">${dC}</span>
      <div class="vs-heros-ligne"><h1>${titreSaint(nomCourt(s.nom))}</h1><button class="vs-heros-cta" data-go="saint-${j.une}">${livre}Lire la vie</button></div>
      <p class="vs-heros-ext">${esc(s.extrait)}</p>
    </div>
  </div>
  <div class="vs-tete2 pad">
    <h2 class="titre2 vs-titre"><span class="l1">Vies</span><span class="l2">des saints</span></h2>
    <p class="vs-compte">${nSyn + nGau} saints fêtés ce jour</p>
  </div>
  <div class="seg vs-seg"><button data-act="ong-synaxaire" aria-pressed="${syn}">Synaxaire <em>(${nSyn})</em></button><button data-act="ong-gaulois" aria-pressed="${!syn}">Saints Gaulois <em>(${nGau})</em></button></div>
  ${syn ? '' : `<button class="gl-carte" data-go="gaules"><img src="v/gaules-carte.jpg" alt=""><span class="in"><span class="sur">Collection</span><span class="t">Vies des saints<br>des Gaules</span></span></button>`}
  <p class="groupe-titre vs-source">${syn ? 'Synaxaire du père Macaire de Simonos-Pétra' : 'Les Petits Bollandistes'}</p>
  ${syn ? lignesSyn : lignesGau}`;
} };

/* Vies des saints des Gaules (collection des Petits Bollandistes) */
const GAULES_NOV = [
  { j: 1, nom: 'Saint Bénigne de Smyrne', img: (window.GAULES_IMG || {}).benigne, sous: 'Disciple de saint Polycarpe de Smyrne, apôtre de la Bourgogne', lu: true },
  { j: 1, nom: 'Saint Marcel', img: (window.GAULES_IMG || {}).marcel, sous: 'Évêque et confesseur', lu: true },
  { j: 1, nom: 'Saint Vigor de Bayeux', img: (window.GAULES_IMG || {}).vigor, sous: 'Évêque' },
  { j: 1, nom: 'Saint Laurentin', sous: 'Ami de saint Grégoire de Langres', lu: true },
  { j: 1, nom: 'Saint Lézin d’Angers', img: (window.GAULES_IMG || {}).lezin, sous: 'Évêque' },
  { j: 3, nom: 'Saint Gwenaël', img: (window.GAULES_IMG || {}).gwenael, sous: 'Second higoumène de Landévennec' },
  { j: 3, nom: 'Saint Pirmin', img: (window.GAULES_IMG || {}).pirmin, sous: 'Chorévêque titulaire de Meltis' },
  { j: 4, nom: 'Saint Amans de Rodez', img: (window.GAULES_IMG || {}).amans, sous: 'Évêque' }
];
const MOIS_C = ['Janv.', 'Févr.', 'Mars', 'Avr.', 'Mai', 'Juin', 'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.'];
const MOIS_L = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const VIE_IRENEE = {"id": "irenee", "nom": "Saint Irénée de Lyon", "titre": "Évêque de Lyon, théologien", "dates": "Vers 130/140 – vers 200", "ville": "Lyon", "fete": "Fêté le 23 août", "image": "v/irenee-grec.jpg", "chapeau": "Venu d’Asie Mineure, disciple d’un disciple de l’apôtre Jean, Irénée fut évêque de Lyon et le premier grand théologien de l’Église en Gaule.", "article": [{"h": "De Smyrne à Lyon", "p": ["Irénée naît en Asie Mineure, vers 130-140. Dans une lettre conservée par Eusèbe de Césarée, il se souvient d’avoir écouté, adolescent, l’évêque Polycarpe de Smyrne raconter ce qu’il avait entendu de l’apôtre Jean et des autres témoins du Seigneur. Ce lien direct avec la génération apostolique fonde l’autorité de son témoignage.", "On ne sait pas quand il vint en Gaule. Lyon, carrefour commercial, abritait alors une communauté chrétienne de langue grecque, liée aux Églises d’Asie. Irénée y est prêtre quand éclate la persécution de 177."]}, {"h": "Les martyrs de Lyon", "p": ["En 177, des chrétiens de Lyon et de Vienne sont arrêtés, torturés et exécutés : l’évêque Pothin, presque nonagénaire, meurt en prison ; la jeune esclave Blandine est livrée aux bêtes dans l’amphithéâtre. La lettre que les survivants adressent aux Églises d’Asie et de Phrygie, conservée par Eusèbe, est l’un des plus anciens et des plus bouleversants documents du christianisme en Gaule.", "Irénée, envoyé à Rome pendant la persécution, échappe au martyre. À son retour, il succède à Pothin comme évêque de Lyon."]}, {"h": "Contre les hérésies", "p": ["Irénée affronte les doctrines gnostiques, qui opposaient au Dieu créateur un Dieu supérieur et méprisaient la chair. Dans son grand ouvrage, la « Dénonciation et réfutation de la gnose au nom menteur », dit Contre les hérésies, il expose ces systèmes, puis leur oppose la foi transmise par les apôtres, gardée dans les Églises par la succession des évêques et résumée dans la « règle de vérité ».", "Pour Irénée, un seul et même Dieu crée et sauve. Le Fils de Dieu « récapitule » en lui toute l’histoire humaine : nouvel Adam, il reprend le chemin de l’humanité pour le conduire à son accomplissement. Le salut n’est pas une fuite hors du corps, mais la vie de l’homme tout entier, chair comprise, dans la communion de Dieu."], "citation": ["Factus est quod sumus nos, uti nos perficeret esse quod est ipse.", "Il est devenu ce que nous sommes, pour faire de nous ce qu’il est lui-même.", "Contre les hérésies, V, préface"]}, {"h": "Un artisan de paix", "p": ["Vers 190, l’évêque de Rome Victor veut exclure de la communion les Églises d’Asie, qui célèbrent Pâques à une date différente. Irénée lui écrit pour l’en dissuader : les anciens, rappelle-t-il, avaient gardé la paix malgré ces différences. Eusèbe note qu’il portait bien son nom, qui signifie « pacifique »."]}, {"h": "Mémoire", "p": ["On ignore la date et les circonstances de sa mort ; la tradition qui fait de lui un martyr est tardive. Son tombeau était vénéré dans la crypte de l’église Saint-Irénée de Lyon, saccagée en 1562. Ses œuvres, écrites en grec, ne nous sont parvenues qu’en traduction : latine pour le Contre les hérésies, arménienne pour la Démonstration de la prédication apostolique.", "L’Église orthodoxe le commémore le 23 août comme hiéromartyr ; l’Occident le fête le 28 juin. Sa théologie de la récapitulation et de la divinisation de l’homme est très présente chez les théologiens orthodoxes."]}], "reperes": [["Naissance", "Asie Mineure, vers 130-140"], ["Évêque", "Lyon, après 177"], ["Mort", "Vers 200"], ["Fête", "23 août"]], "oeuvres": [["Contre les hérésies (Adversus haereses)", "Cinq livres ; original grec perdu, traduction latine ancienne complète."], ["Démonstration de la prédication apostolique", "Exposé de la foi ; conservé en arménien."]], "sources": ["Eusèbe de Césarée, Histoire ecclésiastique, V (lettre des Églises de Lyon et de Vienne ; Irénée).", "A. Rousseau, L. Doutreleau et al. (éd., trad.), Irénée de Lyon, Contre les hérésies, Paris, Cerf, Sources chrétiennes 100, 152-153, 210-211, 263-264, 293-294.", "A. Rousseau (éd., trad.), Démonstration de la prédication apostolique, Sources chrétiennes 406, 1995."], "credit": ""};
PAGES.gaules = { onglet: 'aujourdhui', haut: 'retour', image: true, rendre() {
  /* Vies des saints des Gaules : mêmes codes que les pages de livres (en-tête flouté, vignette, cartes blanches, listes ; pas de doré) */
  const m = etat.moisGaules ?? 10, lus = GAULES_NOV.filter(x => x.lu).length, nov = m === 10;
  const mot = MOIS_L[m], de = /^[aeiou]/.test(mot) ? 'd’' : 'de ';
  const jour = +etat.jour.slice(8), duJour = GAULES_NOV.find(x => x.j === jour) || GAULES_NOV.find(x => !x.lu) || GAULES_NOV[0], estDuJour = duJour.j === jour;
  const fl = sv('<path d="M9 6l6 6-6 6"/>', 16);
  const ligne = x => `<button class="fl-nom gl2-l" data-act="bientot"><span class="gl2-date"><b>${x.j}</b><small>nov.</small></span><span class="gl2-ico">${x.img ? `<img src="${x.img}" alt="" loading="lazy">` : SILHOUETTE}</span><span class="fl-n">${esc(x.nom)}<em>${esc(x.sous)}</em></span>${x.lu ? '<span class="gl2-lu">Lu</span>' : ''}<span class="lv-ch">${fl}</span></button>`;
  return `<section class="gl2-heros">
    <div class="heros vi-heros"><img src="v/irenee-grec.jpg" alt="Icône de saint Irénée de Lyon"></div>
    <div class="gl2-heros-tx pad">
      <p class="vi-eb">Saint du jour · Saints des Gaules</p>
      <h1 class="gl2-heros-nom">Saint Irénée de Lyon</h1>
      <p class="gl2-heros-meta">Évêque de Lyon, théologien · Fêté le 23 août</p>
      <button class="gl2-heros-btn" data-go="gvie-irenee"><span>Lire sa vie</span>${sv('<path d="M5 12h14M13 6l6 6-6 6"/>', 18)}</button>
    </div>
  </section>
  <div class="ch-corps gl2">
    <div class="gl2-stats"><div><b>491</b><span>vies</span></div><div><b>12</b><span>mois</span></div><div><b>${lus}</b><span>lues</span></div><button data-act="bientot">${sv('<path d="M4 7h3l10 10h3M4 17h3l3-3M14 10l3-3h3M18 4l2 3-2 3M18 14l2 3-2 3"/>', 18)}<span>Au hasard</span></button></div>
    <div class="sec-tete gl2-cat"><div><h2 class="h2">Découvrez nos saints</h2><p class="gl2-cat-st">Au fil de l’année</p></div></div>
    <div class="gl-mois gl2-mois">${MOIS_C.map((t, i) => `<button data-act="gmois-${i}" aria-pressed="${i === m}">${t}</button>`).join('')}</div>
    <p class="fl-groupe">Saints ${de}${mot}<span>${nov ? GAULES_NOV.length + ' dans cette démo' : ''}</span></p>
    ${nov ? `<div class="fl-carte">${GAULES_NOV.map(ligne).join('')}</div>` : `<div class="fl-carte gl2-vide"><p>Dans cette démo, seul le mois de novembre est rempli.</p></div>`}
    <div class="lv-verset gl2-apropos"><small>À propos</small><p>Les vies des saints d’Occident, des premiers siècles jusqu’au schisme : évêques des Gaules, moines, martyrs et vierges que l’Église orthodoxe vénère aussi.</p><span>D’après Mgr Paul Guérin, Les Petits Bollandistes</span></div>
  </div>`;
}, apres() { const b = $('.gl-mois [aria-pressed="true"]'); if (b) b.parentElement.scrollLeft = b.offsetLeft - (b.parentElement.clientWidth - b.offsetWidth) / 2; } };

/* Vie d'un saint des Gaules (exemple : saint Irénée de Lyon, d'après la rubrique Occident du site) */
PAGES.gvie = { onglet: 'aujourdhui', haut: 'retour', image: true, rendre() {
  const s = VIE_IRENEE, mots = s.article.flatMap(a => a.p).join(' ').split(/\s+/).length, minutes = Math.max(1, Math.round(mots / 200));
  const cit = c => `<figure class="gv-cit"><blockquote lang="la">${esc(c[0])}</blockquote><p>« ${esc(c[1])} »</p><figcaption>${esc(c[2])}</figcaption></figure>`;
  return `<div class="vi-progres" data-fixe aria-hidden="true"><i></i></div>
  <div class="heros vi-heros gv-heros"><img src="${s.image}" alt="Icône de saint Irénée de Lyon"></div>
  <div class="vi-tete pad">
    <p class="vi-eb">Saints des Gaules · ${esc(s.fete)}</p>
    <p class="vi-honneur">Saint</p>
    <h1 class="vi-nom">Irénée de Lyon</h1>
    <p class="vi-duree">${sv('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', 15)}${minutes} min de lecture · ${esc(s.titre)}</p>
    <div class="vi-actions"><button class="vi-b" data-act="bientot">${I.coeur}Favori</button><button class="vi-b" data-act="partager">${I.partage}Partager</button></div>
    <div class="pr-filet"></div>
  </div>
  <div class="lecture pad vi-texte gv-texte" style="font-size:${etat.police + 2}px">
    <p class="gv-chapeau">${esc(s.chapeau)}</p>

    ${s.article.map((a, i) => `<h2 class="gv-h">${esc(a.h)}</h2>${a.p.map((p, k) => (!i && !k ? `<p class="gv-p1">${lettrine(p[0].normalize('NFD')[0].toUpperCase(), true)}${esc(p.slice(1))}</p>` : `<p>${esc(p)}</p>`)).join('')}${a.citation ? cit(a.citation) : ''}`).join('')}
  </div>
  <div class="pad gv-bas">
    <p class="fl-groupe">Ses œuvres</p>
    <div class="fl-carte">${s.oeuvres.map(([t, d]) => `<div class="gv-o"><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')}</div>
    <p class="fl-groupe">Sources</p>
    <div class="fl-carte gv-src">${s.sources.map(x => `<p>${esc(x)}</p>`).join('')}</div>
    <div class="vi-fin"><span class="lc-croix">✣</span><p class="vi-src">D’après la rubrique <b>Occident</b> de Doxologie</p></div>
  </div>`;
} };
/* Lectures du jour */
PAGES.lecture = { onglet: 'aujourdhui', haut: 'retour', retourVers: 'aujourdhui', image: true, rendre(type) {
  const apo = type === 'apotre', j = jourDonnees(), L = D.LECTURES[apo ? j.apotre : j.evangile];
  const autre = D.LECTURES[apo ? j.evangile : j.apotre];
  let n = L.debut;
  const vs = L.v.map((t, i) => {
    const m = t.match(/^(\d+)\|(.*)$/); if (m) { n = +m[1]; t = m[2]; }
    const num = `<sup class="lc-n">${n++}</sup>`;
    if (i === 0) { const l = t[0].toUpperCase(); return `<p class="lc-v lc-v1">${lettrine(l)}${esc(t.slice(1))}</p>`; /* la lettrine ouvre le premier verset : pas de numéro */ }
    return `<p class="lc-v">${num}${esc(t)}</p>`;
  }).join('');
  return `<div class="heros lc-heros"><img src="v/ecritures-manuscrit.jpg" alt=""></div>
  <div class="lc-tete pad">
    <p class="eb">Saintes Écritures · ${dateCourte(etat.jour)}</p>
    <h1 class="titre2 lc-titre"><span class="l1">${apo ? 'L’Apôtre' : 'L’Évangile'}</span><span class="l2">du jour</span></h1>
  </div>
  <div class="seg lc-seg"><button data-go="lecture-apotre" aria-pressed="${apo}">Apôtre</button><button data-go="lecture-evangile" aria-pressed="${!apo}">Évangile</button></div>
  <div class="lc-ligne pad">
    <span class="lc-l-t"><small>${apo ? 'Épître' : 'Saint Évangile'} · Divine Liturgie</small>${esc(L.ref)}</span>
    <button class="lc-l-b" data-go="bible"><span class="lc-ico" style="--ico:url(${icoMenu('bible', false)})" aria-hidden="true"></span>Lire</button>
  </div>
  <div class="lc-puces pad"><button data-act="comprendre">${I.info}Comprendre les lectures</button><button data-act="usage">${I.info}Usage ${etat.usage === 'slave' ? 'slave' : 'grec'}</button></div>
  <div class="pad lc-texte versets" style="font-size:${etat.police + 2}px">${vs}</div>
  <div class="lc-fin pad"><span class="lc-croix">✣</span><p>Fin de la lecture</p></div>
  <button class="lc-suite" data-go="lecture-${apo ? 'evangile' : 'apotre'}"><span class="t"><small>Lire ensuite</small>${apo ? 'L’Évangile' : 'L’Apôtre'} · ${esc(autre.ref)}</span><span class="ch">${I.droite}</span></button>`;
} };

/* Hymnographie */
PAGES.hymnographie = { onglet: 'aujourdhui', haut: 'retour', image: true, rendre() {
  const h = D.HYMNES[jourDonnees().hymnes];
  return `<div class="heros-hymno"><img src="v/saints-copistes.webp" alt="Deux saints copistes, enluminure du Ménologe de Basile II"></div>
  <div class="hymno-tete">
    <p class="date">${dateLongue(etat.jour)}</p>
    <h1>Hymnographie</h1>
    <p class="sous-t">Tropaires et kondakia du jour</p>
    <div class="orne" aria-hidden="true"><i></i><svg viewBox="0 0 24 24" width="14" height="14"><path d="M12 3v18M6.5 8.5h11M8 17.5h8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg><i></i></div>
  </div>
  ${h.map(x => `<section class="pad hymne"><p class="genre">${x.genre} <span>· Ton ${x.ton}</span></p><h2>${x.titre}</h2><div class="lecture hymne-texte" style="font-size:${etat.police + 2}px">${lettrine(x.lettrine)}<p>${esc(x.texte)}</p></div><div class="rangee" style="gap:24px;clear:both"><button style="display:inline-flex;gap:8px;align-items:center;color:var(--doux);font-weight:600" data-act="copier-hymne">${I.copier}Copier</button><button style="display:inline-flex;gap:8px;align-items:center;color:var(--doux);font-weight:600" data-act="partager">${I.partage}Partager</button></div></section>`).join('')}`;
} };

/* Nos vidéos (toujours sombre) */
/* Couleur de fond du héros tirée de chaque miniature (moyenne, un peu assombrie) */
const VH_COULEURS = {};
function vhCouleur(img, cb) {
  const k = img.getAttribute('src'); if (VH_COULEURS[k]) return cb(VH_COULEURS[k]);
  const go = () => { try {
    const c = document.createElement('canvas'); c.width = 24; c.height = 14; const x = c.getContext('2d'); x.drawImage(img, 0, 0, 24, 14);
    const d = x.getImageData(0, 0, 24, 14).data; let r = 0, g = 0, bl = 0, n = 0;
    for (let i = 0; i < d.length; i += 4) { const s = Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]); const w = 1 + s / 40; r += d[i] * w; g += d[i + 1] * w; bl += d[i + 2] * w; n += w; }
    const m = Math.max(r, g, bl) / n, e = Math.min(.62, 92 / m); const f = v => Math.round(v / n * e); VH_COULEURS[k] = `rgb(${f(r)},${f(g)},${f(bl)})`; /* jamais trop clair */ cb(VH_COULEURS[k]);
  } catch (e) {} };
  img.complete && img.naturalWidth ? go() : img.addEventListener('load', go, { once: true });
}
const VH_MS = 10000; let vhEtape = 0, vhDebut = 0;
function vhMontrer(h, k) {
  vhEtape = k; vhDebut = Date.now(); etat.videoHero = k;
  ['.vh-imgs', '.vh-textes', '.vh-fonds'].forEach(s => [...h.querySelector(s).children].forEach((x, i) => x.classList.toggle('on', i === k)));
  h.querySelectorAll('.vh-points i').forEach((x, i) => { x.classList.remove('on'); if (i === k) { void x.offsetWidth; x.classList.add('on'); } });
  const t = h.querySelector('.vh-textes'), b = t.children[k]; if (b) t.style.height = b.offsetHeight + 'px';
}
setInterval(() => {
  const h = $('.vh'); if (!h) return;
  if (document.hidden) { vhDebut = Date.now(); return; }
  if (Date.now() - vhDebut >= VH_MS) vhMontrer(h, (vhEtape + 1) % h.querySelectorAll('.vh-points i').length);
}, 200);
const vidRemonter = () => { const bt = $('.vid-remonter'); if (bt) bt.classList.toggle('vu', defile.scrollTop > 500); };
defile.addEventListener('scroll', vidRemonter, { passive: true });
/* rangées de vidéos sous le héros ; les catéchèses viennent juste après les conférences */
function vidRangees() {
  const ordre = V.rows.filter(r => r.t !== 'Catéchèses'); const cat = V.rows.find(r => r.t === 'Catéchèses');
  if (cat) ordre.splice(ordre.findIndex(r => r.t === 'Conférences') + 1, 0, cat);
  const rows = ordre.filter(r => etat.filtreVideos === 'Toutes' || r.t === etat.filtreVideos);
  return rows.map(r => `<section style="margin-top:30px"><div class="sec-tete"><div><h2 style="margin:0;font-size:25px;font-weight:700;letter-spacing:-.02em">${esc(r.t)}</h2><div style="color:#9b978f;font-size:15px;margin-top:4px">${r.ranked ? 'Sur toute la chaîne' : r.v.length + ' vidéos'}</div></div>${r.ranked ? '' : `<button class="lien-souligne" style="color:#fff" data-act="bientot"><span>Voir la playlist</span>${I.fleche}</button>`}</div>
      <div class="carrousel">${r.v.map(x => `<a class="carte-video" style="width:280px" href="https://www.youtube.com/watch?v=${x.id}" target="_blank" rel="noopener"><span class="vign"><img src="v/thumbs/${x.id}.jpg" alt="" loading="lazy"><span class="duree">${esc(x.d || '')}</span></span><h4 style="font-family:var(--sans);font-weight:700;font-size:16.5px;color:#fff">${esc(x.t)}</h4><span class="meta" style="color:#9b978f">${esc((x.a || '') + (x.v ? ' · ' + x.v : ''))}</span></a>`).join('')}</div></section>`).join('');
}
PAGES.videos = { onglet: 'aujourdhui', haut: 'fermer', sombre: true, rendre() {
  const h = V.hero.slice(0, 4), i = Math.min(etat.videoHero || 0, h.length - 1); /* 4 diapos seulement */
  const filtres = ['Toutes', 'Conférences', 'Catéchèses', 'Entrevues', 'Apologétiques'];
  /* les catéchèses viennent juste après les conférences */
  const ordre = V.rows.filter(r => r.t !== 'Catéchèses'); const cat = V.rows.find(r => r.t === 'Catéchèses');
  if (cat) ordre.splice(ordre.findIndex(r => r.t === 'Conférences') + 1, 0, cat);
  
  const on = k => k === i ? ' on' : '';
  return `<div class="page-videos" style="padding-top:102px">
    <div class="vh">
      <div class="vh-fonds" aria-hidden="true">${h.map((x, k) => `<span class="${on(k)}"></span>`).join('')}</div>
      <div class="pad" data-glisse="hero"><div class="vh-imgs">${h.map((x, k) => `<a class="${on(k).trim()}" href="https://www.youtube.com/watch?v=${x.id}" target="_blank" rel="noopener" tabindex="${k === i ? 0 : -1}"><img src="v/thumbs-hd/${x.id}.jpg" data-petite="v/thumbs/${x.id}.jpg" alt="" onerror="this.onerror=null;this.src=this.dataset.petite"></a>`).join('')}</div></div>
      <div class="vh-textes">${h.map((v, k) => `<div class="${on(k).trim()}">
        <p class="eb vh-eb"><img src="v/logo-couleur.svg" alt="">Publication</p>
        <h1 class="vh-t">${esc(v.t)}</h1>
        <div class="vh-meta"><span class="vh-cat">${esc(v.cat)}</span>${esc(v.d)}<span>${esc(v.v)}</span></div>
        <p class="vh-avec">Avec ${esc(v.who)}</p>
        <a class="vh-regarder" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">${I.lecture}Regarder</a>
      </div>`).join('')}</div>
      <div class="vh-points">${h.map((x, k) => `<button data-vh="${k}" aria-label="Vidéo ${k + 1}"><i${k === i ? ' class="on"' : ''}></i></button>`).join('')}</div>
    </div>
    <div class="carrousel" style="margin-top:22px;padding-bottom:8px">${filtres.map(f => `<button class="puce-v" data-act="filtre-${f}" aria-pressed="${etat.filtreVideos === f}">${f}</button>`).join('')}</div>
    <div id="vid-rangees">${vidRangees()}</div>
  </div>
  <button class="vid-remonter" data-fixe data-act="haut" aria-label="Remonter en haut">${sv('<path d="M12 19V5M6 11l6-6 6 6"/>', 20)}</button>`;
}, apres() {
  const h = $('.vh'); if (!h) return;
  const imgs = h.querySelectorAll('.vh-imgs img'), fonds = h.querySelectorAll('.vh-fonds span');
  imgs.forEach((im, k) => { const p = new Image(); p.src = im.dataset.petite; vhCouleur(p, c => fonds[k].style.setProperty('--c', c)); });
  h.querySelectorAll('[data-vh]').forEach(b => b.onclick = () => vhMontrer(h, +b.dataset.vh));
  vhMontrer(h, Math.min(etat.videoHero || 0, imgs.length - 1));
  vidRemonter();
} };

/* Bible */
const I_ROUAGE = '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>';
const LANGUES2 = { grc: 'Grec', cu: 'Slavon', la: 'Latin' };
const LANGUES1 = { fr: 'Français', en: 'Anglais' };
const APERCU = { fr: 'Au commencement était la Parole, et la Parole était avec Dieu.', en: 'In the beginning was the Word, and the Word was with God.' };
if (etat.langue2 === 'en') { etat.langue2 = 'grc'; etat.langue1 = 'en'; ecrire('langue2', 'grc'); ecrire('langue1', 'en'); }
PAGES.bible = { onglet: 'bible', rendre() {
  const B = D.JEAN1, sel = etat.verset, para = etat.bibAff === 'para' && !paraBloque(); /* langue liturgique sous chaque verset : verset par verset seulement */
  const L2 = B[etat.langue2] || B.la, nomL2 = LANGUES2[etat.langue2] || 'Latin';
  const anim = etat.selAnim; etat.selAnim = false; /* animation d'ouverture seulement quand on vient de choisir un verset */
  const selL = selV(), nc = selL.reduce((n, k) => n + nbCom(k), 0);
  const barre = sel == null
    ? `
       <span style="flex:1"></span>
       <div class="bib-bt bib-ref-btn"><button class="bib-livres" data-act="choisir-livre" aria-label="Les livres de la Bible">${sv('<g fill="currentColor" stroke="none"><path d="M6 1.5h1.4v21H6a1.9 1.9 0 0 1-1.9-1.9V3.4A1.9 1.9 0 0 1 6 1.5z"/><path fill-rule="evenodd" d="M8.1 1.5h9.8a1.9 1.9 0 0 1 1.9 1.9v17.2a1.9 1.9 0 0 1-1.9 1.9H8.1zM12.95 1.5V7l2.4-1.5 2.4 1.5V1.5z"/><path d="M13.6 1.5h3.5v4.3l-1.75-1.2-1.75 1.2z"/></g>', 19)}</button><button data-act="choisir-livre" aria-label="Choisir un livre">Jean</button><button data-act="choisir-chap" aria-label="Choisir un chapitre">1${sv('<path d="M8 10l4 4 4-4"/>', 14)}</button></div>
       <span style="flex:1"></span>
       <div class="bib-bt bib-outils bib-droite">
         <button data-act="cherche-bible" aria-label="Rechercher dans la Bible">${sv('<circle cx="11" cy="11" r="6.6"/><path d="M20 20l-4-4"/>', 19)}</button>
         <button data-act="sauvegardes" aria-label="Signets">${sv('<path d="M7 3.8h10a.8.8 0 01.8.8v15.6l-5.8-4-5.8 4V4.6a.8.8 0 01.8-.8z"/>', 19)}</button>
         <button data-act="reglages-bible" aria-label="Réglages de la Bible">${I.rouage}</button>
       </div>`
    : `<button class="btn-gris bib-ref" data-act="deselect"><span class="fermer">${sv('<path d="M6 6l12 12M18 6L6 18"/>', 16)}</span>${refV(selL)}</button>
       <span style="flex:1"></span>
       ${nc ? `<button class="btn-gris bib-com" data-act="commentaires"><span class="bib-com-av"><img src="v/m-cyrille.jpg" alt=""><img src="v/m-chrysostome.jpg" alt=""></span>Commentaires <span class="bib-com-n">${nc}</span>${sv('<path d="M9 5l7 7-7 7"/>', 14)}</button>`
           : `<span class="bib-com bib-com-vide">Pas de commentaire</span>`}`;
  const icCom = k => `<button class="v-com" data-act="com-${k}" aria-label="Commentaires des Pères sur le verset ${k + 1}">${sv('<path d="M4.5 5h15v10.5H10.5L6.5 19v-3.5h-2z"/><path d="M8.5 9h7M8.5 12h4.5"/>', 16)}</button>`;
  /* mode « en continu » : tout le chapitre d'un seul tenant, sans retour à la ligne entre les versets */
  const SECTIONS = { 0: 'La Parole faite chair' };
  const vs = B.fr.map((t, k) => {
    const cle = 'Jean 1, ' + (k + 1), c = etat.surl[cle];
    const texte = etat.latinSeul ? L2[k] : etat.langue1 === 'en' ? B.en[k] : t;
    const v = `<span class="verset${selL.includes(k) ? ' choisi' + (anim ? ' anim' : '') : ''}${c ? ' surl-' + c : ''}" data-act="verset-${k}"><sup>${k + 1}</sup>${esc(texte)}${etat.notes[cle] ? `<span class="v-note">${I.notePlein}</span>` : ''}${nbCom(k) ? icCom(k) : ''}${etat.bilingue && !etat.latinSeul ? `<span class="la" lang="${etat.langue2}">${esc(L2[k])}</span>` : ''}</span>`;
    if (!para) return v;
    const debut = k in SECTIONS, fin = k + 1 === B.fr.length || (k + 1) in SECTIONS;
    return (debut ? (k ? '<p class="bp">' : `<h3 class="bp-titre">${SECTIONS[0]}</h3><p class="bp">`) : '') + v + (fin ? '</p>' : ' ');
  }).join('');
  const aNote = sel != null && etat.notes['Jean 1, ' + (sel + 1)];
  return `<div class="bib-barre${sel == null ? '' : ' fixe'}${anim ? ' anim' : ''}">${barre}</div>
  ${etat.continue && sel == null ? `<div class="pad bib-cont"><span class="bib-cont-p">${sv('<path d="M7 4.8v14.4a.9.9 0 001.4.8l11.3-7.2a.9.9 0 000-1.6L8.4 4a.9.9 0 00-1.4.8z" fill="currentColor" stroke="none"/>', 12)}Lecture continue · Jean</span><button data-act="continu-off" aria-label="Arrêter la lecture continue">Arrêter</button></div>` : ''}
  <div class="pad versets bib-texte${para ? ' bib-para' : ''}${etat.continue ? ' bib-continu' : ''}" style="font-size:${etat.police + 2}px">${vs}</div>
  ${etat.continue ? `<div class="pad bib-suite" style="font-size:${etat.police + 2}px"><p class="bib-suite-t">Chapitre 2</p><p class="bib-suite-tx"><sup>1</sup>Le troisième jour, il y eut des noces à Cana en Galilée. La mère de Jésus était là, et Jésus fut aussi invité aux noces avec ses disciples.</p><i></i><i></i><i style="width:62%"></i><p class="bib-suite-n">Démo : la suite du livre s’affichera ici, chapitre après chapitre.</p></div>` : ''}
  <div class="pad bib-fin bib-fin0${etat.continue ? ' cache' : ''}"><p class="eb">Fin du chapitre 1</p><div class="bib-fin-b"><button data-go="chapitres-jean">${sv('<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>', 17)}Chapitres de Jean</button><button data-go="livres">${sv('<path d="M5 4.5h4v15H5zM10.5 4.5h4v15h-4zM16 5.2l3.6-.9 3 14.3-3.6.9z"/>', 17)}Tous les livres</button></div></div>
  ${sel == null ? `<button data-fixe class="bib-fl" style="left:16px;opacity:.55" data-act="bientot" aria-label="Chapitre précédent">${I.gauche}</button><button data-fixe class="bib-fl" style="right:16px" data-act="chap-suivant" aria-label="Chapitre suivant">${I.droite}</button>`
  : `<div data-fixe class="bib-sel${anim ? ' anim' : ''}">
      <div class="bib-sel-latin"><p class="bib-sur" style="margin:0 0 6px">${nomL2}</p><p lang="${etat.langue2}">${selL.map(k => `<sup>${k + 1}</sup>${esc(L2[k])}`).join(' ')}</p></div>
      <div class="bib-sel-outils">
        ${['jaune', 'vert', 'rose', 'bleu'].map(c => `<button class="rond-couleur" data-act="surl-${c}" aria-label="Surligner en ${c}" aria-pressed="${selL.every(k => etat.surl['Jean 1, ' + (k + 1)] === c)}" style="background:${{ jaune: '#f5d660', vert: '#9fd6a8', rose: '#f0b3c6', bleu: '#a9c6f0' }[c]}"></button>`).join('')}
        <span class="bib-sel-sep"></span>
        ${(() => { const a = selL.every(k => etat.signets.includes(k)); return `<button class="ib${a ? ' a-signet' : ''}" data-act="signet" aria-label="${a ? 'Retirer le signet' : 'Ajouter un signet'}" aria-pressed="${a}">${a ? I.signetPlein : I.signet}</button>`; })()}<button class="ib${aNote ? ' a-note' : ''}" data-act="note" aria-label="${aNote ? 'Modifier la note' : 'Ajouter une note'}">${aNote ? I.notePlein : I.note}</button><button class="ib" data-act="copier-verset" aria-label="Copier">${I.copier}</button><button class="ib" data-act="partager" aria-label="Partager">${I.partage}</button>
      </div></div>`}`;
} };

/* Calendrier */
/* icônes des fêtes (à compléter) */
const FETES_IMG = { '2026-11-21': 'v/fetes/entree-temple.jpg', '2026-12-25': 'v/fetes/nativite.jpg', '2027-01-06': 'v/fetes/theophanie.jpg', '2027-02-02': 'v/fetes/rencontre.jpg', '2026-09-08': 'v/fetes/nativite-mdd.jpg', '2026-09-14': 'v/fetes/exaltation.jpg' };
/* Accueil personnalisable : ordre et choix des blocs (gardés sur l'appareil) */
const BLOCS_ACC = [['cal', 'Prochaine fête'], ['fetes', 'Fêtés ce jour'], ['priere', 'Prière de l’heure'], ['radio', 'Radio'], ['lectures', 'Lectures du jour'], ['videos', 'Nos vidéos'], ['carte', 'Églises et reliques'], ['saints', 'Vies des saints'], ['gaules', 'Saints des Gaules']];
const ACC_DEFAUT = ['cal', 'fetes', 'priere', 'lectures', 'radio', 'gaules', 'videos'];
/* blocs toujours présents sur l'accueil : on peut les déplacer, pas les retirer */
const ACC_FIXES = ['fetes', 'lectures'];
const ordreAcc = () => {
  const s = lire('accueil', null); if (!Array.isArray(s)) return ACC_DEFAUT.slice();
  const o = s.filter(k => BLOCS_ACC.some(b => b[0] === k));
  ACC_FIXES.forEach(k => { if (!o.includes(k)) o.push(k); });
  /* nouveau bloc « Saints des Gaules » : ajouté une fois (après les lectures) pour ceux qui avaient déjà personnalisé l'accueil */
  if (!lire('accGaules', false)) { ecrire('accGaules', true); if (!o.includes('gaules')) { const i = o.indexOf('lectures'); o.splice(i < 0 ? o.length : i + 1, 0, 'gaules'); ecrire('accueil', o); } }
  /* la radio passe juste après les lectures du jour (une fois, pour ceux qui avaient déjà personnalisé l'accueil) */
  if (!lire('accRadio', false)) { ecrire('accRadio', true); const r = o.indexOf('radio'), l = o.indexOf('lectures'); if (r >= 0 && l >= 0 && r !== l + 1) { o.splice(r, 1); o.splice(o.indexOf('lectures') + 1, 0, 'radio'); ecrire('accueil', o); } }
  return o; };
function blocsAccueil(B) { return ordreAcc().map(k => B[k] ? B[k]() : '').join('\n'); }
function listePerso() {
  const o = ordreAcc(), nom = k => BLOCS_ACC.find(b => b[0] === k)[1];
  const fl = d => sv(d, 16);
  const vis = o.map(k => `<div class="pa-l" data-k="${k}">
      ${ACC_FIXES.includes(k) ? `<span class="pa-b pa-fixe" aria-label="Bloc toujours affiché" title="Toujours affiché">${fl('<rect x="6" y="10.5" width="12" height="9" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5"/>')}</span>` : `<button class="pa-b pa-moins" data-act="acc-retirer-${k}" aria-label="Retirer">${fl('<path d="M6 12h12"/>')}</button>`}
      <span class="pa-n">${nom(k)}</span>
      <span class="pa-grip" aria-label="Glisser pour déplacer">${fl('<path d="M5 8h14M5 12h14M5 16h14"/>')}</span></div>`).join('');
  const caches = BLOCS_ACC.filter(b => !o.includes(b[0]));
  return `<p class="pa-h">Sur l’accueil</p><div class="pa-g pa-vis">${vis || '<p class="pa-vide">Aucun bloc : ajoutez-en ci-dessous.</p>'}</div>
    ${caches.length ? `<p class="pa-h">À ajouter</p><div class="pa-g">${caches.map(([k, n]) => `<button class="pa-l pa-ajout" data-k="${k}" data-act="acc-ajout-${k}"><span class="pa-b pa-plus">${fl('<path d="M12 6v12M6 12h12"/>')}</span><span class="pa-n">${n}</span></button>`).join('')}</div>` : ''}`;
}
/* la liste change en douceur : chaque bloc glisse de son ancienne place à la nouvelle */
function flipPerso(change) {
  const l = $('#fe .pa-liste'); if (!l) return change();
  const avant = {}; l.querySelectorAll('[data-k]').forEach(x => { avant[x.dataset.k] = x.getBoundingClientRect().top; });
  change();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  l.querySelectorAll('[data-k]').forEach(x => {
    const a = avant[x.dataset.k], d = a == null ? null : a - x.getBoundingClientRect().top;
    if (d == null) x.animate([{ opacity: 0, transform: 'scale(.9)' }, { opacity: 1, transform: 'none' }], { duration: 340, easing: 'cubic-bezier(.2,1.3,.4,1)' });
    else if (Math.abs(d) > 1) x.animate([{ transform: `translateY(${d}px) scale(1.02)`, zIndex: 2 }, { transform: 'none', zIndex: 2 }], { duration: Math.min(560, 300 + Math.abs(d) * .4), easing: 'cubic-bezier(.2,.9,.25,1.08)' });
  });
}
/* glisser un bloc avec le doigt (par sa poignée) */
document.addEventListener('pointerdown', e => {
  const h = e.target.closest('#fe .pa-grip'); if (!h) return;
  e.preventDefault();
  const row = h.closest('.pa-l'), rows = [...row.parentElement.querySelectorAll('.pa-l[data-k]')], i0 = rows.indexOf(row);
  const pas = row.getBoundingClientRect().height, y0 = e.clientY; let cible = i0;
  try { navigator.vibrate?.(8); } catch (_) {}
  row.classList.add('pa-tire'); rows.forEach(r => { if (r !== row) r.style.transition = 'transform .24s cubic-bezier(.2,.8,.3,1)'; });
  const bouge = ev => {
    const dy = Math.max(-i0 * pas - 8, Math.min((rows.length - 1 - i0) * pas + 8, ev.clientY - y0));
    row.style.transform = `translateY(${dy}px) scale(1.035)`;
    const n = Math.max(0, Math.min(rows.length - 1, i0 + Math.round(dy / pas)));
    if (n !== cible) { cible = n; try { navigator.vibrate?.(4); } catch (_) {} }
    rows.forEach((r, k) => { if (r === row) return; const t = k > i0 && k <= cible ? -pas : k < i0 && k >= cible ? pas : 0; r.style.transform = t ? `translateY(${t}px)` : ''; });
  };
  const fin = () => {
    removeEventListener('pointermove', bouge); removeEventListener('pointerup', fin); removeEventListener('pointercancel', fin);
    row.style.transition = 'transform .22s cubic-bezier(.2,.9,.3,1.1)'; row.style.transform = `translateY(${(cible - i0) * pas}px)`;
    setTimeout(() => {
      if (cible !== i0) { const o = ordreAcc(), [k] = o.splice(i0, 1); o.splice(cible, 0, k); ecrire('accueil', o); $('#fe .pa-liste').innerHTML = listePerso(); fondPerso(); }
      else { rows.forEach(r => { r.style.transition = ''; r.style.transform = ''; }); row.classList.remove('pa-tire'); }
    }, 220);
  };
  addEventListener('pointermove', bouge); addEventListener('pointerup', fin); addEventListener('pointercancel', fin);
}, true);
function fondPerso() { const y = defile.scrollTop; rendre(); defile.scrollTop = y; }
function feuillePerso() {
  feuille(teteFeuille('Accueil', 'Personnaliser', 'l’accueil') + `<p class="feuille-txt pa-intro">Faites glisser un bloc pour le déplacer, retirez ceux dont vous n’avez pas besoin, ajoutez-en d’autres.</p>
    <div class="pa-liste">${listePerso()}</div>
    <button class="pa-raz" data-act="acc-raz">Rétablir l’accueil d’origine</button>
    <button class="sig-envoyer" data-ferme>Terminé</button>`);
}
function majPerso(o) {
  flipPerso(() => {
    if (o) ecrire('accueil', o); else { try { localStorage.removeItem('dx2-accueil'); } catch (e) {} }
    const l = $('#fe .pa-liste'); if (l) l.innerHTML = listePerso();
  });
  fondPerso();
}
/* explication courte de chaque fête (paragraphe déroulant) */
const FETES_TXT = {
  '2026-11-21': 'Vers l’âge de trois ans, la Vierge Marie est conduite par ses parents, Joachim et Anne, au Temple de Jérusalem pour y être consacrée à Dieu. Elle y grandit dans la prière jusqu’à ses fiançailles avec Joseph. L’Église voit en elle le vrai Temple, qui accueillera le Christ.',
  '2026-12-25': 'Le Fils de Dieu naît de la Vierge Marie à Bethléem : Dieu se fait homme pour que l’homme soit uni à Dieu. Les bergers et les mages viennent l’adorer. La fête est préparée par le carême de la Nativité.',
  '2027-01-06': 'Le Christ est baptisé dans le Jourdain par saint Jean-Baptiste. La Trinité se manifeste : la voix du Père se fait entendre, l’Esprit descend comme une colombe. Ce jour-là, l’Église bénit solennellement les eaux.',
  '2027-02-02': 'Quarante jours après sa naissance, Jésus est présenté au Temple par Marie et Joseph. Le vieillard Syméon le reçoit dans ses bras et reconnaît en lui le Sauveur ; la prophétesse Anne l’annonce à tous.',
  '2026-09-08': 'Naissance de la Vierge Marie, fille de Joachim et Anne, restés longtemps sans enfant. C’est la première grande fête de l’année liturgique, qui commence le 1ᵉʳ septembre : l’aube du salut.',
  '2026-09-14': 'L’Église rappelle la découverte de la Croix du Christ à Jérusalem par sainte Hélène, au IVᵉ siècle, et son élévation devant le peuple. La Croix, instrument de mort, devient signe de victoire. C’est un jour de jeûne.',
};
/* heure d'une notification choisie (roue de l'iPhone) : enregistrée, et la carte « À cette heure » suit */
document.addEventListener('change', e => {
  const k = e.target.dataset && e.target.dataset.heure; if (!k || !e.target.value) return;
  etat.heures[k] = e.target.value; ecrire('heures', etat.heures);
  const l = e.target.nextElementSibling; if (l) l.textContent = e.target.value.replace(/^0/, '').replace(':', ' h ');
  if (k === 'matin' || k === 'soir') dire(soir() ? 'Prière du soir affichée en ce moment' : 'Prière du matin affichée en ce moment');
});
document.addEventListener('change', e => {
  const s = e.target.closest('select[data-menu]'); if (!s) return;
  if (s.dataset.menu === 'semaine') { etat.semaine = s.value === 'dimanche' ? 'dimanche' : 'lundi'; ecrire('semaine', etat.semaine); return; }
  action(s.dataset.menu + '-' + s.value, s);
});
/* déroulants (<details>) : ouverture et fermeture en douceur.
   On anime un conteneur ordinaire (.dt-corps, toujours en overflow:hidden) plutôt que le <details> lui-même :
   aucune mise en page ne change à la fin, donc pas de saut (notamment sur Safari). */
document.addEventListener('click', e => {
  const s = e.target.closest('details > summary'); if (!s) return;
  const d = s.parentElement, c = d.querySelector(':scope > .dt-corps'); if (!c) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  e.preventDefault();
  const ouvrir = !d.classList.contains('ouvert');
  const hAct = d.open ? c.getBoundingClientRect().height : 0;
  c.getAnimations().forEach(a => a.cancel()); [...c.children].forEach(x => x.getAnimations().forEach(a => a.cancel()));
  d._anim = null;
  if (ouvrir) d.open = true;
  const hFin = ouvrir ? c.getBoundingClientRect().height : 0, hDep = hAct;
  d.classList.toggle('ouvert', ouvrir);
  const an = c.animate([{ height: hDep + 'px' }, { height: hFin + 'px' }], { duration: ouvrir ? 560 : 400, easing: 'cubic-bezier(.25,.8,.25,1)', fill: 'forwards' });
  [...c.children].forEach(x => x.animate(ouvrir ? [{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }] : [{ opacity: 1 }, { opacity: 0 }], { duration: ouvrir ? 460 : 220, delay: ouvrir ? 120 : 0, easing: 'ease-out', fill: 'both' }));
  d._anim = an;
  an.onfinish = () => { if (d._anim !== an) return; if (!ouvrir) d.open = false; c.getAnimations().forEach(a => a.cancel()); [...c.children].forEach(x => x.getAnimations().forEach(a => a.cancel())); d._anim = null; };
});
const expFete = (iso, cls = '') => FETES_TXT[iso] ? `<details class="fete-exp ${cls}"><summary><span>Comprendre la fête</span>${sv('<path d="M6 9l6 6 6-6"/>', 14)}</summary><div class="dt-corps"><p>${FETES_TXT[iso]}</p></div></details>` : '';
const FETES = { '2026-11-21': 'Entrée au Temple de la Très Sainte Mère de Dieu', '2026-12-25': 'Nativité de notre Seigneur Jésus-Christ', '2027-01-06': 'Théophanie de notre Seigneur', '2027-02-02': 'Sainte Rencontre du Seigneur', '2026-09-08': 'Nativité de la Très Sainte Mère de Dieu', '2026-09-14': 'Exaltation de la Sainte Croix' };
function jeune(d) {
  const iso = isoDe(d), m = d.getMonth() + 1, j = d.getDate();
  if ((m === 11 && j >= 15) || (m === 12 && j <= 24)) return true;
  if ((m === 12 && j >= 25) || (m === 1 && j <= 4)) return false;
  if (iso === '2027-01-05') return true;
  return d.getDay() === 3 || d.getDay() === 5;
}
/* calendrier : le contenu qui change (grille, fiche, listes) apparaît en fondu */
function fonduCal(seulement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  $$(seulement || '#defile .cal-grille, #defile .cal-mois, #defile .cal-fiche, #defile .cal-liste, #defile .cal-cars').forEach(e => e.animate([{ opacity: seulement ? .25 : 0, transform: seulement ? 'translateY(4px)' : 'none' }, { opacity: 1, transform: 'none' }], { duration: seulement ? 320 : 260, easing: 'ease-out' }));
}
/* carêmes selon le calendrier choisi (dates civiles) : [nom, période, début, fin] */
function listeCaremes() { return etat.calendrier === 'julien'
    ? [['Carême de la Nativité', 'du 28 novembre 2026 au 6 janvier 2027', '2026-11-28', '2027-01-06'], ['Grand Carême', 'du 15 mars au 1ᵉʳ mai 2027', '2027-03-15', '2027-05-01'], ['Jeûne des Apôtres', 'du 28 juin au 11 juillet 2027', '2027-06-28', '2027-07-11'], ['Jeûne de la Dormition', 'du 14 au 27 août 2027', '2027-08-14', '2027-08-27']]
    : [['Carême de la Nativité', 'du 15 novembre au 24 décembre 2026', '2026-11-15', '2026-12-24'], ['Grand Carême', 'du 15 mars au 1ᵉʳ mai 2027', '2027-03-15', '2027-05-01'], ['Jeûne des Apôtres', 'le 28 juin 2027 (un seul jour cette année)', '2027-06-28', '2027-06-28'], ['Jeûne de la Dormition', 'du 1ᵉʳ au 14 août 2027', '2027-08-01', '2027-08-14']]; }
function caremeDu(iso) { return listeCaremes().find(c => iso >= c[2] && iso <= c[3]); }
PAGES.calendrier = { onglet: 'calendrier', rendre() {
  const [a, m] = etat.mois, prem = new Date(a, m, 1), nb = new Date(a, m + 1, 0).getDate();
  const dec = etat.semaine === 'dimanche' ? prem.getDay() : (prem.getDay() + 6) % 7; /* premier jour de la semaine : réglage */
  const choisi = etat.jourChoisi || AUJ;
  /* carêmes selon le calendrier choisi (dates civiles ; Pâques 2027 le 2 mai pour les deux calendriers) */
  const careme = listeCaremes();
  const enCareme = iso => careme.some(c => iso >= c[2] && iso <= c[3]);
  let cases = '<span></span>'.repeat(dec);
  for (let k = 1; k <= nb; k++) {
    const d = new Date(a, m, k), iso = isoDe(d);
    const cls = ['cal-j']; if (d.getDay() === 0) cls.push('dim'); if (iso === AUJ) cls.push('auj'); if (iso === choisi) cls.push('sel'); if (FETES[iso]) cls.push('fete'); if (FETES[iso] && enCareme(iso)) cls.push('fete-car');
    cases += `<button class="${cls.join(' ')}" data-act="jourcal-${iso}" aria-label="${dateLongue(iso)}"><b>${k}</b><span class="pts">${FETES[iso] ? '<i class="f"></i>' : ''}${enCareme(iso) ? '<i class="c"></i>' : jeune(d) ? '<i class="j"></i>' : ''}</span></button>`;
  }
  const moisCle = a + '-' + String(m + 1).padStart(2, '0');
  const fetesMois = Object.entries(FETES).filter(([k]) => k.startsWith(moisCle));
  const jours = (x, y) => Math.round((dateDe(y) - dateDe(x)) / 864e5);
  const surMoisCourant = a === +AUJ.slice(0, 4) && m === +AUJ.slice(5, 7) - 1;
  /* fiche du jour choisi */
  const dd = dateDe(choisi), J = D.JOURS[choisi], jn = jeune(dd), f = FETES[choisi], s = J && D.SAINTS[J.une];
  const pastilles = [J ? `<span class="cal-p">Ton ${J.ton}</span>` : '', enCareme(choisi) ? `<span class="cal-p cal-p-c"><i></i>${esc(careme.find(c => choisi >= c[2] && choisi <= c[3])[0])}</span>` : jn ? `<span class="cal-p cal-p-j"><i></i>${J ? esc(J.jeune) : 'Jour de jeûne'}</span>` : `<span class="cal-p"><i class="libre"></i>Pas de jeûne</span>`, f ? `<span class="cal-p cal-p-f${enCareme(choisi) ? ' en-car' : ''}"><i></i>${enCareme(choisi) ? 'Fête en temps de carême' : 'Fête'}</span>` : ''].join('');
  const fiche = `<div class="cal-fiche">
      <p class="eb">${choisi === AUJ ? 'Aujourd’hui' : dd.toLocaleDateString('fr-FR', { weekday: 'long' })}</p>
      <h2>${dd.getDate()} ${MOIS[dd.getMonth()]}${dd.getFullYear() !== new Date().getFullYear() ? ' ' + dd.getFullYear() : ''}</h2>
      ${f ? `<p class="cal-fete">${esc(f)}</p>` : ''}
      <div class="cal-ps">${pastilles}</div>
      ${f ? expFete(choisi) : ''}
      ${s ? `<button class="cal-saint" data-act="ouvrir-jour-${choisi}">${medaillon(s)}<span><small>Saint du jour</small>${esc(nomCourt(s.nom))}</span><span class="cal-go">Ouvrir ${sv('<path d="M9 6l6 6-6 6"/>', 15)}</span></button>`
        : `<p class="cal-note">Démo : les saints et les lectures de ce jour ne sont pas encore chargés (seuls le 26 et le 27 novembre le sont).</p>`}
      ${fetesMois.length ? `<p class="eb cal-fm-h">Grandes fêtes du mois</p><div class="cal-liste cal-fm">${fetesMois.map(([k, n]) => `<button data-act="jourcal-${k}">${FETES_IMG[k] ? `<span class="cal-ico"><img src="${FETES_IMG[k]}" alt=""></span>` : `<span class="cal-date"><b>${+k.slice(8)}</b><small>${MOIS_C[+k.slice(5, 7) - 1]}</small></span>`}<span class="cal-nom">${FETES_IMG[k] ? `<small class="cal-nom-d">${+k.slice(8)} ${MOIS[+k.slice(5, 7) - 1]}</small>` : ''}${esc(n)}</span></button>`).join('')}</div>` : ''}
    </div>`;
  return `<div class="cal" style="padding-top:84px"><img class="cal-fond" data-fond src="v/cal-coupole2.jpg" alt="">
    <h1 class="h1 pad cal-titre" style="font-size:44px;font-weight:600">Calendrier</h1>
    <div class="cal-carte">
      <div class="cal-tete">
        <button class="cal-nav" data-act="mois-1" aria-label="Mois précédent">${I.gauche}</button>
        <div class="cal-mois"><b>${MOIS[m][0].toUpperCase() + MOIS[m].slice(1)} ${a}</b><small>${calLib()}</small></div>
        <button class="cal-nav" data-act="mois+1" aria-label="Mois suivant">${I.droite}</button>
      </div>
      <div class="cal-grille">${(x => etat.semaine === 'dimanche' ? [x[6], ...x.slice(0, 6)] : x)(etat.langue === 'en' ? ['M', 'T', 'W', 'T', 'F', 'S', 'S'] : ['L', 'M', 'M', 'J', 'V', 'S', 'D']).map(x => `<span class="js">${x}</span>`).join('')}${cases}</div>
      <div class="cal-leg"><span><i class="f"></i>Fête</span><span><i class="c"></i>Carême</span><span><i class="j"></i>Jeûne</span>${surMoisCourant ? '' : `<button data-act="cal-auj">Aujourd’hui</button>`}</div>
    </div>
    ${fiche}
    <p class="rg-h cal-h">Carêmes</p>
    <div class="cal-cars">${careme.filter(c => c[3] >= AUJ).map(c => { const enCours = c[2] <= AUJ, tot = jours(c[2], c[3]) + 1, fait = enCours ? jours(c[2], AUJ) + 1 : 0;
      return `<div class="cal-car${enCours ? ' en-cours' : ''}"><div class="cal-car-l"><span class="cal-nom">${c[0]}</span>${enCours ? `<span class="cal-badge">En cours</span>` : `<span class="cal-badge cal-avenir">À venir</span>`}</div><small>${c[1]}</small>${enCours ? `<div class="cal-barre"><i style="width:${Math.round(fait / tot * 100)}%"></i></div><small class="cal-reste">Jour ${fait} sur ${tot} · encore ${tot - fait} jour${tot - fait > 1 ? 's' : ''}</small>` : `<small class="cal-reste">Dans ${jours(AUJ, c[2])} jour${jours(AUJ, c[2]) > 1 ? 's' : ''} · ${tot} jour${tot > 1 ? 's' : ''} de jeûne</small>`}</div>`; }).join('')}</div>
    <p class="pad cal-note cal-avert" style="margin-top:14px">${sv('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.6" r="1.1" fill="currentColor" stroke="none"/>', 17)}<span>Règles de jeûne indicatives : demandez conseil à votre autorité spirituelle.</span></p>
  </div>`;
} };

/* Prières */
PAGES.prieres = { onglet: 'prieres', rendre() {
  const s = soir();
  const carte = (id, img, lib) => `<button data-go="priere-${id}" style="position:relative;display:block;height:146px;border-radius:20px;overflow:hidden;box-shadow:var(--ombre)"><img src="${img}" alt="" style="width:100%;height:100%;object-fit:cover"><span style="position:absolute;inset:0;background:linear-gradient(transparent 45%,rgba(0,0,0,.7))"></span><span style="position:absolute;left:10px;right:8px;bottom:9px;color:#fff;font-weight:700;font-size:15px;line-height:1.15;text-align:left">${lib}</span></button>`;
  return `<div style="padding-top:116px">
    <h1 class="h1 pad" style="font-size:44px;font-weight:600">Prières</h1>
    <button class="pr-heure" data-go="priere-${s ? 'soir' : 'matin'}" style="position:relative;display:block;width:calc(100% - 28px);margin:22px 14px 0;height:178px;border-radius:24px;overflow:hidden;box-shadow:var(--ombre);background:${s ? '#232a58' : '#a9755f'}"${s ? '' : ' class="pr-ville"'}><img src="v/${s ? 'bandeau-soir.svg' : 'matin-ville-carte.jpg'}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"><span style="position:relative;display:block;padding:22px 18px;text-align:left;color:#fff"><span class="eb" style="color:rgba(255,255,255,.72)">À cette heure</span><span style="display:block;font-size:19px;font-weight:700;margin-top:3px">Prières du ${s ? 'soir' : 'matin'}</span><span style="display:block;opacity:.85;margin-top:4px;font-size:15px">${s ? 'Avant le repos' : 'Au lever'}</span><span style="display:inline-flex;align-items:center;gap:10px;margin-top:18px;height:40px;padding:0 18px;border-radius:999px;border:1px solid rgba(255,255,255,.55);font-weight:600">Commencer ${I.fleche}</span></span></button>
    <h2 class="h2 pad pr-c2" style="margin:34px 0 14px">Au fil de la journée</h2>
    <div class="pad pr-g2" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      ${[['matin', 'linear-gradient(#b98670,#d98a68)', '#fff', 'matin-ville-carte.jpg'], ['soir', 'linear-gradient(#2a2f6e,#5b4b9a)', '#fff', 'fond-soir.svg']].map(([id, bg, c, img]) => { const p = D.PRIERES[id]; return `<button data-go="priere-${id}" style="position:relative;display:block;height:214px;border-radius:22px;overflow:hidden;background:${bg};color:${c};text-align:left;box-shadow:var(--ombre)"><img src="v/${img}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.9${id === 'matin' ? ';object-position:72% 50%' : ''}">${id === 'matin' ? '<span style="position:absolute;inset:0;background:linear-gradient(rgba(90,62,52,.7),rgba(90,62,52,.1) 70%)"></span>' : ''}<span style="position:relative;display:block;padding:14px"><span style="display:block;font-size:16.5px;font-weight:700">${p.titre}</span><span style="display:block;font-family:var(--serif);font-style:italic;font-size:15px;line-height:1.3;margin-top:8px;opacity:.9">${p.citation}</span><span style="display:block;font-weight:600;font-size:13px;margin-top:6px;opacity:.75">— ${p.ref}</span></span><span style="position:absolute;left:12px;bottom:12px;width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.35);display:flex;align-items:center;justify-content:center">${sv('<path d="M5 12h14M13 6l6 6-6 6"/>', 16)}</span></button>`; }).join('')}
    </div>
    <h2 class="h2 pad pr-c3" style="margin:34px 0 14px">À table</h2>
    <div class="pad pr-g3" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${['avantRepas', 'apresRepas'].map(id => { const p = D.PRIERES[id]; return `<button data-go="priere-${id}" style="position:relative;display:block;height:214px;border-radius:22px;overflow:hidden;box-shadow:var(--ombre)"><img src="${p.image}" alt="" style="width:100%;height:100%;object-fit:cover"><span style="position:absolute;inset:0;background:linear-gradient(transparent 50%,rgba(0,0,0,.7))"></span><span style="position:absolute;left:12px;bottom:12px;color:#fff;text-align:left"><span style="display:block;font-weight:700;font-size:19px">${p.titre}</span><span style="display:block;font-size:13.5px;opacity:.85">${p.sous}</span></span></button>`; }).join('')}</div>
    <h2 class="h2 pad pr-c1" style="margin:34px 0 14px">En un clic</h2>
    <div class="pad pr-g1" style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${carte('initiales', 'v/initiales-chapelet.jpg', 'Prières initiales')}${carte('psaume50', 'v/psaume50.jpg', 'Psaume 50')}${carte('symbole', 'v/credo-main.jpg', 'Credo')}${carte('notrePere', 'v/notre-pere.jpg', 'Notre Père')}${carte('ilEstDigne', 'v/il-est-digne2.jpg', 'Il est digne')}${carte('route', 'v/priere-route.jpg?2', 'Prière pour la route')}${carte('jesus', 'v/ecritures-manuscrit.jpg', 'Prière de Jésus')}${carte('ange', 'v/ange-gardien.jpg', 'Ange gardien')}${carte('ephrem', 'v/ephrem-manuscrit.jpg?2', 'Saint Éphrem')}${carte('defunts', 'v/defunts-calice.jpg', 'Pour les défunts')}${carte('etude', 'v/travail-nazareth.jpg?2', 'Avant l’étude')}</div>
  </div>`;
} };
PAGES.priere = { onglet: 'prieres', haut: 'retour', image: true, rendre(id) {
  const p = D.PRIERES[id] || D.PRIERES.initiales;
  /* un bloc : [texte, mention rouge (« 3 fois »), 'rubrique'] ; lettrine sur la première longue prière de chaque partie */
  /* lettrine : sur la première longue prière ; s'il n'y en a pas (prière courte), sur la première prière */
  const partie = blocs => { const priere = blocs.filter(b => b[2] !== 'rubrique'), cible = priere.find(b => b[0].length > 80) || priere[0]; return blocs.map(b => {
    if (b[2] === 'rubrique') return `<p class="pr-rub">${esc(b[0])}</p>`;
    const note = b[1] ? ` <em class="pr-fois">${esc(b[1])}</em>` : '';
    if (b === cible) { return `<p class="pr-p pr-p1">${lettrine(b[0][0])}${esc(b[0].slice(1))}${note}</p>`; }
    return `<p class="pr-p">${esc(b[0])}${note}</p>`; }).join(''); };
  const sep = (t) => `<div class="pr-sep" aria-hidden="true"><i></i>✣<i></i></div>${t ? `<h2 class="pr-h2">${esc(t)}</h2>` : ''}`;
  const sections = [];
  if (p.ouverture) sections.push(partie(p.ouverture));
  if (p.suite) sections.push(sep(D.PRIERES[p.suite].titre) + partie(D.PRIERES[p.suite].blocs.filter(b => !(p.ouverture && b[0].startsWith('Au nom du Père')))));
  sections.push((p.suite ? sep(p.titre) : '') + partie(p.blocs));
  return `${p.image ? `<div class="pr-heros"><img src="${p.image}" alt=""></div>` : '<div style="height:96px"></div>'}
  <div class="pr-tete pad">
    <p class="pr-sur">${esc(p.sous || 'Prière')}</p>
    <h1 class="pr-titre">${esc(p.titre)}</h1>
  </div>
  <div class="pr-filet" aria-hidden="true"></div>
  <div class="pad pr-texte" style="font-size:${etat.police + 2}px">${sections.join('')}</div>
  <div class="pad pr-fin"><span class="pr-amen">Amen</span><button class="pr-retour" data-act="retour">Revenir aux prières</button></div>`;
} };

/* Paramètres */
/* Crédits des images : tous regroupés ici (une seule page, avec les remerciements) */
const CREDITS_IMAGES = [
  ['Vies des saints des Gaules', 'Thomas Nicolai / AAA (CC BY-SA 3.0), Thesupermat (CC BY-SA 3.0), Giogo, GO69, Wolfgang Sauber, Père Igor (CC BY-SA 4.0), via Wikimedia Commons'],
  ['Hymnographie : deux saints copistes', 'Enluminure du Ménologe de Basile II (vers l’an 1000), domaine public'],
  ['Nos vidéos', 'Miniatures de la chaîne YouTube Doxologie'],
  ['Saint David le Psalmiste', 'Icône peinte à la main, BlessedMart (Byzantine Art & Gifts)'],
  ['Saint Séraphim de Sarov', 'Icône, psdsale.com'],
  ['Icônes et images des saints, fêtes, prières et lieux', 'Sources à compléter']
];
/* Crédits des images (page à part, depuis les Réglages) */
PAGES.credits = { haut: 'retour', rendre() {
  return `<div class="rg mc">
    <h1 class="h1 pad mc-h1" style="font-size:40px;font-weight:600">Crédits des images</h1>
    <p class="mc-intro">Les images de l’application et leurs auteurs.</p>
    <div class="rg-g">${CREDITS_IMAGES.map(([t, d]) => `<div class="rg-l mc-l"><span class="rg-t">${t}<small>${d}</small></span></div>`).join('')}</div>
    <p class="mc-intro mc-note">Une image vous appartient et n’est pas créditée, ou mal ? Écrivez-nous : nous corrigerons au plus vite.</p>
  </div>`;
} };
/* Remerciements */
PAGES.merci = { haut: 'retour', rendre() {
  const ch = `<span class="rg-ch">${sv('<path d="M9 6l6 6-6 6"/>', 16)}</span>`;
  const src = [['Synaxaire du hiéromoine Macaire de Simonos-Pétra', 'Vies des saints'], ['Père Denis Guillaume', 'Ménées, Pentecostaire, Triode'], ['Protodiacre Alexandre Kedroff', 'Tropaires et kondakia des grandes fêtes'], ['Mgr Paul Guérin, Les Petits Bollandistes', 'Vies des saints d’Occident'], ['Orthodox Church in America (OCA)', 'Vies des saints'], ['OrthoCal.info · theotex.org', 'Calendrier et lectures']];
  return `<div class="rg mc">
    <h1 class="h1 pad mc-h1" style="font-size:40px;font-weight:600">Remerciements</h1>
    <p class="mc-intro">Ce projet existe grâce à la générosité et au dévouement de beaucoup.</p>
    <p class="rg-h">Développement</p>
    <div class="rg-g"><div class="rg-l mc-l"><span class="rg-t">Paco Arantes</span></div></div>
    <p class="rg-h">Design</p>
    <div class="rg-g"><div class="rg-l mc-l"><span class="rg-t">Séraphin</span></div></div>
    <p class="rg-h">Sources liturgiques</p>
    <div class="rg-g">${src.map(([t, s]) => `<div class="rg-l mc-l"><span class="rg-t">${t}<small>${s}</small></span></div>`).join('')}</div>
    <p class="rg-h">Merci</p>
    <div class="rg-g mc-merci">
      <p>À <b>Monseigneur Jean de Doubna</b> et à <b>nos chers pères</b>, pour leurs bénédictions, sans lesquelles rien n’aurait été entrepris.</p>
      <p>À <b>nos donateurs</b> : ce projet n’aurait pas vu le jour sans leur générosité. C’est grâce à eux que l’application est, et demeurera, gratuite pour tous.</p>
      <p>À <b>David, Séraphin, Gabriel, Adrien, Daniel, Syméon, Sophrony, Mathieu, Christella, Vladimir et Marie</b>, pour leur soutien et leurs suggestions tout au long de ce travail.</p>
    </div>
    <p class="mc-gloire">Gloire à Dieu pour toutes choses.</p>
  </div>`;
} };
PAGES.parametres = { haut: 'fermer', rendre() {
  const n = etat.notifs;
  const ch = `<span class="rg-ch">${sv('<path d="M9 6l6 6-6 6"/>', 16)}</span>`;
  /* petite icône ronde devant chaque ligne */
  const ic = d => `<span class="rg-i">${sv(d, 17)}</span>`;
  const ICO = {
    cal: '<rect x="4" y="5.5" width="16" height="14" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
    livre: '<path d="M12 6.4C9.9 5 7.2 4.5 3.8 4.8v13.5c3.4-.3 6.1.2 8.2 1.6zM12 6.4c2.1-1.4 4.8-1.9 8.2-1.6v13.5c-3.4-.3-6.1.2-8.2 1.6z"/>',
    theme: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 000 16z" fill="currentColor"/>',
    soleil: '<circle cx="12" cy="12" r="3.6"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
    lecture: '<path d="M5 4.5h10.5L19 8v11.5H5z"/><path d="M8.5 10h7M8.5 13.5h7M8.5 17h4"/>',
    lune: '<path d="M19 14.5A7.5 7.5 0 019.5 5a7.5 7.5 0 109.5 9.5z"/>',
    jeune: '<path d="M7 3.5v7a2.5 2.5 0 005 0v-7M9.5 3.5V21M16.5 21V3.5c-2 1-3 3.5-3 7h3"/>',
    fete: '<path d="M12 3.5v17M7 8h10M9 13.5h6"/>',
    patron: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c1.2-4 4-6 7.5-6s6.3 2 7.5 6"/>',
    video: '<rect x="3.5" y="6" width="17" height="12" rx="3"/><path d="M10.5 9.5v5l4.2-2.5z" fill="currentColor"/>',
    eglise: '<path d="M12 2.5v4M10.3 4.3h3.4M6 21V11.5l6-4.5 6 4.5V21M3.5 21h17M10 21v-4.5a2 2 0 014 0V21"/>',
    langue: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.5 5.2 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.2-3.5-8.5s1.1-6.1 3.5-8.5z"/>',
    guide: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.4a2.5 2.5 0 014.8.9c0 1.8-2.4 2.2-2.4 3.9M12 17.2v.1"/>',
    signal: '<path d="M5 20.5V4.5M5 5h11l-2 4 2 4H5"/>',
    merci: '<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/>',
    credits: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="M5 17.5l4.5-4.5 3 3 2.5-2.5 4 4"/>',
    poisson: '<path d="M21.5 12c-1.8-3.4-4.6-5.4-8-5.4S7.4 8.6 6.2 12c1.2 3.4 3.9 5.4 7.3 5.4s6.2-2 8-5.4z"/><path d="M6.2 12L2.5 8v8z"/><circle cx="16.8" cy="11" r="1" fill="currentColor" stroke="none"/>'
  };
  const menu = (i, t, act, opts, val) => `<label class="rg-l rg-sel">${ic(ICO[i])}<span class="rg-t">${t}</span><span class="rg-v"><select data-menu="${act}" aria-label="${t}">${opts.map(([v, l]) => `<option value="${v}"${val === v ? ' selected' : ''}>${l}</option>`).join('')}</select>${sv('<path d="M8 10l4-4 4 4M8 14l4 4 4-4"/>', 15)}</span></label>`;
  const choix = (act, opts, val) => `<div class="rg-seg">${opts.map(([v, l]) => `<button data-act="${act}-${v}" aria-pressed="${val === v}">${l}</button>`).join('')}</div>`;
  const inter = (k, i, t, s) => `<div class="rg-l">${ic(ICO[i])}<span class="rg-t">${t}${s ? `<small>${s}</small>` : ''}</span>${etat.heures[k] ? `<label class="rg-heure${n[k] ? '' : ' eteint'}" data-heure-de="${k}"><input type="time" value="${etat.heures[k]}" data-heure="${k}" aria-label="Heure : ${t}"><span>${etat.heures[k].replace(/^0/, '').replace(':', ' h ')}</span></label>` : ''}<button class="inter" role="switch" aria-checked="${n[k]}" data-act="notif-${k}" aria-label="${t}"></button></div>`;
  const lien = (attr, i, t, v = '') => `<button class="rg-l" ${attr}>${ic(ICO[i])}<span class="rg-t">${t}</span>${v ? `<span class="rg-v">${v}</span>` : ''}${ch}</button>`;
  const bloc = (i, t, contenu) => `<div class="rg-l rg-col"><span class="rg-lt">${ic(ICO[i])}<span class="rg-t">${t}</span></span>${contenu}</div>`;
  /* réseaux de Doxologie (pied de page) */
  const RS = [
    ['Site doxologie.fr', 'href="https://doxologie.fr" target="_blank" rel="noopener"', '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.5 5.2 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.2-3.5-8.5s1.1-6.1 3.5-8.5z"/>'],
    ['YouTube', 'data-go="videos"', '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9v6l5.2-3z" fill="currentColor" stroke="none"/>'],
    ['Instagram', 'data-act="bientot"', '<rect x="4" y="4" width="16" height="16" rx="4.8"/><circle cx="12" cy="12" r="3.8"/><circle cx="16.9" cy="7.1" r=".9" fill="currentColor" stroke="none"/>'],
    ['Discord', 'data-act="bientot"', '<path d="M8.3 6.2A15 15 0 0112 5.6c1.3 0 2.5.2 3.7.6l.6-1c1.5.3 2.8.8 4 1.5 1.8 2.8 2.6 5.8 2.4 9.4a14 14 0 01-4.4 2.2l-1-1.6m-10.6 0l-1 1.6A14 14 0 011.3 16.1C1.1 12.5 1.9 9.5 3.7 6.7c1.2-.7 2.5-1.2 4-1.5l.6 1"/><path d="M6.8 15.8c3.3 1.6 7.1 1.6 10.4 0"/><circle cx="9" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.3" fill="currentColor" stroke="none"/>']
  ];
  const reseau = ([t, attr, d]) => attr.startsWith('href') ? `<a class="rg-rs" ${attr} aria-label="${t}">${sv(d, 20)}</a>` : `<button class="rg-rs" ${attr} aria-label="${t}">${sv(d, 20)}</button>`;
  return `<div class="rg">
    <h2 class="titre2 rg-titre2"><span class="l1">Vos</span><span class="l2">réglages</span></h2>

    <div class="rg-g">${etat.compte
      ? `<button class="rg-l rg-profil" data-act="compte">${avatarCompte()}<span class="rg-t">${esc(etat.compte.prenom)}<small>${etat.compte.patron ? 'Saint patron · ' + esc(etat.compte.patron) : esc(etat.compte.email || 'Compte Doxologie')}</small></span>${ch}</button>`
      : `<button class="rg-l rg-profil rg-creer" data-act="compte"><span class="rg-av">${sv('<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c1.2-4 4-6 7.5-6s6.3 2 7.5 6"/>', 24)}</span><span class="rg-t">Créer un compte<small>Retrouvez notes et réglages sur tous vos appareils</small></span>${ch}</button>`}</div>

    <p class="rg-h">Préférences</p>
    <div class="rg-g">
      ${menu('cal', 'Calendrier', 'cal', [['revise', 'Révisé'], ['julien', 'Julien']], etat.calendrier)}
      ${menu('cal', 'Début de semaine', 'semaine', [['lundi', 'Lundi'], ['dimanche', 'Dimanche']], etat.semaine)}
      ${menu('livre', 'Usage des lectures', 'usage', [['grec', 'Grec'], ['slave', 'Slave']], etat.usage)}
    </div>
    <p class="rg-note">De septembre à la mi-janvier, l’usage grec passe à saint Luc après l’Exaltation de la Croix. Dans le doute, demandez à votre paroisse.</p>

    <p class="rg-h">Bible</p>
    <div class="rg-g"><button class="rg-l" data-act="reglages-bible">${ic(I_ROUAGE)}<span class="rg-t">Réglages de la Bible<small>${etat.bibAff === 'para' && !paraBloque() ? 'En continu' : 'Verset par verset'} · ${LANGUES1[etat.langue1] || 'Français'}${etat.bilingue ? ' et ' + LANGUES2[etat.langue2].toLowerCase() : ''}${etat.continue ? ' · lecture continue' : ''}</small></span>${ch}</button></div>
    <p class="rg-note">Aussi accessibles par la roulette, en haut de la Bible.</p>

    <p class="rg-h">Apparence</p>
    <div class="rg-g">${menu('theme', 'Thème', 'theme', [['auto', 'Auto'], ['clair', 'Clair'], ['sombre', 'Sombre'], ['profond', 'Noir']], etat.theme)}</div>
    <p class="rg-note">« Noir » éteint complètement le fond, pour la lecture de nuit.</p>

    <p class="rg-h">Notifications</p>
    <div class="rg-g">
      ${inter('matin', 'soleil', 'Le matin', 'Prière du matin, saint et lectures')}${inter('soir', 'lune', 'Le soir', 'Prière du soir')}${inter('fetes', 'poisson', 'Jeûnes et fêtes', '')}${inter('annonces', 'video', 'Nouvelles vidéos', '')}
    </div>

    <p class="rg-h">Général</p>
    <div class="rg-g">
      ${lien('data-go="liste-paroisses"', 'eglise', 'Mon église', 'À choisir').replace(ic(ICO.eglise), '<span class="rg-i"><span class="ico-paroisse" style="width:18px;height:18px"></span></span>')}
      ${menu('langue', 'Langue', 'langue', [['fr', 'Français'], ['en', 'English']], etat.langue === 'en' ? 'en' : 'fr')}
    </div>

    <p class="rg-h">Aide</p>
    <div class="rg-g">
      ${lien('data-act="tuto"', 'guide', 'Revoir la visite guidée')}${lien('data-act="onb-bienvenue"', 'guide', 'Revoir l’accueil')}${lien('data-act="onb-nouv"', 'guide', 'Nouveautés de l’app')}
      ${lien('data-act="signaler"', 'signal', 'Signaler un problème')}
      ${lien('data-act="merci"', 'merci', 'Remerciements')}
      ${lien('data-go="credits"', 'credits', 'Crédits des images')}
    </div>

    <div class="rg-g rg-g2"><button class="rg-l rg-rouge" data-act="raz"><span class="rg-t">Remettre à zéro la progression de lecture</span></button></div>

    <div class="rg-fin">
      <img class="rg-logo" src="v/logo-couleur.svg" alt="">
      <p class="rg-nom">Doxologie</p>
      <div class="rg-reseaux">${RS.map(reseau).join('')}</div>
      <p class="rg-pied">${etat.compte ? 'Vos réglages sont enregistrés sur votre compte.' : 'Gratuite, avec ou sans compte. Sans compte, vos réglages restent sur cet appareil.'}</p>
    </div>
  </div>`;
} };

/* Listes de la carte */
const MODES = { paroisses: ['Églises', 319], saints: ['Saints', 2067], reliques: ['Reliques', 243] };
const segCarte = (mode, sombreActif) => `<div class="seg seg-carte" style="border:0;${sombreActif ? 'background:var(--carte);box-shadow:var(--ombre)' : ''}">${Object.entries(MODES).map(([k, [l, n]]) => `<button data-act="mode-${k}" aria-pressed="${k === mode}" style="${k === mode ? '' : 'color:var(--doux)'}">${l} <em>${n.toLocaleString('fr-FR')}</em></button>`).join('')}</div>`;
/* ---------- Notifications (cloche du menu du compte) : les derniers rappels et annonces, groupés par jour ---------- */
const NOTIFS_DEMO = () => {
  const s = D.SAINTS[(D.JOURS[AUJ] || {}).une] || D.SAINTS.alypios, v = ((window.VIDEOS || {}).hero || [])[0];
  return [
    ['Aujourd’hui', [
      { id: 'saint', img: s.medaillon || s.image, t: 'Saint du jour', h: '7:30', x: s.nom, go: 'saint-' + ((D.JOURS[AUJ] || {}).une || 'alypios') },
      { id: 'lectures', ic: 'lecture', t: 'Lectures du jour', h: '7:30', x: 'L’Apôtre et l’Évangile de ce jeudi', go: 'lecture-apotre' }]],
    ['Hier', [
      { id: 'soir', ic: 'lune', t: 'Prière du soir', h: '21:00', x: 'Seigneur, accorde-nous de passer cette nuit sans péché.', go: 'prieres' },
      { id: 'jeune', ic: 'poisson', t: 'Jeûne de la Nativité', h: '7:30', x: 'Aujourd’hui, vin et huile sont permis.', go: 'calendrier' }]],
    ['Cette semaine', [
      ...(v ? [{ id: 'video', ic: 'video', t: 'Nouvelle vidéo', h: 'lun.', x: v.t, go: 'videos' }] : []),
      { id: 'annonce', logo: true, t: 'Doxologie', h: 'dim.', x: 'La nouvelle version de l’app est arrivée : Bible, carte des églises et prières en un clic.', go: 'aujourdhui' }]]
  ];
};
PAGES.notifications = { haut: 'fermer', rendre() {
  const ICO = {
    lecture: '<path d="M5 4.5h10.5L19 8v11.5H5z"/><path d="M8.5 10h7M8.5 13.5h7M8.5 17h4"/>',
    lune: '<path d="M19 14.5A7.5 7.5 0 019.5 5a7.5 7.5 0 109.5 9.5z"/>',
    poisson: '<path d="M21.5 12c-1.8-3.4-4.6-5.4-8-5.4S7.4 8.6 6.2 12c1.2 3.4 3.9 5.4 7.3 5.4s6.2-2 8-5.4z"/><path d="M6.2 12L2.5 8v8z"/><circle cx="16.8" cy="11" r="1" fill="currentColor" stroke="none"/>',
    video: '<rect x="3.5" y="6" width="17" height="12" rx="3"/><path d="M10.5 9.5v5l4.2-2.5z" fill="currentColor"/>'
  };
  const pastille = n => n.img ? `<span class="nf-i nf-img"><img src="${n.img}" alt=""></span>` : n.logo ? `<span class="nf-i nf-logo"><img src="v/logo-couleur.svg" alt=""></span>` : `<span class="nf-i">${sv(ICO[n.ic], 18)}</span>`;
  const ligne = (n, nouv) => { const lue = !nouv || etat.nfLues.includes(n.id);
    return `<button class="rg-l nf-l${lue ? '' : ' nf-nouv'}" data-go="${n.go}" data-nf="${n.id}">${pastille(n)}<span class="rg-t"><span class="nf-tt"><b>${esc(n.t)}</b><time>${n.h}</time></span><small>${esc(n.x)}</small></span>${lue ? '' : '<i class="nf-pt" aria-label="Non lue"></i>'}</button>`; };
  const groupes = etat.nfVidees ? [] : NOTIFS_DEMO();
  return `<div class="rg nf">
    <h2 class="titre2 rg-titre2"><span class="l1">Vos</span><span class="l2">notifications</span></h2>
    ${groupes.length ? `<div class="nf-outils"><button class="nf-prefs" data-act="nf-prefs">${sv(I_ROUAGE, 17)}Préférences</button><button class="nf-eff" data-act="nf-effacer">Tout effacer</button></div>` : ''}
    ${groupes.length ? `<div class="nf-liste">${groupes.map(([titre, l]) => `<p class="rg-h">${titre}</p><div class="rg-g">${l.map(n => ligne(n, titre === 'Aujourd’hui')).join('')}</div>`).join('')}
    <p class="rg-note">Choisissez les rappels et leurs heures dans les préférences.</p></div>`
    : `<div class="nf-vide"><span class="nf-vide-i">${I.cloche}</span><p class="nf-vide-t">Aucune notification</p><p class="nf-vide-s">Les rappels du saint du jour, des lectures et des prières, et les annonces de Doxologie apparaîtront ici.</p><button class="nf-prefs" data-act="nf-prefs">${sv(I_ROUAGE, 17)}Choisir mes rappels</button></div>`}
  </div>`;
} };
/* toucher une notification : elle passe en « lue » (le point disparaît), puis la page visée s'ouvre */
document.addEventListener('click', e => { const b = e.target.closest('[data-nf]'); if (!b) return; const id = b.dataset.nf;
  if (!etat.nfLues.includes(id)) { etat.nfLues.push(id); ecrire('nfLues', etat.nfLues); } }, true);
PAGES.liste = { onglet: 'carte', haut: 'retour', rendre(mode) {
  mode = MODES[mode] ? mode : 'paroisses';
  const t = { paroisses: ['Autour de vous', 'Églises', 'orthodoxes', 'Rechercher une ville, une église', ['Juridiction', 'Langue', 'Calendrier'], '319 églises en France · les cathédrales d’abord'],
    saints: ['En France', 'Saints', 'gaulois', 'Rechercher un saint, une ville', ['Siècle', 'Catégorie', 'Les plus connus'], '2067 saints · les plus connus d’abord'],
    reliques: ['En France', 'Reliques', 'à vénérer', 'Un saint, une relique, une ville', ['Nature', 'Région'], '243 reliques · les plus vénérées d’abord'] }[mode];
  let cartes = '';
  if (mode === 'paroisses') cartes = [...D.PAROISSES].sort((x, y) => (y.nom === etat.paroisse) - (x.nom === etat.paroisse)).map(p => `<article class="fiche fiche-ouvre" data-go="eglise-${D.PAROISSES.indexOf(p)}" data-cherche="${esc(p.nom + ' ' + p.adresse + ' ' + p.juridiction)}"><div class="fiche-img"><img src="${p.image}" alt=""><span class="badge-jur">${esc(p.juridiction)}</span></div><div style="padding:16px 16px 14px"><h3 style="margin:0;font-size:19px;font-weight:700;color:var(--titre);line-height:1.25">${esc(p.nom)}</h3><p style="margin:6px 0 12px;color:var(--doux);font-size:15px">${esc(p.adresse)}</p><div class="rangee" style="gap:6px"><span class="tag">${esc(p.langues)}</span><span class="tag">${esc(p.calendrier)} calendrier</span></div><div style="border-top:1px solid var(--trait);margin-top:14px;padding-top:12px;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:10px"><button class="choix-paroisse${etat.paroisse === p.nom ? ' on' : ''}" data-act="choisir-paroisse" data-nom="${esc(p.nom)}" aria-pressed="${etat.paroisse === p.nom}">${etat.paroisse === p.nom ? sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 15) + 'Mon église' : 'Choisir'}</button><div class="par-btns"><button class="btn-gris" data-act="appeler">${I.tel}Appeler</button><button class="btn-gris" data-act="ecrire">${I.mail}E-mail</button><a class="btn-gris" href="https://maps.apple.com/?q=${encodeURIComponent(p.adresse.split(' · ')[0])}" target="_blank" rel="noopener">${I.nav}Itinéraire</a></div></div></div></article>`).join('');
  if (mode === 'saints') cartes = D.SAINTS_GAULOIS.map(s => `<button class="fiche-mini" data-act="bientot" data-cherche="${esc(s.nom + ' ' + s.lieu)}"><span class="vignette">${s.image ? `<img src="${s.image}" alt="">` : `<span class="lettre-fond" style="font-size:44px">${s.nom.replace(/^(Saint|Sainte|Ste?) /, '')[0]}</span>`}</span><span style="min-width:0"><span class="eb fm-date" style="display:block">${s.fete}</span><span class="t" style="display:block">${esc(s.nom)}</span><span class="s" style="display:block">${s.cat} · ${s.siecle}</span><span class="l">${sv('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>', 16)}${s.lieu}</span><span class="lien-or fm-lire" style="margin-top:8px;display:flex">Lire la vie ${sv('<path d="M9 5l7 7-7 7"/>', 14)}</span></span></button>`).join('');
  if (mode === 'reliques') cartes = D.RELIQUES.map(r => `<button class="fiche-mini" data-act="bientot" data-cherche="${esc(r.nom + ' ' + r.objet + ' ' + r.lieu + ' ' + r.region)}"><span class="vignette"><img src="${r.image}" alt=""></span><span style="min-width:0"><span class="t" style="display:block">${esc(r.nom)}</span><span class="s" style="display:block">${esc(r.objet)}</span><span class="l" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${sv('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>', 16)}${esc(r.lieu)}</span></span></button>`).join('');
  return `<div style="padding-top:112px">
    <p class="liste-sur pad">${t[0]}</p>
    <h1 class="liste-titre pad">${t[1]} <em>${t[2]}</em></h1>
    ${segCarte(mode)}
    <div class="pad" style="margin-top:14px"><label class="champ">${I.loupe}<input id="cherche-liste" type="search" placeholder="${t[3]}" aria-label="${t[3]}">${mode === 'paroisses' ? `<button class="par-autour" data-act="autour" aria-label="Autour de moi">${I.nav}</button>` : ''}</label></div>
    <div class="carrousel" style="margin-top:12px;padding-bottom:6px">${t[4].map(f => `<button class="filtre" data-act="filtre-liste">${f}${I.bas}</button>`).join('')}</div>
    <p class="pad" style="color:var(--doux);font-size:15px;margin:14px 0 14px" id="compte-liste">${t[5]}</p>
    <div id="cartes-liste">${cartes}</div>
    <button class="flottant" data-fixe data-go="carte-${mode}">${I.carteLivre}Carte</button>
  </div>`;
} };

/* Carte */
const proj = (lat, lon) => [(lon - F.lon0) * F.k * F.c, (F.lat0 - lat) * F.k];
const POS_SAINTS = [[48.85, 2.35, 'Saint Denis de Paris'], [47.39, 0.69, 'Saint Martin de Tours'], [49.26, 4.03, 'Saint Rémi de Reims'], [43.51, 7.05, 'Saint Vincent de Lérins'], [48.846, 2.348, 'Sainte Geneviève de Paris'], [47.82, 6.38, 'Saint Colomban'], [47.80, 3.57, 'Saint Germain d’Auxerre'], [46.58, 0.34, 'Saint Hilaire de Poitiers'], [45.76, 4.83, 'Saints Martyrs de Lyon'], [43.29, 5.37, 'Saint Jean Cassien'], [45.04, 3.88, 'Saint Georges du Velay'], [44.60, 2.40, 'Sainte Foy de Conques'], [48.44, 1.49, 'Saint Lubin de Chartres'], [43.68, 4.63, 'Saint Césaire d’Arles'], [47.47, 3.75, 'Sainte Marie-Madeleine (Vézelay)'], [43.61, 1.44, 'Saint Saturnin de Toulouse'], [45.83, 1.26, 'Saint Martial de Limoges'], [46.81, 1.69, 'Saint Ursin de Bourges']];
const POS_RELIQUES = [[48.853, 2.35], [48.942, 2.246], [48.847, 2.348], [47.80, 3.573], [47.393, 0.683], [43.29, 5.366], [43.453, 5.864], [48.448, 1.488], [44.6, 2.398], [45.046, 3.885], [47.466, 3.748], [43.608, 1.442], [46.577, 0.333], [43.734, 3.55]];
PAGES.carte = { onglet: 'carte', plein: true, rendre(mode) {
  mode = MODES[mode] ? mode : 'paroisses';
  const filtres = { paroisses: ['Juridiction', 'Langue', 'Calendrier'], saints: ['Siècle', 'Catégorie'], reliques: ['Nature', 'Région'] }[mode];
  return `<div class="carte-fond" id="carte"></div>
  <div class="carte-barre" style="position:absolute;left:0;right:0;z-index:15">${segCarte(mode, true)}
    <div class="carrousel" style="margin-top:12px;padding-bottom:6px"><button class="filtre" style="min-width:0;width:46px;padding:0;justify-content:center;border:0;box-shadow:var(--ombre)" data-act="carte-cherche" aria-label="Rechercher">${sv('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', 20)}</button>${filtres.map(f => `<button class="filtre" style="border:0;box-shadow:var(--ombre)" data-act="${f === 'Juridiction' ? 'juridiction' : 'filtre-liste'}">${f === 'Juridiction' && etat.filtreJur ? esc(etat.filtreJur) : f}${I.bas}</button>`).join('')}</div></div>
  <button class="carte-ctrl" style="bottom:calc(var(--bas) + 236px)" data-go="liste-${mode}" aria-label="Liste">${I.liste}</button>
  <button class="carte-ctrl" style="bottom:calc(var(--bas) + 174px)" data-act="ma-position" aria-label="Ma position">${I.position}</button>
  <button class="carte-ctrl" style="bottom:calc(var(--bas) + 112px)" data-act="calques" aria-label="Légende et fond de carte">${sv('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.6" r="1.1" fill="currentColor" stroke="none"/>', 22)}</button>
  <div id="fiche-epingle"></div>`;
}, apres(mode) { dessinerCarte(MODES[mode] ? mode : 'paroisses'); } };

/* icônes des épingles, style iOS : glyphes pleins et arrondis (croix orthodoxe, saint auréolé, flamme de lampade) */
const icoEglise = () => `<image href="v/icones/paroisse-blanc.png" x="-7.5" y="-7.5" width="15" height="15"/>`;
const icoSaint = `<g fill="#fff"><path d="M0-9.4a4.9 4.9 0 0 1 4.9 4.9H3.3a3.3 3.3 0 0 0-6.6 0H-4.9A4.9 4.9 0 0 1 0-9.4z" opacity=".85"/><circle cy="-3.3" r="2.6"/><path d="M-5.4 7.8c0-3.4 2.4-5.6 5.4-5.6s5.4 2.2 5.4 5.6c0 .6-.4.9-.9.9H-4.5c-.5 0-.9-.3-.9-.9z"/></g>`;
const icoRelique = () => `<g fill="#fff"><path d="M.4-9.2c.3 2.3 1.8 3.4 3.1 5 1.2 1.5 1.9 3.1 1.9 4.9C5.4 3.9 3 6.6 0 6.6S-5.4 3.9-5.4.7c0-2 1-3.8 2.5-5-.1 1.4.4 2.6 1.4 3.2-.3-3 .4-6.2 1.9-8.1z"/></g>`;
function dessinerCarte(mode) {
  const el = $('#carte'); if (!el) return;
  const sombre = document.documentElement.dataset.dx === 'sombre';
  const sat = etat.fondCarte === 'satellite';
  document.body.classList.toggle('carte-sat', sat);
  const terre = sat ? '#55663f' : sombre ? '#2a2f2a' : '#eef1e6', voisins = sat ? '#48573a' : sombre ? '#252825' : '#e7e9df', bord = sat ? 'rgba(255,255,255,.45)' : sombre ? '#55595a' : '#c9b6c9';
  let pins = '', nPin = 0;
  const pin = (lat, lon, coul, icone, data) => { const [x, y] = proj(lat, lon); nPin++; return `<g class="epingle" data-x="${x.toFixed(1)}" data-y="${y.toFixed(1)}" transform="translate(${x.toFixed(1)},${y.toFixed(1)})" ${data}><g class="ep-in" style="animation-delay:${Math.min(600, (nPin * 9) % 620)}ms"><circle r="13" fill="#fff"/><circle r="11.6" fill="${coul}"/><circle r="11.6" fill="url(#ep-lum)"/>${icone}</g></g>`; };
  if (mode === 'paroisses') {
    let k = 0;
    D.VILLES.forEach(([la, lo, nb]) => { for (let i = 0; i < nb; i++) { k++; const j = D.JURIDICTIONS[(k * 7 + i * 3) % D.JURIDICTIONS.length]; if (etat.filtreJur && j[0] !== etat.filtreJur) continue; const dx = ((k * 37) % 11 - 5) * .06, dy = ((k * 53) % 9 - 4) * .05; pins += pin(la + dy, lo + dx, j[1], icoEglise(j[1]), `data-act="epingle-anon-${encodeURIComponent(j[0])}"`); } });
    D.PAROISSES.forEach((p, i) => { if (!etat.filtreJur || p.juridiction.includes(etat.filtreJur.split(' ').pop())) pins += pin(p.pos[0], p.pos[1], p.couleur, icoEglise(p.couleur), `data-act="epingle-par-${i}"`); });
  } else if (mode === 'saints') {
    POS_SAINTS.forEach(([la, lo, n], i) => { pins += pin(la, lo, '#b8902a', icoSaint, `data-act="epingle-saint-${i}"`); });
  } else {
    POS_RELIQUES.forEach(([la, lo], i) => { pins += pin(la, lo, '#7a1f2b', icoRelique('#7a1f2b'), `data-act="epingle-rel-${i}"`); });
  }
  const [ux, uy] = proj(48.86, 2.33);
  const etiquettes = [['BELGIQUE', 50.6, 4.4], ['LUXEMBOURG', 49.75, 6.1], ['SUISSE', 46.8, 7.6], ['ITALIE', 45.2, 8.6], ['ESPAGNE', 42.0, -3.0], ['ANDORRE', 42.5, 1.5], ['ROYAUME-UNI', 51.3, -1.5], ['ALLEMAGNE', 50.3, 8.0], ['Manche', 50.0, -2.2], ['Golfe de Gascogne', 45.3, -3.8], ['Méditerranée', 42.6, 5.6]];
  el.innerHTML = `<svg id="svg-carte" viewBox="${etat.carte || '40 -420 1060 2200'}" preserveAspectRatio="xMidYMid slice">
    <defs><radialGradient id="ep-lum" cx="50%" cy="18%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".65" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
    ${sat ? `<defs><filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="4" seed="7"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .3  0 0 0 0 .18  0 0 0 .55 0"/><feComposite in2="SourceGraphic" operator="in"/><feBlend in2="SourceGraphic" mode="multiply"/></filter></defs>` : ''}
    <rect x="-2000" y="-2000" width="6000" height="6000" fill="${sat ? '#14324a' : sombre ? '#1b2a36' : '#cfe6f3'}"/>
    <path d="${F.voisins}" fill="${voisins}" stroke="${bord}" stroke-width="1"${sat ? ' filter="url(#grain)"' : ''}/>
    <path d="${F.france}" fill="${terre}" stroke="${sat ? 'rgba(255,255,255,.6)' : sombre ? '#6b6f70' : '#b9a6bd'}" stroke-width="1.4"${sat ? ' filter="url(#grain)"' : ''}/>
    <path d="${F.fleuves}" fill="none" stroke="${sat ? '#1f4a66' : sombre ? '#2d4a5e' : '#b6d6ea'}" stroke-width="1.2" class="fleuves"/>
    ${etiquettes.map(([t, la, lo]) => { const [x, y] = proj(la, lo); const mer = /^[A-Z][a-z]/.test(t); return `<text x="${x}" y="${y}" font-family="Inter,sans-serif" font-size="${mer ? 16 : 18}" ${mer ? 'font-style="italic" fill="#6c97b3"' : `font-weight="700" letter-spacing="2" fill="${sat ? 'rgba(255,255,255,.75)' : sombre ? '#7c6a7c' : '#b77c98'}"`} text-anchor="middle">${t}</text>`; }).join('')}
    ${pins}
    <circle id="moi" cx="${ux}" cy="${uy}" r="24" fill="#1d6ff2" stroke="#fff" stroke-width="6"/>
  </svg>`;
  activerGlisse($('#svg-carte'));
  echellePins();
}
function echellePins() {
  const svg = $('#svg-carte'); if (!svg) return;
  const vb = svg.viewBox.baseVal, k = Math.max(.35, Math.min(2.6, 2.4 * vb.width / 1060));
  $$('.epingle', svg).forEach(g => g.setAttribute('transform', `translate(${g.dataset.x},${g.dataset.y}) scale(${k.toFixed(3)})`));
  const u = $('#moi'); if (u) u.setAttribute('r', (11 * k / 2.4 * 2.2).toFixed(1));
}
function activerGlisse(svg) {
  let vb = svg.viewBox.baseVal, pts = new Map(), dep = null, dist0 = 0, vb0 = null, bouge = false;
  const ech = () => 1 / Math.max(svg.clientWidth / vb.width, svg.clientHeight / vb.height);
  const garder = () => { etat.carte = [vb.x, vb.y, vb.width, vb.height].map(n => n.toFixed(1)).join(' '); };
  svg.addEventListener('pointerdown', e => { pts.set(e.pointerId, [e.clientX, e.clientY]); svg.setPointerCapture(e.pointerId); bouge = false; dep = [e.clientX, e.clientY, vb.x, vb.y]; if (pts.size === 2) { const [a, b] = [...pts.values()]; dist0 = Math.hypot(a[0] - b[0], a[1] - b[1]); vb0 = [vb.x, vb.y, vb.width, vb.height]; } });
  svg.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); zoomer(dist0 / d, vb0); bouge = true; return; }
    const k = ech(), dx = (e.clientX - dep[0]) * k, dy = (e.clientY - dep[1]) * k;
    if (Math.abs(dx) + Math.abs(dy) > 3) bouge = true;
    vb.x = dep[2] - dx; vb.y = dep[3] - dy;
  });
  const fin = e => { pts.delete(e.pointerId); garder(); if (pts.size === 1) { const [p] = [...pts.values()]; dep = [p[0], p[1], vb.x, vb.y]; } };
  svg.addEventListener('pointerup', fin); svg.addEventListener('pointercancel', fin);
  svg.addEventListener('click', e => { if (bouge) { e.stopPropagation(); e.preventDefault(); } }, true);
  svg.addEventListener('wheel', e => { e.preventDefault(); zoomer(e.deltaY > 0 ? 1.12 : 1 / 1.12); garder(); }, { passive: false });
  function zoomer(f, base) {
    const [x, y, w, h] = base || [vb.x, vb.y, vb.width, vb.height];
    const nw = Math.min(2400, Math.max(160, w * f)), nh = nw * h / w;
    vb.x = x + (w - nw) / 2; vb.y = y + (h - nh) / 2; vb.width = nw; vb.height = nh;
    echellePins();
  }
  window.dxZoomParis = () => { const [px, py] = proj(48.86, 2.33); vb.width = 300; vb.height = 650; vb.x = px - 150; vb.y = py - 325; garder(); };
}
/* Recherche intégrée à la carte : paroisses, saints et reliques ; discrète, dans la rangée des filtres */
const sansAccent = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
function carteIndex() {
  const par = D.PAROISSES.map((p, i) => ({ t: 'par', i, nom: p.nom, sous: p.adresse.split(' · ').pop().toLowerCase().replace(/(^|[\s-])\S/g, c => c.toUpperCase()), cle: p.nom + ' ' + p.adresse + ' ' + p.juridiction, pos: p.pos }));
  const sai = POS_SAINTS.map(([la, lo, n], i) => ({ t: 'saint', i, nom: n, sous: 'Lieu lié à la vie du saint', cle: n, pos: [la, lo] }));
  const rel = D.RELIQUES.map((r, i) => POS_RELIQUES[i] ? { t: 'rel', i, nom: r.objet, sous: r.nom + ' · ' + r.lieu.split(' · ').pop(), cle: r.objet + ' ' + r.nom + ' ' + r.lieu + ' ' + r.region, pos: POS_RELIQUES[i] } : null).filter(Boolean);
  return [['par', 'Églises', par], ['saint', 'Saints', sai], ['rel', 'Reliques', rel]];
}
const CC_MODE = { par: 'paroisses', saint: 'saints', rel: 'reliques' }, CC_COUL = { par: '#8e1b1b', saint: '#b8902a', rel: '#7a1f2b' };
function carteChercheOuvrir() {
  const rang = $('#surcouche .carrousel') || $('.carrousel'); if (!rang || $('.cc')) return;
  rang.style.display = 'none';
  rang.insertAdjacentHTML('afterend', `<div class="cc"><label class="cc-champ">${sv('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', 17)}<input id="cc-q" type="search" placeholder="${{ paroisses: 'Une église, une ville…', saints: 'Un saint, une ville…', reliques: 'Une relique, un saint, une ville…' }[MODES[route.p] ? route.p : 'paroisses']}" autocomplete="off" enterkeyhint="search" aria-label="Rechercher sur la carte"><button class="cc-x" data-act="carte-cherche-fermer" aria-label="Fermer">${sv('<path d="M6 6l12 12M18 6L6 18"/>', 15)}</button></label><div class="cc-res" id="cc-res"></div></div>`);
  const q = $('#cc-q'); q.focus(); q.addEventListener('input', carteChercheMaj);
}
function carteChercheFermer(vite) {
  const cc = $('.cc'), rang = $('#surcouche .carrousel') || $('.carrousel');
  const finir = () => { cc?.remove(); if (rang) { rang.style.display = ''; if (!vite) { rang.classList.remove('cc-revient'); void rang.offsetWidth; rang.classList.add('cc-revient'); } } };
  if (!cc || vite) return finir();
  cc.classList.add('sort'); setTimeout(finir, 200);
}
function carteChercheMaj() {
  const v = sansAccent($('#cc-q').value.trim()), box = $('#cc-res'); if (!box) return;
  if (v.length < 2) { box.innerHTML = ''; return; }
  const mots = v.split(/\s+/);
  const actuel = { paroisses: 'par', saints: 'saint', reliques: 'rel' }[MODES[route.p] ? route.p : 'paroisses'];
  const groupes = carteIndex().filter(g => g[0] === actuel).map(([t, titre, l]) => [t, titre, l.filter(x => { const c = sansAccent(x.cle); return mots.every(m => c.includes(m)); })]).filter(g => g[2].length);
  box.innerHTML = groupes.length ? groupes.map(([t, titre, l]) => `<p class="cc-h"><i style="background:${CC_COUL[t]}"></i>${titre}<span>${l.length}</span></p>${l.slice(0, 3).map(x => `<button class="cc-l" data-act="cc-aller-${t}-${x.i}"><b>${esc(x.nom)}</b><small>${esc(x.sous)}</small></button>`).join('')}`).join('') : `<p class="cc-vide">Aucun résultat</p>`;
}
function carteChercheAller(t, i) {
  const x = carteIndex().find(g => g[0] === t)[2].find(y => y.i === i); if (!x) return;
  carteChercheFermer(true);
  const [px, py] = proj(x.pos[0], x.pos[1]), svg = $('#svg-carte'), vb = svg && svg.viewBox.baseVal;
  const w = 420, h = vb ? w * vb.height / vb.width : 540;
  etat.carte = [px - w / 2, py - h * .42, w, h].map(n => n.toFixed(1)).join(' ');
  const ouvrir = () => action({ par: 'epingle-par-', saint: 'epingle-saint-', rel: 'epingle-rel-' }[t] + i);
  if (route.p !== CC_MODE[t] && !(t === 'par' && !route.p)) { etat.sansFondu = true; aller('carte-' + CC_MODE[t]); setTimeout(ouvrir, 80); }
  else { if (svg) { svg.setAttribute('viewBox', etat.carte); echellePins(); } ouvrir(); }
}
function feuilleCarteInfo() {
  const ouverte = $('.ci-pop'); if (ouverte) return fermerCarteInfo();
  const f = etat.fondCarte || 'plan', mode = MODES[route.p] ? route.p : 'paroisses';
  const point = (c, sym) => `<i class="ci-pt" style="background:${c}">${sym || ''}</i>`;
  const legende = mode === 'paroisses' ? D.JURIDICTIONS.map(([n, c]) => `<p>${point(c)}<span>${esc(n)}</span></p>`).join('')
    : mode === 'saints' ? `<p>${point('#b8902a', `<svg viewBox="-12 -12 24 24" width="11" height="11">${icoSaint}</svg>`)}<span>Lieux liés à la vie des saints</span></p>` : `<p>${point('#7a1f2b', `<svg viewBox="-12 -12 24 24" width="11" height="11">${icoRelique('#7a1f2b')}</svg>`)}<span>Lieux de vénération des reliques</span></p>`;
  const btn = $('[data-act="calques"]'); btn?.classList.add('on');
  btn?.insertAdjacentHTML('beforebegin', `<div class="ci-pop" role="dialog" aria-label="Fond et légende">
    <p class="ci-h">Fond</p>
    <div class="ci-seg"><button data-act="fond-plan" aria-pressed="${f === 'plan'}">Plan</button><button data-act="fond-satellite" aria-pressed="${f === 'satellite'}">Satellite</button></div>
    <p class="ci-h">Légende</p>
    <div class="ci-liste">${legende}<p>${point('#1d6ff2')}<span>Votre position</span></p></div>
  </div>`);
}
function fermerCarteInfo() {
  const p = $('.ci-pop'); $('[data-act="calques"]')?.classList.remove('on'); if (!p) return;
  p.classList.add('sort'); setTimeout(() => p.remove(), 180);
}
document.addEventListener('pointerdown', e => { if ($('.ci-pop') && !(e.target.closest && e.target.closest('.ci-pop,[data-act="calques"]'))) fermerCarteInfo(); }, true);
document.addEventListener('click', e => {
  const g = e.target.closest && e.target.closest('.epingle'); if (!g) return;
  epingleRelacher();
  /* l'épingle touchée se soulève en goutte (avec sa pointe et son ombre au sol), comme dans Plans */
  const coul = g.querySelector('.ep-in circle:nth-child(2)')?.getAttribute('fill') || '#1c2541';
  g.classList.add('choisie'); g.parentNode.appendChild(g);
  g.insertAdjacentHTML('afterbegin', '<circle class="ep-onde" r="13"/>');
}, true);
function epingleRelacher() {
  $$('.epingle.choisie').forEach(x => { x.classList.remove('choisie'); x.classList.add('relache'); x.querySelectorAll('.ep-onde,.ep-ombre,.ep-queue').forEach(e => e.remove()); setTimeout(() => x.classList.remove('relache'), 400); });
}
function ficheEpingle(html) { const f = $('#fiche-epingle'); if (f && !html && f.firstElementChild) { const c = f.firstElementChild; c.classList.add('sort'); setTimeout(() => { if (c.parentNode === f && c.classList.contains('sort')) f.innerHTML = ''; }, 240); return; } if (f) f.innerHTML = html ? `<div style="position:absolute;left:12px;right:12px;bottom:96px;z-index:22;border-radius:22px;background:var(--carte);box-shadow:var(--ombre);padding:14px 16px;display:flex;gap:12px;align-items:center" class="ep-fiche">${html}<button class="fermer" data-act="fiche-fermer" aria-label="Fermer">${sv('<path d="M6 6l12 12M18 6L6 18"/>', 16)}</button></div>` : ''; }

/* ---------- fenêtres ---------- */
/* un bloc qui change de hauteur (texte déplié ou replié) : il passe de l'ancienne hauteur à la nouvelle en douceur */
function deplierDoux(el, h0) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const h1 = el.getBoundingClientRect().height; if (Math.abs(h1 - h0) < 2) return;
  const ov = el.style.overflow; el.style.overflow = 'hidden';
  el.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: 320, easing: 'cubic-bezier(.22,.8,.24,1)' }).onfinish = () => { el.style.overflow = ov; };
}
/* fermeture d'une petite fenêtre : le voile s'efface et la fenêtre redescend légèrement */
function fermerModal(m) {
  if (!m || m.classList.contains('sort')) return; m.classList.add('sort');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return m.remove();
  const f = m.querySelector('.modal');
  if (f) f.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(14px) scale(.97)', opacity: 0 }], { duration: 200, easing: 'cubic-bezier(.4,0,.8,.4)', fill: 'forwards' });
  m.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: 'ease-in', fill: 'forwards' }).onfinish = () => m.remove();
}
function modal(html) {
  const m = document.createElement('div'); m.className = 'voile-modal'; m.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`;
  m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-ferme]')) fermerModal(m); });
  app.appendChild(m);
}
function feuille(html, apres) {
  fermerFeuille();
  const v = document.createElement('div'); v.className = 'feuille-voile'; v.id = 'fv';
  const f = document.createElement('div'); f.className = 'feuille'; f.id = 'fe'; f.setAttribute('role', 'dialog');
  f.innerHTML = `<div class="poignee"></div>${html}`;
  v.onclick = () => fermerFeuille(true); f.addEventListener('click', e => { if (e.target.closest('[data-ferme]')) fermerFeuille(true); });
  app.append(v, f); if (apres) apres(f);
  if (etat.retourFeuille) { etat.retourFeuille = false; const y = memFeuille[cleFeuille(f)]; if (y) f.scrollTop = y; }
}
/* Calendrier : glisser le doigt à gauche / à droite sur la grille pour changer de mois (la grille suit le doigt, puis le nouveau mois arrive du bon côté) */
(() => {
  let g = null, x0 = 0, y0 = 0, dx = 0, sens = 0;
  const debut = e => {
    const el = e.target.closest('#defile .cal-grille'); if (!el || e.touches.length > 1) return;
    g = el; x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = 0; sens = 0;
  };
  const bouge = e => {
    if (!g) return;
    const X = e.touches[0].clientX - x0, Y = e.touches[0].clientY - y0;
    if (!sens) { if (Math.abs(X) > 8 && Math.abs(X) > Math.abs(Y) * 1.3) sens = 1; else if (Math.abs(Y) > 8) { g = null; return; } else return; }
    if (e.cancelable) e.preventDefault();
    dx = X; g.style.transition = 'none'; g.style.transform = `translateX(${dx * .85}px)`; g.style.opacity = String(Math.max(.35, 1 - Math.abs(dx) / 420));
  };
  const fin = () => {
    if (!g) return; const el = g; g = null; if (!sens) return;
    if (Math.abs(dx) > 55) {
      const suiv = dx < 0, w = el.offsetWidth;
      el.style.transition = 'transform .18s ease-in, opacity .18s ease-in'; el.style.transform = `translateX(${suiv ? -w * .5 : w * .5}px)`; el.style.opacity = '0';
      setTimeout(() => {
        let [y, m] = etat.mois; m += suiv ? 1 : -1; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } etat.mois = [y, m]; rendre();
        const n = $('#defile .cal-grille');
        n?.animate([{ transform: `translateX(${suiv ? 60 : -60}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.9,.3,1)' });
        $('#defile .cal-mois')?.animate([{ opacity: 0, transform: `translateX(${suiv ? 16 : -16}px)` }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'ease-out' });
      }, 170);
    } else { el.style.transition = 'transform .3s cubic-bezier(.2,.9,.3,1.1), opacity .3s'; el.style.transform = ''; el.style.opacity = ''; }
  };
  document.addEventListener('touchstart', debut, { passive: true });
  document.addEventListener('touchmove', bouge, { passive: false });
  document.addEventListener('touchend', fin); document.addEventListener('touchcancel', fin);
})();
/* Fermer une fenêtre en la glissant vers le bas avec le doigt (depuis le haut, ou n'importe où quand elle est déjà tout en haut) */
(() => {
  let f = null, y0 = 0, dy = 0, t0 = 0, actif = false, depuisTete = false;
  const pt = e => (e.touches ? e.touches[0] : e).clientY;
  const debut = e => {
    const el = e.target.closest('#fe'); if (!el || el.classList.contains('feuille-rch') || e.target.closest('input,textarea,select,input[type=range]')) return;
    f = el; y0 = pt(e); dy = 0; t0 = performance.now(); actif = false;
    depuisTete = !!e.target.closest('.poignee,.tete,.cc-tete');
  };
  const bouge = e => {
    if (!f) return;
    const d = pt(e) - y0;
    if (!actif) { if (d > 6 && (depuisTete || f.scrollTop <= 0)) { actif = true; y0 = pt(e); f.style.transition = 'none'; f.style.animation = 'none'; } else if (Math.abs(d) > 6) { f = null; return; } else return; }
    dy = Math.max(0, pt(e) - y0);
    if (e.cancelable) e.preventDefault();
    f.style.transform = `translateY(${dy}px)`;
    const v = $('#fv'); if (v) v.style.opacity = String(Math.max(0, 1 - dy / 400));
  };
  const fin = () => {
    if (!f) return; const el = f; f = null; if (!actif) return;
    const vitesse = dy / Math.max(1, performance.now() - t0);
    if (dy > 120 || (vitesse > .6 && dy > 40)) {
      el.style.transition = 'transform .24s cubic-bezier(.4,0,1,1)'; el.style.transform = 'translateY(100%)';
      const v = $('#fv'); if (v) { v.style.transition = 'opacity .24s'; v.style.opacity = '0'; }
      setTimeout(() => { if (document.getElementById('fe') === el) fermerFeuille(false); else el.remove(); }, 240);
    } else {
      el.style.transition = 'transform .32s cubic-bezier(.2,.9,.3,1.1)'; el.style.transform = '';
      const v = $('#fv'); if (v) { v.style.transition = 'opacity .3s'; v.style.opacity = ''; }
    }
  };
  document.addEventListener('touchstart', debut, { passive: true });
  document.addEventListener('touchmove', bouge, { passive: false });
  document.addEventListener('touchend', fin); document.addEventListener('touchcancel', fin);
})();
/* position de défilement de chaque fenêtre (par titre + sous-titre), pour y revenir au même endroit */
const memFeuille = {};
const cleFeuille = f => (f.querySelector('h2')?.textContent || '') + '|' + (f.querySelector('.cp-verset small, .tete .eb')?.textContent || '');
function fermerFeuille(anime) {
  const v = $('#fv'), f = $('#fe');
  if (f) memFeuille[cleFeuille(f)] = f.scrollTop;
  if (!anime || matchMedia('(prefers-reduced-motion: reduce)').matches) { v?.remove(); f?.remove(); return; }
  /* la feuille redescend et le voile s'efface, puis on les retire */
  [v, f].forEach(x => { if (x) { x.removeAttribute('id'); x.classList.add('sort'); } });
  if (f?.classList.contains('feuille-rch')) document.activeElement?.blur();
  setTimeout(() => { v?.remove(); f?.remove(); }, f?.classList.contains('feuille-rch') ? 400 : 380);
}
/* ---------- compte (démo : rien n'est envoyé, le mot de passe n'est jamais gardé) ---------- */
/* saints proposés comme patron : d'abord ceux dont on a l'icône (elle devient la photo de profil) */
/* nombre de commentaires patristiques par verset (démo) */
/* Bible : plusieurs versets peuvent être choisis (le premier touché + ceux ajoutés ensuite) */
const selV = () => etat.verset == null ? [] : [...new Set([etat.verset, ...(etat.plus || [])])].sort((a, b) => a - b);
const refV = l => { const g = []; l.forEach(k => { const d = g[g.length - 1]; if (d && k === d[1] + 1) d[1] = k; else g.push([k, k]); }); return 'Jean 1, ' + g.map(([a, b]) => a === b ? a + 1 : `${a + 1}-${b + 1}`).join(', '); };
const nbCom = k => k === 0 ? 18 : [0, 3, 5, 0, 2, 4, 0, 1, 6, 0, 3, 2, 0, 7][k % 14];
const SAINTS_PATRONS = () => {
  const l = [];
  Object.values(D.SAINTS).forEach(s => { const n = nomCourt(s.nom).replace(/^(Saint|Sainte|Ste?)\s+/, ''); if (!/ et /.test(n)) l.push([n, s.medaillon || '']); });
  D.SAINTS_GAULOIS.forEach(s => s.image && l.push([s.nom.replace(/^(Saint|Sainte)\s+/, '').replace(/ de (Paris|Reims)$/, ''), s.image]));
  l.push(['Basile le Grand', 'v/m-basle.jpg'], ['Jean Chrysostome', 'v/m-chrysostome.jpg'], ['Cyrille d’Alexandrie', 'v/m-cyrille.jpg'], ['Augustin d’Hippone', 'v/m-augustin.jpg']);
  ['Séraphim de Sarov', 'Nicolas de Myre', 'Marie', 'Jean le Théologien', 'Irénée de Lyon', 'Catherine', 'Anne', 'Pierre', 'Paul', 'Hélène', 'Nectaire d’Égine', 'Sophie', 'Jean de Changhaï', 'Xénia de Pétersbourg', 'Germain d’Auxerre', 'Paisios l’Athonite'].forEach(n => l.push([n, '']));
  const vu = new Set(); return l.sort((a, b) => !a[1] - !b[1]).filter(([n]) => !vu.has(n) && vu.add(n));
};
const imageSaint = n => (SAINTS_PATRONS().find(s => s[0] === n) || [])[1] || '';
const avatarSaint = n => { const im = imageSaint(n); return im ? `<img class="cp-mini" src="${im}" alt="">` : `<span class="cp-mini cp-mini-l">${esc((n || '?')[0])}</span>`; };
/* photo de profil : l'icône du saint patron, sinon l'initiale du prénom */
const avatarCompte = () => { const c = etat.compte, im = c && c.patron && imageSaint(c.patron); return im ? `<span class="rg-av rg-av-img"><img src="${im}" alt=""></span>` : `<span class="rg-av">${esc(c.prenom[0].toUpperCase())}</span>`; };
const prenomCompte = () => etat.compte ? etat.compte.prenom : 'Séraphim';
const ICO_APPLE = '<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.5-3.9zM14 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4z"/></svg>';
const ICO_GOOGLE = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#4285F4" d="M22.5 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 01-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8z"/><path fill="#34A853" d="M12 23c3 0 5.4-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.2v2.8A11 11 0 0012 23z"/><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 010-4.2V7.1H2.2a11 11 0 000 9.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.1-3.1A11 11 0 002.2 7.1l3.6 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg>';
function feuilleCompte(etape = 'accueil', brouillon = {}) {
  const sansFondu = !!$('#fe.feuille-compte');
  /* ce que l'on peut garder en favori avec un compte */
  const favoris = [
    ['<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c1.2-4 4-6 7.5-6s6.3 2 7.5 6"/>', 'Saints', 'Leurs vies et leurs fêtes'],
    ['<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>', 'Chants', 'Vos hymnes préférées de la radio'],
    [`<span class="lc-ico cp-ico" style="--ico:url(${icoMenu('bible', false)})"></span>`, 'Versets', 'Surlignés et annotés'],
    ['<path d="M5 5.5h14v10H10l-4 3.5v-3.5H5z"/><path d="M9 9.5h6M9 12h4"/>', 'Commentaires patristiques', 'Les Pères sur l’Écriture'],
    ['<span class="ico-paroisse cp-ico"></span>', 'Églises', 'Près de chez vous ou en voyage'],
    ['<path d="M12 3l2.2 5.4 5.8.4-4.5 3.7 1.4 5.6L12 15l-4.9 3.1 1.4-5.6L4 8.8l5.8-.4z"/>', 'Reliques', 'Les lieux où les vénérer']
  ];
  const etapes = { email: 1, patron: 2 };
  const points = etape in etapes ? `<div class="cp-points">${[1, 2].map(n => `<i class="${n <= etapes[etape] ? 'on' : ''}"></i>`).join('')}</div>` : '';
  let corps = '';
  if (etape === 'accueil') corps = `
    <div class="cp-tete"><img src="v/logo-couleur.svg" alt=""><h2 class="titre2"><span class="l1">Créer votre</span><span class="l2">compte</span></h2><p>Gratuit. Garde tout ce qui compte pour vous, d’un appareil à l’autre.</p></div>
    <p class="cp-fav-h">${sv('<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/>', 15)}Gardez vos favoris</p>
    <div class="cp-avantages">${favoris.map(([d, t, s]) => `<p><span class="rg-i">${d.startsWith('<span') ? d : sv(d, 17)}</span><span><b>${t}</b><small>${s}</small></span></p>`).join('')}</div>
    <p class="cp-fav-plus">et bien d’autres, sur tous vos appareils</p>
    <div class="cp-boutons">
      <button class="cp-btn cp-apple" data-cp="apple">${ICO_APPLE}<span>Continuer avec Apple</span></button>
      <button class="cp-btn cp-google" data-cp="google">${ICO_GOOGLE}<span>Continuer avec Google</span></button>
      <button class="cp-btn cp-mail" data-cp="email">${sv('<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="M4 7l8 6 8-6"/>', 18)}<span>Continuer avec un e-mail</span></button>
    </div>
    <p class="cp-deja">Déjà un compte ? <button data-cp="connexion">Se connecter</button></p>
    <p class="cp-legal">En continuant, vous acceptez les <a href="https://doxologie.fr/mentions-legales" target="_blank" rel="noopener">conditions d’utilisation</a> et la <a href="https://doxologie.fr/confidentialite" target="_blank" rel="noopener">politique de confidentialité</a>.</p>`;
  if (etape === 'email' || etape === 'connexion') { const cx = etape === 'connexion'; corps = `
    <button class="cp-retour" data-cp="accueil">${sv('<path d="M15 6l-6 6 6 6"/>', 18)}<span>Retour</span></button>${points}
    <h2 class="titre2 cp-t"><span class="l1">${cx ? 'Bon' : 'Vos'}</span><span class="l2">${cx ? 'retour' : 'informations'}</span></h2>
    <form class="cp-form" novalidate>
      ${cx ? '' : `<label class="cp-champ"><span>Prénom</span><input name="prenom" autocomplete="given-name" placeholder="Séraphim" value="${esc(brouillon.prenom || '')}"></label>`}
      <label class="cp-champ"><span>E-mail</span><input name="email" type="email" autocomplete="email" inputmode="email" placeholder="nom@exemple.fr" value="${esc(brouillon.email || '')}"></label>
      <label class="cp-champ"><span>Mot de passe</span><input name="mdp" type="password" autocomplete="${cx ? 'current-password' : 'new-password'}" placeholder="${cx ? '' : '8 caractères minimum'}"></label>
      <p class="cp-erreur" hidden></p>
      <button class="cp-btn cp-plein" type="submit"><span>${cx ? 'Se connecter' : 'Continuer'}</span></button>
      ${cx ? '<p class="cp-deja"><button type="button" data-act="bientot">Mot de passe oublié ?</button></p>' : ''}
    </form>
    <p class="cp-legal">Démo : aucune donnée n’est envoyée, le mot de passe n’est pas gardé.</p>`; }
  if (etape === 'patron') corps = `
    ${points}
    <h2 class="titre2 cp-t"><span class="l1">Votre saint</span><span class="l2">patron</span></h2>
    <p class="cp-sous">Nous vous rappellerons sa fête et vous proposerons sa vie.</p>
    <label class="cp-champ cp-cherche">${I.loupe}<input id="cp-q" placeholder="Rechercher un saint" autocomplete="off"></label>
    <div class="cp-saints" id="cp-saints"></div>
    <button class="cp-btn cp-plein" data-cp="fin" id="cp-fin"><span>Terminer</span></button>
    <p class="cp-deja"><button data-cp="passer">Plus tard</button></p>`;
  if (etape === 'fin') corps = `
    <div class="cp-fin"><span class="cp-ok">${sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 34)}</span>
    <h2 class="titre2"><span class="l1">Bienvenue,</span><span class="l2">${esc(brouillon.prenom)}</span></h2>
    <p>Votre compte est prêt. Vos notes, réglages et rappels vous suivront désormais partout.</p>
    <button class="cp-btn cp-plein" data-ferme><span>Commencer</span></button></div>`;

  const remplir = f => {
    f.classList.add('feuille-compte');
    f.onclick = e => {
      const sb = e.target.closest('[data-saint]'); if (sb) { brouillon.patron = brouillon.patron === sb.dataset.saint ? '' : sb.dataset.saint; return majSaints(); }
      const b = e.target.closest('[data-cp]'); if (!b) return;
      const c = b.dataset.cp;
      if (c === 'accueil' || c === 'email' || c === 'connexion') return feuilleCompte(c, brouillon);
      /* Apple et Google : dans l'app réelle, la feuille du système ; ici on simule un compte */
      if (c === 'apple' || c === 'google') return feuilleCompte('patron', { prenom: brouillon.prenom || 'Séraphim', email: c === 'apple' ? 'Masqué par Apple' : 'Compte Google', via: c });
      if (c === 'passer') { brouillon.patron = ''; return finir(); }
      if (c === 'fin') return finir();
    };
    const finir = () => { etat.compte = { prenom: brouillon.prenom, email: brouillon.email, patron: brouillon.patron || '', via: brouillon.via || 'email' }; ecrire('compte', etat.compte); feuilleCompte('fin', brouillon); if (route.nom === 'parametres') rendre(); };
    const form = $('.cp-form', f);
    if (form) form.onsubmit = e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form)), err = $('.cp-erreur', f);
      const faute = etape === 'email' && !d.prenom.trim() ? 'Indiquez votre prénom.' : !/^\S+@\S+\.\S+$/.test(d.email) ? 'Cette adresse e-mail ne semble pas valide.' : (d.mdp || '').length < (etape === 'email' ? 8 : 1) ? (etape === 'email' ? 'Le mot de passe doit faire au moins 8 caractères.' : 'Indiquez votre mot de passe.') : '';
      if (faute) { err.textContent = faute; err.hidden = false; err.classList.remove('secoue'); void err.offsetWidth; err.classList.add('secoue'); return; }
      const prenom = etape === 'email' ? d.prenom.trim() : (d.email.split('@')[0].split(/[._-]/)[0] || 'Ami');
      const nv = { prenom: prenom[0].toUpperCase() + prenom.slice(1), email: d.email.trim(), via: 'email' };
      if (etape === 'connexion') { Object.assign(brouillon, nv); return finir(); }
      return feuilleCompte('patron', nv);
    };
    const SAINTS = SAINTS_PATRONS().map(s => s[0]);
    const majSaints = () => {
      const box = $('#cp-saints', f); if (!box) return;
      const n = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
      const q = n($('#cp-q', f).value.trim());
      const l = SAINTS.filter(s => !q || n(s).includes(q)).slice(0, 18);
      box.innerHTML = l.length ? l.map(s => `<button data-saint="${esc(s)}" aria-pressed="${brouillon.patron === s}">${avatarSaint(s)}${esc(s)}</button>`).join('') : `<p class="cp-sous">Aucun saint trouvé. Vous pourrez le choisir plus tard.</p>`;
      $('#cp-fin', f).disabled = !brouillon.patron;
    };
    if ($('#cp-q', f)) { $('#cp-q', f).addEventListener('input', majSaints); majSaints(); }
  };
  if (sansFondu) { const f = $('#fe'); f.innerHTML = `<div class="poignee"></div><div class="cp-etape">${corps}</div>`; remplir(f); f.scrollTop = 0; return; }
  feuille(`<div class="cp-etape">${corps}</div>`, remplir);
}
function feuilleMonCompte() {
  const c = etat.compte;
  feuille(teteFeuille('Compte Doxologie', esc(c.prenom), '') + `
    <div class="rg-g cp-infos">
      <div class="rg-l"><span class="rg-t">E-mail<small>${esc(c.email || '—')}</small></span></div>
      <div class="rg-l"><span class="rg-t">Connexion<small>${{ apple: 'Avec Apple', google: 'Avec Google', email: 'E-mail et mot de passe' }[c.via] || 'E-mail'}</small></span></div>
      <button class="rg-l" data-cpm="patron"><span class="rg-t">Saint patron<small>${esc(c.patron || 'Pas encore choisi')}</small></span><span class="rg-ch">${sv('<path d="M9 6l6 6-6 6"/>', 16)}</span></button>
      <div class="rg-l"><span class="rg-t">Synchronisation<small>Notes, surlignages et réglages · à jour</small></span><span class="cp-synchro"></span></div>
    </div>
    <div class="rg-g rg-g2" style="margin-top:14px"><button class="rg-l" data-cpm="sortir"><span class="rg-t">Se déconnecter</span></button></div>
    <div class="rg-g rg-g2" style="margin-top:10px"><button class="rg-l rg-rouge" data-act="bientot"><span class="rg-t">Supprimer le compte</span></button></div>`, f => {
    f.onclick = e => {
      const b = e.target.closest('[data-cpm]'); if (!b) return;
      if (b.dataset.cpm === 'sortir') { etat.compte = null; ecrire('compte', null); fermerFeuille(true); if (route.nom === 'parametres') rendre(); return dire('Vous êtes déconnecté'); }
      if (b.dataset.cpm === 'patron') return feuilleCompte('patron', { ...c });
    };
  });
}
const teteFeuille = (eb, titre, it) => `<div class="tete"><div><p class="eb gris" style="margin:0;font-size:12px">${eb}</p><h2>${titre} <span class="it">${it || ''}</span></h2></div><button class="fermer" data-ferme aria-label="Fermer">${I.croix}</button></div>`;

function retirerBulle(b) { if (!b || b.classList.contains('sort')) return; b.removeAttribute('id'); b.classList.add('sort'); setTimeout(() => b.remove(), 180); }
/* Petite bulle sous une pastille (ton, jeûne) : discrète, se ferme en touchant ailleurs */
function bulle(el, html, opt = {}) {
  const deja = $('#bulle'); if (deja) { const meme = deja.dataset.pour === el.dataset.act; if (meme) { retirerBulle(deja); return; } deja.remove(); }
  const b = document.createElement('div'); b.className = 'info-bulle'; b.id = 'bulle'; b.dataset.pour = el.dataset.act; b.setAttribute('role', 'dialog');
  b.innerHTML = html; if (opt.classe) b.classList.add(opt.classe); app.appendChild(b);
  /* l'écran du prototype peut être réduit (mis à l'échelle) : on ramène les mesures à sa taille réelle */
  /* bulle haute : si elle ne tient ni dessous ni dessus, on fait glisser la page pour lui faire de la place */
  { const r0 = el.getBoundingClientRect(), a0 = app.getBoundingClientRect(), k0 = a0.width / app.offsetWidth || 1;
    const bas0 = (r0.bottom - a0.top) / k0, haut0 = (r0.top - a0.top) / k0, hb = b.offsetHeight;
    if (bas0 + 10 + hb > app.offsetHeight - 100 && haut0 - 10 - hb < 64) { defile.scrollTop -= 64 - (haut0 - 10 - hb); opt.attente = 400; } }
  const r = el.getBoundingClientRect(), ra = app.getBoundingClientRect(), k = ra.width / app.offsetWidth || 1;
  const x = (r.left - ra.left) / k, y = (r.bottom - ra.top) / k, w = r.width / k;
  const l = Math.max(12, Math.min(x, app.offsetWidth - b.offsetWidth - 12));
  /* pas la place en dessous (barre d'onglets) : la bulle s'ouvre au-dessus du bouton */
  const dessus = y + 10 + b.offsetHeight > app.offsetHeight - 100;
  b.classList.toggle('dessus', dessus);
  b.style.left = l + 'px'; b.style.top = (dessus ? (r.top - ra.top) / k - 10 - b.offsetHeight : y + 10) + 'px';
  b.style.setProperty('--fleche', Math.max(18, Math.min(b.offsetWidth - 18, x + w / 2 - l)) + 'px');
  const fermer = e => { if (!b.contains(e.target) && !e.target.closest(`[data-act="${b.dataset.pour}"]`)) { retirerBulle(b); document.removeEventListener('pointerdown', fermer, true); defile.removeEventListener('scroll', fin); } };
  const fin = () => { retirerBulle(b); defile.removeEventListener('scroll', fin); };
  setTimeout(() => { document.addEventListener('pointerdown', fermer, true); if (!opt.garder) defile.addEventListener('scroll', fin, { passive: true }); }, opt.attente || 0); /* après un glissement de la page, on attend qu'il soit fini */
  if (opt.apres) opt.apres(b);
}
/* Signaler un bug : petite bulle au-dessus du bouton (prototype : rien n'est réellement envoyé) */
/* petit popup centré, fond légèrement flouté ; se ferme en touchant à côté */
function petitPopup(html, apres) {
  $('#pp')?.remove();
  const v = document.createElement('div'); v.className = 'pp-voile'; v.id = 'pp';
  v.innerHTML = `<div class="pp" role="dialog" aria-modal="true">${html}</div>`;
  v.addEventListener('click', e => { if (e.target === v || e.target.closest('[data-ferme]')) v.remove(); });
  app.appendChild(v); if (apres) apres(v.firstElementChild, () => v.remove());
}
function bulleSignaler(el) {
  const types = [['bug', 'Un bug'], ['texte', 'Une erreur'], ['idee', 'Une idée']];
  petitPopup(`<button class="pp-x" data-ferme aria-label="Fermer">${sv('<path d="M7 7l10 10M17 7L7 17"/>', 15)}</button><p class="b-titre">Signaler <span>· aidez-nous à améliorer l’app</span></p>
    <div class="b-choix">${types.map(([id, l], i) => `<button class="${i ? '' : 'on'}" data-type="${id}">${l}</button>`).join('')}</div>
    <textarea class="b-texte" rows="3" placeholder="Que s’est-il passé ?" aria-label="Description"></textarea>
    <label class="b-mail" hidden><span class="b-mail-l">Votre e-mail <b class="sig-etoile">*</b> <em>obligatoire</em></span><input type="email" inputmode="email" autocomplete="email" placeholder="nom@exemple.fr" aria-label="Votre e-mail (obligatoire)" required></label>
    <div class="b-bas"><label class="b-photo">${sv('<rect x="3.5" y="5" width="17" height="14" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M20.5 16l-5-5-8 8"/>', 16)}<span>Capture</span><input type="file" accept="image/*" hidden></label><button class="b-envoyer" disabled>Envoyer</button></div>`,
  (b, fermer) => {
    const choix = $$('.b-choix button', b), t = $('.b-texte', b), ok = $('.b-envoyer', b), ph = $('.b-photo', b);
    const mz = $('.b-mail', b), mi = $('input', mz);
    /* pour une idée, l'e-mail est obligatoire */
    const idee = () => ['idee', 'texte'].includes($('.b-choix .on', b)?.dataset.type);
    const verif = () => { ok.disabled = t.value.trim().length < 3 || (idee() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mi.value.trim())); };
    choix.forEach(x => x.onclick = () => {
      choix.forEach(y => y.classList.toggle('on', y === x));
      const montrer = idee(); if (mz.hidden === montrer) { mz.hidden = !montrer; if (montrer) mz.animate([{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'ease-out' }); }
      const ty = $('.b-choix .on', b)?.dataset.type; t.placeholder = ty === 'idee' ? 'Votre idée pour l’app…' : ty === 'texte' ? 'Où est l’erreur, et que faudrait-il lire ?' : 'Que s’est-il passé ?'; verif();
    });
    t.oninput = verif; mi.oninput = verif;
    $('input', ph).onchange = e => { const n = e.target.files.length; if (n) { ph.classList.add('fait'); $('span', ph).textContent = n > 1 ? n + ' captures' : '1 capture'; } };
    ok.onclick = () => { b.innerHTML = `<p class="b-merci">${sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 16)}Merci, c’est transmis à l’équipe.</p>`; setTimeout(fermer, 1800); };
    setTimeout(() => t.focus(), 50);
  });
}
function bulleTon(j, el) {
  const t = D.TONS[j.ton] || D.TONS[8];
  bulle(el, `<p class="b-titre">Ton ${j.ton} <span>· cette semaine</span></p>
    <div class="b-cycle">${Array.from({ length: 8 }, (_, i) => `<i class="${i + 1 === j.ton ? 'on' : ''}">${i + 1}</i>`).join('')}</div>
    <figure class="cit-ton"><blockquote>${t.vers.map(v => `<span>${v}</span>`).join('')}</blockquote><figcaption>${t.source}, <i>${t.oeuvre}</i></figcaption></figure>
    <p class="cit-ton-txt">${t.texte}</p>`);
}
/* Votre fête : petite bulle (comme le Ton) avec la date de la fête du saint patron et le temps qu'il reste */
function bulleFete(el) {
  const f = feteUtilisateur();
  if (!f) return bulle(el, `<p class="b-titre">Votre fête</p>
    <p class="bf-txt">Choisissez votre saint patron : nous vous rappellerons le jour de sa fête et vous ferons découvrir sa vie.</p>
    <button class="bf-btn" data-act="compte">Choisir mon saint patron</button>`);
  const M = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const m = (f.fete || '').match(/(\d{1,2})(?:er)?\s+([a-zéû]+)/i), mi = m ? M.indexOf(m[2].toLowerCase()) : -1;
  const auj = dateDe(AUJ); auj.setHours(0, 0, 0, 0);
  let n = '', quand = '';
  if (mi >= 0) {
    const d = new Date(auj.getFullYear(), mi, +m[1]); if (d < auj) d.setFullYear(d.getFullYear() + 1);
    const k = Math.round((d - auj) / 864e5);
    n = k === 0 ? 'C’est aujourd’hui !' : k === 1 ? 'Demain' : 'Dans ' + k + ' jours';
    quand = JSEM[d.getDay()] + ' ' + d.getDate() + (d.getDate() === 1 ? 'er' : '') + ' ' + M[mi] + ' ' + d.getFullYear();
    quand = quand[0].toUpperCase() + quand.slice(1);
  }
  bulle(el, `<p class="b-titre">Votre fête <span>· saint ${esc(f.patron)}</span></p>
    <p class="bf-date">${mi >= 0 ? esc(m[1] + (m[1] === '1' ? 'er' : '') + ' ' + M[mi]) : 'Date à préciser'}</p>
    ${quand ? `<p class="bf-quand">${quand}</p><p class="bf-reste">${sv('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', 15)}${n}</p>` : ''}
    ${f.id ? `<button class="bf-btn" data-go="saint-${f.id}">Lire sa vie${sv('<path d="M5 12h14M13 6l6 6-6 6"/>', 15)}</button>` : ''}`);
}
function bulleJeune(j, el) {
  const r = D.JEUNE;
  const strict = j.jeuneNiveau === 'strict';
  bulle(el, `<p class="b-titre"><span class="point ${strict ? 'jeune-strict' : 'jeune-permis'}" style="display:inline-block;margin-right:7px;vertical-align:2px"></span>${esc(j.jeune || 'Jeûne')} <span>· ${strict ? 'jeûne strict' : 'vin et huile permis'}</span></p>
    ${strict ? `<p class="b-ligne non">${sv('<path d="M7 7l10 10M17 7L7 17"/>', 13)}<b>Jeûne strict :</b> ni vin ni huile</p>` : `<p class="b-ligne oui">${sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 14)}<b>Permis :</b> vin et huile</p>`}
    <p class="b-ligne non">${sv('<path d="M7 7l10 10M17 7L7 17"/>', 13)}<b>Abstinence :</b> viande, laitages, œufs, poisson</p>
    <p class="b-note">${r.avert}</p>`);
}
/* Ton de la semaine (feuille du bas) */
function feuilleTon(j) {
  const t = D.TONS[j.ton] || D.TONS[8];
  feuille(teteFeuille('Le ton de la semaine', 'Ton', String(j.ton)) + `
    <div class="ton-cycle" aria-label="Cycle des huit tons">${Array.from({ length: 8 }, (_, i) => `<span class="${i + 1 === j.ton ? 'on' : ''}">${i + 1}</span>`).join('')}</div>
    <p class="ton-lib">Le chant de l’Église suit un cycle de huit tons, un par semaine.</p>
    <figure class="cit-ton"><blockquote>${t.vers.map(v => `<span>${v}</span>`).join('')}</blockquote><figcaption>${t.source}, <i>${t.oeuvre}</i></figcaption></figure>
    <p class="cit-ton-txt">${t.texte}</p>
    <button class="sig-envoyer" data-ferme>Fermer</button>`);
}
/* Règles du jeûne du jour (feuille du bas) */
function feuilleJeune(j) {
  const r = D.JEUNE;
  const ok = sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 16), non = sv('<path d="M7 7l10 10M17 7L7 17"/>', 15);
  const aliments = [['Vin', 1], ['Huile', 1], ['Poisson', 0], ['Laitages', 0], ['Œufs', 0], ['Viande', 0]];
  feuille(teteFeuille(esc(j.jeune || 'Jeûne'), 'Règles', 'du jeûne') + `
    <span class="jeune-pastille"><span class="point ${j.jeuneNiveau === 'strict' ? 'jeune-strict' : 'jeune-permis'}"></span>${j.jeuneNiveau === 'strict' ? 'Jeûne strict' : r.pastille}</span>
    <div class="jeune-grille">${aliments.map(([n, p]) => `<div class="${p ? 'oui' : 'non'}"><span class="rond">${p ? ok : non}</span><b>${n}</b><em>${p ? 'Permis' : 'Abstinence'}</em></div>`).join('')}</div>
    <p class="feuille-txt">${r.texte}</p>
    <p class="jeune-note">${r.note}</p>
    <p class="jeune-avert">${r.avert}</p>
    <button class="sig-envoyer" data-ferme>Fermer</button>`);
}
/* fermeture de la sélection : le panneau redescend, la barre et le surlignage s'effacent, puis la page se remet */
/* Bible : un verset est sélectionné et on fait défiler le texte (plus de 50 px) : la sélection et ses menus se ferment */
let versetY = null;
defile.addEventListener('scroll', () => {
  if (route.nom !== 'bible' || etat.verset == null || versetY == null || $('#fe')) return;
  if (Math.abs(defile.scrollTop - versetY) > 50) { versetY = null; fermerVerset(); }
}, { passive: true });
function fermerVerset() {
  const p = $('#surcouche .bib-sel'), b = $('#defile .bib-barre.fixe'), v = $('#defile .verset.choisi');
  if (!p || matchMedia('(prefers-reduced-motion: reduce)').matches) { etat.verset = null; return rendre(); }
  if (p.classList.contains('sort')) return;
  p.classList.add('sort'); b?.classList.add('sort'); v?.classList.add('quitte');
  setTimeout(() => { etat.verset = null; rendre(); const nb = $('#defile .bib-barre'); nb?.classList.add('revient'); }, 400);
}
function feuilleSauvegardes() {
  feuille(teteFeuille('Bible', 'Signets', '') + `<div class="sv-onglets"></div><div class="sv-filtres"></div><div class="sv-liste"></div>`, () => majSauv(false));
}
function majSauv(anime = true) {
  const perso = Object.entries(etat.surl).map(([ref, c]) => ({ ref, couleur: c, texte: D.JEAN1.fr[+ref.split(', ')[1] - 1] }));
  const notes = Object.entries(etat.notes).map(([ref, n]) => ({ ref, couleur: 'note', texte: n }));
  const tous = D.SAUVEGARDES.concat(perso, notes);
  const onglet = etat.ongletSauv || 'versets', f = etat.filtreSauv && etat.filtreSauv !== 'notes' ? etat.filtreSauv : 'toutes';
  const C = { jaune: '#f5d660', vert: '#9fd6a8', rose: '#f0b3c6', bleu: '#a9c6f0' };
  const versets = tous.filter(x => x.couleur !== 'note'), lesNotes = tous.filter(x => x.couleur === 'note');
  const compte = k => versets.filter(x => k === 'toutes' || x.couleur === k).length;
  const vis = onglet === 'notes' ? lesNotes : versets.filter(x => f === 'toutes' || x.couleur === f);
  const zo = $('#fe .sv-onglets'), zf = $('#fe .sv-filtres'), zl = $('#fe .sv-liste'); if (!zf || !zl || !zo) return;
  const ong = [['versets', 'Versets', versets.length], ['notes', 'Notes', lesNotes.length]];
  if (!zo.firstChild) zo.innerHTML = `<div class="seg" style="margin:0 0 14px;border:0">${ong.map(([k, t, n]) => `<button data-act="sauv-onglet-${k}" aria-pressed="${onglet === k}">${t} <em>${n}</em></button>`).join('')}</div>`;
  else $$('button', zo).forEach(b => b.setAttribute('aria-pressed', b.dataset.act === 'sauv-onglet-' + onglet));
  const majListe = !!zo.firstChild; /* onglet ou filtre changé (pas la première ouverture) : la liste arrive en fondu */
  if (majListe && !matchMedia('(prefers-reduced-motion: reduce)').matches) queueMicrotask(() => { zl.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'ease-out' }); if (!zf.hidden) zf.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' }); });
  zf.hidden = onglet !== 'versets';
  zf.innerHTML = `<button class="sv-f" data-act="sauv-toutes" aria-pressed="${f === 'toutes'}">Toutes <i>${compte('toutes')}</i></button>${Object.keys(C).map(c => `<button class="sv-f sv-c" data-act="sauv-${c}" aria-pressed="${f === c}" aria-label="${c}"><span style="background:${C[c]}"></span><i>${compte(c)}</i></button>`).join('')}`;
  zl.innerHTML = vis.length ? `<div class="sv-g">${vis.map(x => {
    const k = x.ref.startsWith('Jean 1, ') ? +x.ref.slice(8) - 1 : null;
    return `<button class="sv-l" ${k != null ? `data-act="aller-verset-${k}"` : 'data-act="bientot"'}><span class="sv-pt"${x.couleur === 'note' ? '' : ` style="background:${C[x.couleur] || C.jaune}"`}>${x.couleur === 'note' ? I.notePlein : ''}</span><span class="sv-tx"><b>${esc(x.ref)}</b><span>${esc(x.texte)}</span></span>${sv('<path d="M9 6l6 6-6 6"/>', 15)}</button>`; }).join('')}</div>`
    : `<p class="sv-vide">${onglet === 'notes' ? 'Aucune note pour l’instant. Touchez un verset, puis « Note », pour écrire.' : 'Aucun verset surligné dans cette couleur. Touchez un verset pour le surligner.'}</p>`;
  if (anime && !matchMedia('(prefers-reduced-motion: reduce)').matches) zl.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' });
}
/* Recherche dans la Bible, façon Plans : le champ prend la place de la barre du haut, résultats dans une carte juste dessous */
function corpusBible() { return D.JEAN1.fr.map((t, i) => ['Jean 1, ' + (i + 1), t]).concat(...Object.values(D.LECTURES).map(L => { let n = L.debut; return L.v.map(t => { const m = t.match(/^(\d+)\|(.*)$/); if (m) { n = +m[1]; t = m[2]; } return [L.ref.replace(/\.[\d\-, ;.]+$/, '') + ', ' + (n++), t]; }); })); }
function bibleChercheOuvrir() {
  const barre = $('#defile .bib-barre:not(.fixe)'); if (!barre || $('.bc', barre)) return;
  document.documentElement.classList.remove('bib-cache'); document.documentElement.classList.add('bib-cherche-on');
  [...barre.children].forEach(x => x.classList.add('bc-cache'));
  if (!$('#bc-voile')) { const vo = document.createElement('div'); vo.id = 'bc-voile'; vo.className = 'bc-voile'; vo.onclick = () => bibleChercheFermer(); vo.style.height = defile.clientHeight + 'px'; vo.style.marginBottom = -defile.clientHeight + 'px'; barre.after(vo); }
  barre.insertAdjacentHTML('beforeend', `<div class="bc"><label class="cc-champ bc-champ">${sv('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', 17)}<input id="bc-q" type="search" placeholder="Un mot : miséricorde, lumière…" autocomplete="off" enterkeyhint="search" aria-label="Rechercher dans la Bible"><button class="cc-x" data-act="bible-cherche-fermer" aria-label="Fermer la recherche">${sv('<path d="M6 6l12 12M18 6L6 18"/>', 15)}</button></label>
    <div class="bc-portee">${[['tout', 'Toute la Bible'], ['at', 'Ancien Testament'], ['nt', 'Nouveau Testament']].map(([k, t], i) => `<button data-bcp="${k}" aria-pressed="${i === 0}">${t}</button>`).join('')}</div>
    <div class="cc-res bc-res" id="bc-res"></div></div>`);
  const q = $('#bc-q'), corpus = corpusBible(); let portee = 'tout';
  const maj = () => {
    const v = sansAccent(q.value.trim()), box = $('#bc-res'); if (!box) return;
    if (v.length < 2) { box.innerHTML = ''; return; }
    const r = portee === 'at' ? [] : corpus.filter(([, t]) => sansAccent(t).includes(v));
    const fort = t => esc(t).replace(new RegExp(q.value.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), m => `<mark>${m}</mark>`);
    box.innerHTML = r.length ? `<p class="cc-h">Versets<span>${r.length}</span></p>${r.slice(0, 30).map(([ref, t]) => { const k = ref.startsWith('Jean 1, ') ? +ref.slice(8) - 1 : null;
      return `<button class="cc-l bc-l" ${k != null ? `data-act="bible-cherche-aller-${k}"` : 'data-act="bientot"'}><small>${esc(ref)}</small><b>${fort(t)}</b></button>`; }).join('')}`
      : `<p class="cc-vide">Aucun verset trouvé. Seuls quelques textes sont chargés dans cette démo.</p>`;
  };
  q.addEventListener('input', maj);
  $$('[data-bcp]', barre).forEach(b => b.onclick = () => { portee = b.dataset.bcp; $$('[data-bcp]', barre).forEach(x => x.setAttribute('aria-pressed', x === b)); maj(); });
  q.focus();
}
function bibleChercheFermer(vite) {
  const bc = $('.bc'), barre = bc && bc.parentElement, vo = $('#bc-voile'); document.documentElement.classList.remove('bib-cherche-on');
  const finir = () => { bc?.remove(); vo?.remove(); if (barre) [...barre.children].forEach((x, i) => { x.classList.remove('bc-cache'); if (!vite) { x.style.animationDelay = (i * 40) + 'ms'; x.classList.remove('bc-revient'); void x.offsetWidth; x.classList.add('bc-revient'); setTimeout(() => { x.classList.remove('bc-revient'); x.style.animationDelay = ''; }, 700); } }); };
  if (!bc || vite || matchMedia('(prefers-reduced-motion: reduce)').matches) return finir();
  document.activeElement?.blur(); bc.classList.add('sort'); vo?.classList.add('sort'); setTimeout(finir, 330);
}
function feuilleRechercheBible() {
  const corpus = D.JEAN1.fr.map((t, i) => ['Jean 1, ' + (i + 1), t]).concat(...Object.values(D.LECTURES).map(L => { let n = L.debut; return L.v.map(t => { const m = t.match(/^(\d+)\|(.*)$/); if (m) { n = +m[1]; t = m[2]; } return [L.ref.replace(/\.[\d\-, ;.]+$/, '') + ', ' + (n++), t]; }); }));
  let portee = 'Toute la Bible';
  feuille(teteFeuille('Un mot, une expression', 'Rechercher', 'dans la Bible') +
    `<div class="champ" style="background:var(--gris)">${I.loupe}<input id="q-bible" type="search" placeholder="Miséricorde, lumière…" aria-label="Rechercher dans la Bible"><button class="btn-gris bib-go" id="go-bible">Chercher</button></div>
    <div class="carrousel" style="padding:14px 0;gap:8px">${['Toute la Bible', 'Ancien Testament', 'Nouveau Testament'].map((p, i) => `<button class="puce-filtre" data-portee="${p}" aria-pressed="${i === 0}">${p}</button>`).join('')}</div><div id="res-bible"></div>`,
    f => {
      const q = $('#q-bible', f), res = $('#res-bible', f);
      const chercher = () => { const v = q.value.trim().toLowerCase(); if (!v) { res.innerHTML = ''; return; }
        const r = portee === 'Ancien Testament' ? [] : corpus.filter(([, t]) => t.toLowerCase().includes(v));
        res.innerHTML = r.length ? `<p class="rch-h" style="margin:8px 4px 8px">Versets <span>${r.length}</span></p><div class="rch-g" style="margin:0">` + r.map(([ref, t]) => `<div class="bib-res"><b>${ref}</b><p>${esc(t).replace(new RegExp(v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), m => `<mark>${m}</mark>`)}</p></div>`).join('') + '</div>' : `<div class="rch-vide" style="margin-top:30px"><span>${I.loupe}</span><b>Aucun verset trouvé</b><p>Seuls quelques textes sont chargés dans cette démo.</p></div>`; };
      q.addEventListener('input', chercher); $('#go-bible', f).onclick = chercher;
      $$('[data-portee]', f).forEach(b => b.onclick = () => { portee = b.dataset.portee; $$('[data-portee]', f).forEach(x => x.setAttribute('aria-pressed', x === b)); chercher(); });
      setTimeout(() => q.focus(), 300);
    });
}
function feuilleAffichage() {
  const ligne = (k, t, s) => `<div class="param-ligne" style="padding:14px 18px"><span><b>${t}</b><span class="s" style="font-size:14px">${s}</span></span><button class="inter" role="switch" aria-checked="${etat[k]}" data-bascule="${k}" aria-label="${t}"></button></div>`;
  feuille(`${teteFeuille('Bible', 'Affichage', 'du texte')}
    <p class="eb gris" style="margin:14px 4px 12px">Taille du texte</p>
    <div style="border-radius:20px;background:var(--gris);padding:18px 16px;display:flex;align-items:center;gap:14px"><span style="font-family:var(--serif);font-size:15px;color:var(--doux)">A</span><input id="taille" type="range" min="14" max="26" step="1" value="${etat.police}" style="flex:1;accent-color:var(--titre)" aria-label="Taille du texte"><span style="font-family:var(--serif);font-size:28px;color:var(--titre)">A</span></div>
    <p id="apercu" style="margin:16px 6px 0;font-family:var(--serif);font-size:${etat.police + 3}px;line-height:1.6;color:var(--texte)">Au commencement était la Parole, et la Parole était avec Dieu.</p>
    <p class="eb gris" style="margin:26px 4px 12px">Langue du texte</p>
    <div style="border-radius:20px;background:var(--gris);padding:14px;display:flex;align-items:center;gap:14px"><span style="width:50px;height:50px;border-radius:14px;background:var(--carte);display:flex;align-items:center;justify-content:center;font-family:var(--serif);font-size:24px;color:var(--titre)">Fr</span><span><b style="color:var(--titre);font-size:18px">Français</b><span style="display:block;color:var(--doux);font-size:14px">Seule traduction disponible pour l’instant</span></span></div>
    <p class="eb gris" style="margin:26px 4px 12px">Seconde langue</p>
    <div class="seg" style="margin:0;border:0">${Object.entries(LANGUES2).map(([l, n]) => `<button data-l2="${l}" aria-pressed="${etat.langue2 === l}" style="color:var(--doux)">${n}</button>`).join('')}</div>
    <p class="eb gris" style="margin:26px 4px 12px">Affichage</p>
    <div class="seg" style="margin:0;border:0"><button data-bil="0" aria-pressed="${!etat.bilingue}" style="color:var(--doux)">Une langue</button><button data-bil="1" aria-pressed="${etat.bilingue}" style="color:var(--doux)">Bilingue</button></div>
    <p class="eb gris" style="margin:26px 4px 12px">Lecture</p>
    <div class="param-carte" style="margin:0;background:var(--gris);border:0">${ligne('continue', 'Lecture continue', 'Enchaîner tout le livre sans s’arrêter')}${ligne('latinSeul', 'Langue secondaire uniquement', 'Lire le grec, le latin ou le slavon seul ; le français au toucher d’un verset')}</div>`,
    f => {
      const r = $('#taille', f), ap = $('#apercu', f);
      r.oninput = () => { etat.police = +r.value; ap.style.fontSize = (+r.value + 3) + 'px'; ecrire('police', etat.police); $$('.bib-texte, .bib-suite').forEach(v => v.style.fontSize = (+r.value + 2) + 'px'); /* texte de la Bible : deux crans de plus pour tous */ $$('.lc-texte').forEach(v => v.style.fontSize = (+r.value + 2) + 'px'); };
      $$('[data-l2]', f).forEach(b => b.onclick = () => { etat.langue2 = b.dataset.l2; ecrire('langue2', etat.langue2); $$('[data-l2]', f).forEach(x => x.setAttribute('aria-pressed', x === b)); rendre(); });
      $$('[data-bil]', f).forEach(b => b.onclick = () => { etat.bilingue = b.dataset.bil === '1'; ecrire('bilingue', etat.bilingue); $$('[data-bil]', f).forEach(x => x.setAttribute('aria-pressed', x === b)); rendre(); });
      $$('[data-bascule]', f).forEach(b => b.onclick = () => { const k = b.dataset.bascule; etat[k] = !etat[k]; ecrire(k, etat[k]); b.setAttribute('aria-checked', etat[k]); rendre(); });
    });
}
function feuilleReglagesBible(seul) {
  const ICB = { livre: '<path d="M12 6.4C9.9 5 7.2 4.5 3.8 4.8v13.5c3.4-.3 6.1.2 8.2 1.6zM12 6.4c2.1-1.4 4.8-1.9 8.2-1.6v13.5c-3.4-.3-6.1.2-8.2 1.6z"/>',
    croix: '<path d="M2.6 5h12.6M9 3.2V5M6.2 8.6c1.6 2.7 3.6 4.9 5.8 6.6M13.4 5.6c-1.4 5.2-4.4 8.9-9 11.2M12.9 20.6l4.4-10.4 4.4 10.4M14.6 17.6h5.4"/>', lignes: '<path d="M5 7h14M5 11h14M5 15h9M5 19h6"/>' };
  const liste = (i, t, act, opts, val) => `<label class="rg-l rg-sel"><span class="rg-i">${sv(ICB[i], 17)}</span><span class="rg-t">${t}</span><span class="rg-v"><select data-menu="${act}" aria-label="${t}">${opts.map(([v, l]) => `<option value="${v}"${val === v ? ' selected' : ''}>${l}</option>`).join('')}</select>${sv('<path d="M8 10l4-4 4 4M8 14l4 4 4-4"/>', 15)}</span></label>`;
  const seg = (nom, opts, val) => `<div class="seg" style="margin:0;border:0" data-rb="${nom}">${opts.map(([v, t]) => `<button data-v="${v}" aria-pressed="${val === v}">${t}</button>`).join('')}</div>`;
  const tit = t => `<p class="eb gris" style="margin:26px 4px 12px">${t}</p>`;
  const modeLangue = () => etat.latinSeul ? 'seule' : etat.bilingue ? 'bil' : 'fr';
  const html = `${teteFeuille('Bible', 'Réglages', '')}
    <p class="eb gris" style="margin:14px 4px 12px">Taille du texte</p>
    <div style="border-radius:20px;background:var(--gris);padding:18px 16px;display:flex;align-items:center;gap:14px"><span style="font-family:var(--serif);font-size:15px;color:var(--doux)">A</span><input id="taille" type="range" min="14" max="26" step="1" value="${etat.police}" style="flex:1;accent-color:var(--titre)" aria-label="Taille du texte"><span style="font-family:var(--serif);font-size:28px;color:var(--titre)">A</span></div>
    <p id="apercu" style="margin:16px 6px 0;font-family:var(--serif);font-size:${etat.police + 3}px;line-height:1.6;color:var(--texte)">${APERCU[etat.langue1] || APERCU.fr}</p>
    ${tit('Affichage')}<div class="rb-aff">${seg('aff', [['versets', 'Verset par verset'], ['para', 'En continu']], paraBloque() ? 'versets' : etat.bibAff).replace('<button data-v="para"', paraBloque() ? '<button data-v="para" disabled aria-disabled="true"' : '<button data-v="para"')}${paraBloque() ? '<p class="rg-note" style="margin:10px 6px 0">Avec une langue liturgique sous chaque verset, seul l’affichage verset par verset est possible.</p>' : ''}</div>
    ${tit('Fond de lecture')}
    <div class="fb-choix">${[['auto', 'Comme l’app'], ['blanc', 'Blanc'], ['creme', 'Crème'], ['sombre', 'Sombre'], ['noir', 'Noir']].map(([k, t]) => `<button data-fb="${k}" aria-pressed="${etat.fondBible === k}"><span class="fb-${k} fb-page" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><small>${t}</small></button>`).join('')}</div>
    ${tit('Langue du texte')}
    <div class="rg-g rb-g">${liste('livre', 'Texte', 'langue1', Object.entries(LANGUES1), etat.langue1)}</div>
    ${tit('Langues liturgiques')}
    <div class="rb-g rg-g">${liste('croix', 'Langue', 'liturg', [['aucune', 'Aucune'], ...Object.entries(LANGUES2)], etat.bilingue ? etat.langue2 : 'aucune')}${etat.bilingue ? liste('lignes', 'Présentation', 'liturgaff', [['sous', 'Sous chaque verset'], ['seule', 'Seule']], etat.latinSeul ? 'seule' : 'sous') : ''}</div>
    <p class="rg-note" style="margin:10px 6px 0">${etat.bilingue ? (etat.latinSeul ? `Le ${LANGUES2[etat.langue2].toLowerCase()} seul ; la traduction s’affiche en touchant un verset.` : `Le ${LANGUES2[etat.langue2].toLowerCase()} s’affiche sous chaque verset.`) : 'Affichez le grec, le slavon ou le latin à côté de la traduction.'}</p>
    ${tit('Lecture')}
    <div class="param-carte" style="margin:0;background:var(--gris);border:0"><div class="param-ligne" style="padding:14px 18px"><span><b>Lecture continue</b><span class="s" style="font-size:14px">Enchaîner tout le livre sans s’arrêter</span></span><button class="inter" role="switch" aria-checked="${etat.continue}" data-bascule="continue" aria-label="Lecture continue"></button></div></div>
    <p class="rg-note" style="margin:14px 6px 0">En continu, une petite bulle suit les versets commentés par les Pères : touchez-la pour lire les commentaires.</p>`;
  if (seul) return html;
  feuille(html, f => {
      const r = $('#taille', f), ap = $('#apercu', f);
      r.oninput = () => { etat.police = +r.value; ap.style.fontSize = (+r.value + 3) + 'px'; ecrire('police', etat.police); $$('.bib-texte,.bib-suite').forEach(v => v.style.fontSize = (+r.value + 2) + 'px'); };
      $$('[data-fb]', f).forEach(b => b.onclick = () => { etat.fondBible = b.dataset.fb; ecrire('fondBible', etat.fondBible); $$('[data-fb]', f).forEach(x => x.setAttribute('aria-pressed', x === b)); document.documentElement.classList.add('fb-transition'); appliquerTheme(); setTimeout(() => document.documentElement.classList.remove('fb-transition'), 500); });
      $$('[data-rb]', f).forEach(s => $$('button', s).forEach(b => b.onclick = () => {
        const v = b.dataset.v, nom = s.dataset.rb;
        if (nom === 'aff') { etat.bibAff = v; ecrire('bibAff', v); }
        if (nom === 'l2') { etat.langue2 = v; ecrire('langue2', v); $('[data-rb="mode"] [data-v="seule"]', f).textContent = LANGUES2[v] + ' seul'; }
        if (nom === 'mode') { etat.bilingue = v !== 'fr'; etat.latinSeul = v === 'seule'; ecrire('bilingue', etat.bilingue); ecrire('latinSeul', etat.latinSeul); }
        $$('button', s).forEach(x => x.setAttribute('aria-pressed', x === b)); rendre();
      }));
      $$('[data-bascule]', f).forEach(b => b.onclick = () => { const k = b.dataset.bascule; etat[k] = !etat[k]; ecrire(k, etat[k]); b.setAttribute('aria-checked', etat[k]); rendre(); });
    });
}
/* redessine les langues liturgiques dans la feuille ouverte, sans la fermer */
function majReglagesBible() {
  const g = document.querySelectorAll('#fe .rb-g'); if (g.length < 2) return;
  const tmp = document.createElement('div'); tmp.innerHTML = feuilleReglagesBible(true);
  const n = tmp.querySelectorAll('.rb-g'); if (n.length < 2) return;
  const p = g[1].nextElementSibling, q = n[1].nextElementSibling; g[1].replaceWith(n[1]); if (p && q) p.textContent = q.textContent;
  const a1 = $('#fe .rb-aff'), a2 = tmp.querySelector('.rb-aff'); if (a1 && a2) { a1.replaceWith(a2); $$('button', a2).forEach(b => b.onclick = () => { if (b.disabled) return; etat.bibAff = b.dataset.v; ecrire('bibAff', b.dataset.v); $$('button', a2).forEach(x => x.setAttribute('aria-pressed', x === b)); rendre(); }); }
}
/* Choisir un livre : liste classique, le livre touché déplie ses chapitres ; lectures récentes en bas */
const RECENTES = [['Jean 1', 'jean', 1, 'En cours · verset 2'], ['Psaume 50', 'psautier', 50, 'Hier'], ['Matthieu 5', 'matthieu', 5, 'Il y a 3 jours'], ['Luc 2', 'luc', 2, 'La semaine dernière']];
const ICONE_LIVRE = (() => { const m = {}, p = (fig, ids) => ids.split(' ').forEach(i => m[i] = fig);
  p('moise-kiji', 'genese exode levitique nombres deuteronome'); p('josue', 'josue'); p('gedeon', 'juges'); p('ruth', 'ruth');
  p('samuel', '1regnes'); p('david', '2regnes psautier'); p('salomon', '3regnes proverbes ecclesiaste cantiquedescantiques sagessedesalomon'); p('elie', '4regnes');
  p('esdras', '1paralipomenes 2paralipomenes esdras 1esdras'); p('nehemie', 'nehemie'); p('esther', 'esther'); p('job', 'job');
  p('isaie', 'isaie'); p('jeremie', 'jeremie lamentations lettredejeremie'); p('baruch', 'baruch'); p('ezechiel', 'ezechiel'); p('daniel', 'daniel');
  'osee joel amos abdias jonas michee nahum habacuc sophonie aggee zacharie malachie matthieu marc luc jean jacques jude tobie judith'.split(' ').forEach(i => m[i] = i);
  p('luc', 'actesdesapotres'); p('jean', '1jean 2jean 3jean apocalypse'); p('pierre', '1pierre 2pierre');
  p('paul', 'romains 1corinthiens 2corinthiens galates ephesiens philippiens colossiens 1thessaloniciens 2thessaloniciens 1timothee 2timothee tite philemon hebreux');
  p('maccabees', '1maccabees 2maccabees 3maccabees 4maccabees'); p('sirac', 'sagessedesirac'); p('manasse', 'prieredemanasse');
  /* pas d'icône byzantine trouvée pour ces figures : l'abréviation reste */
  for (const k in m) if (['esdras', 'tobie', 'sirac', 'manasse'].includes(m[k])) delete m[k];
  return m; })();
function feuilleLivres(deplier) {
  let test = lire('testament', 'tout'), q = '';
  const abrev = n => { const m = n.match(/^(\d)\s+(.*)$/), b = (m ? m[2] : n).normalize('NFD').replace(/[\u0300-\u036f]/g, ''); return (m ? m[1] : '') + b[0].toUpperCase() + b[1]; };
  const simple = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const livre = l => `<div class="fl-livre${l[2] === 'jean' ? ' actuel' : ''}${l[2] === deplier ? ' ouvert' : ''}" data-l="${l[2]}">
      <button class="fl-nom" data-fl="${l[2]}" aria-expanded="${l[2] === deplier}"><span class="fl-ab">${abrev(l[0])}${ICONE_LIVRE[l[2]] ? `<img src="v/livres/${ICONE_LIVRE[l[2]]}.jpg" alt="" decoding="async" onerror="this.remove()">` : ''}</span><span class="fl-n">${esc(l[0])}${l[2] === 'jean' ? '<em>En cours</em>' : ''}</span><small>${l[1]}</small><span class="fl-fl">${sv('<path d="M8 10l4 4 4-4"/>', 16)}</span></button>
      <div class="fl-ch"><div class="fl-grille">${Array.from({ length: l[1] }, (_, i) => `<button data-act="livre-chap" data-livre="${l[2]}" data-chap="${i + 1}"${l[2] === 'jean' && i === 0 ? ' class="en-cours"' : ''}>${i + 1}</button>`).join('')}</div></div>
    </div>`;
  const liste = () => { const h = LIVRES.filter(g => test === 'tout' || (test === 'nt') === g.nt).map(g => { const l = g.l.filter(x => !q || simple(x[0]).includes(q)); return l.length ? `<p class="fl-groupe">${esc(g.t)}<span>${l.length}</span></p><div class="fl-carte">${l.map(livre).join('')}</div>` : ''; }).join('');
    return h || `<p class="fl-aucun">Aucun livre ne correspond.</p>`; };
  feuille(`${teteFeuille('La Bible', 'Les livres', '')}
    <label class="fl-cherche">${sv('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', 17)}<input type="search" placeholder="Chercher un livre" aria-label="Chercher un livre" autocomplete="off"></label>
    <div class="seg fl-seg" style="margin:0 0 4px;border:0">${[['tout', 'Toute la Bible'], ['at', 'Ancien'], ['nt', 'Nouveau']].map(([k, t]) => `<button data-t="${k}" aria-pressed="${k === test}">${t}</button>`).join('')}</div>
    <div class="fl-liste">${liste()}</div>`,
    f => {
      f.classList.add('feuille-livres');
      const zl = $('.fl-liste', f);
      const doux = !matchMedia('(prefers-reduced-motion: reduce)').matches;
      const glisse = (bloc, ouvre) => {
        const ch = $('.fl-ch', bloc);
        (ch._anim || []).forEach(a => a.cancel());
        const h0 = ch.getBoundingClientRect().height;
        bloc.classList.toggle('ouvert', ouvre); $('.fl-nom', bloc).setAttribute('aria-expanded', ouvre);
        const h1 = ch.getBoundingClientRect().height;
        if (!doux || h0 === h1) return;
        /* la grille reste à sa taille finale ; seul le conteneur (overflow:hidden) change de hauteur : aucun saut à la fin */
        ch.style.height = h0 + 'px';
        const a = ch.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: 420, easing: 'cubic-bezier(.32,.72,0,1)' });
        const g = $('.fl-grille', ch).animate(ouvre ? [{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }] : [{ opacity: 1 }, { opacity: 0 }], { duration: ouvre ? 380 : 220, easing: 'ease-out', fill: 'both' });
        ch._anim = [a, g];
        a.onfinish = () => { ch.style.height = ''; g.cancel(); ch._anim = null; };
        a.oncancel = () => { ch.style.height = ''; };
      };
      const ouvrir = bloc => {
        const ouvre = !bloc.classList.contains('ouvert');
        $$('.fl-livre.ouvert', zl).forEach(b => { if (b !== bloc) glisse(b, false); });
        glisse(bloc, ouvre);
        if (ouvre) { /* on fait défiler pendant l'ouverture, pas après */
          const fin = bloc.offsetTop + bloc.offsetHeight, bas = f.scrollTop + f.clientHeight - 30;
          if (fin > bas) f.scrollTo({ top: f.scrollTop + Math.min(fin - bas, bloc.offsetTop - f.scrollTop - 90), behavior: doux ? 'smooth' : 'auto' });
        }
      };
      zl.addEventListener('click', e => { const b = e.target.closest('[data-fl]'); if (b) ouvrir(b.parentElement); });
      $('.fl-cherche input', f).addEventListener('input', e => { q = simple(e.target.value.trim()); zl.innerHTML = liste(); });
      $$('.fl-seg button', f).forEach(b => b.onclick = () => { test = b.dataset.t; ecrire('testament', test); $$('.fl-seg button', f).forEach(x => x.setAttribute('aria-pressed', x === b)); zl.innerHTML = liste(); });
      const cible = $(`.fl-livre[data-l="${deplier || 'jean'}"]`, f);
      if (cible && deplier) requestAnimationFrame(() => { f.scrollTop = Math.max(0, cible.getBoundingClientRect().top - f.getBoundingClientRect().top + f.scrollTop - 140); });
    });
}
/* Choisir un chapitre du livre en cours : grille propre, chapitre en cours mis en avant */
function feuilleChapitres(id) {
  const L = livreDe(id) || livreDe('jean'), jean = L.id === 'jean', ps = L.nom === 'Psautier';
  const v = lire('lecture', 0), pc = Math.round(100 * (v + 1) / D.JEAN1.fr.length);
  feuille(`${teteFeuille(esc(L.groupe.t), esc(L.nom), '')}
    <p class="fc-sous">${L.n} ${ps ? 'psaumes' : L.n > 1 ? 'chapitres' : 'chapitre'}${jean ? ` · en cours : ${ps ? 'psaume' : 'chapitre'} 1, verset ${v + 1}` : ''}</p>
    <div class="fc-grille">${Array.from({ length: L.n }, (_, i) => { const c = jean && i === 0;
      return `<button data-act="livre-chap" data-livre="${L.id}" data-chap="${i + 1}"${c ? ' class="en-cours" aria-current="true"' : ''} aria-label="${ps ? 'Psaume' : 'Chapitre'} ${i + 1}">${i + 1}${c ? `<i style="--p:${pc}%"></i>` : ''}</button>`; }).join('')}</div>
    <button class="fc-livres" data-act="choisir-livre">${sv('<path d="M5 4.5h4v15H5zM10.5 4.5h4v15h-4zM16 5.2l3.6-.9 3 14.3-3.6.9z"/>', 17)}Changer de livre</button>`,
    f => f.classList.add('feuille-chap'));
}
function feuilleCommentaires(k) {
  const l = k != null ? [k] : (selV().length ? selV() : [0]), avec = l.filter(v => nbCom(v) > 0), n = l.reduce((t, v) => t + nbCom(v), 0);
  const cartes = v => { const m = nbCom(v), N = D.COMMENTAIRES.length; return Array.from({ length: Math.min(m, N) }, (_, j) => { const i = (j + v) % N, c = D.COMMENTAIRES[i]; return `<article class="cp-carte">
      <div class="cp-tete"><img src="${c.image}" alt=""><span><b>${esc(c.auteur)}</b><small>${esc(c.oeuvre)}</small></span></div>
      ${c.texte ? `<p class="cp-tx">${esc(c.texte)}</p>` : `<p class="cp-vide">Le texte de ce commentaire sera bientôt disponible.</p>`}<div class="cp-pied"><button class="cp-lien" data-act="com-plein-${v}-${i}">Commentaire complet ${sv('<path d="M5 12h14M13 6l6 6-6 6"/>', 15)}</button></div>
    </article>`; }).join(''); };
  feuille(`${teteFeuille('La Bible', 'Commentaires patristiques', '')}
    <div class="cp-verset"><small>${refV(l)}</small><p>${l.map(v => (l.length > 1 ? `<sup>${v + 1}</sup>` : '') + esc(D.JEAN1.fr[v])).join(' ')}</p></div>
    <p class="cp-n">${n} commentaire${n > 1 ? 's' : ''}</p>
    ${l.length > 1 ? avec.map(v => `<p class="cp-groupe">Verset ${v + 1}<span>${nbCom(v)}</span></p>${cartes(v)}`).join('') : cartes(l[0])}`,
    f => {
      f.classList.add('feuille-cp');
      $$('.cp-suite', f).forEach(b => b.onclick = () => { const p = b.closest('.cp-carte').querySelector('.cp-tx'), h0 = p.getBoundingClientRect().height, o = p.classList.toggle('ouvert'); deplierDoux(p, h0); b.textContent = o ? 'Réduire' : 'Lire la suite'; });
      /* « Lire la suite » seulement si le texte est coupé */
      requestAnimationFrame(() => $$('.cp-tx', f).forEach(p => { if (p.scrollHeight <= p.clientHeight + 2) { const b = p.parentElement.querySelector('.cp-suite'); if (b) b.style.visibility = 'hidden'; } }));
    });
}
/* Lire un commentaire en entier : texte aéré, taille réglable, retour à la liste.
   Prototype : la suite des textes est une paraphrase de démonstration. */
const COM_SUITE = [
  ['Le Verbe n’a pas commencé d’être : il était, dit l’évangéliste, et ce mot suffit à écarter toute idée d’un temps où il n’aurait pas été. Avant toute création, avant les siècles, le Fils demeure avec le Père, de même nature que lui.',
   'S’il est « auprès de Dieu », c’est qu’il est distinct du Père selon la personne ; s’il « est Dieu », c’est qu’il lui est égal selon la nature. Ainsi Jean garde à la fois l’unité de la divinité et la distinction des personnes.',
   'Celui qui lit ces paroles avec foi apprend donc à adorer le Fils avec le Père, sans les confondre et sans les séparer.'],
  ['Le Verbe dont parle l’évangéliste n’est pas une parole qui passe, prononcée puis évanouie. C’est la Parole par laquelle tout a été fait, qui demeure immuable tandis que toute chose change.',
   'Notre propre parole naît dans le cœur avant d’être dite ; ainsi, d’une manière bien plus haute, le Verbe est éternellement dans le Père. Mais l’image reste faible, car notre pensée commence, tandis que le Verbe n’a pas de commencement.',
   'Que l’esprit s’élève donc au-dessus de tout ce qui est créé, pour contempler celui par qui tout a été créé.'],
  ['Les autres évangélistes commencent par la naissance selon la chair ; Jean, lui, s’élance d’abord vers la génération éternelle, comme l’aigle qui fixe le soleil.',
   'Il ne dit pas « au commencement fut fait », mais « au commencement était » : il montre ainsi que le Fils n’a pas eu de début. Écoutons-le avec crainte et avec amour, car il ne parle pas de lui-même, mais par l’Esprit qui le fait parler.',
   'C’est pourquoi l’Église place ces paroles au cœur de la nuit de Pâques : la lumière du Verbe éternel éclaire la Résurrection.']];
function texteCommentaire(v, i) {
  const c = D.COMMENTAIRES[i] || D.COMMENTAIRES[0], suite = COM_SUITE[i] || [];
  const paras = (c.texte ? [c.texte.replace(/\s*(\.\.\.|…)\s*$/, '…')] : []).concat(suite);
  return `${c.auteur}, sur Jean 1, ${v + 1}\n« ${D.JEAN1.fr[v]} »\n\n${paras.join('\n\n')}\n\n${c.oeuvre} · Doxologie`;
}
function copierTexte(t) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(t).then(() => true, () => copierVieux(t));
  return Promise.resolve(copierVieux(t));
}
function copierVieux(t) { const z = document.createElement('textarea'); z.value = t; z.style.cssText = 'position:fixed;opacity:0'; document.body.append(z); z.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} z.remove(); return ok; }
function feuilleCommentaire(v, i) {
  const c = D.COMMENTAIRES[i] || D.COMMENTAIRES[0], suite = COM_SUITE[i] || [];
  const paras = (c.texte ? [c.texte.replace(/\s*(\.\.\.|…)\s*$/, '…')] : []).concat(suite);
  let taille = lire('tailleCom', 19);
  feuille(`<div class="cc-tete"><button class="cc-retour" data-act="com-retour-${v}" aria-label="Retour aux commentaires">${I.flecheG}</button><span></span><button class="fermer" data-ferme aria-label="Fermer">${I.croix}</button></div>
    <div class="cc-auteur"><img src="${c.image}" alt=""><p class="eb gris">Commentaire patristique</p><h2>${esc(c.auteur)}</h2><p class="cc-oeuvre">${esc(c.oeuvre)}</p></div>
    <div class="cp-verset"><small>Jean 1, ${v + 1}</small><p>${esc(D.JEAN1.fr[v])}</p></div>
    <div class="cc-taille"><span>Taille du texte</span><div><button data-t="-1" aria-label="Plus petit">A</button><button data-t="1" aria-label="Plus grand">A</button></div></div>
    <div class="cc-texte" style="font-size:${taille}px">${paras.map(p => `<p>${esc(p)}</p>`).join('')}</div>
    <p class="cc-source">Source : ${esc(c.oeuvre)}. Dans ce prototype, la suite du texte est une paraphrase de démonstration.</p>
    <div class="cc-actions"><button data-act="com-retour-${v}">${sv('<path d="M15 6l-6 6 6 6"/>', 16)}Tous</button><button data-act="com-copier-${v}-${i}">${sv('<rect x="8.5" y="8.5" width="11" height="11" rx="2.2"/><path d="M15.5 8.5V6.2a1.7 1.7 0 00-1.7-1.7H6.2a1.7 1.7 0 00-1.7 1.7v7.6a1.7 1.7 0 001.7 1.7h2.3"/>', 16)}Copier</button><button data-act="com-partager-${v}-${i}">${sv('<path d="M12 3.5v11M8 7.5l4-4 4 4"/><path d="M8.5 11H6.5a1.5 1.5 0 00-1.5 1.5v6.5A1.5 1.5 0 006.5 20.5h11a1.5 1.5 0 001.5-1.5v-6.5a1.5 1.5 0 00-1.5-1.5h-2"/>', 16)}Partager</button></div>`,
    f => {
      f.classList.add('feuille-cc');
      const t = $('.cc-texte', f);
      $$('.cc-taille button', f).forEach(b => b.onclick = () => { taille = Math.max(15, Math.min(26, taille + +b.dataset.t)); ecrire('tailleCom', taille); t.style.fontSize = taille + 'px'; });
    });
}
/* Signaler un bug ou une erreur (prototype : rien n'est réellement envoyé) */
function feuilleSignaler() {
  const types = [['bug', 'Un bug'], ['texte', 'Une erreur dans un texte'], ['idee', 'Une suggestion']];
  const ecrans = ['Accueil', 'Vie d’un saint', 'Lectures du jour', 'Hymnographie', 'Bible', 'Calendrier', 'Prières', 'Vidéos', 'Carte et paroisses', 'Paramètres', 'Autre'];
  const ici = { aujourdhui: 'Accueil', saint: 'Vie d’un saint', lecture: 'Lectures du jour', hymnographie: 'Hymnographie', bible: 'Bible', calendrier: 'Calendrier', prieres: 'Prières', priere: 'Prières', videos: 'Vidéos', carte: 'Carte et paroisses', liste: 'Carte et paroisses', parametres: 'Paramètres' }[route.nom] || 'Accueil';
  feuille(teteFeuille('Aidez-nous à améliorer l’app', 'Signaler', 'un problème') + `
    <p class="sig-lib">De quoi s’agit-il ?</p>
    <div class="sig-choix" role="radiogroup">${types.map(([id, l], i) => `<button role="radio" aria-checked="${!i}" class="${i ? '' : 'on'}" data-type="${id}">${l}</button>`).join('')}</div>
    <p class="sig-lib">Où ?</p>
    <label class="sig-champ"><select id="sig-ecran" aria-label="Écran concerné">${ecrans.map(e => `<option${e === ici ? ' selected' : ''}>${e}</option>`).join('')}</select>${sv('<path d="M6 9l6 6 6-6"/>', 18)}</label>
    <p class="sig-lib" id="sig-desc-lib">Décrivez le problème</p>
    <textarea id="sig-txt" rows="5" class="sig-texte" placeholder="Ce qui s’est passé, ce que vous attendiez…" aria-label="Description du problème"></textarea>
    <p class="sig-lib">Captures d’écran <span>(facultatif, 3 au maximum)</span></p>
    <div class="sig-photos" id="sig-photos"><label class="sig-ajout" aria-label="Ajouter une capture d’écran"><input type="file" id="sig-fichier" accept="image/*" multiple hidden>${sv('<rect x="3.5" y="5" width="17" height="14" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M20.5 16l-5-5-8 8"/>', 22)}<span>Ajouter</span></label></div>
    <p class="sig-lib" id="sig-mail-lib">Votre e-mail <span>(facultatif, pour vous répondre)</span></p>
    <label class="sig-champ"><input id="sig-mail" type="email" inputmode="email" autocomplete="email" placeholder="nom@exemple.fr" aria-label="Votre e-mail"></label>
    <label class="sig-case"><input type="checkbox" id="sig-infos" checked><span>Joindre les infos de l’appareil <em>(modèle, version de l’app)</em></span></label>
    <button class="sig-envoyer" id="sig-ok" disabled>Envoyer</button>`, f => {
    const choix = $$('.sig-choix button', f);
    choix.forEach(b => b.onclick = () => { choix.forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); majType(); });
    const photos = [], zone = $('#sig-photos', f), ajout = $('.sig-ajout', f);
    const dessiner = () => {
      $$('.sig-vignette', zone).forEach(x => x.remove());
      photos.forEach((p, i) => { const d = document.createElement('div'); d.className = 'sig-vignette'; d.innerHTML = `<img src="${p}" alt="Capture ${i + 1}"><button aria-label="Retirer la capture ${i + 1}">${I.croix}</button>`; d.querySelector('button').onclick = () => { URL.revokeObjectURL(p); photos.splice(i, 1); dessiner(); }; zone.insertBefore(d, ajout); });
      ajout.hidden = photos.length >= 3;
    };
    $('#sig-fichier', f).onchange = e => { [...e.target.files].filter(x => x.type.startsWith('image/')).slice(0, 3 - photos.length).forEach(x => photos.push(URL.createObjectURL(x))); e.target.value = ''; dessiner(); };
    const t = $('#sig-txt', f), ok = $('#sig-ok', f), mail = $('#sig-mail', f);
    /* pour une idée, l'e-mail est obligatoire (pour pouvoir en reparler) */
    const idee = () => $('.sig-choix .on', f)?.dataset.type === 'idee';
    const requis = () => ['idee', 'texte'].includes($('.sig-choix .on', f)?.dataset.type);
    const verif = () => { const mOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail.value.trim()); ok.disabled = t.value.trim().length < 3 || (requis() && !mOk); mail.closest('.sig-champ').classList.toggle('sig-requis', requis() && !mOk && mail.value.trim().length > 0); };
    const majType = () => {
      $('#sig-mail-lib', f).innerHTML = requis() ? `Votre e-mail <b class="sig-etoile">*</b> <span>${idee() ? '(obligatoire, pour échanger sur votre idée)' : '(obligatoire, pour vous répondre)'}</span>` : 'Votre e-mail <span>(facultatif, pour vous répondre)</span>';
      $('#sig-desc-lib', f).textContent = idee() ? 'Décrivez votre idée' : 'Décrivez le problème';
      t.placeholder = idee() ? 'Ce que vous aimeriez voir dans l’app…' : 'Ce qui s’est passé, ce que vous attendiez…';
      mail.required = requis(); verif();
    };
    t.oninput = verif; mail.oninput = verif;
    ok.onclick = () => {
      f.innerHTML = `<div class="poignee"></div><div class="sig-merci"><span class="rond">${sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 30)}</span><h2>Merci !</h2><p>Votre signalement a bien été transmis à l’équipe Doxologie. Nous le regardons au plus vite.</p><button class="sig-envoyer" data-ferme>Fermer</button></div>`;
    };
  });
}
function feuilleNote() {
  const cle = 'Jean 1, ' + (etat.verset + 1);
  feuille(teteFeuille(cle, 'Ma', 'note') + `<textarea id="txt-note" rows="5" style="width:100%;border:0;border-radius:18px;background:var(--gris);padding:14px;font:inherit;font-size:17px;color:var(--titre)" aria-label="Note" placeholder="Écrire une note sur ce verset…">${esc(etat.notes[cle] || '')}</textarea><div style="display:flex;justify-content:flex-end;margin-top:12px"><button class="btn-or" id="ok-note">Enregistrer</button></div>`, f => {
    $('#ok-note', f).onclick = () => { const t = $('#txt-note', f).value.trim(); if (t) etat.notes[cle] = t; else delete etat.notes[cle]; ecrire('notes', etat.notes); fermerFeuille(); dire(t ? 'Note enregistrée' : 'Note supprimée'); rendre(); };
    setTimeout(() => $('#txt-note', f).focus(), 300);
  });
}
function feuilleRecherche() {
  /* index : [titre, sous-titre, destination, catégorie, vignette] */
  const index = [];
  Object.entries(D.SAINTS).forEach(([k, s]) => index.push([s.nom, s.type ? `${s.type} · ${s.fete}` : s.fete, 'saint-' + k, 'saints', medaillon(s)]));
  D.SAINTS_GAULOIS.forEach(s => index.push([s.nom, `Saint des Gaules · ${s.lieu}`, 'liste-saints', 'saints', s.image ? `<span class="medaillon"><img src="${s.image}" alt=""></span>` : medaillon(null)]));
  Object.entries(D.PRIERES).forEach(([k, p]) => index.push([p.titre, p.sous || 'Prière', 'priere-' + k, 'prieres', p.image ? `<span class="rch-vig"><img src="${p.image}" alt=""></span>` : `<span class="rch-vig rch-ico">${I.coeur}</span>`]));
  Object.entries(D.LECTURES).forEach(([k, L]) => index.push([L.ref, L.titre, 'bible', 'ecritures', `<span class="rch-vig rch-ico"><span class="lc-ico" style="--ico:url(${icoMenu('bible', false)})"></span></span>`]));
  D.PAROISSES.forEach(p => index.push([p.nom, p.adresse, 'liste-paroisses', 'lieux', `<span class="rch-vig rch-ico"><span class="ico-paroisse"></span></span>`]));
  D.RELIQUES.forEach(r => index.push([r.objet, `${r.nom} · ${r.lieu}`, 'liste-reliques', 'lieux', r.image ? `<span class="rch-vig"><img src="${r.image}" alt=""></span>` : `<span class="rch-vig rch-ico">✣</span>`]));
  [['Calendrier', 'Jeûnes et fêtes', 'calendrier', I.cal], ['Nos vidéos', 'Conférences, entrevues, catéchèses', 'videos', I.yt], ['Hymnographie du jour', 'Tropaires et kondakia', 'hymnographie', I.coeur], ['Réglages', 'Calendrier, usage, apparence', 'parametres', I.globe]].forEach(([t, s, g, ic]) => index.push([t, s, g, 'pages', `<span class="rch-vig rch-ico">${ic}</span>`]));
  const CATS = [['tout', 'Tout'], ['saints', 'Saints'], ['prieres', 'Prières'], ['ecritures', 'Écritures'], ['lieux', 'Églises et reliques'], ['pages', 'Pages']];
  const titreCat = Object.fromEntries(CATS);
  const norm = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  /* surligne le mot cherché, sans tenir compte des accents ni des majuscules */
  const surligne = (t, v) => { if (!v) return esc(t); const n = norm(t), at = n.indexOf(v); return at < 0 || n.length !== t.length ? esc(t) : esc(t.slice(0, at)) + '<mark>' + esc(t.slice(at, at + v.length)) + '</mark>' + esc(t.slice(at + v.length)); };
  const j = jourDonnees();
  const raccourcis = [['Saint du jour', 'saint-' + j.une], ['Lectures du jour', 'lecture-apotre'], [soir() ? 'Prières du soir' : 'Prières du matin', soir() ? 'priere-soir' : 'priere-matin'], ['Calendrier', 'calendrier'], ['Églises', 'liste-paroisses']];
  let cat = 'tout';
  feuille(`<div class="rch-haut"><label class="rch-champ">${I.loupe}<input id="q-tout" type="search" placeholder="Saints, prières, Écritures…" aria-label="Rechercher dans Doxologie" autocomplete="off"><button class="rch-eff" type="button" aria-label="Effacer" hidden>${sv('<path d="M8 8l8 8M16 8l-8 8"/>', 14)}</button></label><button class="rch-annuler" data-ferme>Annuler</button></div>
    <div class="rch-cats">${CATS.map(([c, l]) => `<button data-cat="${c}" aria-pressed="${c === 'tout'}">${l}</button>`).join('')}</div>
    <div id="res-tout"></div>`, f => {
    f.classList.add('feuille-rch');
    const q = $('#q-tout', f), res = $('#res-tout', f), eff = $('.rch-eff', f);
    const ligne = (x, v) => `<button class="rch-l" data-go="${x[2]}" data-ferme>${x[4]}<span class="rch-t">${surligne(x[0], v)}<small>${surligne(x[1], v)}</small></span><span class="rg-ch">${sv('<path d="M9 6l6 6-6 6"/>', 15)}</span></button>`;
    const maj = () => {
      const v = norm(q.value.trim()); eff.hidden = !q.value;
      if (!v) {
        res.innerHTML = `<p class="rch-h">Raccourcis</p><div class="rch-raccs">${raccourcis.map(([t, g]) => `<button data-go="${g}" data-ferme>${esc(t)}</button>`).join('')}</div>
          <p class="rch-h">À découvrir</p><div class="rch-g">${index.filter(x => cat === 'tout' || x[3] === cat).slice(0, 6).map(x => ligne(x, '')).join('')}</div>`;
        return;
      }
      const r = index.filter(x => (cat === 'tout' || x[3] === cat) && norm(x[0] + ' ' + x[1]).includes(v));
      if (!r.length) { res.innerHTML = `<div class="rch-vide"><span>${I.loupe}</span><b>Aucun résultat pour « ${esc(q.value.trim())} »</b><p>Essayez un autre mot, ou vérifiez l’orthographe.</p></div>`; return; }
      const groupes = {}; r.forEach(x => (groupes[x[3]] = groupes[x[3]] || []).push(x));
      res.innerHTML = Object.entries(groupes).map(([c, xs]) => `<p class="rch-h">${titreCat[c]} <span>${xs.length}</span></p><div class="rch-g">${xs.slice(0, 20).map(x => ligne(x, v)).join('')}</div>`).join('');
    };
    q.addEventListener('input', maj);
    eff.onclick = () => { q.value = ''; maj(); q.focus(); };
    $$('[data-cat]', f).forEach(b => b.onclick = () => { cat = b.dataset.cat; $$('[data-cat]', f).forEach(x => x.setAttribute('aria-pressed', x === b)); maj(); });
    maj(); setTimeout(() => q.focus(), 300);
  });
}

/* ---------- actions ---------- */
function action(a, el) {
  const j = jourDonnees();
  if (a === 'retour') return retour();
  if (a === 'menu') {
    if (etat.menu && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      haut.classList.add('menu-ferme');
      return setTimeout(() => { etat.menu = false; barreHaut(PAGES[route.nom]); }, 230);
    }
    etat.menu = !etat.menu; return barreHaut(PAGES[route.nom]);
  }
  if (a === 'recherche') { etat.menu = false; barreHaut(PAGES[route.nom]); return feuilleRecherche(); }
  if (a === 'notifs') return aller('notifications');
  /* page Notifications : préférences (réglages, à la rubrique Notifications), tout effacer, marquer comme lue */
  if (a === 'nf-prefs') { aller('parametres'); setTimeout(() => { const h = [...document.querySelectorAll('#defile .rg-h')].find(x => x.textContent === 'Notifications'); if (h) defile.scrollTo({ top: defile.scrollTop + h.getBoundingClientRect().top - 130, behavior: 'smooth' }); }, 750); return; }
  if (a === 'nf-effacer') { const l = $('#defile .nf-liste'); etat.nfVidees = true; ecrire('nfVidees', true);
    if (!l || matchMedia('(prefers-reduced-motion: reduce)').matches) return rendre();
    l.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(6px)' }], { duration: 260, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }).onfinish = () => rendre(); return; }
  if (a === 'haut') return defile.scrollTo({ top: 0, behavior: 'smooth' });
  if (a === 'ton') return bulleTon(j, el);
  if (a === 'jeune') return bulleJeune(j, el);
  if (a === 'fete') return bulleFete(el);
  if (a === 'jour-auj' || a === 'jour+1' || a === 'jour-1') {
    if (a === 'jour-auj') etat.jour = AUJ;
    else { const d = dateDe(etat.jour); d.setDate(d.getDate() + (a === 'jour+1' ? 1 : -1)); const iso = isoDe(d); if (!D.JOURS[iso]) return dire('Démo : seuls le 26 et le 27 novembre sont remplis'); etat.jour = iso; }
    return changerJourHeros(a === 'jour-1' ? -1 : 1);
  }
  if (a === 'perso-accueil') return feuillePerso();
  if (a === 'acc-raz') return majPerso(null);
  if (a.startsWith('acc-')) {
    const [, op, k] = a.match(/^acc-(haut|bas|retirer|ajout)-(\w+)$/) || []; if (!op) return;
    const o = ordreAcc(), i = o.indexOf(k);
    if (op === 'haut' && i > 0) [o[i - 1], o[i]] = [o[i], o[i - 1]];
    if (op === 'bas' && i >= 0 && i < o.length - 1) [o[i + 1], o[i]] = [o[i], o[i + 1]];
    if (op === 'retirer' && i >= 0 && !ACC_FIXES.includes(k)) o.splice(i, 1);
    if (op === 'ajout' && i < 0) o.push(k);
    return majPerso(o);
  }
  if (a.startsWith('cal-fete-')) { /* accueil : ouvrir le calendrier sur le jour de la fête, fiche du jour en vue */
    const iso = a.slice(9), [y, mo] = iso.split('-').map(Number); etat.jourChoisi = iso; etat.mois = [y, mo - 1];
    aller('calendrier');
    const voir = (n = 0) => { const fi = $('#defile .cal-fiche'); if (!fi) return n < 20 && setTimeout(() => voir(n + 1), 50);
      defile.scrollTo({ top: Math.max(0, fi.getBoundingClientRect().top - defile.getBoundingClientRect().top + defile.scrollTop - 110), behavior: 'smooth' }); };
    return setTimeout(voir, 120);
  }
  if (a.startsWith('jourcal-')) { const iso = a.slice(8), [y, mo] = iso.split('-').map(Number), memeMois = etat.mois[0] === y && etat.mois[1] === mo - 1; etat.jourChoisi = iso; etat.mois = [y, mo - 1]; rendre(); return fonduCal(memeMois ? '#defile .cal-fiche' : null); }
  if (a.startsWith('ouvrir-jour-')) { etat.jour = a.slice(12); return aller('aujourdhui'); }
  if (a === 'cal-auj') { etat.jourChoisi = AUJ; etat.mois = [+AUJ.slice(0, 4), +AUJ.slice(5, 7) - 1]; rendre(); return fonduCal(); }
  if (a.startsWith('mois')) { let [y, m] = etat.mois; m += a === 'mois+1' ? 1 : -1; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } etat.mois = [y, m]; rendre(); return fonduCal(); }
  if (a.startsWith('gmois-')) { etat.moisGaules = +a.slice(6); return rendre(); }
  if (a.startsWith('ong-')) { etat.ongletSaints = a.slice(4); return rendre(); }
  if (a.startsWith('fav-')) { const id = a.slice(4), i = etat.favoris.indexOf(id); if (i < 0) etat.favoris.push(id); else etat.favoris.splice(i, 1); ecrire('favoris', etat.favoris); dire(i < 0 ? 'Ajouté à vos favoris' : 'Retiré de vos favoris'); return rendre(); }
  if (a === 'partager') { if (navigator.share) navigator.share({ title: 'Doxologie', url: 'https://doxologie.fr' }).catch(() => {}); else dire('Lien copié'); return; }
  if (a === 'signaler') return el && el.closest('.signaler') ? bulleSignaler(el) : feuilleSignaler();
  if (a === 'bientot' || a === 'filtre-liste' || a === 'livres') return dire('Bientôt dans l’app');
  if (a === 'radio') return radioBasculer();
  if (a === 'radio-pop') return radioPop();
  if (a === 'radio-pop-fermer') return fermerRadioPop();
  if (a === 'radio-demande') { fermerRadioPop(); return feuilleRadio(); }
  if (a === 'paroles') { fermerRadioPop(); return feuilleParoles(); }
  if (a === 'chapitres') return feuilleChapitres();
  if (a === 'filtre-livres') { filtreLivres = el.dataset.f; return rendre(); }
  if (a === 'lire-continu') { etat.continue = true; ecrire('continue', true); if (el.dataset.livre === 'jean') { aller('bible'); dire('Lecture continue de saint Jean'); } else dire(`${livreDe(el.dataset.livre).nom} : disponible dans l’app iPhone`); return; }
  if (a === 'continu-off') { etat.continue = false; ecrire('continue', false); rendre(); return; }
  if (a === 'voir-chapitres') { const t = $('#defile .chap-liste'); if (t) defile.scrollTo({ top: defile.scrollTop + t.getBoundingClientRect().top - defile.getBoundingClientRect().top - 90, behavior: 'smooth' }); return; }
  if (a.startsWith('bibcont-')) { etat.continue = a.endsWith('oui'); ecrire('continue', etat.continue); return; }
  if (a === 'choisir-livre') { if ($('#fe')) fermerFeuille(false); return aller('livres'); }
  if (a === 'choisir-chap') return feuilleChapitres('jean');
  if (a === 'choisir-chapitre') return feuilleLivres('jean');
  if (a === 'livre-chap') { if (el.dataset.livre === 'jean' && el.dataset.chap === '1') { fermerFeuille(true); etat.verset = null; if (route.nom !== 'bible') aller('bible'); else rendre(); return; } return dire(`${livreDe(el.dataset.livre).nom} ${el.dataset.chap} : disponible dans l’app iPhone`); }
  if (a === 'ouvrir-chap') return el.dataset.livre === 'jean' && el.dataset.chap === '1' ? aller('bible') : dire(`${livreDe(el.dataset.livre).nom} ${el.dataset.chap} : disponible dans l’app iPhone`);
  if (a === 'appeler') return dire('Appel : disponible dans l’app iPhone');
  if (a === 'ecrire') return dire('E-mail : disponible dans l’app iPhone');
  if (a === 'choisir-paroisse') { const n = el.dataset.nom; etat.paroisse = etat.paroisse === n ? null : n; ecrire('paroisse', etat.paroisse); dire(etat.paroisse ? 'Église choisie' : 'Église retirée'); return rendre(); }
  if (a === 'comprendre') return bulle(el, `<p class="b-titre">Les lectures du jour</p>
    <p class="b-ligne">${sv('<path d="M4 5.5c2.7-1.2 5.3-1.2 8 .6v12.5c-2.7-1.8-5.3-1.8-8-.6zM20 5.5c-2.7-1.2-5.3-1.2-8 .6v12.5c2.7-1.8 5.3-1.8 8-.6z"/>', 14)}<b>L’Apôtre :</b> un passage des Épîtres ou des Actes</p>
    <p class="b-ligne">${sv('<path d="M12 4v16M6 9h12"/>', 14)}<b>L’Évangile :</b> un passage des quatre Évangiles</p>
    <p class="b-note">Ils suivent le cycle de l’année liturgique, qui commence à Pâques.</p>`);
  if (a === 'usage') return bulle(el, `<p class="b-titre">Usage des lectures <span>· ${etat.usage === 'slave' ? 'slave' : 'grec'}</span></p>
    <div class="b-choix">${[['grec', 'Grec'], ['slave', 'Slave']].map(([v, l]) => `<button data-act="usage-${v}" aria-pressed="${etat.usage === v}">${l}</button>`).join('')}</div>
    <p class="b-note">De septembre à la mi-janvier, l’usage grec passe à saint Luc après l’Exaltation de la Croix ; l’usage slave poursuit la lecture.</p>`);
  if (a === 'copier-hymne') { const t = $$('.lecture').map(x => x.textContent).join('\n\n'); navigator.clipboard?.writeText(t).then(() => dire('Texte copié'), () => dire('Copie impossible ici')); return; }
  if (a.startsWith('hero-')) { etat.videoHero = +a.slice(5); return rendre(); }
  if (a.startsWith('filtre-')) { etat.filtreVideos = a.slice(7); const z = $('#vid-rangees'); if (!z) return rendre();
    /* seules les rangées changent : le héros garde sa diapo et son minuteur */
    $$('.puce-v').forEach(b => b.setAttribute('aria-pressed', b.dataset.act === a)); z.style.opacity = 0;
    /* animation douce : les anciennes rangées s'effacent, puis les playlists arrivent une à une, en fondu et en glissant à peine */
    setTimeout(() => { z.style.minHeight = z.offsetHeight + 'px'; z.innerHTML = vidRangees(); [...z.children].forEach((r, i) => r.style.setProperty('--i', i));
      z.classList.remove('vr-entre'); void z.offsetWidth; z.classList.add('vr-entre'); z.style.opacity = 1;
      setTimeout(() => { z.style.minHeight = ''; }, 900); }, 280); return; }
  /* Bible */
  if (a.startsWith('verset-')) { const k = +a.slice(7); ecrire('lecture', k);
    /* menu ouvert : toucher un autre verset l'ajoute à la sélection, toucher un verset choisi le retire */
    if (etat.verset != null) { const l = selV();
      if (l.includes(k)) { if (l.length === 1) return fermerVerset(); const r = l.filter(x => x !== k); etat.verset = r[0]; etat.plus = r.slice(1); }
      else etat.plus = [...(etat.plus || []).filter(x => x !== etat.verset), k];
      return rendre(); }
    etat.selAnim = true; etat.plus = []; etat.verset = k; rendre(); requestAnimationFrame(() => { versetY = defile.scrollTop; }); return; }
  if (a === 'deselect') return fermerVerset();
  if (a.startsWith('aller-verset-')) { const k = +a.slice(13); fermerFeuille(true); etat.selAnim = true; etat.plus = []; etat.verset = k; aller('bible'); rendre(); setTimeout(() => { const v = $(`#defile .verset[data-act="verset-${k}"]`); if (v) defile.scrollTo({ top: defile.scrollTop + v.getBoundingClientRect().top - defile.getBoundingClientRect().top - 180, behavior: 'smooth' }); }, 80); return; }
  if (a === 'sauvegardes') return feuilleSauvegardes();
  if (a.startsWith('sauv-onglet-')) { etat.ongletSauv = a.slice(12); return majSauv(); }
  if (a.startsWith('sauv-')) { const f = a.slice(5); if (f === 'favoris') return dire('Favoris : bientôt'); etat.filtreSauv = f; return $('#fe .sv-liste') ? majSauv() : feuilleSauvegardes(); }
  if (a === 'bible-cherche-fermer') return bibleChercheFermer();
  if (a.startsWith('bible-cherche-aller-')) { const k = +a.slice(20); bibleChercheFermer(true); return action('aller-verset-' + k); }
  if (a === 'cherche-bible') return bibleChercheOuvrir();
  if (a === 'affichage') return feuilleAffichage();
  if (a === 'reglages-bible') return feuilleReglagesBible();
  if (a.startsWith('langue1-')) { const l = a.slice(8); if (LANGUES1[l]) { etat.langue1 = l; ecrire('langue1', l); } const ap = $('#fe #apercu'); if (ap) ap.textContent = APERCU[etat.langue1]; rendre(); return; }
  if (a.startsWith('liturg-')) { const l = a.slice(7); etat.bilingue = !!LANGUES2[l]; if (LANGUES2[l]) { etat.langue2 = l; ecrire('langue2', l); } else { etat.latinSeul = false; ecrire('latinSeul', false); } ecrire('bilingue', etat.bilingue); rendre(); majReglagesBible(); return; }
  if (a.startsWith('liturgaff-')) { etat.latinSeul = a.endsWith('seule'); ecrire('latinSeul', etat.latinSeul); rendre(); majReglagesBible(); return; }
  if (a === 'commentaires') return feuilleCommentaires();
  if (a.startsWith('com-retour-')) { etat.retourFeuille = true; return feuilleCommentaires(+a.slice(11)); }
  if (a.startsWith('com-copier-')) { const [v, i] = a.slice(11).split('-').map(Number); copierTexte(texteCommentaire(v, i)).then(ok => dire(ok ? 'Commentaire copié' : 'Copie impossible sur cet appareil')); return; }
  if (a.startsWith('com-partager-')) { const [v, i] = a.slice(13).split('-').map(Number), t = texteCommentaire(v, i);
    if (navigator.share) { navigator.share({ title: 'Commentaire patristique', text: t }).catch(() => {}); return; }
    copierTexte(t).then(ok => dire(ok ? 'Partage indisponible ici : texte copié' : 'Partage indisponible ici')); return; }
  if (a.startsWith('com-plein-')) { const [v, i] = a.slice(10).split('-').map(Number); return feuilleCommentaire(v, i); }
  if (a.startsWith('com-')) return feuilleCommentaires(+a.slice(4));
  if (a === 'chap-suivant') return dire('Démo : seul Jean 1 est disponible');
  if (a.startsWith('surl-')) { const l = selV(), c = a.slice(5), cles = l.map(k => 'Jean 1, ' + (k + 1)), tous = cles.every(x => etat.surl[x] === c); cles.forEach(x => { if (tous) delete etat.surl[x]; else etat.surl[x] = c; }); ecrire('surl', etat.surl); dire(tous ? 'Surlignage retiré' : l.length > 1 ? 'Versets surlignés' : 'Verset surligné'); return rendre(); }
  /* signet : le verset est ajouté (ou retiré) ; l'icône se remplit (noir en clair, blanc en sombre) */
  if (a === 'signet') { const l = selV(), ajout = !l.every(k => etat.signets.includes(k)); l.forEach(k => { const i = etat.signets.indexOf(k); if (ajout && i < 0) etat.signets.push(k); if (!ajout && i >= 0) etat.signets.splice(i, 1); }); ecrire('signets', etat.signets);
    el.classList.toggle('a-signet', ajout); el.setAttribute('aria-pressed', ajout); el.setAttribute('aria-label', ajout ? 'Retirer le signet' : 'Ajouter un signet'); el.innerHTML = ajout ? I.signetPlein : I.signet;
    return dire((ajout ? 'Signet ajouté à ' : 'Signet retiré de ') + refV(l)); }
  if (a === 'note') return feuilleNote();
  if (a === 'copier-verset') { const l = selV(); const t = `« ${l.map(k => D.JEAN1.fr[k]).join(' ')} » (${refV(l)})`; navigator.clipboard?.writeText(t).then(() => dire(l.length > 1 ? 'Versets copiés' : 'Verset copié'), () => dire('Copie impossible ici')); return; }
  /* Paramètres */
  if (a.startsWith('notif-')) { const k = a.slice(6); etat.notifs[k] = !etat.notifs[k]; ecrire('notifs', etat.notifs); el.setAttribute('aria-checked', etat.notifs[k]); $(`[data-heure-de="${k}"]`)?.classList.toggle('eteint', !etat.notifs[k]); return; }
  if (a.startsWith('bibtaille-')) { const n = +a.slice(10); if (n >= 14 && n <= 26) { etat.police = n; ecrire('police', n); } return; }
  if (a.startsWith('langue2-')) { const l = a.slice(8); if (LANGUES2[l]) { etat.langue2 = l; ecrire('langue2', l); } return; }
  if (a.startsWith('bibbil-')) { const m = a.slice(7); etat.bilingue = m === 'bil' || m === 'la'; etat.latinSeul = m === 'la'; ecrire('bilingue', etat.bilingue); ecrire('latinSeul', etat.latinSeul); return; }
  if (a.startsWith('bibaff-')) { etat.bibAff = a.slice(7) === 'para' ? 'para' : 'versets'; ecrire('bibAff', etat.bibAff); return; }
  if (a.startsWith('usage-')) { etat.usage = a.slice(6); ecrire('usage', etat.usage); $('#bulle')?.remove(); return rendre(); }
  if (a.startsWith('cal-')) { etat.calendrier = a.slice(4); ecrire('calendrier', etat.calendrier); return rendre(); }
  if (a.startsWith('theme-')) { window.dxTheme(a.slice(6)); return rendre(); }
  if (a.startsWith('langue-')) { etat.langue = a.slice(7); ecrire('langue', etat.langue); appliquerLangue(); return rendre(); }
  if (a === 'ma-fete') { const f = feteUtilisateur(); return dire(f && f.fete ? `Votre fête : ${f.fete} (saint ${f.patron})` : 'Choisissez votre saint patron dans votre compte'); }
  if (a === 'compte') return etat.compte ? feuilleMonCompte() : feuilleCompte();
  if (a === 'tuto') return lancerTuto();
  if (a === 'onb-bienvenue') return bienvenue(0);
  if (a === 'onb-nouv') return nouveautes();
  if (a === 'raz') { etat.surl = {}; etat.notes = {}; ecrire('surl', {}); ecrire('notes', {}); return dire('Progression remise à zéro'); }
  if (a === 'merci') return aller('merci');
  /* Carte */
  if (a === 'carte-cherche') return carteChercheOuvrir();
  if (a === 'carte-cherche-fermer') return carteChercheFermer();
  if (a.startsWith('cc-aller-')) { const [, , t, i] = a.split('-'); return carteChercheAller(t, +i); }
  if (a.startsWith('mode-')) { const m = a.slice(5); etat.sansFondu = true; return aller((route.nom === 'carte' ? 'carte-' : 'liste-') + m); }
  if (a === 'ma-position') { window.dxZoomParis && window.dxZoomParis(); dessinerCarte(route.p || 'paroisses'); return dire('Vous êtes ici (position de démonstration)'); }
  if (a === 'calques') return feuilleCarteInfo();
  if (a.startsWith('fond-')) { etat.fondCarte = a.slice(5); ecrire('fondCarte', etat.fondCarte); $$('[data-act^="fond-"]').forEach(b => b.setAttribute('aria-pressed', b.dataset.act === a)); return dessinerCarte(MODES[route.p] ? route.p : 'paroisses'); }
  if (a === 'autour') { aller('carte-paroisses'); setTimeout(() => { window.dxZoomParis && window.dxZoomParis(); dessinerCarte('paroisses'); }, 60); return; }
  if (a === 'juridiction') return feuille(teteFeuille('Filtrer les paroisses', 'Juridiction', '') + `<button class="param-ligne" data-jur="" style="border-radius:16px"><b>Toutes les juridictions</b>${!etat.filtreJur ? '✓' : ''}</button>` + D.JURIDICTIONS.map(([n, c]) => `<button class="param-ligne" data-jur="${esc(n)}"><span style="display:flex;align-items:center;gap:12px"><i style="width:16px;height:16px;border-radius:50%;background:${c}"></i><b>${esc(n)}</b></span>${etat.filtreJur === n ? '✓' : ''}</button>`).join(''), f => $$('[data-jur]', f).forEach(b => b.onclick = () => { etat.filtreJur = b.dataset.jur || null; fermerFeuille(); rendre(); }));
  if (a === 'fiche-fermer') { epingleRelacher(); return ficheEpingle(''); }
  /* carte : toucher l'épingle d'une église ouvre directement sa page (après le petit saut de l'épingle) */
  if (a.startsWith('epingle-par-')) { const k = +a.slice(12); return setTimeout(() => aller('eglise-' + k), 220); }
  if (a.startsWith('epingle-anon-')) return ficheEpingle(`<span style="flex:1"><b style="display:block;color:var(--titre)">Église orthodoxe</b><span style="display:block;color:var(--doux);font-size:13.5px;margin-top:3px">${esc(decodeURIComponent(a.slice(13)))} · position illustrative</span></span>`);
  if (a.startsWith('epingle-saint-')) { const s = POS_SAINTS[+a.slice(14)]; return ficheEpingle(`<span style="flex:1"><b style="display:block;color:var(--titre)">${esc(s[2])}</b><span style="display:block;color:var(--doux);font-size:13.5px;margin-top:3px">Lieu lié à la vie du saint</span></span>`); }
  if (a.startsWith('epingle-rel-')) { const r = D.RELIQUES[+a.slice(12)]; return ficheEpingle(r ? `<img src="${r.image}" alt="" style="width:64px;height:64px;border-radius:14px;object-fit:cover"><span style="flex:1;min-width:0"><b style="display:block;color:var(--titre)">${esc(r.objet)}</b><span style="display:block;color:var(--doux);font-size:13.5px;margin-top:3px">${esc(r.lieu)}</span></span>` : `<span style="flex:1"><b style="color:var(--titre)">Reliques</b><span style="display:block;color:var(--doux);font-size:13.5px">Lieu de vénération</span></span>`); }
  dire('Bientôt dans l’app');
}

/* Lectures du jour : passer de l'Apôtre à l'Évangile sans recharger la page ; seuls les blocs de texte changent, en fondu */
document.addEventListener('click', e => {
  const b = e.target.closest('.lc-seg [data-go]'); if (!b || route.nom !== 'lecture') return;
  const cible = b.dataset.go; e.preventDefault(); e.stopImmediatePropagation();
  if ('#' + cible === location.hash) return;
  history.replaceState(history.state, '', '#' + cible); route = lireHash();
  $$('.lc-seg [data-go]').forEach(x => x.setAttribute('aria-pressed', x.dataset.go === cible));
  const neuf = document.createElement('div'); neuf.innerHTML = PAGES.lecture.rendre(route.p);
  const blocs = ['.lc-titre', '.lc-ligne', '.lc-texte', '.lc-suite'];
  const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
  blocs.forEach(sel => { const v = defile.querySelector(sel); if (v) { v.style.transition = 'opacity .18s ease'; v.style.opacity = '0'; } });
  setTimeout(() => {
    blocs.forEach(sel => {
      const v = defile.querySelector(sel), n = neuf.querySelector(sel); if (!v || !n) return;
      n.style.opacity = '0'; v.replaceWith(n); void n.offsetWidth;
      n.style.transition = 'opacity .32s ease'; n.style.opacity = '1';
    });
    if (window.dxEcran) window.dxEcran(route.nom, route.p);
  }, reduit ? 0 : 180);
}, true);
document.addEventListener('click', e => {
  const t = e.target.closest('[data-go],[data-act]');
  if (!t) return;
  e.preventDefault();
  if (t.dataset.go) { if (t.hasAttribute('data-ferme')) fermerFeuille(); if (t.classList.contains('retour') && etat.pile[etat.pile.length - 1] === t.dataset.go) return retour(); return aller(t.dataset.go); }
  action(t.dataset.act, t);
});
document.addEventListener('input', e => {
  if (e.target.id !== 'cherche-liste') return;
  const v = e.target.value.trim().toLowerCase(); let n = 0;
  $$('#cartes-liste [data-cherche]').forEach(c => { const ok = !v || c.dataset.cherche.toLowerCase().includes(v); c.style.display = ok ? '' : 'none'; if (ok) n++; });
  const cpt = $('#compte-liste'); if (cpt && v) cpt.textContent = n + ' résultat' + (n > 1 ? 's' : '') + ' dans la démo';
});
addEventListener('keydown', e => { if (e.key === 'Escape') { fermerFeuille(); $$('.voile-modal').forEach(fermerModal); } });

/* glisser le héros des vidéos */
let gx = null;
defile.addEventListener('touchstart', e => { if (e.target.closest('[data-glisse]')) gx = e.touches[0].clientX; }, { passive: true });
defile.addEventListener('touchend', e => { if (gx == null) return; const dx = e.changedTouches[0].clientX - gx; gx = null; if (Math.abs(dx) > 50) { const n = Math.min(4, V.hero.length), h = $('.vh'); const k = ((etat.videoHero || 0) + (dx < 0 ? 1 : -1) + n) % n; if (h) vhMontrer(h, k); else { etat.videoHero = k; rendre(); } } });

/* ---------- rendu ---------- */
/* Chargement (comme sur le site) : le logo de l'écran d'ouverture, en filigrane, traversé par un reflet doré.
   Il s'affiche derrière chaque grande image tant qu'elle n'est pas arrivée, puis disparaît en fondu. */
const logoCharge = (t = 46) => `<span class="dx-charge" aria-hidden="true"><span class="dx-charge-logo" style="--t:${t}px"></span></span>`;
function chargementImages(racine) {
  chargementHeros(racine);
  /* on attend un peu : si l'image arrive vite (déjà en mémoire), aucun logo n'est montré */
  setTimeout(() => chargementTardif(racine), 350);
}
/* héros de l'accueil : notre logo de chargement tout de suite, tant que l'image du saint affiché n'est pas arrivée */
function chargementHeros(racine) {
  const im = $('.heros2-imgs', racine); if (!im || im.querySelector(':scope > .dx-charge')) return;
  const img = im.querySelector('img.on') || im.querySelector('img'); if (!img || img.complete) return;
  im.insertAdjacentHTML('beforeend', logoCharge(54));
  const fin = () => { const c = im.querySelector(':scope > .dx-charge'); if (c) { c.classList.add('fini'); setTimeout(() => c.remove(), 400); } };
  img.addEventListener('load', fin, { once: true }); img.addEventListener('error', fin, { once: true });
}
function chargementTardif(racine) {
  $$('img', racine).forEach(img => {
    if (!img.isConnected || img.complete) return;
    const p = img.parentElement; if (!p || p.querySelector(':scope > .dx-charge')) return;
    /* pas dans le héros de l'accueil : il a son propre fondu, un cadre gris s'y verrait comme une bande */
    if (p.closest('.heros2')) return;
    /* seulement les images qui remplissent leur cadre (photos, couvertures, héros), pas les petites vignettes */
    if (p.offsetWidth < 70 || img.offsetWidth < p.offsetWidth * .85) return;
    if (getComputedStyle(p).position === 'static') p.style.position = 'relative';
    p.insertAdjacentHTML('afterbegin', logoCharge(p.offsetWidth > 250 ? 54 : 34));
    const fin = () => { const imgs = $$(':scope > img', p); if (imgs.every(i => i.complete)) { const c = p.querySelector(':scope > .dx-charge'); if (c) { c.classList.add('fini'); setTimeout(() => c.remove(), 400); } } };
    img.addEventListener('load', fin); img.addEventListener('error', fin);
  });
}
/* ---------- mise à jour d'une page par blocs, en fondu ----------
   RENDU.pr garde une copie intacte du dernier rendu (avant que les scripts ne la modifient) ;
   RENDU.map relie chaque élément de cette copie à l'élément réellement affiché. */
const RENDU = { pr: null, map: new WeakMap() };
function lierRendu(pr, vivant) { RENDU.map.set(pr, vivant); const a = pr.children, b = vivant.children; for (let i = 0; i < a.length; i++) if (b[i]) lierRendu(a[i], b[i]); }
function blocsEnFondu(neuf) {
  const ancien = RENDU.pr; if (!ancien || !RENDU.map.get(ancien)?.isConnected) return false;
  const map = new WeakMap(), remplaces = [];
  const reporter = (o, n) => { const v = RENDU.map.get(o); if (v) map.set(n, v); const a = o.children, b = n.children; for (let i = 0; i < a.length; i++) reporter(a[i], b[i]); };
  const memeCoque = (o, n) => o.tagName === n.tagName && o.cloneNode(false).isEqualNode(n.cloneNode(false)) && o.childNodes.length === n.childNodes.length
    && [...o.childNodes].every((c, i) => c.nodeType === n.childNodes[i].nodeType && (c.nodeType !== 3 || c.nodeValue === n.childNodes[i].nodeValue));
  const comparer = (o, n) => {
    if (o.isEqualNode(n)) { reporter(o, n); return true; }
    const v = RENDU.map.get(o); if (!v || !v.isConnected) return false;
    if (memeCoque(o, n)) { map.set(n, v); const a = o.children, b = n.children; for (let i = 0; i < a.length; i++) if (!comparer(a[i], b[i])) return false; return true; }
    remplaces.push([v, n]); return true;
  };
  if (!comparer(ancien, neuf)) return false;
  const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
  remplaces.forEach(([v, n]) => {
    const el = n.cloneNode(true); v.replaceWith(el);
    const lier = (a, b) => { map.set(a, b); for (let i = 0; i < a.children.length; i++) if (b.children[i]) lier(a.children[i], b.children[i]); };
    lier(n, el);
    if (!reduit) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 340, easing: 'ease-out' });
  });
  RENDU.pr = neuf; RENDU.map = map;
  return true;
}
function rendre(nouvellePage) {
  if (nouvellePage) { document.documentElement.classList.remove('bib-cache', 'bib-cherche-on', 'haut-cache'); $('#bc-voile')?.remove(); }
  if (etat.fondBible !== 'auto' || document.documentElement.hasAttribute('data-creme')) appliquerTheme();
  const P = PAGES[route.nom];
  const y = defile.scrollTop;
  if (nouvellePage) { fermerFeuille(); fermerRadioPop(); $$('.voile-modal').forEach(m => m.remove()); }
  app.classList.toggle('sombre-force', !!P.sombre);
  barreHaut(P); barreOnglets(P.onglet); $('#haut').dataset.page = route.nom;

  defile.style.overflowY = P.plein ? 'hidden' : '';
  defile.style.paddingBottom = P.plein ? '0' : '';
  /* changement d'onglet sur la carte : pas de fondu de page, seule la pastille glisse */
  const fondu = nouvellePage && !etat.sansFondu; etat.sansFondu = false;
  if (fondu && defile.firstElementChild && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    /* l'ancienne page s'efface en fondu pendant que la nouvelle arrive */
    const ancienne = defile.firstElementChild, s = document.createElement('div');
    s.className = 'page-sortie'; ancienne.style.animation = 'none'; ancienne.style.transform = `translateY(${-y}px)`;
    const zoomOk = etat.zoom && Date.now() - etat.zoom.t < 900;
    s.appendChild(ancienne); if (zoomOk) defile.before(s); else defile.after(s); /* zoom : l'ancienne page reste dessous, la nouvelle s'ouvre par-dessus */
    if (zoomOk) { /* profondeur : la page quittée recule un peu et s'assombrit sous la nouvelle */
      s.style.transformOrigin = '50% 45%';
      s.animate([{ transform: 'scale(1)', filter: 'brightness(1)', borderRadius: '0px' }, { transform: 'scale(.9)', filter: 'brightness(.5)', borderRadius: '34px' }], { duration: 620, easing: 'cubic-bezier(.32,.72,0,1)', fill: 'forwards' }).onfinish = () => s.remove();
    } else s.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, easing: 'ease-out', fill: 'forwards' }).onfinish = () => s.remove();
  }
  /* nouvelle page : tout est remplacé. Même page redessinée (nouvelles données, réglage, jour…) :
     on garde les blocs identiques et seuls ceux qui ont changé sont remplacés, en fondu */
  const nv = document.createElement('div');
  nv.className = `page${P.sombre ? ' page-videos' : ''}`; if (P.plein) nv.style.height = '100%';
  nv.innerHTML = P.rendre(route.p);
  const fixes = $$('[data-fixe]', nv), fondsNv = $$('[data-fond]', nv);
  fixes.forEach(x => x.remove()); fondsNv.forEach(x => x.remove());
  const copie = nv.cloneNode(true);
  if (!(!nouvellePage && !P.plein && blocsEnFondu(copie))) {
    const zoom = fondu && etat.zoom && Date.now() - etat.zoom.t < 900 ? etat.zoom : null; etat.zoom = null;
    const retourArr = nouvellePage && !etat.avance; /* retour en arrière : la page d'avant est déjà là, seule la page quittée s'efface par-dessus */
    if (fondu && !zoom && !retourArr) nv.classList.add('entre');
    etat.herosRetour = retourArr && route.nom === 'aujourdhui';
    nv._zoom = zoom;
    defile.innerHTML = ''; defile.appendChild(nv); RENDU.pr = copie; RENDU.map = new WeakMap(); lierRendu(copie, nv);
  }
  const sc = $('#surcouche'); sc.innerHTML = '';
  fixes.forEach(x => sc.appendChild(x));
  /* fonds de page qui restent immobiles pendant le défilement (derrière les blocs) */
  let fp = $('#fond-page'); if (!fp) { fp = document.createElement('div'); fp.id = 'fond-page'; defile.before(fp); }
  /* même fond qu'avant (ex. : changement de jour dans le calendrier) : on garde l'ancien, sans le recharger ni le refaire apparaître */
  const nvFonds = fondsNv, cle = x => x.getAttribute('src') + '|' + x.className;
  if (!nouvellePage && nvFonds.length && nvFonds.map(cle).join() === $$('[data-fond]', fp).map(cle).join()) nvFonds.forEach(x => x.remove());
  else {
    fp.innerHTML = ''; nvFonds.forEach(x => fp.appendChild(x));
    /* copie très floutée du fond : elle apparaît peu à peu quand on descend vers les blocs du bas */
    nvFonds.forEach(x => { const c = x.cloneNode(); c.removeAttribute('data-fond'); c.classList.add('fond-flou'); fp.appendChild(c); });
    flouFond();
  }
  if (P.apres) P.apres(route.p);
  if (nouvellePage) { herosTic(); } /* héros : prêt tout de suite (au retour, le même saint sans attendre) */
  radioMaj(); chargementImages(defile);
  if (nouvellePage && !etat.avance && positions[location.hash || '#aujourdhui']) {
    /* retour en arrière : même endroit qu'avant (on attend que la page soit posée) */
    const cible = positions[location.hash || '#aujourdhui']; etat.restaure = true;
    defile.scrollTop = cible;
    requestAnimationFrame(() => { defile.scrollTop = cible; setTimeout(() => { if (defile.scrollTop < cible - 2) defile.scrollTop = cible; etat.restaure = false; }, 120); });
  } else defile.scrollTop = nouvellePage ? 0 : y;
  if (nouvellePage) etat.avance = false;
  /* la nouvelle page sort du bloc touché et s'agrandit jusqu'à remplir l'écran (comme les apps iOS) */
  const pz = defile.firstElementChild; if (pz && pz._zoom) { const z = pz._zoom; pz._zoom = null;
    const b = pz.getBoundingClientRect(), d = defile.getBoundingClientRect();
    const k = pz.offsetWidth / (b.width || 1); /* écran réduit (aperçu) : mesures ramenées à la taille réelle */
    const T = Math.max(0, z.r.top - b.top) * k, L = Math.max(0, z.r.left - b.left) * k, R = Math.max(0, b.right - z.r.right) * k, B = Math.max(0, b.bottom - z.r.bottom) * k;
    const Bfin = Math.max(0, b.bottom - d.bottom) * k; /* au repos : seul l'écran visible compte */
    const fondAvant = pz.style.background; if (!getComputedStyle(pz).backgroundImage.includes('gradient') && getComputedStyle(pz).backgroundColor === 'rgba(0, 0, 0, 0)') pz.style.background = 'var(--fond)'; /* opaque pendant le zoom */
    const fin = () => { pz.style.clipPath = ''; pz.style.background = fondAvant; };
    /* la page entière grandit depuis le bloc (son contenu est réduit puis s'agrandit), coins arrondis, ombre portée */
    const ry = Math.max(z.rayon, 22), N = 24, DUREE = 620, im = [], om = [];
    const PH = b.height * k, dw = d.width * k, dh = d.height * k, rw = z.r.width * k, rh = z.r.height * k;
    const tx = (z.r.left - b.left) * k, ty = (z.r.top - b.top) * k, s0 = rw / dw;
    const pr = defile.parentElement.getBoundingClientRect(), ox = (d.left - pr.left) * k, oy = (d.top - pr.top) * k;
    const ombre = document.createElement('div'); ombre.className = 'zoom-ombre'; defile.before(ombre);
    pz.style.transformOrigin = '0 0'; pz.style.willChange = 'transform, clip-path';
    for (let i = 0; i <= N; i++) { const t = i / N, e = 1 - Math.pow(1 - t, 4); /* rapide puis très doux à l'arrivée */
      const sc = s0 + (1 - s0) * e, X = tx * (1 - e), Y = ty * (1 - e), H = rh + (dh - rh) * e, W = dw * sc;
      const r = t < .88 ? ry + 16 * e : (ry + 16) * (1 - (t - .88) / .12);
      im.push({ transform: `translate(${X}px, ${Y}px) scale(${sc})`, clipPath: `inset(0px 0px ${Math.max(0, PH - H / sc)}px 0px round ${r / sc}px)` });
      om.push({ left: ox + X + 'px', top: oy + Y + 'px', width: W + 'px', height: H + 'px', borderRadius: r + 'px', opacity: t < .82 ? 1 : (1 - t) / .18 });
    }
    const fin2 = () => { fin(); pz.style.transform = ''; pz.style.transformOrigin = ''; pz.style.willChange = ''; };
    const an = pz.animate(im, { duration: DUREE, easing: 'linear' }); an.onfinish = fin2; an.oncancel = fin2;
    ombre.animate(om, { duration: DUREE, easing: 'linear', fill: 'forwards' }).onfinish = () => ombre.remove();
  }
  majVoile();
  if (window.dxEcran) window.dxEcran(route.nom, route.p);
  glisserSegCarte();
}
/* Sélecteurs à pastille (.seg, .seg2) : la pastille glisse de l'ancien choix vers le nouveau, comme sur la Carte.
   On retient la dernière position de chaque sélecteur (par ses libellés), même si la page est redessinée. */
const segPos = new Map(); let segPrevu = false;
function glisserSegs() {
  segPrevu = false;
  const doux = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.seg:not(.seg-carte), .seg2').forEach(s => {
    const b = s.querySelector('button[aria-pressed="true"]'); if (!b || !s.offsetWidth) return;
    s.classList.add('seg-anim');
    let p = s.querySelector(':scope > .seg-ind'); if (!p) { p = document.createElement('i'); p.className = 'seg-ind'; s.prepend(p); }
    const cle = [...s.querySelectorAll('button')].map(x => x.textContent.trim()).join('|');
    const fin = { x: b.offsetLeft, w: b.offsetWidth }, avant = segPos.get(cle), deja = p.dataset.x;
    const poser = (q, anim) => { p.style.transition = anim ? 'transform .42s cubic-bezier(.3,1.25,.4,1), width .42s cubic-bezier(.3,1.25,.4,1)' : 'none'; p.style.transform = `translateX(${q.x}px)`; p.style.width = q.w + 'px'; p.dataset.x = q.x + ',' + q.w; };
    if (deja === fin.x + ',' + fin.w) return;
    const depart = deja ? { x: +deja.split(',')[0], w: +deja.split(',')[1] } : avant;
    if (doux && depart && (depart.x !== fin.x || depart.w !== fin.w)) { poser(depart, false); void p.offsetWidth; poser(fin, true); }
    else poser(fin, false);
    segPos.set(cle, fin);
  });
}
new MutationObserver(() => { if (!segPrevu) { segPrevu = true; queueMicrotask(glisserSegs); } })
  .observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-pressed'] });
/* Carte : la pastille grise de l'onglet choisi glisse de l'ancien onglet vers le nouveau */
let segCarteAvant = null;
function glisserSegCarte() {
  const s = document.querySelector('#surcouche .seg-carte, #defile .seg-carte') || document.querySelector('.seg-carte'); if (!s) return;
  const b = s.querySelector('button[aria-pressed="true"]'); if (!b) return;
  let p = s.querySelector('.seg-ind'); if (!p) { p = document.createElement('i'); p.className = 'seg-ind'; s.prepend(p); }
  const fin = { x: b.offsetLeft, w: b.offsetWidth };
  const poser = (q, anim) => { p.style.transition = anim ? 'transform .42s cubic-bezier(.3,1.25,.4,1), width .42s cubic-bezier(.3,1.25,.4,1)' : 'none'; p.style.transform = `translateX(${q.x}px)`; p.style.width = q.w + 'px'; };
  if (segCarteAvant && (segCarteAvant.x !== fin.x || segCarteAvant.w !== fin.w) && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    poser(segCarteAvant, false); void p.offsetWidth; requestAnimationFrame(() => poser(fin, true));
  } else poser(fin, false);
  segCarteAvant = fin;
}
appliquerTheme(); appliquerLangue();
route = lireHash();
rendre(true);
/* ---------- visite guidée : un projecteur sur chaque fonction de l'accueil, une bulle qui l'explique ---------- */
const TUTO = [
  { c: true, t: 'Bienvenue dans', it: 'Doxologie', p: 'Une courte visite des principales fonctions de l’app, page par page.' },
  /* — Accueil — */
  { g: 'Accueil', s: '.heros2 .cta', t: 'Le saint du jour', p: 'Lisez sa vie en un toucher. Glissez l’image pour découvrir les autres saints fêtés.' },
  { g: 'Accueil', s: ['[data-act="ton"]', '[data-act="jeune"]'], t: 'Ton et jeûne', p: 'Le ton de la semaine et le jeûne en cours. Touchez-les pour en savoir plus.' },
  { g: 'Accueil', s: '.sec-cal', t: 'La prochaine fête', p: 'Son icône, sa date et, en dépliant, une courte explication. Touchez-la pour l’ouvrir dans le calendrier.' },
  { g: 'Accueil', s: '.sec-priere', t: 'À cette heure', p: 'La prière qui convient au moment : le matin, le soir, avant et après le repas.' },
  { g: 'Accueil', s: '.sec-radio-t', t: 'La radio', p: 'Chants liturgiques en direct ou à la demande, avec les paroles et leur traduction.' },
  { g: 'Accueil', s: '[data-act="perso-accueil"]', t: 'Votre accueil', p: 'Changez l’ordre des blocs, retirez-en ou ajoutez-en d’autres, à votre goût.' },
  { g: 'Accueil', s: '#haut [data-act="recherche"]', t: 'Rechercher', p: 'Un saint, une prière, un verset, une église : tout se trouve ici.' },
  { g: 'Accueil', s: '#haut .ib-profil', t: 'Votre profil', p: 'Il ouvre le menu : notifications et réglages de votre compte, de votre saint patron et de l’app.' },
  /* — Carte — */
  { g: 'Carte', page: 'carte', s: '.seg-carte', t: 'Trois cartes en une', p: 'Églises, lieux de la vie des saints et reliques à vénérer : choisissez la catégorie en haut.' },
  { g: 'Carte', page: 'carte', s: '.carte-barre .carrousel', t: 'Affiner', p: 'Cherchez un lieu, ou filtrez par juridiction, langue des offices et calendrier.' },
  { g: 'Carte', page: 'carte', s: ['.carte-ctrl[data-go="liste-paroisses"]', '.carte-ctrl[data-act="ma-position"]', '.carte-ctrl[data-act="calques"]'], t: 'Les boutons', p: 'La liste des lieux, votre position sur la carte, et le choix du fond de carte.' },
  /* — Bible — */
  { g: 'Bible', page: 'bible', pre: () => { etat.verset = null; rendre(); }, s: '.bib-ref-btn', t: 'Livres et chapitres', p: 'Passez d’un livre ou d’un chapitre à l’autre.' },
  { g: 'Bible', page: 'bible', pre: () => { etat.verset = null; rendre(); }, s: '.verset[data-act="verset-0"]', t: 'Choisir un verset', p: 'Touchez un verset pour le sélectionner : surlignez-le, annotez-le ou partagez-le.' },
  { g: 'Bible', page: 'bible', pre: () => { etat.verset = 0; rendre(); }, s: '[data-act="commentaires"]', t: 'Les commentaires des Pères', p: 'Pour le verset choisi, lisez ce qu’en disent saint Cyrille, saint Jean Chrysostome et les autres Pères.' },
  { g: 'Bible', page: 'bible', pre: () => { etat.verset = null; rendre(); }, s: '[data-act="sauvegardes"]', t: 'Vos versets', p: 'Les versets surlignés et vos notes, réunis au même endroit.' },
  /* — Calendrier — */
  { g: 'Calendrier', page: 'calendrier', s: '.cal-tete', t: 'Changer de mois', p: 'Les flèches font défiler les mois. Touchez un jour pour voir ses saints, son ton et son jeûne.' },
  { g: 'Calendrier', page: 'calendrier', s: '.cal-liste', t: 'Les grandes fêtes', p: 'Les fêtes du mois affiché. Touchez-en une pour aller à son jour.' },
  { g: 'Calendrier', page: 'calendrier', s: '.cal-cars', t: 'Les carêmes', p: 'Le carême en cours, son avancement, et ceux à venir selon votre calendrier.' },
  /* — Prières — */
  { g: 'Prières', page: 'prieres', s: '.pr-heure', t: 'À cette heure', p: 'La prière du moment, toujours en tête.' },
  { g: 'Prières', page: 'prieres', s: ['.pr-c2', '.pr-g2'], t: 'Au fil de la journée', p: 'Les prières du matin et du soir, en entier.' },
  { g: 'Prières', page: 'prieres', s: ['.pr-c3', '.pr-g3'], t: 'À table', p: 'La bénédiction avant le repas et l’action de grâce après.' },
  { g: 'Prières', page: 'prieres', s: ['.pr-c1', '.pr-g1'], t: 'En un clic', p: 'Les prières les plus courtes : prières initiales, Credo, Notre Père, prière de Jésus, ange gardien…' },
  { c: true, fin: true, t: 'À vous de', it: 'jouer', p: 'Vous pourrez revoir cette visite à tout moment dans les réglages.' }
];
let tutoI = 0, tutoTrou = null, tutoAnim = 0;
/* voile sombre percé d'un trou arrondi (le trou glisse d'une zone à l'autre) */
function voileTuto(cible) {
  const t = $('#tuto'); if (!t) return;
  const p = $('.tuto-voile path', t), W = t.offsetWidth, H = t.offsetHeight;
  const dessin = q => { const [x, y, w, h, r] = q, rr = Math.max(0, Math.min(r, w / 2, h / 2));
    p.setAttribute('d', `M0 0H${W}V${H}H0Z` + (w > 0 ? `M${x + rr} ${y}H${x + w - rr}A${rr} ${rr} 0 0 1 ${x + w} ${y + rr}V${y + h - rr}A${rr} ${rr} 0 0 1 ${x + w - rr} ${y + h}H${x + rr}A${rr} ${rr} 0 0 1 ${x} ${y + h - rr}V${y + rr}A${rr} ${rr} 0 0 1 ${x + rr} ${y}Z` : '')); };
  const de = tutoTrou || [cible[0] + cible[2] / 2, cible[1] + cible[3] / 2, 0, 0, 0];
  cancelAnimationFrame(tutoAnim); tutoTrou = cible;
  if (reduced) return dessin(cible);
  const t0 = performance.now(), D = 450, ease = k => 1 - Math.pow(1 - k, 3);
  const pas = now => { const k = Math.min(1, (now - t0) / D), e = ease(k); dessin(de.map((v, i) => v + (cible[i] - v) * e)); if (k < 1) tutoAnim = requestAnimationFrame(pas); };
  tutoAnim = requestAnimationFrame(pas);
}
function lancerTuto() {
  fermerFeuille(); $('#tuto')?.remove();
  const go = () => {
    defile.scrollTo({ top: 0 });
    const t = document.createElement('div'); t.id = 'tuto';
    t.innerHTML = `<svg class="tuto-voile" aria-hidden="true"><path fill-rule="evenodd"/></svg><div class="tuto-spot"></div><div class="tuto-carte" role="dialog" aria-live="polite"></div>`; tutoTrou = null;
    t.classList.add('naissant'); app.appendChild(t); tutoI = 0; etapeTuto();
    requestAnimationFrame(() => requestAnimationFrame(() => t.classList.remove('naissant')));
    t.addEventListener('click', e => {
      const b = e.target.closest('[data-tuto]'); if (!b) return;
      const a = b.dataset.tuto;
      if (a === 'fin') return finTuto();
      tutoI = Math.max(0, tutoI + (a === 'suiv' ? 1 : -1)); etapeTuto();
    });
  };
  if (route.nom !== 'aujourdhui') { aller('aujourdhui'); setTimeout(go, 450); } else go();
}
function finTuto() {
  if (etat.verset != null) { etat.verset = null; if (route.nom === 'bible') rendre(); }
  ecrire('tuto', true);
  const t = $('#tuto'); if (!t) return;
  t.classList.add('sort'); setTimeout(() => t.remove(), 320);
}
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* attend que la page ait fini de défiler (sinon la zone éclairée serait mesurée trop tôt) */
function finDefil(cible) {
  /* on attend que la page soit arrivée à sa position (ou ne bouge plus), au plus 1,4 s */
  const max = defile.scrollHeight - defile.clientHeight, but = cible == null ? null : Math.max(0, Math.min(max, cible));
  const t0 = performance.now(); let avant = -1, calme = 0;
  return new Promise(ok => { const voir = () => {
    const y = defile.scrollTop, dt = performance.now() - t0; calme = Math.abs(y - avant) < 1 ? calme + 1 : 0; avant = y;
    if (but != null ? Math.abs(y - but) < 2 && calme >= 1 : calme >= 3 && dt > 200) return ok();
    if (dt > 1400) return ok();
    setTimeout(voir, 40); }; voir(); });
}
async function etapeTuto() {
  const t = $('#tuto'); if (!t) return;
  const E = TUTO[tutoI], spot = $('.tuto-spot', t), carte = $('.tuto-carte', t), n = TUTO.length;
  const A = app.getBoundingClientRect();
  /* la page suit la visite : carte, Bible, calendrier, prières ; sinon l'accueil */
  const pg = E.page || 'aujourdhui', surPage = pg === 'carte' ? route.nom === 'carte' || !!MODES[route.nom] : route.nom === pg;
  if (!surPage) {
    t.classList.add('bouge'); carte.classList.add('cache');
    aller(pg); await new Promise(z => setTimeout(z, 650));
    if (!$('#tuto')) return;
    if (pg === 'aujourdhui') defile.scrollTo({ top: 0 });
    t.classList.remove('bouge'); carte.classList.remove('cache');
  }
  t.classList.toggle('sur-page', !!E.page);
  if (E.pre) { E.pre(); await new Promise(z => setTimeout(z, 160)); if (!$('#tuto')) return; }
  let r = null;
  if (!E.c) {
    const els = [].concat(E.s).map(s => $(s)).filter(Boolean);
    if (els.length) {
      /* faire venir dans l'écran ce qui est plus bas dans la page */
      const b0 = els[0].getBoundingClientRect();
      if (defile.contains(els[0]) && (b0.top < A.top + 90 || b0.bottom > A.bottom - 200)) {
        const cible = defile.scrollTop + b0.top - A.top - 150;
        defile.scrollTo({ top: cible, behavior: reduced ? 'auto' : 'smooth' });
        t.classList.add('bouge'); await finDefil(cible); t.classList.remove('bouge');
      }
      /* barre du haut et onglets : on remonte la page pour les montrer dans leur état habituel */
      else if (!defile.contains(els[0]) && defile.scrollTop > 10) {
        defile.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
        t.classList.add('bouge'); await finDefil(0); t.classList.remove('bouge');
      }
      const R = els.map(e => e.getBoundingClientRect());
      r = { l: Math.min(...R.map(x => x.left)) - A.left, t: Math.min(...R.map(x => x.top)) - A.top, r: Math.max(...R.map(x => x.right)) - A.left, b: Math.max(...R.map(x => x.bottom)) - A.top };
    }
  }
  const marge = 6;
  if (r) {
    const h = r.b - r.t, rayon = Math.min(26, h / 2 + marge);
    Object.assign(spot.style, { left: r.l - marge + 'px', top: r.t - marge + 'px', width: r.r - r.l + marge * 2 + 'px', height: h + marge * 2 + 'px', borderRadius: rayon + 'px', opacity: 1 });
    voileTuto([r.l - marge, r.t - marge, r.r - r.l + marge * 2, h + marge * 2, rayon]);
  } else { spot.style.opacity = 0; voileTuto([A.width / 2, A.height / 2, 0, 0, 0]); }
  t.classList.toggle('centre', !r);
  const points = `<div class="tuto-barre"><i style="width:${Math.round(tutoI / (n - 2) * 100)}%"></i></div>`;
  carte.innerHTML = E.c
    ? `${E.fin ? `<span class="tuto-ok">${sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 30)}</span>` : '<img class="tuto-logo" src="v/logo-couleur.svg" alt="">'}
       <h2 class="titre2"><span class="l1">${E.t}</span><span class="l2">${E.it}</span></h2><p>${E.p}</p>
       ${E.fin ? `<button class="tuto-btn" data-tuto="fin">Commencer</button>` : `<button class="tuto-btn" data-tuto="suiv">Faire la visite</button><button class="tuto-passer" data-tuto="fin">Plus tard</button>`}`
    : `<p class="tuto-n">${E.g ? `<span class="tuto-g">${E.g}</span> · ` : ''}${tutoI} / ${n - 2}</p><h3>${E.t}</h3><p>${E.p}</p>
       <div class="tuto-bas">${points}<span>${tutoI > 1 ? `<button class="tuto-prec" data-tuto="prec" aria-label="Précédent">${sv('<path d="M15 6l-6 6 6 6"/>', 18)}</button>` : ''}<button class="tuto-btn tuto-suiv" data-tuto="suiv">${tutoI === n - 2 ? 'Terminer' : 'Suivant'}</button></span></div>
       <button class="tuto-x" data-tuto="fin" aria-label="Passer la visite">Passer</button>`;
  /* la bulle se place au-dessous de la zone éclairée, ou au-dessus s'il n'y a pas la place */
  carte.style.top = carte.style.bottom = '';
  if (r) {
    const H = A.height, dessous = r.b + marge + 14;
    if (dessous + 210 < H) carte.style.top = dessous + 'px'; else carte.style.bottom = H - (r.t - marge - 14) + 'px';
    carte.style.setProperty('--fl', Math.max(28, Math.min(A.width - 28, (r.l + r.r) / 2)) - 16 + 'px');
    carte.classList.toggle('fl-haut', !!carte.style.top); carte.classList.toggle('fl-bas', !!carte.style.bottom);
  } else carte.classList.remove('fl-haut', 'fl-bas');
  carte.classList.remove('entre'); void carte.offsetWidth; carte.classList.add('entre');
}

/* ---------- Didacticiels : « Bienvenue » (première ouverture) et « Nouveautés » (une fois par version), revus dans le style de l'app ---------- */
const NOUV_VERSION = '2026-11';
const onbIco = {
  livre: '<path d="M12 6.4C9.9 5 7.2 4.5 3.8 4.8v13.5c3.4-.3 6.1.2 8.2 1.6zM12 6.4c2.1-1.4 4.8-1.9 8.2-1.6v13.5c-3.4-.3-6.1.2-8.2 1.6z"/>',
  croix: '<path d="M12 3v18M7.5 7.5h9M8.5 15.5l7-2"/>',
  carte: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
  lune: '<path d="M19 14.5A7.5 7.5 0 019.5 5a7.5 7.5 0 109.5 9.5z"/>',
  soleil: '<circle cx="12" cy="12" r="3.6"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
  plan: '<rect x="4" y="5.5" width="16" height="14" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M8 14h3"/>',
  marque: '<path d="M7 3.5h10v17l-5-3.6-5 3.6z"/>',
  table: '<path d="M7 3.5v7a2.5 2.5 0 005 0v-7M9.5 3.5V21M16.5 21V3.5c-2 1-3 3.5-3 7h3"/>',
  coeur: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0112 7.3a4.3 4.3 0 017.5 2.5C19.5 15.4 12 20 12 20z"/>',
  saint: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c1.2-4 4-6 7.5-6s6.3 2 7.5 6"/><path d="M8 4.2a6 6 0 018 0"/>',
  reliques: '<path d="M6 21V10l6-5 6 5v11M3.5 21h17M10 21v-4h4v4"/>',
  loupe: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  theme: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 000 16z" fill="currentColor"/>',
  cloche: '<path d="M6 16.5V11a6 6 0 0112 0v5.5l1.5 2h-15zM10 20.5a2 2 0 004 0"/>',
  video: '<rect x="3.5" y="6" width="17" height="12" rx="3"/><path d="M10.5 9.5v5l4.2-2.5z" fill="currentColor"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.1"/>'
};
const onbFl = sv('<path d="M5 12h14M13 6l6 6-6 6"/>', 18);
const onbCoche = sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 14);
function onbOuvrir(html, cls, pret) {
  let o = $('#onb');
  const poser = () => {
    o.className = 'onb ' + (cls || '') + (o.dataset.vu ? ' on' : ''); o.setAttribute('role', 'dialog'); o.innerHTML = html;
    [...o.querySelectorAll('.onb-anim > *')].forEach((x, i) => x.style.setProperty('--i', i));
    if (!o.dataset.vu) requestAnimationFrame(() => requestAnimationFrame(() => { o.classList.add('on'); o.dataset.vu = 1; }));
    if (pret) pret(o);
  };
  /* changement d'étape : le contenu actuel s'efface en douceur, puis le suivant apparaît */
  if (o && o.dataset.vu && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    if (o.dataset.transit) return o;
    o.dataset.transit = 1; o.classList.add('onb-change');
    setTimeout(() => { delete o.dataset.transit; poser(); }, 300);
    return o;
  }
  if (!o) { o = document.createElement('div'); o.id = 'onb'; app.appendChild(o); }
  poser();
  return o;
}
function onbFermer(apres) { const o = $('#onb'); if (!o) return; o.classList.remove('on'); o.classList.add('sort'); setTimeout(() => { o.remove(); if (apres) apres(); }, 420); }

/* Bienvenue : accueil + 6 étapes (compte ou invité, confession, église, saint patron, calendrier, notifications) */
const BV = { k: 0, mode: '' };
const BV_N = 6;
const PATRONS_PROPOSES = [['Séraphim de Sarov', 'Saint Séraphim de Sarov', 'Moine · fêté le 2 janvier', 'v/m-seraphim.jpg'], ['Nicolas de Myre', 'Saint Nicolas de Myre', 'Évêque · fêté le 6 décembre', ''], ['Geneviève', 'Sainte Geneviève de Paris', 'Vierge · fêtée le 3 janvier', 'v/g-genevieve.jpg'], ['Martin de Tours', 'Saint Martin de Tours', 'Évêque · fêté le 11 novembre', 'v/g-martin.jpg']];
const patronActuel = () => (etat.compte && etat.compte.patron) || lire('patron', '');
function bienvenue(k = 0, mode = '') {
  BV.k = k; BV.mode = mode;
  if (k === 0) return onbOuvrir(`<div class="onb-plein"><img class="onb-fond" src="v/bienvenue-martin.jpg?2" alt="">
    <div class="onb-bas onb-anim"><img class="onb-logo" src="v/logo-couleur.svg" alt="">
      <h1 class="onb-t1">Bienvenue<em>sur Doxologie</em></h1>
      <p class="onb-p">Les saints du jour, les Écritures, les prières et nos vidéos : la foi orthodoxe au quotidien, en français.</p>
      <button class="onb-cta" data-onb="suite">Commencer${onbFl}</button>
      <button class="onb-lien" data-onb="fin">Plus tard</button></div></div>`, 'onb-bv');
  const opt = (v, t, st, val, img) => `<button class="onb-opt" data-onb-v="${esc(v)}" aria-pressed="${val === v}">${img === undefined ? '' : img ? `<img src="${img}" alt="">` : `<span class="onb-init">${esc(t.replace(/^(Saint|Sainte)\s+/, '')[0])}</span>`}<span><b>${esc(t)}</b>${st ? `<small>${esc(st)}</small>` : ''}</span><i class="onb-coche">${onbCoche}</i></button>`;
  /* étape 1 : créer un compte, se connecter, ou continuer en invité */
  const cpBoutons = `<div class="cp-boutons onb-cp">
      <button class="cp-btn cp-apple" data-onb="cp-apple">${ICO_APPLE}<span>Continuer avec Apple</span></button>
      <button class="cp-btn cp-google" data-onb="cp-google">${ICO_GOOGLE}<span>Continuer avec Google</span></button>
      <button class="cp-btn cp-mail" data-onb="cp-email">${sv('<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="M4 7l8 6 8-6"/>', 18)}<span>Continuer avec un e-mail</span></button></div>
    <p class="cp-deja">Déjà un compte ? <button data-onb="cp-connexion">Se connecter</button></p>`;
  const cx = mode === 'connexion';
  const cpForm = `<form class="cp-form onb-form" novalidate>
      ${cx ? '' : '<label class="cp-champ"><span>Prénom</span><input name="prenom" autocomplete="given-name" placeholder="Séraphim"></label>'}
      <label class="cp-champ"><span>E-mail</span><input name="email" type="email" autocomplete="email" inputmode="email" placeholder="nom@exemple.fr"></label>
      <label class="cp-champ"><span>Mot de passe</span><input name="mdp" type="password" autocomplete="${cx ? 'current-password' : 'new-password'}" placeholder="${cx ? '' : '8 caractères minimum'}"></label>
      <p class="cp-erreur" hidden></p>
      <button class="cp-btn cp-plein" type="submit"><span>${cx ? 'Se connecter' : 'Créer mon compte'}</span></button></form>
    <p class="cp-legal">Démo : aucune donnée n’est envoyée, le mot de passe n’est pas gardé.</p>`;
  const cpDeja = etat.compte ? `<div class="onb-connecte">${avatarCompte()}<span><b>${esc(etat.compte.prenom)}</b><small>${etat.compte.via === 'apple' ? 'Compte Apple' : etat.compte.via === 'google' ? 'Compte Google' : esc(etat.compte.email || 'Compte Doxologie')}</small></span><i class="onb-coche">${onbCoche}</i></div>` : '';
  const E = {
    1: mode ? [cx ? 'Bon' : 'Vos', cx ? 'retour' : 'informations', cx ? 'Retrouvez vos favoris, vos notes et vos réglages.' : 'Votre compte est gratuit. Il garde tout ce qui compte pour vous, d’un appareil à l’autre.', cpForm, '']
      : etat.compte ? ['Votre', 'compte', 'Vous êtes connecté. Vos choix seront enregistrés sur votre compte.', cpDeja, '']
      : ['Votre', 'compte', 'Gratuit. Gardez vos saints, vos versets, vos notes et vos réglages d’un appareil à l’autre.', cpBoutons, ''],
    2: ['Votre', 'confession', 'Pour vous proposer les contenus les plus adaptés à votre chemin.',
      [['orthodoxe', 'Orthodoxe', 'Baptisé(e) dans l’Église orthodoxe'], ['catechumene', 'Catéchumène', 'En chemin vers le baptême'], ['observateur', 'Observateur', 'Je découvre l’orthodoxie']].map(([v, t, st]) => opt(v, t, st, lire('confession', ''))).join(''), ''],
    3: ['Votre', 'église', 'Retrouvez ses offices, ses horaires et ses annonces.',
      D.PAROISSES.map(p => opt(p.nom, p.nom, p.adresse.split(' · ')[0], etat.paroisse, p.image)).join(''), `<button class="onb-lien" data-onb-v="" data-onb-aucun>Je n’ai pas d’église</button>`],
    4: ['Votre', 'saint patron', 'Nous vous rappellerons le jour de sa fête et vous ferons découvrir sa vie.',
      PATRONS_PROPOSES.map(([v, t, st, im]) => opt(v, t, st, patronActuel(), im)).join(''), `<button class="onb-lien" data-onb-v="" data-onb-aucun>Je n’en ai pas</button>`],
    5: ['Votre', 'calendrier', 'Il fixe les dates des fêtes, des saints et des jeûnes.',
      [['revise', 'Julien révisé', 'Nouveau calendrier · Nativité le 25 décembre'], ['julien', 'Julien', 'Ancien calendrier · Nativité le 7 janvier']].map(([v, t, st]) => opt(v, t, st, etat.calendrier)).join(''),
      `<p class="onb-note">${sv(onbIco.info, 18)}<span>Pâques est fêtée le même jour dans les deux calendriers. Vous pourrez changer ce choix dans les Réglages.</span></p>`],
    6: ['Vos', 'notifications', 'Un rappel discret pour le saint du jour, les lectures et les prières, à l’heure que vous choisissez.',
      `<div class="onb-notifs"><div class="onb-notif"><img src="v/icones-app/icone-notif.png" alt=""><span><small>Doxologie · 6 h 00</small><b>Saint du jour</b>Découvrez la vie du saint fêté aujourd’hui.</span></div>
       <div class="onb-notif"><img src="v/icones-app/icone-notif.png" alt=""><span><small>Doxologie · 18 h 00</small><b>Prières du soir</b>« Que ma prière monte devant toi comme l’encens »</span></div></div>`, '']
  }[k];
  /* une image en tête de chaque étape, comme dans « Nouveautés » */
  const HERO = { 1: ['v/nicon-mosaique.jpg', '50% 24%'], 2: ['v/fetes/theophanie.jpg', '50% 30%'], 3: ['v/p-nevsky.jpg', '50% 40%'], 4: ['v/irenee-grec.jpg', '50% 22%'], 5: ['v/cal-coupole2.jpg', '50% 45%'], 6: ['v/notre-pere.jpg', '50% 30%'] }[k];
  const dernier = k === BV_N, invite = k === 1 && !mode && !etat.compte;
  onbOuvrir(`<div class="onb-page a-hero">
    <div class="onb-hero"><img src="${HERO[0]}" alt="" style="object-position:${HERO[1]}"></div>
    <div class="onb-tete">${k > 1 || mode ? `<button class="onb-retour" data-onb="retour" aria-label="Retour">${sv('<path d="M15 5l-7 7 7 7"/>', 20)}</button>` : '<span></span>'}<span class="onb-etape">Étape ${k} sur ${BV_N}</span>${k === 1 ? '<span></span>' : `<button class="onb-passer" data-onb="${dernier ? 'fin' : 'suite'}">Passer</button>`}</div>
    <div class="onb-barre"><i style="width:${(k - 1) * 100 / BV_N}%"></i></div>
    <div class="onb-anim onb-corps">
      <h1 class="onb-t">${E[0] ? E[0] + '<em>' + E[1] + '</em>' : E[1]}</h1>
      <p class="onb-p">${E[2]}</p>
      <div class="onb-choix">${E[3]}</div>${E[4]}
    </div>
    <div class="onb-pied">${dernier ? `<button class="onb-cta" data-onb="notifs">Activer les notifications</button><button class="onb-lien" data-onb="fin">Plus tard</button>`
      : invite ? `<button class="onb-cta onb-cta2" data-onb="invite">Continuer en invité</button><p class="onb-invite">Sans compte, vos réglages restent sur cet appareil. Vous pourrez en créer un à tout moment dans les Réglages.</p>`
      : mode ? '' : `<button class="onb-cta" data-onb="suite">Continuer${onbFl}</button>`}</div>
  </div>`, 'onb-bv', o => {
    const b = $('.onb-barre i', o); if (b && !mode) setTimeout(() => b.style.width = k * 100 / BV_N + '%', 120);
    const form = $('.onb-form', o);
    if (form) form.onsubmit = e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form)), err = $('.cp-erreur', o);
      const faute = !cx && !d.prenom.trim() ? 'Indiquez votre prénom.' : !/^\S+@\S+\.\S+$/.test(d.email) ? 'Cette adresse e-mail ne semble pas valide.' : (d.mdp || '').length < (cx ? 1 : 8) ? (cx ? 'Indiquez votre mot de passe.' : 'Le mot de passe doit faire au moins 8 caractères.') : '';
      if (faute) { err.textContent = faute; err.hidden = false; err.classList.remove('secoue'); void err.offsetWidth; err.classList.add('secoue'); return; }
      const pr = cx ? (d.email.split('@')[0].split(/[._-]/)[0] || 'Ami') : d.prenom.trim();
      bienvenueCompte({ prenom: pr[0].toUpperCase() + pr.slice(1), email: d.email.trim(), via: 'email' }, cx);
    };
  });
}
/* compte créé (ou retrouvé) pendant l'accueil : on garde le saint patron déjà choisi, puis on passe à l'étape suivante */
function bienvenueCompte(c, connexion) {
  etat.compte = { prenom: c.prenom, email: c.email, patron: lire('patron', ''), via: c.via }; ecrire('compte', etat.compte);
  dire(connexion ? 'Bon retour, ' + c.prenom : 'Compte créé · bienvenue, ' + c.prenom);
  bienvenue(2);
}
function bienvenueChoix(v) {
  const k = BV.k;
  if (k === 2) ecrire('confession', v);
  if (k === 3) { etat.paroisse = v || null; ecrire('paroisse', etat.paroisse); }
  if (k === 4) { if (etat.compte) { etat.compte.patron = v; ecrire('compte', etat.compte); } else ecrire('patron', v); }
  if (k === 5 && v) { etat.calendrier = v; ecrire('calendrier', v); }
}
function bienvenueFin() {
  ecrire('bienvenue', true); ecrire('nouv', NOUV_VERSION);   /* nouvel utilisateur : les nouveautés n'ont pas lieu d'être */
  onbFermer(() => { if (route.nom === 'aujourdhui') rendre(); if (!lire('tuto', false) && route.nom === 'aujourdhui') setTimeout(lancerTuto, 500); });
}

/* Nouveautés : 5 écrans qu'on fait glisser */
const NOUV = [
  { img: 'v/bienvenue-martin.jpg?2', pos: '50% 3%', eb: 'Nouvelle version', t1: 'Doxologie', t2: 'se renouvelle', p: 'Une application repensée pour prier, lire et suivre l’année liturgique, chaque jour.',
    it: [['theme', 'Un nouveau visage', 'Plus claire, plus légère, avec les modes sombre et noir'], ['livre', 'La Bible repensée', 'Tous les livres, illustrés d’icônes'], ['saint', 'Les saints de nos terres', 'Leurs vies, leurs fêtes, leurs reliques']] },
  { img: 'v/jean-manuscrit.jpg', pos: '50% 40%', eb: 'Lire', t1: 'La Bible', t2: 'repensée', p: 'Tous les livres, classés comme dans l’Église et illustrés d’icônes, dans un nouveau design.',
    it: [['marque', 'Reprendre où vous en étiez', 'Le chapitre en cours, toujours en haut'], ['croix', 'Grec, slavon, latin', 'Sous chaque verset, à côté du français'], ['coeur', 'Signets, notes, surlignage', 'Gardez les versets qui vous parlent']] },
  { img: 'v/notre-pere.jpg', pos: '50% 35%', eb: 'Prier', t1: 'Prier', t2: 'au fil du jour', p: 'Une règle de prière simple, qui vous accompagne à chaque heure.',
    it: [['soleil', 'Matin et soir', 'La prière proposée à l’heure que vous choisissez'], ['table', 'À table', 'Avant et après le repas'], ['lune', 'Et bien d’autres', 'Pour la route, le Credo, le psaume 50…']] },
  { img: 'v/gaules-carte.jpg', pos: '72% 24%', eb: 'Saints', t1: 'Les saints', t2: 'de nos terres', p: 'La collection des saints occidentaux, ceux qui ont prié sur notre sol.',
    it: [['saint', 'Leurs vies', 'Racontées simplement, à lire en quelques minutes'], ['plan', 'Leur fête au calendrier', 'Chaque jour, les saints fêtés par l’Église'], ['carte', 'Églises et reliques', 'Où les vénérer, près de chez vous']] },
  { img: 'v/david.jpg', pos: '50% 18%', eb: 'Et aussi', t1: 'Encore plus', t2: 'simple', p: 'De petits gestes pour aller plus vite, partout dans l’application.',
    it: [['loupe', 'Tirez l’accueil vers le bas', 'La recherche s’ouvre en un instant'], ['cloche', 'Notifications à votre heure', 'Matin, soir, jeûnes et fêtes'], ['video', 'Radio et vidéos', 'Les chants et l’enseignement de l’Église']] }
];
function nouveautes() {
  const o = onbOuvrir(`<div class="onb-nv">
    <button class="onb-passer nv-passer" data-onb="nv-fin">Passer</button>
    <div class="nv-piste">${NOUV.map((n, i) => `<section class="nv-s" data-i="${i}">
      <div class="nv-img"><img src="${n.img}" alt="" style="object-position:${n.pos}"></div>
      <p class="nv-eb">${n.eb}</p><h1 class="onb-t">${n.t1}<em>${n.t2}</em></h1><p class="onb-p">${n.p}</p>
      <div class="nv-items">${n.it.map(([ic, t, st]) => `<div class="nv-it"><span class="nv-ic">${sv(onbIco[ic], 20)}</span><span><b>${t}</b><small>${st}</small></span></div>`).join('')}</div>
    </section>`).join('')}</div>
    <div class="nv-bas"><div class="nv-pts">${NOUV.map((_, i) => `<i${i ? '' : ' class="on"'}></i>`).join('')}</div><button class="onb-cta" data-onb="nv-suite">Suivant${onbFl}</button></div>
  </div>`, 'onb-nouv');
  const piste = $('.nv-piste', o), pts = $$('.nv-pts i', o), cta = $('[data-onb="nv-suite"]', o);
  const maj = () => { const i = Math.round(piste.scrollLeft / piste.clientWidth); pts.forEach((p, k) => p.classList.toggle('on', k === i)); cta.innerHTML = i === NOUV.length - 1 ? 'C’est parti' : 'Suivant' + onbFl; o.dataset.i = i; };
  piste.addEventListener('scroll', () => requestAnimationFrame(maj), { passive: true });
}
function nouveautesFin() { ecrire('nouv', NOUV_VERSION); onbFermer(); }

document.addEventListener('click', e => {
  const o = e.target.closest('#onb'); if (!o) return;
  const v = e.target.closest('[data-onb-v]');
  if (v) { $$('[data-onb-v]', o).forEach(b => b.setAttribute('aria-pressed', b === v && !v.hasAttribute('data-onb-aucun'))); bienvenueChoix(v.dataset.onbV); if (v.hasAttribute('data-onb-aucun')) setTimeout(() => bienvenue(Math.min(BV_N, BV.k + 1)), 180); return; }
  const b = e.target.closest('[data-onb]'); if (!b) return;
  const a = b.dataset.onb;
  if (a === 'suite') return BV.k >= BV_N ? bienvenueFin() : bienvenue(BV.k + 1);
  if (a === 'retour') return BV.mode ? bienvenue(1) : bienvenue(Math.max(1, BV.k - 1));
  if (a === 'invite') return bienvenue(2);
  if (a === 'cp-email') return bienvenue(1, 'email');
  if (a === 'cp-connexion') return bienvenue(1, 'connexion');
  /* Apple et Google : dans l'app réelle, la feuille du système ; ici on simule un compte */
  if (a === 'cp-apple' || a === 'cp-google') return bienvenueCompte({ prenom: 'Séraphim', email: a === 'cp-apple' ? 'Masqué par Apple' : 'Compte Google', via: a.slice(3) });
  if (a === 'fin') return bienvenueFin();
  if (a === 'notifs') { ['matin', 'soir', 'fetes', 'annonces'].forEach(k => etat.notifs[k] = true); ecrire('notifs', etat.notifs); dire('Notifications activées'); return bienvenueFin(); }
  if (a === 'nv-fin') return nouveautesFin();
  if (a === 'nv-suite') { const p = $('.nv-piste', o), i = Math.round(p.scrollLeft / p.clientWidth); if (i >= NOUV.length - 1) return nouveautesFin(); if (o.dataset.transit) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return p.scrollTo({ left: (i + 1) * p.clientWidth });
    o.dataset.transit = 1; o.classList.add('nv-fondu');
    setTimeout(() => {
      p.style.scrollSnapType = 'none'; p.scrollLeft = (i + 1) * p.clientWidth; p.style.scrollSnapType = '';
      const sec = $$('.nv-s', o)[i + 1]; sec?.classList.remove('nv-entre'); void sec?.offsetWidth; sec?.classList.add('nv-entre');
      o.classList.remove('nv-fondu'); delete o.dataset.transit;
    }, 320); }
});
/* à l'ouverture : « Bienvenue » la toute première fois, sinon « Nouveautés » une fois par version, quand le logo a fini son envol */
{
  let essais = 0;
  const att = setInterval(() => {
    const l = document.getElementById('lancement');
    if ((!l || l.classList.contains('part')) && !$('#fe') && !$('#onb') && route.nom === 'aujourdhui') {
      clearInterval(att);
      setTimeout(() => { if ($('#onb') || $('#tuto')) return; if (!lire('bienvenue', false)) bienvenue(0); else if (lire('nouv', '') !== NOUV_VERSION) nouveautes(); }, 900);
    }
    if (++essais > 60) clearInterval(att);
  }, 300);
}
/* première ouverture : la visite commence quand l'animation du logo est terminée */
if (!lire('tuto', false)) {
  let essais = 0;
  const attendre = setInterval(() => {
    const l = document.getElementById('lancement');
    if ((!l || getComputedStyle(l).opacity === '0' || l.style.display === 'none') && !$('#fe') && !$('#onb') && lire('bienvenue', false)) { clearInterval(attendre); if (route.nom === 'aujourdhui' && !$('#tuto')) setTimeout(lancerTuto, 500); }
    if (++essais > 60) clearInterval(attendre);
  }, 400);
}


/* ---------- pression : les blocs (cartes de l'accueil, des prières…) s'enfoncent un peu sous le doigt ---------- */
(() => {
  /* retour haptique : vibreur sur Android ; sur iPhone (iOS 18+), petit « tic » via un interrupteur caché */
  const sw = document.createElement('label'); sw.setAttribute('aria-hidden', 'true');
  sw.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;pointer-events:none';
  sw.innerHTML = '<input type="checkbox" switch tabindex="-1">'; document.body.appendChild(sw);
  const tic = () => { try { if (navigator.vibrate) navigator.vibrate(8); else sw.click(); } catch (e) {} };
  /* retour haptique quand on active ou désactive un réglage (interrupteurs, choix des sélecteurs, menus déroulants, heure) */
  document.addEventListener('click', e => { if (e.target.closest('.inter, [role="switch"], .seg button, .seg [role="radio"]')) tic(); }, true);
  /* Bible, verset choisi : retour haptique pour copier, mettre en signet, écrire une note, partager */
  document.addEventListener('click', e => { if (e.target.closest('[data-act="copier-verset"], [data-act="signet"], [data-act="note"], [data-act="partager"]')) tic(); }, true);
  document.addEventListener('change', e => { if (e.target.matches('select, input[type="time"]')) tic(); }, true);
  let el = null, x0 = 0, y0 = 0, t0 = 0, anim = null;
  const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let k = .965;
  const enfoncer = b => { if (reduit) return; anim = b.animate([{ transform: 'scale(1)', filter: 'brightness(1)' }, { transform: `scale(${k})`, filter: 'brightness(.94)' }], { duration: 120, easing: 'ease-out', fill: 'forwards' }); };
  const relever = (b, a, k) => { if (!a) return; const d = Math.max(0, 110 - (performance.now() - t0));
    setTimeout(() => { a.cancel(); b.animate([{ transform: `scale(${k})`, filter: 'brightness(.94)' }, { transform: 'scale(1)', filter: 'brightness(1)' }], { duration: 380, easing: 'cubic-bezier(.2,1.6,.4,1)' }); }, d); };
  const lacher = () => { if (!el) return; relever(el, anim, k); el = null; anim = null; };
  /* Bible : tous les boutons (barre du haut, menu du verset, commentaires, fenêtres) s'enfoncent un peu, avec un petit retour haptique */
  const surBible = b => (PAGES[route.nom] || {}).onglet === 'bible' && b.closest('#defile, #surcouche, #fe');
  document.addEventListener('pointerdown', e => {
    const b = e.target.closest('button, a, [data-go]'); if (!b) return;
    const bib = surBible(b), r = b.getBoundingClientRect(), petit = r.width < 90 || r.height < 56;
    /* toutes les icônes de l'app (compte, recherche, retour, fermer, onglets, flèches…) rebondissent aussi */
    const icone = b.matches('.ib, .fermer, .retour, .cal-nav, .bib-fl, .logo, .rond-couleur') || !!b.closest('#haut, #onglets, .bib-outils, .bib-bt');
    if (!bib && !icone && (!defile.contains(b) || b.closest('.cal-liste, .cal-cars, .cal-grille') || petit)) return;
    k = petit ? .9 : .965;
    el = b; x0 = e.clientX; y0 = e.clientY; t0 = performance.now(); enfoncer(b);
  }, { passive: true });
  document.addEventListener('pointermove', e => { if (el && Math.hypot(e.clientX - x0, e.clientY - y0) > 8) lacher(); }, { passive: true });
  document.addEventListener('pointerup', () => { if (el) tic(); lacher(); });
  document.addEventListener('pointercancel', lacher);
  document.addEventListener('scroll', lacher, { passive: true, capture: true });
})();

/* ---------- accueil : tirer la page vers le bas depuis le haut et tenir 0,5 s ouvre la recherche ----------
   pendant qu'on tire, la loupe descend au milieu en haut et l'arrière-plan se floute ;
   une fois tirée assez loin, un anneau (blanc en sombre, noir en clair) fait le tour de la loupe en 0,5 s, puis la recherche s'ouvre */
(() => {
  const SEUIL = 80, DUREE = 500;
  const el = document.createElement('div'); el.id = 'tire-rech'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<div class="tr-voile"></div><div class="tr-rond"><svg viewBox="0 0 64 64"><circle class="tr-fond" cx="32" cy="32" r="29"/><circle class="tr-arc" cx="32" cy="32" r="29" pathLength="1" stroke-dasharray="0 1"/></svg><span class="tr-loupe">${I.loupe}</span></div>`;
  app.appendChild(el);
  const arc = el.querySelector('.tr-arc');
  let y0 = null, x0 = 0, sens = '', t0 = 0, raf = 0, p = 0;
  const poser = (tire, k) => { el.style.setProperty('--tire', tire.toFixed(3)); arc.setAttribute('stroke-dasharray', `${k.toFixed(4)} 1`); };
  const fin = () => { y0 = null; sens = ''; t0 = 0; cancelAnimationFrame(raf); raf = 0; el.classList.remove('on', 'pret'); poser(0, 0); };
  const tourne = () => {
    if (!t0) return;
    const k = Math.min(1, (performance.now() - t0) / DUREE); poser(p, k);
    if (k >= 1) { try { navigator.vibrate && navigator.vibrate(10); } catch (e) {} fin(); etat.menu = false; feuilleRecherche(); return; }
    raf = requestAnimationFrame(tourne);
  };
  defile.addEventListener('touchstart', e => {
    const pg = PAGES[route.nom]; if (!pg || ['bible', 'carte'].includes(pg.onglet) || defile.scrollTop > 0 || e.touches.length > 1 || document.querySelector('.feuille, #tuto')) return;
    y0 = e.touches[0].clientY; x0 = e.touches[0].clientX; sens = '';
  }, { passive: true });
  defile.addEventListener('touchmove', e => {
    if (y0 == null) return;
    const dy = e.touches[0].clientY - y0, dx = e.touches[0].clientX - x0;
    /* partout sauf dans la Bible et la carte ; geste horizontal (carrousel, onglets…) : la loupe n'apparaît pas */
    if (!sens) { if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return; sens = Math.abs(dx) > Math.abs(dy) * .8 ? 'h' : 'v'; }
    if (sens === 'h') return fin();
    if (dy <= 0 || defile.scrollTop > 2) { if (dy < -10) fin(); else { el.classList.remove('on'); poser(0, 0); t0 = 0; } return; }
    p = Math.min(1, dy / SEUIL); el.classList.add('on');
    if (p >= 1) { el.classList.add('pret'); if (!t0) { t0 = performance.now(); raf = requestAnimationFrame(tourne); } }
    else { el.classList.remove('pret'); t0 = 0; cancelAnimationFrame(raf); poser(p, 0); }
    if (!t0) poser(p, 0);
  }, { passive: true });
  defile.addEventListener('touchend', fin, { passive: true });
  defile.addEventListener('touchcancel', fin, { passive: true });
})();
})();
