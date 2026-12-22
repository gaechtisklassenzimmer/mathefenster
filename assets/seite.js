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
          <img src="${wurzel}assets/logo/logo.svg" alt="Mathefenster – zur Startseite" width="1206" height="200">
        </picture>
      </a>
      <nav class="nav" aria-label="Hauptnavigation">
        <a href="${wurzel}index.html"${aktiv('start')}>Kapitel</a>
        <a href="${wurzel}lehrpersonen.html"${aktiv('lehrpersonen')}>Lehrpersonen</a>
      </nav>
    </div></header>`);
  document.body.insertAdjacentHTML('beforeend', `
    <footer class="fuss"><div class="fuss-innen">
      <img class="fuss-logo" src="${wurzel}assets/logo/gaechtis-klassenzimmer.png" alt="Logo Gächti’s Klassenzimmer" width="80" height="80">
      <div>
        <p><strong>Mathefenster</strong></p>
        <p>Erstellt von Herrn Gächter für seine Realschulklasse im Glarnerland.</p>
        <p>Ohne Anmeldung, ohne Cookies, es werden keine Daten gespeichert.</p>
      </div>
    </div></footer>`);

  const chipLinks = liste => liste.map(b =>
    `<a class="chip" href="${esc(b.datei)}" target="_blank" rel="noopener">${esc(b.text)}</a>`).join('');
  const chips = liste => `<div class="chips">${chipLinks(liste)}</div>`;

  // PDFs öffnen in einem neuen Tab, Seiten im selben Tab
  const ziel = url => (/\.pdf$/i.test(url) ? ' target="_blank" rel="noopener"' : '');
  const folgtMarke = '<span class="folgt-marke">folgt</span>';

  /*
    «Fenster» im Stil des Logos: zwei Flügel (Türkis/Altrosa links, Koralle/Pfirsich rechts)
    mit + × − ÷ und in der Mitte das quadratische Kapitelbild.
    Ohne Bild zeigt die Mitte das mintfarbene Feld mit «=» wie im Logo.
  */
  function fenster(k, bildUrl) {
    const id = 'f-' + k.id.replace(/[^a-z0-9-]/gi, '');
    const fluegel = (seite, oben, unten) => {
      const p = seite === 'l' ? 'M80 52 20 20V240L80 208Z' : 'M300 52 360 20V240L300 208Z';
      return `<mask id="${id}-${seite}" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="260">
          <path d="${p}" fill="#fff" stroke="#fff" stroke-width="14" stroke-linejoin="round"/></mask>
        <g mask="url(#${id}-${seite})"><rect x="0" y="0" width="380" height="130" fill="${oben}"/><rect x="0" y="130" width="380" height="130" fill="${unten}"/></g>`;
    };
    const mitte = bildUrl
      ? `<clipPath id="${id}-c"><rect x="92" y="30" width="196" height="200" rx="16"/></clipPath>
         <image href="${esc(bildUrl)}" x="92" y="30" width="196" height="200" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id}-c)"/>`
      : `<rect x="92" y="30" width="196" height="200" rx="16" fill="#85dccb"/>
         <path d="M160 112H220M160 148H220" stroke="#2b3643" stroke-width="14" stroke-linecap="round"/>`;
    return `<svg viewBox="0 0 380 260" role="img" aria-label="${esc(k.bildText || 'Kapitel ' + k.nummer + ': ' + k.titel)}">
        ${fluegel('l', '#41b3a3', '#c38d9e')}${fluegel('r', '#e27d60', '#e8a87c')}
        <g stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none">
          <path d="M37 86H63M50 73V99"/><path d="M40 164 60 184M60 164 40 184"/>
          <path d="M317 86H343"/><path d="M317 174H343"/>
        </g>
        <g fill="#fff"><circle cx="330" cy="160" r="5"/><circle cx="330" cy="188" r="5"/></g>
        ${mitte}
      </svg>`;
  }

  // Startseite: jedes Kapitel als Fenster, darunter die Beschriftung
  if (seite === 'start') {
    const liste = document.getElementById('kapitel-liste');
    liste.innerHTML = KAPITEL.map(k => {
      const bild = k.bild ? `kapitel/${k.id}/${k.bild}` : '';
      const inhalt = `${fenster(k, bild)}<span class="fenster-titel">Kapitel ${k.nummer}: ${esc(k.titel)}</span>` +
        (k.geplant ? folgtMarke : '');
      return k.geplant
        ? `<div class="fenster-karte geplant">${inhalt}</div>`
        : `<a class="fenster-karte" href="kapitel/${esc(k.id)}/index.html">${inhalt}</a>`;
    }).join('');
  }

  // Kapitelseite (Aufbau nach Skizze: Text und Bild oben, drei Kacheln, dann die Einheiten)
  if (seite === 'kapitel') {
    const k = KAPITEL.find(x => x.id === body.dataset.kapitel);
    if (!k) { main.innerHTML = '<p>Dieses Kapitel ist nicht in inhalt.js eingetragen.</p>'; return; }
    document.title = `Kapitel ${k.nummer}: ${k.titel} – Mathefenster`;

    // Knopf unter dem Bild (z. B. Spiele-Links); ohne link als «folgt»
    const sp = k.spiele;
    const spieleKnopf = !sp ? '' : sp.link
      ? `<a class="knopf zweit pille" href="${esc(sp.link)}"${ziel(sp.link)}>${esc(sp.titel)}</a>`
      : `<span class="knopf zweit pille folgt" aria-disabled="true">${esc(sp.titel)} ${folgtMarke}</span>`;

    const kacheln = (k.kacheln || []).map(c => {
      const kopf = `<span class="kachel-titel">${esc(c.titel)}</span>`;
      if (c.blaetter) return `<div class="kachel">${kopf}${chips(c.blaetter)}</div>`;
      if (c.link) return `<a class="kachel" href="${esc(c.link)}"${ziel(c.link)}>${kopf}<span class="kachel-text">${esc(c.text || '')}</span></a>`;
      return `<div class="kachel folgt" aria-disabled="true">${kopf}<span class="kachel-text">${esc(c.text || '')}</span>${folgtMarke}</div>`;
    }).join('');

    const einheiten = (k.einheiten || []).map(e => `
      <section class="karte einheit">
        <h3>${esc(e.titel)}</h3>
        ${e.test ? `<div><a class="knopf" href="${esc(e.test)}">Niveautest starten</a></div>` : ''}
        <div class="chips"><span class="chip-text">Niveaublätter:</span>${chipLinks(e.blaetter)}</div>
      </section>`).join('');

    main.innerHTML = `
      <p class="pfad"><a href="${wurzel}index.html">← Alle Kapitel</a></p>
      <div class="kapitel-kopf">
        <div class="kapitel-text">
          <h1>Kapitel ${k.nummer}: ${esc(k.titel)}</h1>
          <p class="unterzeile">${esc(k.kurz || '')}</p>
          <h2>Lernziele</h2>
          <ul>${(k.ziele || []).map(z => `<li>${esc(z)}</li>`).join('')}</ul>
        </div>
        <div class="kapitel-bild">
          ${k.bild ? `<img src="${esc(k.bild)}" alt="${esc(k.bildText || '')}" width="800" height="800">` : ''}
          <div class="bild-knopf">${spieleKnopf}</div>
        </div>
      </div>

      <div class="kacheln">${kacheln}</div>

      <h2 class="nur-vorlesen">Niveautests und Niveaublätter</h2>
      ${einheiten}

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
