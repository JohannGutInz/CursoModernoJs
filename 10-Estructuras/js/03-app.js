//O0perador mayor que y menor que 
const dinero = 500;
const totalAPagar = 300;

if(dinero > totalAPagar){
    console.log("Si puedes pagar");
}else{
    console.log("No puedes pagar");
}
//Operador mayor o igual que y menor o igual que
const dinero2 = 500;    
const totalAPagar2 = 500;
if(dinero2 >= totalAPagar2){
    console.log("Si puedes pagar"); 
}
else{
    console.log("No puedes pagar");
}
//Operador de igualdad
const dinero3 = 500;
const totalAPagar3 = 500;

if(dinero3 == totalAPagar3){
    console.log("Si puedes pagar");
}
else{
    console.log("No puedes pagar");
}
//Operador de desigualdad
const dinero4 = 500;
const totalAPagar4 = 300;
if(dinero4 != totalAPagar4){
    console.log("No puedes pagar");
}
else{
    console.log("Si puedes pagar");
}
//Operador de igualdad estricta
const dinero5 = 500;
const totalAPagar5 = 500;
if(dinero5 === totalAPagar5){
    console.log("Si puedes pagar");
}
else{
    console.log("No puedes pagar");
}
//Operador de desigualdad estricta
const dinero6 = 500;
const totalAPagar6 = 300;
if(dinero6 !== totalAPagar6){
    console.log("No puedes pagar");
}
else{
    console.log("Si puedes pagar");
}
//Operador lógico AND
const dinero7 = 500;
const totalAPagar7 = 300;
const tarjeta = true;
if(dinero7 > totalAPagar7 && tarjeta){
    console.log("Si puedes pagar");
}
else{
    console.log("No puedes pagar");
}
//Operador lógico OR
const dinero8 = 500;
const totalAPagar8 = 300;
const tarjeta2 = false;
if(dinero8 > totalAPagar8 || tarjeta2){
    console.log("Si puedes pagar");
}   
else{
    console.log("No puedes pagar");
}
