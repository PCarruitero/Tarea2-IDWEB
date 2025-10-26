function contarMultiplos() {
  const arreglo = [];
  let entrada;
  do {
    entrada = parseFloat(prompt("Ingresa un número (o deja vacío para terminar):"));
    if (entrada !== "") {
      arreglo.push(entrada);
    }
  } while (entrada !== "");
  const numero = parseFloat(prompt("Ingresa el número base:"));
  let contador = 0;
  for (let n of arreglo) {
    if (n % numero === 0) {
      contador++;
    }
  }
  console.log("Arreglo:" + arreglo);
  console.log("Cantidad de múltiplos de " + numero + ": " + contador);
}
contarMultiplos();

