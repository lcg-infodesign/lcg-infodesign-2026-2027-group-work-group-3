/* ==================================================
   DATI E VARIABILI GENERALI
   ================================================== */

// Array che contiene tutti i satelliti letti dal CSV.
let satellites = [];
let data;

// Nomi estesi delle orbite
const ORBIT_NAMES = {
  HEO: "HIGHLY ELLIPTICAL",
  GEO: "GEOSTATIONARY",
  MEO: "MEDIUM EARTH",
  LEO: "LOW EARTH"
};


// Stato della TIMELINE
let playTimer = null;
let drag = null;


// Colori usati per distinguere le categorie 
const colors = {
  "Commerciale": "#7ae664",
  "Governativo": "#4b7beb",
  "Militare": "#ff6b89",
  "Civile": "#c47ef6",
  "Altro / ibridi": "#75fafb"
};

/* ==================================================
   VARIABILI DEL CANVAS (orbite e punti)
   ================================================== */

// CATEGORIE 
const categorieUtenti = ["Commerciale", "Governativo", "Militare", "Civile", "Altro / ibridi"];

// Colori p5 delle categorie
let coloriPunti = {};

// Centro e raggio dell'orbita GEO
let centroX = 0;
let centroY = 0;
let raggioGeo = 0;

// Inclinazione dell'orbita HEO.
const inclinazioneHeo = -14;


/* ==================================================
   VARIABILI DELLA TIMELINE
   ================================================== */

const annoMinimo = 1974;
const annoMassimo = 2023;
let annoSelezionato = 2023;


/* ==================================================
   FILTRI ATTIVI
   ================================================== */

// Categoria scelta ("" = nessuna, altrimenti "Commerciale", "Governativo"...) e area scelta ("" = nessuna, altrimenti "USA", "EUROPA"...).
let filtroCategoria = "";
let filtroArea = "";

// Orbita scelta: "" = tutte, altrimenti "HEO", "GEO", "MEO" o "LEO".
let filtroOrbita = "";

// Ordine dei pulsanti delle orbite. TUTTE (ultimo pulsante) non è in questa lista.
const ordineOrbite = ["HEO", "GEO", "MEO", "LEO"];


/* ==================================================
   COLORI E FONT DELLA PAGINA
   ================================================== */

const palette = {
  sfondo: "#050a0a",
  pannello: "#0a0c11",
  superficie: "#0a0c11",
  testo: "#e2e9e8",
  linea: "#585d5c",
  lineaChiara: "#a8aaab",
  lineaSottile: "#263233",
  giallo: "#f6e94f",
  griglia: "rgba(255, 255, 255, 0.04)",
  riquadroCentrale: "rgba(120, 200, 180, 0.035)",
};

// Font collegati in style.css con @font-face.
const fontMono = "IBM Plex Mono Locale";
const fontDisplay = "Array Locale";


/* ==================================================
   LAYOUT DELLA PAGINA
   Il canvas totale è costruito da tre punti di partenza:
   A = riquadro delle orbite (angolo in alto a sinistra),
   B = pannello laterale (parte dall'angolo in alto a destra di A),
   C = timeline (parte dall'angolo in basso a sinistra di A).
   ================================================== */

let altezzaTopbar = 56; // altezza della navbar in alto, non parte del canvas

const margineX = 16;  // spazio ai lati della pagina
const margineAlto = 12; // spazio tra la navbar e i riquadri
const margineBasso = 10;  // spazio sotto la timeline
const spazioColonne = 12; // spazio tra riquadro delle orbite e pannello
const spazioRighe = 9;  // spazio tra riquadro delle orbite e timeline
const altezzaTestata = 34 // fascia con il titolo, sopra la superficie
const altezzaFooter = 40; // fascia con le note, sotto la superficie
const altezzaTimeline = 35; // altezza della timeline

// A: riquadro delle orbite (superficie = parte centrale, tra testata e footer).
let orbitaX = 0;
let orbitaY = 0;
let orbitaW = 0;
let orbitaH = 0;
let superficieX = 0;
let superficieY = 0;
let superficieW = 0;
let superficieH = 0;

// B: pannello laterale.
let pannelloX = 0;
let pannelloY = 0;
let pannelloW = 0;
let pannelloH = 0;

// C: timeline.
let timelineX = 0;
let timelineY = 0;
let timelineW = 0;


/* ==================================================
   DATI DEI PANNELLI 
   ================================================== */

// Conteggi e percentuali per categoria (stesso ordine di categorieUtenti)
let totaleVisibili = 0;
let conteggiCategorie = [0, 0, 0, 0, 0];
let percentualiCategorie = [0, 0, 0, 0, 0];

// Aree geografiche
const areeGeografiche = ["USA", "EUROPA", "CINA", "RUSSIA", "MULTINAZIONALI", "ALTRO"];

// Grigi delle aree geografiche
const coloriAree = ["#2e2e2e", "#5c5c5c", "#8a8a8a", "#b5b5b5", "#f2f2f2", "#3f3f3f"];

// Nella torta le fette seguono quest'ordine (numeri = posizione in areeGeografiche).
const ordineTorta = [0, 1, 2, 3, 5, 4];

let conteggiAree = [0, 0, 0, 0, 0, 0];
let percentualiAree = [0, 0, 0, 0, 0, 0];

// Paesi che rientrano nell'area EUROPA.
const paesiEuropei = [
  "Austria", "Belgio", "Bielorussia", "Bulgaria", "Danimarca", "Estonia", "Finlandia", "Francia",
  "Germania", "Grecia", "Italia", "Lituania", "Lussemburgo", "Monaco", "Norvegia", "Paesi Bassi",
  "Polonia", "Regno Unito", "Repubblica Ceca", "Slovenia", "Spagna", "Svezia", "Svizzera", "Ucraina",
  "Ungheria", "ESA", "EUMETSAT", "EADS CASA Espacio",
];


/* ==================================================
   HOVER E INTERAZIONI
   Le zone sensibili vengono ricalcolate a ogni disegno e usate da mouseMoved().
   ================================================== */

// Cosa c'è sotto il mouse: "" (niente), "satellite", "area", "orbita", "categoria", "info", "infoAree", "play" o "slider".
let hoverTipo = "";
let hoverIndice = -1;

// Zone sensibili del pannello e della timeline.
let zonaInfo = { x: 0, y: 0, r: 10 };
let zonaInfoAree = { x: 0, y: 0, r: 10 }; // icona informativa accanto alle aree geografiche
let zoneCategorie = [];
let zoneOrbite = [];
let zoneLegenda = [];
let zonaTorta = { x: 0, y: 0, r: 0 };
let zonaPlay = { x: 0, y: 0, w: 0, h: 0 };
let zonaSlider = { x0: 0, x1: 0, y: 0 };


/* ==================================================
   TRADUZIONE
   ================================================== */

// CATEGORIE -Users
let nomiUtenti = {
  'Commercial': 'Commerciale',
  'Government': 'Governativo',
  'Military': 'Militare',
  'Civil': 'Civile',
};

// PURPOSE 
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

  // Il canvas occupa tutta la finestra sotto la navbar e contiene l'intera homepage.
  let canvas = createCanvas(windowWidth, windowHeight - altezzaTopbar);
  canvas.id("homeCanvas");
  canvas.class("home-canvas");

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


  // Leggo la dimensione della finestra prima del primo disegno, quando il layout è già definitivo.
  resizeCanvas(windowWidth, windowHeight - altezzaTopbar);

  // Se l'indirizzo contiene dei filtri (es. da un link condiviso), li applico prima del primo disegno.
  leggiFiltriDaUrl();

  // Calcolo i dati dei pannelli e disegno per la prima volta la pagina.
  aggiornaTimeline();
}


/* ==================================================
   DISEGNO DELLA PAGINA
   ================================================== */

function draw() {
  background(palette.sfondo);

  // draw() può partire prima che i dati siano caricati: aspetto.
  if (satellites.length == 0) {
    return;
  }

  calcolaLayout();

  disegnaBloccoOrbite();
  disegnaPannello();
  disegnaTimeline();

  disegnaTooltip();
}

// Calcola posizione e dimensioni dei tre blocchi
function calcolaLayout() {

  // A: riquadro delle orbite
  let larghezzaPannello = constrain(width * 0.24, 340, 360); //constrain(valore, minimo, massimo);

  orbitaX = margineX;
  orbitaY = margineAlto;
  orbitaW = width - margineX * 2 - spazioColonne - larghezzaPannello;
  orbitaH = height - margineAlto - margineBasso - spazioRighe - altezzaTimeline;

  superficieX = orbitaX;
  superficieY = orbitaY + altezzaTestata;
  superficieW = orbitaW;
  superficieH = orbitaH - altezzaTestata - altezzaFooter;

  // B: pannello laterale, parte dall'angolo in alto a destra di A e arriva fino in fondo.
  pannelloX = orbitaX + orbitaW + spazioColonne;
  pannelloY = orbitaY;
  pannelloW = larghezzaPannello;
  pannelloH = height - margineAlto - margineBasso;

  // C: timeline, parte dall'angolo in basso a sinistra di A.
  timelineX = orbitaX;
  timelineY = orbitaY + orbitaH + spazioRighe;
  timelineW = orbitaW;
}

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


/* ==================================================
   A: RIQUADRO DELLA VISUALIZZAZIONE DELLE ORBITE
   ================================================== */

function disegnaBloccoOrbite() {
  // Superficie: fondo, griglia sottile ogni 18 px.
  noStroke();
  fill(palette.superficie);
  rect(superficieX, superficieY, superficieW, superficieH);
 

  stroke(palette.griglia);
  strokeWeight(1);
  for (let x = superficieX + 1; x < superficieX + superficieW; x += 18) {
    line(x + 0.5, superficieY, x + 0.5, superficieY + superficieH);
  }
  for (let y = superficieY + 1; y < superficieY + superficieH; y += 18) {
    line(superficieX, y + 0.5, superficieX + superficieW, y + 0.5);
  }

  // Bordo del riquadro e due linee sotto la testata e sopra il footer.
  noFill();
  stroke(palette.linea);
  rect(orbitaX + 0.5, orbitaY + 0.5, orbitaW - 1, orbitaH - 1);
  line(orbitaX, superficieY + 0.5, orbitaX + orbitaW, superficieY + 0.5);
  line(orbitaX, superficieY + superficieH + 0.5, orbitaX + orbitaW, superficieY + superficieH + 0.5);

  // Titolo in alto e note in basso (13 px, leggibili).
  scrivi("L’ARCHITETTURA DELLE ORBITE", orbitaX + 18, orbitaY + altezzaTestata / 2, 13, palette.testo, LEFT, fontMono);

  let yFooter = superficieY + superficieH + altezzaFooter / 2;
  scrivi("1 PUNTO = 1 SATELLITE", orbitaX + 18, yFooter, 13, palette.testo, LEFT, fontMono);
  scrivi("VISTA SCHEMATICA, NON IN SCALA", orbitaX + orbitaW - 18, yFooter, 13, palette.testo, RIGHT, fontMono);

  // Centro e raggi delle orbite, in base alla dimensione della superficie.
  // Sposto il grafico verso destra di 70 px, così lascia spazio alla legenda.
  let spostamentoGrafico = 70;
  centroX = superficieX + superficieW / 2 + spostamentoGrafico;
  centroY = superficieY + superficieH / 2;
  raggioGeo = min(superficieW, superficieH) * 0.454;

  disegnaOrbite();
  disegnaSatelliti();
  disegnaEtichetteOrbite();
  disegnaLegendaOrbite();
}

// Anelli LEO, MEO e GEO, ellisse HEO tratteggiata, Terra al centro ed etichette.
function disegnaOrbite() {
  let raggioLeo = raggioGeo * 0.626;
  let raggioMeo = raggioGeo * 0.84;

  noFill();
  stroke(conTrasparenza(palette.lineaChiara, 140));
  strokeWeight(1);
  circle(centroX, centroY, raggioGeo * 2);
  circle(centroX, centroY, raggioMeo * 2);
  circle(centroX, centroY, raggioLeo * 2);

  // HEO, ellisse 
  push();
  translate(centroX, centroY);
  rotate(inclinazioneHeo);
  drawingContext.setLineDash([6, 8]);
  ellipse(0, 0, raggioGeo * 2, raggioGeo * 2 * 0.68);
  drawingContext.setLineDash([]);
  pop();

  //Terra 
  noStroke();
  fill(palette.testo);
  circle(centroX, centroY, 9);

  // Le etichette GEO, MEO, LEO e HEO sono disegnate dopo i satelliti: vedi disegnaEtichetteOrbite().
}

// Un punto per ogni satellite visibile (anno e filtri), colorato in base alla categoria.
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

  // Hover: un piccolo anello attorno al satellite sotto il mouse.
  if (hoverTipo == "satellite") {
    let posizione = posizioneSatellite(satellites[hoverIndice]);
    noFill();
    stroke(palette.testo);
    strokeWeight(1);
    circle(posizione.x, posizione.y, 9);
  }
}

// Etichette GEO, MEO, LEO e HEO con uno sfondo scuro, disegnate sopra i satelliti così restano leggibili.
function disegnaEtichetteOrbite() {
  let raggioLeo = raggioGeo * 0.626;
  let raggioMeo = raggioGeo * 0.84;
  let posizioneHeo = puntoEllisse(-20, 0);

  let etichette = [
    { testo: "GEO", x: centroX, y: centroY - raggioGeo - 10 },
    { testo: "MEO", x: centroX, y: centroY - raggioMeo - 10 },
    { testo: "LEO", x: centroX, y: centroY - raggioLeo - 10 },
    { testo: "HEO", x: posizioneHeo.x + 16, y: posizioneHeo.y - 8 },
  ];

  textFont(fontMono);
  textSize(13);

  for (let i = 0; i < etichette.length; i++) {
    let e = etichette[i];
    // Testo bianco con un contorno scuro sottile: si legge bene e i satelliti si vedono tra le lettere.
    textAlign(CENTER, CENTER);
    fill(palette.testo);
    stroke(palette.sfondo);
    strokeWeight(2.5);
    text(e.testo, e.x, e.y);
    noStroke();
  }

  // Passando sul pallino della Terra compare la scritta TERRA sopra di lui.
  if (hoverTipo == "terra") {
    textSize(13);
    let larghezza = textWidth("TERRA") + 12;

    // Solo la scritta bianca, centrata sopra la Terra e più vicina a lei.
    scrivi("TERRA", centroX, centroY - 14, 13, palette.testo, CENTER, fontMono);
  }
}


// Legenda delle orbite, in alto a sinistra sotto il titolo.
function disegnaLegendaOrbite() {

  // Posizione della legenda.
  let sinistra = superficieX + 18;
  let alto = superficieY + 13;

  // Distanza tra le righe.
  let passo = 35;

  // HEO
  scrivi("HEO -", sinistra, alto + 7, 11, palette.giallo, LEFT, fontMono);
  scrivi("Orbita altamente ellittica", sinistra + 38, alto + 7, 11, palette.testo, LEFT, fontMono);
  scrivi("oltre i 36.000 km", sinistra + 38, alto + 22, 11, palette.testo, LEFT, fontMono);

  // GEO
  scrivi("GEO -", sinistra, alto + passo + 7, 11, palette.giallo, LEFT, fontMono);
  scrivi("Orbita geostazionaria", sinistra + 38, alto + passo + 7, 11, palette.testo, LEFT, fontMono);
  scrivi("35.786 km", sinistra + 38, alto + passo + 22, 11, palette.testo, LEFT, fontMono);

  // MEO
  scrivi("MEO -", sinistra, alto + passo * 2 + 7, 11, palette.giallo, LEFT, fontMono);
  scrivi("Orbita terrestre media", sinistra + 38, alto + passo * 2 + 7, 11, palette.testo, LEFT, fontMono);
  scrivi("2.000 - 35.789 km", sinistra + 38, alto + passo * 2 + 22, 11, palette.testo, LEFT, fontMono);

  // LEO
  scrivi("LEO -", sinistra, alto + passo * 3 + 7, 11, palette.giallo, LEFT, fontMono);
  scrivi("Orbita terrestre bassa", sinistra + 38, alto + passo * 3 + 7, 11, palette.testo, LEFT, fontMono);
  scrivi("160 - 2.000 km", sinistra + 38, alto + passo * 3 + 22, 11, palette.testo, LEFT, fontMono);
}



// Un satellite è visibile se è stato lanciato entro l'anno scelto e rispetta i filtri attivi.
function satelliteVisibile(satellite) {
  return rispettaFiltri(satellite, "");
}

// Controlla anno e filtri. Il parametro saltaFiltro dice quale filtro ignorare: "categoria", "area" oppure "" per nessuno.
function rispettaFiltri(satellite, saltaFiltro) {
  if (satellite.annoLancio > annoSelezionato) {
    return false;
  }

  // Filtro categoria: se ne ho scelta una, mostro solo quella.
  if (saltaFiltro != "categoria" && filtroCategoria != "" && satellite.categoria != filtroCategoria) {
    return false;
  }

  // Filtro area geografica: se ne ho scelta una, mostro solo quella.
  if (saltaFiltro != "area" && filtroArea != "" && areeGeografiche[areaGeografica(satellite.paeseOperatore)] != filtroArea) {
    return false;
  }

  // Filtro orbita: se ne ho scelta una, mostro solo quella.
  if (filtroOrbita != "" && satellite.classeOrbita != filtroOrbita) {
    return false;
  }

  return true;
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


// Scrive un numero con il punto delle migliaia
function formattaMigliaia(numero) {
  return String(numero).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}



/* ==================================================
   B: PANNELLO LATERALE
   ================================================== */

function disegnaPannello() {

  // Contatore dei satelliti visibili, in alto nel pannello.
  let altezzaContatore = pannelloH * 0.17;
  let corpoNumero = constrain(width * 0.08, 56, 120);
  corpoNumero = min(corpoNumero, altezzaContatore * 0.8);

  // Titolo del contatore: stessa distanza dal bordo dei riquadri sotto (10 px), in alto.
  let titoloY = pannelloY + 16;
  scrivi("SATELLITI VISUALIZZATI", pannelloX + 10, titoloY, 13, palette.testo, LEFT, fontMono);

  noStroke();
  fill(palette.testo);
  textFont(fontDisplay);
  textSize(corpoNumero);
  textAlign(LEFT, BASELINE);
  // Numero subito sotto il titolo, allineato allo stesso bordo.
  text(totaleVisibili, pannelloX + 10, titoloY + 12 + corpoNumero * 0.72);

  // Riquadro unico con i tre filtri, divisi da linee.
  let stackY = pannelloY + altezzaContatore;
  let stackH = pannelloH - altezzaContatore;
  // Altezze dei tre blocchi: categorie 42%, orbite 12%, aree il resto.
  // Più altezza al blocco delle aree, per far stare le due righe di ogni voce.
  let altezzaCategorie = stackH * 0.42;
  let altezzaOrbite = stackH * 0.12;
  let altezzaAree = stackH - altezzaCategorie - altezzaOrbite;

  fill(palette.pannello);
  stroke(palette.linea);
  strokeWeight(1);
  rect(pannelloX + 0.5, stackY + 0.5, pannelloW - 1, stackH - 1);
  line(pannelloX, stackY + altezzaCategorie + 0.5, pannelloX + pannelloW, stackY + altezzaCategorie + 0.5);
  line(pannelloX, stackY + altezzaCategorie + altezzaOrbite + 0.5, pannelloX + pannelloW, stackY + altezzaCategorie + altezzaOrbite + 0.5);

  disegnaCategorie(pannelloX, stackY, pannelloW, altezzaCategorie);
  disegnaSelezioneOrbite(pannelloX, stackY + altezzaCategorie, pannelloW, altezzaOrbite);
  disegnaAreaGeografica(pannelloX, stackY + altezzaCategorie + altezzaOrbite, pannelloW, altezzaAree);
}

// Grafico a barre orizzontali: una barra per categoria. Cliccando il nome di una categoria la filtro.
function disegnaCategorie(x, y, w, h) {
  let sinistra = x + 10;
  let larghezzaGrafico = w - 22 - 90; // lunghezza dell'asse 0-100
  // Nomi delle categorie in maiuscolo.
  let nomiBarre = ["COMMERCIALE", "GOVERNATIVO", "MILITARE", "CIVILE", "ALTRO/IBRIDO"];

  // Le zone dei nomi vengono ricalcolate a ogni disegno.
  zoneCategorie = [];

  scrivi("FILTRA PER CATEGORIA:", sinistra, y + h * 0.0708, 13, palette.testo, LEFT, fontMono);

  // Icona informativa: cerchio grigio scuro con la "i" (giallo con "i" scura al passaggio del mouse).
  zonaInfo = { x: x + w - 21, y: y + h * 0.0845, r: 10 };
  noStroke();
  if (hoverTipo == "info") {
    fill(palette.giallo);
  } else {
    fill(palette.lineaSottile);
  }
  circle(zonaInfo.x, zonaInfo.y, 20);

  if (hoverTipo == "info") {
    scrivi("i", zonaInfo.x, zonaInfo.y, 14, palette.sfondo, CENTER, fontMono);
  } else {
    scrivi("i", zonaInfo.x, zonaInfo.y, 14, palette.testo, CENTER, fontMono);
  }

  // Linee verticali ogni 20 (0, 20, 40, 60, 80, 100).
  stroke(conTrasparenza(palette.linea, 120));
  strokeWeight(1);
  for (let k = 0; k <= 5; k++) {
    let xLinea = sinistra + larghezzaGrafico * k / 5;
    line(xLinea + 0.5, y + h * 0.19, xLinea + 0.5, y + h * 0.89);
  }

  // Una riga per categoria: nome, barra e valore.
  for (let i = 0; i < categorieUtenti.length; i++) {
    let colore = colors[categorieUtenti[i]];
    let yNome = y + h * (0.22 + 0.135 * i);
    let yBarra = yNome + h * 0.06;
    let lunghezza = max(4, larghezzaGrafico * percentualiCategorie[i] / 100);

    // Il nome è bianco, diventa giallo al passaggio del mouse o quando la categoria è filtrata.
    let attiva = (hoverTipo == "categoria" && hoverIndice == i) || filtroCategoria == categorieUtenti[i];

    // Zona cliccabile della riga: dal nome fino alla fine della barra.
    zoneCategorie.push({ x: sinistra - 4, y: yNome - 9, w: w - 18, h: yBarra - yNome + 17 });

    // Nome della categoria 
    if (attiva) {
      scrivi(nomiBarre[i], sinistra, yNome, 12, palette.giallo, LEFT, fontMono);
    } else {
      scrivi(nomiBarre[i], sinistra, yNome, 12, palette.testo, LEFT, fontMono);
    }

    noStroke();
    fill(colore);
    rect(sinistra, yBarra - 6, lunghezza, 12);

    let valore = formattaPercentuale(percentualiCategorie[i]) + "% (" + formattaMigliaia(conteggiCategorie[i]) + ")";
    scrivi(valore, sinistra + lunghezza + 6, yBarra, 10, colore, LEFT, fontMono);
  }

  // Numeri dell'asse
  for (let k = 0; k <= 5; k++) {
    let xNumero = sinistra + larghezzaGrafico * k / 5;
    let allineamento = CENTER;

    if (k == 0) {
      allineamento = LEFT;
    }

    scrivi(k * 20, xNumero, y + h * 0.93, 12, conTrasparenza(palette.testo, 120), allineamento, fontMono);
  }
}



// Pulsanti delle orbite
function disegnaSelezioneOrbite(x, y, w, h) {

  scrivi("SELEZIONA ORBITA:", x + 10, y + h * 0.22, 13, palette.testo, LEFT, fontMono);

  let spazio = 7.5;
  let larghezzaTutte = 64;
  let larghezzaBottone = (w - 22 - larghezzaTutte - spazio * 4) / 4;

  let bx = x + 10;
  let by = y + h * 0.66 - 13.5;
  let bh = 27;

  zoneOrbite = [];


  // HEO
  zoneOrbite.push({ x: bx, y: by, w: larghezzaBottone, h: bh });
  strokeWeight(1);
  if (filtroOrbita == "HEO" || (hoverTipo == "orbita" && hoverIndice == 0)) {
    stroke(palette.giallo);
    fill(palette.giallo);
    rect(bx + 0.5, by + 0.5, larghezzaBottone - 1, 26);
    scrivi("HEO", bx + larghezzaBottone / 2, by + 13.5, 15, palette.sfondo, CENTER, fontDisplay);
  } else {
    stroke(palette.linea);
    noFill();
    rect(bx + 0.5, by + 0.5, larghezzaBottone - 1, 26);
    scrivi("HEO", bx + larghezzaBottone / 2, by + 13.5, 15, palette.testo, CENTER, fontDisplay);
  }

  bx += larghezzaBottone + spazio;

  // GEO
  zoneOrbite.push({ x: bx, y: by, w: larghezzaBottone, h: bh });
  if (filtroOrbita == "GEO" || (hoverTipo == "orbita" && hoverIndice == 1)) {
    stroke(palette.giallo);
    fill(palette.giallo);
    rect(bx + 0.5, by + 0.5, larghezzaBottone - 1, 26);
    scrivi("GEO", bx + larghezzaBottone / 2, by + 13.5, 15, palette.sfondo, CENTER, fontDisplay);
  } else {
    stroke(palette.linea);
    noFill();
    rect(bx + 0.5, by + 0.5, larghezzaBottone - 1, 26);
    scrivi("GEO", bx + larghezzaBottone / 2, by + 13.5, 15, palette.testo, CENTER, fontDisplay);
  }

  bx += larghezzaBottone + spazio;

  // MEO
  zoneOrbite.push({ x: bx, y: by, w: larghezzaBottone, h: bh });
  if (filtroOrbita == "MEO" || (hoverTipo == "orbita" && hoverIndice == 2)) {
    stroke(palette.giallo);
    fill(palette.giallo);
    rect(bx + 0.5, by + 0.5, larghezzaBottone - 1, 26);
    scrivi("MEO", bx + larghezzaBottone / 2, by + 13.5, 15, palette.sfondo, CENTER, fontDisplay);
  } else {
    stroke(palette.linea);
    noFill();
    rect(bx + 0.5, by + 0.5, larghezzaBottone - 1, 26);
    scrivi("MEO", bx + larghezzaBottone / 2, by + 13.5, 15, palette.testo, CENTER, fontDisplay);
  }

  bx += larghezzaBottone + spazio;

  // LEO
  zoneOrbite.push({ x: bx, y: by, w: larghezzaBottone, h: bh });
  if (filtroOrbita == "LEO" || (hoverTipo == "orbita" && hoverIndice == 3)) {
    stroke(palette.giallo);
    fill(palette.giallo);
    rect(bx + 0.5, by + 0.5, larghezzaBottone - 1, 26);
    scrivi("LEO", bx + larghezzaBottone / 2, by + 13.5, 15, palette.sfondo, CENTER, fontDisplay);
  } else {
    stroke(palette.linea);
    noFill();
    rect(bx + 0.5, by + 0.5, larghezzaBottone - 1, 26);
    scrivi("LEO", bx + larghezzaBottone / 2, by + 13.5, 15, palette.testo, CENTER, fontDisplay);
  }

  bx += larghezzaBottone + spazio;

  // TUTTE
  zoneOrbite.push({ x: bx, y: by, w: larghezzaTutte, h: bh });
  if (filtroOrbita == "" || (hoverTipo == "orbita" && hoverIndice == 4)) {
    stroke(palette.giallo);
    fill(palette.giallo);
    rect(bx + 0.5, by + 0.5, larghezzaTutte - 1, 26);
    scrivi("TUTTE", bx + larghezzaTutte / 2, by + 13.5, 15, palette.sfondo, CENTER, fontDisplay);
  } else {
    stroke(palette.linea);
    noFill();
    rect(bx + 0.5, by + 0.5, larghezzaTutte - 1, 26);
    scrivi("TUTTE", bx + larghezzaTutte / 2, by + 13.5, 15, palette.testo, CENTER, fontDisplay);
  }
}



// Torta delle aree geografiche a sinistra con legenda a destra. Cliccando un'area la filtro.
function disegnaAreaGeografica(x, y, w, h) {
  scrivi("FILTRA PER AREA GEOGRAFICA:", x + 10, y + h * 0.0748, 13, palette.testo, LEFT, fontMono);

  // Icona informativa delle aree: stessa grafica di quella delle categorie (cerchio grigio scuro, giallo al passaggio del mouse).
  zonaInfoAree = { x: x + w - 21, y: y + h * 0.0748 + 4, r: 10 };
  noStroke();
  if (hoverTipo == "infoAree") {
    fill(palette.giallo);
  } else {
    fill(palette.lineaSottile);
  }
  circle(zonaInfoAree.x, zonaInfoAree.y, 20);

  if (hoverTipo == "infoAree") {
    scrivi("i", zonaInfoAree.x, zonaInfoAree.y, 14, palette.sfondo, CENTER, fontMono);
  } else {
    scrivi("i", zonaInfoAree.x, zonaInfoAree.y, 14, palette.testo, CENTER, fontMono);
  }

  let diametro = constrain(width * 0.15, 120, 130); 
  diametro = min(diametro, h * 0.64);
  let cx = x + 10 + diametro / 2;
  // Torta più in basso
  let cy = y + h * 0.56;

  zonaTorta = { x: cx, y: cy, r: diametro / 2 };

  if (totaleVisibili == 0) {
    noFill();
    stroke(palette.linea);
    strokeWeight(1);
    circle(cx, cy, diametro);
    scrivi("NESSUN", cx, cy - 8, 12, palette.testo, CENTER, fontDisplay);
    scrivi("SATELLITE", cx, cy + 8, 12, palette.testo, CENTER, fontDisplay);
  } else {
    disegnaTorta(cx, cy, diametro);
  }

  // Legenda: un pallino e il nome per ogni area, centrata in verticale sulla torta.
  // Larghezza fissa di riferimento: una riga con numeri a cinque cifre. Così la legenda non si muove quando cambiano i dati.
  textFont(fontMono);
  textSize(11);
  let larghezzaRiepilogo = textWidth("00.000 satelliti, 00,0%");

  // La legenda non può invadere la torta: prendo la posizione più a destra tra le due.
  let colonnaMinima = x + 10 + diametro + 8;
  let colonna = max(colonnaMinima, x + w - 10 - 18 - larghezzaRiepilogo);
  // Due righe per voce: nome sopra, numero di satelliti e percentuale sotto.
  // Passo di 36 px: più distanza tra una voce e la successiva.
  let passo = 36;
  let primoY = cy - 97;

  zoneLegenda = [];

  for (let i = 0; i < areeGeografiche.length; i++) {
    let yRiga = primoY + passo * i;
    // Attiva se è sotto il mouse oppure se è l'area filtrata.
    let attiva = (hoverTipo == "area" && hoverIndice == i) || filtroArea == areeGeografiche[i];

    zoneLegenda.push({ x: colonna, y: yRiga - 9, w: x + w - colonna, h: passo - 4 });

    strokeWeight(1);
    if (attiva) {
      stroke(palette.giallo);
      fill(palette.giallo);
    } else {
      stroke(coloriAree[i]);
      fill(coloriAree[i]);
    }
    circle(colonna + 5.5, yRiga, 11);

    if (attiva) {
      scrivi(areeGeografiche[i], colonna + 18, yRiga, 12, palette.giallo, LEFT, fontMono);
    } else {
      scrivi(areeGeografiche[i], colonna + 18, yRiga, 12, palette.testo, LEFT, fontMono);
    }

    // Riga sotto il nome: satelliti, virgola e percentuale
    let riepilogo = formattaMigliaia(conteggiAree[i]) + " satelliti, " + formattaPercentuale(percentualiAree[i]) + "%";
    scrivi(riepilogo, colonna + 18, yRiga + 14, 11, palette.lineaChiara, LEFT, fontMono);
  }
}

// Torta: ogni fetta è un arc() che parte dall'alto (-90 gradi) e va in senso orario.
function disegnaTorta(cx, cy, diametro) {
  let inizio = 0;

  // Fette senza contorno: il contorno viene disegnato dopo, così le fette combaciano al centro.
  noStroke();
  strokeWeight(1);

  for (let i = 0; i < ordineTorta.length; i++) {
    let area = ordineTorta[i];
    let gradi = 360 * percentualiAree[area] / 100;

    if (gradi > 0) {
      // L'area filtrata diventa gialla, le altre restano grigie.
      if (areeGeografiche[area] == filtroArea) {
        fill(palette.giallo);
      } else {
        fill(coloriAree[area]);
      }
      arc(cx, cy, diametro, diametro, -90 + inizio, -90 + inizio + min(gradi, 359.99), PIE);
    }

    inizio += gradi;
  }

  // Contorno esterno del cerchio.
  noFill();
  circle(cx, cy, diametro);

  // Fetta sotto il mouse: contorno chiaro più spesso.
  if (hoverTipo == "area") {
    let inizioFetta = 0;

    for (let i = 0; i < ordineTorta.length; i++) {
      let area = ordineTorta[i];
      let gradi = 360 * percentualiAree[area] / 100;

      if (area == hoverIndice && gradi > 0) {
        noFill();
        stroke(palette.testo);
        strokeWeight(2);
        arc(cx, cy, diametro, diametro, -90 + inizioFetta, -90 + inizioFetta + min(gradi, 359.99), PIE);
      }

      inizioFetta += gradi;
    }
  }
}


/* ==================================================
   C: TIMELINE
   ================================================== */

function disegnaTimeline() {
  let larghezzaPlay = 106;
  let altezzaPlay = 33;
  let spazioPlay = 56; // spazio tra slider e pulsante PLAY
  let yRiga = timelineY + 8; // altezza della linea dello slider

  // La linea va da 8 px dopo l'inizio fino a 8 px prima della fine dell'area dello slider.
  let larghezzaSlider = timelineW - larghezzaPlay - spazioPlay;
  let x0 = timelineX + 8;
  let x1 = timelineX + larghezzaSlider - 8;
  zonaSlider = { x0: x0, x1: x1, y: yRiga };

  let posizioneAnno = x0 + (annoSelezionato - annoMinimo) / (annoMassimo - annoMinimo) * (x1 - x0);

  // Linea dello slider: gialla fino all'anno selezionato, grigia dopo.
  strokeWeight(2);
  stroke(palette.linea);
  line(posizioneAnno, yRiga, x1, yRiga);
  stroke(palette.giallo);
  line(x0, yRiga, posizioneAnno, yRiga);

  // Tacche e anni di riferimento; quelli troppo vicini all'anno selezionato si nascondono.
  let anniTacche = [1974, 1980, 1990, 2000, 2010, 2020];

  for (let i = 0; i < anniTacche.length; i++) {
    if (abs(anniTacche[i] - annoSelezionato) < 3) {
      continue;
    }

    let xTacca = x0 + (anniTacche[i] - annoMinimo) / (annoMassimo - annoMinimo) * (x1 - x0);
    let allineamento = CENTER;

    if (i == 0) {
      allineamento = LEFT;
    }

    stroke(palette.lineaChiara);
    strokeWeight(1);
    line(xTacca + 0.5, yRiga, xTacca + 0.5, yRiga + 6);
    // Anni della timeline a 11 px (2 px in meno di prima).
    scrivi(anniTacche[i], xTacca, yRiga + 15, 11, palette.testo, allineamento, fontMono);
  }

  // Anno selezionato in giallo, sotto il cursore 
  scrivi(annoSelezionato, posizioneAnno, yRiga + 15, 11, palette.giallo, CENTER, fontMono);

  // Cursore: anello giallo con un punto al centro.
  fill(palette.sfondo);
  stroke(palette.giallo);
  strokeWeight(2);
  circle(posizioneAnno, yRiga, 15);
  noStroke();
  fill(palette.giallo);
  circle(posizioneAnno, yRiga, 6);

  // Pulsante PLAY / PAUSA, allineato al margine destro del riquadro delle orbite.
  zonaPlay = { x: timelineX + timelineW - larghezzaPlay, y: timelineY + 1, w: larghezzaPlay, h: altezzaPlay };

  let coloreBordo = palette.testo;
  if (hoverTipo == "play") {
    coloreBordo = palette.giallo;
  }

  noFill();
  stroke(coloreBordo);
  strokeWeight(1);
  rect(zonaPlay.x + 1, zonaPlay.y + 1, zonaPlay.w - 2, zonaPlay.h - 2);

  let etichetta = "PLAY";
  if (playTimer != null) {
    etichetta = "PAUSA";
  }

  // Icona e testo sono centrati insieme nel pulsante
  textFont(fontMono);
  textSize(15);
  let larghezzaEtichetta = textWidth(etichetta) + etichetta.length * 1.3;
  let inizioContenuto = zonaPlay.x + (zonaPlay.w - (14 + 8 + larghezzaEtichetta)) / 2;
  let yCentro = zonaPlay.y + zonaPlay.h / 2;

  noStroke();
  fill(coloreBordo);
  if (playTimer != null) {
    // Pausa: due barre.
    rect(inizioContenuto, yCentro - 8, 4, 16);
    rect(inizioContenuto + 10, yCentro - 8, 4, 16);
  } else {
    // Play: triangolo.
    triangle(inizioContenuto, yCentro - 8, inizioContenuto, yCentro + 8, inizioContenuto + 14, yCentro);
  }
  scrivi(etichetta, inizioContenuto + 22, yCentro, 15, coloreBordo, LEFT, fontMono);
}


/* ==================================================
   TOOLTIP 
   ================================================== */

function disegnaTooltip() {
  if (hoverTipo == "satellite") {
    disegnaTooltipSatellite();
  }
}

// Hover sul satellite: compare solo il nome
// (padding 8x10, bordo --line, fondo --panel, testo 13px). CSS
function disegnaTooltipSatellite() {
  let satellite = satellites[hoverIndice];

  // Solo il nome: tolgo i nomi alternativi scritti tra parentesi.
  let nome = satellite.nome.split(" (")[0];

  textFont(fontMono);
  textSize(13);
  textLeading(16);

  // Larghezza massima del testo 210 px. se è più lungo va a capo
  let larghezzaTesto = min(textWidth(nome), 210);
  let righe = ceil(textWidth(nome) / 210);
  let w = larghezzaTesto + 22;
  let h = righe * 16 + 18;

  // Il riquadro sta vicino al punto e non esce dalla superficie.
  let posizione = posizioneSatellite(satellite);
  let tx = posizione.x + 12;
  let ty = posizione.y + 12;

  if (tx + w > superficieX + superficieW - 4) {
    tx = posizione.x - 12 - w;
  }
  if (ty + h > superficieY + superficieH - 4) {
    ty = posizione.y - 12 - h;
  }

  fill(palette.pannello);
  stroke(palette.linea);
  strokeWeight(1);
  rect(tx + 0.5, ty + 0.5, w - 1, h - 1);

  noStroke();
  fill(palette.testo);
  textAlign(LEFT, TOP);
  text(nome, tx + 11, ty + 9, larghezzaTesto + 4, righe * 16 + 4);
}










/* ==================================================
   STATISTICHE DEI PANNELLI
   ================================================== */

function calcolaStatistiche() {
  totaleVisibili = 0;
  conteggiCategorie = [0, 0, 0, 0, 0];
  conteggiAree = [0, 0, 0, 0, 0, 0];

  // Totali delle categorie (senza il filtro categoria) e delle aree (senza il filtro area): base per le percentuali.
  let totaleCategorie = 0;
  let totaleAree = 0;

  // Conto i satelliti visibili (anno e filtri), per categoria e per area geografica.
  for (let i = 0; i < satellites.length; i++) {
    let satellite = satellites[i];

    if (satelliteVisibile(satellite)) {
      totaleVisibili += 1;
    }

    // Per le barre delle categorie non conta il filtro categoria: così la barra non diventa 100%.
    if (rispettaFiltri(satellite, "categoria")) {
      conteggiCategorie[categorieUtenti.indexOf(satellite.categoria)] += 1;
      totaleCategorie += 1;
    }

    // Per la torta non conta il filtro area: così ogni area mantiene la sua quota reale.
    if (rispettaFiltri(satellite, "area")) {
      conteggiAree[areaGeografica(satellite.paeseOperatore)] += 1;
      totaleAree += 1;
    }
  }

  // Percentuali rispetto al totale 
  for (let i = 0; i < conteggiCategorie.length; i++) {
    percentualiCategorie[i] = 0;

    if (totaleCategorie > 0) {
      percentualiCategorie[i] = conteggiCategorie[i] / totaleCategorie * 100;
    }
  }

  for (let i = 0; i < conteggiAree.length; i++) {
    percentualiAree[i] = 0;

    if (totaleAree > 0) {
      percentualiAree[i] = conteggiAree[i] / totaleAree * 100;
    }
  }
}

// Area geografica di un satellite in base al paese dell'operatore. Restituisce la posizione in areeGeografiche.
function areaGeografica(paese) {
  // Più paesi insieme (es. "Francia / Germania") o paese "Multinazionale": MULTINAZIONALI.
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

// Scrive una percentuale con la virgola (80.4 diventa 80,4).
function formattaPercentuale(percentuale) {
  return percentuale.toFixed(1).replace(".", ",");
}


/* ==================================================
   HOVER E MOUSE
   ================================================== */

// Controlla cosa c'è sotto il mouse e imposta il cursore. Restituisce true se è cambiato qualcosa.
function aggiornaHover() {
  let tipo = "";
  let indice = -1;

  if (dist(mouseX, mouseY, zonaInfo.x, zonaInfo.y) < zonaInfo.r) {
    tipo = "info";
  } else if (dist(mouseX, mouseY, zonaInfoAree.x, zonaInfoAree.y) < zonaInfoAree.r) {
    tipo = "infoAree";
  } else if (dentroZona(zonaPlay)) {
    tipo = "play";
  } else if (mouseX >= zonaSlider.x0 - 8 && mouseX <= zonaSlider.x1 + 8 && abs(mouseY - zonaSlider.y) < 12) {
    tipo = "slider";
  }

  // Pallino della Terra al centro delle orbite (raggio di 10 px).
  if (tipo == "" && dist(mouseX, mouseY, centroX, centroY) < 10) {
    tipo = "terra";
  }

  // Pulsanti delle orbite.
  for (let i = 0; i < zoneOrbite.length; i++) {
    if (tipo == "" && dentroZona(zoneOrbite[i])) {
      tipo = "orbita";
      indice = i;
    }
  }

  // Nomi e righe delle categorie.
  for (let i = 0; i < zoneCategorie.length; i++) {
    if (tipo == "" && dentroZona(zoneCategorie[i])) {
      tipo = "categoria";
      indice = i;
    }
  }

  // Fette della torta, poi voci della legenda.
  if (tipo == "") {
    let fetta = fettaSottoMouse();

    if (fetta >= 0) {
      tipo = "area";
      indice = fetta;
    }
  }

  for (let i = 0; i < zoneLegenda.length; i++) {
    if (tipo == "" && dentroZona(zoneLegenda[i])) {
      tipo = "area";
      indice = i;
    }
  }

  // Satelliti nella superficie delle orbite.
  if (tipo == "") {
    let trovato = satelliteSottoMouse();

    if (trovato >= 0) {
      tipo = "satellite";
      indice = trovato;
    }
  }

  // Cursore a mano sugli elementi cliccabili (anche sui satelliti, che aprono la pagina di dettaglio).
  if (tipo == "" || tipo == "terra") {
    cursor(ARROW);
  } else {
    cursor(HAND);
  }

  let cambiato = (tipo != hoverTipo || indice != hoverIndice);
  hoverTipo = tipo;
  hoverIndice = indice;

  return cambiato;
}

// Vero se il mouse è dentro un rettangolo {x, y, w, h}.
function dentroZona(zona) {
  return mouseX >= zona.x && mouseX <= zona.x + zona.w && mouseY >= zona.y && mouseY <= zona.y + zona.h;
}

// Fetta della torta sotto il mouse (posizione in areeGeografiche), oppure -1.
// L'angolo del mouse si misura dall'alto in senso orario (0-360), come le fette.
function fettaSottoMouse() {
  if (dist(mouseX, mouseY, zonaTorta.x, zonaTorta.y) > zonaTorta.r) {
    return -1;
  }

  let angoloMouse = (atan2(mouseY - zonaTorta.y, mouseX - zonaTorta.x) + 90 + 360) % 360;
  let inizio = 0;

  for (let i = 0; i < ordineTorta.length; i++) {
    let area = ordineTorta[i];
    let gradi = 360 * percentualiAree[area] / 100;

    if (angoloMouse >= inizio && angoloMouse < inizio + gradi) {
      return area;
    }

    inizio += gradi;
  }

  return -1;
}

// Satellite visibile più vicino al mouse (entro 5 px), oppure -1.
function satelliteSottoMouse() {
  if (mouseX < superficieX || mouseX > superficieX + superficieW || mouseY < superficieY || mouseY > superficieY + superficieH) {
    return -1;
  }

  let migliore = -1;
  let distanzaMigliore = 5;

  for (let i = 0; i < satellites.length; i++) {
    if (!satelliteVisibile(satellites[i])) {
      continue;
    }

    let posizione = posizioneSatellite(satellites[i]);
    let distanza = dist(mouseX, mouseY, posizione.x, posizione.y);

    if (distanza < distanzaMigliore) {
      distanzaMigliore = distanza;
      migliore = i;
    }
  }

  return migliore;
}

// Il disegno si aggiorna solo quando cambia l'elemento sotto il mouse.
function mouseMoved() {
  if (aggiornaHover()) {
    redraw();
  }
}

// Click: PLAY, slider, pulsanti orbite, categorie, aree geografiche, satelliti (pagina di dettaglio) e icona informativa (pagina About).
function mousePressed() {
  aggiornaHover();

  if (hoverTipo == "play") {
    premiPlay();
  } else if (hoverTipo == "slider") {
    fermaPlay();
    drag = "slider";
    impostaAnno(annoDaMouse());
  } else if (hoverTipo == "orbita") {
    cambiaFiltroOrbita(hoverIndice);
  } else if (hoverTipo == "categoria") {
    cambiaFiltroCategoria(hoverIndice);
  } else if (hoverTipo == "area") {
    cambiaFiltroArea(hoverIndice);
  } else if (hoverTipo == "satellite") {
    // Apre la pagina di dettaglio passando il NORAD del satellite cliccato nell'URL (come per i Nobel).
    let newURL = "detail.html?norad=" + encodeURIComponent(data.getString(satellites[hoverIndice].riga, "NORAD Number"));
    console.log(newURL);
    window.location.href = newURL;
  } else if (hoverTipo == "info") {
    // La "i" delle categorie porta alla spiegazione delle categorie nella pagina About.
    window.location.href = "about.html#categorie";
  } else if (hoverTipo == "infoAree") {
    // La "i" delle aree geografiche porta alla spiegazione delle aree nella pagina About.
    window.location.href = "about.html#aree-geografiche";
  }
}

function mouseDragged() {
  if (drag == "slider") {
    impostaAnno(annoDaMouse());
  }
}

function mouseReleased() {
  drag = null;
}


/* ==================================================
   FILTRI: CLICK SU CATEGORIE, AREE E ORBITE
   ================================================== */

// Categoria: la scelgo; se era già scelta, la tolgo (tornano tutte).
function cambiaFiltroCategoria(i) {
  if (filtroCategoria == categorieUtenti[i]) {
    filtroCategoria = "";
  } else {
    filtroCategoria = categorieUtenti[i];
  }

  aggiornaTimeline();
}

// Area geografica: la scelgo; se era già scelta, la tolgo (tornano tutte).
function cambiaFiltroArea(i) {
  if (filtroArea == areeGeografiche[i]) {
    filtroArea = "";
  } else {
    filtroArea = areeGeografiche[i];
  }

  aggiornaTimeline();
}

// Orbita: TUTTE (ultimo pulsante, indice 4) toglie il filtro, gli altri scelgono una sola orbita.
function cambiaFiltroOrbita(i) {
  if (i == 4) {
    filtroOrbita = "";
  } else {
    filtroOrbita = ordineOrbite[i];
  }

  aggiornaTimeline();
}










/* ==================================================
   TIMELINE E PULSANTE PLAY
   ================================================== */

// Anno corrispondente alla posizione orizzontale del mouse sullo slider.
function annoDaMouse() {
  let frazione = constrain((mouseX - zonaSlider.x0) / (zonaSlider.x1 - zonaSlider.x0), 0, 1);

  return round(lerp(annoMinimo, annoMassimo, frazione));
}

// Cambia l'anno selezionato (solo se è diverso) e aggiorna la pagina.
function impostaAnno(anno) {
  let nuovoAnno = constrain(anno, annoMinimo, annoMassimo);

  if (nuovoAnno != annoSelezionato) {
    annoSelezionato = nuovoAnno;
    aggiornaTimeline();
  }
}























/* ==================================================
   FILTRI NELL'INDIRIZZO (URL)
   ================================================== */

// Legge i filtri dall'indirizzo della pagina, se ci sono. Valori non validi vengono ignorati.
function leggiFiltriDaUrl() {
  let parametri = new URLSearchParams(window.location.search);

  let categoria = parametri.get("cat");
  if (categorieUtenti.includes(categoria)) {
    filtroCategoria = categoria;
  }

  let area = parametri.get("area");
  if (areeGeografiche.includes(area)) {
    filtroArea = area;
  }

  let orbita = parametri.get("orb");
  if (ordineOrbite.includes(orbita)) {
    filtroOrbita = orbita;
  }
}

// Scrive i filtri attivi nell'indirizzo, senza ricaricare la pagina. Così il link copiato contiene la selezione.
function aggiornaUrlFiltri() {
  let parametri = new URLSearchParams();

  if (filtroCategoria != "") {
    parametri.set("cat", filtroCategoria);
  }
  if (filtroArea != "") {
    parametri.set("area", filtroArea);
  }
  if (filtroOrbita != "") {
    parametri.set("orb", filtroOrbita);
  }

  // Senza filtri l'indirizzo resta quello della pagina; con i filtri si aggiungono "?" e i parametri.
  let nuovoIndirizzo = window.location.pathname;
  let query = parametri.toString();

  if (query != "") {
    nuovoIndirizzo = nuovoIndirizzo + "?" + query;
  }

  window.history.replaceState(null, "", nuovoIndirizzo);
}

// Ricalcola contatore, barre e torta in base a annoSelezionato e ai filtri, poi ridisegna la pagina.
function aggiornaTimeline() {
  calcolaStatistiche();
  aggiornaUrlFiltri();
  redraw();
}

// Barra spaziatrice: avvia o mette in pausa il PLAY, come il clic sul pulsante.
function keyPressed() {
  if (key == " ") {
    premiPlay();
    return false; // evita che la pagina scorra
  }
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
  redraw();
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
    redraw();
  }
}