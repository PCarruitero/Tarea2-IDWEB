let precio1 = parseFloat(prompt("Ingrese el precio del primer producto:"));
let precio2 = parseFloat(prompt("Ingrese el precio del segundo producto:"));
function calcularTotal(precio1, precio2, callback) {
  const total = precio1 + precio2;
  callback(total); 
}
function mostrarResultado(resultado) {
  console.log("El total a pagar es: $" + resultado);
}
calcularTotal(precio1, precio2, mostrarResultado);
