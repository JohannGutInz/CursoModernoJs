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


// .push agrega al final del arreglo
// .unshift agrega al inicio del arreglo

carrito.push(producto2);
carrito.push(producto);

const producto3= {
    nombre: "Teclado",
    precio: 50
}

carrito.unshift(producto3);


console.table(carrito); 

//Eliminar ultimo elemento de un arreglo
carrito.pop();
console.table(carrito);

//elimninar del inicio del arreglo
carrito.shift();  //elimina el primer elemento
console.table(carrito);

carrito.splice(0,1); //elimina el elemento en la posicion 1    
console.table(carrito);