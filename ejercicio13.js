function soloUnaVez() {
  const arreglo = [];
  let entrada;
  do {
    entrada = parseFloat(prompt("Ingresa un número (o deja vacío para terminar):"));
    if (entrada || entrada === 0) {
      arreglo.push(entrada);
    }
  } while (entrada || entrada === 0);
  const resultado = arreglo.filter(num =>
    arreglo.indexOf(num) === arreglo.lastIndexOf(num)
  );
  console.log("Arreglo original:", arreglo);
  console.log("Elementos que aparecen solo una vez:", resultado);
}
soloUnaVez();
