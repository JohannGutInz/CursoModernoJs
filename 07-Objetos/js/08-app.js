"use strict";

const producto = {
    nombre: "monitor 20 pulgadas",
    precio: 300,
    disponible: true
}

producto.disponible = false;
producto.imagen = "imagen.jpg"; 

Object.freeze(producto); // No se puede modificar el objeto
// Object.seal(producto); // No se puede agregar ni eliminar propiedades, pero si se pueden modificar las existentes    

console.log(producto);  
console.log(Object.isFrozen(producto)); // true si esta congelado, false si no
// console.log(Object.isSealed(producto)); // true si esta sellado, false si no  
// console.log(Object.isExtensible(producto)); // true si esta congelado, false si no  