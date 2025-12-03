const resultado = document.querySelector('#resultado');
const formulario = document.querySelector('#formulario');
const paginacionDiv = document.querySelector('#paginacion');


const registrosPorPagina = 40;
let totalPaginas;
let iterador;
let paginaActual = 1;

// Eventos

window.onload = () => {
    formulario.addEventListener('submit', validarFormulario);
};

function validarFormulario(e) {
    e.preventDefault();
    const terminoBusqueda = document.querySelector('#termino').value;

    if (terminoBusqueda === '') {
        mostrarAlerta('Por favor ingresa un término de búsqueda');
        return;
    }
    buscarImagenes();
}
function buscarImagenes() {

    const termino = document.querySelector('#termino').value;
    
    const key = '52678602-0ec667436d91b094addbf8de8';
    const url = `https://pixabay.com/api/?key=${key}&q=${termino}&per_page=${registrosPorPagina}&page=${paginaActual}`;

    fetch(url)
        .then(respuesta => respuesta.json())
        .then(resultado => {
            totalPaginas = calcularPaginas(resultado.totalHits);
            mostrarImagenes(resultado.hits);
        })
    // .catch(error => console.log(error));

}

// Generador que va aregistrar la cantidad de elementos de acuerdo a las paginas
function* crearPaginador(total) {
    for (let i = 1; i <= total; i++) {
        yield i;
    }

}
function mostrarAlerta(mensaje) {
    const existeAlerta = document.querySelector('.bg-red-100'); // Valida a traves de la clase si ya existe una alerta, tomando en cuenta que la clase es unica de la alerta
    if (!existeAlerta) {
        //Crear la alerta
        const alerta = document.createElement('p');
        alerta.classList.add('bg-red-100', 'border-red-400', 'text-red-700', 'px-4', 'py-3', 'rounded', 'max-w-lg', 'mx-auto', 'mt-6', 'text-center');
        alerta.innerHTML = `
    <strong class="font-bold">Error!</strong>
    <span class = "block sm:inline">${mensaje}</span>`;

        formulario.appendChild(alerta);
        setTimeout(() => {
            alerta.remove();
        }, 3000);
    }


}

function calcularPaginas(total) {
    return parseInt(Math.ceil(total / registrosPorPagina));
}

function mostrarImagenes(imagenes) {
    //console.log(imagenes);

    // Limpiar html previo
    while (resultado.firstChild) {
        resultado.removeChild(resultado.firstChild);
    }

    //Iterar sobre el arreglo de imagenes y construir el HTML
    imagenes.forEach(imagen => {
        const { previewURL, likes, views, largeImageURL } = imagen;
        resultado.innerHTML += `
        <div class="w-1/2 md:w-1/3 lg:w-1/4 p-3 mb-4">
            <div class="bg-white">
                <img class="w-full" src="${previewURL}">
                <div class"p-4">
        <p class=" block text-center font-bold"> ${likes} <span class="font-light"> Me gusta</span> </p>
        <p class="block text-center font-bold"> ${views} <span class="font-light"> Veces vista</span> </p>
        <a class=" block w-full bg-blue-800 hover:bg-blue-500 text-white uppercase font-bold text-center rounded mt-5 p-1"
        href="${largeImageURL}"target="_blank" rel="noopener  noreferrer"> Ver imagen </a>
                </div>
            <div class="p-4">
        </div>
        `
    });
    //Limpair paginador previo
    while (paginacionDiv.firstChild) {
        paginacionDiv.removeChild(paginacionDiv.firstChild);
    }
    //Generar nuevo HTML para el paginadors
    imprimirPaginador();

}


function imprimirPaginador() {
    iterador = crearPaginador(totalPaginas);
    while (true) {
        const { value, done } = iterador.next();
        if (done) return;
        // Caso contrario, genera unbotón por cada elemento en el generador
        const boton = document.createElement('a');
        boton.href = '#';
        boton.dataset.pagina = value;
        boton.textContent = value;
        boton.classList.add('siguiente', 'bg-yellow-400', 'px-4', 'py-1', 'mr-2', 'font-bold', 'mb-10', 'rounded');

        boton.onclick = () => {
            paginaActual = value;
            buscarImagenes();
        }
        paginacionDiv.appendChild(boton);

    }
}