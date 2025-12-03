// Selectores

const mascotaInput = document.querySelector('#mascota');
const propietarioInput = document.querySelector('#propietario');
//const emailInput = document.querySelector('#email');
const telefonoInput = document.querySelector('#telefono');
const fechaInput = document.querySelector('#fecha');
const horaInput = document.querySelector('#hora');
const sintomasInput = document.querySelector('#sintomas');

const formulario = document.querySelector('#nueva-cita');
const formularioInput = document.querySelector('#nueva-cita button[type="submit"]');

const citasList = document.querySelector('#citas');
let editando = false;
//Objeto de cita

const citaObj = {
    id: generarId(),
    mascota: '',
    propietario: '',
    // email: '',
    telefono: '',
    fecha: '',
    hora: '',
    sintomas: ''
};
class Notificacion {
    constructor({ texto, tipo }) {
        this.texto = texto
        this.tipo = tipo
        this.mostrar();

    }
    mostrar() {
        //Crear notificacion
        const alerta = document.createElement('div');

        alerta.classList.add('text-center', 'w-full', 'p-3', 'text-black', 'my-5', 'alert', 'uppercase', 'font-bold', 'text-sm');

        //Eliminar alertas duplicadas
        const alertaPrevia = document.querySelector('.alert');
        // if(alertaPrevia){
        //     alertaPrevia.remove();
        // }

        alertaPrevia?.remove(); //Funcion de encadenamiento opcional


        //Si es de tipo error agrega una clase
        this.tipo === 'error' ? alerta.classList.add('bg-red-500') : alerta.classList.add('bg-green-500');

        //Mensaje de la alerta
        alerta.textContent = this.texto;

        //Agregar al DOM
        formulario.parentElement.insertBefore(alerta, formulario);

        //Quitar despues de 3 segundos
        setTimeout(() => {
            alerta.remove();
        }, 3000);

    }
}

// Clases para crear citas

class AdminCitas {
    constructor() {
        this.citas = [];
    }
    agregar(cita) {
        this.citas = [...this.citas, cita];
        this.mostrarCitas();
    }

    editar(citaActualizada) {
        this.citas = this.citas.map(cita => cita.id === citaActualizada.id ? citaActualizada : cita);
        this.mostrarCitas();
    }

    eliminar(id){
        this.citas =this.citas.filter(cita=> cita.id !== id);
        this.mostrarCitas();
    }
   


    mostrarCitas() {

        //Limpiar el HTML
        while (citasList.firstChild) {
            citasList.removeChild(citasList.firstChild);
        }
         //Si hay citas
        if(this.citas.length ===0 ){
            citasList.innerHTML = `<p class="text-center">No hay citas, agrega una</p>`;
            return;
        }
         // generar las citas
        this.citas.forEach(cita => {
            const divCita = document.createElement('div');
            divCita.classList.add('mx-5', 'my-10', 'bg-white', 'shadow-md', 'px-5', 'py-10', 'rounded-xl', 'p-3');

            const mascota = document.createElement('p');
            mascota.classList.add('font-normal', 'mb-3', 'text-gray-700', 'normal-case')
            mascota.innerHTML = `<span class="font-bold uppercase">Mascota: </span> ${cita.mascota}`;

            const propietario = document.createElement('p');
            propietario.classList.add('font-normal', 'mb-3', 'text-gray-700', 'normal-case')
            propietario.innerHTML = `<span class="font-bold uppercase">Propietario: </span> ${cita.propietario}`;

            const telefono = document.createElement('p');
            telefono.classList.add('font-normal', 'mb-3', 'text-gray-700', 'normal-case')
            telefono.innerHTML = `<span class="font-bold uppercase">Teléfono: </span> ${cita.telefono}`;

            const fecha = document.createElement('p');
            fecha.classList.add('font-normal', 'mb-3', 'text-gray-700', 'normal-case')
            fecha.innerHTML = `<span class="font-bold uppercase">Fecha: </span> ${cita.fecha}`;
            const hora = document.createElement('p');
            hora.classList.add('font-normal', 'mb-3', 'text-gray-700', 'normal-case')
            hora.innerHTML = `<span class="font-bold uppercase">Hora: </span> ${cita.hora}`;

            const sintomas = document.createElement('p');
            sintomas.classList.add('font-normal', 'mb-3', 'text-gray-700', 'normal-case')
            sintomas.innerHTML = `<span class="font-bold uppercase">Síntomas: </span> ${cita.sintomas}`;

            // Botones de eliminar y editar
            const btnEditar = document.createElement('button');
            btnEditar.classList.add('py-2', 'px-10', 'bg-indigo-600', 'hover:bg-indigo-700', 'text-white', 'font-bold', 'uppercase', 'rounded-lg', 'flex', 'items-center', 'gap-2', 'btn-editar');
            btnEditar.innerHTML = 'Editar <svg fill="none" class="h-5 w-5" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" stroke="currentColor"><path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>'
            const clone = structuredClone(cita);
            btnEditar.onclick = () => cargarEdicion(clone);


            const btnEliminar = document.createElement('button');
            btnEliminar.classList.add('py-2', 'px-10', 'bg-red-600', 'hover:bg-red-700', 'text-white', 'font-bold', 'uppercase', 'rounded-lg', 'flex', 'items-center', 'gap-2');
            btnEliminar.innerHTML = 'Eliminar <svg fill="none" class="h-5 w-5" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" stroke="currentColor"><path d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>'
            btnEliminar.onclick = () => this.eliminar(cita.id)

            const cotenedorBotones = document.createElement('div');
            cotenedorBotones.classList.add('flex', 'justify-between', 'mt-5');
            cotenedorBotones.appendChild(btnEditar);
            cotenedorBotones.appendChild(btnEliminar);

            // Agregar al HTML
            divCita.appendChild(mascota);
            divCita.appendChild(propietario);
            divCita.appendChild(telefono);
            divCita.appendChild(fecha);
            divCita.appendChild(hora);
            divCita.appendChild(sintomas);
            divCita.appendChild(cotenedorBotones);
            citasList.appendChild(divCita);
        });

    }

}
// Eventos
mascotaInput.addEventListener('change', datosCita);
propietarioInput.addEventListener('change', datosCita);
telefonoInput.addEventListener('change', datosCita);
//emailInput.addEventListener('change', datosCita);
fechaInput.addEventListener('change', datosCita);
horaInput.addEventListener('change', datosCita);
sintomasInput.addEventListener('change', datosCita);
formulario.addEventListener('submit', nuevaCita);


function datosCita(e) {
    citaObj[e.target.name] = e.target.value;

}

const citas = new AdminCitas();


function nuevaCita(e) {
    e.preventDefault();

    // Validar que no esten vacios los campos 
    if (Object.values(citaObj).some(valor => valor.trim() === '')) {
        new Notificacion({
            texto: 'Todos los campos son obligatorios',
            tipo: 'error'
        })
        return
    }


    if (editando) {
        citas.editar({ ...citaObj });
         new Notificacion({
            texto: 'Paciente actualizado',
            tipo: 'exito'
        })

    } else {
        citas.agregar({ ...citaObj });
        new Notificacion({
            texto: 'Paciente registrado',
            tipo: 'exito'
        })
    }
    formulario.reset();
    reinicarObjetivo();
    formularioInput.textContent = 'Registrar cita';
    editando= false;

}

function reinicarObjetivo() {
    //Reiniciar el objeto
    citaObj.id = generarId();
    citaObj.mascota = '';
    citaObj.propietario = '';
    //citaObj.email = '';
    citaObj.telefono = '';
    citaObj.fecha = '';
    citaObj.hora = '';
    citaObj.sintomas = '';

    /*Reiniciar el forumulario con assign 
    Objecto.assign(citaObj, {
        mascota: '',
        propietario: '',
        //email: '',
        telefono: '',
        fecha: '',
        hora: '',
        sintomas: ''
    */
}

function generarId() {
    return Math.random().toString(36).substring(2) + Date.now();
}

function cargarEdicion(cita) {
    Object.assign(citaObj, cita);

    mascotaInput.value = citaObj.mascota;
    propietarioInput.value = citaObj.propietario;
    telefonoInput.value = citaObj.telefono;
    fechaInput.value = citaObj.fecha;
    horaInput.value = citaObj.hora;
    sintomasInput.value = citaObj.sintomas;

    editando = true;
    formularioInput.textContent = 'Guardar Cambios';
}
