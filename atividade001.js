// Escreva uma função que receba a idade de uma pessoa e retorne uma mensagem
// indicando:
// ○ "Menor de idade" se a idade for menor que 18.
// ○ "Maior de idade" se a idade for 18 ou mais 

function verificarIdade(idade) {
    if (idade >= 18) {
        console.log("Maior de idade!!!")
    } else if (idade < 18 && idade > 0) {
        console.log("Menor de idade!!!")
    } else {
        console.log("Idade invalida")
    }
} 

console.log(verificarIdade(25));
