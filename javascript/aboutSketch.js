/* ==================================================
   INDICE DELL'ABOUT: EVIDENZIA LA SEZIONE IN CUI SI TROVA LA LETTURA
   ================================================== */

// Raccoglie tutti i link dell'indice che puntano a una sezione (es. href="#metodo")
let linksIndice = document.querySelectorAll(".about-index a[href^='#']");

// Sceglie la sezione più in basso tra quelle già arrivate sotto la soglia
function aggiornaIndice() {
  // All'inizio della pagina nessuna sezione ha ancora superato la soglia: parte dalla prima della lista
  let attuale = linksIndice[0];

  for (let i = 0; i < linksIndice.length; i++) {
    let sezione = document.getElementById(linksIndice[i].getAttribute("href").slice(1));

    // 250 px: la sezione si accende prima di arrivare in cima alla finestra, sotto la topbar
    if (sezione.getBoundingClientRect().top <= 250) {
      attuale = linksIndice[i];
    }
  }

  // Accende solo il link della sezione attuale e spegne gli altri
  for (let i = 0; i < linksIndice.length; i++) {
    linksIndice[i].classList.toggle("is-current", linksIndice[i] == attuale);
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
  // Blocca il link e usa tornaIndietro() nella cronologia (così riapre la pagina con il satellite o i filtri 
  // della homepage) oppure, se la pagina è stata aperta direttamente, porta alla homepage
  evento.preventDefault();
  tornaIndietro();
});
