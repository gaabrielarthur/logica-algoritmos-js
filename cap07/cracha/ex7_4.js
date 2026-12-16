const frm = document.querySelector("form");
const resp1 = document.querySelector("h3");
frm.addEventListener("submit", (e) => {

    e.preventDefault(); // evita o envio do formulario 

    const funcionario = frm.inFuncionario.value;

    // divide o nome em itens de vetor, criados a cada ocorrência do espaço 
    const partes = funcionario.split(" ");
    let email = ""; // vai concatenar letras 
    const tam = partes.length;

    
    for(let i = 0; i < tam - 1; i++){ // percorre cada item do vetor exeto o ultimo 
        email += partes[i].charAt(0); // e obtém a letra inicial de cada item 
    }

    // concatena as letras iniciais com a última parte (sobrenome) e empresa 
    email += partes[tam - 1] + "@empresa.com.br";

    resp1.innerText = `Email: ${email.toLocaleLowerCase()}`; // exibe email em minúsculas
})