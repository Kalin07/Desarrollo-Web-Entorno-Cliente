
//Creo un enum con todas las opciones de mensajes que se van a mostrar

export const MENSAJES = Object.freeze({ 
  SEGURA: "La contraseña introducida es segura",
  POCO_SEGURA: "La contraseña introducida es poco segura",
  DEBIL: "La contraseña introducida es demasiado débil",
});

export function clasificarPassword(contrasenia){

    //Se crea un contador de errores.
    let errores = 0;

    //Se comprueba si la longitud de la contraseña es menor que 8. De ser así se suma un error.
    if (contrasenia.length < 8){
        errores++;
    }
    
    /*Se comprueba si la contraseña tiene letras mayúsculas. Si las tuviese, no debería ser igual 
    la contraseña original que la contraseña con todas las letras minúsculas.
    */
    if (contrasenia == contrasenia.toLowerCase()){
        errores++;
    }

    //Se comprueba si la contraseña tiene letras minúsculas, de la misma forma que antes.
    if (contrasenia == contrasenia.toUpperCase()){
        errores++;
    }

    //Las siguientes líneas comprueban que el texto contiene al menos un número.
    //He decidido hacerlo de forma manual en vez de usar expresiones regulares.

    let tieneNumero = false;
    contrasenia.split("").forEach(char => { //Se recorre el texto caracter por caracter 
        if (char >= '0' && char <= '9') { //En cada caracter, se evalúa si está entre 0 y 9. Si no es un número, el resultado es false
            tieneNumero = true; //Si sí resulta ser un número, la variable pasa a ser verdadera.
        }
    });

    if (!tieneNumero){ //Si la variable no ha pasado a ser verdadera con ningún caracter, es que no tiene números, y se suma un error.
        errores++;
    }

    //Para comprobar si contiene caracteres especiales, sí he usado una expresión regular
    const especiales = /[-_=*+$@#]/; //La expresión contiene los caracteres de los cuales la contraseña debe tener al menos uno de ellos.
    
    if (!especiales.test(contrasenia)){ //Si la comprobación da falso, se suma un error
        errores++;
    }


    if (errores == 0){
        return(MENSAJES.SEGURA);
    }
    else if (errores <= 2){
        return(MENSAJES.POCO_SEGURA);
    }
    else{
        return(MENSAJES.DEBIL);
    }
}