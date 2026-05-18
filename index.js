let menu = true;
let respostas = 0;

while (menu == true) {
    respostas = Number(prompt("(1) inserir produto\n(2) listas produto\n(3) sair"));
    switch (respostas) {
        case 1:
            alert("voce escolheu adicionar um produto. ")
            respostas = 0
            break;
        case 2:
            alert("voce escolheu listar os produto. ")
            respostas = 0
            break;
        case 3:
            menu = false
            break;
        default:
            alert("voce nao escolheu uma opção valida. ")
            break;
    }
}