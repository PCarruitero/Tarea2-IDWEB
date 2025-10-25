let resultado = parseFloat(prompt("Ingrese el resultado total a pagar:"));10
function mostrarResultado(resultado) {
    console.log("El total a pagar es: $" + resultado);
    return doble(resultado);
}
function doble(valor) {
    console.log("El doble del total es: $" + (valor * 2));
    return valor * 2;
}