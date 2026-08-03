const prompt = require('prompt-sync')();  

// Criando o vetor vazio para os preços
let precos = []

console.log("--- Maior e Menor Preço ---")
console.log("")

// Coleta dos preços de cada produto
for (let i = 0; i < 6; i++) {
    precos[i] = parseFloat(prompt(`Preço do produto ${i + 1}: R$ `))
}

//_________________________________________________
// Inicialização do maior e menor 
let maior = precos[0]
let menor = precos[0]

//_________________________________________________
// Encontrar o maior e o menor preço
for (let i = 1; i < 6; i++) {
    if (precos[i] > maior) {
        maior = precos[i]
    }
    if (precos[i] < menor) {
        menor = precos[i]
    }
}

//_________________________________________________
// Exibindo os resultados
console.log("")
console.log("=== Resultado ===")
console.log(`Maior preço: R$ ${maior.toFixed(2)}`)
console.log(`Menor preço: R$ ${menor.toFixed(2)}`)