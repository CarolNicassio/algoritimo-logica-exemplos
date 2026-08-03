const prompt = require('prompt-sync')();  

// Importação da biblioteca
const prompt = require('prompt-sync')()

// Vetor para armazenar os gols de cada time
let gols = []

// Coleta dos gols de cada time
for (let i = 0; i < 5; i++){
    gols[i] = parseInt(prompt('Digite o n° de Gols do ${i + 1})° time.'))
}

// Variáveis para lógica de determinação (número de Gols)
let acimaDe3 = 0
let ate = 0

// Lógica para percorrer o vetor e determinar quem fez mais de 3 gols
for (let i = 0; i < 5; i++) {
    if(gols[i] > 3) {
        acimaDe3++
    } else {
        ate3++;
    }
}

// Exibindo os resultados
console.log(' ')
console.log('== Resultados ==')
console.log('Times com mais de 3 gols: ', acimaDe3)
console.log('Times com menos de 3 gols: ')