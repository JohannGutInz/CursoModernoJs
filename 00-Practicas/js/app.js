addEventListener('DOMContentLoaded', () => {
    let contador = 0;
   


    const button = document.querySelector('#incrementar');
     console.log(button)
    const btnReiniciar = document.querySelector('#reiniciar');
    const display = document.querySelector('#contador');

    button.addEventListener('click', () => {
        contador ++;
        display.textContent = `Botón presionado ${contador} ${contador === 1 ? 'vez' : 'veces'}`;
        document.getElementById('contador').innerText = `Botón presionado ${contador} veces`;
    });
    btnReiniciar.addEventListener('click', ()=>{
        contador = 0;
        display.textContent = 'contador reiniciado';

    })
});
