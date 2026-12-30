// Escreva uma função que receba a idade de uma pessoa e retorne uma mensagem
// indicando:
// ○ "Menor de idade" se a idade for menor que 18.
// ○ "Maior de idade" se a idade for 18 ou mais 

function verificarIdade(idade) {
    if (idade >= 18) {
        return "Maior de idade";
    } else if (idade >= 0) {
        return "Menor de idade";
    } else {
        return "Idade inválida";
    }
} 

console.log(verificarIdade(25));
