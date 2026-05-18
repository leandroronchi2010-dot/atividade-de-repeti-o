let numero;

//  'while' vai rodar até que o usuário digite um número válido
while (true) {
    numero = parseInt(prompt("Digite um número para ver a tabuada:"));

    // O isNaN(numero) verifica se foi digitado um numero
    if (isNaN(numero)) {
        alert("Ops! Isso não é um número válido. Tente novamente.");
    } else {
        // Se for um número ele prosseguira
        break;
    }
}
let resultado = "";

for (let i = 1; i <= 10; i++) {

    let multiplicacao = numero * i;
    resultado = resultado + (`${numero} x ${i} = ${multiplicacao}\n`);
}

alert(resultado);