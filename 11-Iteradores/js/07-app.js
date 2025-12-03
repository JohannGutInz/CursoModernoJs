//forEach
const pendientes = ['Tarea', 'Comer','ProyecTo', 'Estudiar JavaScript'];

const carrito = [
    { nombre: 'Monitor 20 Pulgadas', precio: 500 },
    { nombre: 'Televisión 50 Pulgadas', precio: 700 },
    { nombre: 'Tablet', precio: 300 },
    { nombre: 'Audífonos', precio: 200 },
]

for(let pendiente of pendientes) {
    console.log(pendiente);
}

for(let producto of carrito) {
    console.log(`${producto.nombre} - Precio: $${producto.precio}`);
}