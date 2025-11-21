// Inicio de funciones 
function suma(numero1, numero2) {
    //console.log ("Dentro de suma");
    let resultado = numero1 + numero2;
    return numero1+numero2;
}
function resta(numero1, numero2) {
    //console.log ("dentro de resta");
    let resultado = numero1 - numero2;
    return numero1 - numero2;
}
function multiplicacion(numero1, numero2) {
   //console.log ("dentro de multiplicacion");
    let resultado = numero1 * numero2;
    return numero1 * numero2;
}
function division(numero1, numero2) {
   //console.log ("dentro de multiplicacion");
    let resultado = numero1 / numero2;
    return numero1 / numero2;
}
function calculaClick(){
    const numero1 = parseFloat(document.getElementById("numero1").value); 
    const numero2 = parseFloat(document.getElementById("numero2").value);
    const operacion = parseInt (document.getElementById("operacion").value);

    switch (operacion) {
        case 1:
            resultado = suma(numero1, numero2);
            console.log("El resultado de la suma es: "+ resultado);
            break;
        case 2:
            resultado = resta(numero1, numero2);
            console.log("El resultado de la resta es: "+ resultado);
            break;
        case 3:
            resultado = multiplicacion(numero1, numero2);
            console.log("El resultado de la multiplicacion es: "+ resultado);
            break;
        case 4:
            resultado = division(numero1, numero2);
            console.log("El resultado de la division es: "+ resultado);
            break;
        default:
            console.log("Lo lamentamos, por el momento no disponemos de la opcion " +operacion+ ".");
    }

    return resultado;
}

// Fin // 