/* ==================================================
   DATI E VARIABILI GENERALI
   ================================================== */

// Array che contiene tutti i satelliti letti dal CSV.
let satellites = [];
let data;

// Nomi estesi delle orbite, utilizzati nelle etichette e nella scheda satellite.
const ORBIT_NAMES = {
  HEO: "HIGHLY ELLIPTICAL",
  GEO: "GEOSTATIONARY",
  MEO: "MEDIUM EARTH",
  LEO: "LOW EARTH"
};


// Stato della riproduzione automatica della timeline e del trascinamento.
let playTimer = null;
let drag = null;


// Colori usati per distinguere le categorie dei satelliti (gli stessi delle barre del filtro).
const colors = {
  "Commerciale": "#7efb4f",
  "Governativo": "#1435f3",
  "Militare": "#e93382",
  "Civile": "#793bdd",
  "Altro / ibridi": "#75fafb"
};

// Contenitore HTML nel quale viene inserito il canvas di p5.js.
const surface = document.getElementById("orbitSurface");


/* ==================================================
   VARIABILI DEL CANVAS (orbite e punti)
   ================================================== */

// Categorie dei punti, nello stesso ordine delle barre del pannello laterale (stesse chiavi di colors).
const categorieUtenti = ["Commerciale", "Governativo", "Militare", "Civile", "Altro / ibridi"];

// Colori p5 delle categorie: si creano una volta sola dopo il caricamento (vedi setup).
let coloriPunti = {};

// Centro e raggio dell'orbita GEO: si ricalcolano a ogni disegno, così il canvas si adatta alla finestra.
let centroX = 0;
let centroY = 0;
let raggioGeo = 0;

// Inclinazione (in gradi) dell'ellisse tratteggiata dell'orbita HEO.
const inclinazioneHeo = -14;


/* ==================================================
   VARIABILI DELLA TIMELINE
   ================================================== */

const annoMinimo = 1974;
const annoMassimo = 2023;
let annoSelezionato = 2023;

// Elementi della timeline.
const sliderAnni = document.getElementById("yearSlider");
const etichettaAnno = document.getElementById("yearCurrent");
const tacche = document.querySelectorAll(".year-ticks > span");
const bottonePlay = document.getElementById("playButton");


/* ==================================================
   VARIABILI DEI PANNELLI LATERALI 
   ================================================== */

// Elementi dei pannelli 
const contatoreSatelliti = document.getElementById("satelliteCount");
const graficoCategorie = document.getElementById("categoryChart");
const bottoniOrbite = document.getElementById("orbitButtons");
const graficoGeografico = document.getElementById("geoChart");
const elencoPaesi = document.getElementById("countryList");


/* ==================================================
   TRADUZIONE
   ================================================== */

// CATEGORIE "Users" 
let nomiUtenti = {
  'Commercial': 'Commerciale',
  'Government': 'Governativo',
  'Military': 'Militare',
  'Civil': 'Civile',
};

// PURPOSE (a cosa serve il satellite).
let nomiScopo = {
  'Communications': 'Comunicazioni',
  'Earth Observation': 'Osservazione della Terra',
  'Technology Development': 'Sviluppo tecnologico',
  'Navigation/Global Positioning': 'Navigazione / Posizionamento globale',
  'Navigation/Regional Positioning': 'Navigazione / Posizionamento regionale',
  'Space Science': 'Scienze spaziali',
  'Technology Demonstration': 'Dimostrazione tecnologica',
  'Earth Science': 'Scienze della Terra',
  'Surveillance': 'Sorveglianza',
  'Unknown': 'Sconosciuto',
  'Space Observation': 'Osservazione dello spazio',
  'Earth/Space Observation': 'Osservazione della Terra / dello spazio',
  'Meteorological': 'Meteorologia',
  'Maritime Tracking': 'Tracciamento marittimo',
  'Mission Extension Technology': 'Tecnologia di estensione della missione',
  'Educational': 'Didattico',
  'Platform': 'Piattaforma',
  'Satellite Positioning': 'Posizionamento satellitare',
  'Navigation': 'Navigazione',
};

// ORBITE
let nomiClasseOrbita = {
  'LEO': 'LEO',
  'MEO': 'MEO',
  'GEO': 'GEO',
  'Elliptical': 'HEO',
};

// TYPE OF ORBIT
let nomiTipoOrbita = {
  'Non-Polar Inclined': 'Inclinata non polare',
  'Sun-Synchronous': 'Eliosincrona',
  'Polar': 'Polare',
  'Equatorial': 'Equatoriale',
  'Molniya': 'Molniya',
  'Elliptical': 'Ellittica',
  'Deep Highly Eccentric': 'Profonda altamente eccentrica',
  'Retrograde': 'Retrograda',
  'Cislunar': 'Cislunare',
};

// PAESI
let nomiPaesi = {
  'Azerbaijan': 'Azerbaigian',
  'Belarus': 'Bielorussia',
  'Belgium': 'Belgio',
  'Brazil': 'Brasile',
  'Chile': 'Cile',
  'China': 'Cina',
  'Czech Republic': 'Repubblica Ceca',
  'Denmark': 'Danimarca',
  'Egypt': 'Egitto',
  'Ethiopia': 'Etiopia',
  'Finland': 'Finlandia',
  'France': 'Francia',
  'Germany': 'Germania',
  'Greece': 'Grecia',
  'Hungary': 'Ungheria',
  'International': 'Internazionale',
  'Israel': 'Israele',
  'Italy': 'Italia',
  'Japan': 'Giappone',
  'Jordan': 'Giordania',
  'Kazakhstan': 'Kazakistan',
  'Lithuania': 'Lituania',
  'Luxembourg': 'Lussemburgo',
  'Malaysia': 'Malesia',
  'Mexico': 'Messico',
  'Morocco': 'Marocco',
  'Multinational': 'Multinazionale',
  'NR': 'Non registrato',
  'Netherlands': 'Paesi Bassi',
  'New Zealand': 'Nuova Zelanda',
  'Norway': 'Norvegia',
  'Peru': 'Perù',
  'Philippines': 'Filippine',
  'Poland': 'Polonia',
  'Saudi Arabia': 'Arabia Saudita',
  'South Africa': 'Sudafrica',
  'South Korea': 'Corea del Sud',
  'Spain': 'Spagna',
  'Sweden': 'Svezia',
  'Switzerland': 'Svizzera',
  'Thailand': 'Thailandia',
  'Turkey': 'Turchia',
  'UK': 'Regno Unito',
  'United Kingdom': 'Regno Unito',
  'Ukraine': 'Ucraina',
  'United Arab Emirates': 'Emirati Arabi Uniti',
};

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


// ==================================================
// CARICAMENTO DEL CSV

async function setup() {

  let canvas = createCanvas(surface.clientWidth, surface.clientHeight);

  // Inserisco il canvas dentro orbitSurface 
  canvas.parent("orbitSurface");
  canvas.id("orbitCanvas");

  noLoop();

  angleMode(DEGREES);

  //---------------------------------
  // CARICAMENTO DEL CSV E CREAZIONE DELL'ARRAY DI SATELLITI
  data = await loadTable("assets/satelliti.csv", ";", "header");

  // Seme fisso: i punti hanno sempre le stesse posizioni a ogni apertura della pagina.
  randomSeed(1);

  // Leggo ogni riga e salvo un oggetto per satellite con traduzione
  for (let rowNumber = 0; rowNumber < data.getRowCount(); rowNumber++) {
    let dataLancio = data.getString(rowNumber, "Date of Launch");

    let satellite = {
      riga: rowNumber,
      nome: data.getString(rowNumber, "Name of Satellite (Alternate Names)"),
      nomeUfficiale: data.getString(rowNumber, "Current Official Name of Satellite"),
      paeseRegistro: traduci(nomiPaesi, data.getString(rowNumber, "Country/Org of UN Registry")),
      paeseOperatore: traduci(nomiPaesi, data.getString(rowNumber, "Country of Operator/Owner")),
      operatore: data.getString(rowNumber, "Operator/Owner"),
      utenti: traduci(nomiUtenti, data.getString(rowNumber, "Users")),
      scopo: traduci(nomiScopo, data.getString(rowNumber, "Purpose")),
      classeOrbita: traduci(nomiClasseOrbita, data.getString(rowNumber, "Class of Orbit")),
      tipoOrbita: traduci(nomiTipoOrbita, data.getString(rowNumber, "Type of Orbit")),

      //  Se la data manca "non reperibile" 
      annoLancio: int(dataLancio.substring(0, 4)),
    };

    // Dati per il disegno: categoria del punto e posizione casuale ma fissa (non cambia a ogni disegno).
    satellite.categoria = categoriaUtenti(satellite.utenti);
    satellite.angolo = random(360);
    satellite.casuale = random(1);

    satellites.push(satellite);
  }

  console.log("Satelliti caricati:", satellites.length);
  console.log("Senza anno di lancio:", satellites.filter(s => !s.annoLancio).length);

  // Colori categoria.
  for (let i = 0; i < categorieUtenti.length; i++) {
    coloriPunti[categorieUtenti[i]] = color(colors[categorieUtenti[i]]);
  }

  

  // Rileggo la dimensione della superficie prima del primo disegno, quando il layout è già definitivo,
  // così il canvas ha la stessa altezza del riquadro e il centro delle orbite è nel mezzo.
  resizeCanvas(surface.clientWidth, surface.clientHeight);

  // Attivo slider e pulsante della timeline, poi disegno per la prima volta orbite e pannelli.
  collegaTimeline();
  aggiornaTimeline();
}


// Se cambia la finestra, il canvas riprende la dimensione del suo contenitore (e si ridisegna).
function windowResized() {
  resizeCanvas(surface.clientWidth, surface.clientHeight);
}


/* ==================================================
   CANVAS: DISEGNO DELLE ORBITE E DEI SATELLITI
   ================================================== */

function draw() {
  // Il canvas è trasparente
  clear();

  // draw() può partire prima che i dati siano caricati: aspetto.
  if (satellites.length == 0) {
    return;
  }

  // Centro e raggi 
  centroX = width / 2;
  centroY = height / 2;
  raggioGeo = min(width, height) * 0.454;

  disegnaOrbite();
  disegnaSatelliti();
}

// Anelli LEO, MEO e GEO, ellisse HEO tratteggiata, Terra al centro ed etichette.
function disegnaOrbite() {
  let raggioLeo = raggioGeo * 0.626;
  let raggioMeo = raggioGeo * 0.84;

  noFill();
  stroke(coloreCss("--line-chiara", 140));
  strokeWeight(1);
  circle(centroX, centroY, raggioGeo * 2);
  circle(centroX, centroY, raggioMeo * 2);
  circle(centroX, centroY, raggioLeo * 2);

  // HEO: ellisse inclinata e tratteggiata, centrata sulla Terra.
  push();
  translate(centroX, centroY);
  rotate(inclinazioneHeo);
  drawingContext.setLineDash([6, 8]);
  ellipse(0, 0, raggioGeo * 2, raggioGeo * 2 * 0.68);
  drawingContext.setLineDash([]);
  pop();

  //Terra 
  noStroke();
  fill(coloreCss("--ink"));
  circle(centroX, centroY, 9);

  // Etichette delle orbite, sopra ogni anello.
  textFont("IBM Plex Mono Locale");
  textSize(10);
  textAlign(CENTER, CENTER);
  text("GEO", centroX, centroY - raggioGeo - 10);
  text("MEO", centroX, centroY - raggioMeo - 10);
  text("LEO", centroX, centroY - raggioLeo - 10);

  //etichetta HEO 
  let posizioneHeo = puntoEllisse(-20, 0);
  text("HEO", posizioneHeo.x + 16, posizioneHeo.y - 8);
}

// Un punto per ogni satellite già lanciato nell'anno selezionato, colorato in base alla categoria.
function disegnaSatelliti() {
  noStroke();

  for (let i = 0; i < satellites.length; i++) {
    let satellite = satellites[i];

    if (!satelliteVisibile(satellite)) {
      continue;
    }

    let posizione = posizioneSatellite(satellite);
    fill(coloriPunti[satellite.categoria]);
    circle(posizione.x, posizione.y, 2.6);
  }
}

// Un satellite è visibile se è stato lanciato entro l'anno scelto sulla timeline 
function satelliteVisibile(satellite) {
  return satellite.annoLancio <= annoSelezionato;
}

// Posizione di un satellite: ogni classe d'orbita ha la sua fascia, il punto ci sta dentro con angolo e raggio fissi.
function posizioneSatellite(satellite) {
  // HEO: il punto sta sull'ellisse, con un piccolo gap
  if (satellite.classeOrbita == "HEO") {
    return puntoEllisse(satellite.angolo, (satellite.casuale - 0.5) * raggioGeo * 0.1);
  }

  // Fascia (in frazioni del raggio GEO) in cui si dispongono i punti.
  let minimo = 0.9;
  let massimo = 1.04;

  if (satellite.classeOrbita == "LEO") {
    minimo = 0.17;
    massimo = 0.626;
  } else if (satellite.classeOrbita == "MEO") {
    minimo = 0.64;
    massimo = 0.83;
  }

  // La radice quadrata distribuisce i punti in modo uniforme sull'area della fascia.
  let raggio = sqrt(lerp(minimo * minimo, massimo * massimo, satellite.casuale)) * raggioGeo; //lerp() calcola un valore tra minimo e massimo in base a satellite.casuale (0..1)

  return {
    x: centroX + raggio * cos(satellite.angolo),
    y: centroY + raggio * sin(satellite.angolo),
  };
}

// Punto dell'ellisse HEO all'angolo t
function puntoEllisse(t, scarto) {
  let a = raggioGeo + scarto;
  let b = raggioGeo * 0.68 + scarto;
  let x = a * cos(t);
  let y = b * sin(t);

  // Ruoto il punto come l'ellisse e lo sposto sul centro della Terra.
  return {
    x: centroX + x * cos(inclinazioneHeo) - y * sin(inclinazioneHeo),
    y: centroY + x * sin(inclinazioneHeo) + y * cos(inclinazioneHeo),
  };
}

// Categoria del punto: una sola categoria resta com'è, più categorie insieme (es. "Governativo / Militare") diventano "Altro / ibridi".
function categoriaUtenti(utenti) {
  if (utenti.includes("/")) {
    return "Altro / ibridi";
  }

  return utenti;
}

// Collegamento tra colori css e colori JS
function coloreCss(nome, trasparenza) {
  let c = color(getComputedStyle(document.documentElement).getPropertyValue(nome).trim());

  if (trasparenza != undefined) {
    c.setAlpha(trasparenza);
  }

  return c;
}


/* ==================================================
   PANNELLI LATERALI 
   ================================================== */


  //CONTATORE
function aggiornaPannelli() {
  // Conto i satelliti visibili, in totale e per categoria.
  let conteggi = {};
  let totale = 0;

  for (let i = 0; i < categorieUtenti.length; i++) {
    conteggi[categorieUtenti[i]] = 0;
  }

  for (let i = 0; i < satellites.length; i++) {
    if (satelliteVisibile(satellites[i])) {
      conteggi[satellites[i].categoria] += 1;
      totale += 1;
    }
  }

  contatoreSatelliti.textContent = totale;



  // GRAFICO CATEGORIE

  // Una riga del grafico per categoria
  let righe = graficoCategorie.querySelectorAll(".cat-row");

  for (let i = 0; i < categorieUtenti.length; i++) {
    let numero = conteggi[categorieUtenti[i]];
    let percentuale = 0;

    if (totale > 0) {
      percentuale = numero / totale * 100;
    }

    // --v è la lunghezza della barra; il testo mostra percentuale e numero 
    righe[i].style.setProperty("--v", percentuale);
    righe[i].querySelector(".cat-value").textContent =
      percentuale.toFixed(1).replace(".", ",") + "% (" + formattaMigliaia(numero) + ")";
  }
}

// Scrive un numero con il punto delle migliaia
function formattaMigliaia(numero) {
  return String(numero).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}


/* ==================================================
   TIMELINE E PULSANTE PLAY
   ================================================== */

// Collego lo slider e il pulsante PLAY ai loro eventi.
function collegaTimeline() {
  sliderAnni.addEventListener("input", muoviSlider);
  bottonePlay.addEventListener("click", premiPlay);
}

// Quando l'utente muove lo slider, la riproduzione si ferma e si passa all'anno scelto.
function muoviSlider() {
  fermaPlay();
  annoSelezionato = int(sliderAnni.value);
  aggiornaTimeline();
}

// Aggiorna slider, anno mostrato, pannelli e canvas in base a annoSelezionato.
function aggiornaTimeline() {
  // Posizione dell'anno lungo lo slider, in percentuale.
  let percentuale = (annoSelezionato - annoMinimo) / (annoMassimo - annoMinimo) * 100;

  sliderAnni.value = annoSelezionato;
  sliderAnni.style.setProperty("--progress", percentuale + "%");
  etichettaAnno.textContent = annoSelezionato;
  etichettaAnno.style.setProperty("--tick", percentuale + "%");

  // Nascondo gli anni delle tacche troppo vicini all'anno selezionato.
  // L'ultima tacca è l'anno selezionato e resta sempre visibile.
  for (let i = 0; i < tacche.length - 1; i++) {
    if (abs(int(tacche[i].textContent) - annoSelezionato) < 3) {
      tacche[i].classList.add("is-hidden");
    } else {
      tacche[i].classList.remove("is-hidden");
    }
  }

  aggiornaPannelli();
  redraw();
}

// PLAY: avvia la riproduzione, o la mette in pausa se è già in corso.
function premiPlay() {
  if (playTimer == null) {
    avviaPlay();
  } else {
    fermaPlay();
  }
}

function avviaPlay() {
  // Se la timeline è già alla fine, riparte dall'inizio.
  if (annoSelezionato >= annoMassimo) {
    annoSelezionato = annoMinimo;
    aggiornaTimeline();
  }

  // Un anno ogni 350 millisecondi.
  playTimer = setInterval(avanzaAnno, 350);
  bottonePlay.classList.add("is-playing");
  bottonePlay.lastChild.nodeValue = "PAUSA";
}

function avanzaAnno() {
  annoSelezionato += 1;
  aggiornaTimeline();

  if (annoSelezionato >= annoMassimo) {
    fermaPlay();
  }
}

function fermaPlay() {
  if (playTimer != null) {
    clearInterval(playTimer);
    playTimer = null;
  }

  bottonePlay.classList.remove("is-playing");
  bottonePlay.lastChild.nodeValue = "PLAY";
}
