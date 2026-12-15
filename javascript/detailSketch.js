// Le funzioni usate anche dalle altre pagine (traduci, scrivi, conTrasparenza, formattaMigliaia, categoriaUtenti, areaGeografica, tornaIndietro) sono in zFunzioni.js.

/* ==================================================
   DATI E VARIABILI GENERALI
   ================================================== */

// Array che contiene tutti i satelliti letti dal CSV.
let satellites = [];
let data;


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

// Altezza della navbar.
let altezzaTopbar = 56;

// Tutte le misure della pagina.
let xPagina = 28;
let lPagina = 1000;
let gutter = 34;
let lColonna = 224;
let xColonnaA = 28;
let lColonnaA = 482;
let xColonnaB = 544;
let lColonnaB = 224;
let xColonnaC = 802;
let lColonnaC = 224;

// Corpo dei testi
let corpoTitolo = 50;
let corpoIntestazione = 19;
let corpoValore = 13;
let corpoEtichetta = 11;
let corpoPiccolo = 11;
let corpoOrbita = 9;

// Misure che dipendono dal corpo dei testi e dalla larghezza della pagina
let paddingRiquadro = 20; // margine interno dei riquadri, uguale sui quattro lati
let distanzaTitoloRiquadro = 26; // dal titolo di una sezione al bordo superiore del suo riquadro
let margineVerticalePagina = 30; // sopra il nome del satellite e sotto i riquadri bassi
let distanzaEtichettaValore = 20; // dal centro di un'etichetta al centro del suo valore
let inizioValore = 14; // dal centro di un'etichetta al bordo alto del suo valore
let altezzaBarra = 12; // barre orizzontali
let diametroPunto = 10; // pallino giallo dell'istogramma e delle orbite

// Coordinate verticali dei titoli e dei riquadri
let yTitoloSatellite = 60;
let yPulsanteIndietro = 100;
let yTitoliAlti = 100;
let yRigaAlta = 130;
let hRigaAlta = 270;
let yTitoliBassi = 480;
let yRigaBassa = 510;
let hRigaBassa = 280;

// Intervallo di anni dell'istogramma dei lanci.
const annoMinimo = 1974;
const annoMassimo = 2023;

// Aree geografiche.
const areeGeografiche = ["USA", "EUROPA", "CINA", "RUSSIA", "MULTINAZIONALI", "ALTRO"];


/* ==================================================
   SATELLITE SELEZIONATO E DATI CALCOLATI
   ================================================== */

// Satellite scelto nella homepage (arriva dal norad).
let selectedNorad;
let selectedRow = -1;//con undefined non funziona
let selectedSatellite;

// Categoria del satellite e suo colore
let categoria;
let coloreCategoria;

// Totale dei satelliti del CSV 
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
// Pulsante TORNA INDIETRO sotto il nome del satellite
let zonaIndietro = { x: 0, y: 0, w: 0, h: 0 };
let hoverIndietro = false;

// Illustrazione delle orbite: contatore che fa da timer.
let contatoreOrbite = 0;


/* ==================================================
   CARICAMENTO DEL CSV E SELEZIONE DEL SATELLITE
   ================================================== */

async function setup() {

  // Blocco lo scroll: la pagina sta tutta nella finestra
  document.documentElement.style.overflow = "hidden";
  document.body.style.overflow = "hidden";

  // Il canvas occupa tutta la finestra sotto la navbar
  let canvas = createCanvas(windowWidth, windowHeight - altezzaTopbar);
  canvas.id("detailCanvas");
  canvas.class("detail-canvas");

  noLoop();

  angleMode(DEGREES);


  // Caricamento delle illustrazioni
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

  // salvo la selezione
  selectedNorad = decodeURIComponent(params.norad);

  // Trovo il satellite
  for (let rowNumber = 0; rowNumber < data.getRowCount(); rowNumber++) {
    let norad = data.getString(rowNumber, "NORAD Number");

    if (norad == selectedNorad) {
      selectedRow = rowNumber;
    }
  }

  // Se il satellite esiste calcola categoria, colore e tutti i numeri della pagina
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

    // Lanci per anno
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

// Dato un elenco di valori li classifica, restituisce {nome, numero} per ogni valore, dal più frequente al meno.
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

  disegnaTitolo();
  disegnaTornaIndietro();
  disegnaIllustrazione();
  disegnaMessaInOrbita();
  disegnaOrigine();
  disegnaMissione();
  disegnaAccordi();
  disegnaTraiettoria();
}


// La pagina sta intera nella finestra. Va dal bordo di SATELLITI alla fine di TEAM
function calcolaLayout() {
  // Posizioni nella navbar SATELLITI parte a 28 px dal bordo sinistro (padding della .topbar),
  // TEAM finisce a 26 px dal bordo destro (16 px di padding della .topbar e 10 px della .topnav).
  xPagina = 28;
  lPagina = (windowWidth - 26) - xPagina;

  // 4 colonne uguali e 3 gutter. La colonna A occupa le prime due colonne e il gutter in mezzo,
  // B e C una colonna ciascuna. L'ultima colonna finisce alla fine di TEAM.
  gutter = round(lPagina * 0.034);
  lColonna = round((lPagina - 3 * gutter) / 4);

  xColonnaA = xPagina;
  lColonnaA = 2 * lColonna + gutter;
  xColonnaB = xPagina + 2 * lColonna + 2 * gutter;
  lColonnaB = lColonna;
  xColonnaC = xPagina + 3 * lColonna + 3 * gutter;
  lColonnaC = xPagina + lPagina - xColonnaC;

  // Altezza del canvas, sotto la navbar
  let altezzaCanvas = windowHeight - altezzaTopbar;

  // Corpo dei testi
  corpoTitolo = 50;
  corpoIntestazione = 19;
  corpoValore = 13;
  corpoEtichetta = 11;
  corpoPiccolo = 11;
  corpoOrbita = 9;

  // Misure che seguono i testi
  paddingRiquadro = max(12, round(lPagina * 0.02));
  distanzaTitoloRiquadro = round(corpoIntestazione * 1.5);
  distanzaEtichettaValore = round(corpoValore * 1.55);
  inizioValore = distanzaEtichettaValore - round(corpoValore / 2);
  altezzaBarra =corpoPiccolo;
  diametroPunto = corpoPiccolo;
  margineVerticalePagina = 14;

  // Nome del satellite: il bordo alto delle lettere sta a margineVerticalePagina sotto la navbar.
  yTitoloSatellite = margineVerticalePagina +corpoTitolo;
  yPulsanteIndietro = yTitoloSatellite + round(corpoTitolo * 0.75);

  // I titoli ORIGINE e MISSIONE stanno alla stessa altezza di TORNA INDIETRO, con il riquadro sotto
  yTitoliAlti = yPulsanteIndietro;
  yRigaAlta = yTitoliAlti + distanzaTitoloRiquadro;

  // Spazio tra i riquadri alti e quelli bassi: lo spazio sopra il titolo basso più la distanza dal suo riquadro
  let spazioTraRighe = corpoIntestazione * 2 + distanzaTitoloRiquadro;

  // Bordo inferiore dei riquadri bassi: sotto resta lo stesso margine che c'è sopra il titolo
  let yFondoRiquadriBassi = altezzaCanvas - margineVerticalePagina;
  let spazioPerRiquadri = max(round(lPagina * 0.296), yFondoRiquadriBassi - yRigaAlta - spazioTraRighe);

  // I riquadri riempiono l'altezza che resta
  hRigaAlta = round(spazioPerRiquadri * 0.5);
  hRigaBassa = spazioPerRiquadri - hRigaAlta;



  // Fila bassa: i titoli (MESSA IN ORBITA, ACCORDI, TRAIETTORIA) stanno sopra i loro riquadri
  yRigaBassa = yRigaAlta + hRigaAlta + spazioTraRighe;
  yTitoliBassi = yRigaBassa - distanzaTitoloRiquadro;
}


// Spezza un testo in righe che stanno dentro la larghezza data
function dividiInRighe(contenuto, larghezza, dimensione) {
  textFont(fontMono);
  textSize(dimensione);

  let testo = String(contenuto).trim();
  if (testo == "") {
    return [""];
  }

  // Si può andare a capo anche dopo "/" (elenchi di paesi o di enti)
  let parole = testo.replace(/\//g, "/ ").replace(/\s+/g, " ").split(" ");
  let righe = [];
  let rigaCorrente = "";

  for (let i = 0; i < parole.length; i++) {
    let parola = parole[i];
    let prova = rigaCorrente + " " + parola;
    if (rigaCorrente == "") {
      prova = parola;
    }

    if (textWidth(prova) <= larghezza) {
      rigaCorrente = prova;
    } else {
      if (rigaCorrente != "") {
        righe.push(rigaCorrente);
      }
      if (textWidth(parola) > larghezza) {
        let pezzo = "";
        for (let c = 0; c < parola.length; c++) {
          if (textWidth(pezzo + parola[c]) <= larghezza) {
            pezzo += parola[c];
          } else {
            righe.push(pezzo);
            pezzo = parola[c];
          }
        }
        rigaCorrente = pezzo;
      } else {
        rigaCorrente = parola;
      }
    }
  }

  if (rigaCorrente != "") {
    righe.push(rigaCorrente);
  }

  return righe;
}

// Accorcia un testo su singola riga con "..." solo se supera lo spazio disponibile
function troncaTesto(contenuto, larghezzaMax, dimensione) {
  textFont(fontMono);
  textSize(dimensione);
  let testo = String(contenuto).trim();

  if (textWidth(testo) <= larghezzaMax) {
    return testo;
  }

  while (testo.length > 0 && textWidth(testo + "...") > larghezzaMax) {
    testo = testo.substring(0, testo.length - 1).trim();
  }
  return testo + "...";
}

// Disegna un testo su più righe e restituisce la y dove finisce il blocco
function scriviBloccoTesto(contenuto, x, yAlto, dimensioneIniziale, colore, larghezza, altezzaMax) {
  let dimensione = dimensioneIniziale;
  let interlinea = dimensione * 1.22;
  let righe = dividiInRighe(contenuto, larghezza, dimensione);

  // Se il testo è troppo lungo riduco il corpo, ma non sotto il minimo leggibile
  let corpoMinimo = 11;
  while (righe.length * interlinea > altezzaMax && dimensione > corpoMinimo) {
    dimensione -= 1;
    interlinea = dimensione * 1.2;
    righe = dividiInRighe(contenuto, larghezza, dimensione);
  }

  let maxRighe = max(1, floor(altezzaMax / interlinea));
  if (righe.length > maxRighe) {
    righe = righe.slice(0, maxRighe);
    righe[maxRighe - 1] = troncaTesto(righe[maxRighe - 1], larghezza, dimensione);
  }

  noStroke();
  fill(colore);
  textFont(fontMono);
  textSize(dimensione);
  textAlign(LEFT, TOP);

  for (let i = 0; i < righe.length; i++) {
    text(righe[i], x, yAlto + i * interlinea);
  }

  return yAlto + righe.length * interlinea;
}

// Scrive un testo che va a capo da solo. y è il centro della prima riga
function scriviParagrafo(contenuto, x, y, dimensione, colore, larghezza, altezzaMax) {
  let limiteAltezza = dimensione * 5;
  if (altezzaMax != undefined) {
    limiteAltezza = altezzaMax;
  }
  return scriviBloccoTesto(contenuto, x, y - dimensione / 2, dimensione, colore, larghezza, limiteAltezza);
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
  scrivi(testo, x, y, corpoIntestazione, coloreCategoria, LEFT, fontMono);

  // Bordo destro del riquadro della sezione
  let bordoDestro = 0;
  if (ancora == "messa-in-orbita") {
    bordoDestro = xColonnaA + lColonnaA;
  } else if (ancora == "origine") {
    bordoDestro = xColonnaB + lColonnaB;
  } else if (ancora == "missione") {
    bordoDestro = xColonnaC + lColonnaC;
  } else if (ancora == "accordi") {
    bordoDestro = xColonnaB + lColonnaB;
  } else if (ancora == "traiettoria") {
    bordoDestro = xColonnaC + lColonnaC;
  }

  // L'icona sta a filo del bordo destro: il centro è a mezzo diametro dal bordo
  let diametroIcona = corpoIntestazione;
  let xIcona = bordoDestro - diametroIcona / 2;
  let yIcona = y - 1;

  // Cerchio della i
  stroke(palette.testo);
  strokeWeight(1);
  if (hoverSezione == ancora) {
    fill(palette.giallo);
  } else {
    fill(palette.lineaSottile);
  }
  circle(xIcona, yIcona, diametroIcona);
  noStroke();

  if (hoverSezione == ancora) {
    scrivi("i", xIcona, yIcona, round(diametroIcona * 0.6), palette.sfondo, CENTER, fontMono);
  } else {
    scrivi("i", xIcona, yIcona, round(diametroIcona * 0.6), palette.testo, CENTER, fontMono);
  }

  // Zona sensibile e sezione del glossario a cui porta (id della sezione in about.html)
  zoneSezioni.push({ x: xIcona, y: yIcona, r: diametroIcona / 2, ancora: ancora });
}

// Riquadro di una sezione
function riquadro(x, y, w, h) {
  fill(palette.pannello);
  stroke(palette.linea);
  strokeWeight(1);
  rect(x, y, w, h);
}

// Etichetta piccola sopra ai valori
function etichetta(testo, x, y) {
  scrivi(testo, x, y, corpoEtichetta, palette.testo, LEFT, fontMono);
}

// Valore di un dato: testo più grande, va a capo se è lungo e restituisce dove finisce in verticale
function valore(testo, x, y, larghezza, altezzaMax) {
  return scriviParagrafo(testo, x, y, corpoValore, palette.testo, larghezza, altezzaMax);
}

// Barra orizzontale
function barra(x, y, w, h, quota) {
  noStroke();
  fill(conTrasparenza(coloreCategoria, 70));
  rect(x, y, w, h);

  fill(palette.giallo);
  rect(x, y, max(w * quota, 4), h);
}

// Elenco di righe nome / numero, centrato sul valore del satellite (che è scritto più chiaro)
function disegnaClassifica(elenco, nomeSelezionato, righe, x, xNumero, yPrima, passoRiga) {
  let passo = round(corpoPiccolo * 1.5);
  if (passoRiga != undefined) {
    passo = passoRiga;
  }
  let primo = posizioneInClassifica(elenco, nomeSelezionato) - floor(righe / 2);
  primo = constrain(primo, 0, max(elenco.length - righe, 0));

  for (let r = 0; r < righe; r++) {
    // Se l'elenco ha meno voci delle righe, le righe in più restano vuote
    if (primo + r < elenco.length) {
      let voce = elenco[primo + r];
      let y = yPrima + r * passo;
      let colore = conTrasparenza(palette.testo, 190);

      if (voce.nome == nomeSelezionato) {
        colore = palette.testo;
      }

      // Accorcio i nomi lunghi, così non toccano i numeri a destra
      let testoNumero = formattaMigliaia(voce.numero);
      textFont(fontMono);
      textSize(corpoPiccolo);
      let spazioNome = (xNumero - x) - textWidth(testoNumero) - round(corpoPiccolo * 0.9);
      let nomePulito = troncaTesto(voce.nome, spazioNome, corpoPiccolo);

      scrivi(nomePulito, x, y, corpoPiccolo, colore, LEFT, fontMono);
      scrivi(testoNumero, xNumero, y, corpoPiccolo, colore, RIGHT, fontMono);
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
  let corpo = corpoTitolo;
  textFont(fontDisplay);
  textSize(corpo);
  if (textWidth(nome) > lColonnaA) {
    corpo = corpoTitolo * lColonnaA / textWidth(nome);
  }

  scrivi(nome, xPagina, yTitoloSatellite, corpo, palette.testo, LEFT, fontDisplay);
}

// Pulsante TORNA INDIETRO sotto il nome del satellite
function disegnaTornaIndietro() {
  let testo = "← TORNA INDIETRO";
  let xTesto = xPagina;
  let yTesto = yPulsanteIndietro;

  // Zona sensibile in pixel del canvas.
  // Con textAlign(LEFT, CENTER) la y è il centro della riga, quindi la zona parte mezza altezza sopra.
  textFont(fontMono);
  textSize(corpoValore);
  let larghezza = textWidth(testo);
  let altezza = round(corpoValore * 1.5);
  zonaIndietro = {
    x: xTesto,
    y: yTesto - altezza / 2,
    w: larghezza,
    h: altezza,
  };

  let colore = palette.testo;
  if (hoverIndietro) {
    colore = palette.giallo;
  }
  scrivi(testo, xTesto, yTesto, corpoValore, colore, LEFT, fontMono);
}

// Illustrazione del satellite 
function disegnaIllustrazione() {
  let yInizioSpazio = yPulsanteIndietro + 3;
  let spazioVerticale = yTitoliBassi - yInizioSpazio;

  // Ogni categoria ha la sua illustrazione. Altezza massima, fattore sullo spazio e spostamento in verticale
  // cambiano da una categoria all'altra perché i disegni non occupano lo stesso spazio.
  let immagine = illustrazioneAltro;
  let altezzaMassima = round(lPagina * 0.2);
  let fattore = 0.94;
  let spostamento = 0;

  if (categoria == "Governativo") {
    immagine = illustrazioneGovernativo;
    altezzaMassima = round(lPagina * 0.2586);
    fattore = 1.08;
    spostamento = -round(lPagina * 0.005);
  } else if (categoria == "Commerciale") {
    immagine = illustrazioneCommerciale;
    altezzaMassima = round(lPagina * 0.2377);
    fattore = 1.02;
    spostamento = -round(lPagina * 0.0033);
  } else if (categoria == "Militare") {
    immagine = illustrazioneMilitare;
  } else if (categoria == "Civile") {
    immagine = illustrazioneCivile;
  }

  // Le illustrazioni hanno tutte le proporzioni 860 : 525 e non escono dalla colonna
  let hImg = min(altezzaMassima, spazioVerticale * fattore);
  let wImg = hImg * (860 / 525);
  if (wImg > lColonnaA) {
    wImg = lColonnaA;
    hImg = wImg * (525 / 860);
  }
  let xImg = xColonnaA + lColonnaA / 2 - wImg / 2;
  let yImg = yInizioSpazio + spostamento + (spazioVerticale - hImg) / 2;
  image(immagine, xImg, yImg, wImg, hImg);
}


/* ==================================================
   MESSA IN ORBITA
   ================================================== */

function disegnaMessaInOrbita() {
  let rx = xColonnaA; 
  let ry = yRigaBassa;
  let rw = lColonnaA;
  let rh = hRigaBassa;

  // Coordinate interne, con il margine paddingRiquadro su tutti i lati
  let xSinistra = rx + paddingRiquadro;
  let xDestra = rx + rw - paddingRiquadro;
  let yPrimaEtichetta = ry + paddingRiquadro + round(corpoEtichetta / 2); // bordo superiore del testo a ry + paddingRiquadro
  let yFondo = ry + rh - paddingRiquadro; // limite inferiore a paddingRiquadro dal bordo basso

  intestazione("MESSA IN ORBITA", rx, yTitoliBassi, "messa-in-orbita");
  riquadro(rx, ry, rw, rh);

  // Razzo vettore sta in fondo al riquadro: l'ultima riga della classifica finisce sul margine inferiore (yFondo)
  let passoVettori = round(corpoPiccolo * 1.35);
  let yUltimaRigaVettori = yFondo - round(corpoPiccolo / 2);
  let yPrimaRigaVettori = yUltimaRigaVettori - 2 * passoVettori;
  let yNumeriBarra = yPrimaRigaVettori - round(corpoPiccolo * 1.5);
  let yBarraVettore = yNumeriBarra - altezzaBarra - corpoPiccolo ;

  // Altezza da cui parte la parte bassa (Aspettativa di durata e Razzo vettore)
  // ma sale se il nome del razzo ha bisogno di più spazio sopra la barra
  let yEtichettaBassa = ry + round(rh * 0.55);
  let yEtichettaMassima = yBarraVettore - 5 - round(corpoValore * 1.22) - inizioValore;
  if (yEtichettaBassa > yEtichettaMassima) {
    yEtichettaBassa = yEtichettaMassima;
  }

  // Colonna sinistra: Data di lancio + istogramma + Aspettativa di durata
  let larghezzaColonnaSx = round(rw * 0.405);
  etichetta("DATA DI LANCIO", xSinistra, yPrimaEtichetta);
  scrivi(formattaData(data.getString(selectedRow, "Date of Launch")), xSinistra, yPrimaEtichetta + distanzaEtichettaValore, corpoValore, palette.testo, LEFT, fontMono);

  // Istogramma dei lanci per anno, tra la data e l'aspettativa di durata
  let passo = larghezzaColonnaSx / lanciPerAnno.length;
  let massimo = max(lanciPerAnno);
  let yBaseIstogramma = yEtichettaBassa - round(corpoValore * 3);
  let altezzaMaxBarre = min(round(rh * 0.19), max(round(rh * 0.1), yBaseIstogramma - (yPrimaEtichetta + round(corpoValore * 2.5))));

  noStroke();
  fill(conTrasparenza(coloreCategoria, 110));
  for (let i = 0; i < lanciPerAnno.length; i++) {
    let altezza = lanciPerAnno[i] / massimo * altezzaMaxBarre;
    rect(xSinistra + i * passo, yBaseIstogramma - altezza, passo - 1, altezza);
  }

  stroke(palette.linea);
  strokeWeight(1);
  line(xSinistra, yBaseIstogramma, xSinistra + larghezzaColonnaSx, yBaseIstogramma);

  if (selectedSatellite.annoLancio >= annoMinimo && selectedSatellite.annoLancio <= annoMassimo) {
    noStroke();
    fill(palette.giallo);
    circle(xSinistra + (selectedSatellite.annoLancio - annoMinimo + 0.5) * passo, yBaseIstogramma, diametroPunto);
  }

  scrivi(annoMinimo, xSinistra, yBaseIstogramma + round(corpoPiccolo * 1.3), corpoPiccolo, palette.testo, LEFT, fontMono);
  scrivi(annoMassimo, xSinistra + larghezzaColonnaSx, yBaseIstogramma + round(corpoPiccolo * 1.3), corpoPiccolo, palette.testo, RIGHT, fontMono);

  // Aspettativa di durata: l'eventuale nota sta sul margine inferiore (yFondo)
  etichetta("ASPETTATIVA DI DURATA", xSinistra, yEtichettaBassa);
  let durata = data.getString(selectedRow, "Expected Lifetime (yrs.)");

  if (durata == "non reperibile") {
    scrivi("Informazione non dichiarata", xSinistra, yEtichettaBassa + distanzaEtichettaValore, corpoValore, palette.testo, LEFT, fontMono);
  } else if (durata == "1") {
    scrivi("1 anno", xSinistra, yEtichettaBassa + distanzaEtichettaValore, corpoValore, palette.testo, LEFT, fontMono);
  } else {
    scrivi(durata.replace(".", ",") + " anni", xSinistra, yEtichettaBassa + distanzaEtichettaValore, corpoValore, palette.testo, LEFT, fontMono);
  }

  // Colonna destra: Luogo di lancio e Razzo vettore, fino a xDestra
  let xColonnaDx = rx + round(rw * 0.525);
  let larghezzaColonnaDx = xDestra - xColonnaDx;

  let sito = data.getString(selectedRow, "Launch Site").trim();
  etichetta("LUOGO DI LANCIO", xColonnaDx, yPrimaEtichetta);
  let testoSito = sito + " - " + formattaMigliaia(numeroSito) + " satelliti di " + formattaMigliaia(totale) + " lanciati qui";
  let spazioMaxTestoSito = min(round(rh * 0.15), (yEtichettaBassa - yPrimaEtichetta) * 0.45);
  let fineTestoSito = valore(testoSito, xColonnaDx, yPrimaEtichetta + distanzaEtichettaValore, larghezzaColonnaDx, spazioMaxTestoSito);

  // Grafico simmetrico dei siti centrato nello spazio rimasto sopra a Razzo vettore
  let limiteAltoSiti = fineTestoSito + 5;
  let limiteBassoSiti = yEtichettaBassa - corpoEtichetta;
  let yCentroSiti = (limiteAltoSiti + limiteBassoSiti) / 2;
  let mezzaAltezzaMax = max(8, min(round(rh * 0.094), (limiteBassoSiti - limiteAltoSiti) / 2));

  let passoSiti = larghezzaColonnaDx / classificaSiti.length;
  let massimoSito = classificaSiti[0].numero;

  noStroke();
  for (let i = 0; i < classificaSiti.length; i++) {
    let altezza = max(classificaSiti[i].numero / massimoSito * mezzaAltezzaMax, 1);

    if (classificaSiti[i].nome.trim() == sito) {
      fill(palette.giallo);
    } else {
      fill(conTrasparenza(coloreCategoria, 90));
    }
    rect(xColonnaDx + i * passoSiti, yCentroSiti - altezza, passoSiti * 0.5, altezza * 2);
  }

  // Razzo vettore: nome, barra e classifica
  let vettore = data.getString(selectedRow, "Launch Vehicle");
  etichetta("RAZZO VETTORE", xColonnaDx, yEtichettaBassa);
  let spazioNomeVettore = corpoValore ;
  valore(vettore.trim(), xColonnaDx, yEtichettaBassa + distanzaEtichettaValore, larghezzaColonnaDx, spazioNomeVettore);

  barra(xColonnaDx, yBarraVettore, larghezzaColonnaDx, altezzaBarra, numeroVettore / totale);
  scrivi(0, xColonnaDx, yNumeriBarra, corpoPiccolo, palette.testo, LEFT, fontMono);
  scrivi(formattaMigliaia(totale), xDestra, yNumeriBarra, corpoPiccolo, palette.testo, RIGHT, fontMono);
  disegnaClassifica(classificaVettori, vettore, 3, xColonnaDx, xDestra, yPrimaRigaVettori, passoVettori);
}


/* ==================================================
   ORIGINE
   ================================================== */

function disegnaOrigine() {
  let rx = xColonnaB;
  let ry = yRigaAlta;
  let rw = lColonnaB;
  let rh = hRigaAlta;

  let xInterno = rx + paddingRiquadro;
  let larghezzaInterna = rw - paddingRiquadro * 2;
  let yPrimaEtichetta = ry + paddingRiquadro + round(corpoEtichetta / 2);
  let yFondo = ry + rh - paddingRiquadro;

  intestazione("ORIGINE", rx, yTitoliAlti, "origine");
  riquadro(rx, ry, rw, rh);

  // Il terzo blocco (OPERATORI E PROPRIETARI) è posizionato in modo che il suo valore finisca su yFondo
  let righeOperatore = dividiInRighe(selectedSatellite.operatore, larghezzaInterna, corpoValore);
  let altezzaOperatore = min(round(corpoValore * 3.5), max(corpoValore, righeOperatore.length * corpoValore * 1.22));
  let yEtichetta3 = yFondo - altezzaOperatore - inizioValore;

  // Il secondo blocco (PAESE DEGLI OPERATORI) sta a metà tra il primo e il terzo
  let yEtichetta1 = yPrimaEtichetta;
  let yEtichetta2 = round((yEtichetta1 + yEtichetta3) / 2);

  // Spazio lasciato tra un valore e l'etichetta del blocco dopo
  let distanzaBlocchi = round(corpoValore * 0.7);

  etichetta("PAESE DI REGISTRAZIONE", xInterno, yEtichetta1);
  valore(selectedSatellite.paeseRegistro, xInterno, yEtichetta1 + distanzaEtichettaValore, larghezzaInterna, yEtichetta2 - distanzaBlocchi - (yEtichetta1 + inizioValore));

  etichetta("PAESE DEGLI OPERATORI", xInterno, yEtichetta2);
  valore(selectedSatellite.paeseOperatore, xInterno, yEtichetta2 + distanzaEtichettaValore, larghezzaInterna, yEtichetta3 - distanzaBlocchi - (yEtichetta2 + inizioValore));

  etichetta("OPERATORI E PROPRIETARI", xInterno, yEtichetta3);
  valore(selectedSatellite.operatore, xInterno, yEtichetta3 + distanzaEtichettaValore, larghezzaInterna, yFondo - (yEtichetta3 + inizioValore));
}


/* ==================================================
   MISSIONE
   ================================================== */

function disegnaMissione() {
  let rx = xColonnaC;
  let ry = yRigaAlta;
  let rw = lColonnaC; // rx + rw è la fine di TEAM
  let rh = hRigaAlta;

  let xInterno = rx + paddingRiquadro;
  let xDestra = rx + rw - paddingRiquadro;
  let larghezzaInterna = rw - paddingRiquadro * 2;
  let yPrimaEtichetta = ry + paddingRiquadro + round(corpoEtichetta / 2);
  let yFondo = ry + rh - paddingRiquadro;

  intestazione("MISSIONE", rx, yTitoliAlti, "missione");
  riquadro(rx, ry, rw, rh);

  // Scopo = categoria del satellite
  etichetta("SCOPO", xInterno, yPrimaEtichetta);
  let testoScopo = categoria + " - " + formattaMigliaia(numeroCategoria) + " su " + formattaMigliaia(totale) + " (" + percentuale(numeroCategoria) + "%)";
  let fineTestoScopo = valore(testoScopo, xInterno, yPrimaEtichetta + distanzaEtichettaValore, larghezzaInterna, round(corpoValore * 2.5));
  let yBarraScopo = fineTestoScopo + round(corpoValore * 0.5);
  barra(xInterno, yBarraScopo, larghezzaInterna, altezzaBarra, numeroCategoria / totale);

  // Classifica di 5 righe, con l'ultima sul margine inferiore (yFondo)
  let passoScopi = min(round(corpoPiccolo * 1.5), max(round(corpoPiccolo * 1.25), floor((yFondo - (yBarraScopo + round(rh * 0.28))) / 4.5)));
  let yUltimaRigaScopi = yFondo - round(corpoPiccolo / 2);
  let yPrimaRigaScopi = yUltimaRigaScopi - 4 * passoScopi;

  // Dalla barra all'etichetta del blocco dopo: altezza della barra più lo spazio fino al centro dell'etichetta
  let distanzaDopoBarra = altezzaBarra + round(corpoEtichetta * 1.5);

  // Utilizzo: sta tra la barra dello scopo e la classifica, e la sua barra scende sotto il testo
  let yEtichettaUtilizzo = yBarraScopo + distanzaDopoBarra;
  etichetta("UTILIZZO", xInterno, yEtichettaUtilizzo);
  let testoUtilizzo = selectedSatellite.scopo + " - " + formattaMigliaia(numeroScopo) + " su " + formattaMigliaia(totale) + " (" + percentuale(numeroScopo) + "%)";
  let spazioMaxUtilizzo = max(round(corpoValore * 1.2), (yPrimaRigaScopi - distanzaDopoBarra) - (yEtichettaUtilizzo + inizioValore));
  let fineTestoUtilizzo = valore(testoUtilizzo, xInterno, yEtichettaUtilizzo + distanzaEtichettaValore, larghezzaInterna, spazioMaxUtilizzo);
  let yBarraUtilizzo = fineTestoUtilizzo + round(corpoValore * 0.5);
  barra(xInterno, yBarraUtilizzo, larghezzaInterna, altezzaBarra, numeroScopo / totale);

  disegnaClassifica(classificaScopi, selectedSatellite.scopo, 5, xInterno, xDestra, yPrimaRigaScopi, passoScopi);
}


/* ==================================================
   ACCORDI
   ================================================== */

function disegnaAccordi() {
  let rx = xColonnaB;
  let ry = yRigaBassa;
  let rw = lColonnaB;
  let rh = hRigaBassa;

  let xInterno = rx + paddingRiquadro;
  let larghezzaInterna = rw - paddingRiquadro * 2;
  let yPrimaEtichetta = ry + paddingRiquadro + round(corpoEtichetta / 2);
  let yFondo = ry + rh - paddingRiquadro;

  intestazione("ACCORDI", rx, yTitoliBassi, "accordi");
  riquadro(rx, ry, rw, rh);

  // Legenda in basso, con l'ultima riga sul margine inferiore (yFondo)
  let passoLegenda = round(corpoPiccolo * 1.3);
  let yUltimaRigaLegenda = yFondo - round(corpoPiccolo / 2);
  let yPrimaRigaLegenda = yUltimaRigaLegenda - 2 * passoLegenda;

  // Contraente in alto: "Possiede..." si posiziona sotto l'ultima riga del nome
  etichetta("CONTRAENTE", xInterno, yPrimaEtichetta);
  let fineContraente = valore(data.getString(selectedRow, "Contractor").trim(), xInterno, yPrimaEtichetta + distanzaEtichettaValore, larghezzaInterna, round(corpoValore * 3.7));

  let testoSatelliti = " satelliti in orbita";
  if (numeroContraente == 1) {
    testoSatelliti = " satellite in orbita";
  }
  let yPossiede = fineContraente + round(corpoPiccolo * 0.75);
  scrivi("Possiede " + formattaMigliaia(numeroContraente) + testoSatelliti, xInterno, yPossiede, corpoPiccolo, conTrasparenza(palette.testo, 190), LEFT, fontMono);

  // Posizione di Paese del contraente sopra la barra e la legenda
  let testoPaeseContraente = traduci(nomiPaesi, data.getString(selectedRow, "Country of Contractor"));
  let yBarraPaese = yPrimaRigaLegenda - altezzaBarra - corpoPiccolo ;
  let righePaese = dividiInRighe(testoPaeseContraente, larghezzaInterna, corpoValore);
  let altezzaPaese = min(round(corpoValore * 2.5), righePaese.length * corpoValore * 1.25);
  let yEtichettaPaese = yBarraPaese - round(corpoValore * 0.5) - altezzaPaese - inizioValore;

  // Pallini gialli: uno per ogni satellite del contraente, 24 per riga e al massimo 4 righe
  let diametroPallino = max(5, min(round(corpoPiccolo * 0.8), floor(larghezzaInterna / 23 * 0.8)));
  let yPrimoPallino = yPossiede + round(corpoPiccolo * 1.5);
  let yLimitePallini = yEtichettaPaese - round(corpoEtichetta * 1.2);
  let passoRighePallini = round(diametroPallino * 1.65);
  let righePalliniPossibili = max(1, min(4, floor((yLimitePallini - yPrimoPallino) / passoRighePallini) + 1));
  let maxPallini = righePalliniPossibili * 24;
  let passoColonnePallini = (larghezzaInterna - diametroPallino) / 23;

  noStroke();
  fill(palette.giallo);
  for (let i = 0; i < min(numeroContraente, maxPallini); i++) {
    circle(xInterno + diametroPallino / 2 + (i % 24) * passoColonnePallini, yPrimoPallino + floor(i / 24) * passoRighePallini, diametroPallino);
  }

  // Paese del contraente e barra a 6 aree
  etichetta("PAESE DEL CONTRAENTE", xInterno, yEtichettaPaese);
  valore(testoPaeseContraente, xInterno, yEtichettaPaese + distanzaEtichettaValore, larghezzaInterna, max(corpoValore , yBarraPaese - 4 - (yEtichettaPaese + inizioValore)));

  let x = xInterno;
  noStroke();
  for (let i = 0; i < areeGeografiche.length; i++) {
    let larghezza = conteggiAree[i] / totale * larghezzaInterna;

    fill(conTrasparenza(coloreCategoria, 70 + i * 35));
    rect(x, yBarraPaese, larghezza, altezzaBarra);

    if (i == areaContraente) {
      noFill();
      stroke(palette.giallo);
      strokeWeight(1.5);
      rect(x, yBarraPaese, larghezza, altezzaBarra);
      noStroke();
    }

    x += larghezza;
  }

  // Legenda su due colonne
  let diametroLegenda = round(corpoPiccolo * 0.75);
  for (let i = 0; i < areeGeografiche.length; i++) {
    let xPunto = (xInterno + diametroLegenda / 2) + floor(i / 3) * round(larghezzaInterna * 0.5);
    let yRiga = yPrimaRigaLegenda + (i % 3) * passoLegenda;

    noStroke();
    fill(conTrasparenza(coloreCategoria, 70 + i * 35));
    circle(xPunto, yRiga, diametroLegenda);

    let colore = conTrasparenza(palette.testo, 160);
    if (i == areaContraente) {
      noFill();
      stroke(palette.giallo);
      strokeWeight(1.5);
      circle(xPunto, yRiga, diametroLegenda);
      colore = palette.testo;
    }

    scrivi(areeGeografiche[i], xPunto + corpoPiccolo , yRiga, corpoPiccolo, colore, LEFT, fontMono);
  }
}


/* ==================================================
   TRAIETTORIA
   ================================================== */

function disegnaTraiettoria() {
  let rx = xColonnaC;
  let ry = yRigaBassa;
  let rw = lColonnaC; // rx + rw è la fine di TEAM
  let rh = hRigaBassa;

  let xInterno = rx + paddingRiquadro;
  let larghezzaInterna = rw - paddingRiquadro * 2;
  let yPrimaEtichetta = ry + paddingRiquadro + round(corpoEtichetta / 2);
  let yFondo = ry + rh - paddingRiquadro;

  intestazione("TRAIETTORIA", rx, yTitoliBassi, "traiettoria");
  riquadro(rx, ry, rw, rh);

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

  etichetta("ORBITA", xInterno, yPrimaEtichetta);
  let fineOrbita = valore(classe + quota, xInterno, yPrimaEtichetta + distanzaEtichettaValore, larghezzaInterna, round(corpoValore * 2.5));

  // Tipologia di orbita in basso: l'ultima riga finisce sul margine inferiore (yFondo)
  let righeTipo = dividiInRighe(selectedSatellite.tipoOrbita, larghezzaInterna, corpoValore);
  let altezzaTipo = righeTipo.length * corpoValore * 1.22;
  let yEtichettaTipo = yFondo - altezzaTipo - inizioValore;

  // Grafico animato delle orbite, tra ORBITA e TIPOLOGIA DI ORBITA
  disegnaIllustrazioneOrbite(fineOrbita + round(corpoEtichetta * 0.8), yEtichettaTipo - corpoEtichetta);

  etichetta("TIPOLOGIA DI ORBITA", xInterno, yEtichettaTipo);
  valore(selectedSatellite.tipoOrbita, xInterno, yEtichettaTipo + distanzaEtichettaValore, larghezzaInterna, yFondo - (yEtichettaTipo + inizioValore));
}


/* ==================================================
   ILLUSTRAZIONE DELLE ORBITE
   ================================================== */

function disegnaIllustrazioneOrbite(yLimiteAlto, yLimiteBasso) {
  let cx = xColonnaC + lColonnaC / 2; // centro orizzontale del riquadro Traiettoria
  let cy = (yLimiteAlto + yLimiteBasso) / 2;
  let classe = selectedSatellite.classeOrbita;
  let inclinazione = -14; // inclinazione dell'ellisse HEO

  // Raggio dell'orbita GEO, la più grande. Si riduce se il riquadro è più basso, così non tocca mai le scritte sopra e sotto.
  // Le altre orbite sono proporzionali a questo raggio.
  let raggioGeo = min(round(lColonnaC * 0.22), max(round(lColonnaC * 0.156), (yLimiteBasso - yLimiteAlto) / 2 - 5));

  // Continua a girare
  loop();
  // Timer
  contatoreOrbite += 1;
  // Per cambiare la velocità basta cambiare il 2.
  let angolo = 1 + contatoreOrbite * 2;

  // Orbite circolari
  let nomiOrbite = ["LEO", "MEO", "GEO"];
  let raggiOrbite = [raggioGeo * 0.6, raggioGeo * 0.8, raggioGeo];

  noFill();
  for (let i = 0; i < nomiOrbite.length; i++) {
    if (nomiOrbite[i] == classe) {
      stroke(palette.giallo);
      strokeWeight(2);
    } else {
      stroke(conTrasparenza(palette.testo, 110));
      strokeWeight(1);
    }
    circle(cx, cy, raggiOrbite[i] * 2);
  }

  // Orbita HEO: ellisse tratteggiata e inclinata
  if (classe == "HEO") {
    stroke(palette.giallo);
    strokeWeight(2);
  } else {
    stroke(conTrasparenza(palette.testo, 110));
    strokeWeight(1);
  }
  drawingContext.setLineDash([4, 5]);
  push();
  translate(cx, cy);
  rotate(inclinazione);
  ellipse(0, 0, raggioGeo * 2, raggioGeo * 1.55);
  pop();
  drawingContext.setLineDash([]);

  // Nomi delle orbite
  for (let i = 0; i < nomiOrbite.length; i++) {
    let colore = conTrasparenza(palette.testo, 160);
    if (nomiOrbite[i] == classe) {
      colore = palette.giallo;
    }
    scrivi(nomiOrbite[i], cx, cy - raggiOrbite[i] + round(corpoOrbita * 0.75), corpoOrbita, colore, CENTER, fontMono);
  }

  let coloreHeo = conTrasparenza(palette.testo, 160);
  if (classe == "HEO") {
    coloreHeo = palette.giallo;
  }
  scrivi("HEO", cx + raggioGeo , cy - raggioGeo * 0.3, corpoOrbita, coloreHeo, LEFT, fontMono);

  // Terra al centro
  stroke(palette.linea);
  strokeWeight(1);
  fill(palette.pannello);
  circle(cx, cy, raggioGeo * 0.15);
  noStroke();
  fill(palette.linea);
  circle(cx, cy, raggioGeo * 0.07);

  // Satellite: pallino giallo sull'orbita della sua classe
  let xSat = 0;
  let ySat = 0;

  if (classe == "HEO") {
    let ex = raggioGeo * 1.05 * cos(angolo);
    let ey = raggioGeo * 0.78 * sin(angolo);
    xSat = cx + ex * cos(inclinazione) - ey * sin(inclinazione);
    ySat = cy + ex * sin(inclinazione) + ey * cos(inclinazione);
  } else {
    let raggio = raggiOrbite[0];
    if (classe == "MEO") {
      raggio = raggiOrbite[1];
    } else if (classe == "GEO") {
      raggio = raggiOrbite[2];
    }
    xSat = cx + raggio * cos(angolo);
    ySat = cy + raggio * sin(angolo);
  }

  fill(palette.giallo);
  circle(xSat, ySat, diametroPunto);
}


/* ==================================================
  INTERAZIONI
   ================================================== */
// Controlla se il mouse è sul pulsante TORNA INDIETRO.
function dentroZonaIndietro() {
  return mouseX >= zonaIndietro.x && mouseX <= zonaIndietro.x + zonaIndietro.w && mouseY >= zonaIndietro.y && mouseY <= zonaIndietro.y + zonaIndietro.h;
}

// Il disegno si aggiorna solo quando il mouse entra o esce da un'icona "i" o dal pulsante TORNA INDIETRO.
function mouseMoved() {
  // Se il mouse è su una "i", salvo la sezione del glossario a cui porta
  let sezione = "";
  for (let i = 0; i < zoneSezioni.length; i++) {
    if (dist(mouseX, mouseY, zoneSezioni[i].x, zoneSezioni[i].y) < zoneSezioni[i].r) {
      sezione = zoneSezioni[i].ancora;
    }
  }

  // Controlla anche il pulsante TORNA INDIETRO
  let indietro = dentroZonaIndietro();

  if (sezione != hoverSezione || indietro != hoverIndietro) {
    hoverSezione = sezione;
    hoverIndietro = indietro;
    redraw();
  }

  if (hoverSezione != "" || hoverIndietro) {
    cursor(HAND);
  } else {
    cursor(ARROW);
  }
}


// Click sul pulsante TORNA INDIETRO oppure su una "i" accanto a un titolo (porta al glossario nella pagina About).
function mousePressed() {
  if (dentroZonaIndietro()) {
    tornaIndietro();
    return;
  }

  for (let i = 0; i < zoneSezioni.length; i++) {
    if (dist(mouseX, mouseY, zoneSezioni[i].x, zoneSezioni[i].y) < zoneSezioni[i].r) {
      window.location.href = "about.html#" + zoneSezioni[i].ancora;
    }
  }
}