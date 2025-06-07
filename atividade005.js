// Escreva uma função chamada numeroPrimo que receba um número e retorne se ele é
// primo ou não. Um número primo é aquele que só pode ser dividido por 1 e por ele mesmo.


function numeroPrimo(numero) {
    if (numero <= 1) {
        return false; 
    }

    for (let i = 2; i < numero; i++) {
        if (numero % i === 0) {
            return false; 
        }
    }

    return true; 
}


console.log(numeroPrimo(15));  
console.log(numeroPrimo(5));  
console.log(numeroPrimo(3)); 
console.log(numeroPrimo(1));  
console.log(numeroPrimo(9)); 
console.log(numeroPrimo(7)); 