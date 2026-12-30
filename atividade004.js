// Dado um array de objetos representando alunos, cada um com nome e nota, escreva uma
// função que exibe. O nome de cada aluno e se ele foi aprovado (nota maior ou igual a 7) ou
// reprovado.
// ○ Exemplo:
// ■ const alunos = [ { nome: 'Ana', nota: 8 }, { nome: 'Carlos', nota: 5 }, { nome:
// 'João', nota: 7 } ]; resultadoAlunos(alunos); ===> Saida: Ana: Aprovado,
// Carlos: Reprovado, João: Aprovado


function mediaAlunos(alunos) {
    for (let i = 0; i < alunos.length; i++) {
        const aluno = alunos[i];

        if (aluno.nota >= 7 && aluno.nota <= 10) {
            console.log(`${aluno.nome}: Aprovado`);
        } else if (aluno.nota >= 0 && aluno.nota < 7) {
            console.log(`${aluno.nome}: Reprovado`);
        } else {
            console.log(`${aluno.nome}: nota invalida`)
        }
    }
}


const alunos = [{nome: 'Yarlley', nota: 8.5}, {nome: 'Arthur', nota: 10}, {nome: 'Raimundo', nota: 6}, {nome: 'Rai', nota: -5}]

mediaAlunos(alunos);