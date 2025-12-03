const producto = {
nombre: "monitor 20 pulgadas",
precio: 300,
disponible: true
}


// const nombre = producto.nombre;
// console.log(producto.nombre);

// Destructuring
const {nombre,precio,disponible } = producto;
console.log(disponible);

// Destructuring con arreglos
const numeros = [10,20,30,40,50];
const [primero, ...quinto] = numeros;
console.log(quinto);
