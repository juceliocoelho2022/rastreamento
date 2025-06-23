function criarConta() {
    const nome = document.getElementById("nome").value.trim();
    const login = document.getElementById("login").value.trim();
  
    if (!nome || !login) {
      alert("Preencha todos os campos.");
      return;
    }
  
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || {};
    if (usuarios[login]) {
      alert("Este login já está cadastrado.");
      return;
    }
  
    usuarios[login] = {
      nome: nome,
      ultimoPedido: "Nenhum",
      status: "Novo"
    };
  
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    localStorage.setItem("usuarioLogin", login);
  
    alert("Conta criada com sucesso!");
    window.location.href = "dados-do-usuario.html";
  }
  function criarConta() {
    // Captura os dados dos campos de input
    const nome = document.getElementById("nome").value;
    const login = document.getElementById("login").value;

    // Verifica se os campos estão preenchidos
    if (nome && login) {
        // Aqui você pode incluir a lógica para salvar os dados do usuário, por exemplo, via API ou localStorage
        alert("Conta criada com sucesso!");

        // Redireciona para a página da conta
        window.location.href = "conta.html";  // Redireciona para a página de conta
    } else {
        alert("Por favor, preencha todos os campos.");
    }
}
function continuarCadastro() {
  // Captura os valores dos campos de nome e e-mail
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;

  // Verifica se o campo nome ou e-mail foi preenchido
  if (nome && email) {
      // Caso ambos os campos estejam preenchidos, podemos redirecionar para a página de dados do usuário
      alert("Dados recebidos! Continuando para a página de dados.");

      // Redireciona para a página de dados do usuário
      window.location.href = "dados-do-usuario.html";
  } else if (nome) {
      // Caso o nome tenha sido preenchido, mas não o e-mail
      alert("Nome registrado com sucesso! Continuando para a página de dados.");

      // Redireciona para a página de dados do usuário
      window.location.href = "dados-do-usuario.html";
  } else if (email) {
      // Caso o e-mail tenha sido preenchido, mas não o nome
      alert("E-mail registrado com sucesso! Continuando para a página de dados.");

      // Redireciona para a página de dados do usuário
      window.location.href = "dados-do-usuario.html";
  } else {
      // Se nenhum campo foi preenchido
      alert("Por favor, preencha pelo menos um campo.");
  }
}
