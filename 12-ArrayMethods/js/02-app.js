const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio'];

const carrito = [
    { nombre: 'Monitor 27 Pulgadas', precio: 500 },
    { nombre: 'Televisión', precio: 100 },
    { nombre: 'Tablet', precio: 200 },
    { nombre: 'Audifonos', precio: 300 },
    { nombre: 'Teclado', precio: 400 },
    { nombre: 'Celular', precio: 700 },
]
// Encontrar el mes de Marzo
const indice = meses.findIndex(mes => mes === 'Marzo');
console.log(indice); // 2

// encontrar el producto con un precio de 200
const producto = carrito.findIndex(producto => producto.precio === 200); 
console.log(producto); // { nombre: 'Tablet', precio: 200 }