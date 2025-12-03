//forEach
const pendientes = ['Tarea', 'Comer','ProyecTo', 'Estudiar JavaScript'];

pendientes.forEach ((pendientes, indice) => {
console.log(`${indice} : ${pendientes}`)})
    
const carrito = [
    { nombre: 'Monitor 20 Pulgadas', precio: 500 },
    { nombre: 'Televisión 50 Pulgadas', precio: 700 },
    { nombre: 'Tablet', precio: 300 },
    { nombre: 'Audífonos', precio: 200 },
]

carrito.forEach((producto, indice) => { 
    console.log(`${indice} : ${producto.nombre} - Precio: $${producto.precio}`);
})
// forEach con un objeto