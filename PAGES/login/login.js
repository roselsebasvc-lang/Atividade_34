const validarLogin = (event) => {
   
    event.preventDefault();

    const emailDigitado = document.getElementById('email').value;
    const senhaDigitada = document.getElementById('senha').value;

    const usuariosSalvos = JSON.parse(localStorage.getItem("usuarios")) || [];

    const usuarioEncontrado = usuariosSalvos.find(
        (user) => user.email === emailDigitado && user.senha === senhaDigitada
    );

    if (usuarioEncontrado) {
        alert("Login realizado com sucesso!");
        window.location.href = '../../index.html';
    } else {
        alert("E-mail ou senha incorretos.");
    }
};
