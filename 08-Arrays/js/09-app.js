const carrito = [ 
    {nombre: 'Monitor 20 pulgadas', precio: 500}, 
    {nombre: 'Televisor', precio: 1000}, 
    {nombre: 'Tablet', precio: 300}, 
    {nombre: 'Audifonos', precio: 200},
    {nombre: 'Teclado', precio: 50},
    {nombre: 'Celular', precio: 500},
]

for (let i=0; i<carrito.length; i++) {
    console.log(carrito[i]);
}

carrito.forEach(function(producto, index) {
    console.log(`${index}: ${producto.nombre} - Precio: $${producto.precio}`);
})
carrito.forEach(producto => console.log(producto.nombre)); // Solo el nombre
carrito.forEach(producto => console.log(producto.precio)); // Solo el precio
carrito.forEach(producto => console.log(`${producto.nombre} - Precio: $${producto.precio}`)); // Nombre y precio    
carrito.forEach(producto => console.log(`${producto.nombre} - Precio: $${producto.precio}`)); // Nombre y precio
