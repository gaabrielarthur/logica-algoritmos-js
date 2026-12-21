const frm = document.querySelector("form");
const resp = document.querySelector("h3");

const taxa_multa = 2 / 100; // multa por atraso 
const taxa_juros = 0.33 / 100; // juros por dia de atraso

frm.addEventListener("submit", (e) => {
    e.preventDefault(); // evita envio d formulario 

    // vamos cadastra os id nas variaveis fazer a conexão 

    const dataVenc = frm.inDate.value;
    const valor = Number(frm.inValor.value);
    const hoje = new Date(); // criei variaveis (instancai de objetos)
    const vencimento = new Date(); // do tipo Date()

    const partes = dataVenc.split("-") // aqui serve para formatar a data aaaa-mm-dd

    vencimento.setDate(Number(partes[2])); //Altera o dia do mês em vencimento usando o valor numérico do dia
    vencimento.setMonth(Number(partes[1] - 1)); //Atualiza o mês. Em JavaScript os meses vão de 0 (janeiro) a 11 (dezembro), por isso subtrai 1. 
    //A subtração já converte a string em número, então Number(...) ali é redundante.
    vencimento.setFullYear(Number(partes[0])); //Define o ano de vencimento

    const atraso = hoje - vencimento; // calcula o vencimento de dias entre datas 
    let multa = 0; // incializa multa e juros em 0 
    let juros = 0;

    if (atraso > 0) { // se conta estiver em atraso...
        //converte ms do atraso em dias( 1 dia = 24h x 60min x 60seg x 1000mmsm: 86400000)
        const dias = atraso / 86400000;
        multa = valor * taxa_multa; // calcula multa e juros 
        juros = valor * taxa_juros * dias;
    }

    const total = valor + multa + juros; // calcula o total 
    frm.outMulta.value = multa.toFixed(2); //exibe os valores com 2 decimais
    frm.outJuros.value = juros.toFixed(2);
    frm.outTotal.value = total.toFixed(2);
});