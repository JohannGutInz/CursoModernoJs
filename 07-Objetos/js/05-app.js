const producto = {
    nombre: "monitor 20 pulgadas",
    precio: 300,
    disponible: true,
    information : {
        medidas: {
            peso: '1kg',
            medida: '1m'
        },
        fabricacion: {
            pais: 'china'
        }
    }   
}

console.log(producto);
console.log(producto.information.fabricacion.pais);