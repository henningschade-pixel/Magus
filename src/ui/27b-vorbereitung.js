/* ---------- Vorbereitung (seit 0.15) ---------- */
// Vor dem ersten Zug wählt jeder Spieler verdeckt zwei Karten verschiedener Farben aus seinem ganzen Deck (Regel prepColors, seit 0.15.5; davor eine); diese Farben beginnen kostenlos auf Stufe 1. Die Karten werden nacheinander gewählt. Die Auswahl liegt als Leiste am unteren Rand (Mausrad blättert durch das Deck), die Monster bleiben sichtbar; der Gegner wählt gleichzeitig.
let prepSel = 0;   // uid der angewählten Karte
let prepFirst = 0;   // uid der ersten Karte, solange die zweite fehlt (nur auf diesem Gerät; gesendet wird die ganze Wahl in einer Aktion)
let prepPos = null;   // Mitte der Kartenreihe (Index, kann zwischen zwei Karten liegen); null = noch nicht gesetzt (nicht < 0 prüfen: beim Linksblättern wird der Wert kurz negativ)
let prepSnap = 0;
let prepWas = false;   // die Vorbereitung lief bis eben
// Die Monster sind zu Beginn schon ausgelost und aufgedeckt; das Würfeln gehört zur Monsterauslosung (Phase 1); nach der Kartenwahl folgen Mischen und Austeilen.
function prepFlow() {
  if (G && G.phase === 'prep') prepWas = true;
  else if (prepWas) { prepWas = false; Intro.start(true); }
}
function prepOverlayHTML() {
  if (!G || G.phase !== 'prep' || G.over || Intro.on || SPEC) { prepSel = prepFirst = 0; return ''; }
  const all = M.prepChoices(G, ME), two = M.prepNeed(G) > 1;
  if (!all.some(c => c.uid === prepFirst)) prepFirst = 0;   // neue Partie
  const picked = all.filter(c => (G.prep[ME] || [prepFirst]).includes(c.uid)), mine = picked.map(c => M.NAMES[c.id[0]]);   // schon gewählte Farben
  if (G.prep[ME]) {
    return '<div class="prepbox"><div class="prephead"><div class="preptitle">Vorbereitung</div><div class="prepsub">Deine Wahl liegt verdeckt' + (mine.length ? ' (' + mine.join(' und ') + ')' : '') + '. Warte auf ' + esc(G.players[OPP].name) + ' …</div></div></div>';
  }
  const cs = all.filter(c => !picked.some(x => x.id[0] === c.id[0]));   // ohne die schon gewählte Farbe; Reihenfolge wie ausgeteilt (gemischt), nicht nach Farbe sortiert
  if (!cs.some(c => c.uid === prepSel)) prepSel = 0;
  const cnt = M.ELEMENTS.filter(e => cs.some(c => c.id[0] === e)).map(e => M.NAMES[e] + ' ' + cs.filter(c => c.id[0] === e).length).join(' · ');
  let h = '<div class="prepbox"><div class="prephead"><div class="preptitle">' + (mine.length ? 'Zweite Magie wählen' : 'Erste Magie wählen') + '</div>' +
    '<div class="prepsub">' + (mine.length ? mine[0] + ' ist gewählt. Lege eine zweite Karte einer anderen Farbe dazu: Auch sie beginnt kostenlos auf Stufe 1.' : two ? 'Wähle nacheinander zwei Karten verschiedener Farben: Beide Farben beginnen kostenlos auf Stufe 1.' : 'Lege eine Karte verdeckt vor dich: Ihre Farbe beginnt kostenlos auf Stufe 1.') + ' Mausrad: Deck durchblättern.</div>' +
    '<div class="prepcnt">' + cnt + '</div>' + (mine.length ? '<button class="btn prepback" data-act="prepback">Zurück</button>' : '') + '<button class="btn primary prepok" data-act="prepok" ' + (prepSel ? '' : 'disabled') + '>' + (prepSel ? 'Verdeckt wählen' : 'Karte antippen') + '</button></div><div class="prepgrid">';
  cs.forEach((c, i) => { h += '<div class="prepcard' + (c.uid === prepSel ? ' on' : '') + '" data-act="prepsel" data-uid="' + c.uid + '"><img src="' + (IMG[c.id] || IMG.back) + '"></div>'; });
  return h + '</div></div>';
}
// Fächer (Kartenwahl der Vorbereitung und Ablagestapel): Die Karte in der Mitte steht vorn, links und rechts davon liegen die übrigen Karten überlappend dahinter.
function fanLayout(g, pos) {
  const cs = [].slice.call(g.querySelectorAll('.prepcard')), n = cs.length; if (!n) return pos;
  pos = Math.max(0, Math.min(n - 1, pos));
  const w = cs[0].offsetWidth || 100, gap = w * 0.38;
  cs.forEach((c, i) => {
    const d = i - pos, a = Math.abs(d), sc = Math.max(.72, 1 - a * .06), x = d * gap + (d === 0 ? 0 : Math.sign(d) * w * .32 * Math.min(1, a));
    c.style.transform = 'translateX(calc(-50% + ' + x.toFixed(1) + 'px)) scale(' + sc.toFixed(3) + ')';
    c.style.zIndex = String(1000 - Math.round(a * 10));
    c.style.filter = a < .5 ? 'none' : 'brightness(' + Math.max(.45, .8 - a * .06).toFixed(2) + ')';
  });
  return pos;
}
function prepLayout() {
  const g = document.querySelector('#prepov .prepgrid'); if (!g) return;
  const n = g.querySelectorAll('.prepcard').length; if (prepPos === null) prepPos = Math.floor((n - 1) / 2);
  prepPos = fanLayout(g, prepPos);
}
function prepScroll(dy) {
  prepPos += dy / 90; prepLayout();
  clearTimeout(prepSnap); prepSnap = setTimeout(() => { prepPos = Math.round(prepPos); prepLayout(); }, 140);
}
// Ablagestapel (Klick auf den eigenen Ablagestapel): dieselbe Fächer-Darstellung, die Karten liegen in der Reihenfolge des Stapels (links die ältesten, rechts die zuletzt abgelegte). Es gibt keine Auswertung des Decks; zählen und vergleichen muss der Spieler selbst.
let discPos = null, discSnap = 0, discWas = false;   // discPos: null = noch nicht gesetzt
function discLayout() {
  const g = document.querySelector('#discov .prepgrid'); if (!g) return;
  const n = g.querySelectorAll('.prepcard').length; if (discPos === null) discPos = n - 1;
  discPos = fanLayout(g, discPos);
}
function discHTML() {
  if (!G || !deckView || G.over || Intro.on || SPEC || G.phase === 'prep') return '';
  const cs = G.players[ME].deck.discard;
  let h = '<div class="prepbox"><div class="prephead"><div class="preptitle">Dein Ablagestapel: ' + cs.length + (cs.length === 1 ? ' Karte' : ' Karten') + '</div>' +
    '<div class="prepsub">' + (cs.length ? 'Mausrad: durchblättern. Links liegen die ältesten, rechts die zuletzt abgelegten Karten. Zum Schließen neben die Leiste klicken.' : 'Der Ablagestapel ist leer. Zum Schließen neben die Leiste klicken.') + '</div></div><div class="prepgrid">';
  cs.forEach(c => { h += '<div class="prepcard" data-uid="' + c.uid + '"><img src="' + (IMG[c.id] || IMG.back) + '"></div>'; });
  return h + '</div></div>';
}
function discRender() {
  const html = discHTML(); let o = document.getElementById('discov');
  if (html && !o) {
    o = document.createElement('div'); o.id = 'discov'; o.className = 'fanov'; stage.appendChild(o);
    o.addEventListener('wheel', e => { if (!o.querySelector('.prepgrid')) return; e.preventDefault(); discPos += (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) / 90; discLayout(); clearTimeout(discSnap); discSnap = setTimeout(() => { discPos = Math.round(discPos); discLayout(); }, 140); }, { passive: false });
  }
  if (o) {
    if (html) { if (!discWas) discPos = null; discWas = true; if (o.dataset.k !== html) { o.innerHTML = html; o.dataset.k = html; } o.style.display = 'flex'; discLayout(); }
    else { o.style.display = 'none'; o.dataset.k = ''; discWas = false; }
  }
}
function prepRender() {
  const html = prepOverlayHTML(); let o = document.getElementById('prepov');
  if (html && !o) {
    o = document.createElement('div'); o.id = 'prepov'; o.className = 'fanov'; stage.appendChild(o);
    o.addEventListener('wheel', e => { if (!o.querySelector('.prepgrid')) return; e.preventDefault(); prepScroll(Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY); }, { passive: false });   // Mausrad blättert durch das Deck
  }
  if (o) { if (html) { if (o.dataset.k !== html) { o.innerHTML = html; o.dataset.k = html; prepLayout(); } o.style.display = 'flex'; } else { o.style.display = 'none'; o.dataset.k = ''; } }
}
function prepClick(d) {
  if (d.act === 'prepsel') { prepSel = +d.uid === prepSel ? 0 : +d.uid; const el = document.querySelector('#prepov .prepcard[data-uid="' + d.uid + '"]'); if (el && el.parentNode) prepPos = [].indexOf.call(el.parentNode.children, el); render(); }
  else if (d.act === 'prepok' && prepSel) { 
    const uids = prepFirst ? [prepFirst, prepSel] : [prepSel]; prepSel = 0; prepPos = null;
    if (uids.length < M.prepNeed(G)) { prepFirst = uids[0]; render(); return; }   // erst die zweite Farbe wählen
    prepFirst = 0; act({ type: 'prepPick', uids });
  } else if (d.act === 'prepback') { prepFirst = prepSel = 0; prepPos = null; render(); }
}
