function mostrarResultado(numero) {
  function calcularDoble(n) {
    return n * 2;
  }
  const resultado = calcularDoble(numero);
  console.log("El doble de " + numero + " es " + resultado);
}
mostrarResultado(5);
