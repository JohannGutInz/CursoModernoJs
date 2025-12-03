(function () {
    let DB;
    const formulario = document.querySelector('#formulario');
    formulario.addEventListener('submit', validarCliente);

    document.addEventListener('DOMContentLoaded', () => {
        conectarDB();

    });


    function validarCliente(e) {
        e.preventDefault();

        const nombre = document.querySelector('#nombre').value;
        const email = document.querySelector('#email').value;
        const telefono = document.querySelector('#telefono').value;
        const empresa = document.querySelector('#empresa').value;

        if (nombre === '' || email === '' || telefono === '' || empresa === '') {
            imprimirAlerta('Todos los campos son obligatorios', 'error');
            return;
        }

        const cliente = {
            nombre,
            email,
            telefono,
            empresa
        };
        cliente.id = Date.now();

        crearNuevoCliente(cliente);
    }
    function crearNuevoCliente(cliente) {   
        const transaction = DB.transaction(['crm'], 'readwrite');
        const objectStore = transaction.objectStore('crm');

        objectStore.add(cliente);

        transaction.onerror = () => {
            imprimirAlerta('Error al agregar el cliente','error');
        };

        transaction.oncomplete = () => {
            imprimirAlerta('Cliente agregado correctamente');
            formulario.reset();
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 3000);
        };

    }
})();