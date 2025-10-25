let num = parseFloat(prompt("Ingrese un número:"));
let evaluarNumero = (num) => {
    if (num === 0) {
        console.log("El número es cero");
    } else if (num > 0) {
        console.log("El número es positivo");
    } else {
        console.log("El número es negativo");
    }
}