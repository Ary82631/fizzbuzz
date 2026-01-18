    //------------------- JS da página inicial ------------------//

function analisar() {
  let input = document.getElementById("numbers").value;
  let resultados = document.getElementById("resultados");

  // Limpa resultados anteriores
  resultados.innerHTML = "";

  // Validação: input vazio
  if (input.trim() === "") {
    resultados.innerHTML = "<p>Por favor, insere os valores.</p>";
    return;
  }

  // Separar valores por vírgula
  let numeros = input.split(",");

  // Validação: exatamente 10 números
  if (numeros.length !== 10) {
    resultados.innerHTML = "<p>Deves inserir exatamente 10 números separados por vírgula.</p>";
    return;
  }

  // Converter e validar números 
  let listaNumeros = [];

  for (let n of numeros) {
    let valor = Number(n.trim());

    if (isNaN(valor)) {
      resultados.innerHTML = "<p>Todos os valores devem ser números válidos.</p>";
      return;
    }

    listaNumeros.push(valor);
  }

  // Mostrar resultados UM A UM
  let i = 0;

  let intervalo = setInterval(() => {
    let n = listaNumeros[i];

    let texto = "";
    let cor = "";

    if (n % 3 === 0 && n % 5 === 0) {
      texto = "FizzBuzz";
      cor = "orange";
    } 
    else if (n % 3 === 0) {
      texto = "Fizz";
      cor = "blue";
    } 
    else if (n % 5 === 0) {
      texto = "Buzz";
      cor = "green";
    } 
    else {
      texto = n;
      cor = "black";
    }

    // Criar elemento para o resultado
    let linha = document.createElement("p");
    linha.textContent = `${n} → ${texto}`;
    linha.style.color = cor;
    linha.style.fontWeight = "bold";

    resultados.appendChild(linha);

    i++;

    // Parar quando chegar ao fim
    if (i === listaNumeros.length) {
      clearInterval(intervalo);
    }

  }, 700); // tempo entre cada resultado (ms)
}




    
