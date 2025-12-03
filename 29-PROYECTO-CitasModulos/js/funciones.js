import AdminCitas from "./Classes/AdminCitas.js";
const citas = new AdminCitas();
import { citaObj, editando } from "./variables.js";
import Notificacion from "./Classes/Notificacion.js";
import { formulario, formularioInput, mascotaInput,propietarioInput, telefonoInput,fechaInput,horaInput,sintomasInput} from "./selectores.js";

export function datosCita(e) {
    citaObj[e.target.name] = e.target.value;
}

export function nuevaCita(e) {
    e.preventDefault();

        // Validar que no esten vacios los campos 
        if (Object.values(citaObj).some(valor => valor.trim() === '')) {
            new Notificacion({
                texto: 'Todos los campos son obligatorios',
                tipo: 'error'
            })
            return
        }


        if (editando.value) {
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
        editando.value = false;

    }

    export function reinicarObjetivo() {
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

    export function generarId() {
        return Math.random().toString(36).substring(2) + Date.now();
    }

    export function cargarEdicion(cita) {
        Object.assign(citaObj, cita);

        mascotaInput.value = citaObj.mascota;
        propietarioInput.value = citaObj.propietario;
        telefonoInput.value = citaObj.telefono;
        fechaInput.value = citaObj.fecha;
        horaInput.value = citaObj.hora;
        sintomasInput.value = citaObj.sintomas;

        editando.value = true;
        formularioInput.textContent = 'Guardar Cambios';
    }
