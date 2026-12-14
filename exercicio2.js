// ============================================================
//  Exercício 2
//  Escreva um programa que leia três números e mostre o maior
//  entre eles.
//
//  Como rodar: no terminal do VS Code digite
//      node exercicio2.js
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
  const n1 = await lerNumero("Digite o 1º número: ");
  const n2 = await lerNumero("Digite o 2º número: ");
  const n3 = await lerNumero("Digite o 3º número: ");

  let maior = n1;
  if (n2 > maior) maior = n2;
  if (n3 > maior) maior = n3;

  console.log(`O maior número é: ${maior}`);

  rl.close();
}

main();
