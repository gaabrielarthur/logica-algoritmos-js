const frm = document.querySelector("form");
const resp = document.querySelector("h3");

// adicionar botão de escuta 
frm.addEventListener("submit" , (e)=>{
    e.preventDefault(); // evita o envio do formulario 

    // tenho que atribuir os valores a uma variavel 

    const senha = frm.inPassword.value; // o oque for digitado lá no input vamos extrair e armazenar nessa variavel senha  
    const erros = []; // criei um vetor vazio por enquanto 

    // verifica se o tamanho da senha é válido 
    if(senha.length < 8 || senha.length > 15){
        erros.push("Possuir entre 8 e 15 careacteres");
    
    }

    // verifica se não possui números 
    if(senha.match(/[0-9]/) == null){
        erros.push("Deve possuir números(no mínimo, 1)");

    }

    // verifica se não possuir letras minusculas 
    if(!senha.match(/[a-z]/)){
        erros.push("Deve possuir letras minúscula (no mínimo, 1)");
    }

    // verificar se não possuir letras minusculas 
    if(!senha.match(/[A-Z]/)){
        erros.push("Deve possuir letra maiúscula (no minímo 1)");
    }

    // verificar se não possui simbolodos 
    if(!senha.match(/[\W_]/)){
        erros.push("Deve possuir simbolos(no minimo 1)");
    }

    // se o vetor estiver vazio significa que não possui erros 
    if(erros.length === 0){
        resp.innerText = "Ok, senha válidada";
    }else{
        resp.innerText = `Erros na senha: \n• ${erros.join("\n• ")}`;
    }
});