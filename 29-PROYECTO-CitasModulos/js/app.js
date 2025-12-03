// Importar las clases
import {mascotaInput,propietarioInput,telefonoInput,horaInput,sintomasInput,fechaInput,formulario} from"./selectores.js"
import { datosCita, nuevaCita } from "./funciones.js";
// Eventos
mascotaInput.addEventListener('change', datosCita);
propietarioInput.addEventListener('change', datosCita);
telefonoInput.addEventListener('change', datosCita);
//emailInput.addEventListener('change', datosCita);
fechaInput.addEventListener('change', datosCita);
horaInput.addEventListener('change', datosCita);
sintomasInput.addEventListener('change', datosCita);
formulario.addEventListener('submit', nuevaCita);


