

(function () {
    let DB;
    const formulario = document.querySelector('#formulario');

    document.addEventListener('DOMContentLoaded',  () => {
        conectarDB();

        formulario.addEventListener('submit', validarCliente);
    });

    function conectarDB() {
        const abrirConexion = window.indexedDB.open('crm', 2);

        abrirConexion.onerror = () => {
            console.log('Error al conectar a la base de datos');
        }
        abrirConexion.onsuccess = () => {
            DB = abrirConexion.result;
        }
    }

    function validarCliente(e) {
        e.preventDefault();
        console.log('Validando cliente...');

        // Leer los imputs
        const nombre = document.querySelector('#nombre').value;
        const email = document.querySelector('#email').value;
        const telefono = document.querySelector('#telefono').value;
        const empresa = document.querySelector('#empresa').value;

        if (nombre === '' || email === '' || telefono === '' || empresa === '') {
            imprimirAlerta('Todos los campos son obligatorios', 'error');
            return;
        }
        //Crear un objeto con la información
        const cliente = {
            nombre, 
            email, 
            telefono, 
            empresa
        }
        cliente.id = Date.now(); // Usar timestamp como ID
        crearNuevoCliente(cliente);
    }

    function crearNuevoCliente(cliente){
        const transaction = DB.transaction(['crm'], 'readwrite');

        const objectStore = transaction.objectStore('crm');

        objectStore.add(cliente);

        transaction.onerror = function() {
            imprimirAlerta('Hubo un error al agregar el cliente', 'error');
        }

        transaction.oncomplete = function() {
            imprimirAlerta('Cliente agregado correctamente', 'exito');
             
            setTimeout(() => {
                formulario.reset();
                window.location.href = 'index.html';
            }, 3000);
           
        }
    }

    function imprimirAlerta(mensaje, tipo) {

        const alerta = document.querySelector('.alerta');
        if (!alerta) {
            //Crear alerta
            const divMensaje = document.createElement('div');
            divMensaje.classList.add('px-4', 'py-3', 'rounded', 'border', 'mx-auto', 'mt-6', 'text-center', 'alerta');
            if (tipo === 'error') {
                divMensaje.classList.add('bg-red-100', 'border-red-400', 'text-red-700');
            } else {
                divMensaje.classList.add('bg-green-100', 'border-green-400', 'text-green-700');
            }
            divMensaje.textContent = mensaje;
            formulario.appendChild(divMensaje);

            setTimeout(() => {
                divMensaje.remove();
            }, 3000);
        }
    }



})();