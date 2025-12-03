function *generarCarrito (carrito){
    for(let i =0; i< carrito.length; i++){
        yield carrito[i];
    }
}

    const carrito =['producto1','producto2','producto3'];
    const iterador = generarCarrito(carrito);
    console.log(iterador.next()); // { value: 'producto1', done: false }
    console.log(iterador.next()); // { value: 'producto2', done: false }
    console.log(iterador.next()); // { value: 'producto3', done: false }
    console.log(iterador.next()); // { value: undefined, done: true }