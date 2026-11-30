const inputNome = document.getElementById("nome");
    const botaoMostrar = document.getElementById("mostrar");
    const botaoLimpar = document.getElementById("limpar");
    const paragrafoResultado = document.getElementById("resultado");

    botaoMostrar.addEventListener("click", function () {
      const nomeDigitado = inputNome.value.trim();
      paragrafoResultado.textContent = "Aluno: " + nomeDigitado;
    });

    botaoLimpar.addEventListener("click", function () {
      inputNome.value = "";
      paragrafoResultado.textContent = "";
    });