const aplicarDescuento = new Promise((resolve, reject) => {
    const descuento = true;

    if (descuento) {
        resolve('Descuento aplicado');
    } else {
        reject('No se pudo aplicar el descuento');
    }
})

aplicarDescuento.then(resultado => {
        console.log(resultado);
    }).catch(error => {
        console.log(error);
    });

//Hay 3 valores posibles para un promise
// 1. Pending: Estado inicial, ni cumplida ni rechazada.
// 2. Fulfilled: La operación se completó con éxito.
// 3. Rejected: La operación falló.
