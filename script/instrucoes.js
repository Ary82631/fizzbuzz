const livro = document.getElementById("livro"); 
const instrucoes = document.getElementById("instrucoes");

// quando clicar no livro, abre as instruções (ativo)

if (livro && instrucoes) {
  livro.addEventListener("click", () => {
    instrucoes.classList.toggle("ativo");
  });

// quando clicar fora das instruções, fecha as instruções (desativo)
  instrucoes.addEventListener("click", e => {
    if (e.target === instrucoes) {
      instrucoes.classList.remove("ativo");
    }
  });
}

