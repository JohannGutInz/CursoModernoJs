document.addEventListener('DOMContentLoaded', () => {
  const btnAgregar = document.querySelector('#agregar-btn');
  const inputTarea = document.querySelector('#tarea-input');
  const lista = document.getElementById('lista-elementos');

  btnAgregar.addEventListener('click', () => {
    const texto = inputTarea.value.trim();

    if (!texto) {
      alert("Por favor, ingresa una tarea.");
      return;
    }

    const li = document.createElement('li');
    li.textContent = texto;

    // Botón eliminar
    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.classList.add('btn-eliminar');
    btnEliminar.addEventListener('click', () => {
      lista.removeChild(li);
    });

    li.appendChild(btnEliminar);
    lista.appendChild(li);
    inputTarea.value = '';
  });
});