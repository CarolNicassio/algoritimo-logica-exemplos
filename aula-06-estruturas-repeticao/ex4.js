const prompt = require('prompt-sync')();

// Nomear
let senha;

// Estrutura DO...WHILE
do {
    senha = prompt("Digite a senha: ");

    if (senha !== "1234") {
        console.log("Senha incorreta! Tente novamente.");
    }

} while (senha !== "1234");

// Mensagem final
console.log("Acesso permitido!");