//Variables
const marca = document.querySelector('#marca');
const year = document.querySelector('#year');
const minimo = document.querySelector('#minimo');
const maximo = document.querySelector('#maximo');
const puertas = document.querySelector('#puertas');
const transmision = document.querySelector('#transmision');
const color = document.querySelector('#color');

//Contenedor para los resultados
const resultado = document.querySelector('#resultado');


const max = new Date().getFullYear();
const min = max - 10;

//Generar un objeto con la busqueda
const datosBusqueda = {
    marca: '',
    year: '',
    minimo: '',
    maximo: '',
    puertas: '',
    transmision: '',
    color: ''
}

//Eventos
document.addEventListener('DOMContentLoaded', () => {
      mostrarAutos(autos); //Muestra los autos al cargar la pagina
    
    llenarSelect(); //Llena las opciones de anos
})
// Evenet Listeners para los selects
marca.addEventListener('change', e => { //e para el evento y e.target.value para el valor seleccionado
    datosBusqueda.marca = e.target.value;
    filtrarAuto();

});
year.addEventListener('change', e => { //e para el evento y e.target.value para el valor seleccionado
    datosBusqueda.year = parseInt(e.target.value); //parseInt para convertir el valor a un numero entero
     filtrarAuto();

});
minimo.addEventListener('change', e => { //e para el evento y e.target.value para el valor seleccionado
    datosBusqueda.minimo = e.target.value;
     filtrarAuto();

});
maximo.addEventListener('change', e => { //e para el evento y e.target.value para el valor seleccionado
    datosBusqueda.maximo = e.target.value;
    filtrarAuto();

});
puertas.addEventListener('change', e => { //e para el evento y e.target.value para el valor seleccionado
    datosBusqueda.puertas = e.target.value;
    filtrarAuto();

});
transmision.addEventListener('change', e => { //e para el evento y e.target.value para el valor seleccionado
    datosBusqueda.transmision = e.target.value; 
     filtrarAuto();

});
color.addEventListener('change', e => { //e para el evento y e.target.value para el valor seleccionado
    datosBusqueda.color = e.target.value;
    console.log(datosBusqueda);
     filtrarAuto();

});



//Funciones
function mostrarAutos(autos) {
    limpiarHTML(); //Limpia el HTML previo
    autos.forEach(auto => {
        const { marca, modelo, year, transmision, puertas, precio, color } = auto;
        const autoHTML = document.createElement('P');

        autoHTML.textContent = `
            ${marca} - ${modelo} - ${year} - ${puertas} - Puertas - Transmision ${transmision} - ${precio} - Color: ${color} 
        `

        //Insertar en el HTML
        resultado.appendChild(autoHTML);

    })
}

//Limpiar Html
function limpiarHTML() {
    while (resultado.firstChild) { //Mientras haya un primer hijo
        resultado.removeChild(resultado.firstChild); //Remueve el primer hijo
    }
}

//Genera los anos del select
function llenarSelect() {
    for (let i = max; i >= min; i--) {

        const option = document.createElement('OPTION');
        option.value = i;
        option.textContent = i;
        year.appendChild(option); //Agrega las opciones al select
    }
}

// Funcion para en base a la busqueda
function filtrarAuto() {
    const resultado = autos.filter(filtrarMarca).filter(filtrarYear).filter(filtrarMinimo).filter(filtrarMaximo).filter(filtrarPuertas).filter(filtrarTransmision).filter(filtrarColor);
    if (resultado.length) {
        
        mostrarAutos(resultado); //Muestra los autos filtrados
    } else {
        noResultado(); //Muestra mensaje de no resultados
    }
}
function noResultado() {
    limpiarHTML(); //Limpia el HTML previo
    const noResultado = document.createElement('div');
    noResultado.classList.add('alerta', 'error');
    noResultado.textContent = 'No hay resultados, intenta con otros terminos de busqueda';
    resultado.appendChild(noResultado);
}

function filtrarMarca(auto) {
    const {marca} = datosBusqueda;
    if(marca) {
        return auto.marca === marca;
    }
    return auto;

}
function filtrarYear(auto) {
    const {year} = datosBusqueda;
    if(year) {
        return auto.year === year;
    }
    return auto;
}
function filtrarMinimo(auto) {
    const {minimo} = datosBusqueda;
    if(minimo) {
        return auto.precio >= minimo;
    }
    return auto;
}
function filtrarMaximo(auto) {
    const {maximo} = datosBusqueda;
    if(maximo) {
        return auto.precio <= maximo;
    }
    return auto;
}
function filtrarPuertas(auto) {
    const {puertas} = datosBusqueda;
    if(puertas) {
        return auto.puertas === parseInt(puertas);
    }
    return auto;
}
function filtrarTransmision(auto) {
    const {transmision} = datosBusqueda;
    if(transmision) {
        return auto.transmision === transmision;
    }
    return auto;
}
function filtrarColor(auto) {
    const {color} = datosBusqueda;
    if(color) {
        return auto.color === color;
    }
    return auto;
}
