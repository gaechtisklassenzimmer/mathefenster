/*
  Baut Kopf, Fuss und Inhalt der Seiten aus inhalt.js.
  Hier muss für ein neues Kapitel nichts geändert werden.
  Die Seite lädt nichts von anderen Servern.

  Lehrpersonen-Ansicht: Lösungen und Kommentare liegen verschlüsselt im Ordner lehrer/
  (erstellt mit Lehrerbereich\Verschluesseln.ps1). Nach Eingabe des Passworts wird der
  daraus abgeleitete Schlüssel bis zum Schliessen des Tabs im Sitzungsspeicher behalten.
*/
(async function () {
  const body = document.body;
  const wurzel = body.dataset.wurzel || '';
  const seite = body.dataset.seite;
  const main = document.querySelector('main');

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- Verschlüsselung (PBKDF2-SHA256 -> AES-CBC + HMAC-SHA256) ---------- */
  const LEHRER = `${wurzel}lehrer/`;
  const SPEICHER = 'mf-schluessel', ANSICHT = 'mf-ansicht';
  const ausB64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const zuB64 = u => btoa(String.fromCharCode(...u));

  async function schluesselAus(passwort) {
    const info = await (await fetch(LEHRER + 'schluessel.json', { cache: 'no-cache' })).json();
    const basis = await crypto.subtle.importKey('raw', new TextEncoder().encode(passwort), 'PBKDF2', false, ['deriveBits']);
    return new Uint8Array(await crypto.subtle.deriveBits(
      { name: 'PBKDF2', hash: 'SHA-256', salt: ausB64(info.salz), iterations: info.runden }, basis, 512));
  }
  async function entschluesseln(schl, puffer) {
    const u = new Uint8Array(puffer);
    if (u.length < 64) throw new Error('Datei beschädigt');
    const kopf = u.slice(0, u.length - 32), marke = u.slice(u.length - 32);
    const mac = await crypto.subtle.importKey('raw', schl.slice(32), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
    if (!(await crypto.subtle.verify('HMAC', mac, marke, kopf))) throw new Error('Passwort falsch');
    const aes = await crypto.subtle.importKey('raw', schl.slice(0, 32), 'AES-CBC', false, ['decrypt']);
    return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-CBC', iv: kopf.slice(0, 16) }, aes, kopf.slice(16)));
  }
  async function ladeVerschluesselt(name, schl) {
    const r = await fetch(LEHRER + name + '.bin', { cache: 'no-cache' });
    if (!r.ok) throw new Error('Datei fehlt: ' + name);
    return entschluesseln(schl, await r.arrayBuffer());
  }
  const ladeDaten = async schl => JSON.parse(new TextDecoder().decode(await ladeVerschluesselt('daten', schl)));

  // Gespeicherten Schlüssel prüfen (ungültig z. B. nach Passwortwechsel)
  let schluessel = null, lehrer = null;
  try { const s = sessionStorage.getItem(SPEICHER); if (s) schluessel = ausB64(s); } catch (e) { /* Speicher gesperrt */ }
  if (schluessel) {
    try { lehrer = await ladeDaten(schluessel); }
    catch (e) { schluessel = null; try { sessionStorage.removeItem(SPEICHER); } catch (e2) { /* */ } }
  }
  const ansicht = (() => { try { return sessionStorage.getItem(ANSICHT); } catch (e) { return null; } })();
  const lehrerAnsicht = !!lehrer && ansicht !== 'schueler';
  if (!lehrerAnsicht) lehrer = lehrer && seite === 'lehrpersonen' ? lehrer : null;

  /* ---------- Kopf und Fuss ---------- */
  const lehrerAktiv = lehrerAnsicht || seite === 'lehrpersonen';
  document.body.insertAdjacentHTML('afterbegin', `
    <header class="kopf"><div class="kopf-innen">
      <a class="marke" href="${wurzel}index.html">
        <picture>
          <source srcset="${wurzel}assets/logo/logo-dunkel.svg" media="(prefers-color-scheme: dark)">
          <img src="${wurzel}assets/logo/logo.svg" alt="Mathefenster – zur Startseite" width="1206" height="200">
        </picture>
      </a>
      <nav class="nav" aria-label="Hauptnavigation">
        <a href="${wurzel}index.html" data-ansicht="schueler"${lehrerAktiv ? '' : ' class="aktiv"'}${!lehrerAktiv && seite === 'start' ? ' aria-current="page"' : ''}>Schüler</a>
        <a href="${wurzel}lehrpersonen.html" data-ansicht="lehrer"${lehrerAktiv ? ' class="aktiv"' : ''}${seite === 'lehrpersonen' ? ' aria-current="page"' : ''}>Lehrpersonen</a>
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

  const setzeAnsicht = w => { try { sessionStorage.setItem(ANSICHT, w); } catch (e) { /* */ } };
  const sperren = () => { try { sessionStorage.removeItem(SPEICHER); sessionStorage.removeItem(ANSICHT); } catch (e) { /* */ } };

  document.addEventListener('click', ev => {
    const a = ev.target.closest('[data-ansicht]');
    if (a) {
      if (a.dataset.ansicht === 'schueler') setzeAnsicht('schueler');
      else if (schluessel) { ev.preventDefault(); setzeAnsicht('lehrer'); location.href = `${wurzel}index.html`; }
      return;
    }
    if (ev.target.closest('[data-aktion="sperren"]')) { sperren(); location.href = `${wurzel}index.html`; return; }
    const l = ev.target.closest('[data-loesung]');
    if (l) oeffneLoesung(l.dataset.loesung, l.dataset.seite);
  });

  // Entschlüsselte PDFs in einem neuen Tab öffnen
  const geladen = {};
  async function oeffneLoesung(name, pdfSeite) {
    const fenster = window.open('', '_blank');
    if (fenster) fenster.document.write('<p style="font:16px sans-serif;padding:20px">PDF wird geladen …</p>');
    try {
      if (!geladen[name]) geladen[name] = URL.createObjectURL(new Blob([await ladeVerschluesselt(name, schluessel)], { type: 'application/pdf' }));
      const url = geladen[name] + (pdfSeite ? '#page=' + pdfSeite : '');
      if (fenster) fenster.location.href = url; else location.href = url;
    } catch (e) {
      if (fenster) fenster.close();
      alert('Die Datei konnte nicht geladen werden.');
    }
  }

  const chipLinks = liste => liste.map(b =>
    `<a class="chip" href="${esc(b.datei)}" target="_blank" rel="noopener">${esc(b.text)}</a>`).join('');
  const chips = liste => `<div class="chips">${chipLinks(liste)}</div>`;
  const loesungChips = liste => (liste || []).map(b =>
    `<button type="button" class="chip loesung" data-loesung="${esc(b.datei)}"${b.seite ? ` data-seite="${esc(b.seite)}"` : ''}>${esc(b.text)}</button>`).join('');

  // PDFs öffnen in einem neuen Tab, Seiten im selben Tab
  const ziel = url => (/\.pdf$/i.test(url) ? ' target="_blank" rel="noopener"' : '');
  const folgtMarke = '<span class="folgt-marke">folgt</span>';

  const lehrerLeiste = () => lehrerAnsicht ? `
    <div class="lehrer-leiste nicht-drucken">
      <span><strong>Ansicht für Lehrpersonen.</strong> Lösungen sind eingeblendet.</span>
      <span class="lehrer-leiste-knoepfe">
        <a href="${wurzel}lehrpersonen.html">Allgemeine Hinweise</a>
        <button type="button" class="knopf zweit" data-aktion="sperren">Sperren</button>
      </span>
    </div>` : '';

  /*
    «Fenster» im Stil des Logos: zwei Flügel (Türkis/Altrosa links, Koralle/Pfirsich rechts)
    mit + × − ÷ und in der Mitte das quadratische Kapitelbild.
    Ohne Bild zeigt die Mitte das mintfarbene Feld mit «=» wie im Logo.
  */
  function fenster(k, bildUrl, praefix = 'f') {
    const id = praefix + '-' + k.id.replace(/[^a-z0-9-]/gi, '');
    const fluegel = (seite, oben, unten) => {
      const p = seite === 'l' ? 'M80 52 20 20V240L80 208Z' : 'M300 52 360 20V240L300 208Z';
      return `<mask id="${id}-${seite}" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="260">
          <path d="${p}" fill="#fff" stroke="#fff" stroke-width="14" stroke-linejoin="round"/></mask>
        <g mask="url(#${id}-${seite})"><rect x="0" y="0" width="380" height="130" fill="${oben}"/><rect x="0" y="130" width="380" height="130" fill="${unten}"/></g>`;
    };
    const mitte = bildUrl
      ? `<clipPath id="${id}-c"><rect x="90" y="30" width="200" height="200" rx="16"/></clipPath>
         <image href="${esc(bildUrl)}" x="90" y="30" width="200" height="200" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id}-c)"/>`
      : `<rect x="90" y="30" width="200" height="200" rx="16" fill="#85dccb"/>
         <path d="M150 108H230M150 152H230" stroke="#2b3643" stroke-width="18" stroke-linecap="round"/>`;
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

  // Ein Kapitel als Fenster mit Beschriftung (Link, ausser es ist geplant oder ein Platzhalter)
  function fensterKarte(k, praefix, klasse = '') {
    const bild = k.bild && !k.platzhalter ? `kapitel/${k.id}/${k.bild}` : '';
    const titel = k.titel ? `Kapitel ${k.nummer}: ${esc(k.titel)}` : `Kapitel ${k.nummer}`;
    const inhalt = `${fenster(k, bild, praefix)}<span class="fenster-titel">${titel}</span>` +
      (k.geplant || k.platzhalter ? folgtMarke : '');
    return k.geplant || k.platzhalter
      ? `<div class="fenster-karte geplant ${klasse}">${inhalt}</div>`
      : `<a class="fenster-karte ${klasse}" href="kapitel/${esc(k.id)}/index.html">${inhalt}</a>`;
  }

  // Startseite: oben das aktuelle Kapitel gross, darunter je Oberstufe eine Reihe zum Wischen
  if (seite === 'start') {
    main.insertAdjacentHTML('afterbegin', lehrerLeiste());
    const aktuell = KAPITEL.find(k => k.aktuell && !k.geplant);
    if (aktuell) {
      document.getElementById('aktuell').innerHTML = `
        <section class="aktuell" aria-label="Aktuelles Kapitel">
          <p class="aktuell-marke">Aktuelles Kapitel${aktuell.stufe ? ` · ${aktuell.stufe}. Oberstufe` : ''}</p>
          ${fensterKarte(aktuell, 'gross', 'gross')}
        </section>`;
    }

    const PLAETZE = 5;
    document.getElementById('stufen').innerHTML = [1, 2, 3].map(stufe => {
      const eigene = KAPITEL.filter(k => (k.stufe || 2) === stufe);
      const anzahl = Math.max(PLAETZE, ...eigene.map(k => k.nummer));
      const reihe = [];
      for (let n = 1; n <= anzahl; n++) {
        reihe.push(eigene.find(k => k.nummer === n) || { id: `platz-${stufe}-${n}`, nummer: n, platzhalter: true });
      }
      const plan = lehrerAnsicht ? (lehrer.jahresplanung || []).filter(j => j.stufe === stufe) : [];
      return `
        <section class="stufe">
          <div class="stufe-kopf"><h2>${stufe}. Oberstufe</h2>${plan.length ? `<span class="chips nicht-drucken">${loesungChips(plan.map(j => ({ ...j, text: 'Jahresplanung' })))}</span>` : ''}</div>
          <div class="karussell">
            <button type="button" class="pfeil" data-richtung="-1" aria-label="${stufe}. Oberstufe: nach links">‹</button>
            <div class="spur" tabindex="0" aria-label="Kapitel der ${stufe}. Oberstufe">
              ${reihe.map(k => fensterKarte(k, `s${stufe}`)).join('')}
            </div>
            <button type="button" class="pfeil" data-richtung="1" aria-label="${stufe}. Oberstufe: nach rechts">›</button>
          </div>
        </section>`;
    }).join('');

    // Pfeile: um eine Bildschirmbreite weiterschieben; am Rand ausgegraut
    document.querySelectorAll('.karussell').forEach(kar => {
      const spur = kar.querySelector('.spur');
      const [links, rechts] = kar.querySelectorAll('.pfeil');
      const pruefen = () => {
        links.disabled = spur.scrollLeft <= 8;
        rechts.disabled = spur.scrollLeft + spur.clientWidth >= spur.scrollWidth - 8;
      };
      kar.querySelectorAll('.pfeil').forEach(p => p.addEventListener('click', () =>
        spur.scrollBy({ left: Number(p.dataset.richtung) * spur.clientWidth * 0.8, behavior: 'smooth' })));
      spur.addEventListener('scroll', pruefen, { passive: true });
      addEventListener('resize', pruefen);
      pruefen();
    });
  }

  /*
    Abstrakte Symbolbilder für die Kacheln der Kapitelseite (symbol: '…' in inhalt.js).
    Gezeichnet in der Farbe der Kachel (currentColor), Details weiss.
  */
  const SYMBOLE = {
    niveau: { farbe: 'var(--akzent)', svg: `
      <rect x="6" y="84" width="17" height="28" rx="6" opacity=".22"/>
      <rect x="29" y="70" width="17" height="42" rx="6" opacity=".38"/>
      <rect x="52" y="56" width="17" height="56" rx="6" opacity=".55"/>
      <rect x="75" y="42" width="17" height="70" rx="6" opacity=".75"/>
      <rect x="98" y="28" width="17" height="84" rx="6"/>
      <circle cx="30" cy="30" r="20" opacity=".9"/>
      <path d="M21 30.5l6.5 6.5 12-13" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` },
    dossier: { farbe: 'var(--f-1)', svg: `
      <rect x="30" y="14" width="64" height="86" rx="10" opacity=".3" transform="rotate(-10 62 57)"/>
      <path d="M26 22a10 10 0 0 1 10-10h38l20 20v68a10 10 0 0 1-10 10H36a10 10 0 0 1-10-10Z"/>
      <path d="M74 12v14a6 6 0 0 0 6 6h14" fill="#fff" opacity=".45"/>
      <g stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"><path d="M40 52h40M40 66h40M40 80h24"/></g>` },
    theorie: { farbe: 'var(--f-2)', svg: `
      <rect x="22" y="22" width="56" height="76" rx="10" opacity=".25" transform="rotate(-16 50 60)"/>
      <rect x="42" y="22" width="56" height="76" rx="10" opacity=".45" transform="rotate(14 70 60)"/>
      <rect x="32" y="20" width="56" height="78" rx="10"/>
      <circle cx="60" cy="50" r="13" fill="#fff" opacity=".9"/>
      <path d="M52 74h16M55 84h10" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/>` },
    spiele: { farbe: 'var(--f-3)', svg: `
      <circle cx="84" cy="34" r="22" opacity=".35"/>
      <path d="M22 92 46 52l24 40Z" opacity=".55"/>
      <rect x="50" y="52" width="52" height="52" rx="12" transform="rotate(12 76 78)"/>
      <g fill="#fff"><circle cx="66" cy="66" r="5"/><circle cx="78" cy="79" r="5"/><circle cx="90" cy="92" r="5"/></g>` },
    pruefung: { farbe: 'var(--f-4)', svg: `
      <circle cx="58" cy="62" r="46" opacity=".25"/>
      <circle cx="58" cy="62" r="31" opacity=".5"/>
      <circle cx="58" cy="62" r="16"/>
      <path d="M93 13l5.5 11.5L111 26l-9 8.5 2.2 12.5L93 41l-11.2 6 2.2-12.5-9-8.5 12.5-1.5Z"/>` }
  };
  const symbolBild = s => SYMBOLE[s]
    ? `<span class="kachel-symbol" aria-hidden="true"><svg viewBox="0 0 120 120" fill="currentColor">${SYMBOLE[s].svg}</svg></span>` : '';

  // Kapitelseite (Aufbau nach Skizze: Text und Bild oben, darunter die Kacheln)
  if (seite === 'kapitel') {
    const k = KAPITEL.find(x => x.id === body.dataset.kapitel);
    if (!k) { main.innerHTML = '<p>Dieses Kapitel ist nicht in inhalt.js eingetragen.</p>'; return; }
    document.title = `Kapitel ${k.nummer}: ${k.titel} – Mathefenster`;
    const lk = (lehrer && lehrer.kapitel && lehrer.kapitel[k.id]) || {};

    const kachel = c => {
      const sym = SYMBOLE[c.symbol];
      const nurKnoepfe = c.blaetter && !c.link;   // mit link: Blätter erst auf der verlinkten Seite
      const klasse = `kachel${c.gross ? ' gross' : ''}${nurKnoepfe ? ' blaetter' : ''}`;
      const stil = sym ? ` style="--k:${sym.farbe}"` : '';
      const bild = symbolBild(c.symbol);
      const kopf = `<span class="kachel-titel">${esc(c.titel)}</span>`;
      const text = c.text ? `<span class="kachel-text">${esc(c.text)}</span>` : '';
      const loes = loesungChips((lk.kacheln || {})[c.titel]);
      const innen = x => `<span class="kachel-inhalt">${x}</span>${bild}`;
      if (nurKnoepfe) return `<div class="${klasse}"${stil}>${innen(`${kopf}${text}<span class="chips">${chipLinks(c.blaetter)}${loes}</span>`)}</div>`;
      if (c.link && loes) return `<div class="${klasse}"${stil}>${innen(`${kopf}${text}<span class="chips"><a class="chip" href="${esc(c.link)}"${ziel(c.link)}>Öffnen</a>${loes}</span>`)}</div>`;
      if (c.link) return `<a class="${klasse}"${stil} href="${esc(c.link)}"${ziel(c.link)}>${innen(`${kopf}${text}${c.gross ? '<span class="kachel-los">Öffnen →</span>' : ''}`)}</a>`;
      return `<div class="${klasse} folgt"${stil} aria-disabled="true">${innen(`${kopf}${text}${folgtMarke}`)}</div>`;
    };
    // Aufeinanderfolgende Kacheln mit gleichem stapel-Wert (z. B. 1, 2 oder true)
    // teilen sich eine Spalte und stehen untereinander.
    let kacheln = '', stapel = [], gruppe = null;
    const stapelAbschliessen = () => { if (stapel.length) kacheln += `<div class="kachel-stapel">${stapel.join('')}</div>`; stapel = []; gruppe = null; };
    (k.kacheln || []).forEach(c => {
      if (c.stapel) {
        if (c.stapel !== gruppe) stapelAbschliessen();
        gruppe = c.stapel; stapel.push(kachel(c));
      } else { stapelAbschliessen(); kacheln += kachel(c); }
    });
    stapelAbschliessen();

    // Nur in der Lehrpersonen-Ansicht: Lernziele und Kommentar unter den Kacheln
    const km = lk.kommentar;
    const kommentar = !km ? '' : `
      <section class="karte lehrer-kommentar">
        <h2>Für Lehrpersonen${km.dauer ? ` <span class="unterzeile">(${esc(km.dauer)})</span>` : ''}</h2>
        ${km.lernziele ? `<h3>Lernziele und Lehrplanbezug</h3><ul>${km.lernziele.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
        ${km.ablauf ? `<h3>Ablauf</h3><div class="tabelle-huelle"><table>
          <thead><tr><th>Lektion</th><th>Inhalt</th><th>Material</th></tr></thead>
          <tbody>${km.ablauf.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table></div>` : ''}
        ${km.stolpersteine ? `<h3>Typische Stolpersteine</h3><ul>${km.stolpersteine.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
        ${km.dokumente ? `<div class="chips">${loesungChips(km.dokumente)}</div>` : ''}
      </section>`;

    main.innerHTML = `
      ${lehrerLeiste()}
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
        </div>
      </div>

      <div class="kacheln">${kacheln}</div>
      ${kommentar}`;
  }

  // Niveautests eines Kapitels (niveautests/index.html): je Einheit Test, Niveaublätter, Lösungen
  if (seite === 'niveautests') {
    const k = KAPITEL.find(x => x.id === body.dataset.kapitel);
    if (!k) { main.innerHTML = '<p>Dieses Kapitel ist nicht in inhalt.js eingetragen.</p>'; return; }
    document.title = `Niveautests – Kapitel ${k.nummer}: ${k.titel} – Mathefenster`;
    const lk = (lehrer && lehrer.kapitel && lehrer.kapitel[k.id]) || {};
    const pfad = p => '../' + p;   // Pfade in inhalt.js gelten ab dem Kapitelordner
    const einheiten = (k.einheiten || []).map((e, i) => {
      const loes = loesungChips((lk.einheiten || {})[e.titel]);
      return `
      <section class="karte einheit">
        <h2 class="einheit-titel"><span class="einheit-nummer" aria-hidden="true">${e.test ? i + 1 : '+'}</span>${esc(e.titel)}</h2>
        ${e.test ? `<div><a class="knopf" href="${esc(pfad(e.test))}">Niveautest starten</a></div>` : ''}
        <div class="chips"><span class="chip-text">Niveaublätter:</span>${chipLinks((e.blaetter || []).map(b => ({ ...b, datei: pfad(b.datei) })))}</div>
        ${loes ? `<div class="chips nicht-drucken"><span class="chip-text">Lösungen:</span>${loes}</div>` : ''}
      </section>`;
    }).join('');
    main.innerHTML = `
      ${lehrerLeiste()}
      <p class="pfad"><a href="../index.html">← Kapitel ${k.nummer}: ${esc(k.titel)}</a></p>
      <div class="seiten-kopf" style="--k:${SYMBOLE.niveau.farbe}">
        <div>
          <h1>Niveautests</h1>
          <p class="unterzeile">Kapitel ${k.nummer}: ${esc(k.titel)}. Mach den Test zu deiner Einheit. Am Schluss siehst du, welches Niveaublatt zu dir passt.</p>
        </div>
        ${symbolBild('niveau')}
      </div>
      ${einheiten || '<p>Hier folgen bald Niveautests.</p>'}`;
  }

  // Lernkarten eines Kapitels (lernkarten/index.html): die Blätter der Kachel mit symbol: 'theorie'
  if (seite === 'lernkarten') {
    const k = KAPITEL.find(x => x.id === body.dataset.kapitel);
    if (!k) { main.innerHTML = '<p>Dieses Kapitel ist nicht in inhalt.js eingetragen.</p>'; return; }
    const c = (k.kacheln || []).find(x => x.symbol === 'theorie') || {};
    const titel = c.titel || 'Theorie: Lernkarten';
    document.title = `${titel} – Kapitel ${k.nummer}: ${k.titel} – Mathefenster`;
    const lk = (lehrer && lehrer.kapitel && lehrer.kapitel[k.id]) || {};
    const loes = loesungChips((lk.kacheln || {})[titel]);
    const karten = (c.blaetter || []).map((b, i) => {
      const m = String(b.text).match(/^(\d+)\s+(.*)$/);
      return `
        <a class="karte lernkarte" href="${esc('../' + b.datei)}" target="_blank" rel="noopener">
          <span class="einheit-nummer" aria-hidden="true">${m ? m[1] : i + 1}</span>
          <span class="lernkarte-titel">${esc(m ? m[2] : b.text)}<span class="lernkarte-pdf">Lernkarte als PDF öffnen</span></span>
        </a>`;
    }).join('');
    main.innerHTML = `
      ${lehrerLeiste()}
      <p class="pfad"><a href="../index.html">← Kapitel ${k.nummer}: ${esc(k.titel)}</a></p>
      <div class="seiten-kopf" style="--k:${SYMBOLE.theorie.farbe}">
        <div>
          <h1>${esc(titel)}</h1>
          <p class="unterzeile">Kapitel ${k.nummer}: ${esc(k.titel)}. ${esc(c.text || '')}</p>
        </div>
        ${symbolBild('theorie')}
      </div>
      <div class="lernkarten" style="--k:${SYMBOLE.theorie.farbe}">${karten || '<p>Hier folgen bald Lernkarten.</p>'}</div>
      ${loes ? `<div class="chips nicht-drucken"><span class="chip-text">Lösungen:</span>${loes}</div>` : ''}`;
  }

  // Spiele und Simulationen eines Kapitels: Vorschaukarten mit Bild, Titel und einem Satz
  if (seite === 'spiele') {
    const k = KAPITEL.find(x => x.id === body.dataset.kapitel);
    if (!k) { main.innerHTML = '<p>Dieses Kapitel ist nicht in inhalt.js eingetragen.</p>'; return; }
    document.title = `Spiele und Simulationen – Kapitel ${k.nummer}: ${k.titel} – Mathefenster`;
    const lk = (lehrer && lehrer.kapitel && lehrer.kapitel[k.id]) || {};
    const pfad = p => '../' + p;   // Pfade in inhalt.js gelten ab dem Kapitelordner
    const karten = (k.spiele || []).map(s => {
      const loes = loesungChips((lk.spiele || {})[s.titel]);
      return `
        <div class="spiel">
          <a class="spiel-karte" href="${esc(pfad(s.link))}">
            <span class="spiel-bild">
              ${s.bild ? `<img src="${esc(pfad(s.bild))}" alt="" width="800" height="500" loading="lazy">` : ''}
              ${s.lp ? '<span class="lp-kleber" title="Wird von der Lehrperson gestartet">LP</span>' : ''}
            </span>
            <span class="spiel-titel">${esc(s.titel)}${s.lp ? '<span class="nur-vorlesen"> (wird von der Lehrperson gestartet)</span>' : ''}</span>
            <span class="spiel-text">${esc(s.text || '')}</span>
          </a>
          ${loes ? `<div class="chips nicht-drucken">${loes}</div>` : ''}
        </div>`;
    }).join('');
    main.innerHTML = `
      ${lehrerLeiste()}
      <p class="pfad"><a href="../index.html">← Kapitel ${k.nummer}: ${esc(k.titel)}</a></p>
      <h1>Spiele und Simulationen</h1>
      <p class="unterzeile">Kapitel ${k.nummer}: ${esc(k.titel)}</p>
      <div class="spiele-raster">${karten || '<p>Hier folgen bald Spiele.</p>'}</div>`;
  }

  // Passwortformular (#sperre) einrichten; nach Erfolg wird der Schlüssel für die Sitzung gemerkt
  function passwortFormular(beiErfolg) {
    const form = document.querySelector('#sperre form');
    const meldung = document.getElementById('meldung');
    const feld = document.getElementById('passwort');
    if (!window.crypto || !crypto.subtle) {
      meldung.textContent = 'Dieser Browser unterstützt die Entschlüsselung nicht. Bitte einen aktuellen Browser verwenden.';
      form.querySelector('button').disabled = true;
      return;
    }
    form.addEventListener('submit', async ev => {
      ev.preventDefault();
      const knopf = form.querySelector('button');
      knopf.disabled = true; meldung.className = 'meldung'; meldung.textContent = 'Wird geprüft …';
      let schl;
      try {
        schl = await schluesselAus(feld.value);
        await ladeDaten(schl);
      } catch (e) {
        meldung.className = 'meldung fehler';
        meldung.textContent = 'Das Passwort ist nicht korrekt.';
        knopf.disabled = false; feld.select();
        return;
      }
      try { sessionStorage.setItem(SPEICHER, zuB64(schl)); } catch (e) { /* */ }
      setzeAnsicht('lehrer');
      beiErfolg(schl);
    });
  }

  // Zeitbombe: nur nach dem Passwort. Das Spiel ist verschlüsselt und läuft in einem Rahmen über die ganze Seite.
  if (seite === 'zeitbombe') {
    window.mfHerunterladen = async (name, dateiname) => {
      const url = URL.createObjectURL(new Blob([await ladeVerschluesselt(name, schluessel)], { type: 'application/pdf' }));
      const a = document.createElement('a');
      a.href = url; a.download = dateiname; document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    };
    const zeigeSpiel = async schl => {
      schluessel = schl;
      try {
        const html = new TextDecoder().decode(await ladeVerschluesselt('zb-spiel', schl));
        const rahmen = document.createElement('iframe');
        rahmen.className = 'spiel-rahmen'; rahmen.title = 'Zeitbombe'; rahmen.srcdoc = html;
        document.body.classList.add('vollbild');
        main.replaceChildren(rahmen);
        rahmen.addEventListener('load', () => rahmen.focus());
      } catch (e) {
        document.getElementById('meldung').textContent = 'Das Spiel konnte nicht geladen werden.';
      }
    };
    if (schluessel) await zeigeSpiel(schluessel);
    else passwortFormular(zeigeSpiel);
    return;
  }

  // Lehrpersonen: Passwort eingeben, danach allgemeine Hinweise
  if (seite === 'lehrpersonen') {
    const sperre = document.getElementById('sperre');
    const hinweise = document.getElementById('hinweise');
    if (lehrer) {
      sperre.hidden = true; hinweise.hidden = false;
      hinweise.insertAdjacentHTML('afterbegin', `<p class="nicht-drucken"><a href="${wurzel}index.html" data-zur-lehreransicht>← Zur Ansicht für Lehrpersonen</a></p>`);
      hinweise.querySelector('[data-zur-lehreransicht]').addEventListener('click', () => setzeAnsicht('lehrer'));
      const plaene = lehrer.jahresplanung || [];
      if (plaene.length) {
        hinweise.querySelector('h2').insertAdjacentHTML('beforebegin', `
          <h2>Jahresplanung</h2>
          <p>Wochenplanung, Lernziele (Lehrplan) und Material je Oberstufe (PDF).</p>
          <div class="chips">${loesungChips(plaene)}</div>`);
      }
      return;
    }
    passwortFormular(() => { location.href = `${wurzel}index.html`; });
  }
})();
