function invertirArreglo() {
  const arreglo = [];
  let elemento;
  do {
    elemento = prompt("Ingresa un elemento (vacio para terminar):");
    if (elemento !== "") {
      arreglo.push(elemento);
    }
  } while (elemento !== "");
  const invertido = [...arreglo].reverse();
  console.log("Arreglo original:" + arreglo);
  console.log("Arreglo invertido:" + invertido);
}
invertirArreglo();
