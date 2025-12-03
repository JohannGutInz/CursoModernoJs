const card = document.querySelector('.card');
console.log(card); // Devuelve el primer elemento con la clase 'card'

const info = document.querySelector('.premium .info');
console.log(info); // Devuelve el primer elemento con la clase 'info'

const card2 = document.querySelector('section.hospedaje .card:nth-of-type(2)');
console.log(card2); // Devuelve el segundo elemento con la clase 'card'

const forumulario = document.querySelector('.contenido-hero #formulario');
console.log(forumulario); // Devuelve el primer elemento con el id 'formulario'