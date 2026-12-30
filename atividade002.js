// Dado um array de números, escreva uma função que:
// ○ Use filter para retornar apenas os números pares.
// ○ Use map para dobrar os números filtrados.
// ○ Exemplo:
// ■ const numeros = [1, 2, 3, 4, 5, 6]; dobrarPares(numeros); ===> Retorna [4, 8, 12] 


function dobrarPares(numeros) {
    return numeros.filter(num => num % 2 === 0).map(num => num * 2);
}


const numeros = [1, 2, 3, 4, 5, 6, 7, 8];

console.log(dobrarPares(numeros));
