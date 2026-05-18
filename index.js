let numero;
let soma = 0;
let contador = 0;

while (true) {
  numero = Number(prompt("Digite um número (0 para parar):"));

  if (numero === 0) {
    break;
  }

  soma += numero;
  contador++;
}

alert("Soma dos números: " + soma + "\nQuantidade de números digitados: " + contador);