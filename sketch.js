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


// Colori usati per distinguere le categorie dei satelliti.
const colors = {
  "Commerciale": "#93c572",
  "Governativo": "#6894e9",
  "Militare": "#ed8395",
  "Civile": "#c49ce7",
  "Altro / ibridi": "#57d0bd"
};

// Contenitore HTML nel quale viene inserito il canvas di p5.js.
const surface = document.getElementById("orbitSurface");


// ==================================================
// CARICAMENTO DEL CSV

async function setup() {

  // Creo il canvas con le dimensioni attuali del contenitore.
  const createCanvas(
    // inserire dimensioni
  );

  // Inserisco il canvas dentro orbitSurface e gli assegno il suo ID.
  canvas.parent("orbitSurface");
  canvas.id("orbitCanvas");

  noLoop();

  // Attivo tutti gli eventi di mouse, touch, slider e tastiera.
  attachInteractions(canvas.elt);

  //---------------------------------
// insrire nome del CSV
// CARICAMENTO DEL CSV E CREAZIONE DELL'ARRAY DI SATELLITI
  data = await loadTable("assets/Dati_UCS-Satellite.csv", ",", "header");

    console.log("Satelliti caricati:", satellites.length);

}