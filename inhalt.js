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

    // Knopf unter dem Bild. link: '' = noch ohne Ziel (erscheint als «folgt»).
    spiele: { titel: 'Spiele-Links', link: '' },

    // Die drei Kacheln. Entweder  link: '…'  (ganze Kachel klickbar)
    // oder  blaetter: [ … ]  (mehrere Knöpfe in der Kachel). link: '' = folgt.
    kacheln: [
      { titel: 'Dossier', text: 'Das Heft zum Kapitel', link: 'blaetter/dossier.pdf' },
      { titel: 'Theorie: Lernkarten', blaetter: [
        { text: '1 Brüche verstehen', datei: 'blaetter/lernkarte-1.pdf' },
        { text: '2 Vergleichen und umwandeln', datei: 'blaetter/lernkarte-2.pdf' },
        { text: '3 Rechnen mit Brüchen', datei: 'blaetter/lernkarte-3.pdf' }
      ] },
      { titel: 'Prüfungsvorbereitung', text: 'Übungstests vor der Prüfung', link: '' }
    ],

    // Einheiten: Niveautest (test) und Niveaublätter. Ohne test erscheint kein Testknopf.
    einheiten: [
      { titel: 'Einheit 1: Erweitern und kürzen', test: 'niveautests/niveautest-1.html', blaetter: niveaus('blaetter/ab1-niveau-#.pdf') },
      { titel: 'Einheit 2: Vergleichen und umwandeln', test: 'niveautests/niveautest-2.html', blaetter: niveaus('blaetter/ab2-niveau-#.pdf') },
      { titel: 'Einheit 3: Addieren und subtrahieren', test: 'niveautests/niveautest-3.html', blaetter: niveaus('blaetter/ab3-niveau-#.pdf') },
      { titel: 'Einheit 4: Multiplizieren und dividieren', test: 'niveautests/niveautest-4.html', blaetter: niveaus('blaetter/ab4-niveau-#.pdf') },
      { titel: 'Anwendungsaufgaben', blaetter: niveaus('blaetter/anwendung-niveau-#.pdf') }
    ],
    // Nur für die Seite «Lehrpersonen»
    lehrpersonen: {
      dauer: '4 Wochen, rund 20 Lektionen',
      ablauf: [
        ['1', 'Einstieg im Plenum: Pizzabestellung', 'Dossier, evtl. Papierkreise'],
        ['2–4', 'Einheit 1: Erweitern und kürzen', 'Niveautest 1, Niveaublätter Einheit 1'],
        ['5–7', 'Einheit 2: Vergleichen, Dezimalzahlen, Prozente', 'Niveautest 2, Niveaublätter Einheit 2'],
        ['8–11', 'Einheit 3: Addieren und subtrahieren', 'Niveautest 3, Niveaublätter Einheit 3'],
        ['12–15', 'Einheit 4: Multiplizieren, dividieren, Anteile', 'Niveautest 4, Niveaublätter Einheit 4'],
        ['16–18', 'Anwendungsaufgaben inkl. Kreisdiagramm', 'Niveaublätter Anwendungsaufgaben'],
        ['19', 'Prüfungsvorbereitung', 'Laptop oder Tablet'],
        ['20', 'Prüfung', '']
      ],
      lehrplan: [
        'MA.1.A.3: Brüche kürzen, erweitern, addieren, subtrahieren und multiplizieren (Rechteckmodell)',
        'MA.1.A.1: Brüche, Dezimalzahlen und Prozente in die anderen Schreibweisen übertragen',
        'MA.1.C.1: Summen, Differenzen und Produkte von Brüchen mit Modellen darstellen'
      ],
      stolpersteine: [
        'Beim Addieren werden auch die Nenner addiert. Anker: «Fünftel bleiben Fünftel.»',
        'Beim Erweitern wird addiert statt multipliziert. Prüfen mit dem Rechteckmodell.',
        'Ein grösserer Nenner wird als grösserer Bruch gelesen. Anker: Pizza in 8 oder in 4 Stücke.'
      ]
    }
  },
  // Beispiel für ein späteres Kapitel (erscheint grau, bis es fertig ist):
  // { id: '02-terme', nummer: 2, titel: 'Terme', kurz: '…', geplant: true }
];
