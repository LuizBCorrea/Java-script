const caixa = document.getElementById("caixa");
const status = document.getElementById("status");
const azul = document.getElementById("azul");
const verde = document.getElementById("verde");
const vermelho = document.getElementById("vermelho");
const restaurar = document.getElementById("restaurar");

azul.addEventListener("click", function(){
    caixa.style.backgroundColor = "blue";
    status.textContent = "Cor selecionada: Azul";    
});

verde.addEventListener("click", function(){
    caixa.style.backgroundColor = "green";
    status.textContent = "Cor selecionada: Verde";    
});

vermelho.addEventListener("click", function(){
    caixa.style.backgroundColor = "red";
    status.textContent = "Cor selecionada: Vermelho";    
});

restaurar.addEventListener("click", function(){
    caixa.style.backgroundColor = "gray";
    status.textContent = "Nenhuma cor selecionada";    
});


