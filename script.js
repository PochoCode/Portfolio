// console.log("ola mundo")
const elemTexto = document.querySelector(".sobre");
const botaoInformacoes = document.querySelector(".informacoes");
const contato = document.querySelector(".contato");
const texto = document.querySelector(".texto");
const botaoLigth = document.querySelector(".botao-ligth");
const botaoDark = document.querySelector(".botao-dark");

elemTexto.textContent ="Sobre mim:";



// adicionar evento no botao

botaoInformacoes.addEventListener("click", function() {
    console.log("clicou no botao informacoes")
    contato.classList.toggle("visivel")

    console.log(contato.classList.contains("visivel"));

    if(contato.classList.contains("visivel")){
        botaoInformacoes.textContent = "Esconder informações"
    } else {
        botaoInformacoes.textContent = "Exibir informações"
    }
})

elemTexto.addEventListener("click", function() {
    
    texto.classList.toggle("visivel")
})

// adicionar evento aos botoes light e dark
botaoLigth.addEventListener("click", function() {
    document.body.classList.add("ligth");
})

botaoDark.addEventListener("click", function() {
    document.body.classList.remove("ligth");
})