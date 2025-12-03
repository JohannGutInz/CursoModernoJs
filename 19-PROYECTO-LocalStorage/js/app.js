//Variables
const formulario = document.querySelector('#formulario');
const listaTweets = document.querySelector('#lista-tweets');
let tweets = [];

//Event Listeners
eventListeners();

function eventListeners() {
    // CUando el usuario agrega un nuevo tweet
    formulario.addEventListener('submit', agregarTweet);

    // CUando el documento esta listo
    document.addEventListener('DOMContentLoaded', () => {
        tweets = JSON.parse( localStorage.getItem('tweets')) || [];

        console.log(tweets)

        crearHTML();
    });
}



//Funciones
function agregarTweet(e) {
    e.preventDefault();

    //Textarea donde el usuario escribe
    const tweet = document.querySelector('#tweet').value;

    //Validación
    if(tweet === '') {
        mostrarError('Un mensaje no puede ir vacío');

        return; //Evita que se ejecute el resto del código
    }

    //Crear objeto de tweet 
    const tweetObj = {
        id: Date.now(),
        tweet
    }

    //Añadir al arreglo de tweets
    tweets = [...tweets, tweetObj];

    crearHTML();

    //Reiniciar el formulario
    formulario.reset();

}

function mostrarError(error) {
    const mensajeError = document.createElement('p');
    mensajeError.textContent = error;
    mensajeError.classList.add('error');

    //Insertar en el contenido
    const contenido = document.querySelector('#contenido');
    contenido.appendChild(mensajeError);

    //Eliminar la alerta después de 3 segundos
    setTimeout(() => {
        mensajeError.remove();
    }, 3000);
}



//Muestra un listado de los tweets
function crearHTML() {
    limpiarHTML();

    
    if (tweets.length > 0) {
        tweets.forEach( tweet => {
            //Agregar un boton de eliminar  
            const btnEliminar = document.createElement('a');
            btnEliminar.classList.add('borrar-tweet');
            btnEliminar.innerText = 'X';

            //Anadir lafuncion de eliminar
            btnEliminar.onclick = () => {
                borrarTweet(tweet.id);
            }
            

        //Crear Html
        const li = document.createElement('li')

        
         //Anadir el texto
        li.innerText = tweet.tweet;

        //Asingar el boton
        li.appendChild(btnEliminar);
       

        //Insertar  en el html
        listaTweets.appendChild(li);

    });
}

sincronizarStorage();
}

//Agrega los tweets actuales a localStorage
function sincronizarStorage() {
    localStorage.setItem('tweets', JSON.stringify(tweets));
    
}

function borrarTweet(id) {
    tweets = tweets.filter( tweet => tweet.id !== id);
    crearHTML();
}

function limpiarHTML() {
    while (listaTweets.firstChild) {
        listaTweets.removeChild(listaTweets.firstChild);
    }

}
