# Magus – Regelheft

Stand: Version 0.15.5. Dieses Heft enthält nur die geltenden Regeln. Wie es dazu kam, steht in `regelwerk.md`.

## Worum es geht

Zwei Personen bauen Deck und Magie aus, besiegen Monster und treten in bis zu drei Showdowns gegeneinander an. Wer am Ende mehr Siegpunkte hat, gewinnt.

Eine Partie hat drei Abschnitte. In jedem Abschnitt liegen drei Monster aus. Ist das letzte davon besiegt oder verschwunden, folgt sofort der Showdown.

**Elemente:** Wasser schlägt Feuer, Feuer schlägt Erde, Erde schlägt Wasser. Das schlagende Element heißt „überlegen“.

**Karten:** Jede Karte hat ein Element und eine Stufe von 1 bis 3. F2 ist Feuer, Stufe 2; E steht für Erde, W für Wasser.

**Magie:** Jede Karte zählt mit ihrer Stufe, höchstens aber mit deiner Magiestufe in diesem Element. Diese Zahl heißt hier **Kartenwert**. Bei Magie 0 ist die Karte im Kampf nicht spielbar.

## Aufbau

1. **Vorrat:** je Element 8 Karten der Stufe 1, 6 der Stufe 2 und 4 der Stufe 3. Die 24 Karten der Stufe 1 mischen und je 12 austeilen. Das ist dein Startdeck. Der Rest bildet die Bibliothek.
2. **Monster:** drei der sechs Monster der Stufe I auslosen, für jedes einen Plus- und einen Minuswürfel werfen (siehe „Monster“).
3. **Startwerte:** 3 Siegpunkte, 4 HP, 4 Mana, Ausspiellimit 1, 3 Handplätze, Magie 0 in allen Elementen.
4. **Gold:** Jede Person erhält zu Beginn der Abschnitte 1 / 2 / 3 jeweils 5 / 6 / 7 Gold.
5. **Startfarbe:** Beide sehen ihr Deck an und legen gleichzeitig und verdeckt eine Karte vor sich. Aufdecken: Dieses Element beginnt kostenlos auf Magie 1, die beiden anderen auf 0. Die Karte kommt zurück ins Deck. So startet ihr bewusst unterschiedlich. Weitere Farben könnt ihr schon im ersten Zug kaufen.
6. Decks mischen und die Hand ziehen. Auslosen, wer beginnt.

## Weltphase

Ihr seid abwechselnd am Zug. Kaufe zuerst beliebig viel, dann führe **genau eine Aktion** aus. Danach ist die andere Person am Zug.

**Zugbeginn:** Wer an die Reihe kommt, erhält HP und Mana in Höhe des Abschnitts (1, 2 oder 3), höchstens bis zum Maximum.

### Kaufen (keine Aktion)

Der erste Kauf einer Art kostet 1 Gold, der zweite 2, der dritte 3 und so weiter.

| Art | Wirkung | Grenze |
| --- | --- | --- |
| Magie | ein Element +1 Stufe; alle Elemente teilen sich eine Preisreihe | Stufe 3 je Element |
| HP | Maximum +1 | keine |
| Mana | Maximum +1 | zwei Käufe |
| Ausspiellimit | +1 | keine |
| Handplatz | +1 | keine |

Die Startfarbe zählt nicht als Kauf. HP und Mana erhöhen nur das Maximum, nicht den aktuellen Wert.

### Aktionen

- **Nachziehen:** Lege alle Handkarten ab, die du nicht behalten willst, und fülle die Hand auf. Ist der Zugstapel leer, mische die Ablage.
- **Bibliothek:** Nimm eine Karte aus dem Vorrat auf deine Ablage. Karten der Stufe 1 sind kostenlos. Für Stufe 2 oder 3 gibst du Handkarten in den Vorrat zurück:
  - zwei gleiche Karten der Stufe darunter (nur ab Ausspiellimit 2) oder
  - eine Karte der Stufe darunter im überlegenen Element, zum Beispiel W1 für F2.
- **Kampf:** Greife ein ausliegendes Monster an. Die andere Person führt es.

**Zermürbung:** Zählt je Abschnitt die Züge ohne Kampf. Ab dem 21. solchen Zug erhält die andere Person Gold in Höhe des Abschnitts, wenn dein Zug ohne Kampf endet.

## Kampf

Mischt vor und nach jedem Kampf eure Decks und zieht neue Hände. Wer das Monster angreift, beginnt. Im Monsterkampf behaltet ihr eure aktuellen HP und euer Mana.

Seid ihr am Angriffszug, wählt eine Möglichkeit:

- **Angreifen**
- **Nachziehen:** wie in der Weltphase, kostenlos
- **Erholen:** Mana in Höhe des Abschnitts erhalten
- **Passen**

Danach ist die Gegenseite mit ihrem Angriffszug dran. Gespielte Karten kommen auf die Ablage; die Hand füllt sich erst beim Nachziehen.

### Angreifen

Spiele Karten bis zu deinem Ausspiellimit. Jede kostet 1 Mana. Die erste Karte bestimmt die **Primärfarbe**. Der Schaden ist die Summe der Kartenwerte in dieser Farbe. Karten anderer Farben machen keinen Schaden, sondern lösen eine Kombo aus.

### Verteidigen

Wer angegriffen wird, darf Karten bis zum Ausspiellimit spielen oder den Schaden hinnehmen. Die erste Karte muss die Farbe des Angriffs oder das überlegene Element haben. Alle Karten in der Farbe dieser ersten Karte blocken mit ihrem Kartenwert. Karten anderer Farben lösen eine Kombo aus.

Blockkarten im überlegenen Element sind kostenlos. Alle anderen Karten kosten 1 Mana. Nicht geblockter Schaden geht von den HP ab.

### Kampfende

Wer 0 HP hat, verliert sofort. Der Kampf endet, bevor weitere Effekte wirken. Fallen beide im selben Schritt, gibt es keinen Sieger und keine Siegpunkte. Alle Marker, Fallen, Echos und Fluchkarten kommen weg.

**Erschöpfung:** Nach 10 Kampfrunden (20 Angriffszügen) verliert jede Seite am Ende ihres Angriffszugs 1 HP, nach 20 Runden 2 HP und so weiter.

| Ergebnis | Folge für die angreifende Person |
| --- | --- |
| Monster besiegt | +1 Siegpunkt |
| Gegen das Monster verloren | −1 Siegpunkt (nie unter 0), dafür 1 / 2 / 3 Gold je nach Abschnitt; das Monster verschwindet |

Wer das Monster geführt hat, gewinnt und verliert nichts und ist als Nächstes am Zug.

## Kombos

Die **Sekundärfarbe** ist die Farbe der ersten Karte, die nicht die Primärfarbe hat. Bei zwei Farben entsteht eine Kombo, bei drei Farben nur die Ultimate.

**Stufe S:** Addiere je Farbe die Kartenwerte. S ist die kleinste dieser Summen, höchstens 3.

| Primär + Sekundär | Kombo | Wirkung |
| --- | --- | --- |
| Rot + Blau | Hellsicht | Ziehe 3 Karten und lege S davon offen vor dich. Sie sind wie Handkarten spielbar, kosten aber kein Mana. Rest ablegen. |
| Grün + Blau | Schild | Lege S Schildladungen zu dir. Jede fängt 1 nicht geblockten Schaden ab, auch durch Falle, Todesfluch und Erschöpfung. |
| Blau + Rot | Falle | Ziehe 3 Karten, lege eine verdeckt vor dich und den Rest ab. |
| Grün + Rot | Lähmung | Lege 2 × S Fluchkarten auf die Ablage der Gegenseite. |
| Blau + Grün | Heilung | Heile S HP. |
| Rot + Grün | Läuterung | Entferne bis zu S Marker bei dir oder der Gegenseite. Für jeden erhältst du ein Gratis-Nachziehen; entfernte Gratis-Nachziehen zählen dafür nicht. |

| Sekundärfarbe bei drei Farben | Ultimate | Wirkung bis Kampfende |
| --- | --- | --- |
| Rot | Todesfluch | Die Gegenseite verliert S HP am Ende jedes ihrer Angriffszüge. |
| Grün | Meditation | Du heilst S HP am Ende jedes deiner Angriffszüge. |
| Blau | Erleuchtung | Du erhältst S Mana am Ende jedes deiner Angriffszüge. |

- **Falle auslösen:** Trifft dich ein Angriff, decke vor der Verteidigung alle deine Fallen auf. Jede Falle in der Farbe des Angriffs wirft bis zu S Schaden zurück, zusammen höchstens den ganzen Angriff. Der Angriff wird um diesen Betrag kleiner. Danach alle Fallen ablegen.
- **Zeitpunkt in der Verteidigung:** Hellsicht, Lähmung, Läuterung und Ultimates wirken vor dem Schaden. Heilung, Schild und Falle wirken danach, wenn du noch stehst.
- **Ultimates** legen S Marker. Neue Marker wirken noch nicht im laufenden Angriffszug. Marker und Schildladungen sammeln sich an.
- **Fluchkarten** sind nicht spielbar und belegen einen Handplatz. Beim Nachziehen kommen sie aus dem Spiel.
- **Gratis-Nachziehen:** Nutze es, wenn du im Kampf an der Reihe bist, zusätzlich zu deiner Aktion.
- **Echo:** Jeder Angriff hinterlässt bei dir ein Echo in seiner Primärfarbe und ersetzt das alte. Hat deine nächste Kombo oder Ultimate diese Farbe als Sekundärfarbe, steigt S um 1, höchstens auf 3. Das gilt auch in der Verteidigung; Verteidigen selbst hinterlässt kein Echo.

## Showdown

Beide beginnen mit vollen HP, vollem Mana und frisch gemischten Decks. Zuerst greift an, wer weniger Siegpunkte hat; bei Gleichstand, wer weniger Magiestufen und dann wer weniger Gold hat, sonst entscheidet das Los.

Es gelten die Kampfregeln. Die siegreiche Person erhält 1 Siegpunkt, die andere verliert 1 (nie unter 0). Danach sind HP und Mana wieder voll. Wer verloren hat, beginnt den nächsten Abschnitt.

**Spielende:** Das Spiel endet nach dem dritten Showdown oder schon nach einem früheren, wenn jemand mindestens 4 Siegpunkte Vorsprung hat. Bei Gleichstand gewinnt, wer mehr Gold hat. Ist auch das gleich, endet die Partie unentschieden.

## Monster

Je Stufe gibt es sechs Monster: zu jedem Element einen Generalisten und einen Spezialisten. Das **Nebenelement** ist das überlegene Element: Feuer hat Wasser, Erde hat Feuer, Wasser hat Erde.

| Stufe | HP | Mana | Limit | Hand | Magie Haupt / Neben / Dritt |
| --- | --- | --- | --- | --- | --- |
| I | 2 | 4 | 2 | 4 | 2 / 1 / 1 |
| II | 3 | 5 | 3 | 5 | 3 / 2 / 1 |
| III | 5 | 6 | 4 | 5 | 3 / 2 / 1 |

Monsterdecks haben 9 Karten aus einem eigenen Vorrat. H ist das Hauptelement, N das Nebenelement, D das dritte Element.

| Stufe | Generalist | Spezialist |
| --- | --- | --- |
| I | 2× H2, 2× H1, 1× N2, 2× N1, 2× D1 | 4× H2, 1× H1, 1× N2, 2× N1, 1× D1 |
| II | 1× H3, 2× H2, 1× H1, 1× N3, 2× N2, 2× D1 | 2× H3, 2× H1, 1× N3, 2× N2, 2× D1 |
| III | 3× H3, 1× H2, 2× N3, 1× N2, 2× D1 | 4× H3, 1× H1, 2× N3, 2× D1 |

Beide Würfel haben sechs Seiten. Zeigen sie denselben Wert, heben sie sich auf.

| Seite | Pluswürfel | Minuswürfel |
| --- | --- | --- |
| 1 | +1 HP | −1 HP |
| 2 | +1 Mana | −1 Mana |
| 3 | +1 Magie im Nebenelement | −1 Limit |
| 4 | Monster beginnt mit 1 Gratis-Nachziehen | angreifende Person beginnt mit 1 Gratis-Nachziehen |
| 5 | +1 Handkarte (höchstens 5) | −1 Handkarte |
| 6 | keine Wirkung | keine Wirkung |
