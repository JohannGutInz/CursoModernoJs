class Cliente {
    #nombre;

    setNommbre(nombre) {
        this.#nombre = nombre
    }
    getNombre() {
        return this.#nombre;

    }
}

const juan = new Cliente ();
juan.setNommbre('Juan');
console.log(juan.getNombre());