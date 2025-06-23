function gerarCodigoRastreio() {
  const prefixo = "TBE";
  const numeros = Math.floor(1000000000 + Math.random() * 9000000000);
  const codigo = prefixo + numeros;
  document.getElementById("codigoRastreio").value = codigo;
}

document.getElementById("formPedido").addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nomeDestinatario").value.trim();
  const codigo = document.getElementById("codigoRastreio").value.trim();

  if (!nome || !codigo) {
    alert("Preencha todos os campos!");
    return;
  }

  const novoPedido = {
    nome,
    codigo,
    data: new Date().toLocaleDateString("pt-BR"),
    status: "Em andamento"
  };

  const pedidosSalvos = JSON.parse(localStorage.getItem("pedidosTBE")) || [];
  pedidosSalvos.push(novoPedido);
  localStorage.setItem("pedidosTBE", JSON.stringify(pedidosSalvos));

  alert("Pedido salvo com sucesso!");

  // Redirecionar para a página de pagamento com código
  window.location.href = `pagamento.html?codigo=${encodeURIComponent(codigo)}`;
});
