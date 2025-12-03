const primerEnlace = document.querySelector('a');
console.log(primerEnlace);

// Elminiar desde el padre
const navegacion = document.querySelector('.navegacion');
navegacion.removeChild(navegacion.children);
console.log(navegacion);