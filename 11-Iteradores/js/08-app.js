const automovil = {
    modelo: 'Mustang',
    year : 2023,
    motor : 'V8',
    color : 'Rojo',
}

for (let [llave, valor] of Object.entries(automovil)) {
    console.log(`${llave} : ${valor}`);
}