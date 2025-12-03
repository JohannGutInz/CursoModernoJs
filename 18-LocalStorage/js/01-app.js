localStorage.setItem('nombre', 'Juan');

const productos = {
    nombre: 'Monitor 20 pulgadas',
    precio: 300

}   
const productosString = JSON.stringify(productos);
localStorage.setItem('producto', productosString);

const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo'];
localStorage.setItem('meses', JSON.stringify(meses));
