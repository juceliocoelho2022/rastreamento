function redirecionarPagina(event) {
  event.preventDefault();
  const origem = document.getElementById('origem').value;
  const destino = document.getElementById('destino').value;
  const itinerario = document.getElementById('itinerario').value;

  const url = `resultados-frete.html?origem=${origem}&destino=${destino}&itinerario=${itinerario}`;
  window.location.href = url;
}

document.getElementById('freteForm').addEventListener('submit', redirecionarPagina);

const estados = ['SP', 'RJ', 'MG', 'BA', 'RS', 'PR', 'PE', 'CE', 'PA', 'MA'];
const valores = [1500, 1200, 1100, 1000, 950, 900, 850, 800, 750, 700];

const ctx = document.getElementById('fretesChart').getContext('2d');
new Chart(ctx, {
  type: 'bar',
  data: {
    labels: estados,
    datasets: [{
      label: 'Fretes Solicitados',
      data: valores,
      backgroundColor: 'rgba(54, 162, 235, 0.6)',
      borderColor: 'rgba(54, 162, 235, 1)',
      borderWidth: 1
    }]
  },
  options: {
    scales: {
      y: {
        beginAtZero: true
      }
    }
  }
});

const tbody = document.getElementById("corpo-tabela-fretes");
estados.forEach((estado, i) => {
  const valor = valores[i];
  const valorMedio = (Math.random() * 100 + 20).toFixed(2);
  const entrada = new Date(2025, 3, Math.floor(Math.random() * 28) + 1).toLocaleDateString('pt-BR');
  const saida = new Date(2025, 3, Math.floor(Math.random() * 28) + 2).toLocaleDateString('pt-BR');

  const row = `
    <tr>
      <td>${estado}</td>
      <td>${valor}</td>
      <td>R$ ${valorMedio}</td>
      <td>${entrada}</td>
      <td>${saida}</td>
    </tr>`;
  tbody.innerHTML += row;
});

async function carregarDadosFrete() {
  try {
    const resposta = await fetch("fretes.json");
    const dados = await resposta.json();

    const corpoTabela = document.getElementById("corpo-tabela-fretes");
    dados.forEach(dado => {
      corpoTabela.innerHTML += `
        <tr>
          <td>${dado.estado}</td>
          <td>${dado.fretes}</td>
          <td>R$ ${dado.valor_medio.toFixed(2)}</td>
          <td>${new Date(dado.entrada).toLocaleDateString('pt-BR')}</td>
          <td>${new Date(dado.saida).toLocaleDateString('pt-BR')}</td>
        </tr>`;
    });
  } catch (erro) {
    console.error("Erro ao carregar dados de frete:", erro);
  }
}

// Descomente se quiser carregar os dados reais de fretes via JSON
// carregarDadosFrete();
