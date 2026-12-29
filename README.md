# Attimi Preziosi – sito

Sito vetrina del laboratorio orafo di Giovanni Giuffrida, Catania.
Sito statico (HTML, CSS, JavaScript), pubblicato con GitHub Pages.

## File

- `index.html` – la pagina del sito
- `stile.css` – caratteri e versione per telefono
- `sito.js` – galleria con filtri, modulo contatti, mappa
- `privacy.html`, `cookie.html` – informative (bozze da completare)
- `img/` – foto e illustrazioni
- `fonts/` – caratteri ospitati sul sito (licenza SIL OFL, vedi i file OFL)

## Da completare

- Orari di apertura e tempi di risposta in `index.html` (cerca `[ORARI` e `[1–2`)
- Date e campi tra parentesi quadre in `privacy.html` e `cookie.html`
- Servizio di invio del modulo: in `sito.js` imposta `FORM_ENDPOINT`
  (es. l'indirizzo di un modulo Formspree). Finché è vuoto, il modulo apre
  il programma di posta del visitatore con il messaggio già scritto.

## Aggiungere una creazione alla galleria

1. Metti la foto quadrata (circa 1000×1000 px) in `img/`.
2. In `index.html`, nell'elenco `window.PEZZI`, copia un blocco esistente e
   cambia `src`, `cats` (anelli, orecchini, collane, bracciali, pendenti),
   `title`, `desc` e `meta`.
