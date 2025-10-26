function diferenciaSimetrica() {
  const a = [];
  const b = [];
  let entrada;
  alert("Ingresa los elementos del primer arreglo:");
  do {
    entrada = parseFloat(prompt("Número (o deja vacío para terminar):"));
    if (entrada || entrada === 0) {
      a.push(entrada);
    }
  } while (entrada || entrada === 0);
  alert("Ingresa los elementos del segundo arreglo:");
  do {
    entrada = parseFloat(prompt("Número (o deja vacío para terminar):"));
    if (entrada || entrada === 0) {
      b.push(entrada);
    }
  } while (entrada || entrada === 0);
  const resultado = a
    .filter(x => !b.includes(x))
    .concat(b.filter(x => !a.includes(x)));
  console.log("Arreglo A:", a);
  console.log("Arreglo B:", b);
  console.log("Diferencia simétrica:", resultado);
}
diferenciaSimetrica();
