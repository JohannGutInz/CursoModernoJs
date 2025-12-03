const efectivo = 300;
const credito = 1000;
const disponible = efectivo + credito;
const totalAPagar = 600;

if (efectivo >= totalAPagar) {
    console.log("Puedes pagar con efectivo");
} else if (credito >= totalAPagar) {
    console.log("Puedes pagar con tarjeta de crédito");
} else if (disponible >= totalAPagar) {
    console.log("Puedes pagar con efectivo o tarjeta de crédito");
} else {
    console.log("No tienes suficiente dinero");
}