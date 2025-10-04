//Exercicio 2

//importando o módulo readline para receber a entrada dos dados
const readline = require("readline")

//configurar o módulo pra capturar as entradas
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
let P1, P2, P3, P4, chTotal, chFaltas
//perguntando pro usuario as quatro notas
rl.question("Digite a nota P1: ", function (P1) {
    rl.question("Digite a nota P2: ", function (P2) {
        rl.question("Digite a nota P3: ", function (P3) {
            rl.question("Digite a nota P4: ", function (P4) {
                rl.question("Digite a carga horaria (em horas):", function (chTotal) {
                    rl.question("Digite a quantidade de faltas: ", function (chFaltas) {
                        P1 = Number(P1)
                        P2 = Number(P2)
                        P3 = Number(P3)
                        P4 = Number(P4)
                        chTotal = Number(chTotal)
                        chFaltas = Number(chFaltas)
                       
                        //calculo da media
                        let media = (P1 + P2 + P3 + P4) / 4

                        //calculo porcentagem faltas
                        let faltas = (chFaltas / chTotal) * 100

                        //verificação da situação do aluno (nota e falta)
                        if (faltas >= 25){
                            console.log("Reprovado por falta")
                        } else if (media >= 6) {
                            console.log("APROVADO", media)
                        } else {
                            console.log("REPROVADO", media)
                        }

                        rl.close(); //encerra o programa

                    })
                })
            })
        })
    })
})