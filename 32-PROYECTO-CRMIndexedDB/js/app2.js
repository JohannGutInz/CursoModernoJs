(function () {
    let DB;

    document.addEventListener('DOMContentLoaded', function () {
        crearDB();      // Crea la base si no existe
        setTimeout(obtenerClientes, 500); // Espera a que se cree para leer
    });

    function crearDB() {
        const crearDB = window.indexedDB.open('crm', 1);

        crearDB.onerror = function () {
            console.log('Error al crear la base de datos');
        };

        crearDB.onsuccess = function () {
            DB = crearDB.result;
        };

        crearDB.onupgradeneeded = function (e) {
            const db = e.target.result;

            // Se crea el object store "clientes" si no existe
            if (!db.objectStoreNames.contains('clientes')) {
                const objectStore = db.createObjectStore('clientes', { keyPath: 'id', autoIncrement: false });

                // Índices para búsquedas
                objectStore.createIndex('nombre', 'nombre', { unique: false });
                objectStore.createIndex('email', 'email', { unique: true });
                objectStore.createIndex('telefono', 'telefono', { unique: false });
                objectStore.createIndex('empresa', 'empresa', { unique: false });
                objectStore.createIndex('id', 'id', { unique: true });
            }
            console.log('Base de datos creada y lista');
        };
    }

    function obtenerClientes() {
        const abrirConexion = window.indexedDB.open('crm', 1);

        abrirConexion.onerror = function () {
            console.log('Error al abrir la base de datos');
        };

        abrirConexion.onsuccess = function () {
            DB = abrirConexion.result;

            const objectStore = DB.transaction('clientes', 'readonly').objectStore('clientes');

            objectStore.openCursor().onsuccess = function (e) {
                const cursor = e.target.result;

                if (cursor) {
                    const { nombre, email, telefono, empresa, id } = cursor.value;
                    console.log(`ID: ${id} - ${nombre} (${email}) - ${telefono} - ${empresa}`);
                    cursor.continue();
                } else {
                    console.log('No hay clientes almacenados');
                }
            };
        };
    }
})();
