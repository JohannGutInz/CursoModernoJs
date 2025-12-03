import { generarId } from "./funciones.js";
export let editando = {
    value: false
}
//Objeto de cita

export const citaObj = {
    id: generarId(),
    mascota: '',
    propietario: '',
    // email: '',
    telefono: '',
    fecha: '',
    hora: '',
    sintomas: ''
};