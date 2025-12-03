const nav = document.querySelector('.navegacion');

//Registrar un evento
nav.addEventListener('mouseover', function() {
    console.log('Navegación en mouseover');
}); 
nav.addEventListener('mouseout', function() {
    console.log('Navegación en mouseout');
}); 
nav.addEventListener('click', function() {
    console.log('Navegación en click');
});
nav.addEventListener('dblclick', function() {
    console.log('Navegación en doble click');
});
nav.addEventListener('contextmenu', function(e) {
    e.preventDefault(); // Evita el menú contextual del navegador
    console.log('Navegación en click derecho');
});
