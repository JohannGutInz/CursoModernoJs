const producto = {
    nombre: "monitor 20 pulgadas",
    precio: 300,
    disponible: true
}

producto.disponible = false;
delete producto.precio; 
console.log (producto); // {nombre: "monitor 20 pulgadas", disponible: false}   // Se elimina el precio del producto


