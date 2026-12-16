/*

const anuncio = prompt("Anúncio: "); // lê o anúncio 

let numPalavras = 0; // inicializa o contator 
  
     
      
const tam = anuncio.length; // obtém o tamanho,A propriedade .length (comprimento) retorna o número total de elementos presentes dentro do array.
for (let i = 0; i < tam; i++) { // PERCORRE OS CARACTERES DO ANÚNCIO 

    if (anuncio.charAt(i) == " ") { // SE ENCONTROU UM ESPAÇO 
        numPalavras++; // INCREMENTA CONTADOR
    }

}


alert(`Anúncio: ${anuncio}\n Número De Palavras: ${numPalavras + 1}`); // EXISTE ANÚNCIO E NÚMERO DE PALAVRAS (que é o númmero de espaços + 1)

*/

/* Simplificando o code 
const anuncio = prompt("Anúncio: ");

let numPalavras = 0;
for (const letra of anuncio) { // percorrer os caracteres do anuncio, caractere por caractere
    if (letra == " ") { // se encontrou um espaço 
        numPalavras++; // incrementa em contador
    }
}
alert(`Anúncio: ${anuncio}\n Número De Palavras: ${numPalavras + 1}`);

*/

const frm = document.querySelector("form");
const resp = document.querySelector("span");

frm.addEventListener("submit" , (e)=>{
    e.preventDefault();

    const fruta = frm.inFruta.value.toUpperCase(); // toUpperCase transforma todas letras em maisculas 
    let respota = "";


    for(const letra of fruta){ // percorre todos os caractes
        if(letra == fruta.charAt(0)){ // Se letra igual a letra inicial da string 
            respota += fruta.charAt(0); // adiciona a letra inicial 
        }else{ // senão
            respota += "_" // adiciona sublinhado
        }
    }

    resp.innerText = respota; //exibe a resposta
    frm.inFruta.value = "*".repeat(fruta.length); // preenche com * , conforme tamanho 

    
});
