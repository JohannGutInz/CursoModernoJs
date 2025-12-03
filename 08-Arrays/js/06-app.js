const carrito = [];
//Definir un producto
const producto= {
    nombre: "Monitor 32 Pulgadas",
    precio: 400
}
const producto2= {
    nombre: "Celular",
    precio: 800
}
const producto3= {
    nombre: "Teclado",
    precio: 50
}

let resultado;
resultado =[...carrito, producto]; //Lo que hay en carrito + el producto
resultado =[...resultado, producto2]; //Lo que hay en resultado + el producto2
resultado =[producto3, ...resultado]; // Lo que hay en producto3 + resultado

console.table(resultado);       //Muestra la tabla de los elementos
console.table(carrito);     //No se afecta a carrito, solo a resultado