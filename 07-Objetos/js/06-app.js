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

const {information:{fabricacion:{pais}}} = producto;
console.log(pais); // // Uncaught ReferenceError: medidas is not defined
