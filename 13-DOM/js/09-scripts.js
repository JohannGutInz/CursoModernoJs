// const navegacion = document.querySelector('.navegacion');
// console.log(navegacion);
// console.log(navegacion.childNodes) // Los espacios en blando son considerados elementos

// console.log(navegacion.children); // Devuelve los elementos hijos, sin espacios en blanco

const card = document.querySelector('.card');
console.log(card.children[1].children[1]); // Accede al texto del segundo hijo del primer hijo del elemento con clase card

console.log(card.parentElement.parentElement); // Accede al padre del padre del elemento con clase card
console.log(card.nextElementSibling); // Accede al siguiente elemento hermano del elemento con clase card
console.log(card.previousElementSibling); // Accede al elemento hermano anterior del elemento con clase card    