//Switch case 

const metodoPago = 'efectivo';
switch (metodoPago) {
    case 'efectivo':
        console.log('Pagaste con efectivo');
        break;
    case 'tarjeta':
        console.log('Pagaste con tarjeta');
        break;
    case 'cheque':
        console.log('Pagaste con cheque');
        break;
    default:
        console.log('Método de pago no válido');
        break;
}
