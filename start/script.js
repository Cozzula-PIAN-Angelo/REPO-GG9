/*
REGOLE
- Le risposte vanno scritte in JavaScript sotto ogni commento.
- Puoi testare aprendo index.html nel browser e guardando la console (DevTools).
- Cerca solo cose non viste a lezione. Tutto il necessario è già stato spiegato stamattina.
*/

/* ESERCIZIO 1 — area
   Funzione area(l1, l2) che ritorna l1 * l2.
   Stampa area(3, 4).
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const area = function (l1, l2) {
  return l1 * l2;
};
console.log(area(3, 4));

/* ESERCIZIO 2 — sommaPazza
   Funzione sommaPazza(a, b): ritorna a + b.
   Se a === b: ritorna (a + b) * 3.
   Prova con (2, 3) e (4, 4).
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const sommaPazza = function (a, b) {
  if (a === b) {
    return (a + b) * 3;
  } else {
    return a + b;
  }
};
console.log(sommaPazza(2, 3));
console.log(sommaPazza(4, 4));

/* ESERCIZIO 3 — distanzaDa19
   Funzione distanzaDa19(n): ritorna Math.abs(n - 19).
   Se n > 19: ritorna distanza * 3.
   Prova con 5 e 25.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
let distanzaDa = function (n) {
  let distanza = Math.abs(n - 19);
  if (n > 19) {
    return distanza * 3;
  } else {
    return distanza;
  }
};
console.log(distanzaDa(5));
console.log(distanzaDa(25));

/* ESERCIZIO 4 — dentroIntervallo
   Funzione dentroIntervallo(n):
   true se n è tra 20 e 100 (compresi) oppure è esattamente 400.
*/
/* SCRIVI QUI LA TUA RISPOSTA */

const dentroIntervallo = function (n) {
  return (n >= 20 && n <= 100) || n === 400;
};
console.log(dentroIntervallo(20));
console.log(dentroIntervallo(100));
console.log(dentroIntervallo(400));
console.log(dentroIntervallo(5));
console.log(dentroIntervallo(25));

/* ESERCIZIO 5 — epify
   Funzione epify(testo): aggiunge "EPICODE " davanti.
   Se il testo comincia già con "EPICODE", lo lascia invariato.
   Usa startsWith.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const epify = function (testo) {
  if (testo.startsWith("EPICODE")) {
    return testo;
  } else {
    return "EPICODE" + testo;
  }
};
console.log(epify("GRANDIOSA"));

/* ESERCIZIO 6 — divisibilePer3o7
   Funzione divisibilePer3o7(n): true se n positivo E divisibile per 3 O per 7.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const divisibilePer3o7 = function (n) {
  if (n > 0 && (n % 3 === 0 || n % 7 === 0)) {
    return true;
  } else return false;
};
console.log(divisibilePer3o7(3));

/* ESERCIZIO 7 — invertiStringa
   Funzione invertiStringa(testo): ritorna la stringa invertita.
   Vincolo: niente .reverse() di array.
   Suggerimento: split("") + for al contrario + join("").
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const invertiStringa = function (testo = "") {
  const myString = testo.split("");
  const invertiString = [];
  for (let i = myString.length - 1; i >= 0; i--) {
    invertiString.push(myString[i]);
  }
  return invertiString.join("");
};
console.log(invertiStringa("angelocozzula"));

/* ESERCIZIO 8 — inizialiMaiuscole
   Funzione inizialiMaiuscole(frase): metti in maiuscolo la prima lettera di ogni parola.
   "ciao mondo" → "Ciao Mondo".
   Suggerimento: split(" ") + for + slice(0,1).toUpperCase() + slice(1) + join(" ").
*/

/* SCRIVI QUI LA TUA RISPOSTA */

let inizialiMaiuscole = function (testo) {
  let maiu = testo.split(" ");
  for (let i = 0; i < maiu.length; i++) {
    maiu[i] = maiu[i].slice(0, 1).toUpperCase() + maiu[i].slice(1);
  }
  return maiu.join(" ");
};
console.log(inizialiMaiuscole("avatar la leggenda di aang"));

/* ESERCIZIO 9 — togliPrimoEUltimo
   Funzione togliPrimoEUltimo(testo): rimuovi primo e ultimo carattere.
   Usa slice. Prova con "EPICODE".
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const togliPrimoEUltimo = function (testo) {
  return testo.slice(1, testo.length - 1);
};
console.log(togliPrimoEUltimo("Mario Rossi"));

/* ESERCIZIO 10 — dammiCasuali
   Funzione dammiCasuali(n): ritorna un array di n numeri interi casuali tra 0 e 10 (inclusi).
   Usa Math.random e Math.floor.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const dammiCasuali = function (n) {
  const CasualNumber = [];
  for (let i = 0; i < n; i++) {
    CasualNumber.push(Math.random() * 11);
  }
  return CasualNumber;
};
console.log(dammiCasuali(8));

/* --EXTRA-- ESERCIZIO 11 — etaInGiorni
   Funzione etaInGiorni(annoNascita, meseNascita, giornoNascita).
   Ritorna l'età in giorni rispetto a oggi.
   - new Date() per oggi
   - new Date(anno, mese - 1, giorno) per la nascita (mese 0-based!)
   - oggi - nascita = millisecondi
   - dividi per 1000 * 60 * 60 * 24 e Math.floor per i giorni interi
   Stampa: "Hai X giorni!"
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const etaInGiorni = function (annoNascita, meseNascita, giornoNascita) {
  const today = new Date();
  const birthDay = new Date(annoNascita, meseNascita - 1, giornoNascita);
  const millisecondi = today - birthDay;
  const daysFromBirth = Math.floor(millisecondi / (1000 * 60 * 60 * 24));
  console.log("giorni");
};

etaInGiorni(1996, 11, 21);

const calcoloTempo = function (secondi) {
  const ore = Math.floor(secondi / (60 * 60));
  const min = Math.floor((secondi % 3600) / 60);
  const sec = secondi % 60;
  console.log(ore, min, sec);
};

calcoloTempo(12560);

const Random = function (n) {
  return Math.floor(Math.random() * n + 1);
};
for (let i = 0; i < 5; i++) {
  console.log(Random(8));
}
