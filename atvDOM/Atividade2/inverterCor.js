const vermelho = document.querySelector("#vermelho");
const verde = document.querySelector("#verde");

let vermelhoInvertido = false;
let verdeInvertido = false;

vermelho.addEventListener("click", function(){
    if (vermelhoInvertido === false) {
    
    vermelho.style.backgroundColor = "white";
    vermelho.style.color = "red";
    vermelho.style.borderColor = "red";

    vermelhoInvertido = true;

    }else {
    vermelho.style.backgroundColor = "red";
    vermelho.style.color = "white";
    vermelho.style.borderColor = "red";

    vermelhoInvertido = false;
    }
});

verde.addEventListener("click", function(){
    if (verdeInvertido === false) {
    
    verde.style.backgroundColor = "white";
    verde.style.color = "green";
    verde.style.borderColor = "green";

    verdeInvertido = true;

    }else {
    verde.style.backgroundColor = "green";
    verde.style.color = "white";
    verde.style.borderColor = "green";

    verdeInvertido = false;
    }
});