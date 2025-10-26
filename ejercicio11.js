function contarValoresUnicos() {
  const arreglo = [];
  let entrada;
  do {
    entrada = prompt("Ingresa un valor (o deja vacío para terminar):");
    if (entrada !== "") {
      arreglo.push(entrada);
    }
  } while (entrada !== "");
  const unicos = new Set(arreglo);
  console.log("Arreglo ingresado:" + arreglo);
  console.log("Cantidad de valores únicos:" + unicos.size);
}
contarValoresUnicos();
