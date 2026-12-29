/*
  INHALT DER WEBSITE
  ==================
  Hier stehen alle Kapitel. Die Startseite und die Kapitelseiten werden daraus erstellt.

  Neues Kapitel hinzufügen:
  1. Ordner kapitel/01-brueche kopieren, z. B. als kapitel/02-terme
     (in der kopierten index.html die Zeile data-kapitel="02-terme" anpassen).
  2. Tests und PDFs in den neuen Ordner legen.
  3. Unten einen neuen Eintrag nach dem Muster von Kapitel 1 ergänzen.
  Ein Kapitel mit  geplant: true  erscheint auf der Startseite blass und ohne Link.
  Ohne bild zeigt das Fenster auf der Startseite die mintfarbene Mitte des Logos.

  Startseite: stufe (1, 2 oder 3) legt die Reihe «1./2./3. Oberstufe» fest.
  Fehlende Kapitel 1–5 einer Stufe erscheinen automatisch als Platzhalter.
  Das Kapitel mit  aktuell: true  erscheint oben gross.

  Pfade (test, datei, ...) gelten jeweils ab dem Ordner des Kapitels.
*/

// Hilfsfunktion: erzeugt die Liste Niveau I bis V aus einem Dateimuster.
// Beispiel: niveaus('blaetter/ab1-niveau-#.pdf') -> blaetter/ab1-niveau-i.pdf ... -v.pdf
function niveaus(muster) {
  return ['I', 'II', 'III', 'IV', 'V'].map(n => ({ text: n, datei: muster.replace('#', n.toLowerCase()) }));
}

const KAPITEL = [
  {
    id: '01-brueche',
    stufe: 2,
    nummer: 2,
    titel: 'Brüche',
    kurz: 'Erweitern, kürzen, vergleichen, umwandeln und mit Brüchen rechnen.',
    ziele: [
      'Brüche lesen, zeichnen, erweitern und kürzen',
      'Brüche vergleichen und als Dezimalzahl und in Prozent schreiben',
      'Brüche addieren und subtrahieren',
      'Brüche multiplizieren, dividieren und Anteile berechnen'
    ],
    // Quadratisches Kapitelbild (im Kapitelordner). Erscheint auf der Kapitelseite
    // und auf der Startseite im «Fenster».
    bild: 'bild.jpg',
    bildText: 'Zeichnung: Jugendliche verteilen Pizzas an einem Tisch, daneben Kreise und Streifen in Bruchteilen.',

    // Kacheln unter dem Bild. Entweder  link: '…'  (ganze Kachel klickbar)
    // oder  blaetter: [ … ]  (mehrere Knöpfe in der Kachel). link: '' = folgt.
    // gross: true = grosse Kachel links. Kacheln mit gleichem  stapel: 1  (bzw. 2)
    // stehen untereinander in einer gemeinsamen Spalte.
    // symbol (Bild und Farbe): niveau, dossier, theorie, spiele, pruefung
    // Die Lernkarten (Kachel mit symbol: 'theorie') erscheinen auf lernkarten/index.html.
    kacheln: [
      { titel: 'Niveautests', text: 'Zu jeder Einheit ein Test und die passenden Niveaublätter', link: 'niveautests/index.html', gross: true, symbol: 'niveau' },
      { titel: 'Dossier', text: 'Das Heft zum Kapitel', link: 'blaetter/dossier.pdf', stapel: 1, symbol: 'dossier' },
      { titel: 'Theorie: Lernkarten', text: 'Die wichtigsten Regeln und Beispiele zum Nachschlagen', link: 'lernkarten/index.html', blaetter: [
        { text: '1 Brüche verstehen', datei: 'blaetter/lernkarte-1.pdf' },
        { text: '2 Vergleichen und umwandeln', datei: 'blaetter/lernkarte-2.pdf' },
        { text: '3 Rechnen mit Brüchen', datei: 'blaetter/lernkarte-3.pdf' }
      ], stapel: 1, symbol: 'theorie' },
      { titel: 'Spiele-Links', text: 'Online üben mit Spielen', link: '', stapel: 2, symbol: 'spiele' },
      { titel: 'Prüfungsvorbereitung', text: 'Fit für den Test: üben und Sterne sammeln', link: 'pruefung/fit-fuer-den-test.html', stapel: 2, symbol: 'pruefung' }
    ],

    // Einheiten: erscheinen auf der Seite niveautests/index.html (Kachel «Niveautests»).
    // Niveautest (test) und Niveaublätter. Ohne test erscheint kein Testknopf.
    einheiten: [
      { titel: 'Einheit 1: Erweitern und kürzen', test: 'niveautests/niveautest-1.html', blaetter: niveaus('blaetter/ab1-niveau-#.pdf') },
      { titel: 'Einheit 2: Vergleichen und umwandeln', test: 'niveautests/niveautest-2.html', blaetter: niveaus('blaetter/ab2-niveau-#.pdf') },
      { titel: 'Einheit 3: Addieren und subtrahieren', test: 'niveautests/niveautest-3.html', blaetter: niveaus('blaetter/ab3-niveau-#.pdf') },
      { titel: 'Einheit 4: Multiplizieren und dividieren', test: 'niveautests/niveautest-4.html', blaetter: niveaus('blaetter/ab4-niveau-#.pdf') },
      { titel: 'Anwendungsaufgaben', blaetter: niveaus('blaetter/anwendung-niveau-#.pdf') }
    ]
    // Lösungen, Lernziele (Lehrplan) und Kommentar für Lehrpersonen stehen NICHT hier,
    // sondern verschlüsselt: ..\Lehrerbereich\lehrerbereich.json + Verschluesseln.ps1
  },
  {
    id: '08-gleichungen',
    stufe: 2,
    nummer: 1,
    aktuell: true,
    titel: 'Gleichungen',
    kurz: 'Gleichungen mit der Waage verstehen, umformen und selbst aufstellen.',
    ziele: [
      'Gleichungen mit Termumformung lösen',
      'Gleichungen lösen, bei denen x auf beiden Seiten steht',
      'Zu einer Alltagssituation selbst eine Gleichung aufstellen'
    ],
    bild: 'bild.jpg',
    bildText: 'Balkenwaage im Gleichgewicht: links drei Boxen mit x und zwei Kugeln, rechts eine Box mit x und zehn Kugeln, darüber die Gleichung 3x + 2 = x + 10.',
    kacheln: [
      { titel: 'Niveautests', text: 'Zu jeder Einheit ein Test und die passenden Niveaublätter', link: 'niveautests/index.html', gross: true, symbol: 'niveau' },
      { titel: 'Dossier', text: 'Das Heft zum Kapitel', link: 'blaetter/dossier.pdf', stapel: 1, symbol: 'dossier' },
      { titel: 'Theorie: Lernkarten', text: 'Die wichtigsten Regeln und Beispiele zum Nachschlagen', link: 'lernkarten/index.html', blaetter: [
        { text: '1 Termumformung', datei: 'blaetter/lernkarte-1.pdf' },
        { text: '2 x auf beiden Seiten', datei: 'blaetter/lernkarte-2.pdf' },
        { text: '3 Gleichungen aufstellen', datei: 'blaetter/lernkarte-3.pdf' }
      ], stapel: 1, symbol: 'theorie' },
      { titel: 'Spiele und Simulationen', text: 'Waage, Fehlerdetektiv, Eule, Domino und Zeitbombe', link: 'spiele/index.html', stapel: 2, symbol: 'spiele' },
      { titel: 'Prüfungsvorbereitung', text: 'Übungen vor der Prüfung', link: '', stapel: 2, symbol: 'pruefung' }
    ],
    // Seite «Spiele und Simulationen» (spiele/index.html). bild = Vorschau 800 × 500.
    // lp: true = kleiner «LP»-Kleber: wird von der Lehrperson gestartet.
    spiele: [
      { titel: 'Gleichungswaage', text: 'Gleichungen auf die Waage legen und auf beiden Seiten gleich umformen.', link: 'spiele/gleichungswaage.html', bild: 'spiele/vorschau/gleichungswaage.jpg' },
      { titel: 'Fehlerdetektiv', text: 'In jedem Lösungsweg steckt ein Fehler: Finde die falsche Zeile oder den falschen Pfeil.', link: 'spiele/fehlerdetektiv.html', bild: 'spiele/vorschau/fehlerdetektiv.jpg' },
      { titel: 'Situation sucht Gleichung', text: 'Die Eule liest eine Alltagssituation vor: Stelle die Gleichung auf und löse sie.', link: 'spiele/situation-sucht-gleichung.html', bild: 'spiele/vorschau/situation-sucht-gleichung.jpg' },
      { titel: 'Gleichungs-Domino', text: 'Gleichungen lösen und die passenden Steine zu einer Kette legen.', link: 'spiele/domino.html', bild: 'spiele/vorschau/domino.jpg' },
      { titel: 'Zeitbombe', text: 'Klassenchallenge: Mit gelösten Gleichungen vier Codes knacken, bevor die Zeit abläuft.', link: 'spiele/zeitbombe.html', bild: 'spiele/vorschau/zeitbombe.jpg', lp: true }
    ],
    einheiten: [
      { titel: 'Einheit 1: Termumformung', test: 'niveautests/niveautest-1.html', blaetter: niveaus('blaetter/ab1-niveau-#.pdf') },
      { titel: 'Einheit 2: x auf beiden Seiten', test: 'niveautests/niveautest-2.html', blaetter: niveaus('blaetter/ab2-niveau-#.pdf') },
      { titel: 'Einheit 3: Gleichungen selber aufstellen', test: 'niveautests/niveautest-3.html', blaetter: niveaus('blaetter/ab3-niveau-#.pdf') }
    ]
  },

  // ---------- Geplante Kapitel gemäss Jahresplanung 2027/28 ----------
  // Erscheinen auf der Startseite blass mit «folgt» und ohne Link.
  // Wenn ein Kapitel fertig ist: Ordner anlegen, Eintrag oben nach dem Muster
  // von Brüche ausbauen und  geplant: true  entfernen.

  // 1. Oberstufe (Mathefenster 7)
  { id: '7-01-symmetrie', stufe: 1, nummer: 1, titel: 'Symmetrie und Abbildungen', geplant: true },
  { id: '7-02-natuerliche-zahlen', stufe: 1, nummer: 2, titel: 'Rechnen mit natürlichen Zahlen', geplant: true },
  { id: '7-03-winkel', stufe: 1, nummer: 3, titel: 'Winkel und Konstruieren', geplant: true },
  { id: '7-04-groessen', stufe: 1, nummer: 4, titel: 'Grössen umrechnen', geplant: true },
  { id: '7-05-daten-prozente', stufe: 1, nummer: 5, titel: 'Daten und Prozente', geplant: true },
  { id: '7-06-zufall', stufe: 1, nummer: 6, titel: 'Zufall und Wahrscheinlichkeit', geplant: true },
  { id: '7-07-flaechen', stufe: 1, nummer: 7, titel: 'Flächen und Figuren', geplant: true },
  { id: '7-08-negative-zahlen', stufe: 1, nummer: 8, titel: 'Negative Zahlen und Koordinaten', geplant: true },
  { id: '7-09-wuerfel-quader', stufe: 1, nummer: 9, titel: 'Würfel und Quader', geplant: true },
  { id: '7-10-terme', stufe: 1, nummer: 10, titel: 'Variablen und Terme', geplant: true },
  { id: '7-11-gleichungen-waage', stufe: 1, nummer: 11, titel: 'Gleichungen mit der Waage', geplant: true },

  // 2. Oberstufe (Mathefenster 8); Kapitel 1 Gleichungen und 2 Brüche stehen oben
  { id: '8-03-dreisatz', stufe: 2, nummer: 3, titel: 'Dreisatz und Proportionalität', geplant: true },
  { id: '8-04-prozent-massstab', stufe: 2, nummer: 4, titel: 'Prozent und Massstab', geplant: true },
  { id: '8-05-kaufen', stufe: 2, nummer: 5, titel: 'Kaufen und Bezahlen', geplant: true },
  { id: '8-06-graphen', stufe: 2, nummer: 6, titel: 'Graphen und Bewegung', geplant: true },
  { id: '8-07-pythagoras', stufe: 2, nummer: 7, titel: 'Pythagoras', geplant: true },
  { id: '8-08-kreis', stufe: 2, nummer: 8, titel: 'Kreis', geplant: true },
  { id: '8-09-prisma-zylinder', stufe: 2, nummer: 9, titel: 'Prisma und Zylinder', geplant: true },
  { id: '8-10-daten-zufall', stufe: 2, nummer: 10, titel: 'Daten und Zufall', geplant: true },

  // 3. Oberstufe (Mathefenster 9)
  { id: '9-01-repetition', stufe: 3, nummer: 1, titel: 'Start und Repetition', geplant: true },
  { id: '9-02-geld', stufe: 3, nummer: 2, titel: 'Rund ums Geld', geplant: true },
  { id: '9-03-funktionen', stufe: 3, nummer: 3, titel: 'Funktionen und Geraden', geplant: true },
  { id: '9-04-potenzen', stufe: 3, nummer: 4, titel: 'Potenzen und Wurzeln', geplant: true },
  { id: '9-05-gleichungen-formeln', stufe: 3, nummer: 5, titel: 'Gleichungen und Formeln', geplant: true },
  { id: '9-06-aehnlichkeit', stufe: 3, nummer: 6, titel: 'Ähnlichkeit und Streckung', geplant: true },
  { id: '9-07-geometrie', stufe: 3, nummer: 7, titel: 'Geometrie anwenden', geplant: true },
  { id: '9-08-koerper', stufe: 3, nummer: 8, titel: 'Geometrische Körper', geplant: true },
  { id: '9-09-daten-kombinatorik', stufe: 3, nummer: 9, titel: 'Daten und Kombinatorik', geplant: true },
  { id: '9-10-lehre', stufe: 3, nummer: 10, titel: 'Fit für die Lehre', geplant: true },
  { id: '9-11-muster-projekt', stufe: 3, nummer: 11, titel: 'Muster und Projekt', geplant: true }
];
