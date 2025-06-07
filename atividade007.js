// Crie uma função que utilize o método reduce para calcular a soma de todos os elementos
// de um array de números. (EXTRA)

function somarArray(numeros) {
    return numeros.reduce((acumulador, valorAtual) => acumulador + valorAtual, 0); 
}


const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9];
console.log(somarArray(numeros)); 
