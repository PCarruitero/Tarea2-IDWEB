function operarArreglos() {
  const arr1 = [];
  const arr2 = [];
  let entrada;
  alert("Ingresa elementos para el primer arreglo:");
  do {
    entrada = prompt("Elemento (deja vacío para terminar):");
    if (entrada !== "") arr1.push(entrada);
  } while (entrada !== "");
  alert("Ingresa elementos para el segundo arreglo:");
  do {
    entrada = prompt("Elemento (deja vacío para terminar):");
    if (entrada !== "") arr2.push(entrada);
  } while (entrada !== "");
  const union = [...new Set([...arr1, ...arr2])];
  const interseccion = arr1.filter(e => arr2.includes(e));
  const diferencia = arr1.filter(e => !arr2.includes(e));
  console.log("Arreglo 1:", arr1);
  console.log("Arreglo 2:", arr2);
  console.log("Unión:", union);
  console.log("Intersección:", interseccion);
  console.log("Diferencia:", diferencia);
}
operarArreglos();
