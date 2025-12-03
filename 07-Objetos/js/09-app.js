"use strict";

const producto = {
    nombre: "monitor 20 pulgadas",
    precio: 300,
    disponible: true
}

Object.seal(producto); 


console.log(producto);  
console.log(Object.isFrozen(producto)); 