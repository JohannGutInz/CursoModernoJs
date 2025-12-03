const carrito = [
    { nombre: 'Monitor 27 Pulgadas', precio: 500 },
    { nombre: 'Televisión', precio: 100 },
    { nombre: 'Tablet', precio: 200 },
    { nombre: 'Audifonos', precio: 300 },
    { nombre: 'Teclado', precio: 400 },
    { nombre: 'Celular', precio: 700 },
]
//Veririfa que todos los productos del carrito tienen un precio menor a 1000
const resultado = carrito.every(producto => producto.precio < 1000);
console.log(resultado); // true


// Verifica si al menos un producto del carrito tiene un precio menor a 1000
const resultado2 = carrito.some(producto => producto.precio < 1000);
console.log(resultado2); // true