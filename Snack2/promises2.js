// Crea la funzione lanciaDado() che restituisce una Promise che, dopo 3 secondi, genera un numero casuale tra 1 e 6.
// Tuttavia, nel 20% dei casi, il dado si "incastra" e la Promise va in reject.

// 🎯 Bonus: HOF con closure per memorizzare l'ultimo lancio
// Modifica la funzione in creaLanciaDado(), che restituisce una closure che memorizza l'ultimo risultato.
// Se il numero esce due volte di fila, stampa "Incredibile!".

function creaLanciaDado() {
  let ultimoNumero = null;
  return function () {
    return new Promise((resolve, reject) => {
      const probabilita = Math.random();
      const dadoRandom = Math.floor(Math.random() * 6) + 1;
      setTimeout(() => {
        if (probabilita < 0.2) {
          ultimoNumero = null;
          reject("il dado si è incastrato");
        } else {
          if (ultimoNumero === dadoRandom) {
            console.log("Incredibile", dadoRandom);
          }
          ultimoNumero = dadoRandom;
          resolve(dadoRandom);
        }
      }, 3000);
    });
  };
}
