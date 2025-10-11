function validarFormulario() {
    const emailInput = document.getElementById('email');
    const senhaInput = document.getElementById('senha');
    const confirmarSenhaInput = document.getElementById('confirmarSenha');

    const mensagemErroEmail = document.getElementById('mensagemErroEmail');
    const mensagemErroSenha = document.getElementById('mensagemErroSenha');
    const mensagemErroConfirmacao = document.getElementById('mensagemErroConfirmacao');
    const btnEnviar = document.getElementById('btnEnviar');

    // Pega valores
    const email = emailInput.value.trim();
    const senha = senhaInput.value.trim();
    const confirmarSenha = confirmarSenhaInput.value.trim();

    // Expressão regular de e-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let emailValido = false;
    let senhaValida = false;
    let confirmacaoValida = false;

    // --- Validação do E-mail ---
    if (email === "") {
        mensagemErroEmail.textContent = "Digite seu e-mail para continuar.";
        mensagemErroEmail.className = "mensagem-status";
    } else if (emailRegex.test(email)) {
        mensagemErroEmail.textContent = "E-mail válido!";
        mensagemErroEmail.className = "mensagem-status sucesso";
        emailValido = true;
    } else {
        mensagemErroEmail.textContent = "E-mail inválido!";
        mensagemErroEmail.className = "mensagem-status erro";
    }

    // --- Validação da Senha ---
    if (senha === "") {
        mensagemErroSenha.textContent = "Digite uma senha.";
        mensagemErroSenha.className = "mensagem-status";
    } else if (senha.length < 6) {
        mensagemErroSenha.textContent = "A senha deve ter pelo menos 6 caracteres.";
        mensagemErroSenha.className = "mensagem-status erro";
    } else {
        mensagemErroSenha.textContent = "Senha válida!";
        mensagemErroSenha.className = "mensagem-status sucesso";
        senhaValida = true;
    }

    // --- Confirmação da Senha ---
    if (confirmarSenha === "") {
        mensagemErroConfirmacao.textContent = "Confirme sua senha.";
        mensagemErroConfirmacao.className = "mensagem-status";
    } else if (confirmarSenha !== senha) {
        mensagemErroConfirmacao.textContent = "As senhas não coincidem.";
        mensagemErroConfirmacao.className = "mensagem-status erro";
    } else if (senhaValida) {
        mensagemErroConfirmacao.textContent = "Senhas conferem!";
        mensagemErroConfirmacao.className = "mensagem-status sucesso";
        confirmacaoValida = true;
    }

    // Habilita o botão somente se tudo estiver válido
    btnEnviar.disabled = !(emailValido && senhaValida && confirmacaoValida);
}

// Envio do formulário
document.getElementById('cadastroForm').addEventListener('submit', function (event) {
    event.preventDefault();

    if (!document.getElementById('btnEnviar').disabled) {
        alert('Cadastro enviado com sucesso para: ' + document.getElementById('email').value);
    }
});
