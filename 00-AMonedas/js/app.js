addEventListener('DOMContentLoaded', () => {
    const btnDolares = document.querySelector('#Dolares');
    const btnEuros = document.querySelector('#Euros');
    const inputPesos = document.querySelector('#pesos');
    const cambio = document.querySelector('#total');


    btnDolares.addEventListener('click', () => {
        const pesos = Number(inputPesos.value.trim());

        if (isNaN(pesos) || pesos <= 0) {
            alert("Por favor, ingresa un monto válido mayor a 0.");
            return;
        }

        let total = pesos * 20.17
        cambio.textContent = `el total es ${total}`;


    })


    btnEuros.addEventListener('click', () => {
        const pesos = inputPesos.value.trim();

        if (isNaN(pesos) || pesos <= 0) {
            alert("Por favor, ingresa un monto válido mayor a 0.");
            return;
        }

        let total = pesos * 25.17
        cambio.textContent = `el total es ${total}`;



    })
}); 