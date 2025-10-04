// LAÇOS DE REPTIÇÃO
/*FOR - REPETIÇÃO

for (let i = 0; i <= 10;i++){ //i++ seignifica que havará um incremento de +1 até chegar no no número definido.
    console.log("Contador: ", i)
} */

/*Exercício 1 - Contagem Regressiva 

for(let i = 10; i >=0; i--){
    console.log("Contagem regressiva: ", i)
}
*/

/*Exercício 2 - Números Pares
for (let i = 0; i <= 20; i++) {
    if(i % 2 ==0)
    console.log(i)
}*/

/*VARIAÇÃO
for (let i = 0; i <= 20; i+=2) {
    console.log("contagem números pares:", i)
} */



/*Exercício 3 - Números Ímpares
for (let i = 0; i <= 20; i++) {
    if(i % 2 !=0)
    console.log(i)
} */

/*VARIAÇÃO
for (let i = 1; i <= 20; i+=2) {
    console.log("contagem números ímpares:", i)
} */

//WHILE - usadp quando os número de interações não é conhecida - Condição verdadeiro ou Falso

/*import readLine from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

let numero
while (numero <10) {

rl.question("Digite um número:", numero {
    console.log("Número inválido. Tente de novo")({
        numero = Number(numero)
    })
}) */

// Cria uma função delay que conta o tempo em milisegundos
function delay(ms) {
    //cria uma rotina que fica "resolvendo" algo, nesse caso,
    // fica esperando milisegndos definidos pelo usuário e 
    // exibe o conteúdo no console
    return new Promise(resolve => setTimeout(resolve, ms))
}

let i = 1
while (i <=5) {
    console.log(i); // escrever o número na tela
    i++ // incrementar o número
    await Delay(1000)
}


