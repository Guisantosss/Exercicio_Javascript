// ============================================================
//  Exercício 4
//  Dado que a fórmula para conversão de Fahrenheit para Celsius
//  é C = 5/9 (F – 32), ler um valor de temperatura em
//  Fahrenheit e exibi-lo em Celsius.
//
//  Como rodar: no terminal do VS Code digite
//      node exercicio4.js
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
  const fahrenheit = await lerNumero("Temperatura em Fahrenheit: ");
  const celsius = (5 / 9) * (fahrenheit - 32);

  console.log(`${fahrenheit}°F = ${celsius.toFixed(2)}°C`);

  rl.close();
}

main();
