class Cliente {
    constructor(nombre, saldo) {
        this.nombre = nombre;
        this.saldo = saldo;
    }

    mostrarInformacio() {

        return `Cliente: ${this.nombre}, tu saldo es de ${this.saldo}`;
    }
    static bienvenida() {

        return `Bienvenido al cajero`
    }

}
// Herencia

class Empresa extends Cliente {
    constructor(nombre, saldo, telefono, categoria) {
        super(nombre, saldo);
        this.telefono = telefono;
        this.categoria = categoria;
    }

    static bienvenida() {

        return `Bienvenido al cajero de empresas`
    }

}
const Juan = new Cliente('Juan', 400);
const empresa = new Empresa('Codigo con juan', 500);
console.log(empresa)
console.log(empresa.mostrarInformacio());

console.log(Cliente.bienvenida());
console.log(Empresa.bienvenida());

