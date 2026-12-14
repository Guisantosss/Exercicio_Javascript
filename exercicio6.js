// ============================================================
//  Exercício 6
//  Escreva um programa que gere 1000 números inteiros
//  aleatórios.
//
//  Como rodar: no terminal do VS Code digite
//      node exercicio6.js
// ============================================================

const numeros = [];

for (let i = 0; i < 1000; i++) {
  // Gera um número inteiro aleatório de 0 a 1000
  const aleatorio = Math.floor(Math.random() * 1001);
  numeros.push(aleatorio);
}

console.log("1000 números aleatórios gerados:");
console.log(numeros.join(", "));
console.log(`\nTotal de números: ${numeros.length}`);
