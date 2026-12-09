
//Creo un enum con todas las opciones de mensajes que se van a mostrar

export const MENSAJES = Object.freeze({ 
  MENOR: "Menor de edad",
  ACTIVO: "Trabajando o estudiando",
  JUBILADO: "Jubilado",
  NO_POSITIVA: "La edad debe ser positiva",
  CON_DECIMALES: "Introduce la edad sin decimales",
  NO_NUMERO: "La edad introducida no es un número",
  CADENA_CON_NUMERO: "Has introducido un número, pero en una cadena en vez de un entero",
});

// Función principal, que devuelve un mensaje según el rango de edad

export function clasificarEdad(edad){
    if (typeof edad !== 'number' || isNaN(edad)){ // Comprobamos si el tipo de dato es diferente a "number" o si es NaN

        //Comprobamos si, pese a no ser un entero, es un número dentro de una cadena. En cuyo caso también sería un error, pero con un mensaje más concreto  
        if (edad = parseEdad(edad)){
            console.error(MENSAJES.CADENA_CON_NUMERO);
            throw new Error(MENSAJES.NO_NUMERO); //Lanza el error genérico de NO_NUMERO, porque es el que requiere el test
        }
    }
    if (!Number.isInteger(edad)){  // Comprobamos si el número tiene decimales
        console.error(MENSAJES.CON_DECIMALES);
        throw new Error(MENSAJES.CON_DECIMALES);
    }
    if (edad < 0){
        console.error(MENSAJES.NO_POSITIVA);
        throw new Error(MENSAJES.NO_POSITIVA);
    }
    if (edad < 18){
        console.log(MENSAJES.MENOR);
        return MENSAJES.MENOR;
    }
    else if (edad >= 18 && edad <= 65){
        console.log(MENSAJES.ACTIVO);
        return MENSAJES.ACTIVO;
    }
    else{
        console.log(MENSAJES.JUBILADO);
        return MENSAJES.JUBILADO;
    }
}
 
//Función para pasar de una cadena con un número a un entero

export function parseEdad(edad){
    if (Number.isInteger(parseInt(edad))){
        return parseInt(edad);
    }
    else {
        console.error(MENSAJES.NO_NUMERO);
        throw new Error(MENSAJES.NO_NUMERO);
    }
}