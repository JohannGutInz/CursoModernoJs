const enlace = document.createElement('A');

//Agregandole el texto
enlace.textContent = 'Nuevo enlace';


// Aádiendo href
enlace.href = '/nuevo-enlace';

enlace.target = '_blank'; // Abrir en nueva pestaña

console.log(enlace);
//Seleccionar la navegacion

const navegacion = document.querySelector('.navegacion');

//Agregar el enlace a la navegacion
navegacion.appendChild(enlace);


//CREAR UN CARD DE FORMA DINAMICA

const parrafo1 = document.createElement('P');
parrafo1.textContent = 'Concierto';
parrafo1.classList.add('categoria', 'concierto');

const parrafo2 = document.createElement('P');
parrafo2.textContent = 'Concierto de Rock en la Ciudad';
parrafo2.classList.add('titulo');

const parrafo3 = document.createElement('P');
parrafo3.textContent = '$800 por persona';
parrafo3.classList.add('precio');

//Crear div con la clase de info
 const info = document.createElement('div');
info.classList.add('info');
//Agregando los parrafos al div
info.appendChild(parrafo1);
info.appendChild(parrafo2);
info.appendChild(parrafo3);
//Crear la imagen
const imagen = document.createElement('IMG');
imagen.src = 'img/hacer2.jpg';
imagen.alt = 'Concierto de Rock';

//Crear el card
const card = document.createElement('div');
card.classList.add('card');

//Agregar la imagen al card
card.appendChild(imagen);

//Agregar la info al card
card.appendChild(info);

//Agregar el card al contenedor principal
const contenedor = document.querySelector('.hacer .contenedor-cards');
contenedor.appendChild(card);