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
    nummer: 1,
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
    // Kacheln mit  stapel: true  stehen untereinander in einer gemeinsamen Spalte.
    kacheln: [
      { titel: 'Dossier', text: 'Das Heft zum Kapitel', link: 'blaetter/dossier.pdf' },
      { titel: 'Theorie: Lernkarten', blaetter: [
        { text: '1 Brüche verstehen', datei: 'blaetter/lernkarte-1.pdf' },
        { text: '2 Vergleichen und umwandeln', datei: 'blaetter/lernkarte-2.pdf' },
        { text: '3 Rechnen mit Brüchen', datei: 'blaetter/lernkarte-3.pdf' }
      ] },
      { titel: 'Spiele-Links', text: 'Online üben mit Spielen', link: '', stapel: true },
      { titel: 'Prüfungsvorbereitung', text: 'Fit für den Test: üben und Sterne sammeln', link: 'pruefung/fit-fuer-den-test.html', stapel: true }
    ],

    // Einheiten: Niveautest (test) und Niveaublätter. Ohne test erscheint kein Testknopf.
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
    stufe: 1,
    nummer: 8,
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
      { titel: 'Dossier', text: 'Das Heft zum Kapitel', link: 'blaetter/dossier.pdf' },
      { titel: 'Theorie: Lernkarten', blaetter: [
        { text: '1 Termumformung', datei: 'blaetter/lernkarte-1.pdf' },
        { text: '2 x auf beiden Seiten', datei: 'blaetter/lernkarte-2.pdf' },
        { text: '3 Gleichungen aufstellen', datei: 'blaetter/lernkarte-3.pdf' }
      ] },
      { titel: 'Spiele und Simulationen', text: 'Gleichungswaage: Gleichungen auf der Waage lösen', link: 'spiele/gleichungswaage.html', stapel: true },
      { titel: 'Prüfungsvorbereitung', text: 'Übungen vor der Prüfung', link: '', stapel: true }
    ],
    einheiten: [
      { titel: 'Einheit 1: Termumformung', test: 'niveautests/niveautest-1.html', blaetter: niveaus('blaetter/ab1-niveau-#.pdf') },
      { titel: 'Einheit 2: x auf beiden Seiten', test: 'niveautests/niveautest-2.html', blaetter: niveaus('blaetter/ab2-niveau-#.pdf') },
      { titel: 'Einheit 3: Gleichungen selber aufstellen', test: 'niveautests/niveautest-3.html', blaetter: niveaus('blaetter/ab3-niveau-#.pdf') }
    ]
  },
  // Beispiel für ein späteres Kapitel (erscheint grau, bis es fertig ist):
  // { id: '02-terme', nummer: 2, titel: 'Terme', kurz: '…', geplant: true }
];
