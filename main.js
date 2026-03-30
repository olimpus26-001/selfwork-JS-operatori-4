let totGatti = 44;
let gattiInFila = 6;

let filaDiGatti = totGatti / gattiInFila;
console.log(filaDiGatti);

let gattiEsclusi = totGatti % gattiInFila;
console.log(gattiEsclusi);

let gattiMancanti = gattiInFila - gattiEsclusi;
console.log(gattiMancanti);

console.log(`Ci sono ${filaDiGatti} file di gatti e ne mancano ${gattiMancanti} per una nuova fila, con un avanzo di ${gattiEsclusi}`);
