const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Runs an exercise as it is and returns its functions plus everything it printed.
function carregar(numero) {
    const arquivo = path.join(__dirname, '..', `atividade${numero}.js`);
    const linhas = [];
    const contexto = vm.createContext({ console: { log: (...partes) => linhas.push(partes.join(' ')) } });
    vm.runInContext(fs.readFileSync(arquivo, 'utf8'), contexto, { filename: arquivo });
    return { ...contexto, linhas };
}

// Arrays made inside the vm have another prototype, so copy them before comparing.
const copia = (valor) => JSON.parse(JSON.stringify(valor));

test('003 ordena as frutas do enunciado', () => {
    const { ordenarFrutas } = carregar('003');
    assert.deepEqual(copia(ordenarFrutas(['maçã', 'laranja', 'banana'])), ['banana', 'laranja', 'maçã']);
});

test('005 reconhece números primos', () => {
    const { numeroPrimo } = carregar('005');
    const primos = Array.from({ length: 30 }, (_, n) => n).filter((n) => numeroPrimo(n));
    assert.deepEqual(primos, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
});

test('006 eleva ao quadrado só os maiores que 10', () => {
    const { quadradoMaioresQue10 } = carregar('006');
    assert.deepEqual(copia(quadradoMaioresQue10([3, 10, 11, 14])), [121, 196]);
});

test('007 soma os números, e a soma de nada é zero', () => {
    const { somarArray } = carregar('007');
    assert.equal(somarArray([1, 2, 3]), 6);
    assert.equal(somarArray([]), 0);
});

test('001 retorna a mensagem, com zero anos incluído', () => {
    const { verificarIdade, linhas } = carregar('001');
    assert.equal(verificarIdade(17), 'Menor de idade');
    assert.equal(verificarIdade(18), 'Maior de idade');
    assert.equal(verificarIdade(0), 'Menor de idade');
    assert.equal(verificarIdade(-1), 'Idade inválida');
    assert.deepEqual(linhas, ['Maior de idade']);
});

test('002 dobra os pares do enunciado sem mudar a lista', () => {
    const { dobrarPares } = carregar('002');
    const numeros = [1, 2, 3, 4, 5, 6];
    assert.deepEqual(copia(dobrarPares(numeros)), [4, 8, 12]);
    assert.deepEqual(numeros, [1, 2, 3, 4, 5, 6]);
});

test('004 aceita toda nota de 0 a 10', () => {
    const { mediaAlunos, linhas } = carregar('004');
    linhas.length = 0;
    mediaAlunos([10, 7, 6.5, 0, -1, 11].map((nota) => ({ nome: String(nota), nota })));
    assert.deepEqual(linhas, [
        '10: Aprovado', '7: Aprovado', '6.5: Reprovado', '0: Reprovado', '-1: nota invalida', '11: nota invalida',
    ]);
});
