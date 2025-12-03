const container = document.querySelector('.container');
const resultado = document.querySelector('#resultado');
const formulario = document.querySelector('#formulario');

window.addEventListener('load', () => {
    formulario.addEventListener('submit', buscarClima);

})

function buscarClima(e) {
    e.preventDefault();

    //Validar
    const ciudad = document.querySelector('#ciudad').value;
    const pais = document.querySelector('#pais').value;

    if (ciudad === '' || pais === '') {
        mostrarError('Ambos campos son obligatorios');
        return;

    }
    //Consultar la API
    consultarAPI(ciudad, pais);


    function mostrarError(mensaje) {

        const alertaExistente = document.querySelector('.bg-red-100');
        if (!alertaExistente) {


            //Crear una alerta con scripting
            const alerta = document.createElement('div');
            alerta.classList.add('bg-red-100', 'border-red-400', 'text-red-700', 'px-4', 'py-3', 'rounded', 'max-w-md', 'mx-auto', 'mt-6', 'text-center');

            alerta.innerHTML = `
            <strong class="font-bold">Error!</strong>
            <span class="block">${mensaje}</span>
        `;
            container.appendChild(alerta);
            //Eliminar la alerta después de 3 segundos
            setTimeout(() => {
                alerta.remove();
            }, 3000);
        }
    }

    function consultarAPI(ciudad, pais) {
        const appId = '93e6653dbc76e22d7e52daa517fa7e50';
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad},${pais}&appid=${appId}`;
        // https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API key}
        spinner(); //Muestra un spinner de carga
        fetch(url)
            .then(respuesta => respuesta.json())
            .then(datos => {
                console.log(datos);
                limpiarHTML(); //Limpiar el HTML previo
                if (datos.cod === "404") {
                    mostrarError('Ciudad no encontrada');
                    return;
                }
                // Mostrar los datos del clima
                mostrarClima(datos);
            })
            .catch(error => {
                console.error('Error:', error);
            });
    }
    function mostrarClima(datos) {
        const { name, main: { temp, temp_min, temp_max, } } = datos;

        const centigrados = kelvinACentigrados(temp);
        const min = kelvinACentigrados(temp_min);
        const max = kelvinACentigrados(temp_max);

        const nombreCiudad = document.createElement('p');
        nombreCiudad.textContent = `Clima en ${name}`;
        nombreCiudad.classList.add('font-bold', 'text-2xl', 'text-white', 'text-center', 'mt-6');


        const actual = document.createElement('div');
        actual.innerHTML = `${centigrados} &#8451;`;
        actual.classList.add('font-bold', 'text-6xl');

        const tempMax = document.createElement('p');
        tempMax.innerHTML = `Max: ${max} &#8451;`;
        tempMax.classList.add('text-xl');

        const tempMin = document.createElement('p');
        tempMin.innerHTML = `Min: ${min} &#8451;`;
        tempMin.classList.add('text-xl');

        const resultadoDiv = document.createElement('div');
        resultadoDiv.classList.add('text-center', 'text-white');
        resultado.appendChild(nombreCiudad);
        resultadoDiv.appendChild(actual);
        resultadoDiv.appendChild(tempMax);
        resultadoDiv.appendChild(tempMin);
        resultado.appendChild(resultadoDiv);

    }

    const kelvinACentigrados = grados => parseInt(grados - 273.15);

    function limpiarHTML() {
        while (resultado.firstChild) {
            resultado.removeChild(resultado.firstChild);
        }
    }

    function spinner() {
        limpiarHTML();
        const spinner = document.createElement('div');
        spinner.classList.add('spinner');
        spinner.innerHTML = `
            <div class="double-bounce1"></div>
            <div class="double-bounce2"></div>
        `;
        resultado.appendChild(spinner);
    }

}