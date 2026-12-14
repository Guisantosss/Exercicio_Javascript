// ============================================================
//  Exercício 3
//  Dado o tamanho da base e da altura de um retângulo, calcular
//  a sua área e o seu perímetro; dado o lado de um quadrado,
//  calcular a área e o perímetro; dado o raio de uma
//  circunferência, calcular a área e o perímetro; e dados os
//  três lados de um triângulo, determinar o perímetro.
//  Utilize um Menu de opções.
//
//  Como rodar: no terminal do VS Code digite
//      node exercicio3.js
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
  console.log("--- MENU DE FIGURAS ---");
  console.log("1 - Retângulo (área e perímetro)");
  console.log("2 - Quadrado (área e perímetro)");
  console.log("3 - Circunferência (área e perímetro)");
  console.log("4 - Triângulo (perímetro)");

  const opcao = await lerNumero("Escolha uma opção: ");

  switch (opcao) {
    case 1: {
      const base = await lerNumero("Base do retângulo: ");
      const altura = await lerNumero("Altura do retângulo: ");
      const area = base * altura;
      const perimetro = 2 * (base + altura);
      console.log(`Área: ${area}`);
      console.log(`Perímetro: ${perimetro}`);
      break;
    }
    case 2: {
      const lado = await lerNumero("Lado do quadrado: ");
      const area = lado * lado;
      const perimetro = 4 * lado;
      console.log(`Área: ${area}`);
      console.log(`Perímetro: ${perimetro}`);
      break;
    }
    case 3: {
      const raio = await lerNumero("Raio da circunferência: ");
      const area = Math.PI * raio * raio;
      const perimetro = 2 * Math.PI * raio;
      console.log(`Área: ${area.toFixed(2)}`);
      console.log(`Perímetro: ${perimetro.toFixed(2)}`);
      break;
    }
    case 4: {
      const a = await lerNumero("Lado A do triângulo: ");
      const b = await lerNumero("Lado B do triângulo: ");
      const c = await lerNumero("Lado C do triângulo: ");
      const perimetro = a + b + c;
      console.log(`Perímetro: ${perimetro}`);
      break;
    }
    default:
      console.log("Opção inválida!");
  }

  rl.close();
}

main();
