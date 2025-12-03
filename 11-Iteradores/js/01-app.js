// for(let i = 0; i <10 ; i++) {
//     console.log(`numero : ${i}`);
// }

// for(let i = 0; i <20 ; i++) {
    
//     if(i % 2 === 0) {
//         console.log(`numero par : ${i}`);
//     } else {
//         console.log(`numero impar : ${i}`);
//     }
// }

const carrito = [
    { nombre: 'Monitor 20 pulgadas', precio: 500 },
    { nombre: 'Televisor 50 pulgadas', precio: 700 },
    { nombre: 'Tablet', precio: 300 },
    { nombre: 'Audifonos', precio: 200 },
    { nombre: 'Teclado', precio: 50 },
    { nombre: 'Celular', precio: 500 }
]; 
for (let i = 0; i < carrito.length; i++) {
    console.log(`Producto: ${carrito[i].nombre} - Precio: ${carrito[i].precio}`);
}


// forEach
// carrito.forEach( producto => {
//     console.log(`Producto: ${producto.nombre} - Precio: ${producto.precio}`);
// });