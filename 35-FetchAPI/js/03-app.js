const cargarJSONarrayBtn = document.querySelector('#cargarJSONArray');
cargarJSONarrayBtn.addEventListener('click', obtenerDatos); 

function obtenerDatos() {
 const url = 'data/empleados.json';
    fetch(url)
    .then(respuesta => respuesta.json())
    .then(datos => mostrarHTML(datos))
}

function mostrarHTML(empleados) {
    const contenido = document.querySelector('.contenido');
    let html = '';

    empleados.forEach(empleado => {
        const {id, nombre, empresa, trabajo} = empleado;
        html += `
            <p>Nombre: ${nombre} </p>
            <p>Empresa: ${empresa} </p>
            <p>Trabajo: ${trabajo} </p>
            <hr>
        `
    });
    contenido.innerHTML = html;

}