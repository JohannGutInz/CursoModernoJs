document.addEventListener('DOMContentLoaded', function () {

    const email = {
        email: '',
        asunto: '',
        mensaje: ''
    }

    //Seleccionar los elementos de la interfaz
    const inputEmail = document.querySelector('#email');
    const inputAsunto = document.querySelector('#asunto');
    const inputMensaje = document.querySelector('#mensaje');
    const formulario = document.querySelector('#formulario');
    const inputcc = document.querySelector('#cc');
    const btnSubmit = document.querySelector('#formulario button[type="submit"]');
    const btnReset = document.querySelector('#formulario button[type="reset"]');
    const spiner = document.querySelector('#spiner');

    //Asignar los eventos a los inputs
    inputEmail.addEventListener('input', validar);
    inputAsunto.addEventListener('input', validar);
    inputMensaje.addEventListener('input', validar);
    formulario.addEventListener('submit', enviarEmail);
    inputcc.addEventListener('input', validarCC);

    function validarCC(e) {
        if (e.target.id === 'cc' && !validarEmail(e.target.value)) {
            mostrarAlerta('El CC no es valido', e.target.parentElement);
            comprobarEmail(); // Comprobar si el objeto email tiene todos los campos
            return; // Detener la ejecución si el CC no es válido
        }
        limpiarAlerta(e.target.parentElement);
      
    };
    function enviarEmail(e) {
        e.preventDefault(); // Evitar el comportamiento por defecto del formulario
        spiner.classList.add('flex'); // Mostrar el spiner
        spiner.classList.remove('hidden'); // Cambiar la clase para mostrar el spiner

        setTimeout(() => {
            spiner.classList.remove('flex'); // Ocultar el spiner
            spiner.classList.add('hidden'); // Cambiar la clase para ocultar el spiner

            const alertaExito = document.createElement('p');
            alertaExito.classList.add(
                'bg-green-500',
                'text-white',
                'p-2',
                'text-center',
                'rounded-lg',
                'mt-10',
                'font-bold',
                'text-sm',
                'uppercase'
            );

            alertaExito.textContent = 'Se envió correctamente el email';
            formulario.appendChild(alertaExito);
            setTimeout(() => alertaExito.remove(), 2000);
            // Limpiar el formulario
        }, 3000); // Simular un tiempo de espera para enviar el email
        resetFormulario();

    }

    btnReset.addEventListener('click', function (e) {
        e.preventDefault(); // Evitar el comportamiento por defecto del botón reset
        resetFormulario();
    });


    function validar(e) {
        if (e.target.value.trim() === '') {
            mostrarAlerta(`El campo ${e.target.id} es obligatorio`, e.target.parentElement);
            email[e.target.name] = ''; // Limpiar el campo correspondiente en el objeto email
            comprobarEmail(); // Comprobar si el objeto email tiene todos los campos
            return; // Detener la ejecución si hay un error
        }

        if (e.target.id === 'email' && !validarEmail(e.target.value)) {
            mostrarAlerta('El email no es válido', e.target.parentElement);
            email[e.target.name] = ''; // Limpiar el campo correspondiente en el objeto email
            comprobarEmail();

            return; // Detener la ejecución si el email no es válido
        }



        limpiarAlerta(e.target.parentElement); // Limpiar la alerta si el campo es válido
        // Si el campo es válido, asignar el valor al objeto email
        // Asignar el valor al objeto email
        email[e.target.name] = e.target.value.trim().toLowerCase();  //Asignar el valor al objeto email
        comprobarEmail(); // Comprobar si el objeto email tiene todos los campos
    }

    function mostrarAlerta(mensaje, referencia) {
        limpiarAlerta(referencia);

        //Generar alerta en HTML
        const error = document.createElement('P');
        error.textContent = mensaje;
        error.classList.add('bg-red-600', 'text-white', 'p-3', 'text-center');


        referencia.appendChild(error);      //Inyerctar el error al formulario
    }

    function limpiarAlerta(referencia) {
        const alerta = referencia.querySelector('.bg-red-600');
        if (alerta) {
            alerta.remove();
        }
    }

    function validarEmail(e) {
        const regex = /^\w+([.-_+]?\w+)*@\w+([.-]?\w+)*(\.\w{2,10})+$/
        const resultado = regex.test(inputEmail.value);
        return resultado;
    }

    function comprobarEmail() {
        if (Object.values(email).includes('')) {
            btnSubmit.classList.add('opacity-50');
            btnSubmit.disabled = true;
            return;
        }
        btnSubmit.classList.remove('opacity-50');
        btnSubmit.disabled = false;
    }
    function resetFormulario() {
        email.email = ''; // Limpiar el objeto email
        email.asunto = '';
        email.mensaje = '';
        formulario.reset();
        comprobarEmail(); // Comprobar si el objeto email tiene todos los campos
    }
});


