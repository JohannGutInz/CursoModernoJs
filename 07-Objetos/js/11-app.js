const producto = {
    nombre: "monitor 20 pulgadas",
    precio: 300,
    disponible: true,
    mostrarInforacion: function() {
        console.log(`El producto: ${this.nombre} tiene un precio de: ${this.precio}`);
}
}


const producto2 = {
    nombre: "Tablet",
    precio: 3000,
    disponible: true,
    mostrarInforacion: function() {
        console.log(`El producto: ${this.nombre} tiene un precio de: ${this.precio}`);
}
}
producto.mostrarInforacion();

producto2.mostrarInforacion(); // El producto: monitor 20 pulgadas tiene un precio de: 300   
