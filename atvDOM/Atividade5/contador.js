let contador = 0

const numero = document.getElementById("numero");
const adicionar = document.getElementById("adicionar");
const zerar = document.getElementById("zerar");

adicionar.addEventListener("click", function(){
    contador++;

    numero.textContent = contador
});

zerar.addEventListener("click", function(){
    contador = 0;

    numero.textContent = contador
});