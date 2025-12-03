const btnFlotante = document.querySelector('.btn-flotante');
const fotter = document.querySelector('.footer');

btnFlotante.addEventListener('click', mostrarOcultarFooter);

function mostrarOcultarFooter() {
    if (fotter.classList.contains('activo')) {
        fotter.classList.remove('activo');
        this.classList.remove('activo');
        this.innerText = 'Idioma y Moneda';
    } else {
        fotter.classList.add('activo');
        this.classList.add('activo');
        this.innerText = 'X Cerrar';
    }
}
