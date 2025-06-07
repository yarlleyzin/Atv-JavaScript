// Escreva uma função que receba um array de números e retorne um novo array contendo o
// quadrado dos números que são maiores que 10. (EXTRA)


function quadradoMaioresQue10(array) {
    const resultado = [];

    for (let i = 0; i < array.length; i++) {
        if (array[i] > 10) {
            resultado.push(array[i] * array[i]); // .push serve para colocar um item no ultimo lugar de um array
        }
    }

    return resultado;
}



const numeros = [3, 7, 14, 9, 15];
console.log(quadradoMaioresQue10(numeros)); 