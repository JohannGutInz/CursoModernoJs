import {formulario} from'../selectores.js';
export default class Notificacion {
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