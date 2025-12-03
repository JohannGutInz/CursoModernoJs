let cliente = {
    mesa: '',
    hora: '',
    pedido: []
};
const categorias = {
    1: 'Comida',
    2: 'Bebidas',
    3: 'Postre'
}

const btnGuardarCliente = document.querySelector('#guardar-cliente');
btnGuardarCliente.addEventListener('click', guardarCliente)

function guardarCliente() {
    const mesa = document.querySelector('#mesa').value;
    const hora = document.querySelector('#hora').value;
    //Revisar campos vacios
    const camposVacios = [mesa, hora].some(campo => campo === '');
    if (camposVacios) {
        //Verificar si ya existe una alerta

        const alertaExistente = document.querySelector('.alert-danger');
        if (!alertaExistente) {
            const alerta = document.createElement('DIV');
            alerta.classList.add('alert', 'alert-danger', 'text-center', 'mt-2');
            alerta.textContent = 'Todos los campos son obligatorios';
            document.querySelector('.modal-body form').appendChild(alerta);

            //Eliminar la alerta despues de 3 segundos
            setTimeout(() => {
                alerta.remove();
            }, 3000);
        }
        return;
    }
    //Datos del formulario
    cliente = { ...cliente, mesa, hora }

    //Ocultar modal
    const modalBootstrap = bootstrap.Modal.getInstance(document.querySelector('#formulario'));
    modalBootstrap.hide();
    //Reiniciar formulario
    mostrarSecciones();

    //Obtener platillos de la Api
    obtenerPlatillos();

}
function mostrarSecciones() {
    const seccionesOcultas = document.querySelectorAll('.d-none');
    seccionesOcultas.forEach(seccion => seccion.classList.remove('d-none'));
}

function obtenerPlatillos() {
    // json-server --watch db.json para encender el servidor

    const url = 'http://localhost:3000/platillos';
    fetch(url)
        .then(respuesta => respuesta.json())
        .then(resultado => mostrarPlatillos(resultado))
        .catch(error => console.log(error));
}
function mostrarPlatillos(platillos) {
    const contenido = document.querySelector('#platillos .contenido');

    platillos.forEach(platillo => {
        const row = document.createElement('DIV')
        row.classList.add('row', 'py-3', 'border-top');

        const nombre = document.createElement('div')
        nombre.classList.add('col-md-4');
        nombre.textContent = platillo.nombre;

        const precio = document.createElement('div')
        precio.classList.add('col-md-3', 'fw-bold');
        precio.textContent = `$${platillo.precio} `;

        const categoria = document.createElement('div')
        categoria.classList.add('col-md-3');
        categoria.textContent = categorias[platillo.categoria];

        const inputCantidad = document.createElement('input');
        inputCantidad.type = 'number';
        inputCantidad.value = 0;
        inputCantidad.min = 0;
        inputCantidad.id = `producto-${platillo.id}`;
        inputCantidad.classList.add('form-control');

        //Funcion para agregar el platillo al cliente
        inputCantidad.onchange = function () {
            const cantidad = parseInt(inputCantidad.value);
            agregarPlatillo({ ...platillo, cantidad });
        }

        const agregar = document.createElement('div')
        agregar.classList.add('col-md-2');
        agregar.appendChild(inputCantidad);

        //Agregar al row
        row.appendChild(nombre);
        row.appendChild(precio);
        row.appendChild(categoria);
        contenido.appendChild(row);
        row.appendChild(agregar);
    })
}
function agregarPlatillo(producto) {
    let { pedido } = cliente;

    // Verificar si el producto ya existe en el pedido
    const existe = pedido.some(articulo => articulo.id === producto.id);

    if (producto.cantidad > 0) {
        if (existe) {
            // Actualiza la cantidad del producto existente
            const pedidoActualizado = pedido.map(articulo => {
                if (articulo.id === producto.id) {
                    articulo.cantidad = producto.cantidad;
                }
                return articulo;
            });
            cliente.pedido = [...pedidoActualizado];
        } else {
            // Agrega un nuevo producto
            cliente.pedido = [...pedido, producto];
        }
    } else {
        // Elimina el producto si la cantidad es 0
        cliente.pedido = pedido.filter(articulo => articulo.id !== producto.id);
    }

    // Actualizar resumen visual
    limpiarResumen();

    if (cliente.pedido.length) {
        //Mostrar resumen
        actualizarResumen();
    } else {
        mensajePedidoVacio();
    }
}

function actualizarResumen() {
    const contenido = document.querySelector('#resumen .contenido');
    const resumen = document.createElement('div');
    resumen.classList.add('col-md-6', 'card', 'py-2', 'px-3', 'shadow');

    //Infromacion de la mesa 
    const mesa = document.createElement('P');
    mesa.textContent = 'Mesa : '
    mesa.classList.add('fw-bold');
    const mesaSpan = document.createElement('SPAN');
    mesaSpan.textContent = cliente.mesa;
    mesaSpan.classList.add('fw-normal');

    //Informacion de la hora
    const hora = document.createElement('P');
    hora.textContent = 'Hora : '
    hora.classList.add('fw-bold');
    const horaSpan = document.createElement('SPAN');
    horaSpan.textContent = cliente.hora;
    horaSpan.classList.add('fw-normal');

    //Agregar a los elementos padres
    mesa.appendChild(mesaSpan);
    hora.appendChild(horaSpan);

    //Titulo de la seccion
    const heading = document.createElement('h3');
    heading.textContent = 'platillos consumidos'
    heading.classList.add('my-4', 'text-center');

    //Iterar sobre el array de pedidos e imprimir en pantalla
    const grupo = document.createElement('ul')
    grupo.classList.add('list-group');

    const { pedido } = cliente;
    pedido.forEach(articulo => {
        const { nombre, cantidad, precio, id } = articulo;

        const lista = document.createElement('li');
        lista.classList.add('list-group-item');

        const nombreEl = document.createElement('H4');
        nombreEl.classList.add('my-4');
        nombreEl.textContent = nombre;

        //cantidad del articulo
        const cantidadEl = document.createElement('p');
        cantidadEl.classList.add('fw-bold');
        cantidadEl.textContent = 'Cantidad: ';

        const cantidadValor = document.createElement('span');
        cantidadValor.classList.add('fw-bold', 'text-normal');
        cantidadValor.textContent = cantidad;

        //Precio del articulo
        const precioEl = document.createElement('P');
        precioEl.classList.add('fw-bold');
        precioEl.textContent = 'Precio: ';

        const precioValor = document.createElement('SPAN');
        precioValor.classList.add('fw-bold', 'text-normal');
        precioValor.textContent = `$${precio}`;

        //Subtotal del articulo
        const subtotalEl = document.createElement('P');
        subtotalEl.classList.add('fw-bold');
        subtotalEl.textContent = 'Subtotal: ';

        const subtotalValor = document.createElement('SPAN');
        subtotalValor.classList.add('fw-bold', 'text-normal');
        subtotalValor.textContent = calcularSubtotal(precio, cantidad);

        //Boton para eliminar
        const btnEliminar = document.createElement('BUTTON');
        btnEliminar.classList.add('btn', 'btn-danger', 'btn-sm');
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.onclick = function () {
            eliminarProducto(id);
        }

        //Agregar valores a sus contenedores
        cantidadEl.appendChild(cantidadValor);
        precioEl.appendChild(precioValor);
        subtotalEl.appendChild(subtotalValor);

        //Agregar elementos al LI
        lista.appendChild(nombreEl);
        lista.appendChild(cantidadEl);
        lista.appendChild(precioEl);
        lista.appendChild(subtotalEl);
        lista.appendChild(btnEliminar);


        //agregar lista al grupo principal
        grupo.appendChild(lista);
    });


    //Agregar al contenido
    resumen.appendChild(heading);
    resumen.appendChild(mesa);
    resumen.appendChild(hora);
    resumen.appendChild(grupo);

    contenido.appendChild(resumen);

    //Mostrar formulario de propinas
    formularioPropinas();
}

function limpiarResumen() {
    const contenido = document.querySelector('#resumen .contenido');
    while (contenido.firstChild) {
        contenido.removeChild(contenido.firstChild);
    }


}
function calcularSubtotal(precio, cantidad) {
    return `$${precio * cantidad}`;
}
function eliminarProducto(id) {
    const { pedido } = cliente;
    const resultado = pedido.filter(articulo => articulo.id !== id);
    cliente.pedido = [...resultado];

    // Actualizar resumen visual
    limpiarResumen();

    if (cliente.pedido.length) {
        //Mostrar resumen
        actualizarResumen();
    } else {
        mensajePedidoVacio();
    }
    //El producto se elimino por lo tanto regresamos la cantidad a 0 en el formulario
    const productoEliminado = `#producto-${id}`;
    const inputEliminado = document.querySelector(productoEliminado);
    inputEliminado.value = 0;
}

function mensajePedidoVacio() {
    const contenido = document.querySelector('#resumen .contenido');
    const texto = document.createElement('P');
    texto.classList.add('text-center');
    texto.textContent = 'Aun no hay platillos en el pedido';
    contenido.appendChild(texto);
}

function formularioPropinas() {

    const contenido = document.querySelector('#resumen .contenido');
    const formulario = document.createElement('DIV');
    formulario.classList.add('col-md-6', 'formulario');

    const divFormulario = document.createElement('DIV');
    divFormulario.classList.add('card', 'py-2', 'px-3', 'shadow');

    const heading = document.createElement('H3');
    heading.classList.add('my-4', 'text-center');
    heading.textContent = 'Propina';
    
    //Radio button 10%
    const radio10 = document.createElement('INPUT');
    radio10.type = 'radio';
    radio10.name = 'propina';
    radio10.value ='10';
    radio10.classList.add('form-check-input');
    radio10.onclick = calcularPropina;

    const radio10Label= document.createElement('LABEL');
    radio10Label.textContent ='10%';
    radio10Label.classList.add('form-check-label');

    const radio10Div = document.createElement('DIV');
    radio10Div.classList.add('form-check');

    radio10Div.appendChild(radio10);
    radio10Div.appendChild(radio10Label);

     //Radio button 25%
    const radio25 = document.createElement('INPUT');
    radio25.type = 'radio';
    radio25.name = 'propina';
    radio25.value ='25';
    radio25.classList.add('form-check-input');
    radio25.onclick = calcularPropina;

    const radio25Label= document.createElement('LABEL');
    radio25Label.textContent ='25%';
    radio25Label.classList.add('form-check-label');

    const radio25Div = document.createElement('DIV');
    radio25Div.classList.add('form-check');

    radio25Div.appendChild(radio25);
    radio25Div.appendChild(radio25Label);

    //Agregar al div principal
    divFormulario.appendChild(heading);
    divFormulario.appendChild(radio10Div);
    divFormulario.appendChild(radio25Div);
    

    //Agregar al formulario
    formulario.appendChild(divFormulario);
  



    divFormulario.appendChild(heading);
    formulario.appendChild(divFormulario);
    contenido.appendChild(formulario);

}
function calcularPropina(){
    const {pedido} = cliente;
    let subtotal = 0 ;
    pedido.forEach(articulo => {
        subtotal += articulo.cantidad * articulo.precio;
    });
    
    const proprinaSelecionada = document.querySelector('[name="propina"]:checked').value;
   
    //Calcular la propina
    const propina = ((subtotal *parseInt(proprinaSelecionada))/100);

    //Calcular el total a pagar
    const total = subtotal +propina;
    console.log(total)
    console.log(propina)


}