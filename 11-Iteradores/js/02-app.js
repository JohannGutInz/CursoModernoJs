//  for(let i = 0; i <10 ; i++) {
//     if (i=== 5) {
//         console.log('El numero es 5, se detiene el bucle');
//         break; // Detiene el bucle cuando i es igual a 5
//     }
//     console.log(`numero : ${i}`);

//  }

 const carrito = [
     { nombre: 'Monitor 20 pulgadas', precio: 500 },
     { nombre: 'Televisor 50 pulgadas', precio: 700 },
     { nombre: 'Tablet', precio: 300, descuento: true },
     { nombre: 'Audifonos', precio: 200 },
     { nombre: 'Teclado', precio: 50 },
     { nombre: 'Celular', precio: 500 }
 ]; 

//  for (let i = 0; i < carrito.length; i++) {
//      if (carrito[i].nombre === 'Tablet') {
//          console.log('Producto encontrado, se detiene el bucle');
//          break; // Detiene el bucle cuando encuentra la Tablet
//      }
//      console.log(`Producto: ${carrito[i].nombre} - Precio: ${carrito[i].precio}`);
//  }

  for (let i = 0; i < carrito.length; i++) {
     if (carrito[i].descuento) {
         console.log(`Producto con descuento: ${carrito[i].nombre} - Precio: ${carrito[i].precio}`);
         continue; // Detiene el bucle cuando encuentra la Tablet
     }
     console.log(`Producto: ${carrito[i].nombre} - Precio: ${carrito[i].precio}`);
 }