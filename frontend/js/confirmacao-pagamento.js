document.addEventListener("DOMContentLoaded", function () {
  const urlParams = new URLSearchParams(window.location.search);
  const codigo = urlParams.get("codigo");

  // Recupera os dados dos pedidos armazenados no localStorage
  const pedidos = JSON.parse(localStorage.getItem("pedidosTBE")) || [];
  const pedido = pedidos.find(p => p.codigo === codigo);

  // Exibe as informações do pedido
  if (pedido) {
    document.getElementById("resumoNome").textContent = pedido.nome;
    document.getElementById("resumoCodigo").textContent = pedido.codigo;
  } else {
    alert("Pedido não encontrado.");
    window.location.href = "historico-pedidos.html"; // Redireciona caso não encontre o pedido
  }
});
