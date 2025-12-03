const notificarBtn = document.querySelector('#notificar');

notificarBtn.addEventListener('click', () => {
    Notification
        .requestPermission()
        .then(resultado => {
            console.log('Es resultado es: ' + resultado);
        });
});

const verNotifiacion = document.querySelector('#verNotificacion');
verNotifiacion.addEventListener('click', () => {
    if (Notification.permission === 'granted') {
        const notificación = new Notification('Esta es la notificación',
            {
                icon: 'img/ccj.png',
                body: 'Código con Juan, aprende JavaScript moderno'
            }
        );
        notificación.onclick = function() {
            window.open('https://codigoconjuan.com');
        }
    }
});