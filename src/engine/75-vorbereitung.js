/* Magus – Regelkern (Teil 7b): Vorbereitung (seit 0.15).
   Die Spieler beginnen ohne Magie (alle drei Stufen 0). Vor dem ersten Zug liegt die Vorbereitung: Die 24 Stufe-1-Karten sind gemischt und abwechselnd verteilt (je 12), noch ist keine Hand gezogen. Die Monsterauslosung (welche sechs Monster, welche drei erscheinen) steht am Anfang und ist schon aufgedeckt.
   Beide Spieler schauen ihre Karten an und legen gleichzeitig und verdeckt Karten verschiedener Farben vor sich, seit 0.15.5 zwei (Regel prepColors; 1 = eine Karte wie bis 0.15.4). Jede dieser Farben beginnt kostenlos auf Stufe 1.
   Erst wenn beide gewählt haben, wird aufgedeckt; die Karten gehen zurück ins Deck, das Deck wird neu gemischt (Nachziehstapel), die Starthände werden gezogen; danach beginnt der erste Zug. Das Würfeln der Monster gehört zur Monsterauslosung in Phase 1 (Oberfläche). Magie kaufen ist weiterhin offen (in den eigenen Zügen, 1, 2, 3 … Gold); die Gratispunkte zählen dabei nicht mit.
   state.prep[pid] = uids der gewählten Karten (null = noch nicht gewählt); Aktion { pid, type: 'prepPick', uids: [..] }, bei nur einer Startfarbe auch { uid }. Die Wahl ist EINE Aktion: So können sich im Mehrspieler die Wahlen beider Geräte nicht ineinanderschieben. Wer zuerst fragt, ist egal: die Reihenfolge der beiden Wahlen ändert nichts am Ergebnis. */
function prepNeed(state) { return Math.max(1, Math.min(2, state.rules.prepColors || 1)); }   // Zahl der Farben, die jeder Spieler wählt
function startPrep(state) {
  state.players.forEach(p => {   // die Starthand geht zurück in den Stapel: gewählt wird aus dem ganzen Deck
    const d = p.deck;
    d.hand.forEach((c, i) => { if (c) { d.draw.push(c); d.hand[i] = null; } });
    state.rng.shuffle(d.draw);
  });
  state.phase = 'prep';
  state.prep = [null, null];
  log(state, prepNeed(state) > 1 ? 'Vorbereitung: Beide Spieler wählen gleichzeitig und verdeckt zwei Karten verschiedener Farben aus ihrem Deck. Beide Farben beginnen kostenlos auf Stufe 1; die Karten gehen danach zurück ins Deck.' : 'Vorbereitung: Beide Spieler wählen gleichzeitig und verdeckt eine Karte aus ihrem Deck. Ihre Farbe wird der erste, kostenlose Magiepunkt; die Karte geht danach zurück ins Deck.');
}
// Karten, aus denen pid wählen kann (das ganze Deck vor dem ersten Ziehen)
function prepChoices(state, pid) { const d = state.players[pid].deck; return [].concat(d.draw, d.discard, d.hand.filter(Boolean)); }
function applyPrep(state, a) {
  if (a.type !== 'prepPick') return fail('In der Vorbereitung wählt man eine Karte.');
  const pid = a.pid;
  if (pid !== 0 && pid !== 1) return fail('Unbekannter Spieler.');
  if (state.prep[pid]) return fail('Du hast schon gewählt.');
  const uids = Array.isArray(a.uids) ? a.uids : [a.uid], need = prepNeed(state);
  if (uids.length !== need) return fail(need > 1 ? 'Wähle zwei Karten verschiedener Farben.' : 'Wähle genau eine Karte.');
  const cs = uids.map(u => prepChoices(state, pid).find(x => x.uid === u));
  if (cs.some(c => !c)) return fail('Diese Karte gibt es in deinem Deck nicht.');
  if (new Set(cs.map(c => c.id[0])).size !== need) return fail('Die Karten müssen verschiedene Farben haben.');
  state.prep[pid] = cs.map(c => c.uid);
  if (state.prep[0] && state.prep[1]) finishPrep(state);
  return { ok: true };
}
function finishPrep(state) {
  const picks = state.players.map((p, pid) => {
    const d = p.deck, els = state.prep[pid].map(uid => {
      const c = d.draw.splice(d.draw.findIndex(x => x.uid === uid), 1)[0];
      d.draw.push(c);
      return c.id[0];
    });
    state.rng.shuffle(d.draw);   // die Karten kehren zurück ins Deck, das neu gemischt als Nachziehstapel liegt
    els.forEach(e => { p.stats.mag[e] = Math.max(p.stats.mag[e], 1); });
    return els;
  });
  state.players.forEach((p, pid) => log(state, p.name + ' wählt ' + picks[pid].map(e => NAMES[e]).join(' und ') + ': ' + (picks[pid].length > 1 ? 'Beide Farben beginnen' : NAMES[picks[pid][0]] + ' beginnt') + ' auf Stufe 1.', pid));
  state.prepPicks = picks;
  state.players.forEach(p => fillHand(state, p.deck));
  state.phase = 'world';
  sample(state);
}
