class Cliente {
    constructor(nombre, saldo) {
        this.nombre = nombre;
        this.saldo = saldo;
    }

    mostrarInformacio() {

        return `Cliente: ${this.nombre}, tu saldo es de ${this.saldo}`;
    }
    static bienvenida(){

        return `Bienvenido al cajero`
    }

}

const Juan = new Cliente('Juan', 400);
console.log(Juan.mostrarInformacio());
console.log(Cliente.bienvenida());
console.log(Juan);


const Cliente2 = class {
    constructor(nombre, saldo) {
        this.nombre = nombre;
        this.saldo = saldo;
    }
     mostrarInformacio() {

        return `Cliente: ${this.nombre}, tu saldo es de ${this.saldo}`;
    }
}

const Juan2 = new Cliente2('Juan', 400);
console.log(Juan2.mostrarInformacio());
console.log(Juan2);