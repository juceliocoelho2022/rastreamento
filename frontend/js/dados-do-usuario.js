window.onload = () => {
  const login = localStorage.getItem("usuarioLogin");
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || {};

  if (login && usuarios[login]) {
    const usuario = usuarios[login];
    document.getElementById("nomeUsuario").textContent = usuario.nome;
    document.getElementById("ultimoPedido").textContent = usuario.ultimoPedido;
    document.getElementById("statusConta").textContent = usuario.status;
  } else {
    alert("Usuário não logado.");
    window.location.href = "conta.html";
  }
};
// js/dados-do-usuario.js

// Pega o nome salvo no localStorage
const nomeCliente = localStorage.getItem('nomeCliente');

// Mostra no campo da página
if (nomeCliente) {
  document.getElementById('nomeUsuario').textContent = nomeCliente;
}
