addEventListener('DOMContentLoaded', () => {

const btnAgregar =document.querySelector('#agregar-btn');
const agregarTarea = document.querySelector('#tarea-input');
const listContainer = document.getElementById('lista-elementos');


     // Agregar un event listener al botón
btnAgregar.addEventListener('click', () => {
  // Obtener el valor del input
  const nuevaTarea = agregarTarea.value;

  // Validar que el input no esté vacío
  if (nuevaTarea.trim() === "") {
    alert("Por favor, ingresa texto para agregar a la lista.");
    return; // Salir si el input está vacío
  }

  // Crear un nuevo elemento <li>
  const nuevoElementoLi = document.createElement('li');

  // Establecer el texto del nuevo <li> con el valor del input
  nuevoElementoLi.textContent = nuevaTarea;

  // Agregar el nuevo <li> a la lista existente
  listContainer.appendChild(nuevoElementoLi);

  // Opcional: Limpiar el input después de agregar el elemento
  agregarTarea.value = "";
  
});


})

/*
🟢 2. Lista de tareas simple (to-do)
Objetivo: Practicar arrays y el DOM.
Requisitos:

Input para agregar una tarea. 

Botón "Agregar".

Mostrar cada tarea como un li en una lista.

Cada tarea debe tener un botón "Eliminar".

👉 Extra: Valida que no se agregue una tarea vacía.

*/
