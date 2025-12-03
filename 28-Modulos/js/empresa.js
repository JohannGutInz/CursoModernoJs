import { Cliente } from "./cliente.js";

export class Empresa extends Cliente {
    constructor(nombreCliente, ahorro, categoria) {
        super(nombreCliente, ahorro);
        this.categoria = categoria;
    }

    mostrarInformacion() {
        return `Nombre: ${this.nombreCliente}, Ahorro: ${this.ahorro}, Categoría: ${this.categoria}`;
    }
}   
