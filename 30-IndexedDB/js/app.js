let db;
document.addEventListener('DOMContentLoaded', () => {
    crmDB();

    setTimeout(() => {
        crearCliente();
    }, 5000);

});
function crmDB() {
    // Crear la base de datos
    let crmDB = window.indexedDB.open('crm', 1);

    //Si hay error
    crmDB.onerror = function () {
        console.log('Hubo un error a la hora de crear la base de datos');
    }

    //Si se creo bien
    crmDB.onsuccess = function () {
        console.log('Base de datos creada correctamente');
        db = crmDB.result;
    }

    // Configuracion de la base de datos
    crmDB.onupgradeneeded = function (e) { 
        const db = e.target.result;

        const objectStore = db.createObjectStore('crm', {
            keyPath: 'id',
            autoIncrement: true
        });

        objectStore.createIndex('nombre', 'nombre', { unique: false });
        objectStore.createIndex('email', 'email', { unique: true });
        objectStore.createIndex('telefono', 'telefono', { unique: false });
    }
}
function crearCliente(){
    let transaction = db.transaction(['crm'], 'readwrite');

    transaction.oncomplete = function () {
        console.log('transaccion completada correctamente');
    }

    transaction.onerror = function () {
        console.log('Error al agregar cliente');
    }


    let objectStore = transaction.objectStore('crm');

    let cliente = {
        nombre: 'Juan',
        email: 'juan@example.com',
        telefono: '123456789'
    };
    const peticion = objectStore.add(cliente);
    console.log(peticion);

}