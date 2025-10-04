//EXERCÍCIO 3//
//definindo as informações do sistema
let id = "admin"
let senha = "admin123"

// definindo as informações inseridas pelo usuário
let idUsuario = "admin"
let senhaUsuario = "admin123"

//Verificação de login
if (id == idUsuario && senha == senhaUsuario) {
    console.log("Usuário ogado com sucesso.")
} else {
    console.log("Usuário ou senha incorretos.")
}


// SWITCH: CASE
let codigo = 332;

switch (codigo) {
    case 980: console.log("kindle")
        break;
    case 332: console.log("BYD Dolphin Mini")
        break;
    case 105: console.log("Aspirador Robo")
        break
    default: console.log("Item não encontrado.:( ")
        break;
}
