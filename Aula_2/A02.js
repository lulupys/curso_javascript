//13.09.2025 - Trabalhando com métodos de Console

/*
import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question('Qual é seu nome?' , (nome) => {
    console.log(`Olá, ${nome}`)

    rl.close()
})
*/

/*usando o let -> respeita o escopo do bloco
if (true){
    let nome = "Luciana"
    console.log(nome);
}
console.log(nome) --- está fora das {} vai dar erro
*/

/*Usando o var -> não respeita escopo do bloco
if (true){
    var nome = "JavaScript"
    console.log(nome);
}
console.log(nome) */


/* Exemplo 3 -> dentro de um for
for (let i = 0; i<3; i++){
    console.log("Dentro do for:", i)
}
console.log("Fora do for:", i) -- variável fora do bloco, vai dar erro
*/

//IF ELSE
let idade = 17
if (idade < 12) {
    console.log("Criança")
} else if (idade < 18){
    console.log("Adolescente")
} else {
    console.log("Adulto")
}


//let a= 5
let b= 5
let resultado = a+b
console.log(resultado)
