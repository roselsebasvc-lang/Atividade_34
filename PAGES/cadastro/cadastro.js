// Criamos a função que recebe o 'event' (o evento de envio do formulário)
function cadastrarUsuario(event) {

    // 1. IMPEDIR QUE A PÁGINA RECARREGUE
    // Como o botão é type="submit", o navegador tentaria recarregar a página.
    // Esse comando segura a página parada para o JavaScript conseguir trabalhar.
    event.preventDefault();

    // 2. PEGAR OS VALORES DE TODOS OS CAMPOS DO SEU HTML
    // Cada linha busca o input pelo 'id' exato que você criou no HTML
    let nomeDigitado = document.getElementById("nome").value;
    let emailDigitado = document.getElementById("email").value;
    let senhaDigitada = document.getElementById("senha").value;
    let confirmarSenhaDigitada = document.getElementById("confirmarSenha").value;
    let rgDigitado = document.getElementById("rg").value;
    let cpfDigitado = document.getElementById("cpf").value;
    let enderecoDigitado = document.getElementById("endereco").value;
    let cepDigitado = document.getElementById("cep").value;
    let cidadeDigitada = document.getElementById("cidade").value;
    let estadoDigitado = document.getElementById("estado").value;
    let paisDigitado = document.getElementById("pais").value;
    let dataNascimentoDigitada = document.getElementById("dataNascimento").value;

    // 3. VERIFICAR SE AS SENHAS SÃO IGUAIS
    // O símbolo '!=' significa "diferente de"
    if (senhaDigitada != confirmarSenhaDigitada) {
        alert("As senhas não são iguais! Por favor, digite novamente.");
        return; // Para a função aqui e não salva o cadastro errado
    }

    // 4. BUSCAR A LISTA QUE JÁ EXISTE NO LOCALSTORAGE
    // Pega os dados salvos em "usuarios". Se não houver nada, inicia uma lista vazia '[]'
    // JSON.parse transforma o texto salvo de volta em uma lista real do JavaScript
    let listaDeUsuarios = JSON.parse(localStorage.getItem("usuarios") || '[]');

    // 5. MONTAR A FICHA (OBJETO) DO NOVO USUÁRIO
    // Guardamos todas as informações dessa pessoa em uma única variável
    let novoUsuario = {
        nome: nomeDigitado,
        email: emailDigitado,
        senha: senhaDigitada,
        rg: rgDigitado,
        cpf: cpfDigitado,
        endereco: enderecoDigitado,
        cep: cepDigitado,
        cidade: cidadeDigitada,
        estado: estadoDigitado,
        pais: paisDigitado,
        dataNascimento: dataNascimentoDigitada
    };

    // 6. ADICIONAR O NOVO USUÁRIO NA LISTA
    // O comando .push() coloca o novoUsuario no final da listaDeUsuarios
    listaDeUsuarios.push(novoUsuario);

    // 7. SALVAR A LISTA ATUALIZADA NO NAVEGADOR
    // JSON.stringify transforma a lista em texto para o localStorage conseguir guardar
    localStorage.setItem("usuarios", JSON.stringify(listaDeUsuarios));

    // 8. AVISAR O USUÁRIO E LIMPAR O FORMULÁRIO
    alert("Cadastro realizado com sucesso na Frutas Cítricas!");

    // O comando .reset() limpa todos os campos do formulário de uma só vez
    event.target.reset();
}
