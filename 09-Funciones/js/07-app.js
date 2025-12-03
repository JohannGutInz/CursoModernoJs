
iniciarApp();
function iniciarApp() {
 console.log("Iniciando la app...");

 segundaFuncion();
}

function segundaFuncion() {
 console.log("Segunda función");
 usuarioAuteticado('Pablo');
}

function usuarioAuteticado(usuario) {
 console.log("Usuario autenticado... espere...");    
 console.log(`Usuario autenticado existosamente: ${usuario}`);
}
