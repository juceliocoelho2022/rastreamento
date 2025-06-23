window.addEventListener("DOMContentLoaded", () => {
    const urlParams = new URLSearchParams(window.location.search);
    const codigo = urlParams.get("codigo");
  
    const pedidos = JSON.parse(localStorage.getItem("pedidosTBE")) || [];
    const pedido = pedidos.find(p => p.codigo === codigo);
  
    if (pedido) {
      document.getElementById("resumoNome").textContent = pedido.nome;
      document.getElementById("resumoCodigo").textContent = pedido.codigo;
      window.pedidoSelecionado = pedido;
      window.todosPedidos = pedidos;
    } else {
      alert("Pedido não encontrado.");
      window.location.href = "criar-pedido.html";
    }
  
    document.querySelectorAll('input[name="metodo"]').forEach(radio => {
      radio.addEventListener("change", () => {
        const metodo = radio.value;
        document.getElementById("secaoPix").style.display = metodo === "pix" ? "block" : "none";
        document.getElementById("secaoCartao").style.display = metodo === "cartao" ? "block" : "none";
      });
    });
  });
  
  document.addEventListener("DOMContentLoaded", function () {
    const urlParams = new URLSearchParams(window.location.search);
    const codigo = urlParams.get("codigo");
  
    const pedidos = JSON.parse(localStorage.getItem("pedidosTBE")) || [];
    const pedido = pedidos.find(p => p.codigo === codigo);
  
    if (pedido) {
      document.getElementById("resumoNome").textContent = pedido.nome;
      document.getElementById("resumoCodigo").textContent = pedido.codigo;
    }
  
    const radios = document.querySelectorAll('input[name="metodo"]');
    radios.forEach(radio => {
      radio.addEventListener("change", () => {
        document.querySelectorAll(".metodo-extra").forEach(el => el.style.display = "none");
  
        if (radio.value === "pix") document.getElementById("secaoPix").style.display = "block";
        if (radio.value === "cartao") document.getElementById("secaoCartao").style.display = "block";
      });
    });
  
    document.getElementById("formPagamento").addEventListener("submit", function (e) {
      e.preventDefault();
  
      // Gera o PDF
      gerarComprovantePDF(pedido);
  
      // Redireciona após 2 segundos
      setTimeout(() => {
        window.location.href = `confirmacao-pagamento.html?codigo=${pedido.codigo}`;
      }, 2000);
    });
  });
  
  async function gerarComprovantePDF(pedido) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
  
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("Comprovante de Pagamento", 20, 20);
  
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(`Nome: ${pedido.nome}`, 20, 40);
    doc.text(`Código de Rastreio: ${pedido.codigo}`, 20, 50);
    doc.text(`Valor: R$ 20,00`, 20, 60);
    doc.text(`Data: ${new Date().toLocaleDateString("pt-BR")}`, 20, 70);
  
    doc.save(`comprovante_${pedido.codigo}.pdf`);
  }
  
  document.getElementById("formPagamento").addEventListener("submit", function (e) {
    e.preventDefault();
  
    // Gera o PDF (se tiver essa função)
    gerarComprovantePDF(pedido);
  
    // Aguarda 2 segundos e redireciona
    setTimeout(() => {
      window.location.href = `confirmacao-pagamento.html?codigo=${pedido.codigo}`;
    }, 2000);
  });
  
