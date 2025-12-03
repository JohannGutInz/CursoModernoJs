document.addEventListener('visibilitychange', () => {
    if(document.visibilityState === 'visible') {
        console.log('Ejecutar la funcion de actualizar');
    } else {
        console.log('Pausar la funcion de actualizar');
    }
});
