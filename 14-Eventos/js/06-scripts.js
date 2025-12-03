//Event bubblinng   
const cardDiv = document.querySelector('.card');
const infoDiv = document.querySelector('.info');
const titulo = document.querySelector('.titulo');

cardDiv.addEventListener('click', (e) => {
    console.log('Click en card');
    e.stopPropagation(); // Evita que el evento se propague al padre
});

infoDiv.addEventListener('click', (e) => {
    console.log('Click en info');
    e.stopPropagation();
});

titulo.addEventListener('click', (e) => {
    console.log('Click en titulo');
    e.stopPropagation();
}); 