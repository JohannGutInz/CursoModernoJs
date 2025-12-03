
function cliente(nombre, saldo) {
    this.nombre =nombre ;
    this.saldo = saldo;
}

const juan = new cliente ('Juan', 500);
// console.log(juan)


function fromatearCliente(cliente) {
    const {nombre, saldo}= cliente;
    return `El cliente ${nombre} tiene un saldo de ${saldo}`;

}

function formatearEmpresa(empresa) {
    const {nombre, saldo, categoria}= empresa;
    return `El cliente ${nombre} tiene un saldo de ${saldo} y pertenece a la categoria ${categoria}`;

}
console.log (fromatearCliente(juan));

function empresa(nombre, saldo, categoria){
    this.nombre = nombre,
    this.saldo = saldo,
    this.categoria =categoria;
}

const CCJ = new empresa('Codigo con Juan', 400, 'Cursos en linea')
console.log(CCJ)