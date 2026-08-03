const prompt = require('prompt-sync')();  

// Criando os vetores vazios para os nomes e preços dos pratos
let nomes = []
let precos = []

console.log("--- Cardápio do Restaurante ---")
console.log("")

// Entrada de dados 
for (let i = 0; i < 4; i++) {
    nomes[i] = prompt(`Nome do prato ${i + 1}: `)
    precos[i] = parseFloat(prompt(`Preço do prato ${i + 1}: R$ `))
    console.log("")
}

//_________________________________________________
// Exibição do cardápio
console.log("=== Cardápio ===")
console.log("")

for (let i = 0; i < 4; i++) {
    console.log(`${i + 1}. ${nomes[i]} - R$ ${precos[i].toFixed(2)}`)
}

//_________________________________________________
// Escolha do usuário
console.log("")
let opcao = parseInt(prompt("Digite o número do prato desejado (1 a 4): "))

if (opcao >= 1 && opcao <= 4) {
    console.log("")
    console.log(`Você escolheu: ${nomes[opcao - 1]}`)
    console.log(`Preço: R$ ${precos[opcao - 1].toFixed(2)}`)
} else {
    console.log("Opção inválida!")
}