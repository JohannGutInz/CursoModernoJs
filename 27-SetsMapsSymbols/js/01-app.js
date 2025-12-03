const carrito = new Set();
carrito.add("producto1");
carrito.add("producto2");
carrito.add("producto3");   

console.log(carrito.delete("producto2"));

console.log(carrito.size);

const numeros =[1,2,3,4,5,6,6,5,4,1,2,3];
const numerosUnicos= new Set(numeros);
console.log(numerosUnicos);