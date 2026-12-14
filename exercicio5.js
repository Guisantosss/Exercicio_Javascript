// ============================================================
//  Exercício 5
//  Escreva um programa que determine se um dado número N
//  (digitado pelo usuário) é primo ou não.
//
//  Como rodar: no terminal do VS Code digite
//      node exercicio5.js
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
  const n = await lerNumero("Digite um número inteiro: ");

  let primo = true;

  if (n < 2 || !Number.isInteger(n)) {
    primo = false;
  } else {
    // Basta testar divisores até a raiz quadrada de n
    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) {
        primo = false;
        break;
      }
    }
  }

  if (primo) {
    console.log(`${n} é PRIMO.`);
  } else {
    console.log(`${n} NÃO é primo.`);
  }

  rl.close();
}

main();
