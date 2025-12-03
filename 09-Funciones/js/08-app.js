function sumar (a, b) {
    return a + b;
}
const resultado = sumar(2, 3);

console.log(resultado); // 5

// Ejemplo avanzado
let total = 0;

function agregarCarrito(precio) {
    return total += precio;
}
function calcularImpuesto(total) {
    return 1.15 * total;
}   
total = agregarCarrito(300);
total = agregarCarrito(500);    
total = agregarCarrito(700);

const totalPagar = calcularImpuesto(total);

 console.log(total); // 0
 console.log(`Total a pagar ${totalPagar}`)