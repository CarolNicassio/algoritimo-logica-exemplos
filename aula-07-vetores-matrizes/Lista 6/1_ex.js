const prompt = require('prompt-sync')();  

// Função: Solicitar o nome de 5 produtos e exibir numerados

// Cria um vetor vazio para armazenar os produtos
let produtos = [];

console.log("--- Lista de Compras ---");
console.log("");
console.log("Digite o nome de 5 produtos: ");
console.log("");

// Entrada de dados
for (let i = 0; i < 5; i++) {
    // O prompt abre uma caixinha na tela para o usuário digitar
    let produto = prompt(`Produto ${i + 1}: `);
    produtos.push(produto); // Adiciona o produto no final do array
}

//_________________________________________________
// Saída de dados
console.log("");
console.log("=== Sua lista de compras ===");
console.log("");

for (let i = 0; i < produtos.length; i++) {
    console.log(`${i + 1}. ${produtos[i]}`);
}