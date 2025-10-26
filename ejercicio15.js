function esSubconjunto() {
  const a = [];
  const b = [];
  let entrada;
  alert("Ingresa los elementos del primer arreglo (A):");
  do {
    entrada = parseFloat(prompt("Número (o deja vacío para terminar):"));
    if (entrada || entrada === 0) {
      a.push(entrada);
    }
  } while (entrada || entrada === 0);
  alert("Ingresa los elementos del segundo arreglo (B):");
  do {
    entrada = parseFloat(prompt("Número (o deja vacío para terminar):"));
    if (entrada || entrada === 0) {
      b.push(entrada);
    }
  } while (entrada || entrada === 0);
  const esSub = a.every(x => b.includes(x));
  console.log("Arreglo A:" + a);
  console.log("Arreglo B:" + b);
  console.log("¿A es subconjunto de B?:" + esSub);
}
esSubconjunto();
