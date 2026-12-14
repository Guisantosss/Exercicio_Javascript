// ============================================================
//  Exercício 7
//  Escreva um programa que receba um número inteiro de 1 a 20
//  e mostre na tela o número por extenso.
//
//  Como rodar: no terminal do VS Code digite
//      node exercicio7.js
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
  const extenso = [
    "", "um", "dois", "três", "quatro", "cinco",
    "seis", "sete", "oito", "nove", "dez",
    "onze", "doze", "treze", "catorze", "quinze",
    "dezesseis", "dezessete", "dezoito", "dezenove", "vinte",
  ];

  const numero = await lerNumero("Digite um número inteiro de 1 a 20: ");

  if (Number.isInteger(numero) && numero >= 1 && numero <= 20) {
    console.log(`${numero} por extenso: ${extenso[numero]}`);
  } else {
    console.log("Número fora do intervalo! Digite de 1 a 20.");
  }

  rl.close();
}

main();
