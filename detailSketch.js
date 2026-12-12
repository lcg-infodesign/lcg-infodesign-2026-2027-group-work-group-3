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
  "Commerciale": "#7ae664",
  "Governativo": "#4b7beb",
  "Militare": "#ff6b89",
  "Civile": "#c47ef6",
  "Altro / ibridi": "#75fafb"
};

// Illustrazioni SVG delle categorie
let illustrazioneCommerciale;
let illustrazioneGovernativo;
let illustrazioneMilitare;
let illustrazioneCivile;
let illustrazioneAltro;



/* ==================================================
   TRADUZIONE
   ================================================== */

// CATEGORIE
let nomiUtenti = {
  'Commercial': 'Commerciale',
  'Government': 'Governativo',
  'Military': 'Militare',
  'Civil': 'Civile',
};

// PURPOSE a cosa serve il satellite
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

// TYPE OF ORBIT, inclinazione o tipo di orbita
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

// TRADUZIONE DEI NOMI DEI PAESI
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

// Traduce un valore del CSV usando una delle tabelle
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




/* ==================================================
   COLORI, FONT E MISURE DELLA PAGINA DI DETTAGLIO
   ================================================== */

const palette = {
  sfondo: "#050a0a",
  pannello: "#0a0c11",
  testo: "#e2e9e8",
  linea: "#585d5c",
  lineaSottile: "#263233",
  giallo: "#f6e94f",
};

// Font collegati in style.css con @font-face.
const fontMono = "IBM Plex Mono Locale";
const fontDisplay = "Array Locale";

// Altezza della navbar in alto (uguale a .topbar in style.css), non parte del canvas.
let altezzaTopbar = 56;

// La pagina è disegnata con le coordinate dell'immagine di riferimento (2576 px di larghezza).
// scale() la adatta alla finestra; yPartenza è la posizione della navbar nell'immagine.
const larghezzaPagina = 2576;
const altezzaPagina = 1369;
const yPartenza = 80;
let scala = 1;
let spostamentoX = 0;
let spostamentoY = 0;

// Intervallo di anni dell'istogramma dei lanci (come la timeline della homepage).
const annoMinimo = 1974;
const annoMassimo = 2023;

// Aree geografiche (stessa suddivisione della homepage)
const areeGeografiche = ["USA", "EUROPA", "CINA", "RUSSIA", "MULTINAZIONALI", "ALTRO"];
const paesiEuropei = [
  "Austria", "Belgio", "Bielorussia", "Bulgaria", "Danimarca", "Estonia", "Finlandia", "Francia",
  "Germania", "Grecia", "Italia", "Lituania", "Lussemburgo", "Monaco", "Norvegia", "Paesi Bassi",
  "Polonia", "Regno Unito", "Repubblica Ceca", "Slovenia", "Spagna", "Svezia", "Svizzera", "Ucraina",
  "Ungheria", "ESA", "EUMETSAT", "EADS CASA Espacio",
];


/* ==================================================
   SATELLITE SELEZIONATO E DATI CALCOLATI
   ================================================== */

// Satellite scelto nella homepage (arriva dall'indirizzo della pagina).
let selectedNorad;
let selectedRow = -1;
let selectedSatellite;

// Categoria del satellite e suo colore
let categoria;
let coloreCategoria;

// Totale dei satelliti del CSV (base delle percentuali)
let totale = 0;

// Numeri calcolati sui dati
let lanciPerAnno = []; // satelliti lanciati in ogni anno, da annoMinimo a annoMassimo
let numeroCategoria = 0; // satelliti della stessa categoria
let numeroScopo = 0; // satelliti con lo stesso scopo
let numeroContraente = 0; // satelliti dello stesso contraente
let numeroSito = 0; // satelliti lanciati dallo stesso luogo
let numeroVettore = 0; // satelliti lanciati con lo stesso razzo
let conteggiAree = [0, 0, 0, 0, 0, 0]; // satelliti per area geografica del contraente
let areaContraente = 5; // area geografica del contraente del satellite selezionato

// Classifiche: elenchi di {nome, numero} ordinati dal più grande al più piccolo
let classificaSiti = [];
let classificaVettori = [];
let classificaScopi = [];

// Icone informative accanto ai titoli delle sezioni: zone sensibili in pixel (ricalcolate a ogni disegno)
// e sezione del glossario (About) sotto il mouse ("" = nessuna).
let zoneSezioni = [];
let hoverSezione = "";

// Illustrazione delle orbite: zona sensibile in pixel, stato dell'animazione e contatore che fa da timer.
let zonaOrbite = { x: 0, y: 0, r: 140 };
let animazioneOrbite = false;
let contatoreOrbite = 0;


/* ==================================================
   CARICAMENTO DEL CSV E SELEZIONE DEL SATELLITE
   ================================================== */

async function setup() {

  // Il canvas occupa tutta la finestra sotto la navbar, come nella homepage.
  let canvas = createCanvas(windowWidth, windowHeight - altezzaTopbar);
  canvas.id("detailCanvas");
  canvas.class("detail-canvas");

  noLoop();

  angleMode(DEGREES);



    // Caricamento delle illustrazioni: una per categoria
  illustrazioneCommerciale = await loadImage("assets/commerciale.svg");
  illustrazioneGovernativo = await loadImage("assets/governativo.svg");
  illustrazioneMilitare = await loadImage("assets/militare.svg");
  illustrazioneCivile = await loadImage("assets/civile.svg");
  illustrazioneAltro = await loadImage("assets/altro.svg");



  //---------------------------------
  // CARICAMENTO DEL CSV E CREAZIONE DELL'ARRAY DI SATELLITI
  data = await loadTable("assets/satelliti.csv", ";", "header");

  // Leggo ogni riga e salvo un oggetto per satellite, traducendo subito i nomi inglesi in italiano.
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

    satellites.push(satellite);
  }

  console.log("Satelliti caricati:", satellites.length);

  //---------------------------------
  // SELEZIONE DEL SATELLITE 

  // Legge il parametro passato nell'URL dalla homepage: ?norad=
  let params = getURLParams();

  // salvo la selezione; decodeURIComponent riporta i codici dell'URL (es. "%20") ai caratteri normali
  selectedNorad = decodeURIComponent(params.norad);

  // Trovo il satellite
  for (let rowNumber = 0; rowNumber < data.getRowCount(); rowNumber++) {
    let norad = data.getString(rowNumber, "NORAD Number");

    if (norad == selectedNorad) {
      selectedRow = rowNumber;
    }
  }

  // Se il satellite esiste calcolo categoria, colore e tutti i numeri della pagina.
  if (selectedRow >= 0) {
    selectedSatellite = satellites[selectedRow];
    categoria = categoriaUtenti(selectedSatellite.utenti);
    coloreCategoria = colors[categoria];
    calcolaDati();
  }

  redraw();
}


/* ==================================================
   CALCOLO DEI DATI
   ================================================== */

// Conta, in un solo ciclo sul CSV, tutto ciò che serve ai confronti del satellite con gli altri.
function calcolaDati() {
  totale = data.getRowCount();

  // Valori del satellite selezionato che servono per i confronti
  let contraente = data.getString(selectedRow, "Contractor");
  let sito = data.getString(selectedRow, "Launch Site");
  let vettore = data.getString(selectedRow, "Launch Vehicle");

  // Un posto per ogni anno, da annoMinimo a annoMassimo
  for (let anno = annoMinimo; anno <= annoMassimo; anno++) {
    lanciPerAnno.push(0);
  }

  // Elenchi dei valori di tutte le righe: servono alle classifiche
  let listaSiti = [];
  let listaVettori = [];
  let listaScopi = [];

  for (let i = 0; i < totale; i++) {
    let satellite = satellites[i];

    if (categoriaUtenti(satellite.utenti) == categoria) {
      numeroCategoria += 1;
    }
    if (satellite.scopo == selectedSatellite.scopo) {
      numeroScopo += 1;
    }
    if (data.getString(i, "Contractor") == contraente) {
      numeroContraente += 1;
    }
    if (data.getString(i, "Launch Site") == sito) {
      numeroSito += 1;
    }
    if (data.getString(i, "Launch Vehicle") == vettore) {
      numeroVettore += 1;
    }

    // Lanci per anno (i satelliti senza anno non vengono contati)
    if (satellite.annoLancio >= annoMinimo && satellite.annoLancio <= annoMassimo) {
      lanciPerAnno[satellite.annoLancio - annoMinimo] += 1;
    }

    // Area geografica del contraente
    let paeseContraente = traduci(nomiPaesi, data.getString(i, "Country of Contractor"));
    conteggiAree[areaGeografica(paeseContraente)] += 1;

    listaSiti.push(data.getString(i, "Launch Site"));
    listaVettori.push(data.getString(i, "Launch Vehicle"));
    listaScopi.push(satellite.scopo);
  }

  areaContraente = areaGeografica(traduci(nomiPaesi, data.getString(selectedRow, "Country of Contractor")));

  classificaSiti = classifica(listaSiti);
  classificaVettori = classifica(listaVettori);
  classificaScopi = classifica(listaScopi);
}

// Dato un elenco di valori ripetuti, restituisce {nome, numero} per ogni valore, dal più frequente al meno.
function classifica(valori) {
  let conteggi = {};

  for (let i = 0; i < valori.length; i++) {
    if (conteggi[valori[i]] == undefined) {
      conteggi[valori[i]] = 0;
    }
    conteggi[valori[i]] += 1;
  }

  let elenco = [];
  for (let nome in conteggi) {
    elenco.push({ nome: nome, numero: conteggi[nome] });
  }

  // Ordino dal più grande al più piccolo 
  for (let g = 0; g < elenco.length - 1; g++) {
    for (let i = 0; i < elenco.length - 1 - g; i++) {
      if (elenco[i].numero < elenco[i + 1].numero) {
        let temporaneo = elenco[i];
        elenco[i] = elenco[i + 1];
        elenco[i + 1] = temporaneo;
      }
    }
  }

  return elenco;
}

// Posizione di un nome dentro una classifica (-1 se non c'è).
function posizioneInClassifica(elenco, nome) {
  for (let i = 0; i < elenco.length; i++) {
    if (elenco[i].nome == nome) {
      return i;
    }
  }
  return -1;
}

// Se il satellite ha più paesi o utenti diversi insieme ("A / B") la categoria è "Altro / ibridi".
function categoriaUtenti(utenti) {
  if (utenti.includes("/")) {
    return "Altro / ibridi";
  }

  return utenti;
}

// Area geografica di un paese. Restituisce la posizione in areeGeografiche (come nella homepage).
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


/* ==================================================
   DISEGNO DELLA PAGINA
   ================================================== */

function draw() {
  background(palette.sfondo);

  if (data == undefined) {
    return;
  }

  calcolaLayout();

  // Se l'indirizzo non indica nessun satellite lo dico
  if (selectedRow < 0) {
    scrivi("Nessun satellite trovato per questa selezione.", 30, 40, 16, palette.testo, LEFT, fontMono);
    return;
  }

  zoneSezioni = [];

  push();
  translate(spostamentoX, spostamentoY);
  scale(scala);
  translate(0, -yPartenza);

  disegnaTitolo();
  disegnaIllustrazione();
  disegnaMessaInOrbita();
  disegnaOrigine();
  disegnaMissione();
  disegnaAccordi();
  disegnaTraiettoria();

  pop();
}



// La pagina sta intera nella finestra mantenendo le proporzioni dell'immagine.
function calcolaLayout() {
  scala = min(width / larghezzaPagina, height / altezzaPagina);
  spostamentoX = (width - larghezzaPagina * scala) / 2;
  spostamentoY = (height - altezzaPagina * scala) / 2;

  // Zona dell'illustrazione delle orbite
  zonaOrbite = { x: spostamentoX + 2196 * scala, y: spostamentoY + (1155 - yPartenza) * scala, r: 140 * scala };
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

// Scrive un testo che va a capo da solo. y è il centro della prima riga
function scriviParagrafo(contenuto, x, y, dimensione, colore, larghezza) {
  noStroke();
  fill(colore);
  textFont(fontMono);
  textSize(dimensione);
  textLeading(dimensione * 1.2);
  textAlign(LEFT, TOP);
  text(contenuto, x, y - dimensione / 2, larghezza, dimensione * 5);
}

// Restituisce un colore uguale a quello dato ma più trasparente 
function conTrasparenza(colore, trasparenza) {
  let c = color(colore);
  c.setAlpha(trasparenza);
  return c;
}

// Scrive un numero con il punto delle migliaia
function formattaMigliaia(numero) {
  return String(numero).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Percentuale intera sul totale dei satelliti ("<1" se arrotondata a zero)
function percentuale(numero) {
  let p = round(numero / totale * 100);

  if (p == 0) {
    return "<1";
  }
  return p;
}

// Trasforma "2012-9-13" in "13/09/2012". Se mese o giorno mancano li salta.
function formattaData(testoData) {
  let parti = testoData.split("-");

  if (parti.length == 1) {
    return parti[0];
  }
  if (parti.length == 2) {
    return nf(int(parti[1]), 2) + "/" + parti[0];
  }
  return nf(int(parti[2]), 2) + "/" + nf(int(parti[1]), 2) + "/" + parti[0];
}


/* ==================================================
   ELEMENTI RIUTILIZZATI IN PIÙ SEZIONI
   ================================================== */

// Titolo di una sezione, nel colore della categoria, con a destra la "i" che porta al glossario nella pagina About.
function intestazione(testo, x, y, ancora) {
  scrivi(testo, x, y, 34, coloreCategoria, LEFT, fontMono);

  // Bordo destro del riquadro della sezione 
  let bordoDestro = 0;
  if (ancora == "messa-in-orbita") {
    bordoDestro = 1225;
  } else if (ancora == "origine") {
    bordoDestro = 1860;
  } else if (ancora == "missione") {
    bordoDestro = 2489;
  } else if (ancora == "accordi") {
    bordoDestro = 1857;
  } else if (ancora == "traiettoria") {
    bordoDestro = 2487;
  }

  // Allineamento dell i
  let xIcona = bordoDestro - 14;
  let yIcona = y - 2;

  noStroke();
  if (hoverSezione == ancora) {
    fill(palette.giallo);
  } else {
    fill(palette.lineaSottile);
  }
  circle(xIcona, yIcona, 28);

  if (hoverSezione == ancora) {
    scrivi("i", xIcona, yIcona, 18, palette.sfondo, CENTER, fontMono);
  } else {
    scrivi("i", xIcona, yIcona, 18, palette.testo, CENTER, fontMono);
  }

  // Zona sensibile in pixel e sezione del glossario a cui porta (id della sezione in about.html)
  zoneSezioni.push({ x: spostamentoX + xIcona * scala, y: spostamentoY + (yIcona - yPartenza) * scala, r: 14 * scala, ancora: ancora });
}

// Riquadro di una sezione
function riquadro(x, y, w, h) {
  fill(palette.pannello);
  stroke(palette.linea);
  strokeWeight(2);
  rect(x, y, w, h);
}

// Etichetta piccola sopra ai valori
function etichetta(testo, x, y) {
  scrivi(testo, x, y, 18, palette.testo, LEFT, fontMono);
}

// Valore di un dato: testo più grande, va a capo se è lungo
function valore(testo, x, y, larghezza) {
  scriviParagrafo(testo, x, y, 22, palette.testo, larghezza);
}

// Barra orizzontale
function barra(x, y, w, h, quota) {
  noStroke();
  fill(conTrasparenza(coloreCategoria, 70));
  rect(x, y, w, h);

  fill(palette.giallo);
  rect(x, y, max(w * quota, 8), h);
}

// Elenco di righe nome / numero, centrato sul valore del satellite (che è scritto più chiaro)
function disegnaClassifica(elenco, nomeSelezionato, righe, x, xNumero, yPrima) {
  let primo = posizioneInClassifica(elenco, nomeSelezionato) - floor(righe / 2);
  primo = constrain(primo, 0, max(elenco.length - righe, 0));

  for (let r = 0; r < righe; r++) {
    // Se l'elenco ha meno voci delle righe, le righe in più restano vuote
    if (primo + r < elenco.length) {
      let voce = elenco[primo + r];
      let y = yPrima + r * 22;
      let colore = conTrasparenza(palette.testo, 190);

      if (voce.nome == nomeSelezionato) {
        colore = palette.testo;
      }

      scrivi(voce.nome, x, y, 16, colore, LEFT, fontMono);
      scrivi(formattaMigliaia(voce.numero), xNumero, y, 16, colore, RIGHT, fontMono);
    }
  }
}


/* ==================================================
   TITOLO E ILLUSTRAZIONE
   ================================================== */

// Nome del satellite 
function disegnaTitolo() {
  let nome = selectedSatellite.nome.split(" (")[0].toUpperCase();

  // Se il nome è troppo lungo per la colonna dell'illustrazione, riduco il corpo
  let corpo = 90;
  textFont(fontDisplay);
  textSize(corpo);
  if (textWidth(nome) > 1150) {
    corpo = 90 * 1150 / textWidth(nome);
  }

  scrivi(nome, 72, 191, corpo, palette.testo, LEFT, fontDisplay);
}

// Illustrazione del satellite
function disegnaIllustrazione() {
  if (categoria == "Commerciale") {
    image(illustrazioneCommerciale, 315, 285, 860, 525);
  } else if (categoria == "Governativo") {
    image(illustrazioneGovernativo, 315, 285, 860, 525);
  } else if (categoria == "Militare") {
    image(illustrazioneMilitare, 315, 285, 860, 525);
  } else if (categoria == "Civile") {
    image(illustrazioneCivile, 315, 285, 860, 525);
  } else {
    image(illustrazioneAltro, 315, 285, 860, 525);
  }
}


/* ==================================================
   MESSA IN ORBITA
   ================================================== */

function disegnaMessaInOrbita() {
  intestazione("MESSA IN ORBITA", 70, 859, "messa-in-orbita");
  riquadro(70, 913, 1155, 487);

  // Data di lancio
  etichetta("DATA DI LANCIO", 107, 958);
  scrivi(formattaData(data.getString(selectedRow, "Date of Launch")), 107, 993, 22, palette.testo, LEFT, fontMono);

  // Istogramma dei lanci per anno: una barra per anno, il punto giallo è l'anno del satellite
  let passo = 467 / lanciPerAnno.length;
  let massimo = max(lanciPerAnno);

  noStroke();
  fill(conTrasparenza(coloreCategoria, 110));
  for (let i = 0; i < lanciPerAnno.length; i++) {
    let altezza = lanciPerAnno[i] / massimo * 100;
    rect(107 + i * passo, 1102 - altezza, passo - 1, altezza);
  }

  stroke(palette.linea);
  strokeWeight(2);
  line(107, 1102, 574, 1102);

  if (selectedSatellite.annoLancio >= annoMinimo && selectedSatellite.annoLancio <= annoMassimo) {
    noStroke();
    fill(palette.giallo);
    circle(107 + (selectedSatellite.annoLancio - annoMinimo + 0.5) * passo, 1102, 16);
  }

  scrivi(annoMinimo, 107, 1123, 16, palette.testo, LEFT, fontMono);
  scrivi(annoMassimo, 574, 1123, 16, palette.testo, RIGHT, fontMono);

  // Aspettativa di durata: se manca scrivo "//" e la nota
  etichetta("ASPETTATIVA DI DURATA", 107, 1213);
  let durata = data.getString(selectedRow, "Expected Lifetime (yrs.)");

  if (durata == "non reperibile") {
    scrivi("//", 107, 1245, 22, palette.testo, LEFT, fontMono);
    scrivi("Informazione non dichiarata", 109, 1365, 16, palette.testo, LEFT, fontMono);
  } else if (durata == "1") {
    scrivi("1 anno", 107, 1245, 22, palette.testo, LEFT, fontMono);
  } else {
    // Alcuni valori del CSV usano il punto come decimale: scrivo sempre la virgola
    scrivi(durata.replace(".", ",") + " anni", 107, 1245, 22, palette.testo, LEFT, fontMono);
  }

  // Luogo di lancio: testo e grafico a barre simmetrico (una barra per luogo, in giallo quello del satellite)
  let sito = data.getString(selectedRow, "Launch Site");
  etichetta("LUOGO DI LANCIO", 676, 958);
  valore(sito + " - " + formattaMigliaia(numeroSito) + " satelliti di " + formattaMigliaia(totale) + " lanciati qui", 678, 985, 490);

  let passoSiti = 490 / classificaSiti.length;
  let massimoSito = classificaSiti[0].numero;

  noStroke();
  for (let i = 0; i < classificaSiti.length; i++) {
    let altezza = max(classificaSiti[i].numero / massimoSito * 55, 1);

    if (classificaSiti[i].nome == sito) {
      fill(palette.giallo);
    } else {
      fill(conTrasparenza(coloreCategoria, 90));
    }
    rect(680 + i * passoSiti, 1085 - altezza, passoSiti * 0.5, altezza * 2);
  }

  // Razzo vettore: nome, barra con la quota di satelliti lanciati e classifica
  let vettore = data.getString(selectedRow, "Launch Vehicle");
  etichetta("RAZZO VETTORE", 678, 1211);
  valore(vettore, 678, 1243, 490);
  barra(680, 1270, 488, 20, numeroVettore / totale);
  scrivi(0, 678, 1307, 16, palette.testo, LEFT, fontMono);
  scrivi(formattaMigliaia(totale), 1170, 1307, 16, palette.testo, RIGHT, fontMono);
  disegnaClassifica(classificaVettori, vettore, 3, 679, 1170, 1334);
}


/* ==================================================
   ORIGINE
   ================================================== */

function disegnaOrigine() {
  intestazione("ORIGINE", 1308, 262, "origine");
  riquadro(1308, 310, 552, 468);

  etichetta("PAESE DI REGISTRAZIONE", 1340, 370);
  valore(selectedSatellite.paeseRegistro, 1340, 405, 490);

  etichetta("PAESE DEGLI OPERATORI", 1340, 523);
  valore(selectedSatellite.paeseOperatore, 1340, 558, 490);

  etichetta("OPERATORI E PROPRIETARI", 1340, 666);
  valore(selectedSatellite.operatore, 1340, 698, 490);
}


/* ==================================================
   MISSIONE
   ================================================== */

function disegnaMissione() {
  intestazione("MISSIONE", 1942, 261, "missione");
  riquadro(1941, 310, 548, 468);

  // Scopo = categoria del satellite: valore assoluto e percentuale sul totale
  etichetta("SCOPO", 1971, 348);
  valore(categoria + " - " + formattaMigliaia(numeroCategoria) + " su " + formattaMigliaia(totale) + " (" + percentuale(numeroCategoria) + "%)", 1972, 384, 498);
  barra(1972, 419, 490, 22, numeroCategoria / totale);

  // Utilizzo = a cosa serve il satellite: valore assoluto, percentuale e classifica
  etichetta("UTILIZZO", 1971, 500);
  valore(selectedSatellite.scopo + " - " + formattaMigliaia(numeroScopo) + " su " + formattaMigliaia(totale) + " (" + percentuale(numeroScopo) + "%)", 1972, 535, 498);
  barra(1972, 590, 490, 22, numeroScopo / totale);
  disegnaClassifica(classificaScopi, selectedSatellite.scopo, 5, 1971, 2451, 643);
}


/* ==================================================
   ACCORDI
   ================================================== */

function disegnaAccordi() {
  intestazione("ACCORDI", 1308, 859, "accordi");
  riquadro(1306, 913, 551, 487);

  // Contraente
  etichetta("CONTRAENTE", 1333, 955);
  valore(data.getString(selectedRow, "Contractor"), 1333, 989, 490);

  // Testo sopra ai pallini, alla stessa altezza della seconda riga di "luogo di lancio" (985 + 22 * 1,2)
  let testoSatelliti = " satelliti in orbita";
  if (numeroContraente == 1) {
    testoSatelliti = " satellite in orbita";
  }
  scrivi("Possiede " + formattaMigliaia(numeroContraente) + testoSatelliti, 1335, 1011, 16, conTrasparenza(palette.testo, 190), LEFT, fontMono);

  // Un pallino giallo per ogni satellite del contraente: al massimo 24 per riga e 4 righe (96 pallini)
  noStroke();
  fill(palette.giallo);
  for (let i = 0; i < min(numeroContraente, 96); i++) {
    circle(1345 + (i % 24) * 20, 1060 + floor(i / 24) * 28, 16);
  }

  // Paese del contraente: barra divisa nelle 6 aree, con l'area del satellite evidenziata
  etichetta("PAESE DEL CONTRAENTE", 1335, 1211);
  valore(traduci(nomiPaesi, data.getString(selectedRow, "Country of Contractor")), 1336, 1244, 485);

  let x = 1336;
  noStroke();
  for (let i = 0; i < areeGeografiche.length; i++) {
    let larghezza = conteggiAree[i] / totale * 485;

    fill(conTrasparenza(coloreCategoria, 70 + i * 35));
    rect(x, 1267, larghezza, 22);

    if (i == areaContraente) {
      noFill();
      stroke(palette.giallo);
      strokeWeight(2);
      rect(x, 1267, larghezza, 22);
      noStroke();
    }

    x += larghezza;
  }

  // Legenda su due colonne
  for (let i = 0; i < areeGeografiche.length; i++) {
    let xPunto = 1344 + floor(i / 3) * 320;
    let yRiga = 1324 + (i % 3) * 22;

    noStroke();
    fill(conTrasparenza(coloreCategoria, 70 + i * 35));
    circle(xPunto, yRiga, 12);

    let colore = conTrasparenza(palette.testo, 160);
    if (i == areaContraente) {
      noFill();
      stroke(palette.giallo);
      strokeWeight(2);
      circle(xPunto, yRiga, 12);
      colore = palette.testo;
    }

    scrivi(areeGeografiche[i], xPunto + 18, yRiga, 16, colore, LEFT, fontMono);
  }
}


/* ==================================================
   TRAIETTORIA
   ================================================== */

function disegnaTraiettoria() {
  intestazione("TRAIETTORIA", 1943, 863, "traiettoria");
  riquadro(1941, 914, 546, 487);

  // Classe di orbita e fascia di quota
  let classe = selectedSatellite.classeOrbita;
  let quota = "";
  if (classe == "LEO") {
    quota = " - 160 - 2.000 km";
  } else if (classe == "MEO") {
    quota = " - 2.000 - 35.786 km";
  } else if (classe == "GEO") {
    quota = " - 35.786 km";
  } else if (classe == "HEO") {
    quota = " - orbita ellittica";
  }

  etichetta("ORBITA", 1970, 955);
  valore(classe + quota, 1971, 990, 490);

  disegnaIllustrazioneOrbite();

  etichetta("TIPOLOGIA DI ORBITA", 1971, 1327);
  valore(selectedSatellite.tipoOrbita, 1972, 1363, 490);
}


function disegnaIllustrazioneOrbite() {
  let cx = 2196;
  let cy = 1155;
  let classe = selectedSatellite.classeOrbita;
  let inclinazione = -14; // inclinazione dell'ellisse HEO

// Continua a girare
  loop();
  // Timer
  contatoreOrbite += 1;
  // Per cambiare la velocità basta cambiare il 2.
  let angolo = 1 + contatoreOrbite * 2;

  // Orbite circolari
  let nomiOrbite = ["LEO", "MEO", "GEO"];
  let raggiOrbite = [79, 107, 134];

  noFill();
  for (let i = 0; i < nomiOrbite.length; i++) {
    if (nomiOrbite[i] == classe) {
      stroke(palette.giallo);
      strokeWeight(3);
    } else {
      stroke(conTrasparenza(palette.testo, 110));
      strokeWeight(1.5);
    }
    circle(cx, cy, raggiOrbite[i] * 2);
  }

  // Orbita HEO: ellisse tratteggiata e inclinata
  if (classe == "HEO") {
    stroke(palette.giallo);
    strokeWeight(3);
  } else {
    stroke(conTrasparenza(palette.testo, 110));
    strokeWeight(1.5);
  }
  drawingContext.setLineDash([6, 8]);
  push();
  translate(cx, cy);
  rotate(inclinazione);
  ellipse(0, 0, 280, 210);
  pop();
  drawingContext.setLineDash([]);

  // Nomi delle orbite
  for (let i = 0; i < nomiOrbite.length; i++) {
    let colore = conTrasparenza(palette.testo, 160);
    if (nomiOrbite[i] == classe) {
      colore = palette.giallo;
    }
    scrivi(nomiOrbite[i], cx, cy - raggiOrbite[i] + 9, 12, colore, CENTER, fontMono);
  }

  let coloreHeo = conTrasparenza(palette.testo, 160);
  if (classe == "HEO") {
    coloreHeo = palette.giallo;
  }
  scrivi("HEO", cx + 152, cy - 40, 12, coloreHeo, LEFT, fontMono);

  // Terra al centro
  stroke(palette.linea);
  strokeWeight(2);
  fill(palette.pannello);
  circle(cx, cy, 20);
  noStroke();
  fill(palette.linea);
  circle(cx, cy, 9);

  // Satellite: pallino giallo sull'orbita della sua classe
  let xSat = 0;
  let ySat = 0;

  if (classe == "HEO") {
    // Punto dell'ellisse (semiassi 140 e 105) ruotato come l'ellisse disegnata
    let ex = 140 * cos(angolo);
    let ey = 105 * sin(angolo);
    xSat = cx + ex * cos(inclinazione) - ey * sin(inclinazione);
    ySat = cy + ex * sin(inclinazione) + ey * cos(inclinazione);
  } else {
    // Cerchio: raggio dell'orbita della classe (LEO se non riconosciuta)
    let raggio = 79;
    if (classe == "MEO") {
      raggio = 107;
    } else if (classe == "GEO") {
      raggio = 134;
    }
    xSat = cx + raggio * cos(angolo);
    ySat = cy + raggio * sin(angolo);
  }

  fill(palette.giallo);
  circle(xSat, ySat, 16);
}


/* ==================================================
  INTERAZIONI
   ================================================== */


// Il disegno si aggiorna solo quando il mouse entra o esce da un'icona "i".
function mouseMoved() {
  // Se il mouse è su una "i", salvo la sezione del glossario a cui porta
  let sezione = "";
  for (let i = 0; i < zoneSezioni.length; i++) {
    if (dist(mouseX, mouseY, zoneSezioni[i].x, zoneSezioni[i].y) < zoneSezioni[i].r) {
      sezione = zoneSezioni[i].ancora;
    }
  }

  if (sezione != hoverSezione) {
    hoverSezione = sezione;

    if (hoverSezione != "") {
      cursor(HAND);
    } else {
      cursor(ARROW);
    }
  }
}

// Il click su una "i" accanto a un titolo porta alla sezione del glossario nella pagina About.
function mousePressed() {
  for (let i = 0; i < zoneSezioni.length; i++) {
    if (dist(mouseX, mouseY, zoneSezioni[i].x, zoneSezioni[i].y) < zoneSezioni[i].r) {
      window.location.href = "about.html#" + zoneSezioni[i].ancora;
    }
  }
}
