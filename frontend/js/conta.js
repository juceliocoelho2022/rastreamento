// js/conta.js

document.getElementById('loginForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const nome = document.getElementById('nomeCliente').value.trim();

  if (nome) {
    // Salva o nome no localStorage
    localStorage.setItem('nomeCliente', nome);

    // Redireciona para a próxima página
    window.location.href = 'dados-do-usuario.html';
  } else {
    alert('Por favor, digite seu nome!');
  }
});
localStorage.setItem('nomeCliente', nome);
document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const entrada = document.getElementById("emailTelefone").value.trim();
  localStorage.setItem("nomeUsuarioTBE", entrada); // Salva nome ou e-mail
  window.location.href = "dados-do-usuario.html";
});
