// JS DO JOGO FIZZBUZZ INTERATIVO

let currentNumber = null;
    let score = 0;

    function getFizzBuzzType(n) {  // Função para determinar o tipo FizzBuzz
      if (n % 3 === 0 && n % 5 === 0) return "fizzbuzz";
      if (n % 3 === 0) return "fizz";
      if (n % 5 === 0) return "buzz";
      return "number"; //devolve "number" se não for Fizz ou Buzz
    }

    // Função para alterar a cor de fundo conforme o tipo
    function changeBackground(type) {
        switch (type) {
            case "fizz":
            document.body.style.backgroundColor = "lightgreen";
            break;
            case "buzz":
            document.body.style.backgroundColor = "lightblue";
            break;
            case "fizzbuzz":
            document.body.style.backgroundColor = "pink";
            break;
            case "number":
            document.body.style.backgroundColor = "Khaki";
            break;
        }
    }
    
  // Função para gerar um novo número aleatório (de 1 a 100)
    function generateNumber() {
      currentNumber = Math.floor(Math.random() * 100) + 1; //gera número de 1 a 100
      document.getElementById("number").textContent = currentNumber; //exibe o número
      document.getElementById("feedback").textContent = ""; //limpa feedback
    }

    // Função para verificar a resposta do jogador
    function checkAnswer(answer) {
      const correct = getFizzBuzzType(currentNumber); //Vai buscar o tipo correto de FizzBuzz (função)

      if (answer === correct) { //avalia resposta
        score++; //aumenta pontuação (+1)
        document.getElementById("feedback").textContent = "Correto ✅"; //aparece texto
        changeBackground(correct); // ← altera a cor conforme o tipo
      } else {
        document.getElementById("feedback").textContent =
          `Errado ❌ (era ${correct.toUpperCase()})`;
      }

      document.getElementById("score").textContent = `Pontuação: ${score}`; //atualiza pontuação
      setTimeout(generateNumber, 800); //gera novo número após 800ms
    }

    generateNumber(); //inicia o jogo gerando o primeiro número

