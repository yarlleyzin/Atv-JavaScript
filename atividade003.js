// Escreva uma função que receba um array de strings e as ordene em ordem alfabética. Não
// use localeCompare.
// ○ Exemplo:
// ■ const frutas = ['maçã', 'laranja', 'banana']; ordenarFrutas(frutas); ===>
// Retorna ['banana', 'laranja', 'maçã']

function ordenarFrutas(array) {
    return array.sort();
} 

const frutas = ['maçã', 'laranja', 'banana', 'melão', 'uva'];

console.log(ordenarFrutas(frutas));
