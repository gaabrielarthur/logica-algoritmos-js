const prompt = require("prompt-sync")(); // pacote para entrada de dados 
const altura = Number(prompt("Altura da Árvore: ")); //lê o número de linhhas (altura)
console.log(); // deixa a linha em branco 
for(let i = 1; i<=altura; i++){
    const espaços = 30  + (altura - 1); //calcula espaçoes do inicio
    console.log(" ".repeat(espaços) + "*".repeat(i*2)); // exibe cada linha 

}
