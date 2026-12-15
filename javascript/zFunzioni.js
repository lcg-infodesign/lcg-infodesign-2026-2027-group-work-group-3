/* ==================================================
   FUNZIONI COMUNI
   ================================================== */


// Paesi che rientrano nell'area EUROPA. Li usa areaGeografica().
const paesiEuropei = [
  "Austria", "Belgio", "Bielorussia", "Bulgaria", "Danimarca", "Estonia", "Finlandia", "Francia",
  "Germania", "Grecia", "Italia", "Lituania", "Lussemburgo", "Monaco", "Norvegia", "Paesi Bassi",
  "Polonia", "Regno Unito", "Repubblica Ceca", "Slovenia", "Spagna", "Svezia", "Svizzera", "Ucraina",
  "Ungheria", "ESA", "EUMETSAT", "EADS CASA Espacio",
];


/* ==================================================
   DATI DEL CSV
   ================================================== */

// Traduce un valore del CSV usando una delle tabelle.
function traduci(dizionario, testo) {
  if (dizionario[testo] != undefined) {
    return dizionario[testo];
  }

  let parti = testo.split("/");
  let tradotte = [];

  for (let i = 0; i < parti.length; i++) {
    let parte = parti[i].trim();

    if (dizionario[parte] != undefined) {
      tradotte.push(dizionario[parte]);
    } else {
      tradotte.push(parte);
    }
  }

  return tradotte.join(" / ");
}

// Categoria del punto: una sola categoria resta com'è, più categorie insieme (es. "Governativo / Militare") diventano "Altro / ibridi".
function categoriaUtenti(utenti) {
  if (utenti.includes("/")) {
    return "Altro / ibridi";
  }

  return utenti;
}

// Area geografica in base al paese. Restituisce la posizione in areeGeografiche.
function areaGeografica(paese) {
  // Più paesi insieme o paese "Multinazionale": MULTINAZIONALI.
  if (paese.includes("/") || paese == "Multinazionale" || paese == "Internazionale") {
    return 4;
  }

  if (paese == "USA") {
    return 0;
  }

  if (paesiEuropei.includes(paese)) {
    return 1;
  }

  if (paese == "Cina") {
    return 2;
  }

  if (paese == "Russia") {
    return 3;
  }

  return 5;
}


/* ==================================================
   TESTI E COLORI
   ================================================== */

// Scrive un testo. y è il centro della riga
function scrivi(contenuto, x, y, dimensione, colore, allineamento, carattere) {
  noStroke();
  fill(colore);
  textFont(carattere);
  textSize(dimensione);
  textAlign(allineamento, CENTER);
  text(contenuto, x, y);
}

// Restituisce un colore uguale a quello dato ma più trasparente (trasparenza da 0 a 255).
function conTrasparenza(colore, trasparenza) {
  let c = color(colore);
  c.setAlpha(trasparenza);
  return c;
}

// Scrive un numero con il punto delle migliaia
function formattaMigliaia(numero) {
  return String(numero).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}


/* ==================================================
   NAVIGAZIONE
   ================================================== */

// Torna alla pagina precedente con la cronologia.
// Se la pagina è stata aperta direttamente, porta alla homepage.
function tornaIndietro() {
  if (document.referrer.startsWith(window.location.origin) && window.history.length > 1) {
    window.history.back();
  } else {
    window.location.href = "index.html";
  }
}
