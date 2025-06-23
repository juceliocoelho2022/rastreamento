function salvarLogin() {
    const login = document.getElementById("login").value.trim();
    if (!login) {
      alert("Por favor, digite um e-mail ou telefone válido.");
      return;
    }
    localStorage.setItem("usuarioLogin", login);
    window.location.href = "dados-do-usuario.html";
  }
  
  function voltarParaTelaInicial() {
    window.location.href = "index.html"; // Substitua "index.html" pelo arquivo da tela inicial
  }
  