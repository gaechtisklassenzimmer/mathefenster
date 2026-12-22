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

## Links und Prüfungsvorbereitung ergänzen

In `inhalt.js` beim jeweiligen Kapitel:

```js
links: [
  { titel: 'Name des Angebots', url: 'https://…', text: 'Kurze Beschreibung' }
],
pruefung: [
  { titel: 'Prüfungsvorbereitung 1', test: 'pruefung/test-1.html' }
],
```

Nur Angebote verlinken, die ohne Anmeldung funktionieren.

## Neue Niveautests

Die Tests sind eigenständige HTML-Dateien. Damit keine Lösungen veröffentlicht werden,
dürfen sie kein eingebettetes Lösungs-PDF enthalten. Für den Druck genügt die Schaltfläche «Drucken».
