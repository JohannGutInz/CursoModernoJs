const formulario = document.querySelector('#formulario');
formulario.addEventListener('submit', function(e) {
    e.preventDefault(); // Evita el envío del formulario

    // Validar campos
    const nombre = document.querySelector('#nombre').value;
    const email = document.querySelector('#email').value;

    if (nombre === '' || email === '') {
        mostrarAlerta('Todos los campos son obligatorios', 'error');
        return;
    }

    // Enviar datos
    console.log('Formulario enviado:', { nombre, email });
    mostrarAlerta('Formulario enviado correctamente', 'exito');
});
