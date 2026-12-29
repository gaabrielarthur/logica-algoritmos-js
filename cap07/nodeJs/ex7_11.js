const prompt = require("prompt-sync")();
const parcelas = Number(prompt("Quantas parcelas: "));
const data = new Date(); // data atual 
for(let i = 1; i <= parcelas; i++){

    data.setMonth(data.getMonth() + 1); // aumenta um mes na data, pegou o mes atual e somou mais um 
    //Extraindo dia, mês e ano
    const dia = data.getDate();//retorna o dia do mês (1 até 31). 
    const mes = data.getMonth() + 1; // retorna o mês (1 até 12).
    const ano = data.getFullYear(); //retorna o ano completo (2026, 2027 etc.).

    //O + 1 no mês é necessário porque o JavaScript começa a contagem dos meses em zero.

    const diaZero = dia < 10 ? "0" + dia : dia; // acrescenta 0 se dia menor que 10 
    const mesZero = mes < 10 ? "0" + mes : mes; // acrescenta 0 se mes menor que 10 
    console.log(`${i} Parcelas: ${diaZero}/${mesZero}/${ano}`);

}