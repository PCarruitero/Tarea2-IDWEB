function sumarPositivos(numeros) {
  let suma = 0;
  for (let n of numeros) {
    if (n > 0) {
      suma += n;
    }
  }
  return suma;
}
const arreglo = [3, -2, 7, 0, -5, 10];
console.log(sumarPositivos(arreglo)); 