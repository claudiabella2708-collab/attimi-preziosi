/* Attimi Preziosi: galleria con filtri, modulo contatti, mappa con consenso */
(function () {
  'use strict';

  /* ---------- IMPOSTAZIONI ----------
     FORM_ENDPOINT: indirizzo del servizio che riceve i messaggi del modulo
     (es. "https://formspree.io/f/abcdwxyz"). Finché è vuoto, il modulo apre
     il programma di posta del visitatore con il messaggio già scritto. */
  var FORM_ENDPOINT = '';
  var EMAIL = 'attimipreziosi@yahoo.it';
  var LIMITE = 12;

  /* ---------- Galleria ---------- */
  var pezzi = window.PEZZI || [];
  var categorie = [['tutti', 'Tutti'], ['anelli', 'Anelli'], ['orecchini', 'Orecchini'], ['collane', 'Collane'], ['bracciali', 'Bracciali'], ['pendenti', 'Pendenti e croci']];
  var stato = { cat: 'tutti', tutte: false };
  var filtri = document.getElementById('filtri');
  var galleria = document.getElementById('galleria');
  var altreBox = document.getElementById('altre-box');
  var altre = document.getElementById('altre');
  var vuoto = document.getElementById('vuoto');

  function el(tag, attrs, testo) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (testo) e.textContent = testo;
    return e;
  }

  categorie.forEach(function (c) {
    var b = el('button', { type: 'button', 'class': 'filtro', 'data-cat': c[0], 'aria-pressed': 'false' }, c[1]);
    b.addEventListener('click', function () { stato.cat = c[0]; stato.tutte = false; disegna(); });
    filtri.appendChild(b);
  });
  altre.addEventListener('click', function () {
    stato.tutte = !stato.tutte;
    disegna();
    if (!stato.tutte) document.getElementById('shop').scrollIntoView();
  });

  function scheda(p) {
    var a = el('article', { style: 'display: flex; flex-direction: column; gap: 10px' });
    a.appendChild(el('img', { src: p.src, alt: p.title, loading: 'lazy', width: '1000', height: '1000',
      style: 'display: block; width: 100%; height: auto; aspect-ratio: 1 / 1; object-fit: cover; background: #EFE7DA' }));
    a.appendChild(el('p', { style: 'margin: 6px 0 0; font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: #6B6358' }, p.meta));
    a.appendChild(el('h3', { style: "margin: 0; font-family: 'Cormorant Garamond', serif; font-weight: 500; font-size: 24px; line-height: 1.2" }, p.title));
    a.appendChild(el('p', { style: 'margin: 0; font-size: 14px; line-height: 1.55; color: #4A443C' }, p.desc));
    var link = el('a', { href: '#contatti', style: 'font-size: 14px; font-weight: 600; margin-top: 2px' }, 'Ne vuoi uno simile? →');
    link.addEventListener('click', function () {
      var msg = document.getElementById('msg');
      if (msg && !msg.value) msg.value = 'Mi piace "' + p.title + '": vorrei qualcosa di simile.';
    });
    a.appendChild(link);
    return a;
  }

  function disegna() {
    Array.prototype.forEach.call(filtri.children, function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-cat') === stato.cat ? 'true' : 'false');
    });
    var scelti = pezzi.filter(function (p) { return stato.cat === 'tutti' || p.cats.indexOf(stato.cat) >= 0; });
    var mostrati = stato.tutte ? scelti : scelti.slice(0, LIMITE);
    galleria.textContent = '';
    mostrati.forEach(function (p) { galleria.appendChild(scheda(p)); });
    altreBox.hidden = scelti.length <= LIMITE;
    altre.textContent = stato.tutte ? 'Mostra meno' : 'Mostra tutte le creazioni (' + scelti.length + ')';
    vuoto.hidden = scelti.length > 0;
  }
  disegna();

  /* ---------- Modulo contatti ---------- */
  var modulo = document.getElementById('modulo');
  var tipo = document.getElementById('tipo');
  var msg = document.getElementById('msg');
  var foto = document.getElementById('foto-campo');
  var grazie = document.getElementById('grazie');
  var errore = document.getElementById('errore');
  var suggerimenti = window.SUGGERIMENTI || {};

  tipo.addEventListener('change', function () {
    msg.placeholder = suggerimenti[tipo.value] || '';
    // il caricamento di una foto funziona solo con il servizio di invio attivo
    foto.hidden = !FORM_ENDPOINT || !(tipo.value === 'misura' || tipo.value === 'riparazione');
  });

  modulo.addEventListener('submit', function (e) {
    e.preventDefault();
    errore.hidden = true;
    if (!modulo.checkValidity()) {
      modulo.reportValidity();
      return;
    }
    if (modulo.elements['_gotcha'].value) return; // probabilmente un robot

    if (!FORM_ENDPOINT) {
      var f = modulo.elements;
      var testo = 'Nome: ' + f['nome'].value + '\nEmail: ' + f['email'].value +
        (f['telefono'].value ? '\nTelefono: ' + f['telefono'].value : '') +
        '\nRichiesta: ' + tipo.options[tipo.selectedIndex].text + '\n\n' + f['messaggio'].value;
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Richiesta dal sito: ' + tipo.options[tipo.selectedIndex].text) +
        '&body=' + encodeURIComponent(testo);
      return;
    }

    var bottone = modulo.querySelector('button[type="submit"]');
    bottone.disabled = true;
    fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(modulo), headers: { 'Accept': 'application/json' } })
      .then(function (r) {
        if (!r.ok) throw new Error('invio non riuscito');
        modulo.hidden = true;
        grazie.hidden = false;
        modulo.reset();
      })
      .catch(function () {
        errore.textContent = 'Il messaggio non è partito. Riprova tra poco, oppure chiamaci allo 095 587 2935.';
        errore.hidden = false;
      })
      .then(function () { bottone.disabled = false; });
  });

  document.getElementById('ancora').addEventListener('click', function () {
    grazie.hidden = true;
    modulo.hidden = false;
  });

  /* ---------- Mappa: si carica solo dopo il clic ---------- */
  document.getElementById('mostra-mappa').addEventListener('click', function () {
    var box = document.getElementById('mappa');
    var iframe = el('iframe', {
      src: 'https://www.google.com/maps?q=' + encodeURIComponent('Attimi Preziosi, Via Federico De Roberto 18, Catania') + '&z=17&output=embed',
      title: 'Mappa di Google: Attimi Preziosi, Via Federico De Roberto 18, Catania',
      loading: 'lazy', referrerpolicy: 'no-referrer-when-downgrade', allowfullscreen: ''
    });
    box.textContent = '';
    box.appendChild(iframe);
  });
})();
