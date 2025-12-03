function crearIterador(carrito) {
    let i = 0;

    return {
        siguiente: () => {
            const fin =(i >= carrito.length);
            const valor = !fin ? carrito[i++] : undefined;

            return {
                fin,
                valor
            }
        }

    }

}
const carrito = ['producto1', 'producto2', 'producto3'];
const iterador = crearIterador(carrito);
console.log(iterador.siguiente()); // { fin: false, valor: 'producto1' 


const carritoObj = {
  items: ['p1','p2'],
  [Symbol.iterator]() {
    let i = 0;
    const items = this.items;
    return {
      next() {
        const done = i >= items.length;
        return { value: !done ? items[i++] : undefined, done };
      }
    };
  }
};

for (const item of carritoObj) {
  console.log(item); // funciona porque carritoObj es iterable
}
