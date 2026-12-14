// ============================================================
//  Exercício 1
//  Escreva um programa que leia um número e imprima se este
//  número é par ou ímpar.
//
//  Como rodar: no terminal do VS Code digite
//      node exercicio1.js
// ============================================================

const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

const rl = readline.createInterface({ input, output });

// Função auxiliar para ler um número digitado pelo usuário
async function lerNumero(mensagem) {
  while (true) {
    const resposta = await rl.question(mensagem);
    const numero = Number(resposta.replace(",", "."));
    if (resposta.trim() !== "" && !isNaN(numero)) {
      return numero;
    }
    console.log("Valor inválido, digite um número.");
  }
}

async function main() {
  const numero = await lerNumero("Digite um número inteiro: ");

  if (numero % 2 === 0) {
    console.log(`${numero} é PAR.`);
  } else {
    console.log(`${numero} é ÍMPAR.`);
  }

  rl.close();
}

main();
