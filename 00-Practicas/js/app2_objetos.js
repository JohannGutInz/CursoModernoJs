document.addEventListener('DOMContentLoaded', () => {
  const listaTareas = new ListaTareas();
  const ui = new UI();

  const input = document.getElementById('tarea-input');
  const btnAgregar = document.getElementById('agregar-btn');

  btnAgregar.addEventListener('click', () => {
    const texto = input.value.trim();

    if (!texto) {
      ui.mostrarAlerta('Por favor, escribe una tarea.');
      return;
    }

    const tarea = new Tarea(texto);
    listaTareas.agregarTarea(tarea);

    ui.mostrarTareas(listaTareas.tareas, eliminarTarea);
    ui.limpiarInput();
  });

  function eliminarTarea(id) {
    listaTareas.eliminarTarea(id);
    ui.mostrarTareas(listaTareas.tareas, eliminarTarea);
  }
});



// Clase que representa una tarea individual
class Tarea {
  constructor(texto) {
    this.texto = texto;
    this.id = Date.now(); // ID único
  }
}

// Clase que gestiona la lista de tareas
class ListaTareas {
  constructor() {
    this.tareas = [];
  }

  agregarTarea(tarea) {
    this.tareas.push(tarea);
  }

  eliminarTarea(id) {
    this.tareas = this.tareas.filter(tarea => tarea.id !== id);
  }
}

// Clase para manejar el DOM
class UI {
  constructor() {
    this.lista = document.getElementById('lista-elementos');
  }

  mostrarTareas(tareas, eliminarCallback) {
    this.limpiarLista();

    tareas.forEach(tarea => {
      const li = document.createElement('li');
      li.textContent = tarea.texto;

      const btnEliminar = document.createElement('button');
      btnEliminar.textContent = 'Eliminar';
      btnEliminar.classList.add('btn-eliminar');
      btnEliminar.addEventListener('click', () => eliminarCallback(tarea.id));

      li.appendChild(btnEliminar);
      this.lista.appendChild(li);
    });
  }

  limpiarLista() {
    this.lista.innerHTML = '';
  }

  limpiarInput() {
    document.getElementById('tarea-input').value = '';
  }

  mostrarAlerta(mensaje) {
    alert(mensaje); // puedes mejorar esto después con un div y estilos
  }
}
