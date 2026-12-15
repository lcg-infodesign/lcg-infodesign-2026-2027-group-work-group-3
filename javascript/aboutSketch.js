/* ==================================================
   INDICE DELL'ABOUT: EVIDENZIA LA SEZIONE IN CUI SI TROVA LA LETTURA
   ================================================== */

// Raccoglie tutti i link dell'indice che puntano a una sezione (es. href="#metodo")
let linksIndice = document.querySelectorAll(".about-index a[href^='#']");

// Associa ogni link alla sezione con lo stesso id e salva entrambi
let vociIndice = [];

for (let i = 0; i < linksIndice.length; i++) {
  let sezione = document.getElementById(linksIndice[i].getAttribute("href").slice(1));

  if (sezione) {
    vociIndice.push({ link: linksIndice[i], sezione: sezione });
  }
}

// Sceglie la sezione più in basso tra quelle già arrivate sotto la soglia
function aggiornaIndice() {
  // All'inizio della pagina nessuna sezione ha ancora superato la soglia: parte dalla prima della lista
  let attuale = vociIndice[0] || null;

  for (let i = 0; i < vociIndice.length; i++) {
    // 250 px: la sezione si accende prima di arrivare in cima alla finestra, sotto la topbar
    if (vociIndice[i].sezione.getBoundingClientRect().top <= 250) {
      attuale = vociIndice[i];
    }
  }

  // Accende solo il link della sezione attuale e spegne gli altri
  for (let i = 0; i < vociIndice.length; i++) {
    vociIndice[i].link.classList.toggle("is-current", vociIndice[i] === attuale);
  }
}

// Aggiorna l'indice durante lo scroll, quando cambia l'ancora (link delle i) e al caricamento della pagina
window.addEventListener("scroll", aggiornaIndice);
window.addEventListener("hashchange", aggiornaIndice);
window.addEventListener("load", aggiornaIndice);
aggiornaIndice();

/* ==================================================
   PULSANTE TORNA INDIETRO
   ================================================== */

let pulsanteIndietro = document.getElementById("tornaIndietro");

pulsanteIndietro.addEventListener("click", function (evento) {
  // Blocco il link e uso tornaIndietro() di zFunzioni.js: torna nella cronologia (così riapre la pagina con il satellite
  // o i filtri della homepage) oppure, se la pagina è stata aperta direttamente, porta alla homepage
  evento.preventDefault();
  tornaIndietro();
});
