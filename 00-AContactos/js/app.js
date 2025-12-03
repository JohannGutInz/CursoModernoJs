document.addEventListener('DOMContentLoaded', () => {
  const inputNombre = document.querySelector('#nombre');
  const inputEmail = document.querySelector('#email');
  const btnRegistrar = document.querySelector('#registrar');
  const listaUsuarios = document.querySelector('#lista-usuarios');

  class RegistroUsuarios {
    constructor() {
      this.usuarios = [];
    }

    agregarUsuario(nombre, email) {
      const nuevoUsuario = {
        id: Date.now(), // ID único
        nombre,
        email
      };
      this.usuarios.push(nuevoUsuario);
      this.mostrarUsuarios();
    }

    eliminarUsuario(id) {
      this.usuarios = this.usuarios.filter(usuario => usuario.id !== id);
      this.mostrarUsuarios();
    }

    mostrarUsuarios() {
      // Limpiar HTML
      listaUsuarios.innerHTML = '';

      this.usuarios.forEach(usuario => {
        const li = document.createElement('li');
        li.textContent = `${usuario.nombre} - ${usuario.email}`;

        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.style.marginLeft = '10px';
        btnEliminar.addEventListener('click', () => {
          this.eliminarUsuario(usuario.id);
        });

        li.appendChild(btnEliminar);
        listaUsuarios.appendChild(li);
      });
    }
  }

  const registro = new RegistroUsuarios();

  btnRegistrar.addEventListener('click', () => {
    const nombre = inputNombre.value.trim();
    const email = inputEmail.value.trim();

    if (!nombre || !email) {
      alert('Por favor, completa ambos campos.');
      return;
    }

    registro.agregarUsuario(nombre, email);

    // Limpiar inputs
    inputNombre.value = '';
    inputEmail.value = '';
  });
});
