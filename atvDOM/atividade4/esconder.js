const mensagem = document.getElementById("mensagem");
    const botaoAlternar = document.getElementById("alternar");

    // Começa visível, conforme o HTML inicial
    let estaVisivel = true;

    botaoAlternar.addEventListener("click", function () {
      if (estaVisivel) {
        mensagem.style.display = "none";
        botaoAlternar.textContent = "Mostrar";
        estaVisivel = false;
      } else {
        mensagem.style.display = "block";
        botaoAlternar.textContent = "Esconder";
        estaVisivel = true;
      }
    });