(function () {
    let DB;

    document.addEventListener('DOMContentLoaded', () => {
        // Abrir o crear la DB
        const abrirConexion = window.indexedDB.open('crm', 2);

        abrirConexion.onerror = () => console.log('Error al conectar la base de datos');

        abrirConexion.onsuccess = () => {
            DB = abrirConexion.result;
            obtenerClientes();
        };

        abrirConexion.onupgradeneeded = (e) => {
            DB = e.target.result;

            // Crear object store "clientes"
            if (!DB.objectStoreNames.contains('clientes')) {
                const objectStore = DB.createObjectStore('clientes', { keyPath: 'id', autoIncrement: true });
                objectStore.createIndex('nombre', 'nombre', { unique: false });
                objectStore.createIndex('email', 'email', { unique: true });
                objectStore.createIndex('telefono', 'telefono', { unique: false });
                objectStore.createIndex('empresa', 'empresa', { unique: false });
                console.log('Object store "clientes" creada');
            }
        };
    });

    function obtenerClientes() {
        const transaction = DB.transaction(['clientes'], 'readonly');
        const objectStore = transaction.objectStore('clientes');

        objectStore.openCursor().onsuccess = function (e) {
            const cursor = e.target.result;
            if (cursor) {
                const { nombre, email, telefono, empresa, id } = cursor.value;
                const listadoCliente = document.querySelector('#listado-clientes');
                listadoCliente.innerHTML += `
                    <tr>
                        <td>${nombre}<br>${email}</td>
                        <td>${telefono}</td>
                        <td>${empresa}</td>
                        <td>
                            <a href="editar-cliente.html?id=${id}">Editar</a>
                            <a href="#" data-cliente="${id}">Eliminar</a>
                        </td>
                    </tr>
                `;
                cursor.continue();
            }
        };
    }

    // Exportar DB globalmente para otros scripts
    window.DB = DB;
})();
