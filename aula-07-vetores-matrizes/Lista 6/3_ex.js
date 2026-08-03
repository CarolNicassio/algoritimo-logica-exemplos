const prompt = require('prompt-sync')();  

// Criando o vetor vazio para os números
let numeros = []

console.log("--- Invertendo um Vetor ---")
console.log("")
console.log("Digite 5 números inteiros: ")
console.log("")

// Entrada de dados
for (let i = 0; i < 5; i++) {
    numeros[i] = parseInt(prompt(`${i + 1}º número: `))
}

//_________________________________________________
// Saída de dados 
console.log("")
console.log("=== Ordem invertida ===")
console.log("")

// O loop começa no 4 e vai descendo até o 0
for (let i = 4; i >= 0; i--) {
    console.log(numeros[i])
}