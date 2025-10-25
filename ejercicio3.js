let a = parseFloat(prompt("Ingrese el primer número:"));
let b = parseFloat(prompt("Ingrese el segundo número:"));
let operacion = prompt("Ingrese la operación a realizar (sumar, restar, multiplicar, dividir, modulo, potencia):");
function operar(a, b, operacion) {
  return operacion(a, b);
}
function sumar(a, b) {
  return a + b;
}
function restar(a, b) {
  return a - b;
}
function multiplicar(a, b) {
  return a * b;
}
function dividir(a, b) {
  return b !== 0 ? a / b : "Error: división por cero";
}
function modulo(a, b) {
  return b !== 0 ? a % b : "Error: módulo por cero";
}
function potencia(a, b) {
  return a ** b;
}
console.log(operar(a, b, sumar)); 
console.log(operar(a, b, restar));   
console.log(operar(a, b, multiplicar)); 
console.log(operar(a, b, dividir));  
console.log(operar(a, b, modulo));     
console.log(operar(a, b, potencia)); 
