// Variables

const carrito = document.querySelector('#carrito');
const cotenedorCarrito = document.querySelector('#lista-carrito tbody');
const vaciarCarritoBtn = document.querySelector('#vaciar-carrito');
const listaCursos = document.querySelector('#lista-cursos');
let articulosCarrito = [];

cargarEventListeners();
function cargarEventListeners() {
    //Caudno agregar un curso presionando "Agregar al carrito"
    listaCursos.addEventListener('click', agregarCurso);

    //Elimina cursos del carrito
    carrito.addEventListener('click', eliminarCurso);

    //Muestra los cursos del localStorage
    document.addEventListener('DOMContentLoaded', () =>{
        articulosCarrito = JSON.parse(localStorage.getItem('carrito')) ||[];
    
        carritoHtml();
    })

    //Vaciar el carrito
    vaciarCarritoBtn.addEventListener('click', () => {
        articulosCarrito = []; //Reiniciar el carrito
        limpiarHtml(); //Eliminar todo el HTML
    });
}

//Elimina un curso del carrito
function eliminarCurso(e) {
    e.preventDefault();

    //Delegation para eliminar del carrito
    if (e.target.classList.contains('borrar-curso')) {
        const cursoId = e.target.getAttribute('data-id');

        //Elimina del arreglo articulosCarrito por el data-id
        articulosCarrito = articulosCarrito.filter(curso => curso.id !== cursoId);

        carritoHtml(); //Iterar sobre el carrito y mostrar su HTML
    }
}
//Funciones
function agregarCurso(e) {
    e.preventDefault();

    //Delegation para agregar carrito
    if (e.target.classList.contains('agregar-carrito')) {
        const cursoSeleccionado = e.target.parentElement.parentElement;
        leerDatosCurso(cursoSeleccionado);
    }
}

// Lee el contenido del Html al que le dimos click y extare la informacion del curso
function leerDatosCurso(curso) {
    // console.log(curso);

    // Crear un objeto con el contenido del curso actual
    const infoCurso = {
        imagen: curso.querySelector('img').src,
        titulo: curso.querySelector('h4').textContent,
        precio: curso.querySelector('.precio span').textContent,
        id: curso.querySelector('a').getAttribute('data-id'),
        cantidad: 1
    }

    // Revisa si un elemento ya existe en el carrito
    const existe = articulosCarrito.some(curso => curso.id === infoCurso.id);
    if (existe) {
        // Actualizar la cantidad
        const cursos = articulosCarrito.map(curso => {
            if (curso.id === infoCurso.id) {
                curso.cantidad++;
                return curso; // Retorna el curso actualizado
            } else {
                return curso; // Retorna los que no son duplicados  
            }
        });
        articulosCarrito = [...cursos];
    } else {
        // Agregar el curso al carrito
        articulosCarrito = [...articulosCarrito, infoCurso];
    }

    console.log(articulosCarrito);
    carritoHtml();
}


//Muestra el carrito de compras en el HTML
function carritoHtml() {

    // Limpiar el contenedor
    limpiarHtml();

    //Recorrer el carrito y mostrar los cursos
    articulosCarrito.forEach(curso => {
        const { imagen, titulo, precio, id, cantidad } = curso; //Destructuring para obtener las propiedades del curso
        const row = document.createElement('tr');
        row.innerHTML =
            `
            <td><img src="${imagen}" width=100> </td>
            <td>${titulo}</td>
            <td>${precio}</td>
            <td>${cantidad}</td>
            <td>
            <a href="#" class="borrar-curso" data-id="${id}">X</a>
            </td>
         `;

        //Agrega el HTML del carrito en el tbody
        cotenedorCarrito.appendChild(row);
    });

    //Agregar el carrito al Storage
    sincronizarStorage()

}
function sincronizarStorage(){
    localStorage.setItem('carrito',JSON.stringify(articulosCarrito))

}


function limpiarHtml() {
    //Forma lenta
    //contenedorCarrito.innerHTML = '';

    //Forma rapida
    while (cotenedorCarrito.firstChild) {
        cotenedorCarrito.removeChild(cotenedorCarrito.firstChild);
    }
}
