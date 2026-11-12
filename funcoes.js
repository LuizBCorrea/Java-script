//exercício 1
function boasVindas(){
    console.log("Bem-vindo ao Sistema Escolar!")
}

boasVindas();
boasVindas();

//exercício 2
function mostrarCurso(){
    console.log("Curso: Desenvolvimento de Sistemas")
    console.log("Instituição: Escola de Tecnologia")
}

mostrarCurso()

//exercício 3
function saudarAluno(nome){
    console.log("Olá," + nome + "! Seja bem-vindo!")
}
saudarAluno("Carlos");
saudarAluno("Mariana");
saudarAluno("Pedro");

//exercício 4
function mostrarAluno (nome, curso){
    console.log("Aluno: " + nome )
    console.log("Curso: " + curso)
}
mostrarAluno("Ana", "Programação");

//exercício 5
function calcularMedia(nota1, nota2){
    let soma = nota1 + nota2
    let media = soma/2
    return media
    console.log("Média do aluno: " + media)
    
}
calcularMedia(80,60);

//exercício 6
/*
function adicionarPontos(nota, pontosExtras){
    let notaAtualizada = nota + pontosExtras
    console.log("Nota atualizada:" + notaAtualizada)
}
adicionarPontos(65,10);
*/

//exercicio 7
function verificarAprovacao(media){
    if (media >= 60){
       return "Aprovado!"
        console.log("Aluno aprovado!")
    } else{
        return "Reprovado!"
        console.log("Aluno reprovado!")
    }
}
verificarAprovacao(85);
verificarAprovacao(45);
verificarAprovacao(60);

//exercício 8
function classificarAluno(nota){
    if (nota >= 90 ){
        console.log("Classificação: Excelente")
    }else if(nota >= 70){
        console.log("Classificação: Bom")
    }else if (nota>=60){
        console.log("Classificação: Regular")
    }
    else{
        console.log("Classificação: Insuficiente")
    }

}
classificarAluno(90);
classificarAluno(70);
classificarAluno(60);
classificarAluno(45);

//exercício 9
function calcularMensalidade(valor){
    let desconto = valor * 0.10
    let precoFinal = valor - desconto
    return precoFinal
}
let valorFinal = calcularMensalidade(500);
console.log(valorFinal);

//exercício 10 e extra
function avaliarAluno(nome, n1, n2){
    let mediafinal = calcularMedia(n1, n2)
    let situacao = verificarAprovacao(mediafinal)
    console.log("Nome: " + nome)
    console.log("Média: " + mediafinal)
    console.log("Situação: " + situacao)
    
}
avaliarAluno("Luiz", 80,70)