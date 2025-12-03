const carrito = [ 
    {nombre: 'Monitor 20 pulgadas', precio: 500}, 
    {nombre: 'Televisor', precio: 1000}, 
    {nombre: 'Tablet', precio: 300}, 
    {nombre: 'Audifonos', precio: 200},
    {nombre: 'Teclado', precio: 50},
    {nombre: 'Celular', precio: 500},
]

const nuevoArreglo = carrito.map(producto=>`${producto.nombre} - Precio: ${producto.precio}`)
carrito.forEach(producto=>`${producto.nombre} - Precio: ${producto.precio}`); 

console.log(nuevoArreglo);
