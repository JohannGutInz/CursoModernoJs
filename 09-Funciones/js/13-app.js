const reproductor = {

    cancion: '',
    reproducir: id => console.log(`Reproduciendo canción con el id: ${id}`),
    pausar: () => console.log('Pausando la canción'),
    borrar: id=> console.log(`Borrando la cancion.. ${id}`),
    crearPlaylist: nombre => console.log (`Creando la plalist ${nombre}`),
    reproducirPlaylist: nombre => console.log(`Repproducinedo la playList ${nombre}`),

    set nuevaCancion (cancion) {
        this.cancion = cancion
        console.log(`agregando la canción ${cancion}`);
    },
    get obtenerCancion() {
        console.log(`Reproduciendo la cancion ${this.cancion}`);
        return this.cancion;
    }

}

reproductor.nuevaCancion = 'Enter Sandman';
reproductor.obtenerCancion;

    reproductor.reproducir(20);
    reproductor.reproducir(30);
    reproductor.pausar();

    reproductor.borrar = function(id) {
        console.log(`Borrando la canción con el id: ${id}`);
    }

    reproductor.borrar(20);