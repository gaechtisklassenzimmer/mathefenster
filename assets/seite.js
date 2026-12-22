/*
  Baut Kopf, Fuss und Inhalt der Seiten aus inhalt.js.
  Hier muss für ein neues Kapitel nichts geändert werden.
  Die Seite speichert nichts und lädt nichts von anderen Servern.
*/
(function () {
  const body = document.body;
  const wurzel = body.dataset.wurzel || '';
  const seite = body.dataset.seite;
  const main = document.querySelector('main');

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Kopf und Fuss
  const aktiv = name => (seite === name ? ' aria-current="page"' : '');
  document.body.insertAdjacentHTML('afterbegin', `
    <header class="kopf"><div class="kopf-innen">
      <a class="marke" href="${wurzel}index.html">
        <picture>
          <source srcset="${wurzel}assets/logo/logo-dunkel.svg" media="(prefers-color-scheme: dark)">
          <img src="${wurzel}assets/logo/logo.svg" alt="Mathefenster – zur Startseite" width="1486" height="270">
        </picture>
      </a>
      <nav class="nav" aria-label="Hauptnavigation">
        <a href="${wurzel}index.html"${aktiv('start')}>Kapitel</a>
        <a href="${wurzel}lehrpersonen.html"${aktiv('lehrpersonen')}>Lehrpersonen</a>
      </nav>
    </div></header>`);
  document.body.insertAdjacentHTML('beforeend', `
    <footer class="fuss"><div class="fuss-innen">
      Mathefenster · Mathematik 2. Oberstufe, Kanton Glarus · Ohne Anmeldung, ohne Cookies, es werden keine Daten gespeichert.
    </div></footer>`);

  const chipLinks = liste => liste.map(b =>
    `<a class="chip" href="${esc(b.datei)}" target="_blank" rel="noopener">${esc(b.text)}</a>`).join('');
  const chips = liste => `<div class="chips">${chipLinks(liste)}</div>`;

  // Startseite: Kapitelübersicht
  if (seite === 'start') {
    const ziel = document.getElementById('kapitel-liste');
    ziel.innerHTML = KAPITEL.map(k => {
      const inhalt = `<div class="nummer">Kapitel ${k.nummer}</div><h3>${esc(k.titel)}</h3><p>${esc(k.kurz || '')}</p>` +
        (k.geplant ? '<p class="leer">folgt</p>' : '');
      return k.geplant
        ? `<div class="karte geplant">${inhalt}</div>`
        : `<a class="karte" href="kapitel/${esc(k.id)}/index.html">${inhalt}</a>`;
    }).join('');
  }

  // Kapitelseite
  if (seite === 'kapitel') {
    const k = KAPITEL.find(x => x.id === body.dataset.kapitel);
    if (!k) { main.innerHTML = '<p>Dieses Kapitel ist nicht in inhalt.js eingetragen.</p>'; return; }
    document.title = `Kapitel ${k.nummer}: ${k.titel} – Mathefenster`;

    const einheiten = (k.einheiten || []).map(e => `
      <section class="karte einheit">
        <h3>${esc(e.titel)}</h3>
        <div><a class="knopf" href="${esc(e.test)}">Niveautest starten</a></div>
        <div class="chips"><span class="chip-text">Niveaublätter:</span>${chipLinks(e.blaetter)}</div>
      </section>`).join('');

    const weitere = (k.weitere || []).map(w => `
      <section class="karte"><h3>${esc(w.titel)}</h3>${chips(w.blaetter)}</section>`).join('');

    const links = (k.links || []).length
      ? `<div class="raster">${k.links.map(l => `
          <a class="karte" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">
            <h3>${esc(l.titel)}</h3><p>${esc(l.text || '')}</p></a>`).join('')}</div>`
      : '<p class="leer">Noch keine Links erfasst.</p>';

    const pruefung = (k.pruefung || []).length
      ? `<div class="raster">${k.pruefung.map(p => `
          <section class="karte"><h3>${esc(p.titel)}</h3><a class="knopf" href="${esc(p.test)}">Test starten</a></section>`).join('')}</div>`
      : '<p class="leer">Folgt.</p>';

    main.innerHTML = `
      <p class="pfad"><a href="${wurzel}index.html">← Alle Kapitel</a></p>
      <h1>Kapitel ${k.nummer}: ${esc(k.titel)}</h1>
      <p class="unterzeile">${esc(k.kurz || '')}</p>

      <h2>Lernziele</h2>
      <ul>${(k.ziele || []).map(z => `<li>${esc(z)}</li>`).join('')}</ul>

      <h2>So funktioniert es</h2>
      <ol class="schritte">
        <li>Niveautest der Einheit lösen und auswerten.</li>
        <li>Der Test zeigt ein Niveau von I bis V.</li>
        <li>Das passende Niveaublatt öffnen oder holen und bearbeiten.</li>
      </ol>

      <h2>Niveautests und Niveaublätter</h2>
      ${einheiten}

      <h2>Weitere Blätter</h2>
      <div class="raster">${weitere}</div>

      <h2>Links</h2>
      ${links}

      <h2>Prüfungsvorbereitung</h2>
      ${pruefung}

      <p class="hinweis nicht-drucken" style="margin-top:2em">Hinweise zum Drucken und zum Einsatz im Unterricht:
        <a href="${wurzel}lehrpersonen.html">Seite für Lehrpersonen</a>.</p>`;
  }

  // Lehrpersonenseite: kapitelspezifischer Teil
  if (seite === 'lehrpersonen') {
    const ziel = document.getElementById('kapitel-hinweise');
    ziel.innerHTML = KAPITEL.filter(k => !k.geplant && k.lehrpersonen).map(k => {
      const lp = k.lehrpersonen;
      return `
        <section>
          <h3 style="margin-top:1.4em">Kapitel ${k.nummer}: ${esc(k.titel)}${lp.dauer ? ` <span class="unterzeile">(${esc(lp.dauer)})</span>` : ''}</h3>
          ${lp.ablauf ? `<div class="tabelle-huelle"><table>
            <thead><tr><th>Lektion</th><th>Inhalt</th><th>Material</th></tr></thead>
            <tbody>${lp.ablauf.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
          </table></div>` : ''}
          ${lp.lehrplan ? `<p><strong>Lehrplanbezug</strong></p><ul>${lp.lehrplan.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
          ${lp.stolpersteine ? `<p><strong>Typische Stolpersteine</strong></p><ul>${lp.stolpersteine.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
          <p class="nicht-drucken"><a href="kapitel/${esc(k.id)}/index.html">Zur Kapitelseite</a></p>
        </section>`;
    }).join('');
  }
})();
