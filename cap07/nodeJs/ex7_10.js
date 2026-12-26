const prompt = require("prompt-sync")(); // pacote de entrada de dados Já o prompt-sync é uma biblioteca que permite receber dados digitados pelo usuário diretamente no terminal.
const formula = prompt("Formula: "); // lê a formula 
const nome = prompt("Qual seu nome: ");
let abre = 0;
let fecha = 0;


for (const simbolo of formula) {

    if (simbolo == "("){
        abre++;

    } else if (simbolo == ")"){
        fecha++;

    }
    //se algum momento eo número que fecha for maior do que oque abre...
    if (fecha > abre){
        break;
    }
}

if(abre == fecha){
    console.log("Ok, Fórmula correta (em relação aos parênteses)" + nome);

} else {
    console.log("Erro...Fórmula incorreta " + nome);
}



