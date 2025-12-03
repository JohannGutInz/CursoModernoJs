const reproductor = {
    reproducir: function(id) {
        console.log(`Reproduciendo canción con el id: ${id}`);
    },
    pausar: function() {
        console.log('Pausando la canción');
    },
}

    reproductor.reproducir(30);
    reproductor.pausar();

    reproductor.borrar = function(id) {
        console.log(`Borrando la canción con el id: ${id}`);
    }

    reproductor.borrar(20);