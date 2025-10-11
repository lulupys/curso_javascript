//Função principal de validação que vai ser chamada pelo evento oninput do HTML
function validarCadastro(){

    // Passp 1: Capturar os elementos do DOM (tela)
    //cria uma variável chamada emailImput, colocando o = significa que ele vai retornar uma referência do documento (document) contido na tela (.html), 
    //pega o elemento pelo id que neste caso se chama email
    const emailImput = document.getElementById('email')
    const passwordInput = document.getElementById('password')
    const passworConfirmationInput = document.getElementById('passwordConfirmation')
    const mensagemErro = document.getElementById('mensagemErro')
    const btnEnviar = document.getElementById('btnEnviar')


    // Passo 2: verificar o valor a ser validado
    const email = emailImput.value.trim() //.trim() remove espaços em branco
    const password = passwordInput.value;
    const passwordConfirmation = passworConfirmationInput.value;

    // validação para verificar se o formato de e-mail está correto (@email.com)
    //regex -> expressão regular
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let isValido = false;
    let isPasswordValid = false;
    let isPassordConfirmationValid = false;
    //todo endereço de email que for digitado, vai ser inválido
    //ATÉ QUE a validação acuse que ele é valido

    //Passo 3: Aplicar regras de validação
    // --------------EMAIL--------------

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
        
 
    } else {
        //email inválido
        mensagemErro.textContent = "email Inválido!"
        mensagemErro.className = 'mensagem-status erro'
        isValido = false;
    }
    //-------SENHA------
    if(password.length <= 6){
        isPasswordValid = false;
        mensagemErro.textContent = "A senha deve ter no mínimo 6 caracteres."
    }

    if (isPasswordValid && password == passworConfirmationInput){
        isPasswordValid = false;
        mensagemErro.textContent = "As senhas devem coincidir."
    }

    //interação com a tela habilitar oui desabilitar o botão enviar
    btnEnviar.disabled = !isValido
}    
    //Passo 4: Fazer o envio do formulário e exibir um alerta de sucesso
    document.getElementById('cadastroForm').addEventListener('submit', function(event){
        event.preventDefault();
        //se o botão enviar estiver habilitado, significa que a validação passou
    if(!document.getElementById('btnEnviar').disabled){
        alert('Cadastro enviado com sucesso: ' + document.getElementById('email').value)
        // é aqui que faríamos uma chamada para uma API, por exemplo
   }

})

validarCadastro()
