window.onload = () => {
    const login = localStorage.getItem("usuarioLogin");
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || {};
    const lista = document.getElementById("listaPedidos");
  
    if (login && usuarios[login]) {
      const usuario = usuarios[login];
  
      // Simulando histórico de pedidos
      const pedidos = usuario.pedidos || [
        { data: "20/04/2025", produto: "Caixa Rastreadora", status: "Entregue" },
        { data: "15/03/2025", produto: "Etiqueta RFID", status: "A Caminho" },
        { data: "02/02/2025", produto: "Sensor de Temperatura", status: "Entregue" }
      ];
  
      // Exibindo na tela
      pedidos.forEach(p => {
        const li = document.createElement("li");
        li.innerHTML = `<strong>Data:</strong> ${p.data}<br>
                        <strong>Produto:</strong> ${p.produto}<br>
                        <strong>Status:</strong> ${p.status}`;
        lista.appendChild(li);
      });
    } else {
      alert("Usuário não logado.");
      window.location.href = "conta.html";
    }
  };
  function mostrarDetalhesEncomenda(encomenda) {
    document.getElementById('encomendaId').textContent = encomenda.id;
    document.getElementById('clienteNome').textContent = encomenda.cliente;
    document.getElementById('encomendaData').textContent = encomenda.data;
    document.getElementById('encomendaItens').textContent = encomenda.itens.join(', ');
    document.getElementById('encomendaStatus').textContent = encomenda.status;
    document.getElementById('enderecoEntrega').textContent = encomenda.endereco;
    document.getElementById('previsaoEntrega').textContent = encomenda.previsaoEntrega;
  
    // Exibe o modal
    document.getElementById('detalhesEncomendaModal').style.display = 'block';
  }
  
  // Fechar o modal
  document.querySelector('.close').onclick = function() {
    document.getElementById('detalhesEncomendaModal').style.display = 'none';
  }
  
  // Exemplo de dados de encomenda
  const encomendaExemplo = {
    id: 'TRK12345',
    cliente: 'Carlos Souza',
    data: '2025-04-20',
    itens: ['Notebook', 'Carregador', 'Mouse'],
    status: 'Em Rota',
    endereco: 'Rua das Flores, 123, São Paulo, SP',
    previsaoEntrega: '2025-04-22'
  };
  
  // Chama a função para mostrar os detalhes
  mostrarDetalhesEncomenda(encomendaExemplo);
  // js/historico-pedidos.js
const nomeCliente = localStorage.getItem('nomeCliente');
document.getElementById('nomeCliente').textContent = nomeCliente;
