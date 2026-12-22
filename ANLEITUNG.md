# Anleitung: Website Mathefenster

## Aufbau

| Datei / Ordner | Inhalt |
|---|---|
| `index.html` | Startseite mit allen Kapiteln |
| `lehrpersonen.html` | Hinweise für Lehrpersonen (Ablauf, Drucken, Datenschutz) |
| `inhalt.js` | **Alle Kapitel, Tests, Blätter und Links.** Hier werden Inhalte ergänzt. |
| `kapitel/01-brueche/` | Kapitelseite, `niveautests/` und `blaetter/` (PDF) |
| `assets/` | Layout (`style.css`) und Seitenaufbau (`seite.js`), normalerweise nicht ändern |

Nicht auf der Website: Lösungen, Lösungs-PDFs der Niveautests, Lehrpersonenkommentar als Word-Datei.

## Einmalig: Veröffentlichen mit GitHub Pages (ca. 15 Minuten)

1. Auf github.com ein kostenloses Konto erstellen.
   Auf github.com unter *Settings → Emails* die Optionen «Keep my email addresses private» und
   «Block command line pushes that expose my email» einschalten. So erscheint die
   E-Mail-Adresse nicht im öffentlichen Verlauf.
2. «GitHub Desktop» installieren (desktop.github.com) und mit dem Konto anmelden.
   Unter *File → Options → Git* als E-Mail die Adresse `…@users.noreply.github.com` wählen.
3. In GitHub Desktop: *File → Add local repository* → diesen Ordner `Website` wählen.
   Die Frage «create a repository» bestätigen. Name `mathefenster`.
4. *Publish repository* klicken und **«Keep this code private» ausschalten**
   (GitHub Pages ist im Gratisangebot nur für öffentliche Repositories verfügbar).
5. Auf github.com im Repository: *Settings → Pages* → *Source: Deploy from a branch* →
   Branch `main`, Ordner `/ (root)` → *Save*.
6. Nach 1–2 Minuten ist die Seite erreichbar unter `https://BENUTZERNAME.github.io/mathefenster/`.

Hinweis: In einem öffentlichen Repository sind alle Dateien dieses Ordners für alle einsehbar.
Deshalb gehören keine Lösungen und keine Lehrmittelkopien in diesen Ordner.

## Änderungen veröffentlichen

1. Dateien im Ordner `Website` ändern oder ergänzen.
2. GitHub Desktop öffnen: Unten links eine kurze Beschreibung eingeben → *Commit to main* → *Push origin*.
3. Nach 1–2 Minuten ist die Änderung online.

## Neues Kapitel hinzufügen

1. Ordner `kapitel/01-brueche` kopieren, z. B. als `kapitel/02-terme`.
2. In der kopierten `index.html` die Zeile `data-kapitel="01-brueche"` auf `02-terme` ändern.
3. Alte Tests und PDFs im kopierten Ordner durch die neuen ersetzen.
   Dateinamen am besten klein, ohne Leerzeichen und Umlaute (z. B. `ab1-niveau-iii.pdf`).
4. In `inhalt.js` einen neuen Eintrag nach dem Muster von Kapitel 1 ergänzen.

Ein Kapitel, das noch nicht fertig ist, kann mit `geplant: true` angekündigt werden.

## Knöpfe mit Ziel versehen (Spiele-Links, Prüfungsvorbereitung)

Knöpfe ohne Ziel erscheinen blass mit der Marke «folgt». In `inhalt.js` beim Kapitel
einfach den `link` eintragen, z. B.:

```js
spiele: { titel: 'Spiele-Links', link: 'spiele.html' },
…
{ titel: 'Prüfungsvorbereitung', text: 'Übungstests vor der Prüfung', link: 'pruefung/index.html' }
```

Ein Link kann auf eine Seite im Kapitelordner, ein PDF oder eine externe Adresse (`https://…`) zeigen.
Nur externe Angebote verlinken, die ohne Anmeldung funktionieren.

## Lösungen und Kommentare für Lehrpersonen

Lösungen, Lernziele (Lehrplan) und Kommentare liegen **nicht** im Website-Ordner, sondern
im Nachbarordner `Lehrerbereich` (wird nicht hochgeladen). Online liegen nur verschlüsselte
Kopien im Ordner `lehrer/`.

1. Lösungs-PDF in den Ordner `Lehrerbereich` legen.
2. In `Lehrerbereich\lehrerbereich.json` unter `dateien` einen kurzen Namen eintragen
   (nur Kleinbuchstaben, Ziffern, Bindestriche) und beim Kapitel angeben, wo der Knopf erscheint
   (`kacheln`, `einheiten` mit genau dem Titel aus inhalt.js, oder `kommentar.dokumente`).
   Mit `"seite": 3` öffnet sich das PDF direkt auf Seite 3.
3. `Lehrerbereich\Verschluesseln.ps1` ausführen (Rechtsklick > «Mit PowerShell ausführen»)
   und das Passwort eingeben.
4. In GitHub Desktop Commit und Push origin.

Passwort ändern: Skript mit dem neuen Passwort ausführen, danach Commit und Push.
Das Passwort nie in eine Datei im Website-Ordner schreiben.

## Kapitelbild

Quadratisches Bild als `bild.jpg` in den Kapitelordner legen (ca. 800 × 800 Pixel, unter 300 KB).
Es erscheint auf der Kapitelseite und auf der Startseite im «Fenster».

## Neue Niveautests

Die Tests sind eigenständige HTML-Dateien. Damit keine Lösungen veröffentlicht werden,
dürfen sie kein eingebettetes Lösungs-PDF enthalten. Für den Druck genügt die Schaltfläche «Drucken».
