// Seleccionar elementos por su clases 
const header = document.getElementsByClassName("header")
console.log(header); // Devuelve un HTMLCollection
const hero = document.getElementsByClassName("hero")
console.log(hero); // Devuelve un HTMLCollection    

// Si las clases existen m;as de una vez, devuelve un HTMLCollection
const contenedor = document.getElementsByClassName("contenedor")
console.log(contenedor); // Devuelve un HTMLCollection