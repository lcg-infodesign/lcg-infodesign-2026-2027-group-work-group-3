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

// Traduce un valore del CSV usando una delle tabelle. Le parole non presenti in tabella restano com'erano.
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

  // Inserisco il canvas dentro orbitSurface e gli assegno il suo ID.
  canvas.parent("orbitSurface");
  canvas.id("orbitCanvas");

  noLoop();

  // Da attivare nel prossimo step, quando scriveremo gli eventi di mouse, slider e tastiera:
  // attachInteractions(canvas.elt);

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

  // Carico anche i dati per i pannelli laterali (la funzione è in panels.js).
  await caricaDatiPannelli();
}
