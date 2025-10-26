function cuadradosPares() {
  const arreglo = [];
  let entrada;
  do {
    entrada = parseFloat(prompt("Ingresa un número (o deja vacío para terminar):"));
    if (entrada !== "") {
      arreglo.push(entrada);
    }
  } while (entrada !== "");
  const resultado = [];
  for (let n of arreglo) {
    if (n % 2 === 0) {
      resultado.push(n ** 2);
    }
  }
  console.log("Arreglo original:" + arreglo);
  console.log("Números pares al cuadrado:" + resultado);
}
cuadradosPares();
