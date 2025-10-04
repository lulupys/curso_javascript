/*06.09.2025 - Como criar VARIÁVEIS em JavaScript
-> variável é um espaçõ na memória
-> toda variável precisa de: nome e tipo 
-> sintaxe: let <nome-variavel>*/


/*let idade; variável idade criada, mas nenhum valor ou tipo foi passado para variável*/

let numero = 15 /*variavel hamada numero com o valor 15 associado -> tipo inteiro (ou int, interger)*/

let preco = 9.99 /*variável do tipo double (decimal) chamada preço com o valor 9.99*/

let nome = "JavaScript" /*variável do tipo string (texto) chamada nome com o valor "JavaScript"*/


/*Escrevendo textos no console */

console.log("Hello World! :D");




/*Escreva no console, seu nome, idade e localização utilizando variáveis.*/

let minhaIdade = 43;

let meuNome = "Luciana Reis";

let localizacao = "Diadema";

console.log("meu nome é " + meuNome + " e a minha idade é " + minhaIdade + ". E eu moro em " + localizacao + ".")





/*if-else
    -> Estrutura condicional: Tomar decisões.
*/

let idade = 17

if (idade => 18) {
    console.log("É maior de idade")
} else {
    console.log("É menor de idade.")
}



/* Exercício: desenvolva um código que compare uma nota armazenada na variável chamada "nota", se formaior ou igual a 5, o aluno está aprovado, se for menor que 5, está reprovado*/

/*Modo PERFUMARIA ATIVADO
Vamos permitir que a entrada do usuário seja capturada */

/* Importando um módulo que permite capturar a entrada do Usuário */
const readline = require("readline")

/*configuração para ler os dados do teclado */
const rl = readline.createInterface({
    input: process.stdin, 
    output: process.stdout
})

/*perguntando a nota*/
rl.question("Digite a nota do aluno: ", function(nota){

    /*convertendo entrada para numero*/
    nota = Number(nota);


if (nota >= 5) {
    console.log("Aluno Aprovado")
} else {
    console.log("Aluno Reprovado")
}
rl.close();

} )