const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
console.table(meses);
console.table(meses[2]);
console.table(meses[4]);

// cuanto mide el arreglo
console.log(meses.length); // 12    

for (let i=0; i<meses.length; i++) {
    console.log(meses[i]);
}