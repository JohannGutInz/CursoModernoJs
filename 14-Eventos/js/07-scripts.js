const cardDiv = document.querySelector('.card');

cardDiv.addEventListener('click', (e) => {
    console.log('Click en la tarjeta');
    console.log(e);
    console.log(e.target);
    console.log(e.target.textContent);
    console.log(e.target.classList);
});