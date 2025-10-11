//Função principal de validação que vai ser chamada pelo evento oninput do HTML
function validarEmail(){

    // Passp 1: Capturar os elementos do DOM (tela)
    //cria uma variável chamada emailImput, colocando o = significa que ele vai retornar uma referência do documento (document) contido na tela (.html), 
    //pega o elemento pelo id que neste caso se chama email
    const emailImput = document.getElementById('email')
    const mensagemErro = document.getElementById('mensagemErro')
    const btnEnviar = document.getElementById('btnEnviar')

    // Passo 2: verificar o valor a ser validado
    const email = emailImput.value.trim() //.trim() remove espaços em branco

    // validação para verificar se o formato de e-mail está correto (@email.com)
    //regex -> expressão regular
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let isValido = false;
    //todo endereço de email que for digitado, vai ser inválido
    //ATÉ QUE a validação acuse que ele é valido

    //Passo 3: Aplicar regras de validação

    if(email == ""){
        //Campo vazio não é um erro, mas também não é válido pra continuar
        mensagemErro.textContent= "Digite seu e-mail para continuar."
        // limpar as classes de sucesso/erro
        mensagemErro.className="mensagem-status"
        isValido = false         
    }  else if (emailRegex.test(email)){
        //email válido
        mensagemErro.textContent = "Email Válido!"
        mensagemErro.className = 'mensagem-status sucesso'
        isValido = true;
        btnEnviar.disabled = !isValido
 
    } else {
        //email inválido
        mensagemErro.textContent = "email Inválido!"
        mensagemErro.className = 'mensagem-status erro'
        isValido = false;
    }

}