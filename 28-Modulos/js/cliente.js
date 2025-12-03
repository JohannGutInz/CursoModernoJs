export const nombreCliente = 'Juan';
export const ahorro = 500;

export function mostrarInformacion(nombreCliente, ahorro) {
    return `El cliente ${nombreCliente} tiene un ahorro de $${ahorro}`;
}
 export function tieneSaldo(ahorro){
    if(ahorro> 0){
        console.log('El cliente tiene saldo');
    } else {
        console.log('El cliente no tiene saldo');
    }
 }

 export class Cliente {
    constructor (nombreCliente, ahorro){
        this.nombreCliente = nombreCliente;
        this.ahorro = ahorro;
    }

    mostrarInformacion() {
        return `El cliente ${this.nombreCliente} tiene un ahorro de $${this.ahorro}`;
    }
 }
 
export default function nuevaFuncion(){
    console.log('Esta es una nueva función en el módulo empresa.js');
}