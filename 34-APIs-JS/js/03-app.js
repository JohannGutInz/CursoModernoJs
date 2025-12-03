window.addEventListener('online', actualizarEstado); 
window.addEventListener('offline', actualizarEstado); 

function actualizarEstado() {
    if(navigator.onLine) {
        console.log('Estamos en línea');
    } else {
        console.log('Estamos sin conexión');
    }
}